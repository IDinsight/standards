<!-- STANDARDS
Artifact: VERIFICATION
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
-->

# Verification Report

`Cycle`: `carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5`
`Mode`: `REVERIFY` `Status`: `COMPLETE` `User Style`: `tony`
`Assessment Purpose`: `FULL` `Assessment Target`: `NONE`

## Assessed Inputs

Restored Suspended Assignment 2 on 28 December 2026 UTC after Developer
returned frame 3 to Tester. This is the full rerun within frame 2.
The [plan](../development/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
is complete at `74afae5640bd`, with DEV-001 through DEV-004 done, a
locked style, `AFTER_IMPLEMENTATION` and no increment. DEV-001 changed
how the reader handles spaces and tabs after line breaks. E26–E32
recheck the saved name through the checker, discovery and upgrade paths.

- The [scope](../scope/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
  `419aaea76c2d`, [design](../specs/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
  `064b211e9ddc` and Auditor's `.standards/CONTEXT.md` `165445dbe909`
  are unchanged. AC-001 through AC-006 and AC-008 through AC-025 are
  current. AC-007 is retired. Project references loaded `NONE`.
- Clean `tz6/feature-adds` at `ce263985` on entry. Baseline `edbfdf23`.
  The implementation spans `0eb6ef1d` through `50f98d93` and corrections
  `04aaaf04`, `9077f43e`, `89d11b1b` and `ce263985`. The tooling and
  publishing changes in `e8c25b5c` and `6e481a0a` are separate. The
  current scripts and CI use just and pnpm. Package and lockfile blobs
  are `cf030ebff3d4` and `aa9e9ce2141f`. macOS 27.2.1 arm64, Node.js
  23.10.0.
- Since `c8980bcc` (prior report `5f1234ced994`), runtime tree
  `47765fd4d1c3` differs only in `runtime/lib/core.mjs` `46037be1d450`.
  State `f1c0b9c3ffdb`, records `7c35b84673c5` and discovery
  `793f40895589` under `runtime/lib/` are unchanged. Test tree
  `5fda400b069c` includes the earlier Tester edits to
  `test/runtime.test.js` `36f1ba5579fd`.
- No Developer implementation history is visible in this conversation.
  Session metadata cannot certify separation. I assessed the checked-out
  code and persisted evidence independently. The installed checker passed
  at entry.

## Acceptance Evidence

E26–E32 assess `ce263985`. Reuse of E6 and E23 is limited to the
unchanged behavior described under **Earlier evidence and reuse**.

| AC / design criterion | Tests or inspection | Current result |
| --- | --- | --- |
| AC-001 | Saved Style Choice, Start a cycle, E6 start, E26–E27 | Verified. Open choices persist, including the exact filename after wrapping. |
| AC-002 | Developer style lock, E6 locked, E23, E31 | Verified. Clearing the cycle choice preserves the approved style. |
| AC-003 / no inference or writes | Help, Navigator, E6, E27, E30–E32 | Verified. Discovery leaves files unchanged. No implicit choice is authorized. |
| AC-004 | Standalone Documenter entry, Scoper 24, E6 limited | Verified. A role-only choice stays local. |
| AC-005 | Cycle lifecycle, promotion, user decisions, E29, E31–E32 | Verified. Handoffs retain the choice. Both terminal states reject a style. |
| AC-006 / absent, valid and invalid fields | `test/state.test.js`, E26–E29, E31 | Verified. Both readers preserve the wrapped name. Missing means `NONE`. Invalid forms fail. |
| AC-006 / incidental labels and comments | E26–E27, E29–E31 | Verified. Literal text survives. Labels inside comments and values do not define fields. |
| AC-008 / first record and usable selector | `test/invocation.test.js`, E23, E27–E28, E30–E31 | Verified. A first plan allows an offer. The sentence uses the destination's accepted name. |
| AC-008 / exact file | E26–E27, E30–E31 | Verified. Both clients distinguish the one-space and two-space files and overlapping `.md` names. |
| AC-009 | E6 deleted, E28, E30–E31 | Verified. Missing and unusable names omit the sentence and explain why. An eligible later role gets it. |
| AC-010 / own style and locks | E6 recovery, E23, E31 | Verified. Existing choices and locks, including locked `NONE`, take precedence. |
| AC-010 / matching review kind | E23, E31, `recordPath` | Verified. Only the matching report counts. |
| AC-011 | E23, E31 | Verified. Unlocked `NONE` allows the offer. |
| AC-012 | E23, E31 | Verified for unreadable state, lock, record or inventory, lost plan and unknown review kind. |
| AC-013 | Handoff Rules 7, E6, E23, E27, E32 | Verified. All message routes and three cycle modes use the same decision. |
| AC-014 | Independent session and invocation wording, E6, E32 | Verified by inspection and samples. Options stay beside the message. |
| AC-015 / no choice | Damaged-report and CLI tests, E23, E31 | Verified. Result `none`, other output unchanged, no extra CLI line. |
| AC-016 | User Styles, E6 start, E27, E30–E32 | Verified. The recipient treats the sentence as explicit and can use the selected file. |
| AC-017 | E6 deleted, Documenter 14, E32 | Verified. The field alone selects nothing for the recipient. |
| AC-018 | Saved Style Choice, E26–E27, E32 | Verified by inspection of replacement rules and execution of exact name lookup. |
| AC-019 | Next-Role Invocation Options, E6 start, E27, E32 | Verified. Immediate continuations use the same decision when allowed. |
| AC-020 | E32, framework instructions and output reference | Verified. No general prohibition on carrying the saved choice remains. |
| AC-021 | E32 and existing evals | Verified by inspection. Paid runs are outside scope. |
| AC-022 / no architectural impact | Documentation record and final review | Pending Documenter. The resume guide still needs a correction and fresh evidence. |
| AC-023 | E32 installation comparison | Verified. Only state, context and cycle records changed in the installation. |
| AC-024 / active and inactive upgrades | E28–E29, E31 | Verified. State bytes preserved. A later selection works. |
| AC-025 / tagged minor release | E28, E32 | Verified with temporary `0.16.0` against `v0.15.2`. |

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

The two core cases in `c8980bcc` used the final two allocations.
They cover a padded CRLF span with two internal spaces and a blank
line inside a value. Documenter 14 kept its original setup and outcome.
This rerun reused the existing scenarios and probes. No new coverage
or increase was needed.

## Execution Evidence

### Reverification at `ce263985` on 28 December 2026 UTC

All commands ran at the repository root unless noted. Temporary projects
used synthetic inputs and were removed after each run.

- **E26, wrapped values.** Replayed the two `node --input-type=module -e`
  commands in the verification reports at `244c01d3` (E16) and
  `c8980bcc` (E19) verbatim. Both exited 0. Prettier produced identical
  Markdown, validation accepted each spelling and full parsing returned
  the original filename in all five forms. The focused command below
  passed both tests, exit 0. The same wrapped filename assertion failed
  before the change. The blank line still prevents joining paragraphs.

  ```sh
  node --test --test-reporter=spec \
    --test-name-pattern='^a (wrapped filename|blank line cannot)' \
    test/runtime.test.js
  ```

- **E27, installed clients.** Repeated E18 and E19 in one brownfield
  `installProject` with both clients and hooks off. The six Scoper
  states used the two E16 code spans, the three E19 spans and the
  one-space control. Both `my style.md` and `my  style.md` existed.
  In the temporary project, `node .standards/bin/check.mjs --json`
  passed six times. Running
  `node .standards/bin/invocation.mjs scoper --client <client> --json`
  for `codex` and `claude` gave all 12 expected `add` results, including
  the exact saved name and sentence. Both orders of a space and a break
  selected the two-space file. State bytes, paths, sizes and modification
  times stayed unchanged. The `node --input-type=module -e` harness and
  all commands exited 0.
- **E28, release.** Repeated E21 in a new
  `git clone --quiet --local --no-hardlinks` of this checkout with its
  tags and linked workspace dependencies. Set only the clone's version
  to `0.16.0`. In the clone, `node scripts/check-release.mjs` compared
  `v0.15.2` and passed all seven fixtures with roles and state unchanged.
  The script checks state bytes and runs the upgraded checker on each.
  In another temporary project, `installProject` from the tag and then
  the clone preserved all 910 bytes of inactive state. The upgraded
  reader returned `NONE`. Loaded the active saved-style fixture and
  gave only Architect and Tester the file. Their Codex handoffs offered
  `tony` on either side of Developer's `unavailable` result. The
  installed commands were the E27 commands with those three roles.
  The `node --input-type=module -e` harness and commands exited 0.
- **E29, field readers.** Replayed E22 with `node --input-type=module -e`
  on `test/fixtures/upgrade/saved-user-style/.standards/STATE.md`.
  With LF and again with BOM and CRLF, ten valid forms preserved the
  expected style, baseline and handoff. These covered absence, `NONE`,
  plain and wrapped names, comments, an incidental label in the request
  and a heading, comment or label inside a filename. Eleven invalid
  forms per encoding raised a `UserStyle` error. They included duplicate,
  empty, bare and missing values, no extension, either path separator,
  a reserved stem, both terminal states and an unset ID. Repeated real
  sections and blank lines in names also failed as required. Compared
  `fieldPairs` and `headerFieldPairs` with installed 0.15.2 across 376
  tracked Markdown files, excluding styles and project references.
  All matched. Exit 0.
- **E30, earlier review failures.** Replayed the final review's
  [two-client probe](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#two-client-probe)
  with assertions via `node --input-type=module -e`, `installProject`,
  `runCheck` and `discoverInvocation`. All 14 states passed the checker.
  All 28 decisions matched the expected status, saved filename,
  sentence and reason. Both roles preserved the literal comment and
  heading and resolved the overlapping filenames. Developer received
  the full angle-bracket filename and neither bar form. Scoper could
  use both bar forms. Removing only `handoff` gave identical JSON to
  installed 0.15.2 in all 24 comparable results. Its parser could not
  read the embedded heading. Project paths, sizes, modification times
  and state bytes stayed unchanged. Exit 0.
- **E31, regression.** `node --test --test-reporter=spec "test/*.test.js"`
  with temporary directory and package registry access passed 402 of
  402 in 190 seconds, exit 0. No skips, cancellations or pending tests.
  Includes the previously failing assertion, packed installation,
  release tests and documentation version navigation.
- **E32, source and tooling.** Inspected `git diff --name-status -M`
  from `edbfdf23` to `HEAD`. No affected deletion or rename. Checked
  `git ls-tree -r` with `node --input-type=module -e`. All 25 changed
  implementation files matched the plan's last recorded blobs. All 214
  installed framework files matched `v0.15.2`. The feature commits use
  `feat` with no breaking mark. Rechecked the protocol and chapter
  diffs, nine role instructions, five record templates, both initial
  states and the discovery output reference. Read the changed eval
  cases and checked Scoper 24, 31 and 32, Architect 17 and 20,
  Developer 74, Tester 39 and 45 and Documenter 14. The rules cover
  opening, editing, deleting and limiting the choice, both immediate
  and independent handoffs and all outcomes of the helper. Markdown-it
  15.0.3 and micromark 4.0.3 agreed with the reader on both break
  positions in E19 and the padded CRLF input in E20. Exit 0.
  The following checks passed with exit 0.

  ```sh
  node_modules/.bin/eslint bin lib runtime scripts test docs/scripts docs/src
  node_modules/.bin/prettier --check PROTOCOL.md protocol/*.md \
    runtime/schemas/invocation-metadata.md skills/*/SKILL.md \
    skills/*/template.md templates/{brownfield,greenfield}/.standards/STATE.md \
    test/fixtures/upgrade/README.md \
    test/fixtures/upgrade/saved-user-style/.standards/{MODE,STATE}.md
  git diff --check
  node .standards/bin/check.mjs
  ```

  `node_modules/.bin/markdownlint-cli2` with this report's relative path
  checked 382 files with zero issues, exit 0. A separate
  `node --input-type=module -e` comparison matched the table to all 24
  current scope identifiers. Only AC-022 is pending. Exit 0.

### Earlier evidence and reuse

The report at `c8980bcc` preserves E18–E25 and the E19 reproducer.
See `244c01d3` for E10–E17 and the E16 reproducer, and `8729750c`
for E1–E9.
E26–E32 replace the affected results, including the failed E19,
E20 and E24. Prior sensitivity checks E4, E9, E13 and E24 still
apply to the same test bodies. No tests or fixtures changed this run.

- **E23, unchanged decisions.** The 26 inputs per client outside the
  final review probe covered all three modes, six old fixtures,
  no state or no choice, invalid state, missing and damaged records,
  both review kinds, unknown kind, absent own file, locked and unlocked
  plans, a lost plan, incomplete inventory and exact selection.
  All passed. Discarding only `handoff` matched installed 0.15.2 for
  all nine roles on 25 comparable inputs in both clients (450 results).
  The old release did not validate a malformed choice. None of these
  inputs uses a wrap followed by spaces or tabs in the style field.
  Only `savedUserStyle` calls the changed function. The decision order,
  record reader, fixtures, tool versions and dependencies are unchanged.
- The protocol, skills, evals and ordinary decisions underlying E6 are
  unchanged. E6 supplies the earlier samples of message composition,
  which the runtime itself does not perform.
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
CI's Linux and alternate Node.js jobs were not run locally. As recorded
at `8729750c`, some decisions still rely on temporary probes. These
include an unreadable lock or inventory, an unusable name and invalid
state. E23 and E30 cover them within the existing scenario allocations.

## Open Findings and Dependencies

### Corrections checked

- The common failure in E16 and E19 was a change to the filename
  before lookup. One reader removed padding too early. Its replacement
  discarded spaces after a break. At `runtime/lib/core.mjs:286-288`,
  `wrappedValue` now converts only the line ending and then removes
  outer padding. Spaces on either side remain filename characters.
  Both state readers call `savedUserStyle`. E26–E27 and E29–E32
  confirm the correction, including blank-line rejection and the
  distinction from a single-line record header.
- The original [literal-name failure](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-001)
  and [unusable offer](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-002)
  both pass their reproductions in E30. Their common risk was losing the
  chosen file before a role could use it. The causes differ. Field values
  now survive the search for structure. A new offer to a role with a
  record now checks every vertical bar after checking existing choices
  and locks. Conversation roles remain eligible. Reviewer owns the final
  dispositions.

### Remaining dependency

- AC-022 still depends on Documenter. The
  [resume guide finding](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-003)
  remains open at `docs/src/content/docs/guides/resuming-work.md:57-61`.
  A bare style sentence there can replace the cycle choice when a user
  means to repeat a role-only choice. Documenter must correct the guide,
  check the runtime reference against the corrected helper and refresh
  the evidence for the README and site.
- No blocking user question or separate Tester obligation is pending.

## Resume or Handoff

Full verification passed at `ce263985`. The E19 failure from Suspended
Assignment 2 is resolved. Both suspended assignments below are history.
E26–E32 and the applicable earlier evidence support all present-phase
criteria. No implementation, contract or Tester defect remains open.

Next is independent `IMPLEMENTATION` review of the corrected runtime,
tests and evidence. Preserve both frames. Frame 2 runs through
Documenter, who must resolve AC-022, before returning to final review.
Frame 1 returns to Synchronizer after final review.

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
