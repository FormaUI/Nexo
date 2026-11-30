/**
 * Preparation — the checks a module and its registration need, made ahead of time and recorded by digest, so a host that gives the same modules again skips them, and the scripts it resolves ahead of time beside them
 */

import { ObjectUtils } from '../../common/ObjectUtils.mjs';
import { NexoErrors } from '../NexoError.mjs';
import { Versions } from '../Versions.mjs';

/** The version of a preparation's form, which a preparation of another form never matches. */
const FORMAT = 2;

/** The deepest a module's contents nest that a digest walks; contents nested deeper, as data that reaches itself is, have no digest. */
const DIGEST_DEPTH = 64;

/** The keys a preparation and each of its modules hold, and those of each module that came before one. */
const PREPARATION_KEYS = ['format', 'implementation', 'modules', 'scripts'];
const MODULE_KEYS = ['name', 'digest', 'after'];
const AFTER_KEYS = ['name', 'digest'];

export class Preparation {
    /** What a module created from a preparation records: the digest of its contents and the preparation's entry for it, by the module. @type {WeakMap<object, { digest: string, entry: object }>} */
    static #records = new WeakMap();

    /**
     * The preparation of the modules given, each `{ name, contents }` as `createModule` takes them: each created and then registered in order in a registry of its own, every check of each made as it is made
     * without one, so a module that breaks a contract fails here as it would there. It answers a frozen plain object, which a host keeps as JSON: its form, the implementation that made it, and each module's
     * name, the digest of its contents and the modules registered before it, by name and digest; and the scripts it prepares in the registry they were registered in. Contents a digest can't stand for, nested past
     * the depth it walks or holding a value no declaration holds, are refused (NEXO4567), since no preparation could hold them.
     * @param {{ name: string, contents?: object }[]} entries The modules to prepare, in the order they are registered.
     * @param {(name: string, contents: object | undefined) => object} createModule What creates a module with every check.
     * @param {() => { registerModule: (module: object) => void }} createRegistry What creates an empty registry, every registration checked.
     * @param {(registry: object, modules: readonly object[]) => readonly object[]} [prepareScripts] What prepares the scripts in the registry the modules were registered in, given the preparation's modules.
     */
    static create(entries, createModule, createRegistry, prepareScripts = () => []) {
        if (!Array.isArray(entries) || entries.some(entry => !ObjectUtils.isNonArrayObject(entry))) {
            throw NexoErrors.module('NEXO4565', 'A preparation is made of a list of modules, each { name, contents } as createModule takes them', {});
        }

        const registry = createRegistry();
        const modules = [];

        for (const { name, contents } of entries) {
            const module = createModule(name, contents);
            const digest = Preparation.digestOf(contents ?? {});

            if (digest === null) {
                throw NexoErrors.module('NEXO4567', `A preparation digests what a module declares, and the contents of '${module.name}' nest deeper than ${DIGEST_DEPTH} levels or hold a value no declaration holds`, { module: module.name });
            }

            registry.registerModule(module);
            modules.push(Object.freeze({ name: module.name, digest, after: Object.freeze(modules.map(before => Object.freeze({ name: before.name, digest: before.digest }))) }));
        }

        const frozenModules = Object.freeze(modules);

        return Object.freeze({ format: FORMAT, implementation: Versions.implementation, modules: frozenModules, scripts: Object.freeze(prepareScripts(registry, frozenModules)) });
    }

    /**
     * The preparation given, or null where none is given: an object naming its form and the implementation that made it. One of this implementation and form holds its modules and its scripts as lists, each entry of
     * which a lookup checks as it reads it; one of another implementation or form holds no module and no script, whatever else it holds, so every module given it is checked and every script resolved.
     */
    static validate(preparation, operation) {
        if (preparation === undefined || preparation === null) {
            return null;
        }

        if (!ObjectUtils.isNonArrayObject(preparation) || typeof preparation.format !== 'number' || typeof preparation.implementation !== 'string') {
            throw NexoErrors.module('NEXO4566', `${operation} takes as prepared what nexo.prepare made: { format, implementation, modules, scripts }`, {});
        }

        if (Preparation.isCurrent(preparation) && (!Array.isArray(preparation.modules) || !Array.isArray(preparation.scripts) || !Preparation.#isOfKeys(preparation, PREPARATION_KEYS))) {
            throw NexoErrors.module('NEXO4566', `${operation} takes as prepared what nexo.prepare made: { format, implementation, modules, scripts }, its modules and its scripts lists`, {});
        }

        return preparation;
    }

    /** Whether the preparation is this implementation's, of the form it makes, so its digests stand for the checks this implementation makes. */
    static isCurrent(preparation) {
        return preparation !== null && preparation.format === FORMAT && preparation.implementation === Versions.implementation;
    }

    /**
     * The preparation's entry for a module of the name and digest, or null where it holds none, or where it is no preparation of this implementation. Each entry it reads is refused where it has another shape
     * than `prepare` gives one (NEXO4566), the entry it answers with the modules before it.
     */
    static entryOf(preparation, name, digest) {
        if (!Preparation.isCurrent(preparation) || digest === null) {
            return null;
        }

        for (const entry of preparation.modules) {
            if (!Preparation.#isNamed(entry, MODULE_KEYS)) {
                Preparation.#refuseEntry();
            }

            if (entry.name === name && entry.digest === digest) {
                if (!Array.isArray(entry.after) || !entry.after.every(before => Preparation.#isNamed(before, AFTER_KEYS))) {
                    Preparation.#refuseEntry();
                }

                return entry;
            }
        }

        return null;
    }

    /** Records that the module was created from a preparation's entry, with the digest of its contents. */
    static record(module, digest, entry) {
        Preparation.#records.set(module, Object.freeze({ digest, entry }));
    }

    /** What the module records of the preparation it was created from, or undefined for a module created with every check. */
    static recordOf(module) {
        return Preparation.#records.get(module);
    }

    /**
     * The digest of a module's contents, as `createModule` takes them: a walk of every value they hold, a key holding undefined marked as one, and each function, an implementation or a hook, marked by its place
     * alone, so the code a host gives never changes it. Each part is written with what ends it, so no two contents write the same text, and two that differ differ in their digest but for a chance a 64-bit hash
     * leaves. Contents that nest past the depth it walks, as data that reaches itself does, or that hold a value of no kind a declaration holds, a list with a hole among them, have none: null.
     */
    static digestOf(contents) {
        let first = 0x811c9dc5;
        let second = 0x01000193;
        let length = 0;

        const add = text => {
            length += text.length;

            for (let index = 0; index < text.length; index++) {
                const code = text.charCodeAt(index);

                first = Math.imul(first ^ code, 0x01000193);
                second = Math.imul(second ^ code, 0x5bd1e995) ^ (second >>> 15);
            }
        };

        const walk = (value, depth) => {
            if (depth > DIGEST_DEPTH) {
                return false;
            }

            switch (typeof value) {
                case 'string':
                    add(`s${value.length}:${value}`);

                    return true;
                case 'number':
                    add(`n${Object.is(value, -0) ? '-0' : String(value)};`);

                    return true;
                case 'boolean':
                    add(value ? 't' : 'f');

                    return true;
                case 'undefined':
                    add('u');

                    return true;
                case 'function':
                    add('ƒ');

                    return true;
                case 'object':
                    break;
                default:
                    return false;
            }

            if (value === null) {
                add('z');

                return true;
            }

            if (Array.isArray(value)) {
                add(`[${value.length}:`);

                for (let index = 0; index < value.length; index++) {
                    if (!(index in value) || !walk(value[index], depth + 1)) {
                        return false;
                    }
                }

                add(']');

                return true;
            }

            if (!ObjectUtils.isPlainObject(value)) {
                return false;
            }

            add('{');

            for (const key of Object.keys(value)) {
                add(`k${key.length}:${key}`);

                if (!walk(value[key], depth + 1)) {
                    return false;
                }
            }

            add('}');

            return true;
        };

        return walk(contents, 0) ? `${(first >>> 0).toString(16).padStart(8, '0')}${(second >>> 0).toString(16).padStart(8, '0')}${length.toString(16)}` : null;
    }

    /** Whether the value is an object of exactly the keys given. */
    static #isOfKeys(value, keys) {
        return ObjectUtils.isNonArrayObject(value) && Object.keys(value).every(key => keys.includes(key)) && keys.every(key => key in value);
    }

    /** Whether the value is an entry of the keys given, its name and its digest strings. */
    static #isNamed(value, keys) {
        return Preparation.#isOfKeys(value, keys) && typeof value.name === 'string' && typeof value.digest === 'string';
    }

    /** Refuses an entry a preparation holds of another shape than `prepare` gives one. */
    static #refuseEntry() {
        throw NexoErrors.module('NEXO4566', 'A preparation holds its modules as nexo.prepare made them, each { name, digest, after }, the modules before it each { name, digest }', {});
    }
}
