<!-- STANDARDS
Artifact: VERIFICATION
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
-->

# Verification Report

`Cycle`: `carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5`
`Mode`: `REVERIFY` `Status`: `COMPLETE` `User Style`: `tony`
`Assessment Purpose`: `FULL` `Assessment Target`: `NONE`

## Assessed Inputs

Reopened for a full rerun on 28 December 2026 UTC. The current third
frame returns to implementation review after Tester. It concerns the
[style header finding](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/implementation.md#F-001).
Both suspended assignments below were resolved in earlier recoveries.
The [plan](../development/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
is complete at `d179bcd0fcc8`. DEV-001 through DEV-004 are done, with
the style locked, cadence `AFTER_IMPLEMENTATION` and no increment.
The latest DEV-002 correction separates the saved name from references,
coverage and entry numbers.

- The [scope](../scope/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
  `419aaea76c2d`, [design](../specs/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
  `064b211e9ddc` and Auditor's `.standards/CONTEXT.md` `165445dbe909`
  are unchanged. AC-001 through AC-006 and AC-008 through AC-025 are
  current. AC-007 is retired. Project references loaded `NONE`.
- Clean `tz6/feature-adds` at `f13ed5e4` on entry. Baseline `edbfdf23`.
  The implementation spans `0eb6ef1d` through `50f98d93` and corrections
  `04aaaf04`, `9077f43e`, `89d11b1b`, `ce263985` and `f13ed5e4`. The tooling
  and publishing changes in `e8c25b5c` and `6e481a0a` are separate. The
  current scripts and CI use just and pnpm. Package and lockfile blobs
  are `cf030ebff3d4` and `aa9e9ce2141f`. macOS 27.2.1 arm64, Node.js
  23.10.0.
- Since `ce263985` (report `1383e8c1c208`), runtime tree
  `fd47d2592985` changes only `runtime/check.mjs` `401d3d62c979`,
  `runtime/lib/core.mjs` `93b8ef0aea56` and
  `runtime/lib/records.mjs` `a2f54dccf0cc`. The ID command uses the
  changed records library. Tests at entry are still `5fda400b069c`,
  including `test/runtime.test.js` `36f1ba5579fd`.
- No Developer implementation history is visible in this conversation.
  Session metadata cannot certify separation. I assessed the checked-out
  code and persisted evidence independently. The installed checker passed
  at entry.

## Acceptance Evidence

E33–E39 cover this rerun. E6, E23, E27 and E29 apply only to the
unchanged decisions and state inputs described below. The runtime
provides a recommendation. The message itself is assessed from the
rules, evals and earlier samples.

| AC / design criterion | Tests or inspection | Current result |
| --- | --- | --- |
| AC-001 | Saved Style Choice, Start a cycle, E6 start, E27, E37 | Verified. An open selection saves the exact filename, including after wrapping. |
| AC-002 | Developer style lock, E6 locked, E23, E38 | Verified. Clearing the cycle choice leaves the approved style intact. |
| AC-003 / no inference or writes | Help, Navigator, E6, E35–E39 | Verified. Discovery left files unchanged. No implicit choice is authorized. |
| AC-004 | Standalone Documenter entry, Scoper 24, E6 limited, E39 | Verified. A role-only choice stays local. |
| AC-005 | Cycle lifecycle, promotion, user decisions, E29, E38–E39 | Verified. Handoffs retain the choice. Both terminal states reject a style. |
| AC-006 / absent, valid and invalid fields | `test/state.test.js`, E29, E36–E38 | Verified. Missing means `NONE`. Both readers preserve wrapped names. Invalid forms fail. |
| AC-006 / incidental labels and comments | E29, E37–E39 | Verified. Literal text survives. Labels inside comments and values do not define fields. |
| AC-008 / first record and usable selector | `test/invocation.test.js`, E23, E33–E38 | Verified. A first plan allows an offer. Permitted identifiers survive storage and checking. |
| AC-008 / exact file | E27, E37–E38 | Verified. Both clients distinguish files differing by one space and overlapping `.md` names. |
| AC-009 | E6 deleted, E36–E38 | Verified. Missing and unusable names omit the sentence with a reason. An eligible later role gets it. |
| AC-010 / own style and locks | E6 recovery, E23, E35, E38 | Verified. The role keeps existing selections and locks, including locked `NONE`. |
| AC-010 / matching review kind | E23, E38–E39, `recordPath` | Verified. Only the matching report counts. |
| AC-011 | E23, E34–E35, E38 | Verified. Unlocked `NONE` allows the offer. |
| AC-012 | E23, E38–E39 | Verified for unreadable state, lock, record or inventory, lost plan and unknown review kind. |
| AC-013 | Handoff Rules 7, E6, E23, E35, E38–E39 | Verified. All message routes and three cycle modes use the same decision. |
| AC-014 | Independent session and invocation wording, E6, E39 | Verified by inspection and samples. Options stay beside the message. |
| AC-015 / no choice | Damaged-report and CLI tests, E23, E38–E39 | Verified. Result `none`, other output unchanged, no extra CLI line. |
| AC-016 | User Styles, E6 start, E33–E35, E39 | Verified. The recipient can save the offered name. The checker and numbering tool ignore it when reading evidence. |
| AC-017 | E6 deleted, Documenter 14, E39 | Verified. The field alone selects nothing for the recipient. |
| AC-018 | Saved Style Choice, E27, E37, E39 | Verified by inspection of replacement rules and execution of exact name lookup. |
| AC-019 | Next-Role Invocation Options, E6 start, E34–E35, E39 | Verified. Immediate continuations use the same decision when allowed. |
| AC-020 | E39, framework instructions and output reference | Verified. No general prohibition on carrying the saved choice remains. |
| AC-021 | E39 and existing evals | Verified by inspection. Paid runs are outside scope. |
| AC-022 / no architectural impact | Documentation record and final review | Pending Documenter. The resume guide still needs a correction and fresh evidence. |
| AC-023 | E39 installation comparison | Verified. Only state, context and cycle records changed in the installation. |
| AC-024 / active and inactive upgrades | E29, E36, E38 | Verified. State bytes preserved. A later selection works. |
| AC-025 / tagged minor release | E36, E39 | Verified with temporary `0.16.0` against `v0.15.2`. |

## Scenario Budget

The previous user increase covers four specific cases in
`runtime/lib/invocation.mjs`. Core, state, records and discovery have reached
their limits. Counts include earlier work. No new increase was needed.

| Source file | Reused coverage | Active-change allocations | User additions |
| --- | --- | --- | --- |
| `runtime/lib/state.mjs` | Six upgrade fixtures | 5 covering omission, reading a choice, missing backticks, missing extension and an inactive cycle | None |
| `runtime/lib/core.mjs` | Existing name tests | 5 covering missing backticks, a literal comment, a heading inside a field, a wrapped padded filename with two internal spaces and a blank line within a value | None |
| `runtime/lib/records.mjs` | Header and selector tests | 5 covering an unspaced bar, an angle-bracket placeholder, its usable full filename, missing coverage despite a matching style and next numbering despite a higher style number | None |
| `runtime/check.mjs` | Reviewer's installed check and existing reference tests | 1 shared case for missing coverage | None |
| `runtime/lib/invocation.mjs` | Inventory, lock and record tests | 9 covering a first plan, missing style, locked `NONE`, damaged report with and without a choice, retained unlocked style, unlocked `NONE`, exact filename and lost plan | User raised 5 to 9 for the last four |
| `runtime/invocation.mjs` | CLI tests | 2 shared cases for first plan and no choice | None |
| `templates/greenfield/.standards/STATE.md` | Template test | 1 explicit `NONE` | None |
| `templates/brownfield/.standards/STATE.md` | Template test | 1 explicit `NONE` | None |
| `PROTOCOL.md` | Documenter 14, Tester 39, Architect 17 | 5 eval cases, Scoper 31 and 32, Architect 20, Developer 74 and Tester 45 | None |
| `skills/{scoper,architect,developer,tester}/SKILL.md` | Existing role evals | Scoper 2, Architect 1, Developer 1 and Tester 1 for the same cases | None |

Before adding tests, I allocated the two remaining scenarios for
`runtime/lib/records.mjs` to coverage and numbering. Both use ordinary
header syntax. The shared Markdown parser is incidental. The ID command
itself did not change. E34 and E35 repeat existing review and DEV-002
checks, including valid records and invalid body references.
The two core cases at `c8980bcc` cover a padded CRLF span and a blank
line. Documenter 14 kept its original setup and outcome.

## Execution Evidence

### Reverification at `f13ed5e4` on 28 December 2026 UTC

Commands ran at the repository root. The probes used synthetic data in
temporary installations and removed those projects afterward.

- **E33, regression sensitivity.** Added two tests in
  `test/runtime.test.js` (working blob `96af7404b9fb`). Both passed
  here, exit 0. In a temporary local clone with the same test file
  over `143e3288`, both failed as expected, exit 1. The old checker
  returned 0 on the missing condition. The old ID command returned
  101 instead of 002. The results repeated after adding assertions that
  the fixtures actually store each name. The command in both trees was

  ```sh
  node --test --test-reporter=spec \
    --test-name-pattern='^(a saved style name|id next ignores the number)' \
    test/runtime.test.js
  ```

- **E34, original failure.** Replayed the implementation review's
  [installed record check](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/implementation.md#installed-record-check)
  verbatim, exit 0. Codex and Claude offered each of the three names.
  The checker exited 0 before and after storing the stem or filename,
  including the name resembling a synchronization reference. Removing
  AC-002 from a complete record produced only the missing AC-002 error,
  exit 1 in all three cases, even with that ID as the style.
- **E35, related checks.** Rechecked the DEV-002 cases with
  `node --input-type=module -e`, `installProject` (both clients,
  hooks off) and copies of `standard-documenting`, `expedited-signoff`,
  `standard-recovery` and `incremental-checkpoint`. Used seven style
  names in the first project and three per plan in the others. The
  shared inputs were `tony` and number 100 with the AC and DEV
  prefixes. Also checked the D and DOC prefixes with 100, a guide
  filename with a finding fragment, and AC-002 in the first project.
  Each header value followed its label on the next line. The 71
  assertions on `runCheck` results passed. Clean records stayed clean,
  including the expedited plan. With a real error in the body the
  diagnostics matched the original record with the same error, including
  bare and file-qualified references. Checked both normal and
  `atTurnEnd: true` paths, plus seven missing-coverage owner checks.
  All 32 `discoverInvocation` results after saving kept the right name
  and lock. The installed `node .standards/bin/id.mjs next <prefix> <file>`
  returned the original DOC or DEV number in all 16 comparisons.
  State and record bytes were unchanged by the reads. Exit 0.
- **E36, minor upgrade.** Used `node --input-type=module -e` to create
  the E33 clone with `git clone --quiet --local --no-hardlinks` and
  linked workspace dependencies. Checked out `f13ed5e4` there,
  retained the new tests and set only the clone's version to `0.16.0`.
  In the clone `node scripts/check-release.mjs` compared against
  `v0.15.2`, found unchanged roles and passed all seven upgrades
  (including byte comparisons and the upgraded checker). Separately
  ran `node bin/standards.js install --project <temp> --yes` from
  each release's files on a fresh brownfield project. The upgrade
  preserved all 910 inactive state bytes. The new reader returned
  `NONE`. With the saved-style fixture and only Architect and Tester
  given the file, the installed Codex helper produced `add`,
  `unavailable` for Developer, then `add` again. The name stayed
  `tony.md`. The installed commands were
  `node .standards/bin/check.mjs --json` and
  `node .standards/bin/invocation.mjs <role> --client codex --json`.
  All exited 0.
- **E37, previous corrections.** Ran the E16 and E19
  `node --input-type=module -e` commands from the reports at
  `244c01d3` and `c8980bcc`. All five forms validated and parsed to
  the intended names. The Prettier comparisons passed. Replayed the
  [two-client probe](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#two-client-probe).
  All 14 states passed. The 28 decisions preserved literal comments,
  heading text and overlapping names, declined both bar spellings for
  Developer, offered both for Scoper and gave Developer the full
  angle-bracket filename. Both clients agreed. State bytes stayed
  unchanged. All three commands exited 0.
- **E38, regression suite.** `node --test --test-reporter=spec "test/*.test.js"`
  passed all 404 tests in 235 seconds with temporary directory and
  registry access. Includes packed installation, upgrades and docs
  version navigation. No failures, skips, cancellations or pending
  tests. The focused selection below passed 12 of 12 on each of Node.js
  22.14.0 and 24.2.0. All exited 0. The two executables were
  `~/.nvm/versions/node/v22.14.0/bin/node` and
  `/opt/homebrew/opt/node@24/bin/node`.

  <!-- markdownlint-disable MD013 -->

  ```sh
  node --test --test-reporter=spec \
    --test-name-pattern='^(a saved style name|id next ignores|check requires cross-record|check flags acceptance IDs|a wrapped filename|a heading in a field|a bar without spaces|a damaged report|an unlocked NONE|a plan locked|the first handoff)' \
    test/runtime.test.js test/invocation.test.js
  ```

  <!-- markdownlint-enable MD013 -->

- **E39, inputs and tooling.** Compared `git diff --name-status -M`
  from `edbfdf23` to HEAD, `git log` and the delta since `ce263985`.
  No feature file was removed or renamed. The four feature commits
  have no breaking mark. Checked `git ls-tree -r` at HEAD and
  `v0.15.2` with `node --input-type=module -e`. All 26 implementation
  blobs match the latest claims. All 214 installed framework files match
  the release. All 24 current identifiers match across scope, design,
  plan and the evidence table. The retired identifier is excluded.
  Compared `headerFieldPairs` with the installed version on 376 tracked
  Markdown files outside style and project reference folders. No
  differences. With no saved choice, `discoverInvocation` gave `none`
  in both clients for every role. Removing just `handoff` matched all
  18 installed JSON results. State bytes were unchanged. Exit 0.
  Git reported sandbox restrictions on its optional xcrun cache.
  Revision and diff commands returned successfully.
- Inspected the protocol and chapter changes, all role style rules,
  five record templates, both initial states and the output reference.
  Rechecked the decision order in `styleHandoff`, both state readers,
  record and lock handling, CLI formatting and the install and release
  checks. The rules cover cycle start, promotion, clearing, limited
  choices, edited or deleted sentences and immediate continuations.
  Scoper 31–32, Architect 20, Developer 74, Tester 45 and Documenter 14
  still cover the required cases. The earlier eval definitions outside
  those edits are unchanged. All nine eval files parsed with unique
  case numbers within each role.
- `node runtime/check.mjs --json` exited 1 because the source CLI
  resolves its root relative to an installed location. Using the source
  API `runCheck(process.cwd(), {atTurnEnd})` through
  `node --input-type=module -e` returned no problems for both values
  of the flag, exit 0. E34 exercised the installed candidate CLI.
  The branch's installed checker also passed. The following commands
  exited 0. Markdownlint checked 382 files with zero issues.

  ```sh
  node_modules/.bin/eslint bin lib runtime scripts test docs/scripts docs/src
  node_modules/.bin/prettier --check PROTOCOL.md protocol/*.md \
    runtime/schemas/invocation-metadata.md skills/*/SKILL.md \
    skills/*/template.md templates/{brownfield,greenfield}/.standards/STATE.md \
    test/fixtures/upgrade/README.md \
    test/fixtures/upgrade/saved-user-style/.standards/{MODE,STATE}.md
  git diff --check edbfdf23 HEAD
  git diff --check
  node .standards/bin/check.mjs
  node .standards/bin/check.mjs --json
  ```

  Markdownlint used `node_modules/.bin/markdownlint-cli2` followed by
  this report's repository-relative path.

### Earlier evidence and reuse

See `0ddf00b4` for E26–E32, `c8980bcc` for E18–E25, `244c01d3` for
E10–E17 and `8729750c` for E1–E9. E33–E39 supersede the earlier general
claim about usable offers and replace the affected checker, suite,
release and source results. The prior wrap failures are resolved.
The earlier tests, fixtures, protocol, skills and dependency versions
are unchanged. Two tests were added in this rerun.

- **E27 and E29, state.** Both clients previously selected the correct
  file for six wrapped and unwrapped forms. Both state readers preserved
  ten valid forms and rejected eleven invalid forms per encoding in LF
  and BOM with CRLF. All five state call sites still call
  `blankFieldValues` without a second argument, which keeps the old
  behavior. The folding and validation logic did not change. E37 and
  E38 confirm the relevant wrap cases.
- **E23, discovery.** The 26 inputs per client outside the final review
  probe included all cycle modes, missing and damaged records, both
  review kinds, absent selections, lost plans, unreadable inventories
  and locks. The 450 comparable results matched 0.15.2 with only
  `handoff` removed. The decision order is unchanged. The header
  reader now shares its split with the checker. Inspection and E39
  show the same header boundaries, and E35 and E38 retest saved names,
  missing records and locks. These earlier cases do not exercise the
  corrected whitespace after a line break.
- **E6 applicability.** The written instructions and ordinary names
  used for these samples have not changed. The runtime still leaves
  message composition to the agent.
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
The additional Node 22 and 24 runs were focused. This does not reproduce
Linux CI or the exact minimum version. Some cases, including the
original false reference and unreadable inventories, still rely on
temporary probes. See E23 and E34–E35.

## Open Findings and Dependencies

### Corrections checked

- The [implementation finding](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/implementation.md#F-001)
  concerned the use of a saved name after a valid offer. Searches
  read the entire header, so a name could invent a reference, cover
  a missing condition or increase the next number. At
  `runtime/lib/records.mjs:117-146,230-238` the header reader and
  `withoutStyleName` use the same boundaries. Only the style value
  is excluded from identifier searches. I traced the path through
  `runtime/check.mjs:449,522,544-566,863` and the ID tool's working
  and committed inputs. The checker still reads the actual header
  for template values and lock checks. E33–E35 and E38 support the
  correction. Reviewer owns the finding's disposition.
- The common failure in E16 and E19 was a change to the filename
  before lookup. One reader removed padding too early. Its replacement
  discarded spaces after a break. At `runtime/lib/core.mjs:286-288`,
  `wrappedValue` now converts only the line ending and then removes
  outer padding. Spaces on either side remain filename characters.
  Both state readers call `savedUserStyle`. E27, E29 and E37–E38
  confirm the correction, including blank-line rejection and the
  distinction from a single-line record header.
- The original [literal-name failure](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-001)
  and [unusable offer](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-002)
  both pass their reproductions in E37. Their common risk was losing the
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

The full rerun at `f13ed5e4` with test blob `96af7404b9fb` passed.
E33–E39 and the applicable prior evidence cover every present-phase
obligation. No unresolved implementation, upstream or Tester defect
remains. AC-022 remains with Documenter.

Resume independent `IMPLEMENTATION` review. Reassess the style header
finding using the installed reproducer, the two tests and the related
checks above. Frame 2 still runs through Documenter before final
review resumes. Frame 1 returns to Synchronizer after final review.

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
