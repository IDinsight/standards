<!-- STANDARDS
Artifact: VERIFICATION
Cycle: add-project-memory-and-raise-the-20261230T212409Z-217aec9f
-->

# Verification Report

`Cycle`: `add-project-memory-and-raise-the-20261230T212409Z-217aec9f`
`Mode`: `REVERIFY` `Status`: `BLOCKED` `User Style`: `tony`
`Assessment Purpose`: `FULL` `Assessment Target`: `NONE`

## Assessed Inputs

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

All 40 current conditions apply. The development plan covers the shipped
changes in DEV-001 through DEV-008 and their combined checks in DEV-009.
Repository evidence supports the outcomes below with the listed exceptions.
No step remains scheduled for a later increment. Test names refer to the
files in the execution record. Inspection assesses what the instructions
require. Only the six cases in the trial have live agent evidence.

### Part 1 results — Memory boundaries

| AC and technical criterion | Evidence and disposition |
| --- | --- |
| AC-001 — first write | Pass. Runtime active entry test starts with no folder and verifies the marked guide at the installed root from another working directory. The guide covers manual and tool additions and the Git warning. |
| AC-002 — allocation | Failed on two invalid inputs. Creation from another directory, valid reuse, distinct notes, plain identity mismatch and malformed retained ID behave correctly. A contradictory handoff selects a note and an ambiguous header allows reuse. See both findings. |
| AC-003 — shared Markdown | Pass. Compared the entry header, guide, Entry Format and the actual draft and note. All six labels, UTC dates, reasons, Links and delayed Ended agree. |
| AC-004 — marker and ownership | Pass for folder ownership. Unmarked guide is refused unchanged. Reviewed missing guide, explicit consent and marker checks in prepareFolder and Changing Memory Files. The separate entry identity failure is under AC-002. |
| AC-005 — privacy | Pass by guide test and Entry Format inspection. Omit and disclose unsafe text, including title, ID and links. No save if nothing safe remains. |
| AC-006 — route and presentation | Pass. Installed instructions and route table assign full and documentation to Synchronizer, shorter and expedited to implementation Reviewer. The expedited trial produced and showed its own draft. |
| AC-007 — user choices | Pass by inspection. End-of-Cycle Draft now works from the current file, corrects only the selected text, keeps accepted text by default and removes only the delimited proposal on skip. It protects later additions and leaves damaged boundaries untouched. Live Navigator preserved the proposal. |
| AC-008 — actual outcome | Pass by inspection. Readiness after rework and direct recovery preserve corrections. Sign-off and cancellation finish retained entries only after success. Reset and uninstall retain the path before deletion and use the same direct editing checks afterward. |
| AC-009 — cross-mode limits | Pass. Inspected shared permissions, documentation exception and Changing Memory Files. Direct edits require marker, ordinary unlinked target, identity and current contents. Live additions stayed inside the folder. Allocator identity is assessed separately under AC-002. |
| AC-010 — freshness | Pass. State-update and freshness rules, Reviewer and Synchronizer exclude memory-only changes including untracked files. The two live additions left workflow files unchanged. |
| AC-011 — addition routing | Partial. Both addition reruns used the right destination and left state unchanged. The installed writer still created a note for contradictory state. It also returned an ambiguous entry for editing. |
| AC-012 — unclear intent | Pass. Managed block and Adding to Memory require clarification. Trial asked first with no writes. |
| AC-013 — Navigator | Pass. Installed boundary, skill, assessment mode and evaluation cases 66 and 80 agree on the sole exception. Navigator must ask before marking a replacement and preserve previous lines. The new trial appended just the requested text and reason. |
| AC-014 — historical requests | Partial. Valid terminal notes, malformed retained ID refusal and opt-in selection agree with the design. The explicit historical path still accepts a second conflicting header with extra space. |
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
| AC-028 — automated coverage | Pass for automated coverage. The installed writer, CLI, catalogs, instructions and package are covered. Two new failures block AC-040. |
| AC-029 — live trial | Pass across the four approved reruns and two unaffected initial cases. See both trial records. |
| AC-030 — trial record | Pass. Client, model, runs, effects, limitations and reuse recorded in both trial sections. |
| AC-031, AC-032 — documentation | Pending Documenter. See dependencies below. |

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
| AC-040 — tests and lint | Failed. Both new memory refusals fail consistently on all three local Node versions. See Reverification. |

## Scenario Budget

All allocations below are for this cycle. One targeted increase. A repeat
uses the same slot. A listed path is relative to the repository root.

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

### Part 2 — Discovery read limit

| Changed source | Scenarios allocated | Existing coverage reused |
| --- | --- | --- |
| `runtime/lib/invocation.mjs` | 5 — approved plan at 3 MiB, 4 MiB and one byte over, linked mode with metadata at the inclusive boundary, oversized mode with readable metadata | Provenance, locks, directory and file safeguards, style access, unknown facts |
| `runtime/schemas/invocation-metadata.md` | 0 — inspect against the reader | Existing schema checks |

## Execution Evidence

### Reverification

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

Both failures belong to Developer under Creating an entry and Folder
ownership and contents. They prevent the full gate under AC-040. The
runtime must determine one unambiguous destination before it authorizes
a write. Neither case needs a change to discovery's size behavior.

- AC-002, AC-011. In `test/runtime.test.js:3426` start with a fresh
  brownfield installation. Set Kind to NEW_CYCLE, From to SIGNED_OFF
  and give the handoff a reason, leaving Id and CycleMode UNSET.
  The installed checker reports that Kind must still be INITIAL.
  `node .standards/bin/memory.mjs new --title Labels` exits 0, creates
  the memory tree and reports a new `standards-memory/notes/` file
  named `2026-12-31-labels.md`.
  In `runtime/lib/state.mjs:220-240` the shared check recognizes the
  handoff kind but never reconciles it with the missing ID. Compare
  `runtime/check.mjs:129-140`. In `runtime/memory.mjs:61-65` an unset ID
  then takes the note route. Refuse contradictory state before preparing
  the folder or choosing any destination, including explicit historical
  selection. Keep legitimate initial and terminal saves working. The
  read-only discovery helper has a different purpose from a writer.
- AC-002, AC-011, AC-014. In `test/runtime.test.js:3436` use the requested
  historical path and put a second Cycle line naming another ID after
  the valid one. The second line has two spaces after the colon. The
  writer exits 0 with `existing` and that path. The original bytes and
  directory are intact, but this tells an agent it may edit a file of
  uncertain identity. In `runtime/memory.mjs:97-106`, hasCycleEntry
  counts only lines that already match the strict single-space pattern.
  Check for one unambiguous Cycle field before accepting its value.
  Refuse duplicate or malformed declarations without returning a usable
  path. This predicate serves active and historical reuse and the
  creation-race recheck.
- Documenter owns AC-031 and AC-032 (site, Navigator, root guides, build
  and link checks) and AC-038 (discovery limit in the site reference).
  No user question or outstanding obligation is pending.

## Resume or Handoff

Full verification is blocked on the two Developer corrections above.
The first assignment resumed in this pass. Suspended Assignment 2 now
preserves the full assessment for the next return. All ten approved live
chats have run. Reuse applicable evidence for unchanged behavior and
obtain approval before any additional chats. Recheck the writer, shared
state and discovery, then the full suite, lint and acceptance inventory.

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
