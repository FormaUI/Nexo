# Contributing to Nexo

Thanks for helping improve Nexo. Bug reports, documentation fixes and code contributions are welcome.

For a small fix, you can open a pull request into `dev` directly. For a larger change, open an issue first so we can agree on the approach before you spend time implementing it. Until 1.0, Nexo takes fixes rather than features, as [what 1.0 requires](#what-1-0-requires) sets out. Report vulnerabilities privately using [SECURITY.md](SECURITY.md).

## Set up

Nexo is a JavaScript library. A small .NET project builds its NuGet package.

You'll need:

- Node.js and npm.
- PowerShell to run the build scripts.
- The .NET SDK pinned in `global.json`, or a later patch of its feature band.
- Git, and on the gate's first run on a machine, access to GitHub: the documentation standard's check clones the Dev-Workflows release `CLAUDE.md` names into `~/.dev-workflows/<tag>`, where the tooling keeps it, unless it's there.

After cloning the repository, install the test dependencies and run the tests:

```sh
cd tests
npm install
npm test
```

`npm test` runs the suite twice: as it is, and with every resolution it makes written as a manifest holds it and read back before it is used, so every test checks that a prepared resolution evaluates as the one it was written from. The second run leaves out the tests that resolve no script in its process, which it would check nothing more of.

Run the gate from the repository root:

```powershell
./build.ps1
```

The full gate runs it, then packs both packages into `artifacts/` and verifies them as consumers install them. Each package holds exactly the files its list in `scripts/packages/` names, and each installs outside the repository from a local feed: the npm package into a Node project that imports it and type-checks against it, and the NuGet package into a web application whose published `nexo.js` evaluates a script.

```powershell
./build.ps1 -Full
```

## Find your way around

| Location | Contents |
| --- | --- |
| `src/nexo.js` | The entry point, `nexo`, and its declarations in `src/nexo.d.ts` |
| `src/language/` | The language: text, definitions, types, resolution, errors and locations |
| `src/language/vocabulary/` | Modules, their registry, and Nexo's built-in vocabulary |
| `src/common/` | Object and array operations independent of the language |
| `tests/` | Tests arranged to match the source folders, run in Node with no browser |
| `benchmarks/` | The benchmark, a billing app in plain JavaScript and in Nexo |
| `scripts/` | Bundling scripts, and the packages' file lists and verification |
| `nuget/` | The NuGet package project |
| `spec/` | The specification: the language's contract in `language/` and the runtime's in `runtime/`, one document per subject, with its index |
| `docs/` | The roadmap, the catalog and the guide, and the accepted design in `docs/accepted/` |
| `.sandbox/` | Your own work that stays out of the repository, which Git ignores: experiments, notes, scratch and temporary files, and benchmark baselines |

The [specification](spec/README.md) defines the language and the runtime a host builds on, and the [design](docs/accepted/nexo-design.md) how Nexo is built. If a change affects either, update the relevant document before implementing it. The [catalog](docs/catalog.md) lists what is implemented, and the [roadmap](docs/roadmap.md) what is being built and what remains.

## Develop a change

Keep each change focused, and follow the surrounding code's conventions. Use `.editorconfig` for formatting and style. Add or update tests for every source module you change, beside the corresponding source under `tests/`.

- **A change moves each aspect once:** a declaration, a test or a document takes its final form the first time the aspect changes.
- **Documents move with their change.** The specification, the README, the [embedding guide](docs/embedding-guide.md), the type declarations, the [catalog](docs/catalog.md) and the [roadmap](docs/roadmap.md) change in the commit that changes what they describe.
- **A change a host can notice is in the [changelog](CHANGELOG.md),** and a change to either contract joins the [language history](LANGUAGE-HISTORY.md)'s newest entry while it reads *Unreleased*, which says how to migrate beside each thing it breaks.
- **Every diagnostic has its code,** given when its condition is introduced, and the tests of each condition assert its code, never only its message. A condition no catalog of the specification holds is a gap the roadmap's [outstanding work](docs/roadmap.md#outstanding-work) lists by its code until the work that removes it lands. Its code then retires to the retired codes of its catalog, [the language's](spec/language/errors.md#diagnostics-retired-codes) or [the runtime's](spec/runtime/errors.md#runtime-retired-codes), and is never reused.

Nexo depends on no domain and no browser: nothing in `src/` imports from outside it, which a test enforces, and its tests run in Node.

A change lands on `dev` as soon as it is finished and its [affected set](#the-affected-set) passes, directly or from a branch of its own, `feature/<name>` or `fix/<name>`, as [landing work](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/branches.md#landing-work) sets out; `main` holds the latest release, and only the release command moves it. Write each commit as [Dev-Workflows' commits](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/commits.md) set out: one purpose, passing the gate, its message a Conventional Commit, and no attribution trailer. Its scope names the area of Nexo the change belongs to, as `fix(resolution): …`, and is left out where the change spans Nexo, as [D97](DECISIONS.md#d97) records.

<a id="what-1-0-requires"></a>

## What 1.0 requires

1.0 promises no break until 2.0, and its first release candidate is where that promise begins, as [D75](DECISIONS.md#d75) records. Nexo reaches it once each requirement below holds, and the [roadmap](docs/roadmap.md) gives where each stands.

| Requirement | Why |
| --- | --- |
| **Contracts settled.** No decision is open, no gap stands between the specification and the code, and each [deferred](docs/roadmap.md#deferred) item is shown to land without a break. | What may still change after 1.0 must be able to change compatibly. |
| **Robust against any text.** A fuzzing test in the gate reads, resolves and evaluates generated scripts, and meets no failure but a `NexoError`: no hang, no stack overflow, no escaped `TypeError`. | The maintenance sweep, `1.0.0-beta.21` to `1.0.0-beta.40`, found such faults by reading the code. |
| **Published.** A release is on npm and NuGet, tested as consumers install it. | A host pins a release it can install. |
| **Used for real.** DOMQL runs on a published release, and Forma's own scripts run as DOMQL queries on it. | A contract is settled by the hosts that rely on it. |
| **A release candidate that breaks nothing.** `1.0.0-rc.1` is released once the rest hold, and DOMQL and Forma take it with no change but its version. `1.0.0` is its contract, unchanged. | It is the last check that nothing still needs to break. |

**Until 1.0, Nexo takes no new feature:** no new syntax, member, declaration key, API or behaviour a script or a host can use. A change before 1.0 does one of these:

- fixes a fault, or a contract that contradicts itself;
- makes a diagnostic say more;
- makes Nexo faster or leaner, measured as [Measure performance](#measure-performance) sets out;
- documents what is there;
- meets a requirement above.

A feature a host's real use needs, as a [deferred](docs/roadmap.md#deferred) item's trigger names, one a contract relies on its hosts having, as [D72](DECISIONS.md#d72)'s limits are, or one the owner adds to the language, as [D81](DECISIONS.md#d81)'s numbers are, is the exception, and a decision records each. Until the first release candidate, a decision may be replaced where a host's experience, correctness or a measured cost justifies it, and DOMQL and Forma move with it.

<a id="versions-and-releases"></a>

## Versions and releases

Nexo follows [Dev-Workflows `1.0.0-rc.6`](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/README.md), the rules a project versions, branches, commits, verifies, releases and packages by, and records what outlives a session by. Nexo states here what those rules leave to a project.

**The public contract,** which the [stages](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/versions.md#stages)' promises cover:

- the language's syntax and semantics, as the [language contract](spec/README.md#the-language) states them;
- the runtime's API, as the [runtime contract](spec/README.md#the-runtime) states it and `src/nexo.d.ts` declares it;
- the definition format, the JSON a host and its tools exchange, as [the definition](spec/runtime/definition.md#definition) sets it out.

**The versions,** each declared once, in `src/language/Versions.mjs`:

| Version | Declared as | What carries it | Its history |
| --- | --- | --- | --- |
| The package version | `implementation` | Both packages, the bundle, the release's tag, `nexo.info.versions.implementation`, and the tag the README links into Nexo at, since both packages ship it | The [changelog](CHANGELOG.md) |
| The language version | `language` | The language's and the runtime's contracts, as [versions](spec/runtime/versions.md#runtime-versions) set out | The [language history](LANGUAGE-HISTORY.md) |
| The definition version | `definition` | The definition format | The [language history](LANGUAGE-HISTORY.md), each entry naming it |

**The gates.** The fast gate, `./build.ps1`, runs the tests, the [documentation standard](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/records.md#the-documentation-standard)'s check, the bundle, the package project's build with no warnings and the format check. The full gate, `./build.ps1 -Full`, runs it, then packs both packages and verifies them, as [set up](#set-up) describes. Each writes every step's time once it ends, whether it passes or fails, and adds them to the job's summary in CI.

<a id="the-affected-set"></a>

**The affected set.** The gate has two parts, and a change's affected set is the parts it reaches, as `ci.yml` names them to Dev-Workflows' [`actions/reach`](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/README.md#the-checks) for the nightly run and a push of `candidate`. `./build.ps1 -Part` runs one part alone.

| Part | What it runs | What reaches it |
| --- | --- | --- |
| `Tests` | The test suite, which checks the sources and every document's links and examples, and the documentation standard's check, `scripts/Test-DocumentStandard.ps1`, from the checkout of the Dev-Workflows release Nexo follows | Every change, since a document can link to any file |
| `Packages` | The bundle, the package project's build with no warnings and the format check, and with `-Full`, both packages packed and verified | A change to what the packages are built from, verified by or carry: `src/`, the scripts that bundle, pack and verify them, `nuget/`, the SDK's pin in `global.json`, `build.ps1`, the manifests and their locks, the README, the license and the notice, and the style and line endings `.editorconfig` and `.gitattributes` set |

A change lands on `dev` once its affected set passes on the developer's machine: the full gate where it reaches the packages, and the tests alone where it doesn't. CI runs nothing on a push to `dev`.

**The platforms.** Nexo is developed on Windows, and runs wherever its hosts do: the npm package in Node and in browsers, and the NuGet package in .NET applications. Its tests run in Node on the developer's platform, and CI runs every part on Linux, `ubuntu-24.04`. A [Linux tier on the developer's machine](docs/roadmap.md#13-a-linux-tier-on-the-developers-machine), and [the budget of what each run takes](docs/roadmap.md#14-the-runs-budgets), are planned.

**The workflows.** `ci.yml` cancels its run in progress on a ref once a newer run of the same event starts there, and `release.yml` never cancels its run in progress: a newer run waits for it to end:

| Workflow | Runs on | What it does |
| --- | --- | --- |
| `ci.yml` | [CI's occasions](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/verification.md#when-ci-runs-each-gate) alone: a push of an integration branch, `integration/<name>`, of `candidate` or of a long-term line's branch, `release/X.Y`; the nightly schedule; a run a person dispatches, giving its reason; and an outside contributor's pull request | The full gate, through `checks.yml`, on the commit the run checks. The nightly run checks `dev` where it moved since the gate last passed on it, with `dev`'s own `checks.yml`, and runs the parts its change reaches. A commit it failed on isn't checked again until `dev` moves, but a run that was cancelled or failed in the infrastructure gets one retry. A push of `candidate` runs the parts its change reaches since the newest commit it holds that the workflow passed on, and the packages whatever it reaches, since the release publishes them. An outside contributor's pull request runs the fast gate. The run of a push to `candidate` or to a long-term line's branch keeps the packages it verified as its `packages` artifact, and its record of the commit, the version and each package's digest as its `gate-record` artifact, through Dev-Workflows' `actions/gate-record`. Its `Gate` job gives the run's one status: every part that ran passed |
| `checks.yml` | A call from `ci.yml`, given the commit and the parts that run | The full gate's parts, each a job of its own: `Tests`, and `Packages`, which builds, packs and verifies the packages |
| `release.yml` | A `v*` tag's push, in the `release` environment, which only `v*` tags and `main` deploy to. Its fill runs from a dispatch on `main`, once a release brings this workflow to `main` | Dev-Workflows' [release workflow](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/README.md#the-release-workflow), which the install command renders from `dev-workflows.json`'s `release`, and which the release check holds to the template. The [release check](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/releases.md#the-release-check), then the full gate's packages attached to the tag's GitHub release with their digests, and published to nuget.org, with the symbols, and to npm, through trusted publishing. The fill publishes a released version to a destination that `publishing` adds after that release. Each job ends at 120 minutes |

`dev` and `main` require `ci.yml`'s `Gate`, and only the admins update `main`, as the [rulesets](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/README.md#the-rulesets-command) Dev-Workflows defines hold them. A push to `dev` meets `Gate` through the admins' bypass, its gate having run before the push, and the release command moves `main`.

**The .NET SDK's patches** reach `dev` through Dev-Workflows' [SDK taker](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/README.md#the-sdk-taker), as [D95](DECISIONS.md#d95) records. It takes each new patch of the feature band `global.json` pins in a commit of its own, `build: take the .NET SDK <version>`, on `integration/sdk-<version>`, where `ci.yml` runs the full gate, and fast-forwards `dev` to it once that run passes. Its GitHub App bypasses the pull requests FormaUI's ruleset requires, so the rulesets hold with the App given as `-TakerApp`. Nexo's `dev-workflows.json`, at the repository's root, turns on the taker, and Dev-Workflows' [CI watcher](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/README.md#the-ci-watcher) for `ci.yml`'s daily run, both in Dev-Workflows' automation. The watcher reports each failed run once, naming its failed jobs, and a nightly run that's overdue, in an issue labeled `ci-watch`.

**The records.** Nexo keeps every decision a later session must keep in [decisions](DECISIONS.md), each with who took it, why and what was turned down. The [roadmap](docs/roadmap.md) keeps where Nexo stands and what comes next, and the [requests](REQUESTS.md) each request Nexo files with another project or answers for one.

**The packages,** neither depending on a package:

| Package | What it holds | Its targets | Its feed |
| --- | --- | --- | --- |
| npm, `@formaui-net/nexo` | The ES module sources and their declarations, `src/nexo.d.ts`, with the README, license and notice, as `scripts/packages/npm.files` lists them | ES2022 JavaScript: Node, and browsers as modules | npm, under the dist-tag of its stage, `preview` or `rc`, and `latest` for a stable release |
| NuGet, `formaui-net.Nexo` | The bundle, `nexo.js`, and its declarations, served at `_content/nexo/`, with the README, license and notice, as `scripts/packages/nuget.files` lists them, and its symbols beside it, as `scripts/packages/nuget-symbols.files` lists them | `net11.0` applications | nuget.org |

The full gate verifies each, as `scripts/Test-Packages.ps1` sets out. npm's trusted publisher names `FormaUI/Nexo`, `release.yml` and the `release` environment, and allows `npm publish`, so a release publishes to npm directly, as it does to nuget.org, and the package refuses tokens that bypass two-factor authentication, as [D86](DECISIONS.md#d86) records. A deprecated placeholder, `@formaui-net/nexo@0.0.0`, holds npm's `latest` dist-tag until 1.0, as [D85](DECISIONS.md#d85) records. The [changelog](CHANGELOG.md) records each release, and the [language history](LANGUAGE-HISTORY.md) each language version, by their own rules.

<a id="cut-a-release"></a>

## Cut a release

A release is the candidate Nexo's known consumers tested, moved to `main` and tagged there, as [Dev-Workflows' releases](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/releases.md#releasing-a-candidate) set out. Publishing its packages is the step after it. The maintainer starts a release, and runs Dev-Workflows' commands from the checkout of the release Nexo follows, in a clone of Nexo on `dev`, while work goes on landing on `dev`:

1. **Set the release on `dev`.** Check that `src/language/Versions.mjs` declares the release's version and the changelog's newest entry names it, and date the language history's newest entry where it reads *Unreleased*.
2. **Select the candidate.** The [candidate command](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/README.md#the-candidate-command) dates the changelog's newest entry by the day of the release, in a commit on `dev`, and moves `candidate` to `dev`'s tip, where `ci.yml` runs the full gate and records it. Run again, it says whether the gate has passed.

   ```powershell
   pwsh -NoProfile -File ~/.dev-workflows/v1.0.0-rc.6/commands/New-Candidate.ps1 -Repository FormaUI/Nexo -Version <version> -Path .
   ```

3. **Test it.** Each known consumer tests the candidate's commit, as [pre-testing a candidate](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/requests.md#pre-testing-a-candidate) sets out. A fix lands on `dev`, and the candidate command, run again with `-Replace` and `dev`'s tip, makes that tip the candidate, which runs its own gate and its own round of tests.
4. **Release it.** The [release command](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/README.md#the-release-command), given the tested commit, holds the release to the gate's record and the release's other checks, signs the release's annotated tag, `v<version>`, and pushes it with `main` moved to that commit, in one atomic push. A pushed tag is never moved or deleted.

   ```powershell
   pwsh -NoProfile -File ~/.dev-workflows/v1.0.0-rc.6/commands/New-Release.ps1 -Repository FormaUI/Nexo -Version <version> -Commit <the tested commit> -Path .
   ```

5. **Publish it.** The tag's push runs `release.yml`, which publishes both packages. A run that fails runs again for the same tag, and publishes what each feed lacks.

Until 1.0, Nexo releases a preview when a change is ready, and publishes no [tip build](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/versions.md#tip), which [D93](DECISIONS.md#d93) declined. From 1.0, it takes up the monthly release and, once a year, a long-term release on a branch of its own, `release/X.Y`, as Dev-Workflows' [kinds of release](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/versions.md#kinds-of-release) set out. `ci.yml` already runs the full gate on a push to a long-term line's branch.

After a release, the next change a host can notice opens the changelog's next entry, and the next change to either contract the language history's, as [advancing a version](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/versions.md#advancing-a-version) sets out.

## Measure performance

The benchmark compares a billing app written in plain JavaScript with the same app written as Nexo scripts. Save a run before a change, and compare a run after it:

```sh
node benchmarks/run.mjs --save before.json
node benchmarks/run.mjs --compare before.json
```

- `--quick` takes fewer, shorter samples.
- `--filter` runs the cases whose name holds a text, as `--filter portfolio`.

Each case reports its median time and the bytes one operation allocates, whether collected or not. The benchmark doesn't measure the heap an operation retains.

A case's figures depend on the cases run before it, so compare runs of the same cases only.

To establish a gain, measure the change in pairs against the commit before it, both run in one process:

```sh
git worktree add .sandbox/nexo-baseline HEAD
node benchmarks/run.mjs --baseline .sandbox/nexo-baseline
```

- Each round measures both, alternating which runs first. `--rounds` sets how many run, 7 by default.
- A case's change is the median of the rounds' changes, with their range beside it.
- Run once against an unchanged copy to see how far rounds differ by chance.
- A gain is established where the median lies beyond that noise, by an effect large enough to matter to a host: a few percent of a case, or a cost a host pays at every evaluation. A gain of a fraction of the noise is none, however many rounds it wins.
- A round that disagrees with the rest is investigated, the machine's load and the order of the cases among the causes, and the rounds measured again. It decides nothing alone.
- Measure on a quiet machine: a build or a test running beside the rounds moves them more than most changes do.

Start-up is measured apart, since only a process's first registry and first script run cold. `node benchmarks/startup.mjs` times creating the billing module and its registry in processes of their own, and then reading and resolving the account summary, with every check and from a manifest, alternating the two, and reports each way's median.

A change made for speed or memory keeps every behaviour the tests check, and is kept only where paired runs show it helps.
