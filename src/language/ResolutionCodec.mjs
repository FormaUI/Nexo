/**
 * ResolutionCodec — a resolved definition written as plain data a host keeps as JSON, and read back, against a registry holding the same modules and with the same definition, into a resolved definition that evaluates as
 * the one written
 */

import { DefinitionValidator } from './DefinitionValidator.mjs';
import { NexoErrors } from './NexoError.mjs';
import { ResolvedDefinition } from './ResolvedDefinition.mjs';
import { Type } from './Type.mjs';
import { Vocabulary } from './vocabulary/Vocabulary.mjs';

/** The parts a written resolution holds. */
const WRITTEN_KEYS = ['copies', 'type', 'hostCall', 'resolutions', 'usedDeclarations', 'deferredAccesses', 'mayRecognize'];

/** The lists of a module whose declarations a resolution names, and Nexo's own value types, which its own module declares through a form of its own. */
const DECLARATION_LISTS = ['types', 'members', 'typeSelectors', 'mappings', 'observationTypes', 'observationTargets'];
const OWN_VALUE_TYPES = 'valueTypes';

export class ResolutionCodec {
    /** Whether every resolution is written and read back before it is used, which tests of the codec turn on; off otherwise. */
    static #isVerifying = false;

    /**
     * The place of every part of every declaration each registry's modules hold, by the registry, with the revision it was found at: valid until the registry's revision changes, as a registration changes it, and
     * released with the registry. Preparing writes each script's resolutions against one registry, and finding the places walks every declaration, which would be walked again for each resolution: preparing 40
     * scripts against DOMQL's module measured about half a millisecond a script faster with it.
     * @type {WeakMap<object, { revision: number, places: Map<object, string> }>}
     */
    static #places = new WeakMap();

    /**
     * The resolved definition written as plain data, beside its definition, which is written apart: the copies of function bodies its calls resolved, each by where it stands and the body it copies, its type, its host
     * call, what each node resolved to, its used declarations and deferred accesses, and whether it may recognize a value; and the names of the modules it read, those holding a declaration it names and those
     * declaring a type it holds. A node is written by its pointer, a declaration, or any part of one, by its place in its module, a type by its parts, -0, NaN and an infinity by their text, which JSON writes as other
     * values, and every other value as it stands, an object or a list met twice written once. A resolution holding a function, a symbol or a big integer, a value of another class, a map keyed by an object, or a declaration the registry holds at no place of a module's, is refused (NEXO4569).
     * @param {ResolvedDefinition} resolved
     * @param {import('./vocabulary/NexoRegistry.mjs').NexoRegistry} registry The registry it was resolved against.
     * @returns {{ written: object, moduleNames: string[] }}
     */
    static write(resolved, registry) {
        const pointers = ResolutionCodec.#pointersOf(resolved.definition, resolved.functionBodyCopies);
        const places = ResolutionCodec.#placesOf(registry);
        const ids = new Map();
        const moduleNames = new Set();

        const encode = value => {
            if (value === undefined) {
                return ['u'];
            }

            if (value === null || typeof value !== 'object') {
                if (typeof value === 'function' || typeof value === 'symbol' || typeof value === 'bigint') {
                    throw ResolutionCodec.#refusal(`a ${typeof value} no declaration holds`);
                }

                // JSON writes -0, NaN and the infinities as other values, so each is written by its text.
                if (typeof value === 'number' && (Object.is(value, -0) || !Number.isFinite(value))) {
                    return ['f', Object.is(value, -0) ? '-0' : String(value)];
                }

                return value;
            }

            if (pointers.has(value)) {
                return ['n', pointers.get(value)];
            }

            if (places.has(value)) {
                const place = places.get(value);

                moduleNames.add(place.slice(0, place.indexOf(':')));

                return ['d', place];
            }

            if (ids.has(value)) {
                return ['r', ids.get(value)];
            }

            if (registry.getDeclaringModuleName(value) !== undefined) {
                throw ResolutionCodec.#refusal(`the declaration '${value.name ?? '[]'}', which no module holds at a place of its own`);
            }

            const id = ids.size;

            ids.set(value, id);

            if (value instanceof Type) {
                if (value.moduleName !== null) {
                    moduleNames.add(value.moduleName);
                }

                return ['t', id, value.kind, value.name, value.moduleName, value.typeArguments.map(encode), value.fieldTypes === null ? null : encode(value.fieldTypes), value.objectExpression === null ? null : encode(value.objectExpression), value.functions === null ? null : encode(value.functions), value.isNullable];
            }

            if (value instanceof Map) {
                return ['m', id, [...value].map(([key, item]) => {
                    if (key !== null && typeof key === 'object') {
                        throw ResolutionCodec.#refusal('a map keyed by an object');
                    }

                    return [key, encode(item)];
                })];
            }

            if (Array.isArray(value)) {
                return ['a', id, value.map(encode), Object.isFrozen(value)];
            }

            const prototype = Object.getPrototypeOf(value);

            if (prototype !== Object.prototype && prototype !== null) {
                throw ResolutionCodec.#refusal(`a value of the class ${prototype?.constructor?.name ?? 'unnamed'}`);
            }

            return ['o', id, Object.keys(value).map(key => [key, encode(value[key])]), Object.isFrozen(value)];
        };

        const written = {
            copies: resolved.functionBodyCopies.map(({ pointer, bodyPointer }) => [pointer, bodyPointer]),
            type: encode(resolved.type),
            hostCall: encode(resolved.hostCall),
            resolutions: [...resolved.resolutionEntries].map(([pointer, resolution]) => [pointer, encode(resolution)]),
            usedDeclarations: encode(resolved.usedDeclarations),
            deferredAccesses: encode(resolved.deferredAccesses),
            mayRecognize: resolved.mayRecognize,
        };

        return { written, moduleNames: [...moduleNames] };
    }

    /**
     * The resolved definition written, read back against the registry with the definition it resolved, which a host holds already: each copy of a function's body made again from the body it copies, in the order they were
     * made, so a copy within a copy finds its body; every node at its pointer, every declaration at its place, and every other value as it was written. What no resolution is written as, a node the definition holds
     * none of, a place no module of the registry holds, and a part of another shape than `write` writes among it, is refused as an entry of another shape than a manifest holds (NEXO4566).
     * @param {object} written What `write` answered as written, of the shape `isWritten` checks.
     * @param {import('./vocabulary/NexoRegistry.mjs').NexoRegistry} registry A registry holding the modules it was resolved against.
     * @param {object} definition The canonical definition it resolved.
     */
    static read(written, registry, definition) {
        const nodes = new Map();
        const pointers = new WeakMap();
        const record = (node, pointer) => {
            ResolutionCodec.#walkNodes(node, pointer, (each, at) => {
                nodes.set(at, each);
                pointers.set(each, at);
            });
        };

        record(definition, '');

        const functionBodyCopies = written.copies.map(([pointer, bodyPointer]) => {
            const node = DefinitionValidator.copyOf(ResolutionCodec.#nodeAt(nodes, bodyPointer));

            record(node, pointer);

            return { node, pointer, bodyPointer };
        });

        const objects = new Map();
        const decode = value => {
            if (!Array.isArray(value)) {
                return value;
            }

            switch (value[0]) {
                case 'u':
                    return undefined;
                case 'f':
                    return Number(value[1]);
                case 'n':
                    return ResolutionCodec.#nodeAt(nodes, value[1]);
                case 'd':
                    return ResolutionCodec.#declarationAt(registry, value[1]);
                case 'r':
                    // A value is written in full where it is met first, so one referred to before it is read was written by no `write`.
                    if (!objects.has(value[1])) {
                        throw ResolutionCodec.#misread(`a value referred to before it is written, '${value[1]}'`);
                    }

                    return objects.get(value[1]);
                case 't': {
                    const [, id, kind, name, moduleName, typeArguments, fieldTypes, objectExpression, functions, isNullable] = value;

                    if (!Array.isArray(typeArguments)) {
                        throw ResolutionCodec.#misread('a type whose type arguments are no list');
                    }
                    const type = ResolutionCodec.#typeOf(kind, { name, moduleName, typeArguments: typeArguments.map(decode), fieldTypes: fieldTypes === null ? null : decode(fieldTypes), objectExpression: objectExpression === null ? null : decode(objectExpression), functions: functions === null ? null : decode(functions), isNullable });

                    objects.set(id, type);

                    return type;
                }
                case 'm': {
                    const map = new Map();

                    objects.set(value[1], map);
                    ResolutionCodec.#partsOf(value, true).forEach(([key, item]) => map.set(key, decode(item)));

                    return map;
                }
                case 'a': {
                    const list = [];

                    objects.set(value[1], list);
                    ResolutionCodec.#partsOf(value, false).forEach(item => list.push(decode(item)));

                    return value[3] ? Object.freeze(list) : list;
                }
                case 'o': {
                    const object = {};

                    objects.set(value[1], object);
                    ResolutionCodec.#partsOf(value, true).forEach(([key, item]) => {
                        object[key] = decode(item);
                    });

                    return value[3] ? Object.freeze(object) : object;
                }
                default:
                    throw ResolutionCodec.#misread(`a value written as '${value[0]}'`);
            }
        };

        // A value met twice is written in full where it is met first, so each part is read in the order it was written.
        const type = decode(written.type);
        const hostCall = decode(written.hostCall);
        const resolutions = new Map(written.resolutions.map(([pointer, resolution]) => [pointer, decode(resolution)]));
        const usedDeclarations = decode(written.usedDeclarations);
        const deferredAccesses = decode(written.deferredAccesses);
        const isUse = use => use !== null && typeof use === 'object' && typeof use.pointer === 'string';

        // What a resolution is made of is read as it was written, so each part is of the kind its resolution takes.
        if (
            !(type === null || type instanceof Type) ||
            !(hostCall === null || (typeof hostCall === 'object' && typeof hostCall.pointer === 'string')) ||
            !Array.isArray(usedDeclarations) ||
            !usedDeclarations.every(use => isUse(use) && use.declaration !== null && typeof use.declaration === 'object') ||
            !Array.isArray(deferredAccesses) ||
            !deferredAccesses.every(access => isUse(access) && Array.isArray(access.candidates))
        ) {
            throw ResolutionCodec.#misread('a part of another kind than its resolution takes');
        }

        return new ResolvedDefinition(definition, type, hostCall, resolutions, pointers, usedDeclarations, deferredAccesses, functionBodyCopies, written.mayRecognize);
    }

    /**
     * Whether the value is a resolution of the shape `write` writes: its parts, each copy of a function's body a pair of pointers, each node's resolution its pointer and its value, and whether it may recognize a
     * value, a Boolean. What each part holds is checked as it is read.
     */
    static isWritten(value) {
        const isPairOf = (pair, isValue) => Array.isArray(pair) && pair.length === 2 && typeof pair[0] === 'string' && isValue(pair[1]);

        return (
            value !== null &&
            typeof value === 'object' &&
            !Array.isArray(value) &&
            Object.keys(value).length === WRITTEN_KEYS.length &&
            WRITTEN_KEYS.every(key => Object.hasOwn(value, key)) &&
            Array.isArray(value.copies) &&
            value.copies.every(pair => isPairOf(pair, bodyPointer => typeof bodyPointer === 'string')) &&
            Array.isArray(value.resolutions) &&
            value.resolutions.every(pair => isPairOf(pair, () => true)) &&
            typeof value.mayRecognize === 'boolean'
        );
    }

    /** The items of a written list, or the entries of a written map or object, each a pair of its key and its value; parts of another shape are refused (NEXO4566). */
    static #partsOf(value, isPairs) {
        const parts = value[2];

        if (!Array.isArray(parts) || (isPairs && !parts.every(part => Array.isArray(part) && part.length === 2))) {
            throw ResolutionCodec.#misread(`a ${isPairs ? 'map or an object whose entries are no pairs' : 'list whose items are no list'}`);
        }

        return parts;
    }

    /** Turns on writing and reading back every resolution before it is used, for the tests of the codec. */
    static verifyEveryResolution() {
        ResolutionCodec.#isVerifying = true;
    }

    /** The resolved definition, written and read back where every resolution is verified, and as it is otherwise. */
    static throughWhenVerifying(resolved, registry) {
        return ResolutionCodec.#isVerifying ? ResolutionCodec.read(JSON.parse(JSON.stringify(ResolutionCodec.write(resolved, registry).written)), registry, resolved.definition) : resolved;
    }

    /** The pointer of every node of the definition and of each copy of a function's body, by the node. */
    static #pointersOf(definition, functionBodyCopies) {
        const pointers = new Map();

        ResolutionCodec.#walkNodes(definition, '', (node, pointer) => pointers.set(node, pointer));
        functionBodyCopies.forEach(({ node, pointer }) => ResolutionCodec.#walkNodes(node, pointer, (each, at) => pointers.set(each, at)));

        return pointers;
    }

    /** Calls the visit with each object and list the node holds, the node among them, and the JSON Pointer each stands at. */
    static #walkNodes(node, pointer, visit) {
        if (node === null || typeof node !== 'object') {
            return;
        }

        visit(node, pointer);

        for (const [key, item] of Object.entries(node)) {
            ResolutionCodec.#walkNodes(item, `${pointer}/${String(key).replaceAll('~', '~0').replaceAll('/', '~1')}`, visit);
        }
    }

    /** The node at the pointer, among the definition's and its copies' nodes. */
    static #nodeAt(nodes, pointer) {
        if (!nodes.has(pointer)) {
            throw ResolutionCodec.#misread(`a node at '${pointer}', which neither the definition nor a copy of a function's body holds`);
        }

        return nodes.get(pointer);
    }

    /**
     * The place of every object and list each module of the registry declares, by the object: the module, the list it stands in, and the path to it within its declaration, Nexo's own value types under their own
     * list. A part two declarations share keeps the first place it is found at.
     */
    static #placesOf(registry) {
        const kept = ResolutionCodec.#places.get(registry);

        if (kept !== undefined && kept.revision === registry.revision) {
            return kept.places;
        }

        const places = new Map();
        const walk = (value, place) => {
            if (value === null || typeof value !== 'object' || places.has(value)) {
                return;
            }

            places.set(value, place);

            for (const [key, item] of Object.entries(value)) {
                walk(item, `${place}/${key}`);
            }
        };

        for (const name of registry.moduleNames) {
            const module = registry.getModule(name);

            if (name === Vocabulary.moduleName) {
                walk(Vocabulary.valueTypes, `${name}:${OWN_VALUE_TYPES}`);
            }

            DECLARATION_LISTS.forEach(list => walk(module[list], `${name}:${list}`));
        }

        ResolutionCodec.#places.set(registry, { revision: registry.revision, places });

        return places;
    }

    /** The object at a place a module declares, as `#placesOf` names it. */
    static #declarationAt(registry, place) {
        const separator = place.indexOf(':');
        const [list, ...path] = place.slice(separator + 1).split('/');
        const moduleName = place.slice(0, separator);
        const module = registry.getModule(moduleName);
        let value = list === OWN_VALUE_TYPES && moduleName === Vocabulary.moduleName ? Vocabulary.valueTypes : DECLARATION_LISTS.includes(list) ? module?.[list] : undefined;

        for (const key of path) {
            value = value?.[key];
        }

        if (value === undefined || value === null || typeof value !== 'object') {
            throw ResolutionCodec.#misread(`a declaration at '${place}', which the registry holds none of`);
        }

        return value;
    }

    /** The type of the kind and parts written, Nexo's own null, never and any the very types it uses. */
    static #typeOf(kind, parts) {
        if (kind === 'null') {
            return Type.null;
        }

        if ((kind === 'never' || kind === 'any') && !parts.isNullable) {
            return kind === 'never' ? Type.never : Type.any;
        }

        return new Type(kind, parts);
    }

    /** The refusal of a resolution holding what no manifest can hold, as `nexo.prepare` writes it. */
    static #refusal(what) {
        return NexoErrors.module('NEXO4569', `nexo.prepare writes a script's resolution into its manifest as data, and this one holds ${what}, which no manifest can hold`, {});
    }

    /** The refusal of a written resolution holding what `write` writes none of, as an entry of another shape than a manifest holds. */
    static #misread(what) {
        return NexoErrors.module('NEXO4566', `A manifest holds each resolution as nexo.prepare wrote it, and one holds ${what}`, {});
    }
}
