import { describe, it, expect } from 'vitest';
import { Evaluator } from '#nexo/language/Evaluator.mjs';
import { LanguageResolver } from '#nexo/language/LanguageResolver.mjs';
import { ParameterBindings } from '#nexo/language/ParameterBindings.mjs';
import { ParsedTexts } from '#nexo/language/ParsedTexts.mjs';
import { ResolutionCodec } from '#nexo/language/ResolutionCodec.mjs';
import { ResolvedDefinition } from '#nexo/language/ResolvedDefinition.mjs';
import { Type } from '#nexo/language/Type.mjs';
import { Declarations } from '#nexo/language/vocabulary/Declarations.mjs';
import { NexoModule } from '#nexo/language/vocabulary/NexoModule.mjs';
import { NexoRegistry } from '#nexo/language/vocabulary/NexoRegistry.mjs';
import { Vocabulary } from '#nexo/language/vocabulary/Vocabulary.mjs';
import { constantUpdates } from '../support/updates.mjs';
import { extensionDeclaration } from '../support/declarations.mjs';
import { errorThrownBy, expectNexoError } from '../support/errors.mjs';

/** A shop whose `Strings` extension gives a string `trim`, and whose `isSmall` is a module function. */
const shop = () =>
    new NexoModule('shop', {
        types: [extensionDeclaration('Strings', 'String', [Declarations.createFunctionDeclaration('trim', 'String', { updates: constantUpdates, impl: ({ receiver }) => receiver.trim() })])],
        members: [Declarations.createFunctionDeclaration('isSmall', 'Boolean', { updates: constantUpdates, parameters: [Declarations.createValueParameterDeclaration('n', 'Number')], impl: ({ args }) => args.n < 3 })],
    });

const values = { numbers: [1, 2, 3], word: ' oat ' };

/** The text resolved against the registry, with the values bound. */
const resolving = (registry, text) => {
    const definition = ParsedTexts.parse(text, [{ module: 'shop' }]);

    return new LanguageResolver(registry, new ParameterBindings(registry, values), ParsedTexts.locationsOf(definition)).resolveDefinition(definition);
};

/** The resolution written, kept as JSON and read back against the registry with its definition. */
const roundTrip = (resolved, registry) => ResolutionCodec.read(JSON.parse(JSON.stringify(ResolutionCodec.write(resolved, registry).written)), registry, resolved.definition);

/** What the resolution evaluates to, with the values bound. */
const evaluated = (resolved, registry) => new Evaluator(registry, resolved, new ParameterBindings(registry, values), {}, ParsedTexts.locationsOf(resolved.definition)).evaluate().value;

describe('ResolutionCodec', () => {
    it('writes a resolution as data and reads it back against the registry into one that resolved alike and evaluates alike', () => {
        const registry = new NexoRegistry([Vocabulary.module, shop()]);
        const resolved = resolving(registry, 'let twice = x => [x, x]\nreturn { small = numbers.where(shop.isSmall(it)), trimmed = word:trim(), pairs = { n = twice(numbers.count), w = twice(word) } }');
        const read = roundTrip(resolved, registry);

        expect(String(read.type)).toBe(String(resolved.type));
        expect(read.functionBodyCopies.map(({ pointer, bodyPointer }) => [pointer, bodyPointer])).toEqual(resolved.functionBodyCopies.map(({ pointer, bodyPointer }) => [pointer, bodyPointer]));
        expect(read.functionBodyCopies).toHaveLength(2);
        expect(read.usedDeclarations.map(({ declaration, pointer }) => [declaration, pointer])).toEqual(resolved.usedDeclarations.map(({ declaration, pointer }) => [declaration, pointer]));
        expect(read.usedDeclarations.every(({ declaration }, index) => declaration === resolved.usedDeclarations[index].declaration)).toBe(true);
        expect(read.mayRecognize).toBe(resolved.mayRecognize);
        expect(evaluated(read, registry)).toEqual(evaluated(resolved, registry));
        expect(evaluated(read, registry)).toEqual({ small: [1, 2], trimmed: 'oat', pairs: { n: [3, 3], w: [' oat ', ' oat '] } });
    });

    it('writes each declaration by its place in its module, a value met twice once, and names the modules it read', () => {
        const registry = new NexoRegistry([Vocabulary.module, shop()]);
        const { written, moduleNames } = ResolutionCodec.write(resolving(registry, 'return word:trim()'), registry);
        const text = JSON.stringify(written);

        expect(text).toContain('["d","shop:types/0/members/0"]');
        expect(text).toContain('["r",');
        expect(moduleNames).toEqual(expect.arrayContaining(['shop']));
        expect(moduleNames).not.toContain('Other');
    });

    it('finds every place again once a registration changes the registry', () => {
        const registry = new NexoRegistry([Vocabulary.module]);

        ResolutionCodec.write(resolving(new NexoRegistry([Vocabulary.module, shop()]), 'return numbers.count'), registry);
        registry.registerModule(shop());

        const resolved = resolving(registry, 'return word:trim()');

        expect(evaluated(roundTrip(resolved, registry), registry)).toBe('oat');
    });

    it('refuses a resolution holding a function, a symbol, a big integer, a value of another class, a map keyed by an object or a declaration at no place of its module', () => {
        const registry = new NexoRegistry([Vocabulary.module, shop()]);
        const definition = ParsedTexts.parse('return 1');
        const holding = value => new ResolvedDefinition(definition, Type.createNamedType('Number'), null, new Map([['/expression', { kind: 'value', value }]]), new WeakMap(), [], [], [], false);
        const declared = { name: 'loose' };
        const claiming = { moduleNames: registry.moduleNames, getModule: name => registry.getModule(name), revision: -1, getDeclaringModuleName: value => (value === declared ? 'shop' : undefined) };

        for (const value of [() => 1, Symbol('one'), 1n, new Date(0), new Map([[{}, 1]])]) {
            expectNexoError(errorThrownBy(() => ResolutionCodec.write(holding(value), registry)), 'NEXO4569', 'module');
        }

        expectNexoError(errorThrownBy(() => ResolutionCodec.write(holding(declared), claiming)), 'NEXO4569', 'module');
    });

    it('writes -0, NaN and the infinities by their text, which JSON writes as other values, and reads each back as itself', () => {
        const registry = new NexoRegistry([Vocabulary.module]);
        const definition = ParsedTexts.parse('return 1');
        const numbers = [-0, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, 0, 1.5];
        const resolved = new ResolvedDefinition(definition, Type.createNamedType('Number'), null, new Map([['/expression', { kind: 'value', numbers }]]), new WeakMap(), [], [], [], false);
        const read = ResolutionCodec.read(JSON.parse(JSON.stringify(ResolutionCodec.write(resolved, registry).written)), registry, definition);

        expect(read.getResolution('/expression').numbers.map(number => [Object.is(number, -0), number])).toEqual(numbers.map(number => [Object.is(number, -0), number]));
    });

    it('refuses to read a value written as no kind it writes, a node the definition holds none of, and a declaration at a place no module of the registry holds', () => {
        const registry = new NexoRegistry([Vocabulary.module, shop()]);
        const resolved = resolving(registry, 'return word:trim()');
        const { written } = ResolutionCodec.write(resolved, registry);

        for (const type of [['x', 0], ['n', '/expression/nowhere'], ['d', 'shop:members/9'], ['d', 'nowhere:members/0'], ['d', 'shop:elsewhere/0'], ['r', 99], ['t', 0, 'named', 'String', null, 'none', null, null, null, false], ['a', 0, 'none', false], ['m', 0, [1], false], ['o', 0, [['key']], false]]) {
            expectNexoError(errorThrownBy(() => ResolutionCodec.read({ ...written, type }, registry, resolved.definition)), 'NEXO4566', 'module');
        }
    });

    it('tells a resolution of the shape it writes from one of another', () => {
        const registry = new NexoRegistry([Vocabulary.module, shop()]);
        const { written } = ResolutionCodec.write(resolving(registry, 'return word:trim()'), registry);

        expect(ResolutionCodec.isWritten(JSON.parse(JSON.stringify(written)))).toBe(true);

        for (const changed of [{ copies: 'none' }, { copies: [['/expression']] }, { resolutions: [[1, ['u']]] }, { mayRecognize: 'yes' }, { extra: 1 }]) {
            expect(ResolutionCodec.isWritten({ ...written, ...changed })).toBe(false);
        }

        expect([null, [], 'written'].map(value => ResolutionCodec.isWritten(value))).toEqual([false, false, false]);
    });
});
