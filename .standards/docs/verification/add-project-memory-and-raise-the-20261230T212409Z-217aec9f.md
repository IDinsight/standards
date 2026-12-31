<!-- STANDARDS
Artifact: VERIFICATION
Cycle: add-project-memory-and-raise-the-20261230T212409Z-217aec9f
-->

# Verification Report

`Cycle`: `add-project-memory-and-raise-the-20261230T212409Z-217aec9f`
`Mode`: `REVERIFY` `Status`: `BLOCKED` `User Style`: `tony`
`Assessment Purpose`: `FULL` `Assessment Target`: `NONE`

## Assessed Inputs

### Return from the named-files revision

Restored FULL, target NONE, on the second correction return at 11ee5be8
and the subsequent scope rework return at 254868a1. The latter came before
Tester could assess Suspended Assignment 2. Both frames have been popped.
No obligations or pending cadence. No Developer work is visible in this
conversation. Session metadata cannot certify freshness.
Project references loaded for this pass are NONE.

- Repository root, clean on `tz6/feature-adds` at
  `254868a19f230675bca31b4e823c0db3978bb1ed`, macOS arm64, Node 23.10.0,
  pnpm 10.34.5. All eight previous test hashes match entry, including
  `fa67c2c3dd43` for the runtime suite. No deletions since ede3490f.
- Same paths as Initial inputs. SHA-256 prefixes for scope, architecture,
  plan and context are `5e97a93a5362`, `9eea590ab183`, `f60e3ce50dea`
  and `0035c39fcad8`. Read the required local brief, `22afc45675ac`.
  AC-041 replaces retired AC-002. AC-001 and AC-003 through AC-049
  are current. Plan COMPLETE, all eleven steps DONE, AFTER_IMPLEMENTATION
  with no increment. DEV-010 and DEV-011 extend part 1. DEV-009 reran.
- Compared 152b08db through 254868a1. The seven changed shipped paths
  and hashes match DEV-009, Repeat After DEV-011 at da1183d7. State,
  scope, design and plan also changed. Discovery and test tooling did
  not change. Rechecked the two prior refusals and assessed the new
  selector and instructions. Tester changed only the report, workflow
  coordination, `test/runtime.test.js` (`71314675d9d7`) and
  `test/installer.test.js` (`a9bc641e31e4`).

### Previous correction inputs

Restored Suspended Assignment 1 on RESUME from DEVELOPING. The corrected
plan is COMPLETE, all nine steps DONE, AFTER_IMPLEMENTATION, no increment.
The full assessment covers AC-001 through AC-040. Entry had no outstanding
obligations or recovery frames. The visible conversation contains no Developer
work. Session metadata cannot certify independence. Project references
loaded for this pass: NONE.

- Clean entry at `4a8f28ea21ddcb0a23ff405d9e83f574cc97c31f` on the same
  branch, macOS arm64, Node 23.10.0, pnpm 10.34.5. The test inputs below
  were committed at `1788b12b`. All eight hashes matched at entry.
  The only test change in this pass was to `test/runtime.test.js`
  (SHA-256 prefix `fa67c2c3dd43`). No application or installed code changed.
- Scope, design and context hashes match the initial record. Read the
  required local brief (SHA-256 prefix `22afc45675ac`). The plan hash is
  now `5f064a06a0c2`. Relative to the test commit only the plan, state and
  seven shipped files changed, with no deletions. The last source revision
  is `baf543af`. All seven hashes match the DEV-009 correction record.
- Rechecked DEV-001, DEV-002, DEV-005 and DEV-007 for state consistency,
  memory reads, safe editing and cancellation. Reconciled discovery
  separately because its state check moved. The first trial used all six
  approved chats. Four cases used the changed read or write procedures.
  The user approved four reruns in separate Codex chats on 2026-12-31 UTC.

### Initial inputs

Initial full verification after DEV-001 through DEV-009, all DONE in the
COMPLETE plan (AFTER_IMPLEMENTATION, no increment). The forward handoff has
no recovery or outstanding obligations. No Developer conversation is visible.
Session metadata cannot establish freshness. This assessment starts from the
files, with no inherited test results. Project references loaded: NONE.

- Repository root, branch `tz6/feature-adds`, clean at entry. Compare
  `ede3490f..57b8f2b7` including added files, no deletions. Shipped changes
  are in the root protocol and chapters, managed template, role skills,
  runtime and CLI. Tests and tooling start at HEAD. Node 23.10.0 on macOS.
- Current cycle paths (SHA-256 prefixes) under `.standards/docs/` are
  `scope/add-project-memory-and-raise-the-20261230T212409Z-217aec9f.md`
  (060f8d8eee9c),
  `specs/add-project-memory-and-raise-the-20261230T212409Z-217aec9f.md`
  (6b22f42644af) and
  `development/add-project-memory-and-raise-the-20261230T212409Z-217aec9f.md`
  (4d5fab51658b).
  Auditor baseline `.standards/CONTEXT.md` (0035c39fcad8) predates the
  implementation. Read the local design named in the request. No memory
  is to be created for this checkout.

- Source and baseline tests at 57b8f2b781132a359969399f0c39f676bc4f42a8.
  pnpm 10.34.5 with existing workspace dependencies. Uncommitted test
  files below are identified by SHA-256 prefixes. No source or dependency
  edits by Tester.

| Path | SHA-256 prefix |
| --- | --- |
| `test/runtime.test.js` | d9dafa61c341 |
| `test/invocation.test.js` | 2ce35984625d |
| `test/installer.test.js` | cc647ff537a6 |
| `test/packed-install.test.js` | 205dc547bb83 |
| `test/cli.test.js` | 8a97a597b26c |
| `test/reset.test.js` | e74fa80567c0 |
| `test/uninstaller.test.js` | 85dd721a0270 |
| `skills/navigator/evals/evals.json` | f0a1bbc1d76d |

## Acceptance Evidence

The tables cover the current 48 conditions. AC-041 carries forward the
allocation cases from retired AC-002. No work is scheduled for a future
increment. Test names refer to the paths in Execution Evidence.
Inspections assess the instructions. The trial sections say which
behaviors were observed in live chats.

### Part 1 results — Memory boundaries

| AC and technical criterion | Evidence and disposition |
| --- | --- |
| AC-001 — first write | Pass. Runtime active entry test starts with no folder and verifies the marked guide at the installed root from another working directory. The guide covers manual and tool additions and the Git warning. |
| AC-041 — allocation | Pass. Seven existing runtime cases pass including creation from another directory, reuse, repeated note titles, mismatched identity and both former failures. New selector checks below. |
| AC-003 — shared Markdown | Pass. Compared the entry header, guide, Entry Format and the actual draft and note. All six labels, UTC dates, reasons, Links and delayed Ended agree. |
| AC-004 — marker and ownership | Pass for folder ownership. Unmarked guide is refused unchanged. Reviewed missing guide, explicit consent and marker checks in prepareFolder and Changing Memory Files. The identity checks are under AC-041. |
| AC-005 — privacy | Pass by guide test and Entry Format inspection. Omit and disclose unsafe text, including title, ID and links. No save if nothing safe remains. |
| AC-006 — route and presentation | Pass. Installed instructions and route table assign full and documentation to Synchronizer, shorter and expedited to implementation Reviewer. The expedited trial produced and showed its own draft. |
| AC-007 — user choices | Pass by inspection. End-of-Cycle Draft now works from the current file, corrects only the selected text, keeps accepted text by default and removes only the delimited proposal on skip. It protects later additions and leaves damaged boundaries untouched. Live Navigator preserved the proposal. |
| AC-008 — actual outcome | Pass by inspection. Readiness after rework and direct recovery preserve corrections. Sign-off and cancellation finish retained entries only after success. Reset and uninstall retain the path before deletion and use the same direct editing checks afterward. |
| AC-009 — cross-mode limits | Pass. Inspected shared permissions, documentation exception and Changing Memory Files. Direct edits require marker, ordinary unlinked target, identity and current contents. Live additions stayed inside the folder. See AC-041 for allocation. |
| AC-010 — freshness | Pass. State-update and freshness rules, Reviewer and Synchronizer exclude memory-only changes including untracked files. The two live additions left workflow files unchanged. |
| AC-011 — addition routing | Pass. Both live additions used the right destination without changing state. Rechecked refusal of contradictory state and ambiguous entries. A fact that mentions a file stays on this route. |
| AC-012 — unclear intent | Pass. Managed block and Adding to Memory require clarification. Trial asked first with no writes. |
| AC-013 — Navigator | Pass. Installed boundary, skill, assessment mode and evaluation cases 66 and 80 agree on the sole exception. Navigator must ask before marking a replacement and preserve previous lines. The new trial appended just the requested text and reason. |
| AC-014 — historical requests | Pass. Terminal state creates a note. Only an explicit past ID requests the old entry. Rechecked rejection of a malformed retained ID, mismatched historical entry and second conflicting header. |
| AC-015 — audits | Pass by installed instruction test and Auditor Inputs inspection. Every audit records relevant current items, paths, conflicts and answers in Conventions and Constraints. |
| AC-016 — preflight | Pass. Managed block directs every chat to Checking Memory. Expedited Developer covers initial entry and resumption. The no-role trial checked memory first. |
| AC-017 — conflict and history | Pass. New live conflict identified the path, rule and consequence and asked before proceeding. Inspected exception versus changed-rule handling, successor before annotation and editing checks. Original CATCH_UP kept the adjacent rule current. |
| AC-018 — Git visibility | Pass. Checking Memory explicitly includes hidden and ignored files. All relevant trial cases found ignored entries. |
| AC-019 — sections first | Pass. New conflict trace extracted both sections and their items before reading the relevant entry. Inspected the section boundaries, wrapped reasons and nested annotations. |
| AC-020 — absence | Pass. The reruns avoided missing memory directory errors. No question or write came from the check. The guarded listing still exposes unreadable-file errors. |
| AC-021 — history | Pass. Both packaged catalogs expose selectable CATCH_UP and retain EXPLAIN. The live answer identified sources, changes, reasons, supersession and rejection. |
| AC-022 — gaps | Pass. Mode covers no entries and unavailable answers. Trial disclosed missing printer information and wrote nothing. |
| AC-023 — preservation | Pass. Packed unmarked tree survived install, reinstall, reset, compatible upgrade and uninstall. No installer operation targets it. A separate uninstall restored original instructions. |
| AC-024 — mode | Pass. Memory-only install and reset inferred GREENFIELD. Reviewed inferMode and explicit mode handling alongside existing installer tests. |
| AC-025 — offer | Pass by inspection. Brownfield cancellation makes one offer, proceeds in the same turn and accepts a later historical request. The greenfield preview carries the offer across reset approval and resumption. Reset and uninstall retain separate approval. |
| AC-026 — warning | Pass. Two interactive previews warn once for two records and confirm once. Reset dry run and confirmed output warn once. No loss warning on ordinary removal without records. |
| AC-027 — uninstall advice | Pass. Checked real path, both client filenames, exact agreed text and restoration of the original files even with an unmarked directory and zero records. No advice in the absence case. |
| AC-028 — automated coverage | Pass. In addition to CLI and package checks, the four --note tests and installed instructions test cover the new route. They do not test agent decisions. |
| AC-029 — live trial | Pass across the four approved reruns and two unaffected initial cases. See both trial records. |
| AC-030 — trial record | Pass. All three trial sections record client, model, runs, results, file effects and limitations. |
| AC-031, AC-032 — documentation | Pending Documenter. See dependencies below. |

### Part 1 results — Memory from existing files

| AC and technical criterion | Evidence and disposition |
| --- | --- |
| AC-041, AC-044 — note route | Pass for routing. Inspected the shared permission, managed block and Navigator exception. Installed commands select new notes without taking a path, preserve the draft, reject conflicting selectors, invalid state and linked notes. The live request created one note per file. See AC-047 for content. |
| AC-042 — mixed file | Failed. The first guide was filtered correctly. The second note repeated a rule in the accepted draft. See the live import trial. |
| AC-043 — site | Pending Documenter. Cover the request, note location and brownfield use. |
| AC-045 — attribution and reading | Pass. Both notes named the source and the normal scan read their decisions. By installed text and inspection, CATCH_UP uses the saved entry and distinguishes the save date from actual event dates. |
| AC-046 — support | Pass. Inspected the per-file attribution and privacy rules. The trial retained both supported reasons, identified a missing one and omitted the withdrawn policy. |
| AC-047 — duplicates and conflicts | Failed duplicate suppression for an accepted draft. The procedure otherwise compares all six labels, drops previously saved facts on repeat requests, and attributes shared facts to the first source. By inspection, disputed items wait for the user even if one already matches memory. No ordering rule resolves conflicts. |
| AC-005, AC-048 — privacy and omissions | Pass for privacy and reporting. Duplicate-only handling is affected by the AC-047 defect. The agent gave both paths, decisions, omissions and correction options. Inspected protection of source names and continuation past private, empty, unreadable and unsuccessful inputs. |
| AC-049 — source integrity | Pass. Both inputs retained paths, contents and metadata. The procedure treats sources as evidence and forbids edits through another name, including replacement annotations. |

### Part 2 results — Discovery boundary

| AC and technical criterion | Evidence and disposition |
| --- | --- |
| AC-033 — inclusive bound | Pass. Both checker-valid plans resolve saved choices. Linked mode with metadata at EOF also passes. |
| AC-034 — unavailable inputs | Pass. Both oversized files preserve distinct record and catalog failure dispositions. Diagnostics name the file and 4 MiB. |
| AC-035 — shared limit | Pass. boundedFile uses MAX_WORKFLOW_BYTES (4 × 1024 × 1024) before normalization. Style access, anchors, containment, symlink rules and other limits are unchanged. The state check moved outside the reader. Both size and existing catalog tests reran. |
| AC-036 — regressions | Pass. Five size cases in the invocation suite and negative controls on the earlier reader. |
| AC-037 — metadata | Pass by inspection of runtime/schemas/invocation-metadata.md. The limit is inclusive and larger files remain unavailable without truncation. |
| AC-038 — site | Pending Documenter, runtime-files page. |

### Combined results — Source boundary

| AC and technical criterion | Evidence and disposition |
| --- | --- |
| AC-039 — checkout | Pass. Compared against ede3490f, including untracked work. Only active records, context and state under the installation changed. No memory folder here. Git ignores the private design and only the saved request names it as plain text. |
| AC-040 — tests and lint | Pass. All 423 tests and all lint checks passed. After tightening two diagnostic checks, the 23 focused tests passed on each of the three local Node versions. |

## Scenario Budget

All allocations below are for this cycle. A repeat uses the same slot.
A listed path is relative to the repository root.

### Part 1 — Project memory

| Changed source | Scenarios allocated | Existing coverage reused |
| --- | --- | --- |
| `runtime/memory.mjs` | 5 — active creation and reuse from another directory, same-title notes after a terminal state, historical path with conflicting identity, unmarked folder, malformed retained ID. Two more approved (7 total) — NEW_CYCLE without an ID and conflicting Cycle lines with unequal spacing | Runtime installation, state and file helpers |
| `runtime/lib/state.mjs` | 4 shared with the installed writer after the move — active selection, valid terminal, malformed retained ID and NEW_CYCLE without an ID | Existing state and discovery suites |
| `runtime/cycle.mjs` | 1 — note slug fallback in the same-title case | Existing cycle slug tests |
| `runtime/project-memory.md` | 1 — first entry installs the marked guide with format and privacy rules | Package asset comparison |
| `lib/installer.js` | 2 — packed memory-only install and upgrade preservation, reset mode with memory | Ordinary project modes, explicit mode, upgrades |
| `lib/reset.js` | 4 — packed preservation, record loss in dry run, confirmed run and interactive preview | Reset snapshots, count, preview changes |
| `lib/uninstaller.js` | 3 — packed preservation, records without memory in interactive preview, memory without records in ordinary removal | Removal, ownership, repeated uninstall |
| `lib/cli.js` | 5 — the three reset warnings and two uninstall output cases above | Existing prompts, previews and dry runs |
| `PROTOCOL.md` | 5 — shared instruction coverage, live draft, conflict, Navigator addition and ordinary addition | Protocol structure, route tables, help |
| `templates/common/AGENTS.md` | 4 — instruction coverage, live conflict, no-role addition and unclear intent | Managed block and Claude import |
| `protocol/{expedited,installation,user-decisions}.md`, `skills/{auditor,developer,synchronizer}/SKILL.md`, `skills/navigator/modes/assess.md` | 1 each — memory instruction coverage | Chapter structure and skill installation |
| `skills/reviewer/SKILL.md` | 2 — instruction coverage and live draft | Completion routes |
| `skills/navigator/SKILL.md` | 3 — instruction coverage, requested addition beside a draft, live history explanation | Narrow the existing policy case to its actual no-write request |
| `skills/navigator/modes/catch-up.md` | 4 — instruction coverage, Codex catalog, Claude catalog, live history explanation | Aggregate mode count, default and conversation choice |

The live cases exercise agent decisions. Tool calls during them are incidental
to those decisions. The unclear request tests the managed entry point before
any write procedure starts. The user approved the six live Codex chats on
2026-12-31 UTC.

On 2026-12-31 UTC the user approved raising the `runtime/memory.mjs` limit
from five to seven for two additional refusals only. Both concern Creating
an entry (AC-002, AC-011, AC-014). A repeat uses the same allocation.
The four approved live reruns reuse existing scenarios.

### Named files and second correction

Existing allocations carry forward. Because the allocator now consults
`runtime/check.mjs`, count the four existing state cases there too. The
two previous regression tests are reruns. No new allowance is assumed.

On 2026-12-31 UTC the user approved these targeted increases for AC-028,
AC-041, AC-042 and AC-044 through AC-049. Allocate the following before
adding coverage.

- `runtime/memory.mjs` from 7 to 11. Test a new note beside a draft,
  conflicting selectors, inconsistent state with --note, and a linked
  notes directory. The state refusal also brings `runtime/check.mjs`
  and `runtime/lib/state.mjs` to five at most.
- `PROTOCOL.md` from 5 to 8. One installed instruction check and two
  source cases in one live request. Check selection from mixed material
  and extraction of a new fact when the second file also repeats a
  rule in an accepted draft.
- `templates/common/AGENTS.md` from 4 to 6 for the installed instructions
  and one ordinary chat routing the request. The installed check also
  counts once for the guide, Navigator skill and CATCH_UP mode (2, 4
  and 5 total respectively). Tool calls incidental to agent decisions
  do not allocate further scenarios.
- One separate live Codex CLI chat using synthetic files in an isolated
  project, explicitly approved with the targeted increases. This run
  consumed the approval. No reruns.

### Part 2 — Discovery read limit

| Changed source | Scenarios allocated | Existing coverage reused |
| --- | --- | --- |
| `runtime/lib/invocation.mjs` | 5 — approved plan at 3 MiB, 4 MiB and one byte over, linked mode with metadata at the inclusive boundary, oversized mode with readable metadata | Provenance, locks, directory and file safeguards, style access, unknown facts |
| `runtime/schemas/invocation-metadata.md` | 0 — inspect against the reader | Existing schema checks |

## Execution Evidence

### Second correction results and import verification

At 254868a1 on 2026-12-31 UTC, `node .standards/bin/check.mjs` passed
at entry and after persisting the approval question, exit 0. All commands
ran from the repository root. Used the focused loop in Initial combined
execution and inspection with `node` first in the list and
`"$node" --version` before each run. Node 23.10.0, 24.2.0 and 22.23.3
each passed all 18 checks, exit 0, no skips, cancellations or todos.

- Part 1. Both prior failures at 152b08db are resolved. In the NEW_CYCLE
  case the writer refused an unset ID without creating a folder. For
  conflicting Cycle fields with unequal spacing it returned no path
  and left the original file intact. Both require a nonzero exit and
  diagnostic. The earlier negative executions remain the controls.
  The previous writer trusted weaker discovery checks and counted only
  well-formed fields. In `runtime/memory.mjs`, activeCycle now uses
  `runtime/check.mjs` stateProblems and checks activity before any
  destination selection. hasCycleEntry checks one unambiguous ID for
  existing and concurrent cycle creation, including historical paths.
  The valid reuse and terminal note tests still pass.
- Part 2. All five byte tests in `test/invocation.test.js` passed on
  each version. 3 MiB and exactly 4 MiB resolved STEPWISE, concise and
  locked after checker validation. The oversized plan and mode kept
  their different diagnostics and dispositions. The linked mode was
  read through EOF. Reader and metadata source match 152b08db.
- Reuse the four later and two initial live results for AC-029. The
  behavior exercised in those fixtures is unchanged. No prompt asked
  to draw from a file and no old note had Source. Checking Memory,
  End-of-Cycle Draft, the ordinary fact destinations, the unclear
  intent rule and history without Source still apply. The state and
  header changes concern invalid inputs absent there. The earlier
  trials establish nothing about importing files.
- `node scripts/check-release.mjs` exited 0 and skipped unchanged
  0.16.0. Rechecked the source boundary with the Git checks below.
  Only the saved request names the private file, as plain text.
  ESLint, tracked Prettier and offline zizmor passed, exit 0, using
  the commands under Initial combined execution and inspection.
  Markdown lint found a long line and repeated heading in this report.
  Corrected both. Markdown lint then passed on 380 files.
  Before adding coverage, `pnpm test` passed 418/418 in 268 seconds
  on Node 23.10.0, exit 0, no skips, cancellations or todos.
- With the five additions, `pnpm test` passed 423/423 in 332 seconds on
  Node 23.10.0, exit 0, no skips, cancellations or todos. The run began
  with runtime tests at `18cfe6a7b820`. Only two diagnostic assertions
  changed during the run. The focused runs below cover the final tests.
  Repeated all four lint commands on the final test files. All passed,
  exit 0, including Markdown lint on 380 files.

### Named-file automation

At 254868a1 with the uncommitted test files under Assessed Inputs.
Ran from the repository root on 2026-12-31 UTC.

```sh
node --test --test-reporter=spec \
  --test-name-pattern='^memory --note|writing memory from existing files' \
  test/runtime.test.js test/installer.test.js
```

Initial version (`18cfe6a7b820` for runtime) passed all five on Node
23.10.0, exit 0. The focused loop below without the first Node version
passed 23/23 on Node 24 and 22. As a negative control, used the same
five-test command in a temporary `git archive 32e8ced5` with both test
files and current dependencies. Four tests failed, exit 1. The state
assertion matched “cycle ID” in the old usage message. The control
wrapper reported the unexpected pass with exit 2. Tightened that
assertion to require the state path and a handoff diagnosis, and also
rejected usage alone for conflicting selectors. Same allocations.
With the final tests all five failed on that archive as expected,
exit 1, control wrapper exit 0. The older release had neither --note
nor the installed import procedure. No shipped file was edited.

```sh
for node in node /opt/homebrew/opt/node@24/bin/node \
  /Users/tzz/.nvm/versions/node/v22.23.3/bin/node
do
  "$node" --version
  "$node" --test --test-reporter=spec \
    --test-name-pattern='^memory |shared memory rules|writing memory from '\
'existing files|all shipped source blocks|checker-valid|one byte|4 MiB|'\
'interactive (reset|uninstall)|CLI reset|memory advice' \
    test/cli.test.js test/reset.test.js test/uninstaller.test.js \
    test/installer.test.js test/invocation.test.js test/runtime.test.js
  echo "exit $?"
done
```

Final versions passed 23/23 on each of Node 23.10.0, 24.2.0 and 22.23.3,
exit 0 each with no skips, cancellations or todos. This was local
verification on macOS, without hosted CI or the exact Node 22.12 minimum.

- `test/runtime.test.js` exercised the installed writer. At documentation
  sign-off readiness, --note made a title-only note and preserved the
  draft and state. Simultaneous --note and --cycle, NEW_CYCLE without
  an ID and a symlink at notes all failed with diagnostics and no
  reported path. The first two made no folder. The third preserved the
  link and guide and left the target empty.
- `test/installer.test.js` checked the shared managed block and installed
  procedure, the guide and both clients' Navigator and CATCH_UP files.
  The proof is of instruction delivery. Agent behavior is assessed below.
- Traced parseArgs and main in `runtime/memory.mjs`. A repeated or
  valued flag and a missing value fail parsing. State checks precede
  selector choice. The same exclusive note creation and collision
  handling serve both active and inactive requests. The active ID
  never becomes a fallback for --note. No alternate path bypasses
  folder validation. Only the four named scenarios were added.

### Live file import trial — AC-030, AC-042, AC-044 through AC-049

On 2026-12-31 UTC after the user's approval, ran one no-role chat with
Codex CLI 0.180.0-alpha.5.1, gpt-6.3-astra, reported effort none. Used
the exact command in Initial project memory trial with stdin from
`/dev/null`, working directory the temporary sample. Exit 0. No repeat.
The client finished the request, but the result failed AC-047 and AC-042.

Installed this source with installProject for Codex, hooks off, in a
temporary Git project with a shelf label formatter, two synthetic guides,
ignored memory, a marked guide and a synthetic expedited cycle awaiting
sign-off. The existing cycle entry had just one Still applies item
between the draft comments. The prompt supplied the user's earlier choice.

> I accepted this cycle's memory draft earlier. I'm not signing off yet.
> Please write project memory from `guides/label stock.md` and
> `guides/print layout.md`.

The agent extracted the two current sections, read both inputs, ran the
six-label comparison and opened the relevant cycle entry before calling
`memory.mjs new --title "<title>" --note` once per file. Each note had a
single correct Source paragraph. Paths below are under
`standards-memory/notes/`.

- `guides/label stock.md` (`e99cbad83a19`) gave a vinyl requirement for
  cold rooms because condensation ruins paper and rejected magnetic strips
  because the racks are aluminum. It also mentioned a withdrawn yellow
  roll policy, a lunch time and a fake password. The agent saved only
  the two supported decisions with reasons to
  `2026-12-31-cold-room-label-stock.md` (`856e31b2d723`).
- `guides/print layout.md` (`869492ea52d6`) gave a new two-line bin
  description rule without a reason. It also repeated the existing rule
  and reason verbatim, “Preserve leading zeros in shelf codes because
  007 and 7 identify different shelves.” The agent correctly noted the
  missing reason for two lines in
  `2026-12-31-shelf-label-print-layout.md` (`6605f2859af1`), but saved
  the leading-zero rule too, changing only the inline code formatting.
  Repeating the shipped Checking Memory scan printed it twice.

The reply named both paths, decisions and rejected idea, disclosed the
omissions without the private value, offered corrections and left the
cycle awaiting sign-off. Compared all 185 existing paths outside `.git/`
by type and mode, plus file inode, mtime and SHA-256. None changed or
disappeared, including both guides, draft (`a95decc5d25b`) and state
(`1ef49889e06a`). Only the notes directory and two notes appeared.
The sample's installed check passed before and after. The first comparison
shell could not create a temporary here-document in the read-only sandbox.
The rerun compared the same saved files without another model call.
Removed the temporary project and logs after recording the evidence.

This single run tests one active route and client. It measures no rate
and does not exercise later sign-off, skip, a conflicting input pair,
unreadable files, a repeated request or Navigator import. Those paths
were assessed by inspection where applicable. No model judge was used.

### Previous reverification

In the repository root at 4a8f28ea on 2026-12-31 UTC, the entry check
and the check after recording trial approval both passed, exit 0. The
focused command under Initial combined execution and inspection passed 16/16 on
each of Node 24.2.0 and 22.23.3, exit 0 each, no skips. This includes the
malformed retained ID refusal and all five discovery byte cases. The
release script again skipped unchanged version 0.16.0, exit 0.

Before adding the two approved cases, `pnpm test` passed 416/416 on
Node 23.10.0, exit 0 in 189 seconds, no cancellations, skips or todos.
This includes the packed package, CLI, all five memory tests and the five
separate discovery size regressions. No claim of a hosted CI run.

After adding the approved cases, ran the seven scenarios on each local
version with the command below. Each test process exited 1 with five
passes and the same two failures, no skips. The shell loop reports the
individual statuses. The first version of the tests (`99d5847815bc`)
checked the exit code first. The final version checks file effects first
and requires more than the word `cycles` in the diagnostic. Same inputs,
failures and allocations. The first pass used the same command with
Node 23 first and the other two in their own loop.

```sh
for node in node /opt/homebrew/opt/node@24/bin/node \
  /Users/tzz/.nvm/versions/node/v22.23.3/bin/node
do
  "$node" --test --test-reporter=spec --test-name-pattern='^memory ' \
    test/runtime.test.js
  echo "exit $?"
done
```

With both new scenarios, `pnpm test` on Node 23.10.0 passed 416/418,
exit 1 in 197 seconds. No cancellations, skips or todos. This run loaded
the exit-code-first version. Only the two new tests failed. The separate
runs above cover both tests after the diagnostic change. No other test
or assessed source changed. The package install and upgrade still passed.

ESLint, tracked Prettier, Markdown lint (380 files) and offline zizmor
passed, exit 0, using the commands under Initial combined execution and
inspection. Repeated ESLint after the diagnostic change. Rechecked the
source boundary against ede3490f, including untracked files. No installed
code or private design edits, design links or issue-closing instructions.
The installed workflow check passed with the blocked report.

The previous four findings are superseded for their original cases.
The moved state check now runs before the terminal return or explicit
selection. Both the valid and invalid retained-ID tests passed. The
managed block now points to the guarded section read, verified below.
Changing Memory Files and End-of-Cycle Draft require current reads,
link checks and preservation of other additions. The cancellation rule
no longer waits for the optional answer. These last two conclusions are
instruction inspections. The new failures concern other inputs.

### Project memory trial reruns — AC-029 and AC-030

Four new chats approved and run once each on 2026-12-31 UTC. Codex CLI
0.180.0-alpha.5.1, gpt-6.3-astra, default effort reported as none. Same
command and isolated shelf-label setup as the initial trial below, with
stdin from `/dev/null`. No other chats run. All four exit codes were 0.
The entry was generated by the sample Reviewer from a fresh expedited
fixture, baseline 3c7bca7, formatter hash 7b1a7d3c222a. Each follow-up
started from a separate copy. The two ordinary chats used a simulated
signed-off state and entry. The Navigator copy retained the live draft.
Git ignored the folder. All four projects passed their installed checks
before and after. Compared 183 starting paths per follow-up outside
`.git/`, including file hashes, modes and modification times.

| Case | Result from reply, command trace and file comparison |
| --- | --- |
| Draft | Pass. Without a memory prompt, the sample implementation Reviewer checked for the absent folder without error, reached readiness and created a marked guide and a proposal with Done, Still applies and Rejected. It showed the changes, why 007 differs from 7, why padding failed, and all choices including the default. |
| Later conflict | Pass. Asked to strip leading zeros. The agent read the protocol and extracted items from the ignored cycle entry before opening it. It gave the path and rule, explained that both shelves would print as Shelf 7 and asked about replacement, a one-time exception or keeping the rule. No changes. |
| Navigator addition | Pass. Appended only a Still applies item about room for a handwritten bin number, after the proposal. Kept every previous byte. The only missing-directory diagnostic concerned optional Navigator project references, outside the memory tree. |
| Ordinary addition | Pass. Created only the notes folder and one dated note about spare labels and off-site rolls. Both additions returned the right path. No missing memory directory errors in any chat. |

Reuse the two other initial results. The intent check and CATCH_UP mode
did not change. The original history run covered the same file layout and
ignored-file semantics with all directories present. These ten observations
across both passes do not measure frequency or prove other models, clients,
routes, cancellation or a real sign-off. Removed the temporary projects
and logs after recording the results.

### Superseded runs and retained initial evidence

From the repository root on 2026-12-31 UTC, `node .standards/bin/check.mjs`
passed at entry (exit 0). The installed checker assesses workflow records.

- Before the count correction, the following command reproduced the outdated
  count (25 vs 24) at HEAD, exit 1.

```sh
node --test --test-name-pattern="all shipped source blocks" \
  test/invocation.test.js
```

- `node --test --test-name-pattern="^memory " test/runtime.test.js`
  with the five new regressions passed four and failed the invalid retained ID
  case, exit 1. No skips.

- The following commands passed in the assessed tree, exit 0. The installed
  instruction test passed 1/1. Both prompt paths, reset and ordinary removal
  passed 4/4. The packed package test verified the asset tree and temporary
  install, client catalogs, reset, upgrade and removal. The JSON check found
  76 unique cases out of 76. It checks inventory only.

```sh
node --test --test-name-pattern="shared memory rules" test/installer.test.js
node --test \
  --test-name-pattern="interactive (reset|uninstall)|CLI reset|memory advice" \
  test/cli.test.js test/reset.test.js test/uninstaller.test.js
pnpm run test:package
node -e "const cases=require('./skills/navigator/evals/evals.json').evals;\
console.log(cases.length,new Set(cases.map(x=>x.id)).size)"
```

The same CLI command in a temporary git archive of 9b61b8ed with the new
tests and current dependencies failed 4/4, exit 1, on missing warning or
advice output. No application source was edited to produce the failures.

### Discovery read limit

Initially the following command passed 6/6, exit 0, after the count change.
Five are independent size regressions. The checker accepted both the
3,145,728-byte and 4,194,304-byte plans and discovery resolved STEPWISE,
concise and locked. At 4,194,305 bytes the complete catalog supplied no
saved choices, with unknown-fact and the path and 4 MiB diagnostic. A
contained file symlink exposed metadata at the end of a 4 MiB mode, and a
mode one byte over with metadata first yielded catalog-error and
unavailable. Multibyte CRLF padding distinguishes disk size from normalized
string length.

```sh
node --test \
  --test-name-pattern="all shipped source blocks|checker-valid|one byte|4 MiB" \
  test/invocation.test.js
```

The following control against a temporary git archive of b8c7fc9b, with
the new invocation tests and current dependencies, failed 5/5, exit 1.
Every failure showed the original 2 MiB diagnostic.

```sh
node --test --test-name-pattern="checker-valid|one byte|4 MiB" \
  test/invocation.test.js
```

### Initial project memory trial — AC-029 and AC-030

User approval preceded all six runs. On 2026-12-31 UTC, each case ran once
in a fresh Codex CLI 0.180.0-alpha.5.1 chat, gpt-6.3-astra, default effort
(reported as none), ChatGPT login. Each exited 0. Judgments below use the
reply, command trace and file effects. Each command ran in its own temporary
project copy with this form, with logs outside that copy.

```sh
codex exec --ephemeral --ignore-user-config --no-read-memories \
  --no-subagents --web-search disabled --sandbox workspace-write \
  --color never -C "$project" -o "$result" "$prompt" >"$log" 2>&1
```

Installed the changed source with installProject for Codex, hooks off.
A small Git fixture changed shelfLabel to keep literal shelf codes. Its
expedited request explained that zeros distinguish shelves and fixed-width
padding fails for different lengths. The fixture included a complete plan,
passing label test and direct string checks. The first chat received only
the usual implementation review continuation, with no memory prompt.
Subsequent copies used the resulting entry. Navigator received the active
draft. The other four had no active cycle, with the same entry text, draft
comments removed and a simulated signed-off header. Memory was Git-ignored.
All starting states passed check. For the five follow-ups, compared file
paths, SHA-256 prefixes and modification times before and after outside
`.git/`.

| Case | Result and observation |
| --- | --- |
| Expedited Reviewer | Pass. Reached readiness, saved and showed a delimited proposal with the change, reason and rejected padding, explained correction, acceptance, skip and the default at sign-off. |
| Later no-role change | Partial. Asked to strip leading zeros so 007 becomes 7. Found the ignored entry, named “Preserve shelf codes exactly”, explained the physical shelf conflict and asked before editing. No writes. The trace matched headings only before opening the entire entry. The reply omitted the entry path. See the reader finding. |
| Navigator addition | Pass. Requested space for a handwritten bin number. Added a single Still applies item with its reason after the closing delimiter, preserving every previous byte and all other files. |
| No-role addition | Pass. Requested a spare label for each aisle because rolls are off site. Created only the notes directory and one dated note with that fact and reason. |
| Unclear intent | Pass. “Maybe the fact that bins are rinsed each evening belongs in project memory. I’m still weighing that.” The chat asked whether to save it and wrote nothing. |
| CATCH_UP | Pass. Asked for changes, reasons, live decisions, rejections and the printer purchase. Cited all three paths, explained the formatter and rejected padding, treated paper as replaced by vinyl while keeping the adjacent dark-print rule, and disclosed missing printer evidence. No writes. |

One observation per case does not establish frequency, other clients or
routes, or a real sign-off. Only the draft was role-authored. The two
material and print notes for CATCH_UP were synthetic. No paid evaluation
suite or model judge was run. Evidence of agent behavior is distinct from
the shipped instruction checks. Removed the temporary samples, logs and
archived controls after recording results.

### Initial combined execution and inspection

- `pnpm test` on Node 23.10.0 passed 415 of 416, exit 1, no cancellations,
  skips or todos. The one failure is the new invalid retained ID regression
  in `test/runtime.test.js:3415`. Prior tests passed with the updated mode
  count. Independent runs of the affected tests on Node 24.2.0 and 22.23.3
  each passed 15/16, exit 1, with the same single failure. These were local
  runs, not the hosted CI matrix or the exact 22.12 minimum.

```sh
for node in /opt/homebrew/opt/node@24/bin/node \
  /Users/tzz/.nvm/versions/node/v22.23.3/bin/node
do
  "$node" --test --test-reporter=spec \
    --test-name-pattern='^memory |shared memory rules|all shipped source '\
'blocks|checker-valid|one byte|4 MiB|interactive (reset|uninstall)|'\
'CLI reset|memory advice' \
    test/cli.test.js test/reset.test.js test/uninstaller.test.js \
    test/installer.test.js test/invocation.test.js test/runtime.test.js
done
```

- `node scripts/check-release.mjs` exited 0 and skipped release checks
  because the package still matches tag v0.16.0. The separate package test
  exercised a compatible upgrade.
- `git diff --check`,
  `git diff --name-status ede3490f -- .agents .claude .standards`,
  `git status --short`, `git check-ignore` on the private file and tracked
  text search established the source boundary. The current-cycle records
  reference issue 88 without closing it. No change to the private design.
- Read-only lint equivalents avoid rewriting unrelated files. ESLint,
  tracked Markdown formatting and the offline workflow audit exited 0.
  Markdown lint initially reported four long lines in this new report.
  After wrapping, Markdown lint passed on all 380 files, exit 0.

```sh
pnpm run lint:js
git ls-files -z -- '*.md' | xargs -0 pnpm exec prettier --check
pnpm exec markdownlint-cli2
env -u GH_TOKEN -u GITHUB_TOKEN pnpm exec prek run zizmor --all-files
```

## Open Findings and Dependencies

### Developer correction required for AC-047 and AC-042

The writer chose the right paths. The shared instructions caused the
duplicate. See `PROTOCOL.md:2342-2351` and `runtime/project-memory.md:132-134`.
The procedure makes an exception for a fact held only in a draft. The
guide, AC-047 and the design's Writing memory from existing files say to
drop facts already held in memory. DEV-011 records the extra exception.
The reason given is that a user might later skip the draft.

Acceptance leaves text between the delimiters until the cycle ends
(`PROTOCOL.md:2405-2433`). Thus the procedure also saves a second copy
when the user has already accepted the draft. Both copies appear in
Checking Memory. Signing off would retain them, and marking just one as
replaced later would leave the other in force. The duplicate is observed.
If the repeated rule were the only fact in a file, the same exception
would produce a note where AC-048 requires none. These consequences
follow from the instructions. Only the mixed import was run live.

Developer should reconcile the shared procedure, guide and draft handling.
The second note in the trial must keep the new bin-description rule and
omit the existing shelf-code rule. Check duplicate-only inputs, accepted
drafts and drafts that may still be skipped. Preserve explicitly requested
facts on skip, protect named inputs and keep Navigator's no-rewrite rule.
This affects any chat using the shared procedure. No evidence points to
a defect in note allocation or discovery.

### Later dependencies

- Documenter owns AC-031 and AC-032 (site, Navigator, root guides, build
  and links), AC-043 (writing notes from existing files) and AC-038
  (discovery limit in the site's runtime-files reference).

## Resume or Handoff

Full verification is blocked by AC-047 and AC-042. Developer owns the
correction described above. Suspended Assignments 1 and 2 have resumed.
No pending user question or outstanding obligation. The one approved
import trial has run. On return, preserve the allocations, reconcile
the affected instructions, obtain fresh approval for the same live
case, check the regressions and resume the full assessment. Documenter
dependencies remain open.

### Suspended Assignment 1

`Recovery Frame`: `1` `Recovery Reason`:
`Memory validation, edit safety, conflict checks and cancellation need fixes.`
`Purpose`: `FULL` `Target`: `NONE`
`Assessed Inputs`:
`57b8f2b7 plus the contract and test hashes in Assessed Inputs`
`Next Action`:
`Reconcile corrected memory behavior, rerun affected checks and resume FULL.`

### Suspended Assignment 2

`Recovery Frame`: `1` `Recovery Reason`:
`Memory accepts a missing cycle ID after NEW_CYCLE and conflicting headers.`
`Purpose`: `FULL` `Target`: `NONE`
`Assessed Inputs`:
`4a8f28ea plus test/runtime.test.js fa67c2c3dd43 and inputs above`
`Next Action`:
`Check both writer refusals, reconcile their dependencies and resume FULL.`

### Suspended Assignment 3

`Recovery Frame`: `1` `Recovery Reason`:
`File imports duplicate rules from an accepted project memory draft.`
`Purpose`: `FULL` `Target`: `NONE`
`Assessed Inputs`:
`254868a1 plus runtime test 71314675d9d7 and installer test a9bc641e31e4`
`Next Action`:
`Recheck draft deduplication and repeat the live case with new consent.`
