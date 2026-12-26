# Project Context

## Project Baseline

- S.T.A.N.D.A.R.D.S. is an npm package, `@idinsight/standards` 0.15.2. Its CLI
  installs a role-based workflow into other projects: a protocol, nine role
  skills for Claude Code and Codex, and Node.js runtime tools.
- Most behavior is Markdown that agents follow. The runtime tools parse, check,
  and report saved state; they do not write handoff messages. The agent running
  a role composes each handoff message from `PROTOCOL.md` and the discovery
  helper's JSON.
- This branch, `tz6/feature-adds`, also has STANDARDS installed in itself. Its
  installed protocol, chapters, and tools are identical to the source today, and
  its skills differ only by the source's `evals/` folders.

## Stack and Tooling

- JavaScript ES modules, Node.js 22.12 or newer, pnpm 10.34.5. The only runtime
  dependency is `@clack/prompts`, used by the CLI.
- Files in `runtime/` run inside user projects with plain Node.js and may import
  neither npm packages nor anything outside `runtime/`.
- Prettier wraps Markdown at 80 columns (`make lint-markdown` rewrites files);
  CI runs markdownlint and ESLint. Docs are an Astro site in `docs/`.
- release-please writes `CHANGELOG.md` and version bumps from Conventional
  Commits.

## Structure and Boundaries

- `PROTOCOL.md` and `protocol/` — canonical workflow rules.
  `protocol/user-decisions.md` holds cycle start, sign-off, and cancellation;
  `protocol/expedited.md` holds promotion.
- `runtime/` — source of `.standards/bin/`. `lib/state.mjs` parses and validates
  `STATE.md`; `check.mjs` applies workflow rules; `invocation.mjs` with
  `lib/invocation.mjs` discovers role options; `schemas/` holds the metadata
  schema and the helper's output contract.
- `skills/<role>/` — role instructions, record templates, option metadata, and
  development-only `evals/evals.json`, which is not shipped.
- `templates/{greenfield,brownfield}/.standards/STATE.md` — the initial state,
  used by both installation and reset.
- `INSTALLER.md` and `lib/` — install, upgrade, reset, and uninstall contract
  and code.
- `docs/src/content/docs/` — user documentation. The protocol, installer, and
  template reference pages are generated from source by
  `docs/scripts/sync-reference.mjs`.
- `.standards/`, `.claude/skills/`, and `.agents/skills/` — this branch's
  installation. The request excludes them from the change.

## Nearest Analogues

- `Active Work.PendingVerificationCadence` is the closest existing field: a
  user's explicit choice, saved for one cycle by whichever role hears it. Trace
  it through the `STATE.md` shape example, **Active Work**, and **State-update
  rules** in `PROTOCOL.md`; **Start a cycle**, **Switch verification cadence**,
  **Sign off**, and **Cancel an active cycle** in `protocol/user-decisions.md`;
  `validateState` and `parseState`; both state templates; the upgrade fixtures;
  and `test/runtime.test.js`. It differs in three ways: it is required, it takes
  one of three fixed values, and Developer clears it after applying it.
- `Active Work.AuditTarget` is the closest free-text field, and shows how the
  discovery helper exposes a `STATE.md` value (`savedArgument`, with `NONE`
  meaning no value).
- `Active Work.CompletionPolicy` (commit `002319d9`, v0.10.0) is the latest
  field added to `STATE.md`. It was added as required, and every fixture was
  edited in the same commit, so the upgrade check never tested a state without
  it.

## Commands

- `pnpm test` — all tests; about 3.5 minutes. `test/packed-install.test.js`
  needs access to `registry.npmjs.org`.
- `pnpm run test:runtime` — runtime and invocation tests.
- `node --test test/state.test.js test/protocol.test.js` — state parsing and
  protocol consistency.
- `pnpm run check:release` — upgrade check. It skips itself while
  `package.json` has the same version as the latest release tag, so an ordinary
  feature branch does not exercise it. `test/release.test.js` exercises the same
  code on temporary copies.
- `make lint-js` — ESLint. It currently fails on this machine because it also
  scans the gitignored `graveyard/` folder. Linting the tracked folders passes:
  `npx eslint bin lib runtime scripts test docs/scripts docs/src`.
- `pnpm docs:build` and `pnpm docs:check-links` — documentation site; not run
  during this audit.

## Conventions and Constraints

### Rules that conflict with the request

All are in `PROTOCOL.md`:

- **Next-Role Invocation Options**: keep the base invocation unchanged; do not
  append an optional choice to it on the user's behalf; never carry a style from
  the current role into the next role automatically; for roles that keep the
  choice in conversation, use only a choice for that role still present in the
  conversation.
- **User Styles**: never infer a style from another role's selection; the
  selections of Scoper, Architect, Auditor, and Navigator last only for the
  current conversation.
- **Role Invocation Help** relies on the selector, clearing, and lock rules of
  both sections. Help must never write `STATE.md` or select a style.

### Rules that stay relevant

- **Handoff Rules** requires a message only when work moves to a different role.
  There is none for a same-role continuation, a blocking question, sign-off
  readiness, a terminal state, or Navigator, and none when the same user
  instruction already invoked the next role.
- The message has fixed parts to preserve: the active client's syntax, recovery
  wording, the independent-chat prefix for Tester and Reviewer, and the review
  kind.
- Navigator persists nothing, so it cannot save a choice in `STATE.md`.
- Developer locks its style, including `NONE`, at first plan approval for the
  rest of the cycle. Revision, recovery, and promotion do not unlock it.
- A style file belongs to one role. The same name in two role folders means two
  different files, and either folder may lack it.

### Compatibility

- An upgrade within a major version must leave `STATE.md` byte for byte
  unchanged, and the new `check.mjs` must report no problem afterwards
  (`scripts/check-release.mjs`).
- `INSTALLER.md` says missing required fields are "not permission to add
  inferred defaults", and that a record-format change which existing files would
  no longer pass is a major change.
- The installer calls `validateState` before upgrading, so a new required field
  would block the upgrade of every existing project. `test/release.test.js`
  tests for exactly this failure.
- Today's parser ignores unknown `Active Work` fields, so an older tool accepts
  a state that has an extra one.

### Consistency tests

- `test/protocol.test.js` checks shared vocabulary, chapter references, and that
  no heading repeats across the protocol and its chapters.
- `test/state.test.js` pins the exact list of upgrade fixtures.

## Relevant Existing Behavior

### STATE.md

- `field()` in `runtime/lib/state.mjs` requires exactly one nonempty value, and
  every `Active Work` field is required today. There is no optional-field
  pattern to reuse.
- `validateState` rejects a non-`NONE` cadence when no cycle is active or the
  cycle has ended. Sign-off and cancellation otherwise keep `Active Work` as
  history, so a field is cleared only where a rule says so.
- Callers of `validateState`: the installer, `check.mjs`, `cycle.mjs`,
  `artifact.mjs`, and the discovery helper. The stop hook runs `check`.
- A blocked standalone Documenter request already keeps an explicit user style
  as text in `PendingCycleRequest` or `Active Work.Request`
  (`protocol/user-decisions.md`, **Standalone Documenter entry**).

### Where each role keeps its style today

| Role                                    | Saved in                                     | Lock           |
| --------------------------------------- | -------------------------------------------- | -------------- |
| Scoper, Architect, Auditor, Navigator   | Conversation only                            | None           |
| Developer                               | Development plan, `User Style`               | First approval |
| Tester, Documenter, Synchronizer        | Own cycle record, `User Style`               | None           |
| Reviewer                                | Each review report separately, `User Style`  | None           |

### What the discovery helper reports

- For the role it is asked about: available styles with the exact `selector` to
  type, `savedValue`, `selected`, and `locked`. It has no notion of a style
  chosen for the cycle.
- **Before a role's record exists**, `savedValue` and `selected` are `unknown`
  and `complete` is `false`. For Developer, `locked` is also `unknown`. This is
  the state at every first handoff to Developer, Tester, Reviewer, Documenter,
  and Synchronizer. A damaged record gives the same `unknown` status; only the
  free-text reason differs. `test/invocation.test.js` pins this ("missing
  records never apply defaults or unlock styles").
- The protocol currently treats an unknown lock as unresolved: such styles may
  be named but not presented as selectable. Read literally, that rule would
  exclude the first Architect-to-Developer handoff, which is the example given
  in issue 112.
- The selector for one style can differ by role. `<formal>.md` is typed as
  `<formal>` for a conversation-only role and as `<formal>.md` for a role with a
  record; `team | compact.md` works only for conversation-only roles. With both
  `tony.md` and `tony.md.md` present, only full or unambiguous names resolve.
- Style metadata accepts only a record or conversation source for
  `userStyles.savedValue`. The workflow facts that metadata may read are a fixed
  list in `invocation-metadata.schema.json`.

### Text that states the current rules

- Skills: the style paragraph in each `skills/<role>/SKILL.md`; Scoper,
  Architect, Auditor, and Navigator say the user names the style again.
  Templates of Developer, Tester, Reviewer, and Synchronizer say to set
  `User Style` from the user's explicit selection.
- Docs: `concepts/states-and-handoffs.md`, `reference/runtime-files.md`,
  `guides/resuming-work.md`, `guides/overview.md`,
  `guides/writing-user-styles.md`, `faq.md`, and the pages in `roles/`; also
  `README.md` and `runtime/schemas/invocation-metadata.md`.

## Testing and Verification Baseline

- On this branch, 384 of 385 tests passed in one run. The remaining one,
  `test/packed-install.test.js`, failed only because the sandbox blocked the npm
  registry, and passed when rerun with access.
- Tests cover parsing, checks, and discovery output. No automated test covers
  the wording of a handoff message; that is agent behavior, covered only by role
  evals.
- Evals that touch this behavior: Tester 39 (the Reviewer handoff keeps the
  style saved in the matching report), Scoper 24 (a style requested for
  Documenter is not applied to Scoper), Documenter 15 (no preferences imported
  from Developer's style of the same name), and Developer 71 (help shows the
  locked style). No case covers carrying a style across roles.
- Running role evals makes paid model calls. The harness is a local, gitignored
  archive; `evals/README.md` describes it.

## Known Unknowns

These are open points of intent, not missing facts about the project. They
belong to Scoper or Architect and do not block scoping.

- Whether a saved `User Style: NONE` counts as "already has a saved style". A
  record holds `NONE` both by default and after an explicit choice, and the two
  cannot be told apart.
- Whether a style the user names for one specific role, as in Scoper eval 24,
  also becomes the cycle's choice.
- What happens to a choice made in Navigator, which cannot save it, or in a
  message that invokes two roles at once, which produces no handoff message.

## Evidence

- `PROTOCOL.md`, `protocol/*.md`, `INSTALLER.md` — rules quoted above.
- `runtime/lib/state.mjs`, `runtime/lib/invocation.mjs`, `runtime/check.mjs`,
  `runtime/schemas/` — parsing, discovery, and output contract.
- `node .standards/bin/invocation.mjs <role> --client claude --json`, run for
  all nine roles in this cycle — missing-record behavior.
- A throwaway copy of `.standards/` — an unknown field is accepted, and a
  missing required field is rejected.
- `scripts/check-release.mjs`, `test/release.test.js`, `test/fixtures/upgrade/`,
  and commit `002319d9` — upgrade behavior and precedent.
- `skills/*/SKILL.md`, `skills/*/template.md`, `skills/*/evals/evals.json`,
  `docs/src/content/docs/` — statements of the current rules.
- <https://github.com/IDinsight/standards/issues/112> and issue 111 — source of
  the request and its excluded neighbor.
