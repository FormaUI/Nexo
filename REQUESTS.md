# Requests

[Roadmap](docs/roadmap.md) · [Changelog](CHANGELOG.md) · [Decisions](DECISIONS.md)

Each request Nexo files with another project, or answers for one, under Nexo's own number: what it needs, its status and target, how it's known to be done, and the release that answered it, as [Dev-Workflows' requests](https://github.com/AlonSoft-net/Dev-Workflows/blob/v1.0.0-rc.6/docs/requests.md) set out.

Two are planned for Dev-Workflows `1.0.0-rc.7`. DOMQL's needs during its migration to Nexo were met by language `1.0.0-beta.2` and `1.0.0-beta.3`, as [D29](DECISIONS.md#d29) and [D30](DECISIONS.md#d30) record.

<a id="r1"></a>

## R1. `Measure-WorkTime` measures a take made in one commit

*Planned · Dev-Workflows `1.0.0-rc.7`*

- **Need** — `Measure-WorkTime` gives the model time a piece of work took where it lands as one commit, as a take of a release does. It reads the work's commits alone, so a one-commit take measures 0.3 h however long its work ran: Nexo's rc.6 take, `45092cd`, and DOMQL's and DOMQL.NET's each measure 0.3 h, where each took hours of preparation, review and gating before its commit.
- **Current workaround** — The take's row in the [roadmap](docs/roadmap.md#progress) gives what `Measure-WorkTime` measures over the commits around the take, which understates it.
- **Related record** — Dev-Workflows' request 37, planned for its `1.0.0-rc.7`; [D101](DECISIONS.md#d101), the take.
- **Acceptance** — A take made on a branch of its own measures from where that branch started, as Dev-Workflows' request 37 scopes it: a branch made within the hour before its first commit counts from the commit it was made from.

<a id="r2"></a>

## R2. The tooling checks every link a project's documents give

*Planned · Dev-Workflows `1.0.0-rc.7`*

- **Need** — The tooling checks the links `Test-DocumentLink` leaves alone: a link into Dev-Workflows, at the release the project follows, with each action a workflow calls pinned to that release's tag's commit. Nexo keeps a check of its own for them, `tests/DocumentLinks.test.js`, which checks its own links too, beside the tooling's.
- **Current workaround** — `tests/DocumentLinks.test.js` checks them, and Nexo's own links with them.
- **Related record** — Dev-Workflows' request 38, planned for its `1.0.0-rc.7`; [D101](DECISIONS.md#d101), the take whose gate runs it.
- **Acceptance** — Nexo's gate checks every link its documents give through the tooling, and `tests/DocumentLinks.test.js` holds no link check of its own.
