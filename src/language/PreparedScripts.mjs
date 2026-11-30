/**
 * PreparedScripts — the scripts a preparation resolves ahead of time, each written as data with its definition and its resolutions, and read back where a registry would resolve it alike
 */

import { ObjectUtils } from '../common/ObjectUtils.mjs';
import { DefinitionValidator } from './DefinitionValidator.mjs';
import { Imports } from './Imports.mjs';
import { LanguageResolver } from './LanguageResolver.mjs';
import { NexoErrors } from './NexoError.mjs';
import { ParameterBindings } from './ParameterBindings.mjs';
import { ParsedTexts } from './ParsedTexts.mjs';
import { ResolutionCodec } from './ResolutionCodec.mjs';
import { Versions } from './Versions.mjs';
import { Preparation } from './vocabulary/Preparation.mjs';
import { Vocabulary } from './vocabulary/Vocabulary.mjs';

/** The keys a host gives a script to prepare, of which `script` alone is required. */
const SCRIPT_OPTION_KEYS = ['script', 'imports', 'bindings', 'types'];

/** The keys each script a preparation holds, and each of its resolutions, hold. */
const SCRIPT_KEYS = ['text', 'imports', 'definition', 'writtenAlone', 'hidden', 'negativeZeros', 'resolutions'];
const RESOLUTION_KEYS = ['key', 'modules', 'resolution'];

export class PreparedScripts {
    /**
     * Each preparation's scripts, indexed: each script given as text by the key a parsed text is kept by, the scripts of each definition by the definition as JSON, found where a definition not parsed from text is first
     * resolved, and each module's digest by its name. Valid for good, since a preparation is read as it is given and a host changes none it has given, and released with the preparation; built, each script's shape
     * checked, where a preparation is first read for a script, so a host that reads none builds none. Finding a script by scanning the preparation's scripts would make each key again at every reading, its
     * imports written as JSON: reading 40 prepared texts in a process of their own measured about 4.2 ms in Node without the index, and about 1.9 with it.
     * @type {WeakMap<object, { byText: Map<string, object>, byDefinition: Map<string, object[]> | null, digests: Map<string, string> }>}
     */
    static #indexes = new WeakMap();

    /**
     * The scripts given, each `{ script, imports, bindings, types }`, resolved against the registry the preparation registered its modules in, as `registry.resolve` resolves them and refusing what it refuses, with
     * prepared bindings, each binding a type is declared for and no value given standing for a value of that type. Each script holds its text, or null for one given as a definition, the imports supplied to it, its
     * definition, the pointer of each parameter its text wrote alone, of each one a name in scope hides and of each number that is -0, which JSON writes as 0, and its resolutions, one for each resolution key its
     * bindings give. Each resolution holds its key, the
     * modules it read, by name and digest, with every module registered before each, and the resolution written as data. Scripts that are no list of scripts of that shape are refused (NEXO4568).
     * @param {unknown} scripts What a host gave as the scripts to prepare.
     * @param {import('./vocabulary/NexoRegistry.mjs').NexoRegistry} registry The registry the preparation registered its modules in.
     * @param {readonly { name: string, digest: string, after: readonly { name: string, digest: string }[] }[]} modules The preparation's modules, as it holds them.
     */
    static create(scripts, registry, modules) {
        if (!Array.isArray(scripts) || scripts.some(entry => !ObjectUtils.isNonArrayObject(entry) || !Object.hasOwn(entry, 'script') || Object.keys(entry).some(key => !SCRIPT_OPTION_KEYS.includes(key)))) {
            throw NexoErrors.module('NEXO4568', `A preparation's scripts are a list, each { script, imports, bindings, types }, its script a text or a definition as registry.resolve takes it`, {});
        }

        const moduleEntries = new Map(modules.map(entry => [entry.name, entry]));
        const prepared = new Map();

        for (const { script, imports, bindings, types } of scripts) {
            const supplied = Imports.createSuppliedImports(imports);
            const isText = typeof script === 'string';
            const definition = isText ? ParsedTexts.parse(script, supplied) : new DefinitionValidator().validate(script);
            const key = isText ? ParsedTexts.keyOf(script, supplied) : JSON.stringify(definition);
            let entry = prepared.get(key);

            if (entry === undefined) {
                entry = {
                    text: isText ? script : null,
                    imports: isText ? supplied : [],
                    definition,
                    writtenAlone: PreparedScripts.#parametersOf(definition, DefinitionValidator.isWrittenAlone),
                    hidden: PreparedScripts.#parametersOf(definition, DefinitionValidator.isHidden),
                    negativeZeros: PreparedScripts.#negativeZerosOf(definition),
                    resolutions: new Map(),
                };
                prepared.set(key, entry);
            }

            const parameterBindings = ParameterBindings.createPrepared(registry, bindings ?? {}, types ?? {});
            const { resolutionKey } = parameterBindings;

            // A script listed again with bindings of a key it was resolved with already resolves alike, so its resolution is written once.
            if (!entry.resolutions.has(resolutionKey)) {
                const resolved = new LanguageResolver(registry, parameterBindings, ParsedTexts.locationsOf(definition)).resolveDefinition(definition);
                const { written, moduleNames } = ResolutionCodec.write(resolved, registry);

                entry.resolutions.set(resolutionKey, { key: resolutionKey, modules: PreparedScripts.#modulesRead([...moduleNames, ...definition.imports.map(({ module }) => module)], moduleEntries), resolution: written });
            }
        }

        return [...prepared.values()].map(entry => PreparedScripts.#frozen(JSON.parse(JSON.stringify({ ...entry, resolutions: [...entry.resolutions.values()] }))));
    }

    /** The definition each text the preparation holds reads into, by the key a parsed text is kept by, with the pointers of its marked parameters; null where it holds no script of this implementation. */
    static definitionsOf(preparation) {
        return PreparedScripts.#indexOf(preparation)?.byText ?? null;
    }

    /**
     * The resolution the preparation holds for the definition and the bindings' resolution key, read back against the registry, where it stands for the resolution the registry would make: the registry holds every
     * module it read, each created from a preparation, of the digest it read, and, where evaluating it may recognize a value, every module that declares a `typeOf` is one of the preparation's, of its digest. Null
     * where the preparation holds none that does, so the definition is resolved.
     * @param {object | null} preparation The preparation the script is read from, checked already.
     * @param {import('./vocabulary/NexoRegistry.mjs').NexoRegistry} registry
     * @param {object} definition The canonical definition being resolved.
     * @param {ParameterBindings} bindings
     */
    static resolutionOf(preparation, registry, definition, bindings) {
        const index = PreparedScripts.#indexOf(preparation);

        if (index === null) {
            return null;
        }

        const textKey = ParsedTexts.keyOfDefinition(definition);
        const scripts = textKey === null ? (PreparedScripts.#byDefinitionOf(index, preparation).get(JSON.stringify(definition)) ?? []) : [index.byText.get(textKey)].filter(script => script !== undefined);
        const { resolutionKey } = bindings;
        const entry = scripts.flatMap(script => script.resolutions).find(resolution => PreparedScripts.#isResolution(resolution) && resolution.key === resolutionKey);

        if (entry === undefined) {
            return null;
        }

        const isRead = entry.modules.every(({ name, digest }) => Preparation.recordOf(registry.getModule(name))?.digest === digest);
        // A module that recognizes values, registered beside those the preparation held, would make a resolution that may recognize values stale, as registering it after the resolution would.
        const recognizesAlike = !entry.resolution.mayRecognize || registry.moduleNames.every(name => {
            const module = registry.getModule(name);

            return name === Vocabulary.moduleName || module.typeOf === undefined || (index.digests.has(name) && Preparation.recordOf(module)?.digest === index.digests.get(name));
        });

        return isRead && recognizesAlike ? ResolutionCodec.read(entry.resolution, registry, definition) : null;
    }

    /** The preparation's scripts, indexed where it is first read for one; null for no preparation, or one another implementation made or of another form, which holds no script. */
    static #indexOf(preparation) {
        if (!Preparation.isCurrent(preparation)) {
            return null;
        }

        let index = PreparedScripts.#indexes.get(preparation);

        if (index === undefined) {
            index = { byText: new Map(), byDefinition: null, digests: new Map(preparation.modules.map(({ name, digest }) => [name, digest])) };

            for (const script of preparation.scripts) {
                if (!PreparedScripts.#isScript(script)) {
                    throw NexoErrors.module('NEXO4566', 'A preparation holds its scripts as nexo.prepare made them, each { text, imports, definition, writtenAlone, hidden, negativeZeros, resolutions }, its definition of this version', {});
                }

                if (script.text !== null) {
                    index.byText.set(ParsedTexts.keyOf(script.text, script.imports), script);
                }
            }

            PreparedScripts.#indexes.set(preparation, index);
        }

        return index;
    }

    /**
     * The scripts the preparation holds of each definition, by the definition as JSON, found where a definition not parsed from text is first resolved, since a host resolving texts alone never needs it; two texts
     * that differ in their layout alone, or a text and its definition, hold one definition.
     */
    static #byDefinitionOf(index, preparation) {
        if (index.byDefinition === null) {
            index.byDefinition = new Map();

            for (const script of preparation.scripts) {
                const key = JSON.stringify(script.definition);

                index.byDefinition.set(key, [...(index.byDefinition.get(key) ?? []), script]);
            }
        }

        return index.byDefinition;
    }

    /** Whether the value is a script as a preparation holds it. */
    static #isScript(value) {
        return (
            PreparedScripts.#isOfKeys(value, SCRIPT_KEYS) &&
            (value.text === null || typeof value.text === 'string') &&
            Array.isArray(value.imports) &&
            ObjectUtils.isNonArrayObject(value.definition) &&
            value.definition.version === Versions.definition &&
            Array.isArray(value.definition.imports) &&
            ObjectUtils.isNonArrayObject(value.definition.expression) &&
            [value.writtenAlone, value.hidden, value.negativeZeros].every(pointers => Array.isArray(pointers) && pointers.every(pointer => typeof pointer === 'string')) &&
            Array.isArray(value.resolutions)
        );
    }

    /** Whether the value is a resolution as a preparation holds it, one of another shape refused as it is read (NEXO4566). */
    static #isResolution(value) {
        const isResolution =
            PreparedScripts.#isOfKeys(value, RESOLUTION_KEYS) &&
            typeof value.key === 'string' &&
            Array.isArray(value.modules) &&
            value.modules.every(module => PreparedScripts.#isOfKeys(module, ['name', 'digest']) && typeof module.name === 'string' && typeof module.digest === 'string') &&
            ResolutionCodec.isWritten(value.resolution);

        if (!isResolution) {
            throw NexoErrors.module('NEXO4566', 'A preparation holds each resolution of a script as nexo.prepare made it, { key, modules, resolution }', {});
        }

        return true;
    }

    /** Whether the value is an object of exactly the keys given. */
    static #isOfKeys(value, keys) {
        return ObjectUtils.isNonArrayObject(value) && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
    }

    /** The modules a resolution read, by name and digest, each with every module the preparation registered before it, in the order the preparation registered them; Nexo's own is none, its implementation the preparation's. */
    static #modulesRead(names, moduleEntries) {
        const read = new Set();

        for (const name of names) {
            const entry = moduleEntries.get(name);

            if (entry !== undefined) {
                read.add(entry.name);
                entry.after.forEach(before => read.add(before.name));
            }
        }

        return [...moduleEntries.values()].filter(entry => read.has(entry.name)).map(({ name, digest }) => ({ name, digest }));
    }

    /** The pointer of each parameter of the definition the mark is true of, in the order the definition holds them; a definition's keys are its format's own, so none needs escaping. */
    static #parametersOf(definition, isMarked) {
        const pointers = [];
        const walk = (node, pointer) => {
            if (node === null || typeof node !== 'object') {
                return;
            }

            if (node.kind === 'scriptParameter' && isMarked(node)) {
                pointers.push(pointer);
            }

            for (const [key, item] of Object.entries(node)) {
                walk(item, `${pointer}/${key}`);
            }
        };

        walk(definition, '');

        return pointers;
    }

    /** The pointer of each number of the definition that is -0, in the order the definition holds them. */
    static #negativeZerosOf(definition) {
        const pointers = [];
        const walk = (value, pointer) => {
            if (Object.is(value, -0)) {
                pointers.push(pointer);
            } else if (value !== null && typeof value === 'object') {
                for (const [key, item] of Object.entries(value)) {
                    walk(item, `${pointer}/${key}`);
                }
            }
        };

        walk(definition, '');

        return pointers;
    }

    /** The value, its every list and object frozen. */
    static #frozen(value) {
        if (value !== null && typeof value === 'object') {
            Object.values(value).forEach(item => PreparedScripts.#frozen(item));
            Object.freeze(value);
        }

        return value;
    }
}
