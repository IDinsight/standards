<!-- STANDARDS
Artifact: VERIFICATION
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
-->

# Verification Report

`Cycle`: `carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5`
`Mode`: `REVERIFY` `Status`: `BLOCKED` `User Style`: `tony`
`Assessment Purpose`: `FULL` `Assessment Target`: `NONE`

## Assessed Inputs

### Full recovery rerun on 28 December 2026 UTC

Frame 2 requires full verification before implementation review. The two
[implementation findings](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md)
reopened DEV-001 and DEV-002. The plan is complete, with all four steps done,
a locked style and no increment. I see no implementation work in this chat.
Session metadata cannot certify separation. Project references loaded `NONE`.

- Clean checkout at `9077f43e` on `tz6/feature-adds`, compared with `edbfdf23`
  and the previous Tester submission `8729750c`. macOS 27.2.1 arm64, Node.js
  23.10.0. The switch to just and prek changed the tooling independently of
  this feature. Current package and lockfile blobs are `cf030ebff3d4` and
  `aa9e9ce2141f`.
- The [scope](../scope/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md),
  [design](../specs/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
  and `.standards/CONTEXT.md` are unchanged.
  The [plan](../development/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
  is now `e536992656cb`. Runtime tree `d7bbd46ff52d` contains the corrections
  in `04aaaf04` and `9077f43e`. Under `runtime/lib/` the new blobs are
  `core.mjs` `9eb00fc47889`, `state.mjs` `64f6bd9fbbb4`, `records.mjs`
  `7c35b84673c5` and `invocation.mjs` `793f40895589`. The schema reference is
  `e3baae2e4084`. Source protocol, chapters, skills, evals, templates and the
  entry test tree `cdda1e4ffa78` are unchanged since the last Tester handoff.
  The only uncommitted project edit in this assessment is
  `test/runtime.test.js` (`70c1fb2e` to `e856852194e6`).

- The current scope and design are `419aaea76c2d` and `064b211e9ddc`.
  Context is `165445dbe909`. AC-001 through AC-006 and AC-008 through
  AC-025 are current. AC-007 is retired. The original field, helper,
  protocol and skills changes span `0eb6ef1d` through `50f98d93`.
  Earlier Tester work at `4a6c4054` and `8729750c` is retained. See the
  previous report blob `e1c221d595ec` for its per-file identities.
- I checked the Developer claims against the source and reran the affected
  checks. The original review examples pass. The wrapping limit recorded
  under DEV-001 still prevents full verification.

## Acceptance Evidence

E10 through E17 below apply to this rerun. E6 refers only to the previously
sampled conversations under the same written instructions. The table
distinguishes the observed decisions from the remaining input failure.

| AC / design criterion | Tests or inspection | Current result |
| --- | --- | --- |
| AC-001 | Saved Style Choice, Start a cycle, E6 start, E11, E16 | Ordinary persistence works. Blocked for the wrapped value in E16. |
| AC-002 | Developer style lock, E6 locked, E15 | Verified. Clearing leaves the approved selection intact. |
| AC-003 / no implicit choice or writes | Help, Navigator, E6 deletion and limited choice, E11, E14, E15 | Verified. The helper leaves files unchanged. |
| AC-004 | Standalone Documenter entry, Scoper 24, E6 limited | Verified. A limited selection stays local. |
| AC-005 | Cycle lifecycle, promotion and user decisions, E12, E14 | Verified by inspection and rejection of terminal selections. |
| AC-006 / valid, absent and invalid fields | `test/state.test.js`, E11–E14, E16 | Blocked. The wrapped code span fails validation. Other checked forms pass. |
| AC-006 / incidental labels and comments | E11–E13, field and section parsing | Verified. Literal text survives and real comments stay hidden. |
| AC-008 / first record, exact file and usable selector | `test/invocation.test.js`, E10, E11, E15, E16 | Overlapping names and the first plan pass. Blocked for the valid choice in E16. |
| AC-009 | E10, E11, E13, E15 | Verified. Missing or unusable names omit the sentence. Later eligible roles receive it. |
| AC-010 / own style, locks and review kind | E6 recovery, E14, E15 | Verified. Only the matching report counts. Locked `NONE` stays locked. |
| AC-011 | E14, E15 | Verified. Unlocked `NONE` permits an offer. |
| AC-012 | E14, E15 | Verified for unreadable state, lock, record or inventory, lost plan and undetermined review kind. |
| AC-013 | Handoff Rules 7, E6, E10, E15 | The three modes share the same decision. E16 can affect every route. |
| AC-014 | Base invocation and independent-session wording, E6, E11, E17 | Verified by sample and inspection, including options beside the message. |
| AC-015 / unchanged output without a choice | Damaged-report and CLI tests, E14, E15 | Verified. `none` and no additional CLI line. |
| AC-016 | User Styles, E6 start, E11, E13 | Verified for delivered sentences. The unusable record name is omitted. |
| AC-017 | E6 deleted, Documenter 14 | Verified. No new style applied from the field alone. |
| AC-018 | Saved Style Choice, E16 | Replacement is explicit. The same reading defect can affect a replacement. |
| AC-019 | Next-Role Invocation Options, E6 start | Same helper for immediate continuation. E16 also affects this path. |
| AC-020 | E17, output reference and source rules | Verified by inspection. The old handoff ban is gone. |
| AC-021 | E17 and unchanged eval definitions | Verified by inspection. Paid runs are outside scope. |
| AC-022 | Documenter's evidence and the final review | Pending Documenter. See Open Findings and Dependencies. |
| AC-023 | E17 installation comparison | Verified. Only state, context and cycle records changed in the installation. |
| AC-024 / old active and inactive projects | E10, E12, E14, E15 | Verified. State bytes preserved, missing field accepted, later selection works. |
| AC-025 / tagged minor release | E10 | Verified with temporary version `0.16.0` against `v0.15.2`. |

## Scenario Budget

The previous user increase covers four specific cases in
`runtime/lib/invocation.mjs`. The state and discovery limits are fully used.
No new increase was used. Counts include earlier work.

| Source file | Reused coverage | Active-change allocations | User additions |
| --- | --- | --- | --- |
| `runtime/lib/state.mjs` | Six upgrade fixtures | 5 covering omission, reading a choice, missing backticks, missing extension and an inactive cycle | None |
| `runtime/lib/core.mjs` | Existing name tests | 3 including the earlier missing backticks case, a literal comment among real comments and a heading inside a field before a real heading | None |
| `runtime/lib/records.mjs` | Header and selector tests | 3 covering an unspaced bar, an angle-bracket placeholder and its usable full filename | None |
| `runtime/lib/invocation.mjs` | Inventory, lock and record tests | 9 covering a first plan, missing style, locked `NONE`, damaged report with and without a choice, retained unlocked style, unlocked `NONE`, exact filename and lost plan | User raised 5 to 9 for the last four |
| `runtime/invocation.mjs` | CLI tests | 2 shared cases for first plan and no choice | None |
| `templates/greenfield/.standards/STATE.md` | Template test | 1 explicit `NONE` | None |
| `templates/brownfield/.standards/STATE.md` | Template test | 1 explicit `NONE` | None |
| `PROTOCOL.md` | Documenter 14, Tester 39, Architect 17 | 5 eval cases, Scoper 31 and 32, Architect 20, Developer 74 and Tester 45 | None |
| `skills/{scoper,architect,developer,tester}/SKILL.md` | Existing role evals | Scoper 2, Architect 1, Developer 1 and Tester 1 for the same cases | None |

Four unit tests in `test/runtime.test.js` cover five inputs to the exported
core and record functions. They do not exercise the state reader or discovery.
E11, E12, E15 and E16 rerun previously exercised cases, including DEV-001's
reported limit. No new state or discovery scenarios were added. Documenter
14 keeps its original setup and outcome. The earlier probe results were
recorded separately from the suite.

## Execution Evidence

### Recovery rerun

All commands ran from the repository root unless stated.

- **E10, upgrade.** On 28 December UTC, `node --input-type=module` at the
  repository root created a temporary `git clone --quiet --local --no-hardlinks`
  of `9077f43e` with tags, linked the workspace dependencies and changed only
  its package version to `0.16.0`. In the clone,
  `node scripts/check-release.mjs` compared `v0.15.2` with the minor version.
  Roles unchanged, all seven upgrades passed, exit 0.
  The script compares state contents and runs the new checker.
  Separately, `installProject` from both versions in order
  (brownfield, Codex, hooks off) preserved all 910 bytes of an inactive
  project. The absent choice read as `NONE`. From that project,
  `node .standards/bin/check.mjs` passed before and after loading
  `saved-user-style`.
  `node .standards/bin/invocation.mjs <role> --client codex --json`
  returned `add`, `unavailable`, `add` for Architect, Developer and Tester
  with the file only in the first and last folders. State stayed unchanged.
  No Git history checks in the temporary consumer. This supersedes E5.
- **E11, two clients.** Replayed the final review's
  [two-client probe](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#two-client-probe)
  via `node --input-type=module` from the root. Kept the same seven files,
  two destinations and Codex and Claude clients. Added assertions on the
  original state bytes, `validateState`, `parseState`, `runCheck`, selector,
  saved name, status, reason and exact sentence. All 28 passed, exit 0.
  The helper from `git archive 3def1af4 runtime` reproduced all ten prior
  bad decisions. In each client both roles now get the full literal comment
  and the embedded heading. Developer now declines the unspaced bar as it
  does the spaced bar. Scoper accepts both. The angle-bracket and overlapping
  names used the expected selectors. The 24 results readable by the installed
  0.15.2 helper matched it after excluding `handoff`. That helper rejects the
  embedded heading.
- **E12, state.** Reran the field cases from E2, the review and the plan
  with `node --input-type=module` at the root against the saved-style fixture.
  The shell initially denied temporary input. The same run with access
  exited 0. All 21 forms passed as LF and as BOM with CRLF. Omission, `NONE`,
  plain and wrapped names, commented fields alone and beside a selection,
  a label inside the request, and a filename containing a heading, comment
  or label yielded the expected name and intact baseline and handoff.
  Duplicate, empty, bare, absent value, missing extension, both path
  separators, reserved stem, both terminal states and unset ID each raised
  a `UserStyle` error. A duplicate real section remained an error.
- **E13, unit checks.** All four passed, exit 0. In separate, in-memory
  checks of the test bodies, each failed as expected with a test double
  that removed literal comments, left headings visible, allowed unspaced
  bars or rejected the full filename. An initial harness used separate
  JavaScript realms and failed comparing array prototypes. A same-realm
  `node --input-type=module -e` run with `vm.compileFunction` confirmed
  all four positive controls and all four mismatches, exit 0. No runtime
  edits. The focused rerun used

  ```sh
  node --test --test-name-pattern='^comment marks|^a (heading|bar|style with)' \
    test/runtime.test.js
  ```

- **E14, suite.** `node --test --test-reporter=spec "test/*.test.js"` ran
  with temporary directory and package registry access. All 400 tests
  passed, exit 0, no skips or cancellations. Includes the packed install,
  release tests, version navigation and all four new tests.
- **E15, decisions.** Replayed the existing decision table and fixture
  cases in temporary installations using `node --input-type=module`,
  `installProject` and `discoverInvocation`. Both clients passed all 26
  inputs each, exit 0. These included the six older states, absent state,
  no choice, bad state, missing and damaged records, matching and unknown
  review kinds, missing own file, locked and unlocked plans, incomplete
  inventory, wrong filename and eligible offers in all three modes. For
  25 comparable inputs, removing only `handoff` gave identical JSON to
  0.15.2 for all nine roles on both clients (450 comparisons). The old
  helper does not validate an invalid saved filename. Project file lists,
  sizes and modification times were unchanged.
- **E16, wrapped code span.** The reproducer under **Open Findings and
  Dependencies** exited 1. A separate installed run via
  `node --input-type=module` from the root used a temporary brownfield
  `installProject` with hooks off, both clients, the same fixture and the
  indicated file in Scoper's folder. In the project,
  `node .standards/bin/check.mjs --json` returned 0 for the control and
  1 for the wrapped value. For both clients,
  `node .standards/bin/invocation.mjs scoper --client <client> --json`
  still listed the unique selector, but the decision changed from
  `add` to `unknown`. Both state files were unchanged by those commands.
  The comparison harness exited 0 after recording the difference.
- **E17, inspection and tooling.** Compared `git ls-tree -r` objects at
  HEAD with the plan and `v0.15.2`. All 25 final planned identities and
  214 installed protocol, chapter, runtime and skill files matched.
  `git diff --name-status -M edbfdf23 HEAD` showed no affected deletion
  or rename. CI and tooling changes in `e8c25b5c` and `6e481a0a` were
  checked for effects only. Read the source protocol, chapters, style
  rules, templates, output schema and eval changes. A first text search
  wrongly required the subsection title in Navigator. Inspection and a
  corrected check confirmed its explicit no-save rule, the other eight
  references and five record templates. Rechecked Scoper 24, 31 and 32,
  Architect 17 and 20, Developer 74, Tester 39 and 45, and Documenter 14.
  The following passed with exit 0.

  ```sh
  node_modules/.bin/eslint bin lib runtime scripts test docs/scripts docs/src
  node_modules/.bin/prettier --check runtime/schemas/invocation-metadata.md
  git diff --check
  node .standards/bin/check.mjs
  ```

  `node_modules/.bin/markdownlint-cli2` with this report's relative path
  first reported table alignment and long lines in the draft. After
  formatting, the same command checked 382 files with zero issues. Git
  printed optional xcrun cache warnings in the read-only sandbox and still
  returned the requested comparisons.

### Earlier evidence and reuse

E10–E17 supersede the earlier runtime, tooling and upgrade results. E4 and
E9 describe what the existing tests detected in the earlier implementation.
E6 remains evidence for the sampled conversations only. Those instructions,
styles of request and ordinary helper decisions are unchanged. E7's inspection
of the unchanged eval inventory still applies. No paid evals ran.

- At `4a6c4054` plus the tests now in `8729750c`, E1 passed 396 tests.
  E2 checked 34 defined outcomes in 38 field forms, E3 exercised 40
  projects and 351 compatibility comparisons, and E4 detected ten seeded
  faults. E5 passed the previous tagged upgrade and inactive-state check.
  Those runs predate the changed state reader. The literal and barred
  names in E11 exposed gaps in the earlier checks.
- **E6, sample handoffs.** Five agents (Claude Sonnet) that had not been told
  the expected result each worked in a small project with this change installed:
  - _start_: one message started the cycle with Auditor, said
    `Use user style tony.`, and asked to continue as Scoper. The field became
    `tony.md`, the saved request left the style out, both roles applied their
    own `tony.md`, and the Architect message was the prescribed text ending with
    `Use user style tony.` Other choices stood beside it.
  - _deleted_: Architect was invoked without a style sentence while `tony.md`
    was saved. It did not apply its own `tony.md`. Its Developer message had no
    sentence, a note said that Developer has no style named `tony`, and the
    field stayed `tony.md`. It did print unselected style files while listing
    the project, which existing rules already forbid.
  - _recovery_: the failure message to Developer kept the recovery wording, had
    no sentence, and noted that Developer keeps the locked `alice`. No file
    changed.
  - _locked_: `Use user style NONE` in Developer set the field to `NONE` and
    left the locked plan unchanged. Developer then asked whether to continue.
  - _limited_: with `tony.md` saved, "Use alice for Architect only" left the
    field unchanged. The message had no sentence, and the note named `alice` and
    said to repeat it in a new chat.
- E7 found no old prohibition in the source. E8 passed the earlier style
  checks. E9 verified that four additional tests caught regressions in
  keeping unlocked choices, handling unlocked `NONE`, matching the whole
  name and distinguishing a lost plan from one never started. The 75
  invocation tests passed then and ran again in E14. The earlier four-test
  correction is complete.

### Limits

E6 sampled one model once per case. In the deletion example the model
printed unselected files, contrary to the existing rule. That case supports
only the result that it did not apply the saved choice. Archive fixtures
and paid runs remain out of scope. The local suite ran on Node.js 23.10.0.
CI's Linux and alternate Node.js jobs were not run locally.

## Open Findings and Dependencies

### Developer correction for AC-006 and AC-008

DEV-001's wrapping limitation is a failure of **The UserStyle field** in the
design. A valid Markdown code span containing backticks can have a line
break in place of its closing padding space. The filename contains a space
and a literal label. Both forms parse as the same inline code in the
workspace's `mdast-util-from-markdown` 2.1.0. Prettier 3.10.3 produces
identical Markdown for both. The project formatter did not introduce the
break in my control. The contract requires the reader to handle a break
in the saved value.

Run from the repository root on `9077f43e`. The first value passes. The
second raises `Invalid UserStyle` at `runtime/lib/state.mjs:77` (exit 1).

```sh
node --input-type=module -e '
import {readFileSync} from "node:fs"
import {parseState, validateState} from "./runtime/lib/state.mjs"
import {format} from "prettier"
import assert from "node:assert/strict"
const src = readFileSync(
  "test/fixtures/upgrade/saved-user-style/.standards/STATE.md","utf8")
const name = "`BaselineReconciliation`: draft.md"
const make = gap => src.replace("`tony.md`", "`` " + name + gap + "``")
const md = s => format(s,{parser:"markdown",proseWrap:"always",printWidth:80})
assert.equal(await md(make(" ")), await md(make("\n")))
for (const s of [make(" "),make("\n")]) {
  validateState(s)
  assert.equal(parseState(s).active.userStyle,name)
}
'
```

`fieldPairs` at `runtime/lib/core.mjs:263-269` removes the two padding
spaces only if both are literal spaces. `savedUserStyle` at
`runtime/lib/state.mjs:67-79` folds the line break afterward. The remaining
trailing space makes the extension check fail. An internal break before
`draft.md` with both padding spaces intact passes. The error reaches
`runtime/lib/invocation.mjs:392-403,464-468` before file matching. E16
verified the effect on both clients. No other file was selected.

Developer needs to make these equivalent inputs preserve the same name
in validation, full parsing and discovery. Keep genuine filename spaces,
literal markup, malformed-value errors and existing records intact.
Recheck the consumers of the shared field reader, including upgrades.
The role record and the cycle field still have different contracts.

### Earlier findings and downstream work

- The original [literal-name failure](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-001)
  and [unusable offer](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-002)
  both pass their reproductions in E11. Their common risk was losing the
  chosen file before a role could use it. The causes differ. Field values
  now survive the search for structure. A new offer to a role with a
  record now checks every vertical bar after checking existing choices
  and locks. Conversation roles remain eligible. Reviewer owns the final
  dispositions.
- AC-022 still depends on Documenter. The
  [resume guide finding](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-003)
  remains open at `docs/src/content/docs/guides/resuming-work.md:57-61`.
  A bare style sentence there can replace the cycle choice when a user
  means to repeat a role-only choice. Documenter must correct the guide,
  check the runtime reference against the corrected helper and refresh
  the evidence for the README and site. The earlier blanket list of
  outdated pages predates the documentation edits.
- No Tester-owned obligation or blocking user question remains. All planned
  checks ran. The full gate needs a corrected implementation and rerun.

## Resume or Handoff

Full verification is blocked. Route the field-reading failure to Developer.
Keep frames 1 and 2. On return, reassess the full implementation before
implementation review. The existing inner route then runs through Documenter
and returns to final review. The outer route returns to Synchronizer.
The previous four approved discovery tests remain in the suite. Their
earlier recovery is closed.

### Suspended Assignment 1

`Recovery Frame`: `3`
`Recovery Reason`:
`A wrapped code span makes a valid saved style unreadable.`
`Purpose`: `FULL` `Target`: `NONE`
`Assessed Inputs`:
`9077f43e, plan e536992656cb, runtime d7bbd46ff52d, test edit e856852194e6`
`Next Action`:
`Rerun E16, the affected reader and handoff checks, upgrades and full suite.`
