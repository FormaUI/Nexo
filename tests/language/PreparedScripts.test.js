import { afterEach, describe, it, expect, vi } from 'vitest';
import { nexo } from '#nexo/nexo.js';
import { LanguageResolver } from '#nexo/language/LanguageResolver.mjs';
import { Parser } from '#nexo/language/Parser.mjs';
import { Preparation } from '#nexo/language/vocabulary/Preparation.mjs';
import { Light, withHome } from '../support/home.mjs';
import { errorThrownBy, expectNexoError } from '../support/errors.mjs';

const updates = { changes: 'constant', reads: 'fresh' };

/** The home, its lights each holding a level, read fresh, and a member that gives a value of Any, which a script reading it may recognize as it is evaluated. */
const home = () =>
    withHome(
        { members: [{ name: 'anything', kind: 'function', result: 'Any', updates, impl: ({ env }) => env.anything }] },
        { Light: [{ name: 'level', kind: 'property', result: 'Number', updates, impl: ({ receiver }) => receiver.level ?? 0 }] },
    );

/** A module registered before the home in a preparation, which the home names nothing of. */
const base = () => ({ types: [{ name: 'Tag', kind: 'structured', members: [{ name: 'label', kind: 'property', result: 'String' }] }] });

/** A light of the level given. */
const lightOf = level => Object.assign(new Light('lamp'), { level });

/** A text never read before, so reading it reads it or the definition a preparation holds of it, never one a parse kept. */
let texts = 0;
const freshText = text => `${text}\n// ${texts++}`;

/** The preparation of the home with the scripts given, as a host keeps it, written as JSON and read back. */
const preparing = (scripts, modules = [{ name: 'Home', contents: home() }]) => JSON.parse(JSON.stringify(nexo.prepare(modules, { scripts })));

/** The preparation, each script it holds standing for the text given in its place, a text never read, so reading the text reads the definition the preparation holds. */
const standingFor = (prepared, text, index = 0) => ({ ...prepared, scripts: prepared.scripts.map((script, at) => (at === index ? { ...script, text } : script)) });

/** A registry of the home created from the preparation, with the modules given before it. */
const registryOf = (prepared, before = []) => nexo.createRegistry([...before, nexo.createModule('Home', home(), { prepared })], { prepared });

/** Counts the texts read and the scripts resolved while the call runs, answering both with its result. */
const counting = call => {
    const parse = vi.spyOn(Parser.prototype, 'parse');
    const resolve = vi.spyOn(LanguageResolver.prototype, 'resolveDefinition');
    const result = call();

    return { result, parses: parse.mock.calls.length, resolutions: resolve.mock.calls.length };
};

afterEach(() => {
    vi.restoreAllMocks();
});

describe('PreparedScripts', () => {
    describe('preparing', () => {
        it('holds each script once, with its definition, its marked parameters, and a resolution for each resolution key, each with the modules it read, frozen and kept as JSON', () => {
            const text = 'let level = 2\nreturn { mine = light.level, hidden = ~level, at = level }';
            const prepared = nexo.prepare([{ name: 'Home', contents: home() }], {
                scripts: [
                    { script: text, imports: ['Home'], types: { light: 'Home.Light' }, bindings: { level: 1 } },
                    { script: text, imports: ['Home'], types: { light: 'Home.Light', level: 'Number' } },
                    { script: text, imports: [{ module: 'Home' }], types: { light: 'Home.Light' }, bindings: { level: null } },
                ],
            });
            const [script] = prepared.scripts;

            expect(prepared.scripts).toHaveLength(1);
            expect(Object.isFrozen(script.resolutions[0].resolution.type)).toBe(true);
            expect(JSON.parse(JSON.stringify(prepared))).toEqual(prepared);
            expect({ ...script, resolutions: script.resolutions.map(({ key, modules }) => ({ key, modules })) }).toEqual({
                text,
                imports: [{ module: 'Home' }],
                definition: JSON.parse(JSON.stringify(nexo.parse(text, { imports: ['Home'] }))),
                writtenAlone: ['/expression/result/objectFields/0/value/receiver'],
                hidden: ['/expression/result/objectFields/1/value'],
                negativeZeros: [],
                resolutions: [
                    { key: 'level:Nexo.Number;light:Home.Light', modules: [{ name: 'Home', digest: Preparation.digestOf(home()) }] },
                    { key: 'level:null=null;light:Home.Light', modules: [{ name: 'Home', digest: Preparation.digestOf(home()) }] },
                ],
            });
        });

        it('names each module the resolution read with every module the preparation registered before it, and none it read nothing of', () => {
            const modules = [{ name: 'Base', contents: base() }, { name: 'Home', contents: home() }, { name: 'Late', contents: {} }];
            const [own, homes] = nexo.prepare(modules, { scripts: [{ script: 'return 1' }, { script: 'return light.level', imports: ['Home'], types: { light: 'Home.Light' } }] }).scripts;

            expect(own.resolutions[0].modules).toEqual([]);
            expect(homes.resolutions[0].modules.map(({ name }) => name)).toEqual(['Base', 'Home']);
        });

        it('resolves each script as registry.resolve does, refusing what it refuses', () => {
            expectNexoError(errorThrownBy(() => preparing([{ script: 'return light.brightness', imports: ['Home'], types: { light: 'Home.Light' } }])), 'NEXO3001', 'validation');
            expect(errorThrownBy(() => preparing([{ script: 'return (', imports: ['Home'] }]))).toEqual(errorThrownBy(() => nexo.parse('return (', { imports: ['Home'] })));
            expectNexoError(errorThrownBy(() => preparing([{ script: 'return 1', imports: 'Home' }])), 'NEXO2008', 'structure');
            expectNexoError(errorThrownBy(() => preparing([{ script: 'return x', bindings: 'x' }])), 'NEXO2020', 'structure');
        });

        it('is refused scripts that are no list of scripts, each { script, imports, bindings, types }, and an option it takes none of', () => {
            for (const scripts of ['return 1', [null], [{}], [['return 1']], [{ script: 'return 1', values: {} }]]) {
                expectNexoError(errorThrownBy(() => nexo.prepare([], { scripts })), 'NEXO4568', 'module');
            }

            expectNexoError(errorThrownBy(() => nexo.prepare([], { script: [] })), 'NEXO2048', 'structure');
        });
    });

    describe('a binding given a type alone', () => {
        it('stands for every value of its type that decides nothing, so its resolution key is theirs', () => {
            const prepared = preparing([{ script: 'return { level = light.level, count = count, items = items }', imports: ['Home'], types: { light: 'Home.Light', count: 'Number', items: 'List<Number>' } }]);
            const registry = registryOf(prepared);

            expect(prepared.scripts[0].resolutions[0].key).toBe(registry.createBindings({ light: lightOf(3), count: 7, items: [1, 2] }).resolutionKey);
            expect(prepared.scripts[0].resolutions[0].key).toBe(registry.createBindings({ light: lightOf(3), count: 7, items: [] }, { types: { items: 'List<Number>' } }).resolutionKey);
        });

        it('stands for a value that is not null where its type is nullable', () => {
            const prepared = preparing([{ script: 'return light?.level', imports: ['Home'], types: { light: 'Home.Light?' } }]);
            const registry = registryOf(prepared);
            const { key } = prepared.scripts[0].resolutions[0];

            expect(key).toBe(registry.createBindings({ light: lightOf(3) }, { types: { light: 'Home.Light?' } }).resolutionKey);
            expect(key).not.toBe(registry.createBindings({ light: null }, { types: { light: 'Home.Light?' } }).resolutionKey);
        });

        it('is refused for a String or a Boolean, nullable or not, whose value decides a resolution, and for a type no binding holds or a name no binding takes', () => {
            for (const type of ['String', 'Boolean', 'String?', 'Nexo.Boolean?']) {
                const error = errorThrownBy(() => preparing([{ script: 'return x', types: { x: type } }]));

                expectNexoError(error, 'NEXO2050', 'structure');
                expect(error.location).toEqual({ binding: 'x' });
            }

            expectNexoError(errorThrownBy(() => preparing([{ script: 'return x', types: { x: 'Any' } }])), 'NEXO2044', 'structure');
            expectNexoError(errorThrownBy(() => preparing([{ script: 'return x', types: { x: 7 } }])), 'NEXO2044', 'structure');
            expectNexoError(errorThrownBy(() => preparing([{ script: 'return x', types: { '1x': 'Number' } }])), 'NEXO2033', 'structure');
            expectNexoError(errorThrownBy(() => preparing([{ script: 'return x', types: [] }])), 'NEXO2020', 'structure');
        });
    });

    describe('reading a script from a preparation', () => {
        it('reads a text the preparation holds from the definition it holds, the text unread, its locations read from the text where one is asked for', () => {
            const text = freshText('return light.level');
            const prepared = standingFor(preparing([{ script: 'return light.level', imports: ['Home'], types: { light: 'Home.Light' } }]), text);
            const { result: definition, parses } = counting(() => nexo.parse(text, { imports: ['Home'], prepared }));

            expect(parses).toBe(0);
            expect(definition).toEqual(nexo.parse('return light.level', { imports: ['Home'] }));
            expect(Object.isFrozen(definition.expression.result)).toBe(true);
            expect(nexo.validate(definition)).toBe(definition);
            expect(nexo.getLocation(definition, '/expression/result/receiver')).toEqual({ pointer: '/expression/result/receiver', offset: 7, line: 1, column: 8 });
            expect(nexo.parse(text, { imports: ['Home'] })).toBe(definition);
        });

        it('reads a resolution where the registry holds the modules it read, of their digests, neither reading the text nor resolving it, and evaluates as its resolution would', () => {
            const text = freshText('return { level = light.level, double = light.level * 2 }');
            const prepared = standingFor(preparing([{ script: text, imports: ['Home'], types: { light: 'Home.Light' } }]), text);
            const unprepared = nexo.createRegistry([nexo.createModule('Home', home())]).resolve(text, { light: lightOf(4) }, { imports: ['Home'] });
            const registry = registryOf(prepared);
            const { result: resolution, parses, resolutions } = counting(() => registry.resolve(text, { light: lightOf(4) }, { imports: ['Home'] }));

            expect({ parses, resolutions }).toEqual({ parses: 0, resolutions: 0 });
            expect(resolution.type).toBe(unprepared.type);
            expect(resolution.usedDeclarations.map(({ declaration, qualifiedName, pointer }) => [registry.getDeclaringModuleName(declaration), qualifiedName, pointer])).toEqual(unprepared.usedDeclarations.map(({ qualifiedName, pointer }) => ['Home', qualifiedName, pointer]));
            expect(resolution.isCurrent).toBe(true);
            expect(resolution.createEvaluator({ light: lightOf(5) }).evaluate().value).toEqual({ level: 5, double: 10 });
        });

        it('reads from the preparation resolve is given, or else from the one its registry was created with', () => {
            const text = freshText('return light.level + 1');
            const prepared = preparing([{ script: text, imports: ['Home'], types: { light: 'Home.Light' } }]);
            const homeModule = nexo.createModule('Home', home(), { prepared });
            const plain = nexo.createRegistry([homeModule]);

            expect(counting(() => plain.resolve(text, { light: lightOf(1) }, { imports: ['Home'], prepared })).resolutions).toBe(0);
            expect(counting(() => plain.resolve(text, { light: lightOf(1) }, { imports: ['Home'] })).resolutions).toBe(1);
            expect(counting(() => nexo.createRegistry([homeModule], { prepared }).resolve(text, { light: lightOf(1) }, { imports: ['Home'] })).resolutions).toBe(0);
        });

        it('resolves a script the preparation holds no resolution of for the bindings resolution key', () => {
            const text = freshText('return { kind = kind, level = light.level }');
            const prepared = preparing([{ script: text, imports: ['Home'], types: { light: 'Home.Light' }, bindings: { kind: 'lamp' } }]);
            const registry = registryOf(prepared);

            expect(counting(() => registry.resolve(text, { light: lightOf(1), kind: 'lamp' }, { imports: ['Home'] })).resolutions).toBe(0);
            expect(counting(() => registry.resolve(text, { light: lightOf(1), kind: 'spot' }, { imports: ['Home'] })).resolutions).toBe(1);
        });

        it('resolves where a module it read is of another digest, or created with every check, and refuses one the registry lacks as it refuses it unprepared', () => {
            const text = freshText('return light.level');
            const prepared = preparing([{ script: text, imports: ['Home'], types: { light: 'Home.Light' } }]);
            const bind = { light: lightOf(1) };
            const otherHome = withHome({}, { Light: [{ name: 'level', kind: 'property', result: 'Number', updates, impl: () => 9 }, { name: 'on', kind: 'property', result: 'Boolean', updates, impl: () => true }] });

            expect(counting(() => nexo.createRegistry([nexo.createModule('Home', home())], { prepared }).resolve(text, bind, { imports: ['Home'] })).resolutions).toBe(1);
            expect(counting(() => nexo.createRegistry([nexo.createModule('Home', otherHome, { prepared })], { prepared }).resolve(text, bind, { imports: ['Home'] })).resolutions).toBe(1);
            expectNexoError(errorThrownBy(() => nexo.createRegistry([], { prepared }).resolve(text, {}, { imports: ['Home'] })), 'NEXO3002', 'validation');
        });

        it('resolves where a module the preparation registered before one it read is missing or of another digest', () => {
            const text = freshText('return light.level');
            const prepared = preparing([{ script: text, imports: ['Home'], types: { light: 'Home.Light' } }], [{ name: 'Base', contents: base() }, { name: 'Home', contents: home() }]);
            const bind = { light: lightOf(1) };

            expect(counting(() => registryOf(prepared, [nexo.createModule('Base', base(), { prepared })]).resolve(text, bind, { imports: ['Home'] })).resolutions).toBe(0);
            expect(counting(() => registryOf(prepared).resolve(text, bind, { imports: ['Home'] })).resolutions).toBe(1);
            expect(counting(() => registryOf(prepared, [nexo.createModule('Base', {}, { prepared })]).resolve(text, bind, { imports: ['Home'] })).resolutions).toBe(1);
        });

        it('resolves a script that may recognize values where a module beside the preparation declares a typeOf, and reads one that may not', () => {
            const recognizing = freshText('return Home.anything()');
            const fixed = freshText('return light.level');
            const prepared = preparing([{ script: recognizing, imports: ['Home'] }, { script: fixed, imports: ['Home'], types: { light: 'Home.Light' } }]);
            const registry = registryOf(prepared);

            expect(counting(() => registry.resolve(recognizing, {}, { imports: ['Home'] })).resolutions).toBe(0);
            registry.registerModule(nexo.createModule('Other', {}));
            expect(counting(() => registry.resolve(recognizing, {}, { imports: ['Home'] })).resolutions).toBe(0);
            registry.registerModule(nexo.createModule('Tags', { typeOf: () => null }));
            expect(counting(() => registry.resolve(recognizing, {}, { imports: ['Home'] })).resolutions).toBe(1);
            expect(counting(() => registry.resolve(fixed, { light: lightOf(1) }, { imports: ['Home'] })).resolutions).toBe(0);
        });

        it('reads a definition given directly by the definition the preparation holds, a script prepared as text or as a definition alike', () => {
            const asText = freshText('return light.level - 1');
            const asDefinition = JSON.parse(JSON.stringify(nexo.parse(freshText('return light.level - 2'), { imports: ['Home'] })));
            const prepared = preparing([{ script: asText, imports: ['Home'], types: { light: 'Home.Light' } }, { script: asDefinition, types: { light: 'Home.Light' } }]);
            const registry = registryOf(prepared);
            const given = JSON.parse(JSON.stringify(nexo.parse(asText, { imports: ['Home'] })));

            expect(prepared.scripts.map(({ text, imports }) => ({ text, imports }))).toEqual([{ text: asText, imports: [{ module: 'Home' }] }, { text: null, imports: [] }]);
            expect(counting(() => registry.resolve(given, { light: lightOf(1) })).resolutions).toBe(0);
            expect(counting(() => registry.resolve(JSON.parse(JSON.stringify(asDefinition)), { light: lightOf(1) })).resolutions).toBe(0);
        });

        it('reads a definition as its text does: each parameter a name in scope hides written with ~, and each the text wrote alone read so where it resolves again', () => {
            const text = freshText('let level = 2\nreturn { at = level, given = ~level, other = count }');
            const prepared = standingFor(preparing([{ script: 'let level = 2\nreturn { at = level, given = ~level, other = count }', types: { level: 'Number', count: 'Number' } }]), text);
            const definition = nexo.parse(text, { prepared });

            expect(nexo.format(definition)).toBe(nexo.format('let level = 2\nreturn { at = level, given = ~level, other = count }'));
            expectNexoError(errorThrownBy(() => nexo.createRegistry([]).resolve(definition, { level: 1 })), 'NEXO3009', 'validation');
        });

        it('reads a number that is -0 as -0, which JSON writes as 0, and keeps it so for every later reading of the text', () => {
            const text = freshText('return [1, -0, 2]');
            const prepared = standingFor(preparing([{ script: 'return [1, -0, 2]' }]), text);
            const definition = nexo.parse(text, { prepared });

            expect(prepared.scripts[0].negativeZeros).toEqual(['/expression/result/items/1/value']);
            expect(Object.is(definition.expression.result.items[1].value, -0)).toBe(true);
            expect(nexo.format(text)).toBe(nexo.format('return [1, -0, 2]'));
            expect(Object.is(nexo.createRegistry([]).resolve(text).createEvaluator({}).evaluate().value[1], -0)).toBe(true);
        });

        it('reads a definition given directly from every script the preparation holds of it, a text and one laid out otherwise among them', () => {
            const [laid, otherwise] = [freshText('return n'), freshText('return  n')];
            const prepared = preparing([{ script: laid, types: { n: 'Number' } }, { script: otherwise, types: { n: 'Number' }, bindings: { s: 'x' } }]);
            const registry = nexo.createRegistry([], { prepared });
            const given = JSON.parse(JSON.stringify(nexo.parse(laid)));

            expect(counting(() => registry.resolve(given, { n: 1 })).resolutions).toBe(0);
            expect(counting(() => registry.resolve(given, { n: 1, s: 'x' })).resolutions).toBe(0);
        });

        it('resolves under no preparation where resolve is given null, whatever its registry was created with', () => {
            const text = freshText('return light.level * 3');
            const prepared = preparing([{ script: text, imports: ['Home'], types: { light: 'Home.Light' } }]);

            expect(counting(() => registryOf(prepared).resolve(text, { light: lightOf(1) }, { imports: ['Home'], prepared: null })).resolutions).toBe(1);
        });

        it('holds no script under a preparation another implementation made, or of another form, reading and resolving each script', () => {
            const text = freshText('return light.level');
            const prepared = standingFor(preparing([{ script: 'return light.level', imports: ['Home'], types: { light: 'Home.Light' } }]), text);

            for (const other of [{ ...prepared, implementation: '0.0.0' }, { ...prepared, format: 1 }]) {
                const { parses, resolutions } = counting(() => nexo.createRegistry([nexo.createModule('Home', home())]).resolve(freshText('return light.level'), { light: lightOf(1) }, { imports: ['Home'], prepared: other }));

                expect({ parses, resolutions }).toEqual({ parses: 1, resolutions: 1 });
            }
        });

        it('is refused a preparation whose scripts, resolutions or their parts are of another shape, as each is read', () => {
            const text = freshText('return light.level');
            const prepared = preparing([{ script: text, imports: ['Home'], types: { light: 'Home.Light' } }]);
            const [script] = prepared.scripts;
            const [resolution] = script.resolutions;
            const withScript = changed => ({ ...prepared, scripts: [{ ...script, ...changed }] });
            const withResolution = changed => withScript({ resolutions: [{ ...resolution, ...changed }] });
            const withWritten = changed => withResolution({ resolution: { ...resolution.resolution, ...changed } });
            const resolving = given => () => registryOf(prepared).resolve(text, { light: lightOf(1) }, { imports: ['Home'], prepared: given });

            for (const given of [{ ...prepared, scripts: {} }, withScript({ hidden: undefined }), withScript({ writtenAlone: [1] }), withResolution({ key: 1 }), withResolution({ modules: [{ name: 'Home' }] }), withWritten({ copies: 'none' }), withScript({ definition: { version: 38 } }), withScript({ negativeZeros: {} })]) {
                expectNexoError(errorThrownBy(resolving(given)), 'NEXO4566', 'module');
            }

            for (const given of [withWritten({ type: ['x', 0] }), withWritten({ type: ['n', '/expression/nowhere'] }), withWritten({ usedDeclarations: ['d', 'Home:members/99'] }), withWritten({ usedDeclarations: 5 }), withWritten({ type: 'Number' }), withWritten({ deferredAccesses: ['a', 0, [{ pointer: 1 }], true] })]) {
                expectNexoError(errorThrownBy(resolving(given)), 'NEXO4566', 'module');
            }

            const unread = freshText('return light.level');

            expectNexoError(errorThrownBy(() => nexo.parse(unread, { imports: ['Home'], prepared: standingFor(withScript({ writtenAlone: ['/expression/nowhere'] }), unread) })), 'NEXO4566', 'module');
            expectNexoError(errorThrownBy(() => nexo.parse(unread, { imports: ['Home'], prepared: standingFor(withScript({ negativeZeros: ['/expression/result'] }), unread) })), 'NEXO4566', 'module');
        });

        it('is refused an option parse and resolve take none of, and a preparation of another shape', () => {
            expectNexoError(errorThrownBy(() => nexo.parse('return 1', { prepare: null })), 'NEXO2048', 'structure');
            expectNexoError(errorThrownBy(() => nexo.createRegistry([]).resolve('return 1', {}, { prepare: null })), 'NEXO2048', 'structure');
            expectNexoError(errorThrownBy(() => nexo.parse('return 1', { prepared: 'prepared' })), 'NEXO4566', 'module');
            expectNexoError(errorThrownBy(() => nexo.createRegistry([]).resolve('return 1', {}, { prepared: { format: 1 } })), 'NEXO4566', 'module');
        });
    });
});
