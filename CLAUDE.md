# Working on Nexo

Nexo is an embeddable language with no domain of its own: the host declares the typed vocabulary, and scripts use it to compute and shape data. Nexo checks every script against that vocabulary before it runs, and evaluates it, read-only, into immutable data. Its grammar, definitions, types, resolution, functions and vocabulary contracts are the language's, and a host's modules declare the vocabulary its scripts read. Source ES modules live in `src/`; the build produces one minified bundle, distributed by the `formaui-net.Nexo` NuGet package, and the npm package `@formaui-net/nexo` ships the sources.

Nexo follows [Dev-Workflows `1.0.0-rc.6`](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/README.md), whose documents at that tag govern how it versions, branches, commits, verifies, releases and packages, and what it records; [contributing](CONTRIBUTING.md#versions-and-releases) states what they leave to Nexo. This file states what is Nexo's own.

@.claude/dev-workflows/rules.md

## Before making a change

Read the documents that govern the affected contract:

| Document | Authority |
| --- | --- |
| [Specification](spec/README.md) | Two contracts, one document per subject: the language's, in `spec/language/`, what a script means, and the runtime's, in `spec/runtime/`, how a host binds, resolves, evaluates, declares and registers; state a rule in the contract it belongs to |
| [Design](docs/accepted/nexo-design.md) | Architecture: the stages, modules and their registration, evaluation and tooling |
| [Language history](LANGUAGE-HISTORY.md) | Each language version, newest first, with what it changed in both contracts, what it breaks and how to migrate |
| [Changelog](CHANGELOG.md) | Each release of the packages, newest first, with the language version it implements and what changed in the implementation |
| [Roadmap](docs/roadmap.md) | Where Nexo stands and what comes next: the work done and open, the decisions open, the gaps between the design and the code, and what is deferred |
| [Catalog](docs/catalog.md) | What is implemented: each feature, the contract that states it, and the language version it has held since |
| [Decisions](DECISIONS.md) | Each decision a later session must keep, the maintainer's or a session's own, with who took it, why and what was turned down |
| [Requests](REQUESTS.md) | The requests Nexo files with another project or answers for one |
| [Guide](docs/embedding-guide.md) | Embedding Nexo, by example |
| `.editorconfig` | Code style; read it before writing C# |

Until 1.0, add no feature: [what 1.0 requires](CONTRIBUTING.md#what-1-0-requires) says what a change may do. Update the specification before implementing a language change, and the design before changing a module or tooling contract. The language version is the contract version of both contracts, and advances as [a contract version does](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/versions.md#advancing-a-version): its entry in the [language history](LANGUAGE-HISTORY.md) opens with the first change to either contract after a release, and the sources and the specification declare it in the same commit. An entry leads with examples of what changed, run at the version's commit and before it, and its list below them is the reference. Cut a release only as [contributing](CONTRIBUTING.md#cut-a-release) sets out. Each subject has one home: state a rule where it belongs and link to it elsewhere. Write each commit as [contributing](CONTRIBUTING.md#develop-a-change) sets out.

## Repository structure

| Path | Responsibility |
| --- | --- |
| `src/nexo.js` | Entry point that composes the library's modules, declared in `src/nexo.d.ts` |
| `src/language/` | Text, definitions, types, resolution, errors and locations |
| `src/language/vocabulary/` | Modules, their registry, and Nexo's built-in vocabulary |
| `src/common/` | Object and array operations independent of the language |
| `tests/` | Tests mirroring the source folders, run in Node |
| `benchmarks/` | The benchmark: a billing app in plain JavaScript and in Nexo, timed and measured side by side |
| `scripts/` | Bundling scripts, and the packages' file lists and verification |
| `nuget/` | The package project, which distributes the bundle |
| `spec/` | The specification: `language/` and `runtime/`, one document per subject, indexed by `spec/README.md` |
| `docs/` | The roadmap, the catalog and the guide, and the accepted design in `docs/accepted/` |
| `.sandbox/` | Work that stays out of the repository: experiments, spikes, notes, scratch and temporary files, and benchmark baselines; ignored by Git |

Nothing in `src/` imports from outside it or reads a browser global; a test enforces the imports, and the tests run in Node.

## Implementation conventions

- Express one concept per module as a class. Supply collaborators through its constructor and use `#`-private implementation details. A family of pure helpers is a class with static members.
- Keep the entry point responsible for composition rather than re-exporting internal modules.
- Use native modern JavaScript in `src/`, with no external runtime libraries or polyfills. Scripts are ES modules.

## Names and responsibilities

- Distinguish what matters, and unify what is equivalent. Give one concept one term and one contract; give two things separate terms only where a difference in meaning, behaviour or responsibility requires treating them differently, and state the difference. Different syntax, origins, stages or code paths make no new concept by themselves, and representations that look alike make no shared one.
- Keep the roles apart where the difference matters: a module's declarations and its implementations, a script's syntax and its definition, preparation, compilation, runtime execution and diagnostic metadata. One operation may coordinate several, its contract saying so; a role needs no class, namespace or layer of its own.
- Let an operation's owner and its name together say who owns it, what it does and what it concerns. The owner is the class whose responsibility it is: never move an operation, or add a namespace or a layer, only to fit a name.
- An operation's name takes the verb this table gives its behaviour:

  | Verb | Meaning |
  | --- | --- |
  | `define` | Establish or describe a contract |
  | `create` | Construct a representation or an instance |
  | `get` | Retrieve an existing declaration, descriptor or named piece of information |
  | `read` | Obtain a value from its source |
  | `write` | Assign a value where mutation is supported |
  | `parse` | Interpret source syntax into its representation |
  | `scan` | Scan source into tokens, or identify its lexical structure |
  | `resolve` | Determine which name, type or declaration applies |
  | `validate` | Check compliance with a contract |
  | `prepare` | Establish what execution needs |
  | `compile` | Transform a representation into an executable form |
  | `evaluate` | Execute an expression to obtain its result |
  | `invoke` | Call a selected implementation |
  | `register` | Add an item to a registry |
  | `observe` | Establish tracking of changes |
  | `dispose` | Release resources or end a lifecycle |
  | `quote`, `format` | Produce a textual representation |

- Let a name or a contract reveal every side effect: a predicate writes nothing, and an operation that creates and registers says so in its name or its contract, or the two are separated.
- Read the verbs as a guide, not a whitelist: an ordinary verb that is unambiguous stays, as reading source text does. An operation whose new name would only list its current contents keeps its name, with its contract documented.
- Name a concept, not each way it varies: a property is a property whether a structured value's data or its implementation gives its value. Where contracts differ, state the rule directly rather than coin a term for each case.
- Use the glossary's terms, in code and prose alike: an object field, a declaration key, a module key, a structured type's data shape.

## Tests and verification

Add or update a test for every source module changed, asserting exact definitions, error kinds and locations. Measure a change made for speed or memory with the benchmark, as [contributing](CONTRIBUTING.md#measure-performance) sets out. Link a document as this commit holds it, and from the README, which both packages ship, at the tag of the version `package.json` declares; the gate checks every link a document gives, and a link to a past commit is one its test names as a record of the past. A link into Dev-Workflows names the release this file names, at its tag, but for one in an account of what happened or in a superseded decision, which keeps its release, as [taking a release](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/requests.md#taking-a-release) sets out. A workflow calls Dev-Workflows' actions by that release's commit. Run `./build.ps1`, the gate: the tests, the documentation standard's check, the bundle, the package project's build with no warnings, and the format check. Run `./build.ps1 -Full`, the full gate, where a change reaches the packages: it packs both and verifies them as consumers install them. `-Part` runs one of the gate's parts alone, and [contributing](CONTRIBUTING.md#the-affected-set) says which parts a change reaches, its affected set.
