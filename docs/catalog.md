# Nexo catalog

[Roadmap](roadmap.md) · [Specification](../spec/README.md) · [Design](accepted/nexo-design.md)

What Nexo implements: each feature, the contract that states it, its state in the implementation, and the language version the implementation has followed it since, whose changes [the language history](../LANGUAGE-HISTORY.md) records. "Implemented" means built and tested in the gate for the current implementation version. A state names a gap the implementation keeps from its contract, and what is deferred, which the [roadmap](roadmap.md#deferred) tracks.

| Version | Implementation | Specification |
| --- | --- | --- |
| Language | `1.0.0-preview.3` | `1.0.0-preview.3` |
| Definition format | 38 | 38 |

Every example the specification gives resolves against [the examples' vocabulary](../spec/language/examples-vocabulary.md) and evaluates in the gate, a host call's preparation and projection among them, and each example the specification gives as an error is refused. The README's example runs as it is written, against the vocabulary its own JavaScript declares, as [D24](../DECISIONS.md#d24) records, and the [embedding guide](embedding-guide.md)'s run in order as a host writes them, each value they state checked, as [D68](../DECISIONS.md#d68) records. Every link a document gives reaches its document and anchor, as [D69](../DECISIONS.md#d69) records. The suite runs a second time with every resolution it makes written as a manifest holds it and read back before it is used, as [D88](../DECISIONS.md#d88) records. The bundle and type declarations are built, as [the build](../README.md#build) sets out.

## The language

| Feature | Contract | State | Since |
| --- | --- | --- | --- |
| Scripts, their parameters, bodies and locals | [Scripts](../spec/language/scripts.md) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| Tokens, names, strings and comments | [Lexical structure](../spec/language/lexical-structure.md) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| Line structure | [Line structure](../spec/language/lexical-structure.md#line-structure) | Implemented | [`alpha.34`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-34) |
| Objects, the object root and null | [Values](../spec/language/values.md) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| Tests, equality, arithmetic, comparisons, logic, conditionals, coalescing, attempts and interpolated strings | [Expressions](../spec/language/expressions.md) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| `and` and `or` typed where their value is used, so `c and x or y` chooses a value | [The type of a logical expression](../spec/language/expressions.md#logical-expressions-negations-and-groups-type) | Implemented, as [D50](../DECISIONS.md#d50) records | [`beta.21`](../LANGUAGE-HISTORY.md#v1-0-0-beta-21) |
| Casts and conversions | [Casts](../spec/language/types.md#casts), [conversions](../spec/language/values.md#conversions) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| Functions a script declares, and function references | [Functions](../spec/language/functions.md) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| Members, their arguments and their kinds, and host calls in a script | [Members](../spec/language/members.md) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| Indexers and computed property access | [Named indexers](../spec/language/members.md#property-access-calls-and-indexers-named-indexers), [computed property access](../spec/language/members.md#computed-property-access) | Implemented | [`alpha.33`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-33) |
| Types identified by their module | [Type identity](../spec/language/types.md#types-type-identity) | Implemented | [`alpha.33`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-33) |
| Imports, aliases and type imports, a host's among them, namespaces, module members and qualified access | [Imports](../spec/language/modules.md#scripts-imports), [namespaces](../spec/language/modules.md#namespaces) | Implemented | [`alpha.34`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-34) |
| Extensions: the owner's members read with `.`, extension members with `:`, the most specific extension selected, an access's names read by the declarations they name | [Extensions](../spec/language/extensions.md) | Implemented | [`alpha.40`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-40) |
| Type parameters, inferred at each call | [Type parameters](../spec/language/types.md#types-type-parameters) | Implemented | [`alpha.34`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-34) |
| `Any`, its members selected as it is evaluated | [Values of `Any`](../spec/language/types.md#types-any) | Implemented in part: a function given to a deferred call is [deferred](roadmap.md#deferred) | [`alpha.34`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-34) |
| A value of `Any` entering a structure as its data shape alone | [Into a structure](../spec/language/types.md#types-any-into-a-structure) | Implemented, as [D71](../DECISIONS.md#d71) records | [`beta.41`](../LANGUAGE-HISTORY.md#v1-0-0-beta-41) |
| Reference types in hierarchies, and the casts among them | [Reference types](../spec/language/types.md#reference-types) | Implemented | [`alpha.34`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-34) |
| Structured values an object expression constructs where they are declared | [Constructing a structure](../spec/language/types.md#types-constructing-a-structure) | Implemented | [`alpha.36`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-36) |
| Lists, dictionaries, pairs and collection expressions, with their members | [Collections](../spec/language/collections.md) | Implemented | [`alpha.35`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-35) |
| Positions, ranges, slicing and ordering | [Positions](../spec/language/collections.md#collections-positions), [ordering](../spec/language/collections.md#collections-list-ordering) | Implemented | [`alpha.35`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-35) |
| The members of numbers and strings | [Number members](../spec/language/vocabulary.md#vocabulary-number-members), [string members](../spec/language/vocabulary.md#vocabulary-string-members) | Implemented | [`alpha.36`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-36) |
| Boolean functions, the tests a module declares | [Boolean functions](../spec/language/vocabulary.md#vocabulary-boolean-functions) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| Type selectors | [Type selectors](../spec/language/vocabulary.md#vocabulary-type-selectors) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| The conditions a script fails on, each with its code | [Errors](../spec/language/errors.md) | Implemented | [`alpha.34`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-34) |

## The runtime

| Feature | Contract | State | Since |
| --- | --- | --- | --- |
| Bindings, recognition and declared types | [Bindings](../spec/runtime/bindings.md) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| Resolution, its reports, result paths and locations | [Resolution](../spec/runtime/resolution.md) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| Resolutions that stay current across registrations | [Reusing a resolution](../spec/runtime/resolution.md#runtime-reuse) | Implemented | [`alpha.36`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-36) |
| Preparing scripts: resolved once, ahead of time, beside the modules, and read from the manifest, neither read nor resolved again | [Preparing scripts](../spec/runtime/resolution.md#runtime-preparing-scripts) | Implemented, as [D88](../DECISIONS.md#d88) records | [`preview.2`](../LANGUAGE-HISTORY.md#v1-0-0-preview-2) |
| Evaluation, its hooks, and results with their metadata | [Evaluation](../spec/runtime/evaluation.md) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| The limits a host sets on the lists Nexo's own members make, `createEvaluator(bindings, env, { limits })` | [Evaluation](../spec/runtime/evaluation.md#runtime-evaluation) | Implemented for `sequence` and `concat`, the lists larger than their receivers, each list alone, as [D72](../DECISIONS.md#d72) records | [`beta.41`](../LANGUAGE-HISTORY.md#v1-0-0-beta-41) |
| Data shared with a host, read-only once it passes | [Data shared with a host](../spec/runtime/evaluation.md#runtime-shared-data) | Implemented: Nexo changes no data it shares, a host keeps its own part, which Nexo doesn't check, and Nexo's own members rely on their answers, and their list members on the check of the data items they give their functions | [`alpha.42`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-42) |
| The lineage of projected items | [Provenance](../spec/runtime/evaluation.md#runtime-results-provenance) | Implemented | [`alpha.35`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-35) |
| Values in a host's forms | [A value in a host's form](../spec/runtime/evaluation.md#runtime-host-forms) | Implemented | [`alpha.35`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-35) |
| Preparing host calls and projecting what their host supplies | [Host calls](../spec/runtime/host-calls.md) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| A host call's function arguments, kept by its host until it disposes the prepared call | [Kept functions](../spec/runtime/host-calls.md#runtime-host-calls-kept-functions) | Implemented, as [D49](../DECISIONS.md#d49) records | [`beta.20`](../LANGUAGE-HISTORY.md#v1-0-0-beta-20) |
| The reads a pending result waits for, its metadata's `pending` | [Pending reads](../spec/runtime/evaluation.md#runtime-results-pending-reads) | Implemented, made when the metadata is first read, as [D82](../DECISIONS.md#d82) records | [`beta.41`](../LANGUAGE-HISTORY.md#v1-0-0-beta-41) |
| What a disposed function, a result and an error keep: nothing of their evaluation | [Kept functions](../spec/runtime/host-calls.md#runtime-host-calls-kept-functions), [results](../spec/runtime/evaluation.md#runtime-results) | Implemented, as [D78](../DECISIONS.md#d78) records, each case tested with a forced collection | [`beta.41`](../LANGUAGE-HISTORY.md#v1-0-0-beta-41) |
| Modules: their declarations, operators, internal declarations, duplicates and registries | [Modules](../spec/runtime/modules.md) | Implemented | [`alpha.34`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-34) |
| Preparing modules: checked once, ahead of time, `nexo.prepare`, and created and registered from the manifest with none of its checks | [Preparing modules](../spec/runtime/modules.md#modules-preparing) | Implemented, as [D87](../DECISIONS.md#d87) records | [`preview.2`](../LANGUAGE-HISTORY.md#v1-0-0-preview-2) |
| Nexo's own module and value types, created and registered without their checks, which the tests make | [Nexo's own module](../spec/runtime/modules.md#modules-registries-own-module) | Implemented, as [D89](../DECISIONS.md#d89) records | [`preview.2`](../LANGUAGE-HISTORY.md#v1-0-0-preview-2) |
| Declaring members, their parameter keys and the declaration helpers | [Members](../spec/runtime/members.md) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| Extensions a module declares | [Extensions](../spec/runtime/extensions.md) | Implemented | [`alpha.34`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-34) |
| Observation types and targets | [Observations](../spec/runtime/observations.md) | Implemented | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| Type selectors' keys as mappings | [Type selectors](../spec/runtime/type-selectors.md) | Implemented | [`alpha.34`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-34) |
| The definition, its structural validation and canonical text | [Definition](../spec/runtime/definition.md) | Implemented, a body's `return` set apart from its locals by an empty line, as [D83](../DECISIONS.md#d83) records | [before `alpha.33`](../LANGUAGE-HISTORY.md#before-v1-0-0-alpha-33) |
| The error object, its factories and locations | [Errors](../spec/runtime/errors.md) | Implemented | [`alpha.34`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-34) |
| The host API named for Nexo | [Hosting Nexo](../spec/runtime/hosting.md) | Implemented | [`alpha.39`](../LANGUAGE-HISTORY.md#v1-0-0-alpha-39) |
| The beta, its promise and the changelog | [Language history](../LANGUAGE-HISTORY.md#v1-0-0-beta-1), [changelog](../CHANGELOG.md) | Implemented | [`beta.1`](../LANGUAGE-HISTORY.md#v1-0-0-beta-1) |
| The preview, which keeps the promise Nexo's beta made | [Stages](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/versions.md#stages) | Implemented, as [D84](../DECISIONS.md#d84) records | [`preview.1`](../LANGUAGE-HISTORY.md#v1-0-0-preview-1) |
| Language and definition versions advanced once per release | [Versions](../spec/runtime/versions.md#runtime-versions), [cutting a release](../CONTRIBUTING.md#cut-a-release) | Implemented, as [D66](../DECISIONS.md#d66) records | [`beta.40`](../LANGUAGE-HISTORY.md#v1-0-0-beta-40) |
| Published packages | [Release](../CONTRIBUTING.md#versions-and-releases) | Implemented, as [D85](../DECISIONS.md#d85) and [D86](../DECISIONS.md#d86) record | [`preview.1`](../LANGUAGE-HISTORY.md#v1-0-0-preview-1) |

