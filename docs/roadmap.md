# Roadmap

**Latest release** [`1.0.0-preview.5`](../CHANGELOG.md#100-preview5) · **On dev** [`1.0.0-preview.6`](../CHANGELOG.md#100-preview6), unreleased · [Changelog](../CHANGELOG.md) · [Decisions](../DECISIONS.md) · [Requests](../REQUESTS.md) · [Catalog](catalog.md) · [Features status, retired](https://github.com/FormaUI/Nexo/blob/de05bbdf7938bf52b464959488975f8f2e51dfed/docs/features-status.md)

Nexo `1.0.0-preview.5`, on language `1.0.0-preview.3`, is released on npm and nuget.org, and DOMQL builds against it. Of [what 1.0 requires](../CONTRIBUTING.md#what-1-0-requires), two requirements hold: the contracts are settled, each [deferred](#deferred) item shown to land without a break, and each release from `1.0.0-preview.1` on is published, its packages verified as consumers install them. [A fuzzing test](#9-a-fuzzing-test-in-the-gate) and [Forma's scripts on DOMQL](#10-formas-scripts-on-domql) come next, before [the first release candidate](#11-the-first-release-candidate).

## Progress

| # | Work | Release | Model time | Status |
| --- | --- | --- | --- | --- |
| 1 | [The first release, the beta: the language and its runtime, its packages unpublished](../CHANGELOG.md#100-beta1) | `1.0.0-beta.1` | 63.6 h | ☑ Released |
| 2 | [Language `1.0.0-beta.41`, and evaluators released once nothing reads them, its packages unpublished](../CHANGELOG.md#100-beta2) | `1.0.0-beta.2` | 0.6 h | ☑ Released |
| 3 | [The first preview, and the first packages published](../CHANGELOG.md#100-preview1) | `1.0.0-preview.1` | 1.0 h | ☑ Released |
| 4 | [A README that says how to install Nexo](../CHANGELOG.md#100-preview2) | `1.0.0-preview.2` | 2.5 h | ☑ Released |
| 5 | [Modules and scripts prepared ahead of time, `nexo.prepare`](../CHANGELOG.md#100-preview3) | `1.0.0-preview.3` | 1.1 h | ☑ Released |
| 6 | [What `nexo.prepare` answers is a manifest](../CHANGELOG.md#100-preview4) | `1.0.0-preview.4` | 0.3 h | ☑ Released |
| 7 | [Another implementation's manifest checked again, and the .NET SDK's first patch](../CHANGELOG.md#100-preview5) | `1.0.0-preview.5` | 6.3 h | ☑ Released |
| **Released** | | | **75.4 h** | |
| 8 | Dev-Workflows `1.0.0-rc.6`, its release workflow, and the records to its documentation standard | `1.0.0-preview.6` | 2.4 h | ☑ On dev |
| 9 | A fuzzing test in the gate | Before `1.0.0-rc.1` | ~2–5 h | ☐ Later |
| 10 | Forma's scripts on DOMQL | Before `1.0.0-rc.1` | ~2–8 h | ☐ Later |
| 11 | The first release candidate | `1.0.0-rc.1` | ~1–3 h | ☐ Later · Blocked |
| 12 | Tooling: a tolerant reading, formatting that keeps the source form, and editor support | After `1.0.0` | ~20–60 h | ☐ Later · Blocked |
| 13 | A Linux tier on the developer's machine | — | ~1–3 h | ☐ Later |
| 14 | The runs' budgets | — | ~1–3 h | ☐ Later |
| 15 | Dev-Workflows `1.0.0-rc.7` | — | ~1–3 h | ☐ Later · Blocked |

## Needs a decision

| Question | Recommendation | What it affects |
| --- | --- | --- |
| Who decided D1–D97, whose status lines name no one, now that the record form names who decided each entry | The maintainer where the entry's kind says the owner approved or directed it, and a session otherwise, since the kind is where those entries mark the owner's word | [Dev-Workflows `1.0.0-rc.7`](#15-dev-workflows-100-rc7) |

## The work

### 9. A fuzzing test in the gate

A test in the gate reads, resolves and evaluates generated scripts, and meets no failure but a `NexoError`: no hang, no stack overflow and no escaped `TypeError`. 1.0 requires it, since the maintenance sweep from `1.0.0-beta.21` to `1.0.0-beta.40` found such faults by reading the code. It hasn't started. [What 1.0 requires](../CONTRIBUTING.md#what-1-0-requires), as [D67](../DECISIONS.md#d67) records.

### 10. Forma's scripts on DOMQL

1.0 requires a host's real use: DOMQL runs on a published release, and Forma's own scripts run as DOMQL queries on it. DOMQL builds against `1.0.0-preview.5`, from its npm package, and creates its own module, and its hosts' modules and queries, from the manifests `nexo.prepare` makes. Replacing Forma's scripts is Forma's and DOMQL's work. [What 1.0 requires](../CONTRIBUTING.md#what-1-0-requires), as [D67](../DECISIONS.md#d67) records.

### 11. The first release candidate

`1.0.0-rc.1` is where the promise of no break until 2.0 begins, as [D75](../DECISIONS.md#d75) records. DOMQL and Forma take it with no change but its version, and `1.0.0` is its contract, unchanged. It's blocked until [the fuzzing test](#9-a-fuzzing-test-in-the-gate) and [Forma's scripts on DOMQL](#10-formas-scripts-on-domql) are done.

### 12. Tooling: a tolerant reading, formatting that keeps the source form, and editor support

Error recovery and a public API that collects diagnostics without throwing, over the lossless syntax tree and the tolerant tokenizer, which are built and internal; formatting that keeps a text's source form; and editor diagnostics and completion that offer only the declarations a script can reach. It adds an API, so it's blocked until 1.0, and then until its design, on the final syntax and visibility rules. A first draft is commit `76ddb3f` on `dev`, before it was withdrawn, as [D102](../DECISIONS.md#d102) records. [The syntax tree](accepted/nexo-design.md#the-syntax-tree), [tooling](accepted/nexo-design.md#tooling)

### 13. A Linux tier on the developer's machine

A failure only Linux shows is found before CI, on [another platform](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/verification.md#platforms). It needs a container of the `ubuntu-24.04` CI runs on, with Node 24, PowerShell and the .NET SDK `global.json` pins, and a command that runs `./build.ps1 -Full` in it on a snapshot of the commit. [D91](../DECISIONS.md#d91) planned it.

### 14. The runs' budgets

The disk, the memory and the connections each part of the gate takes, as [resources](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/verification.md#resources) sets out, with each run checked against them. It needs each part measured on the developer's machine and in CI, its budget stated in [contributing](../CONTRIBUTING.md#versions-and-releases), and a check in `build.ps1` that fails a run past it. [D91](../DECISIONS.md#d91) planned it.

### 15. Dev-Workflows `1.0.0-rc.7`

Nexo takes `1.0.0-rc.7` once it's released, on its own branch, so `Measure-WorkTime` measures it, as [R1](../REQUESTS.md#r1-measure-worktime-measures-a-take-made-in-one-commit) records.

- **Link checks:** `tests/DocumentLinks.test.js` drops the link checks the tooling's take over, as [R2](../REQUESTS.md#r2-the-tooling-checks-every-link-a-projects-documents-give) records. CLAUDE.md's rule on links to past commits follows the tooling's.
- **Per-package versions:** both packages keep one version, carried in their files, superseding [D98](../DECISIONS.md#d98) and [D99](../DECISIONS.md#d99) in part. `EnsureBundle` checks the declared version, not `$(Version)`, and `build.ps1` gains a pack-only path, taking `PACKAGE_VERSION` and `PACKAGE_PROPERTIES`.
- **Record form:** `Convert-RecordForm` brings the five root records to the template form, in a commit before the take's.

## Outstanding work

| Gap | What closes it | Dependency |
| --- | --- | --- |
| npm's trusted publisher allows `npm publish` alone, and a patch of an older long-term line needs `npm dist-tag` too, as [D99](../DECISIONS.md#d99) records | The trusted publisher allows `npm dist-tag` | Before Nexo's first long-term line, `release/X.Y`, after 1.0 |

## Proposed

None.

## Deferred

Each item waits for its trigger before its design or its implementation resumes.

| Work | Why it waits | Reconsider when |
| --- | --- | --- |
| Collection conversions, `values to List` and `entries to Dictionary` | Collections are constructed by members; conversions to or from a collection would extend conversion targets and contracts. | A use members do not serve |
| Unions of structured types | One shape of nullable fields, and a field telling which of them a value fills, holds data of several families, its consumer validating each family; a union would need a notation, narrowing and a projection rule of its own. | A host whose data no one shape holds |
| Rounding a number to decimal digits | Rounding a binary value's decimal expansion is a contract of its own; a step is written by arithmetic around `round()`. | A host that needs digits a step can't give |
| Explicit application identity, `identifyBy` | Sources and lineage serve the collection foundation; identities apart from keys and sources need scoping rules of their own. | A host that matches by identities its sources cannot give |
| Incremental reparsing, specialized tree machinery, and a public tree schema shared by C# and JavaScript | No tool needs them yet. | A concrete tooling need |
| Expression and predicate arguments to host calls | Each is a body of each item of a list its member follows, which a host call reads none of; a function argument, kept by its host, serves a host call that calls back into its script. | A host call that follows a list and needs a body of each of its items |
| An extension targeting several types | Each extension has one target, and reusing a declaration in an extension for each target serves current cases. | Many repeated members across unrelated types |
| Selecting a module's operator when several compete | No syntax selects an operator by module; qualified calls cannot reach operators. | Competing operators in real use |
| Structured-data casts, reference/data conversions, and operators beyond `cast` and `convert` | Each needs rules for checking and copying. | A use the two operators do not serve |
| Object-typed parameter defaults, under the ordinary compatibility rules | No parameter can be object-typed while an object type has no notation a declaration writes. | An object type's notation in declarations |
| A value of `Any` a callback contract passes to a function reference whose parameter declares a concrete type, which [assignability](../spec/language/types.md#types-assignability) accepts and checks | Nothing stands between a callback and the reference's implementation to check what it is called with, so such a reference is refused with NEXO3036. | A host whose callback contract passes `Any` to a typed reference |
| A function given to a deferred call, as [deferred member selection](../spec/language/types.md#types-any-deferred-selection) accepts one | A function's reading is the declaration's, chosen only as the call is evaluated, so a deferred call takes values alone. | A host whose deferred call needs one |
| Calling a module's internal declarations through Nexo | JavaScript implementations can reach their own values directly. | An internal-call API with a defined module context |
| Wrapping canonical text by width | `format` follows the structural layout alone and never wraps; a width needs a layout policy of its own that keeps canonical text deterministic and every one-line construct whole past it | A host or a tool that needs text kept within a width |
| Equality of structured values, objects and lists, as keys, members and distinct items | Key equality covers numbers, strings, Booleans, references and null; the equality of the rest needs its hashing, type identity and capture designed together | A host whose keys or distinct items are data of those kinds |

Each lands after 1.0 without a break, which [1.0 requires](../CONTRIBUTING.md#what-1-0-requires):

- **As an addition,** what is refused or absent today becoming valid: collection conversions, unions of structured types, `identifyBy`, the tree and its schema, expression and predicate arguments to host calls, an extension of several targets, selecting a module's operator, structured-data casts and the operators beyond `cast` and `convert`, object-typed defaults, a value of `Any` passed to a typed reference (refused with NEXO3036 today), a function given to a deferred call, calling a module's internal declarations, and the equality of structured values, objects and lists.
- **As an optional argument,** rounding to decimal digits, `round(digits)`, since `round()` is a function.
- **As an option `format` takes,** wrapping canonical text by width, its default the layout [canonical text](../spec/runtime/definition.md) lays out now, which a host comparing it relies on.

## Rejected proposals

- [A daily tip build of `dev`, published before its release](../DECISIONS.md#d93)
