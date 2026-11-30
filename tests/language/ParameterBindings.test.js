import { describe, it, expect } from 'vitest';
import { ParameterBindings } from '#nexo/language/ParameterBindings.mjs';
import { NexoModule } from '#nexo/language/vocabulary/NexoModule.mjs';
import { NexoRegistry } from '#nexo/language/vocabulary/NexoRegistry.mjs';
import { Vocabulary } from '#nexo/language/vocabulary/Vocabulary.mjs';
import { Light, withHome } from '../support/home.mjs';
import { errorThrownBy, expectNexoError } from '../support/errors.mjs';

const registry = new NexoRegistry([Vocabulary.module, new NexoModule('Home', withHome())]);

describe('ParameterBindings', () => {
    describe('prepared bindings', () => {
        it('binds each value given as any binding is, and stands each binding given a type alone for a value of that type that decides nothing', () => {
            const prepared = ParameterBindings.createPrepared(registry, { kind: 'lamp', count: 2 }, { light: 'Home.Light', count: 'Number', levels: 'List<Number>' });
            const stand = prepared.readValue('light');

            expect(['kind', 'count', 'light', 'levels'].map(name => [prepared.has(name), String(prepared.getType(name))])).toEqual([
                [true, 'String'],
                [true, 'Number'],
                [true, 'Light'],
                [true, 'List<Number>'],
            ]);
            expect([prepared.readValue('kind'), prepared.readValue('count')]).toEqual(['lamp', 2]);
            expect(typeof stand === 'object' && stand !== null && Object.getPrototypeOf(stand) !== Object.prototype).toBe(true);
            expect(prepared.readValue('levels')).not.toBe(stand);
            expect(prepared.resolutionKey).toBe(new ParameterBindings(registry, { kind: 'lamp', count: 5, light: new Light('a'), levels: [1] }).resolutionKey);
        });

        it('refuses a binding given a type alone whose value decides, a type no binding holds, a name no binding takes, and bindings or types that are no plain object', () => {
            for (const [types, code] of [[{ x: 'String' }, 'NEXO2050'], [{ x: 'Boolean?' }, 'NEXO2050'], [{ x: 'Never' }, 'NEXO2044'], [{ x: 'Index' }, 'NEXO2044'], [{ 'not a name': 'Number' }, 'NEXO2033']]) {
                const error = errorThrownBy(() => ParameterBindings.createPrepared(registry, {}, types));

                expectNexoError(error, code, 'structure');
                expect(error.location).toEqual({ binding: Object.keys(types)[0] });
            }

            expectNexoError(errorThrownBy(() => ParameterBindings.createPrepared(registry, [], {})), 'NEXO2020', 'structure');
            expectNexoError(errorThrownBy(() => ParameterBindings.createPrepared(registry, {}, 'Number')), 'NEXO2020', 'structure');
        });
    });
});
