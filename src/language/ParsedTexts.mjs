/**
 * ParsedTexts — the definitions of the source texts parsed most recently, each with the imports a host supplied to it, a text a preparation holds read from its definition there
 */

import { DefinitionValidator } from './DefinitionValidator.mjs';
import { Lowering } from './Lowering.mjs';
import { NexoErrors } from './NexoError.mjs';
import { Parser } from './Parser.mjs';
import { TextLocations } from './TextLocations.mjs';

/** The most texts whose definitions are kept. */
const CAPACITY = 256;

export class ParsedTexts {
    /** Each kept text's definition, by the imports supplied to it and the text, the least recently parsed first. @type {Map<string, object>} */
    static #definitionCache = new Map();

    /** @type {WeakMap<object, TextLocations>} */
    static #locations = new WeakMap();

    /** Where each part of the definition came from: in its text, for one parsed from text, or in the definition its caller supplied, where validation moved a part; null otherwise. */
    static locationsOf(definition) {
        return ParsedTexts.#locations.get(definition) ?? DefinitionValidator.locationsOf(definition);
    }

    /** The text the definition was parsed from, or null for a definition not parsed from text. */
    static textOf(definition) {
        return ParsedTexts.#locations.get(definition)?.text ?? null;
    }

    /** The key a text's definition is kept by, read with the imports a host supplies: the imports, which decide how it reads, and the text. */
    static keyOf(text, suppliedImports = []) {
        return `${JSON.stringify(suppliedImports)}|${text}`;
    }

    /** The key the definition is kept by, for one parsed from text, or null for a definition not parsed from text. */
    static keyOfDefinition(definition) {
        const locations = ParsedTexts.#locations.get(definition);

        return locations === undefined ? null : ParsedTexts.keyOf(locations.text, locations.suppliedImports);
    }

    /**
     * The validated, frozen definition the text parses into with the imports a host supplies, kept for the next parse of the same text with the same imports. A definition depends on its text and those imports alone, so a
     * kept one stays valid for good; the 256 asked for most recently are kept, a kept one asked for again counting as the latest, the least recently asked for released as another is kept, and its locations are released
     * with it. A text that fails to parse is kept by none, so parsing it again refuses it again. A text a preparation holds is read from the definition it holds, trusted as the preparation is, without reading the
     * text, which its locations read where one is asked for.
     * @param {string} text
     * @param {readonly object[]} [suppliedImports] The imports a host supplies, in a definition's shape, each once and in order of the local name it gives, checked already.
     * @param {ReadonlyMap<string, { definition: object, writtenAlone: readonly string[], hidden: readonly string[], negativeZeros: readonly string[] }> | null} [preparedDefinitions] The definition each text a preparation
     * holds reads into, by the key it is kept by, with the pointer of each parameter the text wrote alone, of each one hidden where it stands, and of each number that is -0, which JSON writes as 0.
     */
    static parse(text, suppliedImports = [], preparedDefinitions = null) {
        const key = ParsedTexts.keyOf(text, suppliedImports);
        const kept = ParsedTexts.#definitionCache.get(key);

        if (kept) {
            ParsedTexts.#definitionCache.delete(key);
            ParsedTexts.#definitionCache.set(key, kept);

            return kept;
        }

        const prepared = preparedDefinitions?.get(key);
        const locations = new TextLocations(text, suppliedImports);
        let validated;

        if (prepared === undefined) {
            // The tree is lowered and let go: a kept definition holds its text, read again for its locations where one is asked for, never its tokens or their trivia.
            const { definition, scriptParametersWrittenAlone } = Lowering.lower(new Parser(text, suppliedImports).parse(), suppliedImports);

            validated = new DefinitionValidator(locations, scriptParametersWrittenAlone).validate(definition);
        } else {
            const { definition, writtenAlone, hidden, negativeZeros } = prepared;

            validated = DefinitionValidator.trustPrepared(definition, ParsedTexts.#parametersAt(definition, writtenAlone), ParsedTexts.#parametersAt(definition, hidden), ParsedTexts.#zerosAt(definition, negativeZeros));
        }

        ParsedTexts.#locations.set(validated, locations);
        ParsedTexts.#definitionCache.set(key, validated);

        if (ParsedTexts.#definitionCache.size > CAPACITY) {
            ParsedTexts.#definitionCache.delete(ParsedTexts.#definitionCache.keys().next().value);
        }

        return validated;
    }

    /** The parameters of a prepared definition at the pointers given, each found at its own; a pointer at no parameter of the definition is refused as an entry of another shape than a preparation holds (NEXO4566). */
    static #parametersAt(definition, pointers) {
        const parameters = new Set();

        for (const pointer of pointers) {
            const { holder, key } = ParsedTexts.#partAt(definition, pointer);
            const node = holder?.[key];

            if (node?.kind !== 'scriptParameter') {
                ParsedTexts.#refusePart('a parameter', pointer);
            }

            parameters.add(node);
        }

        return parameters;
    }

    /** The keys of each part of a prepared definition whose number JSON wrote as 0 where it held -0, by the part; a pointer at no 0 is refused as an entry of another shape than a preparation holds (NEXO4566). */
    static #zerosAt(definition, pointers) {
        const zeros = new Map();

        for (const pointer of pointers) {
            const { holder, key } = ParsedTexts.#partAt(definition, pointer);

            if (holder?.[key] !== 0) {
                ParsedTexts.#refusePart('a number that is -0', pointer);
            }

            zeros.set(holder, (zeros.get(holder) ?? new Set()).add(key));
        }

        return zeros;
    }

    /** The part of a prepared definition holding what stands at the pointer, and the key it stands at; null where no part holds it. */
    static #partAt(definition, pointer) {
        const segments = pointer.split('/').slice(1).map(part => part.replaceAll('~1', '/').replaceAll('~0', '~'));
        let holder = segments.length === 0 ? null : definition;

        for (const segment of segments.slice(0, -1)) {
            holder = holder !== null && typeof holder === 'object' && Object.hasOwn(holder, segment) ? holder[segment] : null;
        }

        const key = segments.at(-1);

        return holder !== null && typeof holder === 'object' && Object.hasOwn(holder, key) ? { holder, key } : { holder: null, key };
    }

    /** Refuses a prepared definition's pointer at no part of the kind it names. */
    static #refusePart(what, pointer) {
        throw NexoErrors.module('NEXO4566', `A preparation holds each script as nexo.prepare made it, and one names ${what} at '${pointer}', where its definition holds none`, {});
    }
}
