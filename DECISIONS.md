# Decisions

[Roadmap](docs/roadmap.md) · [Rejected proposals](docs/roadmap.md#rejected-proposals) · [Index](#index)

Every decision a later session must keep, the maintainer's or a session's own, kept here so it can be reviewed.

- Each entry says what was decided, who decided it and when, why, and what was declined, as [Dev-Workflows' records](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/records.md#what-outlives-a-session) set out.
- A decision that changes keeps its entry, whose line ends with the entry that replaces it, or each entry that replaces a part. The replacement carries **Supersedes:** and links back.
- A rule a decision settles is stated in the [specification](spec/README.md) too.
- Questions not yet decided are in the roadmap's [Needs a decision](docs/roadmap.md#needs-a-decision).
- The [index](#index) gives the areas, and each area's entries in force are listed, newest first, at the record's end.

Each entry is of one kind, or of both contracts' where its rule is stated in each:

| Kind | Meaning | What a host may rely on |
| --- | --- | --- |
| Language contract | A rule of what a script means, which the [language contract](spec/README.md#the-language) states | The rule, from the release that states it |
| Runtime contract | A rule of how a host binds, resolves, evaluates, declares and registers, which the [runtime contract](spec/README.md#the-runtime) states | The rule, from the release that states it |
| Current restriction | Something the contract deliberately leaves unsupported for now, refused explicitly, which a later design may lift | The refusal, until a release lifts it |
| Implementation decision | How the implementation meets the contract, chosen and measured, as a cache's size or a copy it skips | Nothing beyond what a contract states of it: a later release may choose otherwise, measured |
| Implementation limitation | Where the implementation falls short of the contract, recorded in the roadmap's outstanding work until it closes | The contract, once it closes |
| Process | How versions, records and releases are kept | — |

The line under an entry's heading gives its date and who took the decision, with the maintainer's review beside it once there is one, and ends with its force after ` · `: *In force*, *Superseded by* the entry that replaced it, or *Superseded in part by* each entry that replaced a part, naming the part, as in `*December 15, 2026, by the maintainer · In force*`. After its kind, an entry says what led to it. The entries up to D97 keep their form, which says after the kind whether the owner approved the decision: `Language contract, approved.`

## Index

| Area | What it decides |
| --- | --- |
| [Language contract](#language-contract) | A rule of what a script means |
| [Runtime contract](#runtime-contract) | A rule of how a host binds, resolves, evaluates, declares and registers |
| [Both contracts](#both-contracts) | A rule each contract states |
| [Implementation](#implementation) | How the implementation meets the contract, or where it falls short |
| [Process](#process) | How versions, records and releases are kept |

<a id="d1"></a>

## D1 — The language advances to `1.0.0-alpha.39`

*October 30, 2026 · Superseded in part by [D66](#d66): the rule that every version names one contract*

- **Kind:** Process.
- **Decision:** the language version is `1.0.0-alpha.39`. The definition format stays at 36.
- **Why:** after the implementation followed `1.0.0-alpha.38`, the host API was renamed and more of the contract was specified, with no version change. Two builds both reporting `1.0.0-alpha.38` had different APIs. A version must name one contract.
- **Declined:** counting the rename as part of `1.0.0-alpha.38`.

<a id="d2"></a>

## D2 — The history's earliest entry covers everything before `1.0.0-alpha.33`

*October 30, 2026 · In force*

- **Kind:** Process.
- **Decision:** one entry, *Before `1.0.0-alpha.33`*, tells the language's origin: DOMQL's query language, its port as Lexica, and the numbering of its versions. Every version from `1.0.0-alpha.33` on has its own entry.
- **Why:** versions were first numbered on October 21, 2026, to match the definition format. No version was ever called `1.0.0-alpha.1` to `.30`. From `.33` on, the record shows each version's boundaries exactly.
- **Declined:** a heading of `1.0.0-alpha.1` to `.32`, which names versions that never existed.

<a id="d3"></a>

## D3 — A change belongs to the first version whose implementation has it

*October 30, 2026 · In force*

- **Kind:** Process.
- **Decision:** a change is listed under the first version whose implementation follows it. So lineage is in `.35`, the verbs' removal in `.37`, and the briefly enforced capital letter in no version.
- **Why:** a host reads the history to learn what an implementation reporting a version does. Some specification changes landed after the implementation had followed a version, without a version change.
- **Declined:** placing a change by the version the specification carried when it was written. That would put the verbs' removal in a version whose implementation still has them.

<a id="d4"></a>

## D4 — A history entry covers both contracts, and what breaks

*October 30, 2026 · In force*

- **Kind:** Process.
- **Decision:** each entry lists the language's changes and the runtime's separately, then what the version breaks.
- **Why:** a language version names the whole specification, so a host needs the runtime's changes too. Until the beta any version may break the one before.
- **Declined:** a language-only history, which would record the renamed API nowhere.

<a id="d5"></a>

## D5 — A test and a rule keep the history current

*October 30, 2026 · In force*

- **Kind:** Process.
- **Decision:** the alignment test requires the history's newest entry to match the specification's version. The working instructions require a version advance to add its entry.
- **Why:** a history kept by hand falls behind. The gate already holds the README, the design and the status overview to the version.

<a id="d6"></a>

## D6 — Feature status lives in the status overview

*October 30, 2026 · Superseded in part by [D101](#d101): the document that holds the feature tables, now the catalog*

- **Kind:** Process.
- **Decision:** the status overview takes Roslyn's feature-table shape. No separate runtime status document is added. Roslyn's people columns are left out.
- **Why:** Nexo has one implementation, so its runtime status and its implementation status are one subject, and each subject has one home.
- **Declined:** a second document under `docs/`.

<a id="d7"></a>

## D7 — A feature is dated by language version

*October 30, 2026 · In force*

- **Kind:** Process.
- **Decision:** each feature names the language version the implementation has followed it since.
- **Why:** the implementation's own version is a package version. It has stayed at `1.0.0-alpha.37` because nothing is published, so it would date every feature alike.

<a id="d8"></a>

## D8 — A feature's state names its gaps

*October 30, 2026 · In force*

- **Kind:** Process.
- **Decision:** a feature's state is *Implemented*, *Implemented, with a gap*, *Implemented in part* or *Planned*, and names the gap or deferral it links to.
- **Why:** a host deciding whether to rely on a feature needs its gaps beside it.

<a id="d9"></a>

## D9 — A clarification keeps the version

*October 30, 2026, narrowed the same day · In force*

- **Kind:** Process, approved.
- **Decision:** a clarification of the agreed contract keeps the version. A change to the contract, new syntax or new semantics, advances it. Making the implementation follow a rule the specification already states is a fix, which keeps it too.
- **Why:** a version names a contract, not an implementation. What an implementation happens to do establishes no contract by itself.
- **Declined:** a new version for each rule written down, which would date the specification's text rather than the language; and treating the implementation's behaviour as the contract wherever the specification was silent.

<a id="d10"></a>

## D10 — Extension members are read with `:` alone

*October 30, 2026 · In force*

- **Kind:** Language contract, approved.
- **Decision:** `.` reads a type's own members and `:` reads extension members. `device.usage` is refused, giving `device:usage` (NEXO3090). The language advances to `1.0.0-alpha.40`.
- **The definition format, 37:** its serialized form changed. A `memberAccess`'s `extension` became `{}` for an access naming no extension, where it had always held a `name`, and an `indexerAccess` no longer held one, since an extension's unnamed indexer has no form. A behaviour change alone would have kept the format.
- **Why:** the owner agreed that extension members are reached through `:` exclusively, so where a member comes from is always visible, and an owner and an extension never compete.
- **Declined:** keeping `.` for extension members beside `:`, which keeps the competition the owner rule had to settle.

<a id="d11"></a>

## D11 — The last name of the extension reference is the member

*October 30, 2026, revised the same day · In force*

- **Kind:** Language contract, approved.
- **Decision:** an extension reference writes one to three names: the member, its extension's name before it, and that extension's module's before that. Each name fills its role, whatever the spacing. The rule applies to the reference, not to every name that follows it.
- **Revised:** the first version read every dotted name after the colon as part of the reference, refusing more than three (NEXO1071). The owner sent it back: that was a decision of its own, not a consequence of the three forms.
- **Declined:** reading `count: it.devices.count` as a named argument.

<a id="d12"></a>

## D12 — An access's names are read by the declarations they name

*October 30, 2026, revised the same day · In force*

- **Kind:** Language contract, approved.
- **Decision:** resolution reads the names after the colon the ways their declarations allow: the first an extension member; the first an extension declaring the second; or the first a module whose extension the second is, declaring the third. Names after the member are ordinary access of its answer. One way that fits is taken, several are refused as ambiguous (NEXO3091), and a group or a named extension writes one.
- **Why:** the owner's review. `name:size.width` should read as the extension member `size` and its answer's `width`, and a group is useful only where the names really read two ways. A name still fills a role only where it names what the role needs, never a local or a parameter.
- **Revised:** the first version required a group after every bare member, `(device:readings).first`, because it read the dotted names greedily.
- **Declined:** resolving the rest of the chain to choose among ways, which would make a typo in a later name change how the first ones read; the roles of the names decide alone.

<a id="d13"></a>

## D13 — A member's declaration decides how it is read

*October 30, 2026, revised the same day · In force*

- **Kind:** Language contract, approved.
- **Decision:** a member declared within a type is read with `.`, and one declared within an extension with `:`, whichever module declares it and whichever type it extends. `flatten` is declared among `List<T>`'s own members, for a list of lists, a receiver narrower than `List`'s, so `lists.flatten` reads it. Nexo's module declares no extension.
- **Why:** the owner's review. Access syntax should follow the declaration, not how the declaring module relates to the receiver's type. `flatten` is a list operation like every other list member, so it is declared as one.
- **Revised:** the first version read with `.` the members a module declared in an extension of its own type, which `flatten`, then declared through an extension, relied on.
- **Declined:** reading `flatten` with `:`, which would make one list member unlike the others.

<a id="d14"></a>

## D14 — An extension's indexers are named

*October 30, 2026, revised the same day · In force*

- **Kind:** Language contract, approved.
- **Decision:** an extension declares indexers, each named, read `device:setting["mode"]`, through its extension and its module as any extension member is, with its signatures. Brackets after the member are its key where the member the access selects for the receiver is a named indexer, and otherwise index the member's answer. An extension declaring an indexer without a name is refused (NEXO4564), giving the named form.
- **Why:** the owner's decision. Brackets after a value alone write no name, so they can't show where the indexer comes from, which reading extension members with `:` exists to show; they read the receiver's owner's unnamed indexer.
- **Revised:** the first version recorded an unnamed extension indexer as a current restriction, which a later design might lift. It is a rule: an extension indexes by name.
- **Declined:** a colon indexer form, `x:[key]`, which the owner ruled out.

<a id="d15"></a>

## D15 — The codes of the new access

*October 30, 2026 · In force*

- **Kind:** Language contract, approved.
- **Decision:** NEXO3090 refuses an extension member read with `.`. NEXO3091 refuses names that read more than one way, and NEXO3026 a first name that names neither an extension nor an extension member. NEXO1014 keeps a colon no name follows, now `f(a: 5)` and `a ?: 0` among it. NEXO3062 covers a member no applicable extension declares as well as one a named extension does not. NEXO4564 refuses an extension's unnamed indexer. NEXO1071, which the first reading of the names used, is retired.
- **Why:** each condition has one code. A colon no name follows is one condition however it is spaced or followed, so NEXO1014 stays rather than being retired.
- **Declined:** retiring NEXO1014 for a new code, which would split one condition.

<a id="d16"></a>

## D16 — A bound extension reference keeps its argument kinds

*October 30, 2026 · In force*

- **Kind:** Language contract, approved.
- **Decision:** `let keep = words:keep` then `keep(it.length > 1)` reads its argument as `words:keep(it.length > 1)` does. The receiver is still captured once, as the reference is created.
- **Why:** the owner decided it, as a held reference to a module's function already does. It clarifies the agreed contract, so it keeps `1.0.0-alpha.40`, by [D9](#d9).
- **Revised:** a local that may hold one of several functions first gave each of them values alone. That was this implementation's limitation, not a rule: the specification already made a held reference's call its qualified form's, wherever it was chosen. [D22](#d22) settles it.

<a id="d17"></a>

## D17 — A set is captured wherever a list is declared

*October 30, 2026 · In force*

- **Kind:** Runtime contract, approved.
- **Decision:** a host's set is accepted wherever a value is declared `List<T>`: a declared binding, a member's answer and a host call's supplied value. Its items are captured in traversal order and checked against `T`, at every depth. The list keeps no uniqueness.
- **Why:** the owner decided it. A member's answer and an undeclared binding already took a set, so capture now treats a host's collections one way wherever a type is declared. It clarifies the contract, so it keeps `1.0.0-alpha.40`, by [D9](#d9).
- **Declined:** a set type in the language, which no script needs to tell from a list.

<a id="d18"></a>

## D18 — A function is never a collection's item, value or key

*October 30, 2026 · In force*

- **Kind:** Language contract, approved.
- **Decision:** a function, an arrow function, a script's function or a reference, is never a list's item, a dictionary's value or an indexer's key. Each is reported where it is found: an arrow function in text as a syntax error (NEXO1057), one in a definition as a structure error (NEXO2027), and one resolution finds as a validation error (NEXO3082). A call answering a valid item stays allowed.
- **Why:** the owner decided it. The catalog already gave text NEXO1057 for an arrow function outside a local or an argument, so `[x => 1]` follows it; an indexer's key is data as an item is, so it shares NEXO3082 rather than taking a code of its own.
- **Declined:** a new code for a function as a key, which would split one condition.

<a id="d19"></a>

## D19 — The revised reading is `1.0.0-alpha.41`, definition format 38

*October 30, 2026 · In force*

- **Kind:** Process.
- **Decision:** reading an access's names by their declarations advances the language to `1.0.0-alpha.41` and the definition format to 38. A definition records each name as written, its first holding `extension: true` and each later one `continues: true`, and resolution assigns their roles.
- **The definition format, 38:** its serialized form changed again. A definition can no longer hold an access's extension and module as an object, since the text alone can't say which names they are, so each name is a node of its own, marked.
- **Why:** a build already reports `1.0.0-alpha.40` with the greedy reading, and a version names one contract, as [D1](#d1) decided. The text alone can't say which names are the reference's, so the definition keeps every name, and a group, which ends the names, stays distinct from a dot that continues them.
- **Declined:** revising `1.0.0-alpha.40` in place; and a definition holding the names as one list, which would leave the ordinary accesses after the member without a place of their own for their resolutions and their errors.

<a id="implementation-decisions-reviewed"></a>

## The implementation decisions, reviewed

*October 30, 2026, reviewed together · In force*

Forty decisions were taken while implementing the declarations, member selection, script text and collections, and reviewed together on October 30, 2026. Each went one of four ways:

- **Specified:** the specification already states it.
- **Now specified:** behaviour the implementation had, stated in the specification by the review.
- **Internal:** how the work landed, private code or test fixtures, with nothing a script or a host sees.
- **Open:** a question no one has decided, moved to the status overview's [open decisions](https://github.com/FormaUI/Nexo/blob/de05bbdf7938bf52b464959488975f8f2e51dfed/docs/features-status.md#open-decisions).

| ID | What it settled | Outcome |
| --- | --- | --- |
| I1 | Where a module error stands | Specified: [locations](spec/runtime/errors.md#validation-diagnostics) |
| I2 | How nested declarations landed | Internal |
| I3 | Where a nested member's collision stands | Specified: [locations](spec/runtime/errors.md#validation-diagnostics) |
| I4 | A type's `members` that are not a list | Now specified: [NEXO4503](spec/runtime/errors.md#module-errors) |
| I5 | A data property, read and never invoked | Specified: [what an implementation receives](spec/runtime/members.md#members-what-an-implementation-receives) |
| I6 | A structured type with no data property | Specified: [retired codes](spec/runtime/errors.md#runtime-retired-codes) |
| I7 | An unnamed indexer's use, `List[]` | Specified: [resolution](spec/runtime/resolution.md#runtime-bindings-and-resolution) |
| I8 | The indexer helper | Specified: [declaration helpers](spec/runtime/members.md#members-declaration-helpers) |
| I9 | Where an unnamed indexer stands | Now specified: [locations](spec/runtime/errors.md#validation-diagnostics) |
| I10 | A mapping's key | Now specified: [NEXO4008 and locations](spec/runtime/errors.md#validation-diagnostics) |
| I11 | An internal type as an extension's target | Specified: [internal declarations](spec/runtime/modules.md#modules-internal-declarations) |
| I12 | Where the scalar type names live | Internal |
| I13 | How named extension types landed | Internal |
| I14 | Implicit type parameters of the flat form | Internal: the flat form is gone |
| I15 | How Nexo declares its own value types | Internal |
| I16 | When a tolerance is checked | Now specified: [numeric tolerance](spec/runtime/members.md#what-a-member-declares-numeric-tolerance) |
| I17 | How the tests moved | Internal |
| I18 | `target` refused, and a parameter as receiver | Specified: [collisions](spec/language/modules.md#namespaces-a-modules-own-collisions) |
| I19 | The order of inference | Specified: [binding a call's parameters](spec/language/types.md#types-type-parameters-binding) |
| I20 | Owner first, then specificity | Specified: [owners and extensions](spec/language/extensions.md#extensions-owners) |
| I21 | A cast operator's rejection | Now specified: [NEXO5004](spec/runtime/errors.md#runtime-evaluation-errors) |
| I22 | Deferred calls, and a value's actual type | Specified: [deferred member selection](spec/language/types.md#types-any-deferred-selection) |
| I23 | The shapes of a resolution's reports | Specified: [resolution](spec/runtime/resolution.md#runtime-bindings-and-resolution) |
| I24 | A receiver of unknown type, evaluated | Specified: [what it answers](spec/language/types.md#receivers-of-unknown-type-what-it-answers) |
| I25 | A callback answering `Any` | Specified: [functions passed to members](spec/language/functions.md#functions-passed-to-members) |
| I26 | Line endings | Specified: [line breaks](spec/language/lexical-structure.md#line-structure-line-breaks) |
| I27 | `import` as a keyword | Specified: [names and reserved words](spec/language/lexical-structure.md#names-and-reserved-words) |
| I28 | The order and conflicts of imports | Specified: [the definition](spec/runtime/definition.md#definition) |
| I29 | What an import makes available | Specified: [imports](spec/language/modules.md#scripts-imports) |
| I30 | Extension access | Now specified: [NEXO3026 and used declarations](spec/runtime/resolution.md#runtime-bindings-and-resolution); two questions [open](https://github.com/FormaUI/Nexo/blob/de05bbdf7938bf52b464959488975f8f2e51dfed/docs/features-status.md#open-decisions) then, since settled |
| I31 | Line structure's refusals | Now specified: [where a line breaks](spec/language/lexical-structure.md#line-structure-where-a-line-breaks) |
| I32 | Compact text's layout | Now specified: [canonical text](spec/runtime/definition.md#definition-canonical-text) |
| I33 | The order a message lists types in | Now specified: [type name lookup](spec/language/types.md#types-type-name-lookup) |
| I34 | Lineage | Specified: [provenance](spec/runtime/evaluation.md#runtime-results-provenance) |
| I35 | The collection foundation | Now specified: [parameter defaults](spec/runtime/members.md#members-parameter-declaration-keys); one question [open](https://github.com/FormaUI/Nexo/blob/de05bbdf7938bf52b464959488975f8f2e51dfed/docs/features-status.md#open-decisions) then, settled by [D38](#d38) |
| I36 | Collection expressions | Now specified: [one-line constructs](spec/language/lexical-structure.md#line-structure-where-a-line-breaks); one question [open](https://github.com/FormaUI/Nexo/blob/de05bbdf7938bf52b464959488975f8f2e51dfed/docs/features-status.md#open-decisions) then, since settled |
| I37 | The members of collections | Specified: [list members](spec/language/collections.md#collections-list-members) |
| I38 | Indexer signatures | Now specified: [unnamed indexers](spec/language/members.md#property-access-calls-and-indexers-unnamed-indexers) |
| I39 | Ordering | Specified: [ordering](spec/language/collections.md#collections-list-ordering) |
| I40 | The examples' fixtures | Internal |

<a id="d20"></a>

## D20 — Whitespace never changes an access

*October 30, 2026 · In force*

- **Kind:** Language contract, approved.
- **Decision:** spaces and tabs between an access expression's tokens change nothing, in a property access, a computed one and an extension access, qualified or not, and decide no name's role. Whitespace never splits a token, so `? .` is no `?.`. Line breaks follow the line structure: an extension access's colon and dots are member steps, with no continuation rule of their own.
- **Consequences:** `f(a:b)`, `f(a: b)` and `f(a : b)` each pass what `a:b` answers, never a named argument. An object field's `count: 1` stays NEXO1003, since the parser knows it reads a field's name there.
- **Why:** the owner's rule. The parser already read whitespace so; the specification now says it.

<a id="d21"></a>

## D21 — A computed name reads a type's own members

*October 30, 2026 · In force*

- **Kind:** Language contract, approved.
- **Decision:** `x.[name]` reads the members `.` reads, never an extension member. A computed extension access, if one is introduced, needs a design of its own.
- **Why:** otherwise a computed name would be a second route to extension members, undoing their separation.

<a id="d22"></a>

## D22 — A chosen function's call reads the contract the functions share

*October 30, 2026 · In force*

- **Kind:** Language contract, approved, closing an implementation limitation.
- **Decision:** a call of a local that may hold several functions reads its arguments by the contract they share, and invokes the one the local holds. They share one where every one is a reference to a module's function, bound alike, agreeing on the argument form and each parameter's kind, type, requirement, null policy and default once their receivers bind what their types write. Where they read the arguments differently, the call is refused naming where they part (NEXO3079).
- **Why:** the owner's review: a restriction should follow from the callables' contracts, not from there being several. The specification already made a held reference's call its qualified form's, wherever it was chosen; giving each function values alone was this implementation's limitation.
- **What still can't share one:** a script's function beside one taking a callback, since a script's function takes values alone; references bound and unbound, which place the receiver differently; and declarations with type parameters of their own, which their own arguments bind, unless they are one declaration.

<a id="d23"></a>

## D23 — The package version waits for publication

*October 30, 2026 · Superseded on October 31, 2026, by [D27](#d27)*

- **Kind:** Process.
- **Decision:** the package keeps `1.0.0-alpha.37` while nothing is published. The next published package takes the version due then. Its README names it and the language version it implements, and `nexo.info.versions` names the language and definition versions.
- **Why:** a package version names what was published, and an unpublished working tree need not track every language revision.

<a id="d24"></a>

## D24 — The README's example runs as it is written

*October 30, 2026 · In force*

- **Kind:** Process, approved.
- **Decision:** the README's example declares a vocabulary of its own, a billing module, rather than the examples' vocabulary the specification shares. A test runs the README's JavaScript against its script, and checks the result, the type and the refusals the README states.
- **Reference date:** the example's date is one the application gives the evaluation, which the README's text names, never the clock. The test runs under a clock set years later, so the result it shows stays right.
- **Why:** a reader meets a use case they recognize, and the integration they would write. Running the README's own code keeps all of it true.
- **Declined:** adding billing types to the examples' vocabulary, which would grow a domain the specification's examples do not use; and checking the script alone, which would leave the JavaScript untested.

<a id="d25"></a>

## D25 — A performance change keeps every behaviour

*October 30, 2026, narrowed October 31 after its review · Superseded in part by [D74](#d74): the rule that every round agree*

- **Kind:** Process.
- **Decision:** a change made for speed or memory keeps every behaviour the contract states, errors and their paths, hook requests, metadata and the checks among them. Each change is measured alone against the commit before it, and kept only where the benchmark shows it helps. A test pins any behaviour a change reimplements, run against the code before and after it.
- **Measured in pairs:** a gain is established by paired runs against the commit before it, every round agreeing and the median beyond what a run against an unchanged copy shows. A single run's change can't be told from noise of the same size. Paired runs confirmed the pass, and showed the account summary's evaluation 16% faster, which single runs had put within noise.
- **Why:** the user asked for safe improvements. A faster Nexo that answers differently is a different Nexo.
- **Declined:**
  - Skipping the checks of Nexo's own members' answers. One run measured it at about a tenth of an evaluation, no more than runs vary, so the gain is not established. It relied on no implementation changing a value it is given, which the contract didn't state. It was adopted after D26, below.
  - Collecting a text's locations at its first error, about a tenth of a parse. A kept script would hold its lowered definition beside its validated one. The third pass collects them from the text read again, which holds nothing more.
  - A structure-type table for each registry, and one empty list shared by every type without type arguments. Neither measured beyond noise.
  - Freezing a filter's positions in place. `pick` gives the script's own list as its positions.
  - Keeping an answer's list as its own copy where its structures each stand as they are and it carries no lineage, and a flat structure already recorded as its type standing without its keys checked again. A profile put copying at about a sixth of the portfolio report. Paired runs measured no gain in time, −0.3% with rounds from −10% to +10%, and 9% more allocation.
  - Calling a function of one argument without collecting its arguments in a list. Paired runs measured the portfolio report from 5% faster to 18% slower.
  - Comparing a structure's record by type equality, so a copy never records an equal type again. Paired runs measured no change in time or allocation.
  - Holding an object's field selections in a private field of the object, as a structure's type is held. Paired runs measured every case 5% slower, the field changing each object's shape after it is built.
  - Indexing a resolved definition by the pointer strings resolution stored its resolutions by, rather than strings built again, which a profile put at a sixth of resolving. Paired runs measured resolving 4% faster, one round of nine disagreeing, so the gain is not established. The walk itself was the cost: the third pass drops the index, resolution recording each node's pointer as it reaches the node, and resolving measured 17% faster.
  - Copying a result's list at its length, and listing its items' identities only once an item has some, rather than for every list. Allocation measured 1% less, within what a run against an unchanged copy shows, and time could not be measured while other builds loaded the machine.
  - Fusing a chain of Nexo's own list members into one loop. It interleaves what the members evaluate, which changes the order of host calls, the first failure and what hooks hear.
- **Adopted after [D26](#d26):**
  - A list member of Nexo's own that answers its receiver's items relies on the check those items had, where resolution selected it, the answer keeps the receiver's item type, and that type may hold no reference, as the [design](docs/accepted/nexo-design.md#relying-on-a-check-of-data) sets out. Paired runs measured the account summary's evaluation 6% faster in every round. The portfolio report measured between 2% and 7% faster across four runs, with slower rounds in three, so that gain is not established. These paired runs replace the single run's tenth.
  - Every answer of Nexo's own whose type may hold neither a reference nor a value of `Any` is neither captured nor checked, where resolution selected the member, rather than the answers of its receiver's items alone. Paired runs measured the portfolio report's evaluation 15% faster, every round agreeing, and the account summary's unchanged.
  - A function given to one of Nexo's own members relies on the check its argument had, an item of the member's receiver, under the same conditions. Paired runs measured the portfolio report's evaluation 17% faster and the account summary's 8%, every round agreeing.
- **The second pass:** the changes kept after these, each measured alone, are listed in the [design](docs/accepted/nexo-design.md#the-second-performance-pass). Together they made the portfolio report's evaluation 57% faster, binding its customers 59%, and the account summary's evaluation 47%.
- **The third pass:** it prepares a script faster, as the [design](docs/accepted/nexo-design.md#the-third-performance-pass) lists. Together its changes made resolving the account summary 32.5% faster, resolving and evaluating it once 25%, and resolving and evaluating once a script of 150 fields 67%, allocating 81% less.
- **Declined in the third pass:** relying on the shape of the structures Nexo's own members answer, so their answers are not copied to their declared shape again. A cast from `Any` keeps a value as it is once it belongs to the type, extra fields among them, which a later member's copy strips today; without that copy, a result would hold them.
- **Correction:** the commit that keeps a structure's unchanged record says it saves a quarter of the portfolio report's allocation. Measured alone, it saves 9%.

<a id="d26"></a>

## D26 — Data is read-only once it passes between Nexo and its host

*October 31, 2026 · In force*

- **Kind:** Runtime contract, approved, as the review of the first performance pass proposed it.
- **Decision:** data that passes between Nexo and its host, in either direction, is read-only from then on, nested data included. A host changes neither the data it is given nor the data it gave, through any alias it keeps. The rule is stated in [data shared with a host](spec/runtime/evaluation.md#runtime-shared-data). The language advances to `1.0.0-alpha.42`, and the definition format stays 38.
- **References:** a reference is no data. The host object it identifies changes as its type's contract allows, and the rule lets Nexo rely on an earlier check of data alone, never on one of a reference's membership.
- **The boundary:** Nexo copies a binding and a value a host call projects, so the host's own data stays its own. It doesn't copy an answer, so the rule covers what a host gave as well as what it was given.
- **Why:** the language holds every value immutable, while the runtime left a host free to change data it shares. The rule closes that gap, whatever it saves. A check of data then holds for as long as the data does.
- **Declined:**
  - "An implementation may never change a value Nexo gives it", the first wording. It forbids changing the host object a reference identifies too.
  - Forbidding changes to what an implementation is given alone. An answer the host keeps would stay open to change.
  - Copying or freezing each answer. It costs what the checks cost, and freezing changes objects the host keeps.
  - Detecting a change made against the rule. It needs the work the rule saves.

<a id="d27"></a>

## D27 — Nexo enters the beta at `1.0.0-beta.1`

*October 31, 2026 · Superseded in part by [D84](#d84): the numbering of later versions*

- **Kind:** Process, approved.
- **Decision:** the owner moved Nexo to the beta. The language and the packages both take `1.0.0-beta.1`. Later betas number on from it, `1.0.0-beta.N`, each version advancing for its own reason as before. The definition format stays 38.
- **The contract:** both contracts are those of `1.0.0-alpha.42`, unchanged. The version advances because its promise does: no breaking redesign is planned, and a later version that breaks this one says how to migrate.
- **The packages:** the sources declare `1.0.0-beta.1` before it is published, since it is the version due at publication. This supersedes [D23](#d23), which kept `1.0.0-alpha.37` until then. The [changelog](CHANGELOG.md) records each release, and the gate holds its newest entry to the versions the sources declare.
- **Why:** a host reads `nexo.info.versions.language` to learn what it can rely on. A beta package implementing an alpha language would promise a stability that its contract's version denies.
- **Declined:**
  - A bare `1.0.0-beta` for the language, as the release plan named it. The language's second beta would then be `1.0.0-beta.1`, the name the first package already carries, for another contract.
  - Moving the packages to the beta and keeping the language at `1.0.0-alpha.42`. The promise is the contract's, and the language version names the contract.
  - An empty changelog until the first change after the beta, as the plan named it. The first release is itself an entry, and the gate can check only an entry that exists.
- **Supersedes:** [D23](#d23)

<a id="d28"></a>

## D28 — The npm package is `@formaui-net/nexo`

*October 31, 2026 · In force*

- **Kind:** Process, approved.
- **Decision:** the npm package is `@formaui-net/nexo`, under the npm organization `formaui-net`, and publishes as public.
- **Why:** an npm organization named `formaui` already exists, so the scope `@formaui` isn't available. On NuGet, the prefix reserved for the packages is `formaui-net`, as `formaui-net.Nexo` shows, so both registries now name the packages alike. A scoped package publishes as private unless it says otherwise, which a free organization refuses.
- **Declined:** asking npm to transfer the unused `formaui` organization, whose outcome and timing aren't ours to decide.

<a id="d29"></a>

## D29 — A host builds module errors, and an operator has a declaration type of its own

*November 1, 2026 · In force*

- **Kind:** Runtime contract, decided while migrating DOMQL.
- **Decision:** `NexoError.module(code, message, location)` is one of the factories a host builds its errors with, beside `structure`, `validation` and `evaluation`, and the language advances to `1.0.0-beta.2` for it. In `nexo.d.ts`, an operator is a `NexoOperatorDeclaration`, its `impl` taking `{ value, reject }`, apart from a `NexoMemberDeclaration`, whose kind is `property`, `function` or `indexer` and whose `impl` takes the member's input.
- **Why:**
  - A host that reads keys of its own on a declaration refuses a declaration that breaks its rules, as DOMQL's dispatch table refuses a host call without its request kind. That is a declaration breaking a contract, a module error; built as a structure error, one mistake in a module would fail as two kinds, by who checks it.
  - A union of two function types gives an `impl` written inline no parameter type, so a TypeScript host's `({ receiver }) => …` failed to compile under `strict`. A declaration type for each kind types each `impl` by the declaration it carries out.
- **Declined:**
  - Building DOMQL's refusals as structure errors, which keeps the contract and splits one kind of mistake in two.
  - Declaring `syntax` and `locate` for hosts as well: a host reads no text of its own, so they stay the gap the status records.

<a id="d30"></a>

## D30 — A host call answers its candidates

*November 1, 2026 · In force*

- **Kind:** Runtime contract, decided while reviewing DOMQL's migration.
- **Decision:** `resolution.hostCall` answers its `pointer` and its `candidates`: its declaration alone, or, while its receiver's type is unknown, every declaration that takes the call as it is written. The language advances to `1.0.0-beta.3` for it.
- **Why:**
  - DOMQL tells a subscription from an execution by keys of its own, so it must know what a call on a null receiver requests before a binding gives the receiver a type. Nexo already found the declarations that take the call, and checked that they agree on who invokes it, but answered the call's name alone.
  - A host that repeats the lookup misses what the language decides: an import of one type, an extension the call names, internal declarations and arguments a declaration does not take. DOMQL's copy counted host calls its queries could not reach, and refused requests Nexo resolved.
  - A host locates a refusal of the call where the call stands, as Nexo locates its own.
- **Declined:**
  - Adding them to `getCandidateDeclarations()`, whose declarations are those evaluation may select: a call on a null receiver is skipped, so evaluation selects none of them.
  - Leaving each host to filter the declarations by imports and access form, which repeats the language's rules and drifts from them.

<a id="d31"></a>

## D31 — A host call through a value of Any is refused as it resolves

*November 1, 2026 · In force*

- **Kind:** Language contract, decided after DOMQL's migration.
- **Decision:** An access on a value of `Any` whose every candidate is a host call is refused as it resolves (NEXO3092). One with other candidates still resolves, and is refused as it is evaluated where its selection is a host call (NEXO5013). The language advances to `1.0.0-beta.4`.
- **Why:**
  - Resolution alone selects a host call, so such an access can never select a member. It resolved as a value of `Any` and failed only when evaluated.
  - A host reads what a script requests from its resolution. DOMQL refused `panel:bag:later()` as a value to evaluate, and evaluating it then failed: both messages pointed away from the fix.
  - A failure known when resolving is reported then, as every other one is.
- **Declined:**
  - Resolving it as a host call with its candidates, as a call on a null receiver is: a value of `Any` holds a value, and a host could not prepare the call without the declaration evaluation alone would select.
  - Leaving host calls out of a deferred access's candidates: a receiver whose actual type declares one would then read as lacking the member (NEXO5012), hiding why.

<a id="d32"></a>

## D32 — A module's own types are named first, whatever their names

*November 1, 2026 · In force*

- **Kind:** Language contract, decided after DOMQL's migration.
- **Decision:** In a module's declarations, every unqualified type name follows the lookup's tiers, the module's own types first, the names of Nexo's generic types, `Any` and `Never` included. A generic type's name written alone that reaches Nexo's own is refused at registration (NEXO4070). NEXO4512 names the notation that does not parse. The language advances to `1.0.0-beta.5`.
- **Why:**
  - The specification lets a module declare a type spelled as one of Nexo's own, and names the module's first. The type reader refused `Pair` alone before the lookup ran, and read `Any` and `Never` as Nexo's whatever the module declared.
  - DOMQL met it naming a type `Pair`: "It declares the type of its result" said neither which notation failed nor why.
  - Registration resolves every type reference, so it is where a name is found to reach a generic type without its arguments.
- **Declined:**
  - Refusing a module's type spelled as one of Nexo's own: a name is not invalid because something elsewhere has the same name, and a qualified name reaches any module's type.
  - Reading a generic type's name alone as Nexo's type with no arguments: its members are declared over its type parameters, which nothing would bind.

<a id="d33"></a>

## D33 — A namespace standing alone gives the script parameter's form

*November 1, 2026 · In force*

- **Kind:** Runtime contract, decided after DOMQL's migration.
- **Decision:** NEXO2520, refusing a namespace that stands where a value does, names the module's namespace and gives `~Home` for the script parameter of its name, and a local of its name for `@Home` to read. The language advances to `1.0.0-beta.6`.
- **Why:** `@Home` reads the import binding where no local of its name is in scope, so a script reaching for a script parameter named `Domql` with `@Domql` got a rule about namespaces and no way out, where `Domql` alone gets both forms (NEXO1506).
- **Declined:** Reading `@Home` as the script parameter where no local is in scope: `@` reads locals and import bindings, and `~` script parameters, so each form keeps one meaning.

<a id="d34"></a>

## D34 — Origins outlive a resolution made again

*November 1, 2026 · In force*

- **Kind:** Runtime contract, decided after DOMQL's migration.
- **Decision:** An origin token is kept by the definition, the pointer of its expression, the declaration its resolution selects there and the candidate selected, so every resolution of one definition gives a value the same origin where it selects the same declaration. The language advances to `1.0.0-beta.7`.
- **Why:**
  - A registration that may change how values are recognized makes a resolution stale, and the host resolves the definition again. With origins of its own, the new resolution's first result compared exactly against the last one, so a watch reported a change within its tolerance once after every such registration.
  - The declaration and the expression decide what a value means, and both survive the new resolution; the resolution object was only where the token was kept.
- **Declined:**
  - Comparing within a tolerance whatever the origins: a value of another branch or operand would then hide a change, which origins exist to prevent.
  - Leaving each host to compare its first result after a renewal leniently, which repeats a rule the language owns.

<a id="d35"></a>

## D35 — A member selected as it is evaluated declares its value's tolerance

*November 1, 2026 · In force*

- **Kind:** Runtime contract, decided after DOMQL's migration.
- **Decision:** An evaluation records the declaration each deferred access selects, as it records a bracket's selected name, and the value's record takes that declaration's tolerance and an origin of its own for it. The language advances to `1.0.0-beta.8`.
- **Why:** A value's tolerance is the one its producing member declares. A deferred access knew its member only as it was evaluated, so its value's record had no tolerance, and DOMQL reported a change within it as a change.
- **Declined:** Taking a tolerance the candidates share: candidates may declare different ones, and the value is produced by one of them alone.

<a id="d36"></a>

## D36 — Nexo's own types are named `Nexo.Number` where a registry's names are read

*November 1, 2026, approved by the maintainer on December 25, 2026 · In force*

- **Kind:** Language contract, closing an open decision.
- **Decision:** A module's declarations and a declared binding type name Nexo's own types qualified by Nexo's module, `Nexo.Number`, `Nexo.Any` and `Nexo.Never`, as they name any registered module's type. A qualified name takes no type arguments, so a generic type stays written unqualified with them. A script names Nexo's own types unqualified, and `Nexo` in a script is a local name an import gives, as before. The language advances to `1.0.0-beta.9`.
- **Why:**
  - Type name lookup puts a module's own types before Nexo's in its declarations, and a declared binding puts Nexo's and every module's in one tier. A module declaring `Number` could not name Nexo's in its own declarations, and a binding declared `Number` beside it was refused as ambiguous with no spelling that selected Nexo's.
  - Both read names against the registry, where a qualified name names a registered module by its own name. Nexo's own module is registered as `Nexo` in every registry, and no other module can take that name, so `Nexo.Number` adds no rule and no namespace: it is the qualified name every type already has.
  - A script needs none. Only the types it imports by name come before Nexo's own, under local names the script chooses, so it can always name Nexo's unqualified.
- **Declined:**
  - A permanent namespace for Nexo in scripts, which an alias may spell, `import Nexo = Home`, and which the language declined before.
  - Reading `Nexo.Number` in a script where no import gives `Nexo`: a script's qualifiers are the local names its imports give, and the name would mean two things by whether an import gives it.
  - `Nexo.List<T>`: a qualified name never takes type arguments, and a generic type written with them is always Nexo's.

<a id="d37"></a>

## D37 — A parameter of a type parameter takes a default every type admits

*November 1, 2026, approved by the maintainer on December 25, 2026 · In force*

- **Kind:** Language contract, closing an open decision.
- **Decision:** A parameter whose type writes a type parameter takes a default every type it may bind to admits: null where its type is nullable, `T?`, and a list of none of its values, `[]` for `List<T>` or `[null]` for `List<T?>`. Any other default is refused when the module is registered (NEXO4548). The language advances to `1.0.0-beta.10`.
- **Why:**
  - A default is part of a member's contract, and every call reads it. A type parameter binds to any type at the call, so a default holds for every call only where every type admits it. `0` for a `T` reached an implementation whose `T` a call bound to `String`.
  - Registration checks every declaration, a default among them, before anything resolves against it, so a member is valid or not whatever calls it, as registration already decides that a type parameter has a source.
  - A dictionary's, a pair's and a position's parameter already take no default but null, for the same reason: no other default holds for every value of the type.
- **Declined:**
  - Refusing the call that leaves the argument out where the default doesn't fit its binding. A member would be valid for some calls and not for others, a deferred call would find out only as it is evaluated, and a default no call can take would still register.
  - A parameter of a type parameter taking no default at all. Null for `T?` and `[]` for `List<T>` fit every binding, and a module needs them.

<a id="d38"></a>

## D38 — A parameter is required and propagates null unless it says otherwise

*November 1, 2026, approved by the maintainer on December 25, 2026 · In force*

- **Kind:** Runtime contract, closing a gap between the specification and the code.
- **Decision:** A parameter may leave out `required` and `nulls`. Left out, `required` is `true` unless the parameter declares a `default`, and `nulls` is `propagate`, but for a function parameter, which takes none. The module's copy writes both. The language advances to `1.0.0-beta.11`.
- **Why:**
  - The language said a parameter is required unless its declaration marks it optional, and propagates null by default, while `createModule` refused a parameter that left either out. The two contracts described one parameter differently.
  - A module's declarations already leave out what has a default, `internal`, `invokedBy`, `abstract` and `fixed` among them, and the copy writes what its contract leaves implicit. `required` and `nulls` were the exceptions.
  - The declaration helpers already gave these defaults, `required` false where a default is given. One rule now serves both, so a declaration written by hand reads as one the helpers wrote.
- **Declined:**
  - Changing the language's words to require both keys: the language describes what a parameter means, and its default is what most parameters are.
  - `required` always `true` where it is left out: a parameter declaring a default would then be refused as a required one with a default (NEXO4538), against the helpers' rule.

<a id="d39"></a>

## D39 — A declaration helper writes every option it is given

*November 1, 2026, approved by the maintainer on December 25, 2026 · In force*

- **Kind:** Runtime contract, closing gaps between the specification and the code.
- **Decision:** Each declaration helper that takes options writes every key they give over the defaults it creates, and leaves none out, so `createModule` validates what a host wrote. `createPredicateParameterDeclaration` takes options, as `createExpressionParameterDeclaration` does. A value parameter declaring `context` is refused (NEXO4030), and a type's copy leaves out a key holding `undefined`, as every other declaration's does. The language advances to `1.0.0-beta.12`.
- **Why:**
  - A helper that drops an option hides a host's mistake: `internal` was dropped, so a member written internal was public, and `selects` without `fixed` was dropped, so a parameter meant to select a type silently selected none. Written, each is either kept, as `internal` now is, or refused where it is written, with a module error naming the key.
  - One rule now serves every helper. `createValueParameterDeclaration` already wrote its options over its defaults, while the member helpers read five keys and dropped the rest, and wrote `invokedBy` for a property, which `createModule` then refused.
  - `nexo.d.ts` declared options for `createPredicateParameterDeclaration`, which took none, and a predicate that accepts a null item, as `where(it == null)` would keep null items, is a parameter a module needs.
  - A value parameter is evaluated once, where the call is written, so it has no implicit parameter; a `context` on one meant nothing and was never read.
- **Declined:**
  - Dropping every option a declaration doesn't take, the rule the member helpers half followed: a mistake would still pass silently, and the helper would repeat what `createModule` already checks.
  - Refusing in the helper: `createModule` is where a declaration is validated, located at its module and its key, and a helper constructs a record and checks nothing.

<a id="d40"></a>

## D40 — Membership and distinctness compare values of a key type alone

*November 1, 2026, approved by the maintainer on December 25, 2026 · In force*

- **Kind:** Language contract, closing gaps between the specification and the code.
- **Decision:** `contains`, `indexOf` and `distinct` compare the items of a list whose item type is a key type alone, and `distinctBy` keys of one; anything else is refused where it is resolved (NEXO3083), whose condition now covers every value key equality compares, and, for a call selected as it is evaluated, where its receiver's actual type is found (NEXO5042). The language advances to `1.0.0-beta.13`.
- **Why:**
  - The specification says these members compare by key equality, which defines no equality of an object, a list, a structured value or a value of `Any`. The evaluator compared them by identity instead, so two equal lists were distinct, an answer no rule of the language gives.
  - The equality of those values is [deferred](docs/roadmap.md#deferred): it needs its hashing, its type identity and its capture designed together. A current restriction is refused explicitly, never answered by an accident of the host language.
  - A dictionary's keys already followed the rule: `toDictionary` and `groupBy` refuse a key of another type. `distinctBy`, which keys its items the same way, was the exception.
- **Declined:**
  - Defining structural equality for these members now, which would decide alone what the deferred design decides for every key.
  - Checking values of `Any` as they are evaluated and taking scalars among them, as an equality does: a dictionary's key of `Any` is refused where it is resolved, and one rule serves every value key equality compares. An equality still compares them, `any(it == value)`.
  - A code of its own for `distinctBy`: a key of no key type is one condition, whichever member compares it.

<a id="d41"></a>

## D41 — A dictionary records no lineage of its entries

*November 1, 2026, approved by the maintainer on December 25, 2026 · In force*

- **Kind:** Runtime contract, stated where the specification was silent, closing a gap between it and the collections proposal.
- **Decision:** A dictionary's record is its origin and its tolerance alone, whichever member answered it, its `where` and `select` among them. [Provenance](spec/runtime/evaluation.md#runtime-results-provenance) now says so. The language version stays `1.0.0-beta.13`: every implementation of it already answers so, and no host can tell the statement from its absence.
- **Why:**
  - The collections proposal's decision 9 kept a retained item's metadata through filtering. The specification states that rule for a list's members, and a dictionary has nothing for it to keep: no projection builds one, `toDictionary` and `groupBy` record no lineage, and a collection expression and a binding record none, so no dictionary's entries carry records, sources or provenance.
  - A list's `select` describes its items by its own record, so a dictionary's `select` describing its values by its own record is the rule the list follows.
  - A result exports a dictionary as its entries' data, and a host matches by what a list's lineage gives, which a script reaching a dictionary's entries can project, `prices.entries { name = it.key }`.
- **Declined:** Records of a dictionary's entries, kept through `toDictionary`, `groupBy` and `where`: it would design a lineage for keys and values the language deferred with dictionary sources, for no host that needs one.

<a id="d42"></a>

## D42 — Each condition has its code, and a code that is never raised retires

*November 1, 2026, approved by the maintainer on December 25, 2026 · In force*

- **Kind:** Language and runtime contracts, closing gaps between the specification and the code.
- **Decision:** NEXO5012 keeps a deferred access whose receiver's actual type has no member of its name, and each condition it shared takes a code of its own, NEXO5043 to NEXO5050, each the evaluation's counterpart of a condition resolution codes apart. NEXO3045, NEXO3065, NEXO4021 and NEXO4067, catalogued and never raised, retire, each row of the code that identifies their condition saying so. A test holds every catalogued code to one the sources raise. The language advances to `1.0.0-beta.14`.
- **Why:**
  - A code identifies its condition, and distinct conditions never share one. NEXO5012 also identified an ambiguous selection, a value an extension's target doesn't take and five ways a call's values don't fit its member, which resolution reports where it knows the receiver's type as NEXO3024, NEXO3027, NEXO3058, NEXO3080, NEXO3057, NEXO3018 and NEXO3079, and a value of no actual type, which only an evaluation meets.
  - A retired code is the catalog's record of a condition that no longer has one. The four were never raised because their conditions are others': two object-root references of different fields are branches of different types, an argument checked against its receiver's binding is an argument of the wrong type, a function parameter is refused by the codes of the declarations that take none, and an operator outside an extension always stands in its own module's type.
  - Raising NEXO3045 and NEXO3065 instead would give one condition two codes by where its types came from.
- **Declined:** One code for every way a deferred call's values don't fit its member: resolution tells those conditions apart, and an evaluation finding the same facts later tells them apart too.

<a id="d43"></a>

## D43 — The error class declares the factories a host builds with alone

*November 1, 2026, approved by the maintainer on December 25, 2026 · In force*

- **Kind:** Implementation limitation, closed.
- **Decision:** `NexoError` exposes the four factories [the runtime contract](spec/runtime/errors.md#diagnostics-and-errors) and `nexo.d.ts` declare, `structure`, `validation`, `module` and `evaluation`, and nothing else. A syntax error, which stands in text, is made by Nexo's own code alone, and where an offset stands in a text is `TextPositions`', internal to Nexo. The language version stays `1.0.0-beta.14`: the contract already said so.
- **Why:**
  - The class is the package's one export a host builds errors with, so what it exposes is a contract. `syntax` and `locate` were reachable on it, undeclared, a surface a host could come to rely on that no version promised.
  - A host reads no text of its own, as [D29](#d29) found when it declined declaring them, so it has no offset in a text to raise a syntax error at.
  - Locating an offset is a text's concern, which `TextLocations` already relies on, never an error's.
- **Declined:** Declaring them for hosts, as D29 declined: a host raises its own failures as structure, validation, module or evaluation errors.

<a id="d44"></a>

## D44 — A result path is checked wherever it is given

*November 1, 2026, approved by the maintainer on December 25, 2026 · In force*

- **Kind:** Runtime contract, closing a gap between the specification and the code.
- **Decision:** `resolution.typeAt` and `nexo.paths.valueAt` refuse a path of another shape before they read it, as `nexo.paths.validate` does (NEXO2646), a path that is no list among it. `nexo.paths.valueAt` steps to an object field a value holds and a list's item alone, null for anything else. `nexo.paths.validate` stays, for a host checking a path before a resolution or a result is at hand. The language advances to `1.0.0-beta.15`.
- **Why:**
  - Every public operation of an implementation is strict, throwing its first diagnostic as an error, as [errors](spec/runtime/errors.md#diagnostics-and-errors) set out. `typeAt` read a negative or a fractional number as an index and answered a type for a path no result has, and `valueAt` answered null for the same mistake, which a host can't tell from a path that reached null.
  - A path names a part of a script's result, an object field or a list's item. `valueAt` read whatever its host language reached through a value, a list's `length` and an object's `constructor` among them, which name no part of a result.
  - A string's characters iterate as steps, so `validate('rooms')` passed: a path is a list, and one that is none is of another shape.
- **Declined:** Leaving the check to `validate` alone, as the specification said: a host that forgets it gets an answer for a path that names nothing, and the check costs a pass over a few steps.

<a id="d48"></a>

## D48 — Tooling waits for its design

*November 2, 2026 · Superseded in part by [D102](#d102): where the draft is kept*

- **Kind:** Process.
- **Decision:** The tooling built in languages `1.0.0-beta.16` to `1.0.0-beta.18`, tolerant reading, diagnostics, source-preserving formatting, completion and hover, is withdrawn from `main` until the owner designs it. Its commits are reverted, and the work is kept on the `tooling-draft` branch as a draft for that design. The language advances to `1.0.0-beta.19`, so no version names two contracts.
- **Its decisions:** D45 to D47, which the tooling settled, are withdrawn with it. They stay on the `tooling-draft` branch, and their numbers are not reused.
- **Why:** The status listed tooling as next, in a few bullets, and it was built from them without a design the owner had made. Its contract, a public API and a specification document, is the owner's to shape.
- **Declined:**
  - Keeping it on `main` as a draft, which would leave an undesigned contract in the specification.
  - Discarding it, which would lose work a design may reuse.

<a id="d49"></a>

## D49 — A host call's function arguments are kept by its host until it disposes the call

*November 2, 2026 · In force*

- **Kind:** Language and runtime contracts, for DOMQL's behaviors.
- **Decision:** A function the host invokes may declare function parameters. Preparing it gives its host each function argument as a kept function, which the host calls later, any number of times. Each call evaluates the function as an evaluation of its own, in the context preparation found: the locals before the call with their prepared values, the script's bindings and the function's own parameters, without hooks, checked against its callback contract, and refused while its evaluator evaluates or where its resolution is stale. The kept functions last until the host calls the prepared call's `dispose()`; a call after it fails with NEXO5051 at the argument. Expression and predicate parameters stay refused. The language advances to `1.0.0-beta.20`.
- **Why:**
  - A running behavior, as an input router matching keys, keeps a test of what it hears and calls it at each event, long after preparation ended, so a function argument a host call takes must outlive the call's preparation; data alone made every such test a protocol of the host's own.
  - The evaluation context is the one a projection already has, the frame of the locals preparation evaluated, so a kept function reads the same values the call's projections read, and no local is evaluated again.
  - Only the host knows when what it started ends, so it ends the functions it keeps, as it ends what it started; a call after that is a host's mistake, which fails loudly with a code of its own, apart from a member calling a function after its own invocation.
  - Without hooks a kept function reads members as they are, which is what a test of an event needs; a host that must keep its result current holds the observations itself, so Nexo adds no hooks to a call it doesn't schedule.
  - An expression or a predicate argument is a body of each item of a list its member follows, which a host call never reads, so a function parameter, of a contract the declaration states, is the one form a host can call.
- **Since:** a disposed function also lets go of what it read, as [D78](#d78) records.
- **Declined:**
  - A lifetime Nexo ends by itself, as with the evaluator or a timer, which can't know when a host's behavior ends.
  - Hooks for a kept function's calls, which would make every call an evaluation a host schedules, where a test is called inside an event's dispatch.
  - Answering null after disposal, which would hide a host's mistake behind a value the contract allows.

<a id="d50"></a>

## D50 — `and` and `or` are typed where their value is used

*November 3, 2026 · In force*

- **Kind:** Language contract, approved.
- **Decision:** `and` and `or` mean the same in every expression, and are evaluated as before, left to right, stopping at the operand that decides. Their values must share a type only where the value is used:
  - **Used:** a result, a function's among them, a local's initializer, an object field, an argument other than a predicate's, a branch, a list's item, and an operand of arithmetic, a comparison, an equality, `??` or an interpolation.
  - **Tested for truthiness alone:** a condition, the operand of `not`, an operand of another `and` or `or`, and a predicate argument written as an expression of `it`. Their values need share no type.
  - **Bound:** a conditional binding binds the truthy values, which share one.

  The values that reach a place are those `and` and `or` can answer there, so `c and fee or 0` is a `Number`, a null fee among them. Parentheses add no requirement, and a local is a boundary: it holds one type from its declaration. The language advances to `1.0.0-beta.21`.
- **Why:**
  - `c and x or y` is a familiar way to choose a value, and the false `c and x` gives can only select `y`. Refusing it at the `and` reported a type no value of the whole ever has.
  - A truthiness test reads no value's type, so requiring one there refused scripts whose meaning was clear.
  - Settling the type where a value is used keeps every value of one type, without union types.
- **Declined:**
  - A type for "false or a number", which would let `c and x` itself be a value. Nexo keeps every value of one type.
  - Carrying a logical expression's values through a local, which would accept `let level = c and fee` before `level or 0`. A local's type is settled at its declaration, so reading it never depends on how its initializer is written.
  - Testing the values of an arrow function given as a predicate for truthiness alone. A function's result is a value used, as every function's is.
  - Typing a fixed operand by its value rather than its declared type, which would change the type of scripts accepted before.

<a id="d51"></a>

## D51 — A malformed number is one invalid token

*November 3, 2026 · Superseded in part by [D73](#d73): its reading of `1else`*

- **Kind:** Language contract, approved.
- **Decision:** A number is written as in JSON. Where a zero is followed by a digit, or an exponent has no digits, the whole run is one invalid token, NEXO1000, "A number is written as in JSON". An `e` that starts a longer name is that name, by the longest match, so `1else` stays `1` and `else`, and `1ex` stays a member written without its dot, NEXO1011.
- **Why:**
  - `0123` was read as `0` and `123`, and refused as "nothing follows a body's result". `1e` was read as `1` and a member `e`, and refused with advice to write `1.e`. Neither says what is wrong.
  - Refusing every number a letter follows, as JavaScript does, would refuse `1else`, which the longest match reads today.
- **Declined:** Refusing a number any letter follows, which would break texts accepted today for a diagnostic alone.
- **Replaced in part:** [D73](#d73) refuses a letter right after a number, `1else` among it, decided on how it reads alone.

<a id="d52"></a>

## D52 — A value of `Any` is one value, which may be false

*November 3, 2026 · In force*

- **Kind:** Language contract, approved.
- **Decision:**
  - A value of `Any` may hold false, so its falsey part is `Any`, and `Any?` where it can be null.
  - An object expression following a value of `Any` applies to it once, whatever it holds, as its resolution types it.
  - A function and `root` merge with nothing but their own kind, so neither is chosen beside a value of `Any`, and `root` is given to no member's value parameter.
- **Why:**
  - Typing a falsey value of `Any` as never made `value and 5` a `Number` that evaluated to false, and let a computed name that could be false reach evaluation, which threw a TypeError.
  - Resolution typed an object expression after a value of `Any` as one object, while evaluation projected a list, so a script's type and its value disagreed.
  - `Any` holds values. A function or `root` merged into it reached a host's implementation, or a result, where evaluation overflowed the stack copying Nexo's own objects.
- **Declined:**
  - Typing an object expression after a value of `Any` as `Any`, which would keep projecting lists, but lose the object's type wherever the value is no list, the common case.
  - Typing the falsey part of `Any` as `Boolean`, which would refuse `value and 5` where its value is used, though `Any` is checked when it is evaluated.

<a id="d53"></a>

## D53 — Nexo's own members answer finite numbers, and data holds each key once

*November 3, 2026 · In force*

- **Kind:** Language and runtime contracts, approved.
- **Decision:**
  - A `sum`, or a number a `sequence` reaches, that no finite number holds fails with NEXO5020, as an addition's does. `average` gives the mean of finite numbers whose sum overflows, by summing their shares.
  - `sequence` refuses a count above 4294967295, the most items a list holds, with NEXO5035.
  - A dictionary a host supplies or binds that holds a key twice once its keys are captured is refused, never keeping the first or the last.
  - The text Nexo's own conversions read and write is stated as they implement it.
- **Why:**
  - The specification says every number an expression holds is finite, and Nexo's own members skipped the check a module's member gets, so an infinity reached results.
  - A count too long for any list failed inside the implementation, as a fault, NEXO5007, rather than as the count's refusal.
  - Constructing a dictionary from duplicate keys is refused; capturing one collapsed them silently.
- **Declined:**
  - A lower bound on `sequence`'s count for memory's sake, which would be a policy no count can justify; a host that runs untrusted scripts bounds what it evaluates.
  - Normalizing `-0` from arithmetic, which no rule of Nexo's members covers and an interpolation already writes as `"0"`.

<a id="d54"></a>

## D54 — Only a maintained member is pending, and its result can be null

*November 3, 2026 · In force*

- **Kind:** Runtime contract, approved.
- **Decision:**
  - A member reading maintained values declares a result that can be null, NEXO4071, since it reads as null while pending.
  - `beforeInvoke` answers `{ pending: true }` for such a member alone. Any answer but samples, that, or nothing fails the evaluation at the member, NEXO5009, with the answer as its cause.
  - The functions a member is given close however its invocation ends.
- **Why:**
  - A pending member reads as null, so one declared `Number` gave a `Number` that was null, and arithmetic on it failed at evaluation with a code meant for values of `Any`.
  - A malformed answer reached the implementation as its samples, and its failure was blamed on the module, NEXO5007.
  - A function the member was given, kept by a host whose `beforeInvoke` answered pending or threw, stayed callable after its evaluation ended, outside the evaluator's guard.
- **Declined:**
  - Typing a read of a maintained member as nullable whatever its declaration says, which would give a script a type its module never declared.

<a id="d55"></a>

## D55 — A compilation compiles through an evaluator of its own

*November 3, 2026 · In force*

- **Kind:** Implementation decision, measured.
- **Decision:** The functions a resolved definition compiles to are compiled by an evaluator of the compilation's own, which holds empty bindings and an empty environment. A deferred access keeps the selections of the first 32 types it meets, and a value's metadata shares object records within its own description alone.
- **Why:**
  - The first evaluator to compile a resolution stayed reachable from the functions it compiled, which the compilation keeps for every evaluator, so its environment and its bindings lived as long as the resolution did.
  - A deferred access kept a selection for every object shape it met through `Any`, without bound: 200,000 shapes kept about 210 MB.
  - Object records shared across evaluations kept host values their sources held, past the evaluations that read them.
- **Since:** a deferred access keeps the types it met most recently, and bounds the invocations it compiles too, as [D80](#d80) records.
- **Measured** in paired runs against the commit before it, eleven rounds: evaluating with a reused evaluator −3.7%, and with a new evaluator and new bindings for each evaluation +8% (about 3 µs), with no more allocation; the other cases are unchanged. The added cost comes with compiling through another evaluator, and is the price of releasing the host's values.
- **Declined:** Compiling through the first evaluator and clearing its host values after it compiles, which would leave a function compiled later during that evaluator's own evaluations reading values cleared under it.

<a id="d56"></a>

## D56 — A resolution key holds what can decide a resolution, unambiguously

*November 3, 2026 · In force*

- **Kind:** Runtime contract, closing a gap between the specification and the code.
- **Decision:**
  - A resolution key holds each binding's type, and the value of a binding that is a string, a Boolean or null. A number, always truthy, never null and never a string, decides nothing, so it is no part of the key.
  - A type's notation writes a field name that is no name quoted, as JSON writes a string, in the key and in messages alike.
  - A binding's declared type is a public type, as the specification says; an internal one is no candidate.
- **Why:**
  - A field name of bound data was written raw, so a name holding `:` or `;` made two binding sets of different types write one key, and a resolution was reused with bindings it did not fit, its fields reading as null.
  - Bindings differing in a number alone were refused a shared resolution, each resolving anew, about four times the cost of reusing one.
  - An internal type, which no script names, was accepted as a binding's declared type.
- **Declined:** Keying by the bindings a resolution read for its decisions alone, which would track every read at resolution for a gain the rule above already gives.

<a id="d57"></a>

## D57 — A script nests at most 256 levels

*November 3, 2026 · In force*

- **Kind:** Language and runtime contracts, approved.
- **Decision:** A script nests at most 256 levels, each expression within another a level deeper. The parser refuses text nesting deeper where it does, NEXO1072, and validation refuses a definition at its node, NEXO2046, a chain of operators nesting a level for each operator after its first. Validation refuses a node that holds itself, and an array with a missing entry, NEXO2000. The data a host gives is bounded as [D60](#d60) records.
- **Why:**
  - Reading text, validating, resolving, evaluating and writing a definition each follow its nesting, so a deep script overflowed the stack as a `RangeError`, from about 440 nested parentheses, which no host can tell from a fault, and a cyclic or sparse definition passed validation and failed later.
  - The parser reads at least 437 levels of every construct, so 256 leaves room on smaller stacks, and one limit for text and definitions keeps every definition validation accepts writing text that reads back.
- **Declined:**
  - Counting a chain of operators as one level, which would leave a chain of thousands of terms overflowing validation and resolution.
  - Catching the stack's overflow, which engines report apart, as `RangeError` or `InternalError`, and which can leave what was being read half done.

<a id="d58"></a>

## D58 — A fixed parameter is required

*November 3, 2026 · In force*

- **Kind:** Runtime contract, closing a gap between the specification and the code.
- **Decision:** A fixed parameter is required and takes no default, NEXO4072: a script always writes the argument that selects what it selects.
- **Why:** A module could declare one optional or with a default, which resolution never applied, so every script leaving it out was refused, NEXO3028, as if nothing bound the type it selects.
- **Declined:** Selecting through a default where a script leaves the argument out, which would let the type a call answers follow a declaration's default, never what the script says, where a fixed argument is the one value resolution settles from the script itself.

<a id="d59"></a>

## D59 — Resolution reads each part of a script once

*November 3, 2026 · In force*

- **Kind:** Implementation decision, measured.
- **Decision:** An argument resolved ahead of its invocation, an overloaded indexer's key and a generic member's value argument, is handed to the invocation rather than resolved again, where its parameter's type is no structure it could construct. A script function's body is resolved once for each set of argument results its calls give it, and calls giving the same set share that body's copy.
- **Why:**
  - Each nesting level resolved its argument twice, so `([0][([0][…] ?? 0)] ?? 0)` 18 deep took 5.4 s, a generic call 18 deep 1.3 s, and 16 functions each calling the one before twice about 1 s, doubling at each level a script may nest to 256.
  - Calls whose arguments resolve alike resolve a body alike, and an origin, a hook request and a failure already name the body's own expression whichever call reached it, so sharing a copy changes nothing a script or a host observes.
- **Measured** in paired runs against the commit before it, nine rounds: resolving the account summary −8.9% and allocating −8.7%, resolving and evaluating it once −14.6%; the script of 150 fields unchanged. The nested cases above each resolve in under 2 ms.
- **Declined:** A copy of a body for each call, resolved once and copied for alike calls, which keeps a copy for each of exponentially many calls.

<a id="d60"></a>

## D60 — Data nests at most 1,000 levels

*November 3, 2026 · In force*

- **Kind:** Runtime contract, approved.
- **Decision:** Data a host gives nests at most 1,000 levels. Binding refuses deeper data, NEXO2047, capturing a supplied value NEXO5015, typing a value of `Any` a deferred access reads fails it, and a result holding deeper data is refused, NEXO5052. A value a host call declared `Any` supplies is captured as it is.
- **Why:**
  - Binding data overflowed the stack from about 1,960 levels and evaluation from about 2,900, each as a RangeError no host can tell from a fault.
  - Data costs less for each level than a script does, so its bound is its own, below where every path that walks data overflows, binding, capturing, typing, checking and copying.
  - Capture had no rule for `Any`, so a host call declared `Any` refused every value its host supplied, though `Any` admits a value of any type.
- **Declined:** One bound for scripts and data alike, 256 levels, which would refuse data, as a chain of linked records, that every stage reads.

<a id="d61"></a>

## D61 — Every public operation refuses what it doesn't take

*November 3, 2026 · In force*

- **Kind:** Runtime contract, closing a gap between the specification and the code.
- **Decision:** Options and hooks holding a key their operation takes none of are refused, NEXO2048, and so is a hook that is no function. A `typeOf` answering nothing is a fault, NEXO5002.
- **Why:**
  - A misspelled option was left out silently: `createBindings(values, { typez })` dropped every declared type, and `evaluate({ beforeinvoke })` read no sample, each failing far from the typo, where a module's declarations already refuse a key they take none of.
  - A `typeOf` that never returns answers nothing, and recognizing nothing then let a host's references pass as data.
- **Declined:** Accepting `undefined` from `typeOf` as null, which reads the common slip of a missing `return` as a deliberate answer.

<a id="d62"></a>

## D62 — A value of `Any` converts by the type it turns out to be

*November 3, 2026 · In force*

- **Kind:** Language contract, approved.
- **Decision:** A conversion of a value of `Any` resolves to its target, and selects its operator as it is evaluated, by the value's actual type, among the conversions to its target the imports make available, the most specific where several apply. A value already of its target is itself. One no conversion applies to fails with NEXO5053, within `try` too, which answers null for a rejection alone.
- **Why:**
  - Every other operation a value of `Any` takes part in is checked as it is evaluated: a member it reads, arithmetic, ordering, an interpolation, an equality. Refusing its conversion at resolution was the one exception, so `value to String` was refused whatever the value turned out to be.
  - The selection is the one a known type gets, made from the actual type, as a deferred member's is.
- **Declined:** Answering null within `try` where no conversion applies, which would hide a value of a type nothing converts, as resolution refuses the conversion of a known one.

<a id="d63"></a>

## D63 — A computed name reads alike through a namespace however it is written

*November 3, 2026 · In force*

- **Kind:** Language contract, approved.
- **Decision:** A computed property access after a namespace's name is read by its chain, as one after `@` and the name is. `Home.["rooms"]` is `Home.rooms`, and `Home.[p]` is refused at its name, NEXO2521.
- **Why:**
  - A string literal that is a Nexo name is the name written wherever a computed property access stands, so `@Home.["rooms"]` already read `Home.rooms`.
  - The same access written without `@` was a syntax error, NEXO1000, expecting an identifier: one form, two readings.
- **Declined:** Refusing `@Home.["rooms"]` instead, which would make a literal name mean something through a namespace that it means nowhere else, and which its definition, the same as `Home.rooms`'s, can't tell apart.

<a id="d64"></a>

## D64 — Every string a script writes is well-formed

*November 3, 2026 · In force*

- **Kind:** Language and runtime contracts, approved.
- **Decision:** A surrogate standing alone in a string's literal text, raw or not, is a syntax error, NEXO1049. A string a definition holds as a value, a literal's, an interpolated string's text and a dictionary's key, holding one is a structure error, NEXO2000.
- **Scope:** The guarantee covers what a script writes: a script's literals, in its text, and a definition's strings, as it is serialized. A string a host gives, a binding's or a member's answer, may hold a surrogate standing alone, and a script holds it as it is given; Nexo's own members keep such a string as it is, and slice none apart. This entry first said every string a script holds, which a host's string contradicts.
- **Why:**
  - An escape naming a surrogate was already refused, but the character itself was read into the value, so the rule depended on how it was written.
  - Canonical text then wrote ill-formed text, which a UTF-8 file can't hold, so a script saved and read back changed.
  - The specification said only a host can give a string holding one; this makes that true.
- **Declined:**
  - Escaping a lone surrogate in canonical text, which would need an escape the language refuses everywhere else.
  - Refusing one in a comment, which holds no value and which canonical text never writes.

<a id="d65"></a>

## D65 — Canonical text lays out the arguments after a block on lines of their own

*November 3, 2026 · In force*

- **Kind:** Runtime contract, approved.
- **Decision:** Where a call's argument or a list's item follows one ending in a block's `end`, canonical text writes each on a line of its own, a level within its brackets, which close on the line after the last. A last item that spans lines keeps its lines after the opening, `items.map(x => {`.
- **Why:**
  - Only closing punctuation follows a block's `end` on its line, so the next argument starts a line.
  - It started that line at the call's own indentation, `end,` then `2)`, which reads as though the argument stood outside the call.
- **Declined:** Laying out every call that spans lines one argument per line, which would break the common form whose last argument is an object or a function, `items.map(x => {`.

<a id="d66"></a>

## D66 — A language version collects the changes between two releases

*November 3, 2026 · In force*

- **Kind:** Process, approved.
- **Decision:**
  - The language and definition versions advance at most once per release. The first change to either contract after a release opens the next version's entry, which reads *Unreleased*, and each later change joins it. The release that first implements a version dates it.
  - A release is a signed tag, `v` and its version, on the commit that dates its changelog entry. Its packages are published from that tag.
  - `1.0.0-beta.40` is the first version collected so. The versions before it stand as they were declared.
- **Why:**
  - Forty beta versions in four days, one change each, told a host nothing a commit didn't.
  - A host following Nexo moved to each in turn, and DOMQL's documents named each commit.
  - A release is what a host pins, so a version is what changed between two of them.
  - It narrows [D1](#d1)'s rule that a version names one contract: a released version names one, and an unreleased one names the contract in progress, which a host pinning releases never meets.
- **Declined:**
  - Renumbering the versions before `1.0.0-beta.40` into one, which DOMQL's records and these decisions name.
  - An entry named *Unreleased* with no number, which the sources could not declare, so a build of an unreleased commit couldn't say which contract it follows.
  - Dating a release when its packages are published, which leaves a host nothing to pin until a registry holds them.
- **Supersedes:** in part, [D1](#d1): the rule that every version names one contract

<a id="d67"></a>

## D67 — 1.0 waits for five requirements, and no new feature comes before it

*November 3, 2026 · In force*

- **Kind:** Process, approved.
- **Decision:**
  - Nexo is 1.0 once its contracts are settled, it is fuzzed, a release is published, DOMQL runs Forma's scripts on it, and a release candidate breaks nothing, as [what 1.0 requires](CONTRIBUTING.md#what-1-0-requires) sets out.
  - Until then, a change fixes, explains, speeds up or documents, or meets a requirement. A feature lands only where a host's real use needs it, as a decision records.
  - Tooling follows 1.0: it adds an API, and changes no contract a script or a host relies on.
- **Why:**
  - The beta promised no breaking redesign, but said nothing about when breaks end: 18 of its 40 versions broke something.
  - Each feature adds surface that 1.0 must then keep, and a contract is settled by use, not by more of it.
  - Nexo's hosts are DOMQL and Forma, so their real use is the test of its contracts.
- **Declined:**
  - A date for 1.0, which says nothing about whether the contracts are settled.
  - Making tooling a requirement, which would hold 1.0 for an addition.
  - Refusing every feature without exception, which would hold 1.0 for the one its own requirement, real use, turns out to need.

<a id="d68"></a>

## D68 — The embedding guide leads with code, which the gate runs

*November 3, 2026 · In force*

- **Kind:** Process, approved.
- **Decision:** Each section of the [embedding guide](docs/embedding-guide.md) leads with its code, and the rules the code relies on follow it as a list. The gate runs the guide's JavaScript in order, as a host would, and checks each value its comments state. The guide shows a host call too.
- **Why:**
  - A reader learns the API from the code, and the rules read best once the code shows what they concern.
  - The guide's examples were never run, and its prose had gone stale in one place: a resolution is no longer keyed by its bindings' numbers.
  - A host call is how DOMQL subscribes and executes, and the guide showed none.
- **Declined:** Testing a copy of the guide's code, which would check the copy rather than what a reader reads.

<a id="d69"></a>

## D69 — The gate checks every link a document gives

*November 3, 2026 · Superseded in part by [D101](#d101): the README's addresses, at the release being made*

- **Kind:** Process.
- **Decision:** A test reads every Markdown document and checks each link it gives within Nexo: the document is there, and so is the anchor, an `<a id>` or a heading's as GitHub writes it. A link names a document as this commit holds it, the README's addresses on `main` among them. A link to a past commit is a record of the past, which the test names with what the commit holds, and reads from the history; CI checks out the whole history for it.
- **Why:**
  - The language history links each change to the section that states it now, so renaming a section broke links no one saw.
  - DOMQL links into Nexo at the release it pins, so a broken anchor here breaks DOMQL's documents too.
- **Declined:** Allowing a link to any past commit, which would let a link meant to be current go stale unnoticed.

<a id="d70"></a>

## D70 — A history entry leads with examples of what changed

*November 3, 2026 · In force*

- **Kind:** Process, approved.
- **Decision:** From `1.0.0-beta.1` on, each entry of the [language history](LANGUAGE-HISTORY.md) leads with examples of what its version changed: a script's in a `nexo` block, a host's in a `js` block. Each line's comment says what it does at that version and what it did before. The entry's list follows them as the reference. Each example is run at its version's commit and at the one before it when its entry is written; the gate doesn't run them.
- **Why:**
  - The list states each change precisely, but a reader migrating needs the line to write.
  - Running the examples at each version's commit found eight entries, and a table of the specification, that misstated what changed.
- **Declined:**
  - Running the history's examples in the gate against the current language, which would make a record of the past change with later versions.
  - Examples for the entries before the beta, which record redesigns no host migrates across, made before the beta promised guidance on migrating.

<a id="d71"></a>

## D71 — A value of `Any` enters a structure as its data shape alone

*November 4, 2026 · In force*

- **Kind:** Language and runtime contracts.
- **Decision:** Where a type is declared for a value of `Any`, a member's argument, a property of a structure a script constructs, or a function's argument or result a callback contract declares, and that type is a structured type or holds one, the value enters it as the structure's data shape alone, as a value a host supplies is captured. Every value of a structured type then holds exactly its data shape. The language advances to `1.0.0-beta.41`.
- **The example that settled it:** a host's `item` answers `{ size: 3, name: 'jar' }` as a value of `Any`, and `Jar` declares `size` alone.
  - Given to `keys(jar: Jar)`, the implementation was given `{ size, name }`; it is now given `{ size }`.
  - Given to `jars(jars: List<Jar>)` and answered back, the list held `{ size }`, as every answer is copied to its shape, and `take(1)` of it the same; now `jars` is given `{ size }` too, so what the host is given, what a member answers and what a list member keeps agree.
  - A script never read `name` through `Jar`, which declares none, and a result typed `Jar` held none, so neither changes.
- **Why:**
  - A value of `Any` given where a structure is declared was checked by membership and passed on as it was, while each member's answer was copied to the declared shape. One parameter gave a host two shapes, by where the script's value came from, and a later list member stripped what an earlier check had kept, which [D25](#d25) found as it declined copying less. A design review asked that the rule be settled before release.
  - Projecting where the value enters matches every other way a value becomes a structure: binding with a declared type and a host call's supplied value are captured as the shape, a construction holds it, and a member's answer and a conversion's are copied to it.
- **Measured** in paired runs against the commit before it, seven rounds: every case of the billing benchmark within the noise an unchanged copy shows, the portfolio report's evaluation +4.8% (−2.6% to +9.7%) and its allocation +2.3%, its rounds mixed.
- **Declined:**
  - Keeping a value of `Any` as it is once it belongs to the structure, which the review preferred. A result typed as a structure would hold properties its type doesn't declare, which a host's records and DOMQL's change sets read and compare, and binding and answers, which project today, would have to stop.
  - Refusing a value of `Any` that holds properties its structure doesn't declare, which would refuse the data a host's own objects commonly carry.

<a id="d72"></a>

## D72 — A host bounds the lists Nexo's own members make

*November 4, 2026 · In force*

- **Kind:** Runtime contract.
- **Decision:** `createEvaluator(bindings, env, { limits: { items } })` bounds what each of the evaluator's evaluations makes. A list one of Nexo's own members makes where its size is not its receiver's, `sequence`'s count and the two lists `concat` joins, is refused at the call before it is made where it would hold more than `items`, with NEXO5054, and the evaluator goes on evaluating. An evaluator has no limit unless its host sets one. Options it takes none of are refused, NEXO2048, and options or limits that are no object, or an `items` that is no whole number from 0 to 4294967295, NEXO2049.
- **Why:**
  - [D53](#d53) declined a smaller bound for every host, since "a host that runs untrusted scripts bounds what it evaluates", but no host could: a shallow script asks `sequence` for any count, which a binding can give, so reading the text never tells the work. A design review asked for a host's path to a lower limit, beginning with `sequence`, whose size is known before the list is made.
  - `concat`'s size is known before it is made too, and every other list member of Nexo's makes no more items than its receiver holds, so the two are every list a script can make larger than what it was given.
  - The limit is the evaluator's, not the registry's, so one host can evaluate an interaction and an offline report under different budgets.
- **What it bounds:** each such list alone. A chain of `concat`s doubling a list is refused at the first that passes the limit. Many lists a script makes below it, as `[0.sequence(10), 0.sequence(10)]` under a limit of 10, pass, and so does text a script builds, and what a module's implementation answers, which its own host bounds. DOMQL and Forma evaluate their developers' scripts, so neither needs a bound on the whole evaluation yet; a host evaluating scripts it doesn't trust needs one, or a time limit, which waits for that host.
- **Measured** in paired runs against the commit before it, seven rounds, twice: on a quiet machine evaluating stays within the noise, the account summary +1.0% (−4.9% to +5.2%) and the portfolio report +2.5% (−4.4% to +6.6%); a first run beside another session's builds put both 3% to 5% slower in every round, which the second didn't repeat.
- **Declined:**
  - A limit in the language, which D53 declined for every host alike.
  - An instruction count or a budget across the evaluation now, before a host's use shows what it must count.
  - A limit set on the registry, which every evaluation of the host shares.

<a id="d73"></a>

## D73 — A number and a name after it stand apart

*November 4, 2026 · Superseded in part by [D81](#d81): its refusal of `0x10` and `0b1`*

- **Kind:** Language contract.
- **Decision:** A letter right after a number makes the number and the name it starts one invalid token, NEXO1000, "A number stands apart from a name after it", so `1else`, `2end` and `3px` are refused, and `0x10` and `0b1` are told a number is written in decimal digits. A space between them reads a number and a name, and a dot a member of the number, `1.e3`. It replaces [D51](#d51)'s reading of `1else`.
- **Why:** The review asked that `1else` be decided on how it reads and on the rule's consistency alone, not on breaking text. `1else` reads as one word, and the rule already refuses a zero a digit follows and an exponent with no digits over their whole run, so a letter after a number is refused as they are, as JSON and JavaScript readers refuse it. Canonical text always wrote a space, and neither DOMQL's queries nor the scripts Forma's plan writes hold such a run.
- **Declined:** Keeping `1else` as `1` and `else`, which D51 kept partly so as to break no text.
- **Replaced in part:** [D81](#d81) reads `0x10` as a hexadecimal number, and a letter after a number stays refused.
- **Supersedes:** in part, [D51](#d51): the reading of `1else`

<a id="d74"></a>

## D74 — A gain is judged against the noise and by its size

*November 4, 2026 · In force*

- **Kind:** Process.
- **Decision:** A change made for speed or memory is kept where paired runs put its median beyond the noise a run against an unchanged copy shows, by an effect large enough to matter to a host: a few percent of a case, or a cost a host pays at every evaluation. A round that disagrees is investigated and measured again, never a veto alone, and the rounds run on a quiet machine. It revises [D25](#d25)'s rule that every round agree, which [contributing](CONTRIBUTING.md#measure-performance) now states.
- **Why:** A design review found "every round agrees" the wrong test both ways: a gain of a fraction of a percent can win every noisy round and matter to no one, and a real gain can lose one round to a build running beside it. Rounds measured during this work beside another session's runs spread from −30% to +130%, so the machine's load decides more than the change unless it is quiet.
- **Declined:** A fixed threshold for every case, which a case of microseconds and one of seconds can't share.
- **Supersedes:** in part, [D25](#d25): the rule that every round agree

<a id="d75"></a>

## D75 — The first release candidate is the compatibility boundary

*November 4, 2026 · In force*

- **Kind:** Process.
- **Decision:** From `1.0.0-rc.1` on, nothing breaks before 2.0. Until it, a decision may be replaced where a host's experience, correctness or a measured cost justifies it, a decision records it, its version's entry says how to migrate, and DOMQL and Forma move with it. Versions stay collected by release, as [D66](#d66) has them, and 1.0 still waits for DOMQL to run Forma's own scripts, as [D67](#d67) requires.
- **Why:** The beta promised that no breaking redesign was planned, without saying where breaks end, and a review of the decisions found ones worth replacing before release: what a structure keeps from a value of `Any` ([D71](#d71)) and `1else` ([D73](#d73)). A release candidate that DOMQL and Forma take with no change is the point after which nothing may.
- **Declined:** Freezing every decision at the first beta, which would carry the decisions the review found into 1.0.

<a id="d76"></a>

## D76 — An entry's kind says what a host may rely on

*November 4, 2026 · In force*

- **Kind:** Process.
- **Decision:** Each entry is a language contract, a runtime contract, both, a current restriction, an implementation decision, an implementation limitation, or process, as the table at the top defines, whether the owner approved it said after its kind. An implementation decision binds no later release: a host relies on what a contract states of it, as a bound on memory, and never on the choice, as [D55](#d55)'s 32 shapes.
- **Why:** The table named four kinds, while the entries named more, "Approved rule" among them, which said who approved a rule and not which contract states it. A review asked that a public guarantee be told from a measured choice.

<a id="d77"></a>

## D77 — A property names what its receiver is, and a function does work

*November 4, 2026 · In force*

- **Kind:** Language contract, approved.
- **Decision:** A property names what its receiver is, has or is in: a part, a measure or a state, as a list's `count` and `first`, a pair's `key`, a text's `length` and a device's `active`. A function does work or takes the arguments it needs, as rounding, trimming and reversing make a value of their receiver. Nexo's own members follow it: `round()`, `floor()`, `ceiling()`, `truncate()` and `abs()` of a number, `trim()`, `lowercase()` and `uppercase()` of a text, and `reverse()`, `distinct()` and `flatten()` of a list are functions, each a property before. A state a module declares is a Boolean property, and a test that does work a function, as the examples' `device.ping()` is. It replaces the rule that a member taking nothing is a property, and the one that a test is declared as a function so that a script can pass it by reference.
- **Why:**
  - The owner's call: an operation is a behaviour, never a characteristic of its receiver, so `price.round` read as though rounding were something a price has. The same holds of eleven members, and the specification stated the opposite rule, that a member taking nothing is a property.
  - A test was a function only so a script could pass it by reference, `where(Home.active)`, where a body reads as well, `where(it.active)`, and a state read as a call, `checked()`, as though checking were done.
  - A diagnostic already writes the call a property's reading needs, NEXO3017, so each script that breaks is told what to write.
- **Declined:**
  - Keeping the old properties beside new functions of other names, which would give one operation two members.
  - Refusing a module's Boolean function that takes no argument, which no rule can tell from a test that does work; the specification states the rule, and a module follows it.

<a id="d78"></a>

## D78 — A disposed function, a result and an error keep nothing of their evaluation

*November 4, 2026 · In force*

- **Kind:** Runtime contract.
- **Decision:** A kept function its host disposed holds nothing of its context, though the host keeps it: its locals, the bindings and the environment are let go of with the prepared call, and it only refuses to be called (NEXO5051). A result keeps neither the evaluator that made it nor that evaluator's bindings or environment alive, its metadata read or not, and an error Nexo raises keeps nothing of its evaluation either.
- **Why:**
  - A design review asked that what a callback retains be testable from the host, a callback kept past `dispose()` among it. A test of each case, through the public API with a forced collection, found three that kept the evaluator, and with it the host's bound data and environment, alive:
    - **A disposed function.** `dispose()` only marked it closed, and three closures still reached the evaluator: the API's wrapper, the call it wrapped, and the evaluator's own callback. Each now reaches the evaluator through its lifetime, which closing empties, and the wrapper through a holder `dispose()` empties.
    - **A result never described.** Its metadata, described when first read, held the evaluator that would describe it. It now describes through the compilation's own evaluator, which [D55](#d55) gives empty bindings and environment, and the metadata tests show the descriptions alike.
    - **An error never read.** The engine kept the frames it was raised in, the evaluator among their receivers, until its stack was first read, and its cause's the same. Nexo now writes both stacks as it makes the error, which changes nothing a stack reads.
  - Eleven other cases, a call never disposed, a preparation that fails, a resolution kept and the rest, already let everything go, and the same file of tests holds them.
- **Measured** in paired runs against the commit before it, seven rounds: evaluating with hooks 6% slower in every round (+4.5% to +10.4%), the portfolio report 3% slower (+1.7% to +9.2%), and up to 2% more allocation, the price of reaching the evaluator through the lifetime. A lifetime made with every field it holds and a failure path every callback shares took back 1% to 4% of the allocation and none of the time in three runs, so it was not kept.
- **Declined:** Stating only what a disposed function refuses, which leaves a host unable to reason about when what it captured can go.

<a id="d79"></a>

## D79 — A copy returns a structure Nexo made of its type

*November 4, 2026 · In force*

- **Kind:** Implementation decision, measured.
- **Decision:** Copying a value to a structured type returns the value as it is where `StructureTypes` recorded it as that type, a structure Nexo made: a copy, a construction or a capture. A host's own object is copied as before.
- **Why:** [D71](#d71) makes every value of a structured type hold exactly its data shape, the structures its fields hold included, so a structure recorded as its type is what a copy would make of it. A copy returned only a structure whose fields hold no structure, and rebuilt the rest at each boundary it crossed: a member's answer, an argument, a list of structures passed on.
- **Measured** in paired runs against the commit before it, nine rounds, twice:
  - **Structures holding structures.** 200 order lines, each holding a product that holds its supplier, filtered and taken through Nexo's members: an evaluation took 36% less time, every round 34% to 38% less, and allocated 44% less. Ordered and kept, 29% less time and 30% less allocation.
  - **Flat structures,** which a copy returned already, are unchanged, and so is the billing benchmark, whose structures hold none.
- **Declined:** Keeping the copy of a structure that holds structures, which D71 made a copy of what it copies.

<a id="d80"></a>

## D80 — A deferred access keeps the types it met most recently

*November 4, 2026 · In force*

- **Kind:** Implementation decision, measured.
- **Decision:** A deferred access keeps its selections, and the invocations they compile, for the 32 types it met most recently. Once 32 are kept, a type enters at its second miss among the 64 misses it remembers, and the type used least recently leaves. The invocations resolution's calls compile are kept apart from an access's, by their result type's text.
- **Why:** A measurement of deferred access across changing shapes found two faults in [D55](#d55)'s bound:
  - **An unbounded list.** A generic member, as `.first` of a list of `Any`, compiled an invocation for each result type it met, added it to the list every call of its declaration shares, and searched that list comparing types. After 22,800 shapes one access took 7.5 ms, and its resolution held 26 MB.
  - **The first 32 types.** A burst of shapes met once, as at start-up, filled the selections, and the common shapes then missed for the resolution's life: `.first` cost 19.0 µs an access rather than 5.8 µs.
  - Keeping the types met most recently recovers from such a burst, and admitting a type at its second miss keeps the common ones through a stream of shapes met once. Simulated with 32 entries, it kept 99.9% after a burst where the first 32 kept none, every common shape beside 90% met once, and 48.7% of a Zipf trace against 42.9%.
- **Measured** in paired runs against the commit before it, in one process, seven rounds, beside another session's builds, so only effects far beyond the rounds' range are counted:
  - **A stream of new shapes.** An access of `.first` to a shape met for the first time took 28 µs after 22,784 shapes, the resolution holding 0.44 MB, where the commit before took 10.7 ms after 12,544 shapes and held 14.4 MB, each growing with the shapes met.
  - **A burst of shapes met once.** After 100 of them, an evaluation of 256 accesses of `.first` to the common shapes took 1.58 ms, as long as the common shapes alone do, where the commit before took 4.91 ms, three times as long in every round, and allocated 2.4 MB where it allocated 12.4 MB.
  - **The billing benchmark,** which makes no deferred access, is unchanged.
- **Declined:**
  - Least recently used alone, which keeps nothing where more than 32 recurring types cycle in turn, where admitting at the second miss keeps two thirds.
  - Keeping the first 32 and starting again after 256 misses in a row, which kept half the common shapes after a partial burst.
  - A larger bound, which a stream of new shapes passes all the same.

<a id="d81"></a>

## D81 — A number may be written in hexadecimal, octal or binary

*November 4, 2026 · In force*

- **Kind:** Language contract, approved.
- **Decision:** A number is written in decimal as JSON writes it, or as a whole number after `0x`, `0o` or `0b` in hexadecimal, octal or binary, as ECMAScript writes it, and a `_` may stand between two digits of any number, as ECMAScript's separators do: `0xFF`, `0o17`, `0b1010` and `1_000_000`. Its value is the nearest number to its digits, as ECMAScript reads the text, and canonical text writes it in decimal. A prefix in capitals or with no digits, a digit or a fraction its base lacks, and a `_` anywhere but between two digits are refused over their run (NEXO1000). It replaces [D73](#d73)'s refusal of `0x10`, and a letter right after a number stays refused, `0x1G` among it.
- **Why:**
  - The owner's call: a script writes a mask, a flag, a colour or a character code in the base it is defined in, as `0xFF00FF`, and refusing it made its author convert by hand.
  - Nexo's numbers are ECMAScript's, so ECMAScript's literals give each form the meaning a host's developer already reads in it, and its separators let a long number read in groups.
  - Canonical text writes a number's value, as it writes `1e3` as `1000`, so a definition holds a number as before, and its format doesn't change.
- **Declined:**
  - A prefix in capitals, which ECMAScript takes: `0O17` reads as zeros, and one form serves.
  - A leading zero for octal, `017`, which JSON refuses and ECMAScript's strict code too.
  - Keeping a number's base in its definition so canonical text writes it back, which would change the definition format for a spelling.
  - Reading text a host gives in another base, as `"0xFF" to Number`, which converts a host's data in decimal as before: text that happens to begin `0x` would otherwise change its meaning.
  - A BigInt's `n` suffix, since the language has one number type.
- **Supersedes:** in part, [D73](#d73): the refusal of `0x10` and `0b1`

<a id="d82"></a>

## D82 — A pending result names the reads it waits for

*November 4, 2026 · In force*

- **Kind:** Runtime contract, approved.
- **Decision:** Where a member an evaluation read was pending, the result's own metadata record holds `pending`: one frozen entry for each distinct read whose sample was pending, the request its host's `beforeInvoke` answered pending for and the origin of the value it gave. A result none of whose reads was pending has no `pending`. The evaluation keeps the requests alone, and only where a read is pending, and the entries are made when the metadata is first read.
- **Why:**
  - The owner's call: a host knew only that a result was pending, never what it waited for, so it could neither ask for the samples it lacked nor tell which parts of the value were the missing reads.
  - The evaluator holds each such request already, as its host's hook was given it, so keeping it costs one list where a read is pending and nothing where none is, which the owner asked for.
  - The origin is the one the value's record carries, so a host finds the parts of the value a pending read gave through the metadata it already reads.
- **Measured** in paired runs against the commit before it: the billing benchmark's cases, none of which reads a pending member, stay within the noise an unchanged copy shows: evaluating the account summary −0.4% (−3.7% to +2.3%) and the portfolio report −0.6% (−6.5% to +3.1%), their allocation within 1%.
- **Declined:**
  - Marking every value computed from a pending read, which would follow every value's dependence through every operation, a cost every evaluation pays.
  - An evaluation that waits for the samples, asynchronous, which would mix states read at different moments in one result, decide too late for a host acting in an event's dispatch, and answer only the first sample of a value that keeps changing. A host's own promise waits on top of `isPending`, as DOMQL's watch does.
  - An empty `pending` on every result, which would make a record for each result rather than share it.
  - A `cancel()`: nothing runs once `evaluate` returns, and what a pending read waits for is its host's observation, which its host stops.

<a id="d83"></a>

## D83 — Canonical text sets a body's result apart from its locals

*November 5, 2026 · In force*

- **Kind:** Runtime contract, approved.
- **Decision:** Canonical text writes an empty line between a body's last local and its `return`, at every level: a script's body, a `do` block's, a function's and a conditional branch's. A body with no locals writes its `return` alone, and the empty line holds no indentation. Compact text, `quote`'s, writes none, as it writes none after the imports. The language advances to `1.0.0-preview.1`.
- **Why:**
  - The owner's call: a body's result is what it gives, and its locals are how it gets there, so a reader looking for the result finds it at a glance, as the README's billing script shows.
  - Canonical text already sets the imports apart from the body with an empty line, so the result is set apart from the locals the same way.
  - An empty line with no indentation keeps every line of canonical text free of trailing spaces.
- **Declined:**
  - Keeping the empty lines a source writes between its locals: canonical text keeps no layout a source was written in, so one definition has one text. `nexo.tooling.format` keeps a source's layout.
  - The empty line in compact text, which quotes a script in a diagnostic on as few lines as its syntax allows.

<a id="d84"></a>

## D84 — Nexo leaves the beta for the preview

*November 5, 2026, its rules moved to Dev Workflows by [D91](#d91) on December 5 · Superseded in part by [D91](#d91): the rules Nexo follows, FormaUI Versioning's*

- **Kind:** Process, approved.
- **Decision:** Nexo follows [FormaUI Versioning `v1.0.0-preview.1`](https://github.com/FormaUI/Versioning/blob/v1.0.0-preview.1/README.md), whose [stages](https://github.com/FormaUI/Versioning/blob/v1.0.0-preview.1/docs/versions.md#stages) are preview, release candidate and stable. Its next release leaves the beta: the packages and the language take `1.0.0-preview.1`, which SemVer orders after every beta. The unreleased changelog entry `1.0.0-beta.3` and the language history's `1.0.0-beta.42` become `1.0.0-preview.1`, and later previews number on from it, `1.0.0-preview.N`. The released betas and their tags stay as they are.
- **Why:**
  - The owner's call: every FormaUI project versions by one set of rules, and those rules name no beta.
  - The preview's promise is the beta's, as [D75](#d75) set it: a decision may be replaced until `1.0.0-rc.1`, a break says how to migrate, and from `1.0.0-rc.1` on nothing breaks before 2.0. Only the name changes.
- **Declined:**
  - Keeping the betas until the release candidate, which would leave Nexo outside the rules its hosts follow.
  - Renumbering the released betas, whose tags can't move and which DOMQL's records name.
- **Supersedes:** in part, [D27](#d27): the numbering of later versions

<a id="d85"></a>

## D85 — Nexo releases by FormaUI Versioning's path

*November 5, 2026, its rules moved to Dev Workflows by [D91](#d91) on December 5 · Superseded in part by [D91](#d91): the rules Nexo follows, FormaUI Versioning's · Superseded in part by [D92](#d92): the pushes the fast gate runs on · Superseded in part by [D96](#d96): the promotion pull request into `main`, and its check · Superseded in part by [D102](#d102): the tooling draft's branch*

- **Kind:** Process, approved.
- **Decision:** Nexo follows [FormaUI Versioning `v1.0.0-preview.1`](https://github.com/FormaUI/Versioning/blob/v1.0.0-preview.1/README.md) for its branches, commits, releases and packages, as it does for its stages ([D84](#d84)). [Contributing](CONTRIBUTING.md#versions-and-releases) states what the rules leave to Nexo.
  - **Branches.** `dev` holds the integrated work, `candidate` the release's candidate, and `main` the latest release, advancing only by promotion. `dev` and `main` require `ci.yml`'s `Gate`, and `main` the `Promotion` check too, as DOMQL's do. `tooling-draft` is `feature/tooling-draft`.
  - **Gates.** The fast gate, `./build.ps1`, runs on every push but `main`'s and on every pull request. The full gate, `./build.ps1 -Full`, runs on a push to `candidate`: it packs both packages, checks each against the files `scripts/packages` lists, installs each outside the repository from a local feed, and keeps them for the release.
  - **Releases.** A pull request into `main` runs Versioning's promotion check, and a release tag's push its release check. `release.yml` then publishes the packages the full gate built, attached to the tag's GitHub release with their digests, through trusted publishing: to npm under the dist-tag of the version's stage, and to nuget.org. It runs in the `release` environment, which only `v*` tags deploy to, and the feeds' policies name it.
  - **Packages.** The NuGet package records its source through Source Link, ships its symbols, links its release notes to its changelog entry and validates itself; the npm package names its homepage.
  - **Links.** A document links into Versioning at its release's tag, and a workflow calls its actions by that release's commit, with the tag beside it; the link test holds every one to one release.
- **Why:**
  - The owner's call: every FormaUI project releases by one set of rules, which its checks enforce.
  - Verifying the packages as consumers receive them found the NuGet package delivering the build's `global.json` to every consumer as content.
  - npm's and nuget.org's trusted publishers name a workflow file, not the ref it runs from, so without the environment a workflow edited on any branch could request a feed's credential.
- **Declined:**
  - Keeping `publish.ps1` beside the full gate: one command packs and verifies what a release publishes.
  - Publishing `1.0.0-preview.1` to npm by hand, before a trusted publisher can exist: npm gives a package's first version the `latest` dist-tag whatever `--tag` names, as projects publishing to it report, so a pre-release would stay the default install until 1.0, and without its provenance. A deprecated placeholder, `0.0.0`, holds `latest` instead.
  - Moving `latest` to a preview, so npm's page for the package shows it rather than the placeholder's deprecation: a pre-release would become the default install, which [FormaUI Versioning's publication](https://github.com/FormaUI/Versioning/blob/v1.0.0-preview.1/docs/packages.md#publication) forbids. npm's page shows the version `latest` names, so until 1.0 it shows the placeholder deprecated, as `npm install @formaui-net/nexo` warns, naming `@preview`.
  - Publishing the packages of `1.0.0-beta.1` and `1.0.0-beta.2`, released before Nexo followed the rules, which `1.0.0-preview.1` supersedes.

<a id="d86"></a>

## D86 — A release publishes to npm directly

*November 5, 2026 · In force*

- **Kind:** Process, approved.
- **Decision:** npm's trusted publisher for `@formaui-net/nexo` allows `npm publish`, so `release.yml` publishes a release's npm package directly, as it publishes the NuGet package, rather than staging it for an approval on npmjs.com. It allows no `npm dist-tag`: a publish sets its stage's dist-tag itself. The package's publishing access requires two-factor authentication and refuses tokens that bypass it, so nothing but the trusted publisher publishes without an owner's second factor.
- **Why:**
  - [FormaUI Versioning's publication](https://github.com/FormaUI/Versioning/blob/v1.0.0-preview.1/docs/releases.md#publication) has the release workflow publish on the tag's push. The approval staging asks for comes before the run: only an admin pushes a `v*` tag, the release check verifies its signature against Versioning's release signers before anything is published, and only a `v*` tag's run deploys to the `release` environment the publisher names.
  - A staged version would wait on npm while nuget.org held the release, and a run made again can't see a staged version, so it would stage it again.
- **Declined:** Staged publishing, which npm recommends, and which would add a second approval npm alone holds.

<a id="d87"></a>

## D87 — A host checks its modules once, ahead of time

*November 30, 2026, its preparation named a manifest by [D90](#d90) · Superseded in part by [D90](#d90): the name of what a host prepares, a manifest*

- **Kind:** Contract; a feature a host's real use needs, as [what 1.0 requires](CONTRIBUTING.md#what-1-0-requires) allows.
- **Decision:**
  - `nexo.prepare(modules)` creates and registers modules with every check, and answers a preparation: plain data a host keeps as JSON, each module by its name, the digest of its contents and the modules before it.
  - `createModule`, `createRegistry` and `registerModule` take it as `prepared`. They make none of the checks it made of contents of the same digest, registered beside every module the preparation registered before them, of the same digests, in any order.
  - The names a module takes across the registry are checked always, and a prepared module's notations are resolved as a script first reads them.
  - A mismatch of any kind, of digest, of implementation or of form, makes every check, so a preparation never makes a module that the checks would refuse, unless it was forged. The digest marks every value the contents hold, a key holding `undefined` among them, each function by its place, and each part with what ends it, so contents that differ anywhere the checks read differ in their digest.
- **Why:**
  - DOMQL, Nexo's first host, creates the same module and registry at every page start, and Forma's culture and theme coordinators must start before Blazor's first render. In Chromium, DOMQL's cold start was about 60 to 76 ms, a quarter of which, on a loaded machine, was checking its module and its registration, where today's coordinators start in a few.
  - Created and registered from a preparation, DOMQL's module made its cold import 4 to 11 ms faster in Chromium, a median of about 8 of 43 to 50, in four alternating rounds of eleven cold runs each, and its first resolution and registrations about 1.5 ms slower, since the notations they read are resolved then: about a tenth of its cold start, which a host that starts before a first render keeps. Nexo's own start-up benchmark measures a first registry of the billing module 26% faster cold.
  - A registration's checks read the module and the modules it names alone, so the modules before it decide them, never the order a host loads them in, which loading on request varies.
  - A digest of what a host gives costs a walk of it, about 2 ms for DOMQL's module, a fraction of the checks it stands for.
  - It is the first step of preparing a host's start. What remains of DOMQL's cold start is mostly building the vocabulary and the registry, and its first query's reading and resolving, which preparing resolutions and the registry's indexes would take on, each measured as this was.
- **Declined:**
  - A flag that trusts a module as it is given, which a module changed since its check would pass unchecked.
  - Validating a preparation's origin, a signature or a key, which would protect nothing a host's own code doesn't already decide.
  - Recording the modules a registration names, rather than those before it, which would need every cross-module reference collected, observation types and type selectors among them, where a missed one would let a module through that its checks refuse.

<a id="d88"></a>

## D88 — A host resolves its scripts once, ahead of time

*November 30, 2026, its preparation named a manifest by [D90](#d90) · Superseded in part by [D90](#d90): the name of what a host prepares, a manifest*

- **Kind:** Runtime contract, approved: the owner chose to prepare a host's start at build time, its scripts with its modules; a feature a host's real use needs, as [what 1.0 requires](CONTRIBUTING.md#what-1-0-requires) allows.
- **Decision:**
  - `nexo.prepare(modules, { scripts })` resolves each script against the modules, as `registry.resolve` takes it, and the preparation holds each script's definition and its resolutions, one for each resolution key, each written as data with the modules it read, by name and digest.
  - A binding a script declares a type for and gives no value stands for a value of that type that decides nothing, as a reference, a number and data do, so a host prepares a script whose bindings are references no build has. A string, a Boolean and null decide by their value, so a binding declared `String` or `Boolean` is given its value (NEXO2050), and one bound to null is given null.
  - `nexo.parse` and `registry.resolve` take the preparation as `prepared`, `resolve` reading the one its registry was created with where it is given none. A text the preparation holds is read from its definition there, trusted as the preparation is, and a resolution is read from it where it stands for the one the registry would make: the registry holds every module it read, of the same digest, with every module registered before each in the preparation, and, where it may recognize values, every module declaring a `typeOf` is the preparation's. Any other script is resolved, so a preparation never changes what a script resolves to.
- **Why:**
  - DOMQL starts Forma's culture and theme coordinators before Blazor's first render, each a query, a subscription or a run, and reading and resolving its first scripts cold was most of a first query's cost: about 4 ms to read one, and 4 ms to resolve it, in Chromium.
  - In a build of DOMQL on this Nexo, its module, a host's module, and their first query, subscription and run prepared, the first query, the host module's registration and the two scripts after it took about 8.5 ms cold in Chromium, where they took about 16.5 with the modules alone prepared, in four alternating rounds of eleven cold runs each, and the import was unchanged. That build reads a call's location only where a failure asks for it, since a subscription and a run that read theirs as they started read their text again. With its first query alone prepared, the scripts after it are read and resolved cold, about 9 ms of its registration, so a host prepares every script its start runs.
  - Reading a prepared definition without validating it again saved about 1 ms of the first query, and a preparation is already trusted as given, as [D87](#d87) records. A resolution is written by the places of its declarations, so a registry of the same modules reads it back as its own, and the whole suite passes with every resolution written and read back before it is used.
  - What a resolution reads beyond its imports is the modules before them, which their notations name, and what a registration after it changes is recognition alone, as [reusing a resolution](spec/runtime/resolution.md#runtime-reuse) sets out, so a resolution read from a preparation is current exactly where one made at its reading would be.
- **Declined:**
  - Compiling a script to JavaScript, which would save its first evaluation's compilation too, about 5 ms in Chromium, at the cost of a second evaluator to keep exact; reading a prepared resolution saves its reading and resolving first, and compiling waits for a measured need, as the owner chose.
  - Keeping the spans of a prepared text, which only a location asked for needs, read from the text then.
  - Matching a resolution by its registry's revision, which no two processes share.

<a id="d89"></a>

## D89 — Nexo's own vocabulary is checked by its tests, not as it starts

*November 30, 2026 · In force*

- **Kind:** Implementation decision, approved: the owner chose to take on the registry's start as well as its modules' and scripts', each stage measured and kept only where it helps; this is what measured helpful.
- **Decision:** Nexo's own module and the members of its value types are created and registered without the checks a module's declarations take, since they are Nexo's own and the same in every process of one implementation. A test builds the value types with every check and finds the same declarations, and another registers them with every check a registration makes.
- **Why:**
  - Every registry holds Nexo's own module, and building its value types checked each member as a host's would be, at every start. In Chromium, building them took about 6.3 ms of DOMQL's start, and about 2.5 without the checks, in four alternating rounds of eleven cold runs each; in Node, about 32 ms and 8.
  - What the checks catch in Nexo's own declarations is a fault of its implementation, which its tests find before a release, never something a host gives.
- **Declined:**
  - Preparing the registry's indexes, which measured about 1.4 ms of DOMQL's start in Chromium, less than reading them back from a preparation would save.
  - Copying a module's declarations and freezing them in one pass, and copying a type's members once rather than within the type and again as members. Each measured about 30% faster in Node, and about 1 to 1.4 ms slower in Chromium, in eight alternating rounds of fifteen cold runs, where DOMQL runs.

<a id="d90"></a>

## D90 — What a host prepares is a manifest

*November 30, 2026 · In force*

- **Kind:** Runtime contract, approved: the owner named it.
- **Decision:**
  - What `nexo.prepare` answers is a manifest, and every operation that takes it takes it as `manifest`: `nexo.createModule`, `nexo.createRegistry`, `registerModule`, `nexo.parse` and `registry.resolve`. Preparing stays the act, `nexo.prepare` and the sections on preparing modules and scripts.
  - Its declarations are `NexoManifest`, `NexoManifestOptions`, `NexoManifestScriptOptions` and `NexoManifestScript`. Its form, and what each operation does with it, are as [D87](#d87) and [D88](#d88) record them.
- **Why:**
  - "Preparation" named two things: the data a host keeps, and preparing a host call, which `prepareHostCall` does and a skipped preparation names. A manifest is the record a build makes of what it checked and resolved, and names the data alone.
  - DOMQL keeps what `nexo.prepare` answers for its own module as its module manifest, and gives it to Nexo as `manifest`.
  - `1.0.0-preview.3` released the name minutes before, so a host that took it renames one option, as the [language history](LANGUAGE-HISTORY.md#v1-0-0-preview-3) sets out.
- **Declined:**
  - `moduleManifest`, which would misname a manifest that holds a host's scripts as well as its modules.
  - Taking `prepared` beside `manifest`, which would give one concept two names.
- **Supersedes:** in part, [D87](#d87) and [D88](#d88): the name of what a host prepares, a manifest

<a id="d91"></a>

## D91 — Nexo follows Dev Workflows

*December 5, 2026, the occasions its CI runs on set by [D92](#d92), its concurrency by [D96](#d96), and its publishing once for each feed replaced by [D99](#d99) · Superseded in part by [D92](#d92): the release Nexo follows, and the occasions CI runs on · Superseded in part by [D96](#d96): its concurrency · Superseded in part by [D99](#d99): its publishing once for each feed · Superseded in part by [D101](#d101): the parts a push to `candidate` runs*

- **Kind:** Process, approved: the owner moved every FormaUI project onto Dev Workflows, and its rules decide how CI runs.
- **Decision:** Nexo follows [Dev Workflows `1.0.0-preview.8`](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-preview.8/README.md), FormaUI Versioning's successor, in place of the Versioning release [D84](#d84) and [D85](#d85) followed. What they decided stands, under Dev Workflows' rules.
  - **Rules.** `CLAUDE.md` names the release and keeps only what is Nexo's own, and [contributing](CONTRIBUTING.md#versions-and-releases) states what the rules leave to Nexo: its affected set, its platforms and its records among them.
  - **Links.** A document links into Dev Workflows at the release's tag, and a workflow calls its actions by that release's commit, with the tag beside it. The link test holds every one to one release, and each link into Versioning to the records of the past, at the release Nexo followed.
  - **CI.** `ci.yml` runs each part of the full gate a change reaches, through Dev Workflows' `actions/reach`, counting the change from the newest commit it passed on. The tests run on every change, since they check every document's links and a document can link to any file. The packages are built, packed and verified where a change reaches what they're built from, verified by or carry. A push to `candidate`, and a run dispatched with its reason, run every part. The last job, `Gate`, gives the run's one status, the check the rulesets and the promotion require.
  - **Concurrency.** Each workflow cancels its run in progress on a ref when a newer one starts there. A dispatched run, which runs every part, is cancelled only by another dispatched run, since a push's run checks only what changed since the last run that passed.
  - **Publication.** `release.yml` publishes through Dev Workflows' `publish-packages`, once for each feed, as [D86](#d86) decided: to nuget.org with the symbols, and to npm under the dist-tag of the version's stage.
  - **The gate** records each step's time, and `./build.ps1 -Part` runs one of its parts alone.
  - **Planned:** the nightly run, a Linux tier on the developer's machine, and the runs' budgets, as the [roadmap](docs/roadmap.md#the-work) records with what each needs.
- **Why:**
  - The owner's call: every FormaUI project follows Dev Workflows, and FormaUI Versioning is archived once each has moved.
  - CI ran the whole gate on every change, and verified the packages on a candidate alone, so a change that broke them was found while a release was being cut.
  - One implementation of publication, which Dev Workflows tests and other projects publish with, in place of Nexo's own copy. It checks each package's digest before it publishes it.
- **Declined:**
  - A part for the documents alone: the tests run every document's examples against the sources and check its links, so the suite is the documents' check, and a change to the documents reaches all of it.
  - Verifying the packages on a candidate alone: packing and verifying adds seconds to a run that builds them, and a change that breaks them is found where it is made.
  - A part for the build and the format check apart from the packages: both read what the packages are built from, and the build is packing's first step.
  - Scheduling the nightly run in `ci.yml` now: GitHub would start it on `main` rather than `dev`, and a run dispatched on `dev` reaches every part, every night.
- **Supersedes:** in part, [D84](#d84) and [D85](#d85): the rules Nexo follows, FormaUI Versioning's

<a id="d92"></a>

## D92 — CI runs on its occasions alone

*December 5, 2026, its nightly issues filed through Dev Workflows' action by [D93](#d93), and reported by the CI watcher by [D96](#d96) · Superseded in part by [D93](#d93): the release Nexo follows, and how a nightly failure is filed · Superseded in part by [D96](#d96): how a nightly failure is reported · Superseded in part by [D101](#d101): the parts a push to `candidate` runs*

- **Kind:** Process, approved: the owner moved every FormaUI project onto Dev Workflows, whose release decides when CI runs.
- **Decision:** Nexo follows [Dev Workflows `1.0.0-preview.9`](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-preview.9/README.md), and `ci.yml` runs on [CI's occasions](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/verification.md#when-ci-runs-each-gate) alone, in place of every push [D91](#d91) ran it on.
  - **Occasions.** A push of an integration branch or of `candidate`, and a run a person dispatches with its reason, run the full gate. An outside contributor's pull request runs the fast gate. A push to `dev` or to a fix or feature branch runs nothing: the change's affected set ran before the push, and the push meets `Gate` through the admins' bypass.
  - **The nightly run.** A schedule each night checks `dev`'s tip, and `actions/reach`, given that commit and `dev`'s ref, runs the parts `dev`'s change reaches since the gate last passed on it, or none where it didn't move. Its last job files each failed part as an issue, or adds the night to the issue open for it, through `scripts/Submit-NightlyIssue.ps1`.
  - **What stands from D91:** the parts and what reaches each, the `Gate` job as the run's one status, a concurrency group for each ref, publication through `publish-packages`, and the link test's hold on the release's links and pins.
- **Why:**
  - The owner's call: Dev Workflows' release runs CI where nobody ran the gate before, and on a candidate, whose release requires it, rather than on every push.
  - With pushes to `dev` running nothing, the nightly run is what finds a failure on `dev` that no session ran into, and `actions/reach` now counts its change from the commit the last passing run checked.
- **Declined:**
  - Keeping a run on each push to `dev`: it repeats the gate the push ran before it.
  - A dispatched run superseded only by another dispatched run, as D91 had it: a push to `dev` starts no run now, so nothing a dispatch on `dev` checks is cancelled for less.
  - Dev Workflows' shared documents check, `actions/documents`, in place of Nexo's link test: the link test also holds links to the commits a record of the past names, and the release's links and pins, which the shared check doesn't.
- **Supersedes:** in part, [D91](#d91): the release Nexo follows, and the occasions CI runs on; [D85](#d85): the pushes the fast gate runs on

<a id="d93"></a>

## D93 — Nexo takes Dev Workflows 1.0.0-preview.11

*December 8, 2026, its nightly issues and the schedule's concurrency group replaced by [D96](#d96), and its release run's concurrency by [D99](#d99) · Superseded in part by [D96](#d96): the release Nexo follows, its nightly issues and the schedule's concurrency group · Superseded in part by [D99](#d99): its release run's concurrency*

- **Kind:** Process, approved: the owner moved every FormaUI project onto Dev Workflows, whose rules have a project take each preview promptly, in a change of its own.
- **Decision:** Nexo follows [Dev Workflows `1.0.0-preview.11`](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-preview.11/README.md), and takes `1.0.0-preview.10`'s changes with it.
  - **The nightly run** files its issues through Dev Workflows' `actions/nightly-issues`, labeled `nightly`, in place of Nexo's own script, which it generalizes. Its concurrency group is the schedule's own, `${{ github.workflow }}-${{ github.event_name == 'schedule' && 'schedule' || github.ref }}`. `actions/reach` checks a commit a scheduled run failed on once, with one retry for a run that was cancelled or failed in the infrastructure.
  - **A release run in progress** is never cancelled, `cancel-in-progress: false`: a newer run for the tag waits for it to end, so neither feed holds part of a release.
  - **A long-term line's branch,** `release/X.Y`, runs the full gate on its push, and its run keeps the packages, as `candidate`'s does, for the release check of a patch on that line.
  - **The kinds of release:** Nexo takes up the monthly and the long-term releases at its `1.0.0`, as the release asks.
  - **`CLAUDE.md`** leaves out what the working rules now state: a failure reported where it starts and never swallowed, a cache's validity and release, an operation named by its verb, a change for speed measured in paired runs, and a gap between the design and the code kept in the status. It keeps Nexo's verbs, and its benchmark for a change made for speed or memory.
- **Why:** Dev Workflows' rules have a project take each preview promptly until `1.0.0`, since a preview can change what the one before it set.
- **Declined:**
  - Publishing daily builds before `1.0.0`, which the release allows: Nexo's hosts take its previews, released when a change is ready, and a daily build would add a feed nobody installs from.
  - Dev Workflows' `actions/documents` in place of Nexo's link test, though it now checks links at `main` and at a commit as well: the link test runs in the suite, for every contributor, with no checkout of Dev Workflows, and it holds the release's links and pins, and the links into Versioning, which the shared check doesn't. Running both would check each link twice.
- **Supersedes:** in part, [D92](#d92): the release Nexo follows, and how a nightly failure is filed

<a id="d94"></a>

## D94 — Nexo rolls forward to the SDK's latest patch

*December 9, 2026, its pin moved to the repository's root by [D95](#d95) · Superseded in part by [D95](#d95): where the pin is kept*

- **Kind:** Process, approved.
- **Decision:** `nuget/global.json` pins the .NET SDK 11.0.101, the newest patch of the 11.0.1xx feature band, in place of its release candidate, 11.0.100-rc.3.26522.148. It sets `rollForward` to `latestPatch` in place of `disable`, so a development machine builds with the pin or with a later patch of the band it holds. CI installs exactly the pin, alone in a folder of its own, so only a commit that moves the pin changes the SDK CI uses.
- **Why:**
  - An update of the development machine replaced its .NET SDKs with 11.0.101 on December 9, 2026, and every `dotnet` command in `nuget/` failed with "A compatible .NET SDK was not found" until the pin moved.
  - A machine that holds a later patch of the band builds while the pin waits for Dev Workflows' [SDK taker](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/README.md#the-sdk-taker) to take that patch. The taker's integration run tries a new patch only where CI installs the pin.
  - DOMQL and DOMQL.NET took the same SDK the same way, so the three build with one SDK.
- **Declined:**
  - Keeping `disable` with the pin moved: the next update that replaces a patch fails every build again.
  - CI installing the SDK from `global-json-file`: setup-dotnet installs the newest patch of the band for a pin that rolls forward, so a new patch would change a result with no commit.

<a id="d95"></a>

## D95 — Nexo takes its SDK patches through Dev Workflows' taker

*December 9, 2026, its opt-in moved to `dev-workflows.json` by [D96](#d96) · Superseded in part by [D96](#d96): where Nexo opts in to the taker*

- **Kind:** Process, approved.
- **Decision:** Nexo takes each new patch of the .NET SDK it pins through Dev Workflows' [SDK taker](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/README.md#the-sdk-taker), which reads every `global.json` on `dev`. The pin is in `global.json` at the repository's root, moved from `nuget/global.json`. `dotnet` finds `global.json` from its working directory up, so the pin applies in `nuget/` as before. The taker serves Nexo where its GitHub App is installed on the repository, the rulesets let it bypass Pull requests, and `dev` holds `.github/sdk-taker.json`.
- **Why:**
  - A patch then reaches `dev` within a day, through an integration run of the full gate, so CI builds with the patch a machine that takes Microsoft's updates already has, as the update [D94](#d94) answers showed.
  - At the root, the pin sits outside the package project's folder, so the package can't carry it as content, and the project file needs no rule against it.
- **Declined:** keeping the pin in `nuget/global.json`, which the taker reads as well: the project file would again need a rule to keep the pin out of the package.
- **Supersedes:** in part, [D94](#d94): where the pin is kept

<a id="d96"></a>

## D96 — Nexo takes Dev-Workflows 1.0.0-preview.21

*December 10, 2026, the release it follows replaced by `1.0.0-rc.1`, and then by [D99](#d99) · Superseded in part by [D99](#d99): the release Nexo follows*

- **Kind:** Process, approved: the owner had Nexo pilot the release's way of releasing, and release its next version through it.
- **Decision:** Nexo follows [Dev-Workflows `1.0.0-preview.21`](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-preview.21/README.md) in place of its `1.0.0-preview.17`, migrating as each release between them says.
  - **Releases.** A release is the candidate's commit Nexo's known consumers tested, which the [release command](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/README.md#the-release-command) moves `main` to and tags, with no promotion pull request. `ci.yml`'s run on a push to `candidate` keeps a record of the commit, the version it declares and each package's digest, through `actions/gate-record`, and the release command and the release check hold the release to it. `promotion.yml` is removed, and the ruleset named Promotion lets only the admins update `main`.
  - **The checks.** `ci.yml`'s tests and packages jobs are `checks.yml`, which `ci.yml` calls with the commit and the parts that run: at its own commit, and on the nightly run at `dev`, so the nightly run takes `dev`'s checks as `dev` holds them when the run starts. `checks.yml` landed on `dev` in a commit of its own before the `ci.yml` that calls it, since GitHub loads a called workflow even where its job is skipped.
  - **CI's reports.** Dev-Workflows' [CI watcher](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/README.md#the-ci-watcher), which `dev-workflows.json` turns on, reports a failed run once, naming its failed jobs, in an issue labeled `ci-watch`, so the nightly run files no issue of its own.
  - **Concurrency.** A run cancels only the run in progress of the same event on the same ref, `${{ github.workflow }}-${{ github.event_name }}-${{ github.ref }}`, so a run dispatched on `candidate` leaves the push run the release needs to finish.
  - **The SDK taker** runs in Dev-Workflows' automation, which reads `dev-workflows.json` in place of `.github/sdk-taker.json`, now removed.
  - **The name** is written Dev-Workflows, with its hyphen, in the documents in force.
- **Why:** preview.21's releases hold a release to the commit its consumers tested and the packages its gate built, by digest, and Nexo pilots them. The releases between carry what preview.21 builds on: the checks taken from `dev`, the watcher's reports and the concurrency that lets a release's push run finish.
- **Declined:**
  - Taking preview.18 to preview.20 one at a time: each would be a change of its own, and Nexo needed none of them before preview.21.
  - Keeping `actions/nightly-issues` beside the watcher, which would report each nightly failure twice.
- **Supersedes:** in part, [D91](#d91): the concurrency of CI's runs; [D92](#d92): how a nightly failure is reported; [D93](#d93): the release Nexo follows, the nightly issues and the schedule's concurrency group; [D85](#d85): the promotion pull request into `main`, and its check; [D95](#d95): where Nexo opts in to the taker

<a id="d97"></a>

## D97 — A commit's scope names an area of Nexo

*December 11, 2026 · In force*

- **Kind:** Process, approved: the owner aligned Nexo, DOMQL and DOMQL.NET with Dev-Workflows' commits.
- **Decision:** a commit's scope names the area of Nexo the change belongs to, in Nexo's own vocabulary, as `resolution`, and is left out where the change spans Nexo, as [Dev-Workflows' commits](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/commits.md) set out. The commits Dev-Workflows' commands make follow the same rule, the SDK taker's and the candidate command's among them.
- **Why:** Dev-Workflows changes only in ways that serve every project alike, so its commands write commits by its own rule, as the candidate command's `chore: release <version>` does. A scope that names the whole project departs from that rule in every commit, and tells a reader nothing the repository doesn't.
- **Declined:**
  - Keeping the scope `nexo` on every commit, with the commits Dev-Workflows' commands make as exceptions.
  - A scope option in Dev-Workflows' commands, which would serve one project's departure from its rule.

<a id="d98"></a>

## D98 — Nexo takes Dev-Workflows 1.0.0-rc.3, not 1.0.0-rc.2

*December 17, 2026, by the maintainer, and carried out by [D99](#d99) · In force*

- **Kind:** Process, approved: the maintainer chose the release Nexo, DOMQL and DOMQL.NET take next.
- **Decision:** Nexo stays on Dev-Workflows `1.0.0-rc.1` until `1.0.0-rc.3` is released, then takes `1.0.0-rc.3` whole, in one commit. A Nexo release cut before then takes `1.0.0-rc.2` first. Nexo leaves `1.0.0-rc.3`'s per-package versions off, so its two packages keep the one version the [changelog](CHANGELOG.md) states.
- **Why:**
  - `1.0.0-rc.2` fixes a security flaw in what Nexo uses: on `1.0.0-rc.1`, the candidate and release commands run the git hooks the clone configures, its fsmonitor hook included. A project takes a release that fixes such a flaw, as [taking a release](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.3/docs/requests.md#taking-a-release) sets out. The flaw matters only while a release is cut, and none is pending.
  - `1.0.0-rc.3` carries the same fix, so one take serves both releases.
  - Per-package versions publish only the packages a release changed, so one of Nexo's packages could move to a version the other never carries.
- **Declined:**
  - Taking `1.0.0-rc.2` now, and `1.0.0-rc.3` again soon after.
  - Turning per-package versions on, which would break the rule that both packages carry one version.

<a id="d99"></a>

## D99 — Nexo takes Dev-Workflows 1.0.0-rc.3

*December 20, 2026, by the maintainer, as [D98](#d98) planned; its jobs' timeout by a session; its `release` environment's rules replaced by [D100](#d100) · Superseded in part by [D100](#d100): its `release` environment's rules · Superseded in part by [D101](#d101): the release Nexo follows, and its jobs' timeout*

- **Kind:** Process, approved: the maintainer had Nexo take `1.0.0-rc.3` once it was released.
- **Decision:** Nexo follows [Dev-Workflows `1.0.0-rc.3`](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.3/README.md) in place of `1.0.0-rc.1`, taken whole, in one commit. Its rules and skills change only the release they name.
  - **The release workflow.** `release.yml` is the release's [release workflow](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.3/README.md#the-release-workflow) template, which the install command renders from the `release` that `dev-workflows.json` gives:
    - the full gate in `ci.yml`, and the version `src/language/Versions.mjs` declares;
    - the `packages` artifact, and the `release` environment;
    - `soyeyalon`, the nuget.org account whose trusted-publishing policy names the workflow, which the repository variable `NUGET_USER` gave before.

    The release check holds the file to the template, so it changes through the template alone. One run of `publish-packages` publishes to nuget.org and npm, in place of one for each feed, which [D91](#d91) set.
  - **Its jobs end at 60 minutes,** in place of the release job's 15.
  - **One version for both packages:** `dev-workflows.json` gives no `packageVersioning`, so both packages carry the version the sources declare.
  - **The destinations are nuget.org and npm,** since `dev-workflows.json` gives no `publishing`.
  - **One publication at a time:** each job runs in the concurrency group `dev-workflows-publish`, which queues every run and cancels none, in place of [D93](#d93)'s group for each tag.
  - **The `release` environment admits `v*` tags alone,** which the release check accepts. The fill needs `main` admitted too, and this `release.yml` on `main`, which the next release brings. Admitting `main` is a repository setting, which waits for the maintainer, and so is removing `NUGET_USER`, which nothing reads now.
  - **npm's `dist-tag`.** A version whose stage's dist-tag names a newer one is published under a temporary dist-tag, which the run removes through `npm dist-tag`. npm's trusted publisher allows no `npm dist-tag`, as [D86](#d86) records. Only a patch of an older line meets this, so the publisher allows it before Nexo's first long-term line.
- **Why:**
  - The maintainer's call, which [D98](#d98) records. `1.0.0-rc.3` carries `1.0.0-rc.2`'s fix: the candidate and release commands run none of the clone's git hooks.
  - The release check of `1.0.0-rc.3` refuses a release workflow written by hand, so taking the release moves `release.yml` onto its template.
  - `publish-packages` waits up to ten minutes for a registry's lookup, and a run looks up each feed more than once, so 15 minutes could end a release that's only waiting for a feed to list its package.
- **Declined:**
  - Keeping the release job's 15 minutes.
  - Leaving the timeout out, which lets a run that stalls hold the release's concurrency group for GitHub's six hours.
- **Supersedes:** in part, [D91](#d91): publishing once for each feed; [D93](#d93): the release run's concurrency; [D96](#d96): the release Nexo follows

<a id="d100"></a>

## D100 — The `release` environment admits `main`

*December 22, 2026, by the maintainer · In force*

- **Kind:** Process, approved: the maintainer had the `release` environment admit `main`, and the `NUGET_USER` variable removed, in Nexo, DOMQL and DOMQL.NET.
- **Decision:** The `release` environment's deployment rules admit the branch `main` and the tags `v*`, and nothing else, in place of [D99](#d99)'s `v*` tags alone. The repository holds no `NUGET_USER` variable, which nothing has read since D99 moved the account into `dev-workflows.json`.
- **Why:**
  - The release workflow's fill runs from a dispatch on `main`, in the `release` environment, so it runs only where the environment admits `main`. It now waits only for the next release, which brings this `release.yml` to `main`.
  - The release check accepts an environment that admits the default branch, the `v*` tags or both, and nothing else.
  - Only an organization admin moves `main`, as the `Promotion` ruleset holds, so a run on `main` runs only what an admin put there.
- **Declined:** Keeping `v*` tags alone, which leaves the fill unable to run.
- **Supersedes:** in part, [D99](#d99): the `release` environment's rules

<a id="d101"></a>

## D101 — Nexo takes Dev-Workflows 1.0.0-rc.6 and its documentation standard

*December 25, 2026, by the maintainer; how the gate runs the check, and the jobs' timeout, by a session · In force*

- **Kind:** Process, approved: the maintainer had Nexo, DOMQL and DOMQL.NET take Dev-Workflows `1.0.0-rc.6` once their work ended, each adopting the documentation standard in the same commit, in place of taking it much later.
- **Decision:** Nexo follows [Dev-Workflows `1.0.0-rc.6`](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/README.md) in place of `1.0.0-rc.3`, migrating as each release between them says, and holds its documents to its [documentation standard](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/records.md#the-documentation-standard):
  - **The records:** this record is `DECISIONS.md`, at the root, each entry's line ending with its force, with an [index](#index) by area. The requests are [`REQUESTS.md`](REQUESTS.md), and the design is [`docs/accepted/nexo-design.md`](docs/accepted/nexo-design.md).
  - **The roadmap and the catalog,** in place of the features status, whose last copy is at [`de05bbd`](https://github.com/FormaUI/Nexo/blob/de05bbdf7938bf52b464959488975f8f2e51dfed/docs/features-status.md). The [roadmap](docs/roadmap.md) holds where Nexo stands and what comes next, a row for each release measured between its tags. The [catalog](docs/catalog.md) holds the feature tables, which the roadmap's header links.
  - **What 1.0 requires,** and what a change before it may do, are in [contributing](CONTRIBUTING.md#what-1-0-requires), and where each requirement stands is in the roadmap. A diagnostic no catalog of the specification holds is listed by its code in the roadmap's [outstanding work](docs/roadmap.md#outstanding-work), which the diagnostic codes' test reads, in place of the features status's temporary coverage.
  - **The check:** the gate's tests part runs `scripts/Test-DocumentStandard.ps1`, which runs Dev-Workflows' `Test-DocumentStandard` from the checkout of the release `CLAUDE.md` names, in the machine's Dev-Workflows home, cloning it there where it's missing, as CI's runner does.
  - **The README,** which both packages ship, links into Nexo at the tag of the version it ships with, `v<version>`, in place of `main`, and the link test holds it there. A relative link in it names an anchor of its own alone.
  - **The version:** the packages declare `1.0.0-preview.6`, on the maintainer's word, so the README names the tag of the release it ships in, and its changelog entry opens with the README's move. The link test reads a link at the release being made as this commit holds it until its tag is cut, and from the tag once it is.
  - **CI:** a push to `candidate` runs the parts its change reaches, counted from the newest commit it holds that the workflow passed on, in place of every part. It packs, verifies and records the packages whatever it reaches, since the release publishes them.
  - **The release workflow's jobs** end at 120 minutes, Dev-Workflows' default where `dev-workflows.json` gives no `timeoutMinutes`, in place of 60.
- **Why:**
  - Dev-Workflows `1.0.0-rc.5` holds every repository to the standard, and `1.0.0-rc.6` fixes its documents action, which GitHub failed to load.
  - Nexo's own tests check its links and examples, and its CI calls no documents action, so the gate runs the standard's check beside them, on the machine and in CI alike. A process of its own keeps the module it imports out of the gate's.
  - A registry can take an hour to list a package it accepted, which `publish-packages` waits for, so a job of 60 minutes could end a release still pushing. Leaving the timeout out no longer means GitHub's six hours, which [D99](#d99) declined.
- **Declined:**
  - Staying on `1.0.0-rc.3` until Nexo needs a later release, the maintainer's earlier word.
  - Checking the standard through Dev-Workflows' documents action in CI alone, which a push to `dev`, which runs nothing in CI, would pass unchecked.
  - Dev-Workflows checked out inside Nexo's working tree in CI, whose documents Nexo's own link test would read as Nexo's.
- **Supersedes:** in part, [D6](#d6): the document that holds the feature tables, now the catalog; [D69](#d69): the README's addresses, at the release being made; [D91](#d91) and [D92](#d92): the parts a push to `candidate` runs; [D99](#d99): the release Nexo follows, and the release jobs' timeout

<a id="d102"></a>

## D102 — The cleanup runs as a session starts, and the tooling draft is a commit

*December 25, 2026, by the maintainer · In force*

- **Kind:** Process, approved: the maintainer's word on the cleanup's first listing.
- **Decision:** A session runs Dev-Workflows' `Remove-Leftover` in Nexo as it starts, without `-WhatIf`, as [Leftovers](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/agents.md#leftovers) sets out.
  - **Its first listing,** with `-WhatIf`, found one leftover, the branch `feature/tooling-draft`, local and remote, and the cleanup removes it.
  - **The tooling draft** is commit `76ddb3f` on `dev`, which `5633f49` reverted, as the language history links it. It's where [the tooling's work](docs/roadmap.md#12-tooling-a-tolerant-reading-formatting-that-keeps-the-source-form-and-editor-support) starts.
  - **What stays:** the gate's worktree slot, `.sandbox/worktrees/gate`, locked with its reason. Nothing else in `.sandbox` needs a `.keep`.
- **Why:** Every commit on the branch is on `dev`, so the draft stays reachable without it, and the cleanup keeps no branch whose commits `dev` holds.
- **Declined:** A tag at `76ddb3f` in the branch's place, which the cleanup would never remove, since `dev` already keeps the commit.
- **Supersedes:** in part, [D48](#d48): where the draft is kept; [D85](#d85): the tooling draft's branch

<a id="d103"></a>

## D103 — Nexo's design is accepted as it stands

*December 26, 2026, by the maintainer · In force*

- **Kind:** Process, approved: the maintainer accepted the design, which Dev-Workflows' documentation standard places by the decision that accepted it.
- **Decision:** [Nexo's design](docs/accepted/nexo-design.md) is accepted as it stands, so it stays in `docs/accepted/`, where [D101](#d101) moved it. A change to how a module or the tooling is built updates it first, as Nexo's instructions have it.
- **Why:** The design describes how Nexo is built, and Nexo's instructions already make it the authority for such a change, but no decision recorded its acceptance, which the standard reads a design's place from.
- **Declined:** Moving it to `docs/proposals/` until a review, which would mark the design every change follows as awaiting a decision.

## Decisions by area

### Language contract

- [D81 — A number may be written in hexadecimal, octal or binary](#d81)
- [D77 — A property names what its receiver is, and a function does work](#d77)
- [D73 — A number and a name after it stand apart](#d73)
- [D63 — A computed name reads alike through a namespace however it is written](#d63)
- [D62 — A value of `Any` converts by the type it turns out to be](#d62)
- [D52 — A value of `Any` is one value, which may be false](#d52)
- [D51 — A malformed number is one invalid token](#d51)
- [D50 — `and` and `or` are typed where their value is used](#d50)
- [D40 — Membership and distinctness compare values of a key type alone](#d40)
- [D37 — A parameter of a type parameter takes a default every type admits](#d37)
- [D36 — Nexo's own types are named `Nexo.Number` where a registry's names are read](#d36)
- [D32 — A module's own types are named first, whatever their names](#d32)
- [D31 — A host call through a value of Any is refused as it resolves](#d31)
- [D22 — A chosen function's call reads the contract the functions share](#d22)
- [D21 — A computed name reads a type's own members](#d21)
- [D20 — Whitespace never changes an access](#d20)
- [D18 — A function is never a collection's item, value or key](#d18)
- [D16 — A bound extension reference keeps its argument kinds](#d16)
- [D15 — The codes of the new access](#d15)
- [D14 — An extension's indexers are named](#d14)
- [D13 — A member's declaration decides how it is read](#d13)
- [D12 — An access's names are read by the declarations they name](#d12)
- [D11 — The last name of the extension reference is the member](#d11)
- [D10 — Extension members are read with `:` alone](#d10)

### Runtime contract

- [D90 — What a host prepares is a manifest](#d90)
- [D88 — A host resolves its scripts once, ahead of time](#d88)
- [D87 — A host checks its modules once, ahead of time](#d87)
- [D83 — Canonical text sets a body's result apart from its locals](#d83)
- [D82 — A pending result names the reads it waits for](#d82)
- [D78 — A disposed function, a result and an error keep nothing of their evaluation](#d78)
- [D72 — A host bounds the lists Nexo's own members make](#d72)
- [D65 — Canonical text lays out the arguments after a block on lines of their own](#d65)
- [D61 — Every public operation refuses what it doesn't take](#d61)
- [D60 — Data nests at most 1,000 levels](#d60)
- [D58 — A fixed parameter is required](#d58)
- [D56 — A resolution key holds what can decide a resolution, unambiguously](#d56)
- [D54 — Only a maintained member is pending, and its result can be null](#d54)
- [D44 — A result path is checked wherever it is given](#d44)
- [D41 — A dictionary records no lineage of its entries](#d41)
- [D39 — A declaration helper writes every option it is given](#d39)
- [D38 — A parameter is required and propagates null unless it says otherwise](#d38)
- [D35 — A member selected as it is evaluated declares its value's tolerance](#d35)
- [D34 — Origins outlive a resolution made again](#d34)
- [D33 — A namespace standing alone gives the script parameter's form](#d33)
- [D30 — A host call answers its candidates](#d30)
- [D29 — A host builds module errors, and an operator has a declaration type of its own](#d29)
- [D26 — Data is read-only once it passes between Nexo and its host](#d26)
- [D17 — A set is captured wherever a list is declared](#d17)

### Both contracts

- [D71 — A value of `Any` enters a structure as its data shape alone](#d71)
- [D64 — Every string a script writes is well-formed](#d64)
- [D57 — A script nests at most 256 levels](#d57)
- [D53 — Nexo's own members answer finite numbers, and data holds each key once](#d53)
- [D49 — A host call's function arguments are kept by its host until it disposes the call](#d49)
- [D42 — Each condition has its code, and a code that is never raised retires](#d42)

### Implementation

- [D89 — Nexo's own vocabulary is checked by its tests, not as it starts](#d89)
- [D80 — A deferred access keeps the types it met most recently](#d80)
- [D79 — A copy returns a structure Nexo made of its type](#d79)
- [D59 — Resolution reads each part of a script once](#d59)
- [D55 — A compilation compiles through an evaluator of its own](#d55)
- [D43 — The error class declares the factories a host builds with alone](#d43)
- [The implementation decisions, reviewed](#implementation-decisions-reviewed)

### Process

- [D103 — Nexo's design is accepted as it stands](#d103)
- [D102 — The cleanup runs as a session starts, and the tooling draft is a commit](#d102)
- [D101 — Nexo takes Dev-Workflows 1.0.0-rc.6 and its documentation standard](#d101)
- [D100 — The `release` environment admits `main`](#d100)
- [D99 — Nexo takes Dev-Workflows 1.0.0-rc.3](#d99)
- [D98 — Nexo takes Dev-Workflows 1.0.0-rc.3, not 1.0.0-rc.2](#d98)
- [D97 — A commit's scope names an area of Nexo](#d97)
- [D96 — Nexo takes Dev-Workflows 1.0.0-preview.21](#d96)
- [D95 — Nexo takes its SDK patches through Dev Workflows' taker](#d95)
- [D94 — Nexo rolls forward to the SDK's latest patch](#d94)
- [D93 — Nexo takes Dev Workflows 1.0.0-preview.11](#d93)
- [D92 — CI runs on its occasions alone](#d92)
- [D91 — Nexo follows Dev Workflows](#d91)
- [D86 — A release publishes to npm directly](#d86)
- [D85 — Nexo releases by FormaUI Versioning's path](#d85)
- [D84 — Nexo leaves the beta for the preview](#d84)
- [D76 — An entry's kind says what a host may rely on](#d76)
- [D75 — The first release candidate is the compatibility boundary](#d75)
- [D74 — A gain is judged against the noise and by its size](#d74)
- [D70 — A history entry leads with examples of what changed](#d70)
- [D69 — The gate checks every link a document gives](#d69)
- [D68 — The embedding guide leads with code, which the gate runs](#d68)
- [D67 — 1.0 waits for five requirements, and no new feature comes before it](#d67)
- [D66 — A language version collects the changes between two releases](#d66)
- [D48 — Tooling waits for its design](#d48)
- [D28 — The npm package is `@formaui-net/nexo`](#d28)
- [D27 — Nexo enters the beta at `1.0.0-beta.1`](#d27)
- [D25 — A performance change keeps every behaviour](#d25)
- [D24 — The README's example runs as it is written](#d24)
- [D19 — The revised reading is `1.0.0-alpha.41`, definition format 38](#d19)
- [D9 — A clarification keeps the version](#d9)
- [D8 — A feature's state names its gaps](#d8)
- [D7 — A feature is dated by language version](#d7)
- [D6 — Feature status lives in the status overview](#d6)
- [D5 — A test and a rule keep the history current](#d5)
- [D4 — A history entry covers both contracts, and what breaks](#d4)
- [D3 — A change belongs to the first version whose implementation has it](#d3)
- [D2 — The history's earliest entry covers everything before `1.0.0-alpha.33`](#d2)
- [D1 — The language advances to `1.0.0-alpha.39`](#d1)
