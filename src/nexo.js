/**
 * Nexo — an embeddable language with no domain of its own, whose host declares the typed vocabulary its scripts use: reads, validates and writes source and definitions, creates the modules that declare a vocabulary and the registries a host resolves scripts against,
 * binds values, and evaluates a resolved script for its host, describing its result; and says which build it is and which specification it follows
 */

import { DefinitionValidator } from './language/DefinitionValidator.mjs';
import { DefinitionWriter } from './language/DefinitionWriter.mjs';
import { Evaluator } from './language/Evaluator.mjs';
import { Imports } from './language/Imports.mjs';
import { Limits } from './language/Limits.mjs';
import { LanguageResolver } from './language/LanguageResolver.mjs';
import { NexoError, NexoErrors } from './language/NexoError.mjs';
import { ParameterBindings } from './language/ParameterBindings.mjs';
import { ParsedTexts } from './language/ParsedTexts.mjs';
import { PreparedScripts } from './language/PreparedScripts.mjs';
import { ResolutionCodec } from './language/ResolutionCodec.mjs';
import { ResultPath } from './language/ResultPath.mjs';
import { Versions } from './language/Versions.mjs';
import { Declarations } from './language/vocabulary/Declarations.mjs';
import { NexoModule } from './language/vocabulary/NexoModule.mjs';
import { NexoRegistry } from './language/vocabulary/NexoRegistry.mjs';
import { Preparation } from './language/vocabulary/Preparation.mjs';
import { Vocabulary } from './language/vocabulary/Vocabulary.mjs';

/** The parameter bindings each bindings object a registry's `createBindings` created stands for. @type {WeakMap<object, ParameterBindings>} */
const PARAMETER_BINDINGS = new WeakMap();

/** The imports a host supplies in a call's options, as a definition records them, checked as a definition's are; none where it supplies none. */
/** Refuses options holding a key the operation takes none of, so a misspelled option fails rather than being left out (NEXO2048); options that are no object are the operation's own to refuse. */
const requireOptions = (options, keys, operation) => {
    if (options === null || typeof options !== 'object' || Array.isArray(options)) {
        return;
    }

    const unknown = Object.keys(options).find(key => !keys.includes(key));

    if (unknown !== undefined) {
        throw NexoErrors.structure('NEXO2048', `${operation} takes the options ${keys.map(key => `'${key}'`).join(' and ')}, and '${unknown}' is none of them`, {});
    }
};

/** A function a prepared call gives its host, made apart from its evaluator so that it holds only its holder: it calls the evaluator's callback through the evaluator's entry, and calls it alone once the call is disposed, where it fails. */
const createKeptFunction = holder => (...values) => (holder.enter === null ? holder.callback(...values) : holder.enter(() => holder.callback(...values)));

/** The hooks an evaluation is given, each a function of the names an evaluation calls, refused otherwise as an option is (NEXO2048). */
const HOOK_NAMES = Object.freeze(['beforeInvoke', 'afterInvoke', 'afterEvaluation']);

const requireHooks = (hooks, operation) => {
    if (hooks !== null && hooks !== undefined && (typeof hooks !== 'object' || Array.isArray(hooks))) {
        throw NexoErrors.structure('NEXO2048', `${operation} takes its hooks as an object of ${HOOK_NAMES.map(name => `'${name}'`).join(', ')}`, {});
    }

    requireOptions(hooks, HOOK_NAMES, operation);

    const notFunction = HOOK_NAMES.find(name => hooks?.[name] !== undefined && typeof hooks[name] !== 'function');

    if (notFunction !== undefined) {
        throw NexoErrors.structure('NEXO2048', `${operation} takes '${notFunction}' as a function`, {});
    }
};

const suppliedImportsOf = (options, operation) => {
    requireOptions(options, ['imports'], operation);

    return Imports.createSuppliedImports(options?.imports);
};

/**
 * The definition a script gives: its source read with the imports a host supplies and checked, or its definition checked, each the same frozen definition its canonical text would give. A definition records its imports, so
 * the imports supplied apply to a source alone. A source the preparation holds is read from the definition it holds.
 */
const definitionOf = (script, suppliedImports = [], preparation = null) => (typeof script === 'string' ? ParsedTexts.parse(script, suppliedImports, PreparedScripts.definitionsOf(preparation)) : new DefinitionValidator().validate(script));

/** What `parse` reads, a script's source, read with the imports a host supplies, and from the definition a preparation holds where it holds the source. */
const parse = (source, options) => {
    if (typeof source !== 'string') {
        throw NexoErrors.structure('NEXO2645', "What parse reads is a script's source", {});
    }

    requireOptions(options, ['imports', 'prepared'], 'parse');

    return definitionOf(source, Imports.createSuppliedImports(options?.imports), Preparation.validate(options?.prepared, 'parse'));
};

/** The canonical text of a script, laid out or compact, read with the imports its destination supplies and leaving them out. */
const write = (script, options, isCompact) => {
    const supplied = suppliedImportsOf(options, isCompact ? 'quote' : 'format');
    const definition = definitionOf(script, supplied);

    return isCompact ? DefinitionWriter.quoteScript(definition, supplied) : DefinitionWriter.formatScript(definition, supplied);
};

/**
 * Bindings, the registry's: the values bound by name, data a frozen copy of the data given and each reference itself, the type each value gives its binding or its host declares for it, in type notation, and the resolution key
 * that says which resolutions they may reuse.
 */
const createBindings = (registry, values = {}, options = {}) => {
    requireOptions(options, ['types'], 'createBindings');

    const parameterBindings = new ParameterBindings(registry, values, options);
    const bindings = Object.freeze({
        resolutionKey: parameterBindings.resolutionKey,
        has: name => parameterBindings.has(name),
        readValue: name => parameterBindings.readValue(name),
        getType: name => (parameterBindings.has(name) ? String(parameterBindings.getType(name)) : undefined),
    });

    PARAMETER_BINDINGS.set(bindings, parameterBindings);

    return bindings;
};

/**
 * The parameter bindings the registry's `createBindings` created for the bindings, or undefined for any other value, plain values among them, which its caller binds; bindings another registry created are refused. It creates
 * nothing, so it calls no module's `typeOf`.
 */
const getParameterBindings = (registry, bindings) => {
    const parameterBindings = PARAMETER_BINDINGS.get(bindings);

    if (parameterBindings === undefined) {
        return undefined;
    }

    if (parameterBindings.registry !== registry) {
        throw NexoErrors.structure('NEXO2024', 'These bindings belong to another registry, which recognized their references; bind them with this registry', {});
    }

    return parameterBindings;
};

/** Where a pointer stands in the source a definition was read from, or the pointer alone for a definition given directly; a pointer the definition does not hold is refused. */
const locate = (definition, pointer) => {
    if (typeof pointer !== 'string' || !(pointer === '' || pointer.startsWith('/'))) {
        throw NexoErrors.structure('NEXO2643', 'A pointer is a JSON Pointer into the definition, as /expression/objectFields/0', {});
    }

    let node = definition;

    for (const segment of pointer.split('/').slice(1).map(part => part.replaceAll('~1', '/').replaceAll('~0', '~'))) {
        // An array's parts are its entries, each at an index, so `length` names none.
        const isPart = Array.isArray(node) ? /^(?:0|[1-9][0-9]*)$/.test(segment) && Number(segment) < node.length : Object.hasOwn(node ?? {}, segment);

        if (node === null || typeof node !== 'object' || !isPart) {
            throw NexoErrors.structure('NEXO2644', `The definition holds nothing at ${pointer}`, { pointer });
        }

        node = node[segment];
    }

    return Object.freeze(ParsedTexts.locationsOf(definition)?.locate(pointer) ?? { pointer });
};

/**
 * A resolution: the script resolved against the registry with bindings of one resolution key, or read from the preparation where it holds the resolution the registry would make, reused with any bindings of that key
 * while it is current: until a module declaring a `typeOf` is registered, where it may recognize values as it is evaluated, and for good where it may not.
 * An evaluator it creates holds one binding set and the environment the host owns, and evaluates one evaluation at a time.
 */
const resolutionOf = (registry, definition, parameterBindings, preparation) => {
    const locations = ParsedTexts.locationsOf(definition);
    const resolved = PreparedScripts.resolutionOf(preparation, registry, definition, parameterBindings) ?? ResolutionCodec.throughWhenVerifying(new LanguageResolver(registry, parameterBindings, locations).resolveDefinition(definition), registry);
    const { resolutionKey } = parameterBindings;
    const { revision } = registry;
    const useOf = ({ declaration, qualifiedName, pointer }) => Object.freeze({ declaration, name: declaration.name ?? null, qualifiedName, pointer });
    const usedDeclarations = Object.freeze(resolved.usedDeclarations.map(useOf));
    const deferredAccesses = Object.freeze(resolved.deferredAccesses.map(({ name, pointer }) => Object.freeze({ name, pointer })));

    // A registration changes a resolution through recognition alone, so only a module declaring a `typeOf`, registered since, makes stale a resolution that may recognize values.
    const isCurrent = () => registry.revision === revision || !resolved.mayRecognize || registry.recognitionRevision <= revision;

    const requireCurrent = () => {
        if (!isCurrent()) {
            throw NexoErrors.structure('NEXO2040', 'A module declaring a typeOf was registered since this script was resolved, and the script may recognize values as it is evaluated, so its resolution is stale; resolve the script again', {});
        }
    };

    const createEvaluator = (bindings, env = {}, options = undefined) => {
        // The limits a host sets are read before anything is bound, so options it can't take refuse the evaluator before a binding asks a module's `typeOf`.
        const limits = Limits.hostLimitsOf(options);

        // Plain values are bound here, which asks every module's `typeOf` of them, before the resolution key and the registry's revision are checked.
        const evaluatorBindings = getParameterBindings(registry, bindings) ?? new ParameterBindings(registry, bindings ?? {});

        if (evaluatorBindings.resolutionKey !== resolutionKey) {
            throw NexoErrors.structure('NEXO2025', 'These bindings resolve the script otherwise than the bindings it was resolved with, by a type or a value that selects; resolve it with these bindings', {});
        }

        requireCurrent();

        // A declaration without an implementation is resolved against and never invoked, so a script that uses one, in a branch it may not take among them, is refused before anything is evaluated; a host call has none, its host invoking it.
        // A structured type's data property is read from the data, and a cast operator permits its cast, so neither takes an implementation.
        const unimplemented = usedDeclarations.find(({ declaration }) => registry.getImplementation(declaration) === undefined && !NexoModule.isInvokedByHost(declaration) && !registry.isDataProperty(declaration) && !(declaration.kind === 'operator' && declaration.name === 'cast'));

        if (unimplemented !== undefined) {
            const { declaration, qualifiedName } = unimplemented;
            const containing = registry.getContainingType(declaration);
            // A member within a type or an extension is located at it, as any of its module's errors is.
            const location = { module: registry.getDeclaringModuleName(declaration), ...(containing === undefined ? {} : { type: containing.name }), declaration: declaration.name ?? '[]', declarationKey: 'impl' };
            const subject = declaration.kind === 'operator' ? `The conversion from ${qualifiedName}` : `'${qualifiedName}'`;

            throw NexoErrors.module('NEXO4001', `${subject} has no implementation, so a script that uses it is resolved and never evaluated`, location);
        }

        const evaluator = new Evaluator(registry, resolved, evaluatorBindings, env, locations, limits);
        let isEvaluating = false;

        // Each entry point checks the registry has not moved, and evaluates one evaluation at a time.
        const enter = run => {
            requireCurrent();

            if (isEvaluating) {
                throw NexoErrors.evaluation('NEXO5010', 'An evaluator evaluates one evaluation at a time, and this one is evaluating; evaluate with an evaluator of its own', {});
            }

            isEvaluating = true;

            try {
                return run();
            } finally {
                isEvaluating = false;
            }
        };

        // A prepared call projects, and calls each function it keeps, through the same entry, so each checks the registry and evaluates alone, as an evaluation does.
        const prepareHostCall = () => {
            const call = enter(() => evaluator.prepareHostCall());

            if (call.kind !== 'prepared') {
                return call;
            }

            const kept = call.declaration.parameters.filter(parameter => parameter.kind === 'function' && typeof call.args[parameter.name] === 'function');
            // Each kept function reaches the evaluator through a holder that disposing the call empties, so one the host keeps past it holds nothing of the evaluation, and fails as it is called.
            const holders = kept.map(({ name }) => ({ name, callback: call.args[name], enter }));
            const args = kept.length === 0 ? call.args : { ...call.args, ...Object.fromEntries(holders.map(holder => [holder.name, createKeptFunction(holder)])) };
            const dispose = () => {
                call.dispose();
                holders.forEach(holder => (holder.enter = null));
            };

            return Object.freeze({ ...call, args, dispose, ...(call.project === undefined ? {} : { project: (value, hooks = null) => (requireHooks(hooks, 'project'), enter(() => call.project(value, hooks))) }) });
        };

        return Object.freeze({
            evaluate: (hooks = null) => (requireHooks(hooks, 'evaluate'), enter(() => evaluator.evaluate(hooks))),
            prepareHostCall,
        });
    };

    const { hostCall } = resolved;

    // A path of another shape is refused whatever the script; a host call that supplies nothing gives no result, so no path reaches into one.
    const typeAt = path => {
        ResultPath.validateShape(path);

        if (resolved.type === null) {
            throw NexoErrors.validation('NEXO3600', `The script ends in the host call '${hostCall.name}', whose host supplies no values, so it has no result for a path to reach`, locate(definition, '/expression'));
        }

        return String(ResultPath.typeAt(resolved.type, path, registry, () => locate(definition, '/expression')));
    };

    return Object.freeze({
        definition,
        hostCall: hostCall === null ? null : Object.freeze({ name: hostCall.name, pointer: hostCall.pointer, declaration: hostCall.declaration, candidates: hostCall.candidates }),
        type: resolved.type === null ? null : String(resolved.type),
        usedDeclarations,
        deferredAccesses,
        getCandidateDeclarations: () => Object.freeze({ declarations: Object.freeze(resolved.candidateDeclarations.map(useOf)), isOverestimate: resolved.selectsAsEvaluated }),
        typeAt,
        getLocation: pointer => locate(definition, pointer),
        get isCurrent() {
            return isCurrent();
        },
        createEvaluator,
    });
};

/**
 * A registry a host resolves scripts against: Nexo's own module and the modules the host registers, each module's vocabulary in effect for every script resolved after it.
 * It reads no text of its own: a script's imports decide which of its names are namespaces, so `nexo.parse`, `format` and `quote` read and write a text alike for every registry, and registering a module changes how no text reads. No registry is shared, so two hosts never see each other's modules.
 */
const createRegistry = (modules, options) => {
    if (!Array.isArray(modules)) {
        throw NexoErrors.module('NEXO4546', 'A registry is created from a list of modules, each as createModule makes it', {});
    }

    requireOptions(options, ['prepared'], 'createRegistry');

    // The preparation it is created with registers its modules, and gives the scripts a resolution given no preparation of its own reads.
    const preparation = Preparation.validate(options?.prepared, 'createRegistry');
    const registry = new NexoRegistry([Vocabulary.module, ...modules], { prepared: preparation });

    return Object.freeze({
        registerModule: (module, moduleOptions) => {
            requireOptions(moduleOptions, ['prepared'], 'registerModule');
            registry.registerModule(module, { prepared: Preparation.validate(moduleOptions?.prepared, 'registerModule') });
        },
        get moduleNames() {
            return registry.moduleNames;
        },
        get revision() {
            return registry.revision;
        },
        getObservationType: name => registry.getObservationType(name),
        getDeclaringModuleName: declaration => registry.getDeclaringModuleName(declaration),
        getImplementation: declaration => registry.getImplementation(declaration),
        createBindings: (values = {}, options = {}) => createBindings(registry, values, options),
        resolve: (script, bindings = {}, options = {}) => {
            requireOptions(options, ['imports', 'prepared'], 'resolve');

            // A script is read from the preparation the call gives, null for none, or, where it gives none, the one the registry was created with.
            const scriptPreparation = options?.prepared === undefined ? preparation : Preparation.validate(options.prepared, 'resolve');
            // The script is read before its bindings, so one that does not follow the syntax or the structure asks no module's `typeOf`.
            const definition = definitionOf(script, Imports.createSuppliedImports(options?.imports), scriptPreparation);

            return resolutionOf(registry, definition, getParameterBindings(registry, bindings) ?? new ParameterBindings(registry, bindings ?? {}), scriptPreparation);
        },
    });
};

/** The declaration helpers, each creating a declaration as a module declares it, a member with no receiver of its own, since where it stands gives it one. */
const declarations = Object.freeze({
    createPropertyDeclaration: Declarations.createPropertyDeclaration,
    createFunctionDeclaration: Declarations.createFunctionDeclaration,
    createIndexerDeclaration: Declarations.createIndexerDeclaration,
    createValueParameterDeclaration: Declarations.createValueParameterDeclaration,
    createExpressionParameterDeclaration: Declarations.createExpressionParameterDeclaration,
    createPredicateParameterDeclaration: Declarations.createPredicateParameterDeclaration,
    createFunctionParameterDeclaration: Declarations.createFunctionParameterDeclaration,
});

/** Result paths: a path's shape validated, and the value it reaches in a result, a path of another shape refused there too. */
const paths = Object.freeze({
    validate: path => ResultPath.validateShape(path),
    valueAt: (value, path) => (ResultPath.validateShape(path), ResultPath.valueAt(value, path)),
});

/** Nexo: reads, checks and writes source and definitions, declares and registers vocabulary, binds values, resolves and evaluates, and says which build it is and which specification it follows. */
export const nexo = Object.freeze({
    parse: (source, options) => parse(source, options),
    validate: definition => new DefinitionValidator().validate(definition),
    format: (script, options) => write(script, options, false),
    quote: (script, options) => write(script, options, true),
    getLocation: locate,
    createModule: (name, contents, options) => {
        requireOptions(options, ['prepared'], 'createModule');

        return new NexoModule(name, contents, { prepared: Preparation.validate(options?.prepared, 'createModule') });
    },
    declarations,
    createRegistry: (modules = [], options) => createRegistry(modules, options),
    prepare: (modules, options) => {
        requireOptions(options, ['scripts'], 'prepare');

        return Preparation.create(modules, (name, contents) => new NexoModule(name, contents), () => new NexoRegistry([Vocabulary.module]), (registry, entries) => PreparedScripts.create(options?.scripts ?? [], registry, entries));
    },
    paths,
    info: Object.freeze({ versions: Object.freeze({ implementation: Versions.implementation, language: Versions.language, definition: Versions.definition }) }),
});

export { NexoError };
