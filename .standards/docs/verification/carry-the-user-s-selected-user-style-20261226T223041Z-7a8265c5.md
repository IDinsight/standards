<!-- STANDARDS
Artifact: VERIFICATION
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
-->

# Verification Report

`Cycle`: `carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5`
`Mode`: `REVERIFY` `Status`: `BLOCKED` `User Style`: `tony`
`Assessment Purpose`: `FULL` `Assessment Target`: `NONE`

## Assessed Inputs

Restored Suspended Assignment 1 on 28 December 2026 UTC. Developer
returned the prior frame 3 to full verification within frame 2. The
[plan](../development/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
is complete at `03be1d16336a`, with DEV-001 through DEV-004 done, locked
style, `AFTER_IMPLEMENTATION` and no increment. The E16 failure is fixed.
The same reader can still change the selected file (E19).

- The [scope](../scope/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
  `419aaea76c2d`, [design](../specs/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
  `064b211e9ddc` and Auditor's `.standards/CONTEXT.md` `165445dbe909`
  are unchanged. AC-001 through AC-006 and AC-008 through AC-025 are
  current. AC-007 is retired. Project references loaded `NONE`.
- Clean `tz6/feature-adds` at `89d11b1b` on entry. Baseline `edbfdf23`.
  The feature spans `0eb6ef1d` through `50f98d93` and the runtime fixes
  in `04aaaf04`, `9077f43e` and `89d11b1b`. The previous Tester report
  and tests were committed in `244c01d3`. The tooling and publishing
  changes in `e8c25b5c` and `6e481a0a` are separate. The current scripts
  and CI use just and pnpm. Package and lockfile blobs are `cf030ebff3d4`
  and `aa9e9ce2141f`. Local macOS 27.2.1 arm64, Node.js 23.10.0.
- Compared with the last assessment, runtime tree `5fb5654adb50` changes
  only `runtime/lib/core.mjs` `d2766ae8d861` and `runtime/lib/state.mjs`
  `f1c0b9c3ffdb`. Records `7c35b84673c5` and discovery `793f40895589`
  under `runtime/lib/` remain the same. The entry test tree `c91aa3362b9b`
  includes the previous test edit unchanged. This run changed only
  `test/runtime.test.js` from `e856852194e6` to `36f1ba5579fd` outside
  the verification and coordination records.
- No Developer implementation history is visible in this conversation.
  Session metadata cannot certify separation. I assessed the checked-out
  code and persisted evidence independently. The installed checker passed
  at entry.

## Acceptance Evidence

E18–E25 cover the current checkout. E6 supplies the earlier samples of
agent behavior. See **Earlier evidence and reuse** for their limits.

| AC / design criterion | Tests or inspection | Current result |
| --- | --- | --- |
| AC-001 | Saved Style Choice, Start a cycle, E6 start, E18–E20 | Ordinary persistence works. Blocked when wrapping changes the choice. |
| AC-002 | Developer style lock, E6 locked, E23 | Verified. Clearing preserves the approved style. |
| AC-003 / no implicit choice or writes | Help, Navigator, E6, E19, E23, E24 | Verified. Discovery leaves files unchanged. |
| AC-004 | Standalone Documenter entry, Scoper 24, E6 limited | Verified. A limited selection stays local. |
| AC-005 | Cycle lifecycle, promotion and user decisions, E22, E24 | Verified by inspection and rejection of terminal choices. |
| AC-006 / valid, absent and invalid fields | `test/state.test.js`, E18–E20, E22, E24 | Blocked. Validation accepts the wrapped choice but full parsing loses a space. Absent and malformed cases pass. |
| AC-006 / incidental labels and comments | E18, E22–E24 | Verified. Labels in values and comments do not define fields. |
| AC-008 / first record, exact file and usable selector | `test/invocation.test.js`, E18–E20, E23, E24 | First plan and overlapping names pass. The exact file fails in E19. |
| AC-009 | E19, E21, E23 | Missing and unusable names normally omit the sentence. The lookup can use the wrong name after a break. |
| AC-010 / own style, locks and review kind | E6 recovery, E23, E24 | Verified. Only the matching report counts. Locked `NONE` remains locked. |
| AC-011 | E23, E24 | Verified. Unlocked `NONE` permits an offer. |
| AC-012 | E23, E24 | Verified for unreadable state, lock, record or inventory, lost plan and unknown review kind. |
| AC-013 | Handoff Rules 7, E6, E19, E23 | The three modes share the same decision. E19 can affect all routes. |
| AC-014 | Base invocation and independent-session wording, E6, E25 | Verified by sample and inspection, including options beside the message. |
| AC-015 / unchanged output without a choice | Damaged-report and CLI tests, E23, E24 | Verified. `none`, unchanged other output and no extra CLI line. |
| AC-016 | User Styles, E6 start, E19, E23 | Explicit use verified. The wrong offer can direct a recipient to another file. |
| AC-017 | E6 deleted, Documenter 14 | Verified. No new style applied from the field alone. |
| AC-018 | Saved Style Choice, E19 | Explicit replacement is specified. A wrapped replacement has the same risk. |
| AC-019 | Next-Role Invocation Options, E6 start, E19 | Immediate continuations use the same helper and share the risk. |
| AC-020 | E25, output reference and source rules | Verified by inspection. The old handoff ban is gone. |
| AC-021 | E25 and unchanged eval definitions | Verified by inspection. Paid runs are outside scope. |
| AC-022 | Documenter's evidence and final review | Pending Documenter. See Open Findings and Dependencies. |
| AC-023 | E25 installation comparison | Verified. Only state, context and cycle records changed in the installation. |
| AC-024 / old active and inactive projects | E21–E24 | Verified. State bytes preserved, missing field accepted, later selection works. |
| AC-025 / tagged minor release | E21 | Verified with temporary version `0.16.0` against `v0.15.2`. |

## Scenario Budget

The previous user increase covers four specific cases in
`runtime/lib/invocation.mjs`. Core, state and discovery have reached their
limits. Counts include earlier work. No new increase was needed.

| Source file | Reused coverage | Active-change allocations | User additions |
| --- | --- | --- | --- |
| `runtime/lib/state.mjs` | Six upgrade fixtures | 5 covering omission, reading a choice, missing backticks, missing extension and an inactive cycle | None |
| `runtime/lib/core.mjs` | Existing name tests | 5 covering missing backticks, a literal comment, a heading inside a field, a wrapped padded filename with two internal spaces and a blank line within a value | None |
| `runtime/lib/records.mjs` | Header and selector tests | 3 covering an unspaced bar, an angle-bracket placeholder and its usable full filename | None |
| `runtime/lib/invocation.mjs` | Inventory, lock and record tests | 9 covering a first plan, missing style, locked `NONE`, damaged report with and without a choice, retained unlocked style, unlocked `NONE`, exact filename and lost plan | User raised 5 to 9 for the last four |
| `runtime/invocation.mjs` | CLI tests | 2 shared cases for first plan and no choice | None |
| `templates/greenfield/.standards/STATE.md` | Template test | 1 explicit `NONE` | None |
| `templates/brownfield/.standards/STATE.md` | Template test | 1 explicit `NONE` | None |
| `PROTOCOL.md` | Documenter 14, Tester 39, Architect 17 | 5 eval cases, Scoper 31 and 32, Architect 20, Developer 74 and Tester 45 | None |
| `skills/{scoper,architect,developer,tester}/SKILL.md` | Existing role evals | Scoper 2, Architect 1, Developer 1 and Tester 1 for the same cases | None |

Allocated the last two core scenarios before adding the tests. Both
exercise only exported core helpers. One input combines CRLF padding with
two spaces inside a filename. The second checks a blank line. E18–E19
revisit the earlier reproducer and DEV-001's two-space name with the
break at either space. E22–E23 replay existing field and discovery
checks. No new state or discovery tests. Documenter 14 keeps its original
setup and outcome. All earlier allocations remain in the totals.

## Execution Evidence

### Resumed checks at `89d11b1b` on 28 December 2026 UTC

Commands ran at the repository root on the inputs above unless noted.
Inline probes used `node --input-type=module -e` with local inputs.

- **E18, original failure.** Replayed E16 verbatim from report blob
  `8fac778c55cd` with `node --input-type=module -e`. Both forms passed
  validation and returned the same filename, exit 0. In a temporary
  brownfield installation with both clients and hooks off, both values
  passed the installed checker. Both clients returned `add` with the full
  literal label. Folding before removing padding fixed that failure.
- **E19, adjacent space.** The new reproducer below exited 1. In the same
  temporary project, Scoper had both `my  style.md` and `my style.md`.
  From the project, `node .standards/bin/check.mjs --json` exited 0 for
  all six forms including E18. Both clients ran
  `node .standards/bin/invocation.mjs scoper --client <client> --json`
  with `codex` and `claude`. Ten of twelve decisions were correct. For
  a line break followed by a space, both offered the wrong file. Two
  spaces survived both the reverse ordering and Prettier's formatting.
  The commands left the bytes unchanged. The comparison harness
  (`node --input-type=module -e`, `installProject`) exited 1 on the two
  incorrect decisions.
- **E20, core tests.** The following focused command exited 1. The wrapped
  name lost one space at line 2289. The blank line test passed. Both
  markdown-it 15.0.3 and micromark 4.0.3 rendered the wrapped test input
  with two spaces and no padding. An initial markdown-it import used a
  nonexistent entry point. The check with its declared module passed.

  ```sh
  node --test --test-reporter=spec \
    --test-name-pattern='^a (wrapped filename|blank line cannot)' \
    test/runtime.test.js
  ```

- **E21, minor upgrade.** Repeated E10 in a fresh local clone of
  `89d11b1b` with its tags, linked workspace dependencies and only the
  clone's version set to `0.16.0`. `node scripts/check-release.mjs` in
  that clone compared `v0.15.2` and passed all seven fixtures, exit 0.
  The checker ran after each byte comparison. A separate inactive Codex
  installation kept all 910 bytes and read `NONE`. Loading the active
  fixture after upgrade gave Architect, Developer and Tester `add`,
  `unavailable`, `add` with the style in the first and last folders.
  The harness used `git clone --quiet --local --no-hardlinks`, the
  installed checker with `--json`, and
  `node .standards/bin/invocation.mjs <role> --client codex --json`
  in the temporary project. It exited 0.
- **E22, field readers.** Repeated the 21 E12 inputs using LF and BOM
  with CRLF on the saved-style fixture. Ten valid cases per encoding
  preserved the name, baseline and handoff, including no field, `NONE`,
  ordinary wrapping, commented fields, literal markup and an incidental
  label in the request. Eleven invalid cases per encoding rejected
  repeated, empty, bare or missing values, a missing extension, both path
  separators, a reserved stem, both terminal states and an unset ID.
  Duplicate sections and blank lines within a name also failed as
  required. The first harness joined a literal backtick to the closing
  delimiter in the synthetic request. Separating them fixed the input.
  The corrected run exited 0. `fieldPairs` and `headerFieldPairs` matched
  the installed version on 376 tracked Markdown files, excluding user
  styles and project references.
- **E23, discovery.** Replayed the final review's
  [two-client probe](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#two-client-probe)
  and E15 decision cases with `installProject`, `runCheck` for the
  original review examples and `discoverInvocation` for both clients in
  a temporary project. All 28 review decisions passed. This includes
  literal comments, headings, both bar forms, an angle-bracket name and
  overlapping filenames for Scoper and Developer. All 26 other inputs
  passed for each client, including all three modes, both review kinds,
  missing and damaged records, locked and unlocked plans, absent state,
  six old fixtures and incomplete inventory. Removing only `handoff`
  matched installed 0.15.2 in 24 comparable review results and 450
  comparisons across the nine roles. The old reader cannot handle the
  embedded heading and lacks filename validation. No change in project
  paths, sizes or modification times. Exit 0.
- **E24, full suite.** `node --test --test-reporter=spec "test/*.test.js"`
  with temporary directory and package registry access exited 1.
  401 of 402 passed, zero skipped or canceled. Only E20's wrapped
  filename failed. All existing tests passed, including packed install,
  release checks and version navigation. A separate `vm.compileFunction`
  run of the two new test bodies passed its controls, exit 0. Each
  assertion distinguished the correct result from the lost space or
  joined paragraphs using an in-memory test double. No source edits.
- **E25, inspection and tooling.** Compared `git ls-tree -r` entries
  with the plan and `v0.15.2`. All 25 final implementation blobs and
  214 installed files matched. `git diff --name-status -M edbfdf23 HEAD`
  showed no affected deletion or rename. Git's optional xcrun cache
  writes failed in the read-only sandbox. The comparisons succeeded.
  Rechecked protocol and chapter changes, the nine role instructions,
  five templates, discovery reference and eval changes against E17.
  The definitions still cover Scoper 24, 31 and 32, Architect 17 and 20,
  Developer 74, Tester 39 and 45 and Documenter 14. These commands passed
  with exit 0.

  ```sh
  node_modules/.bin/eslint bin lib runtime scripts test docs/scripts docs/src
  git diff --check
  node .standards/bin/check.mjs
  ```

  `node_modules/.bin/markdownlint-cli2` with this report's repository-relative
  path checked 382 files and reported no issues, exit 0.

### Earlier evidence and reuse

The previous report at `244c01d3` has Git blob `8fac778c55cd`.
The current runs E18–E25 replace the execution results in E10–E17.
The previous report preserves the E16 reproducer, the 400-test pass
before the new correction and the earlier E1–E9 checks. E4, E9 and E13
established the sensitivity of the earlier tests. The unchanged protocol,
skills, eval definitions and ordinary decisions in E23 support reusing
E6 for its sampled conversations and E7 and E17 for the unchanged text.
No paid evals ran.

- **E6, sample handoffs.** Five agents (Claude Sonnet) that had not been told
  the expected result each worked in a small project with this change installed.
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

### Limits

E6 sampled one model once per case. In the deletion example the model
printed unselected files, contrary to the existing rule. That case supports
only the result that it did not apply the saved choice. Archive fixtures
and paid runs remain out of scope. The local suite ran on Node.js 23.10.0.
CI's Linux and alternate Node.js jobs were not run locally.

## Open Findings and Dependencies

### Developer correction for the space after a line break

AC-001, AC-006, AC-008 and AC-009 require the same file after wrapping.
DEV-001 treats spaces and tabs after a line break as indentation. In
this top-level field the space is part of the filename. The workspace
formatter (Prettier 3.10.3) produces identical Markdown for both forms.
The two Markdown renderers in E20 agree. The following command at
`89d11b1b` fails only on the last input. It needs no temporary files.

```sh
node --input-type=module -e '
import assert from "node:assert/strict"
import {readFileSync} from "node:fs"
import {format} from "prettier"
import {parseState,validateState} from "./runtime/lib/state.mjs"
const src=readFileSync(
  "test/fixtures/upgrade/saved-user-style/.standards/STATE.md","utf8")
const make=name=>src.replace("tony.md", name)
const expected="my  style.md"
const md=text=>format(text,{parser:"markdown",proseWrap:"always",printWidth:80})
const wrapped=make("my\n style.md")
assert.equal(await md(wrapped),await md(make(expected)))
for(const text of [make(expected),make("my \nstyle.md"),wrapped]) {
  validateState(text)
  assert.equal(parseState(text).active.userStyle,expected)
}
'
```

`runtime/lib/core.mjs:287` consumes spaces and tabs after the break.
`runtime/lib/state.mjs:67-78` validates the shortened name.
`runtime/lib/invocation.mjs:392-403,482-487` then matches that name
exactly and offers `Use user style my style.` with one internal space.
The file with two spaces was available. A change in layout can therefore
change which instructions a role receives. The same lookup would miss
the selection if only the intended file existed.

Developer needs to preserve adjacent filename characters on both sides
of a line break, keep padding removal and blank-line rejection, and
recheck the field, both clients and upgrades. A record's single-line
`User Style` and the wrapped cycle field still have different contracts.

### Earlier findings and downstream work

- The original [literal-name failure](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-001)
  and [unusable offer](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-002)
  both pass their reproductions in E23. Their common risk was losing the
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
  the evidence for the README and site.
- No blocking user question or separate Tester obligation is pending.

## Resume or Handoff

Full verification is blocked on E19–E20. Return the implementation defect
to Developer. Suspended Assignment 1 resumed and its E16 case now passes.
The new frame 3 returns to the full assessment below. Keep frame 2 through
implementation review and Documenter, then return to final review. Frame 1
still returns to Synchronizer. AC-022 remains with Documenter on that route.

### Suspended Assignment 1

`Recovery Frame`: `3`
`Recovery Reason`:
`A wrapped code span makes a valid saved style unreadable.`
`Purpose`: `FULL` `Target`: `NONE`
`Assessed Inputs`:
`9077f43e, plan e536992656cb, runtime d7bbd46ff52d, test edit e856852194e6`
`Next Action`:
`Rerun E16, the affected reader and handoff checks, upgrades and full suite.`

### Suspended Assignment 2

`Recovery Frame`: `3`
`Recovery Reason`:
`A space after a line break can make a handoff offer the wrong style.`
`Purpose`: `FULL` `Target`: `NONE`
`Assessed Inputs`:
`89d11b1b, plan 03be1d16336a, runtime 5fb5654adb50, test edit 36f1ba5579fd`
`Next Action`:
`Recheck E18–E20, both clients, field readers, upgrades and the full suite.`
