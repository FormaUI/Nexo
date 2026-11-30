import { describe, it, expect } from 'vitest';
import { nexo } from '#nexo/nexo.js';
import { Versions } from '#nexo/language/Versions.mjs';
import { Preparation } from '#nexo/language/vocabulary/Preparation.mjs';
import { Light, withHome } from '../../support/home.mjs';
import { errorThrownBy, expectModuleError, expectNexoError } from '../../support/errors.mjs';

/** The home, its lights each holding a level, read fresh. */
const home = () => withHome({}, { Light: [{ name: 'level', kind: 'property', result: 'Number', updates: { changes: 'constant', reads: 'fresh' }, impl: ({ receiver }) => receiver.level ?? 0 }] });

/** A module that names the home's types, which it is checked against as it is registered after the home. */
const panel = () => ({
    types: [{
        name: 'LightPanel', kind: 'extension', target: 'Home.Light',
        members: [{ name: 'dimmed', kind: 'property', result: 'Boolean', updates: { changes: 'constant', reads: 'fresh' }, impl: ({ receiver }) => (receiver.level ?? 0) < 10 }],
    }],
});

/** The declarations a module holds, as data, each function marked, so two modules compare by what they declare. */
const declarationsOf = module => JSON.parse(JSON.stringify({ typeOf: module.typeOf !== undefined, types: module.types, members: module.members, typeSelectors: module.typeSelectors, mappings: module.mappings, observationTypes: module.observationTypes, observationTargets: module.observationTargets }, (key, value) => (typeof value === 'function' ? 'ƒ' : value)));

/** A preparation by hand, of the current implementation, claiming the contents given were checked, after the modules given, by name and contents. */
const claiming = (name, contents, after = []) => ({
    format: 2,
    implementation: Versions.implementation,
    modules: [{ name, digest: Preparation.digestOf(contents), after: after.map(([before, beforeContents]) => ({ name: before, digest: Preparation.digestOf(beforeContents) })) }],
    scripts: [],
});

/** A module that breaks a contract its registration checks, which creating it alone never refuses: its member reads a type no module declares. */
const unregistrable = () => ({ members: [{ name: 'broken', kind: 'property', result: 'Nowhere.Thing', updates: { changes: 'constant', reads: 'fresh' } }] });

describe('Preparation', () => {
    describe('prepare', () => {
        it('answers a frozen preparation a host keeps as JSON: its form, the implementation that made it, each module by name, with the digest of its contents and the modules before it, and no script where none is given', () => {
            const prepared = nexo.prepare([{ name: 'Home', contents: home() }, { name: 'Panels', contents: panel() }]);

            expect(Object.isFrozen(prepared) && Object.isFrozen(prepared.modules[1].after[0])).toBe(true);
            expect(JSON.parse(JSON.stringify(prepared))).toEqual(prepared);
            expect(prepared).toEqual({
                format: 2,
                implementation: Versions.implementation,
                modules: [
                    { name: 'Home', digest: Preparation.digestOf(home()), after: [] },
                    { name: 'Panels', digest: Preparation.digestOf(panel()), after: [{ name: 'Home', digest: Preparation.digestOf(home()) }] },
                ],
                scripts: [],
            });
        });

        it('makes every check of each module and its registration, refusing what creating and registering it refuse', () => {
            expect(expectModuleError(() => nexo.prepare([{ name: 'Home', contents: withHome({ members: [{ name: 'broken', kind: 'switch' }] }) }]))).toMatchObject({ module: 'Home' });
            expectNexoError(errorThrownBy(() => nexo.prepare([{ name: 'Panels', contents: panel() }])), 'NEXO4047', 'module');
            expectNexoError(errorThrownBy(() => nexo.prepare([{ name: 'Lost', contents: unregistrable() }])), 'NEXO4047', 'module');
        });

        it('is refused for anything but a list of modules, each { name, contents }', () => {
            for (const modules of ['Home', [['Home', home()]], null]) {
                expectNexoError(errorThrownBy(() => nexo.prepare(modules)), 'NEXO4565', 'module');
            }
        });

        it('prepares a module given no contents as createModule creates it, of none', () => {
            const prepared = nexo.prepare([{ name: 'Empty' }]);

            expect(prepared.modules).toEqual([{ name: 'Empty', digest: Preparation.digestOf({}), after: [] }]);
            expect(nexo.createRegistry([nexo.createModule('Empty', undefined, { prepared })], { prepared }).moduleNames).toEqual(['Nexo', 'Empty']);
        });

        it('refuses contents no digest stands for, nested past the depth it walks, with NEXO4567, which contents createModule accepts never are', () => {
            let deep = 'bottom';

            for (let depth = 0; depth < 70; depth++) {
                deep = { deep };
            }

            const error = errorThrownBy(() => Preparation.create([{ name: 'Deep', contents: { deep } }], () => ({ name: 'Deep' }), () => ({ registerModule() {} })));

            expectNexoError(error, 'NEXO4567', 'module');
            expect(error.location).toEqual({ module: 'Deep' });
        });
    });

    describe('creating a module', () => {
        it('gives a module created from its preparation the declarations a module checked as it is created holds, and registers it, resolved and evaluated alike', () => {
            const prepared = JSON.parse(JSON.stringify(nexo.prepare([{ name: 'Home', contents: home() }])));
            const checked = nexo.createModule('Home', home());
            const fast = nexo.createModule('Home', home(), { prepared });
            const registry = nexo.createRegistry([fast], { prepared });
            const light = Object.assign(new Light('desk'), { level: 7 });

            expect(declarationsOf(fast)).toEqual(declarationsOf(checked));
            expect(registry.moduleNames).toEqual(['Nexo', 'Home']);
            expect(registry.resolve('light.level', { light }, { imports: ['Home'] }).type).toBe('Number');
        });

        it('makes no check its preparation made of contents of the same digest, so a preparation is trusted as it is given', () => {
            const broken = { members: [{ name: 'broken', kind: 'switch' }] };

            expect(nexo.createModule('Broken', broken, { prepared: claiming('Broken', broken) }).members.map(member => member.name)).toEqual(['broken']);
            expect(expectModuleError(() => nexo.createModule('Broken', broken))).toMatchObject({ module: 'Broken' });
        });

        it('checks contents whose digest differs from its preparation\'s, a module of another name, and every module under a preparation of another implementation or form', () => {
            const broken = { members: [{ name: 'broken', kind: 'switch' }] };
            const claimed = claiming('Broken', broken);

            for (const [name, contents, prepared] of [
                ['Broken', { members: [{ name: 'other', kind: 'switch' }] }, claimed],
                ['Other', broken, claimed],
                ['Broken', broken, { ...claimed, implementation: '0.0.0' }],
                ['Broken', broken, { ...claimed, format: 1 }],
                // A preparation of another form may hold what this one doesn't know, and holds no module this implementation trusts.
                ['Broken', broken, { format: 1, implementation: Versions.implementation, modules: 'elsewhere', extra: true }],
            ]) {
                expect(expectModuleError(() => nexo.createModule(name, contents, { prepared }))).toMatchObject({ module: name });
            }
        });

        it('makes the checks of contents that differ from those prepared by a key holding undefined, at any depth, which the checks read', () => {
            const observed = of => ({
                types: [{ name: 'Attributed', kind: 'reference', isInstance: () => true, members: [{ name: 'tag', kind: 'function', result: 'String', arguments: 'positional', parameters: [{ name: 'x', kind: 'value', type: 'String', required: true }], updates: { changes: 'observable', reads: 'fresh', observations: [{ type: 'attribute', of }] } }] }],
                observationTypes: [{ name: 'attribute', contract: 'invalidation' }],
            });
            const prepared = nexo.prepare([{ name: 'Tags', contents: observed({ argument: 'x' }) }]);

            expect(Preparation.digestOf(observed({ argument: 'x', prefix: undefined }))).not.toBe(Preparation.digestOf(observed({ argument: 'x' })));
            expect(expectModuleError(() => nexo.createModule('Tags', observed({ argument: 'x', prefix: undefined }), { prepared }))).toMatchObject({ module: 'Tags' });
        });

        it('checks contents that reach themselves, which have no digest, refusing them as it refuses them without a preparation', () => {
            const looping = { members: [{ name: 'loop', kind: 'property', result: 'Number', updates: { changes: 'constant', reads: 'fresh' } }] };

            looping.members[0].updates.self = looping.members[0].updates;

            expect(Preparation.digestOf(looping)).toBeNull();
            expectNexoError(errorThrownBy(() => nexo.createModule('Looping', looping, { prepared: claiming('Looping', { members: [] }) })), 'NEXO4562', 'module');
        });

        it('is refused a preparation of another shape, its form and implementation unnamed, one of its own form holding no list of modules or an entry of another shape, and an option it takes none of', () => {
            const current = { format: 2, implementation: Versions.implementation };

            const entries = { ...current, scripts: [] };

            for (const prepared of [{}, { format: '1', implementation: Versions.implementation, modules: [], scripts: [] }, current, { ...current, modules: [] }, { ...current, modules: [], scripts: {} }, { ...entries, modules: [], extra: true }, { ...entries, modules: [{ name: 'Home' }] }, { ...entries, modules: [{ name: 'Home', digest: Preparation.digestOf(home()), after: [{ name: 'Nexo' }] }] }, 'prepared']) {
                expectNexoError(errorThrownBy(() => nexo.createModule('Home', home(), { prepared })), 'NEXO4566', 'module');
            }

            expectNexoError(errorThrownBy(() => nexo.createModule('Home', home(), { prepare: null })), 'NEXO2048', 'structure');
        });
    });

    describe('registering a module', () => {
        it('makes no check of a registration its preparation made, where each module the preparation registered before it is registered, of the same digest, in any order and beside others', () => {
            const lost = unregistrable();
            const prepared = claiming('Lost', lost, [['Home', home()]]);
            const homeModule = nexo.createModule('Home', home(), { prepared: nexo.prepare([{ name: 'Home', contents: home() }]) });
            const registry = nexo.createRegistry([]);

            registry.registerModule(nexo.createModule('Other', {}));
            registry.registerModule(homeModule);
            registry.registerModule(nexo.createModule('Lost', lost, { prepared }), { prepared });

            expect(registry.moduleNames).toEqual(['Nexo', 'Other', 'Home', 'Lost']);
        });

        it('checks a registration under no preparation, where a module before it is missing or of another digest, and a module created with every check', () => {
            const lost = unregistrable();
            const prepared = claiming('Lost', lost, [['Home', home()]]);
            const homePrepared = nexo.prepare([{ name: 'Home', contents: home() }]);
            const otherHome = nexo.createModule('Home', withHome(), { prepared: nexo.prepare([{ name: 'Home', contents: withHome() }]) });
            const cases = [
                [[], nexo.createModule('Lost', lost, { prepared }), prepared],
                [[nexo.createModule('Home', home(), { prepared: homePrepared })], nexo.createModule('Lost', lost, { prepared }), undefined],
                [[otherHome], nexo.createModule('Lost', lost, { prepared }), prepared],
                [[nexo.createModule('Home', home())], nexo.createModule('Lost', lost, { prepared }), prepared],
            ];

            for (const [before, module, given] of cases) {
                const registry = nexo.createRegistry(before);

                expectNexoError(errorThrownBy(() => registry.registerModule(module, given === undefined ? undefined : { prepared: given })), 'NEXO4047', 'module');
                expect(registry.moduleNames).toEqual(['Nexo', ...before.map(module => module.name)]);
            }

            expectNexoError(errorThrownBy(() => nexo.createRegistry([nexo.createModule('Lost', unregistrable())], { prepared })), 'NEXO4047', 'module');
        });

        it('checks the names a module takes across the registry whatever its preparation, its own refused once another of its name is registered', () => {
            const prepared = nexo.prepare([{ name: 'Home', contents: home() }]);
            const registry = nexo.createRegistry([nexo.createModule('home', {})], { prepared });

            expectNexoError(errorThrownBy(() => registry.registerModule(nexo.createModule('Home', home(), { prepared }), { prepared })), 'NEXO4035', 'module');
        });

        it('is refused a preparation of another shape, and an option it takes none of, by a registry and by its registration', () => {
            expectNexoError(errorThrownBy(() => nexo.createRegistry([], { prepared: { format: 1 } })), 'NEXO4566', 'module');
            expectNexoError(errorThrownBy(() => nexo.createRegistry([], { modules: [] })), 'NEXO2048', 'structure');
            expectNexoError(errorThrownBy(() => nexo.createRegistry([]).registerModule(nexo.createModule('Home', home()), { prepared: [] })), 'NEXO4566', 'module');
        });
    });

    describe('the digest', () => {
        it('marks each function by its place alone, so the code a host gives never changes it, and a key holding undefined as one, which a key left out is not', () => {
            const declared = impl => ({ members: [{ name: 'level', kind: 'property', result: 'Number', impl }] });

            expect(Preparation.digestOf(declared(() => 1))).toBe(Preparation.digestOf(declared(() => 2)));
            expect(Preparation.digestOf(declared(undefined))).not.toBe(Preparation.digestOf(declared(() => 1)));
            expect(Preparation.digestOf(declared(undefined))).not.toBe(Preparation.digestOf({ members: [{ name: 'level', kind: 'property', result: 'Number' }] }));
        });

        it('writes each part with what ends it, so no two contents write the same text, and gives a list with a hole none', () => {
            const sparse = [];

            sparse[28] = 'a';
            sparse[29] = 'b';

            expect(Preparation.digestOf({ v: [null, 'a', 'b'] })).not.toBe(Preparation.digestOf({ v: sparse }));
            expect(Preparation.digestOf({ v: [3, null] })).not.toBe(Preparation.digestOf({ v: [30] }));
            expect([Preparation.digestOf({ v: sparse }), Preparation.digestOf([1, , 3])]).toEqual([null, null]);
        });

        it('differs where any value differs, its kind or its place, and is null for contents nesting past its depth or holding a value no declaration holds', () => {
            const digests = [{ a: 1 }, { a: '1' }, { a: [1] }, { a: true }, { a: null }, { b: 1 }, { a: -0 }, { a: 0 }, [{ a: 1 }]].map(contents => Preparation.digestOf(contents));
            let deep = {};

            for (let depth = 0; depth < 70; depth++) {
                deep = { deep };
            }

            expect(new Set(digests).size).toBe(digests.length);
            expect(Preparation.digestOf(deep)).toBeNull();
            expect(Preparation.digestOf({ when: new Date(0) })).toBeNull();
            expect(Preparation.digestOf({ big: 1n })).toBeNull();
        });
    });
});
