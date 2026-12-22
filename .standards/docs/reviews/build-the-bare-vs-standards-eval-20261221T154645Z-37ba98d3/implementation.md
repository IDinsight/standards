<!-- STANDARDS
Artifact: REVIEW
Cycle: build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3
ReviewKind: IMPLEMENTATION
-->

# Review Report

`Cycle`: `build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3`
`ReviewKind`: `IMPLEMENTATION` `Status`: `COMPLETE` `User Style`: `tony`

## Assessed Inputs and Scope

- Cycle mode `STANDARD`, completion policy `FULL_DELIVERABLE`. Current
  acceptance set `AC-001` to `AC-059`; `AC-057` to `AC-059` are new in the
  summary rework. No retired IDs.
- Records (SHA-256, first 12 hex digits), current: scope `d2ed3b30fb2b`
  (rework, commit `6f1a015c`, unchanged since the last pass), design
  `17b211bdd066` (D17 and Build Plan step 14 for F-002, commit `dd97805b`),
  development plan `d68ee10d65ca` (`COMPLETE`; DEV-010, DEV-012 and DEV-015
  reopened for D17 and `DONE` again, commit `2e37ece5`), verification report
  `d74ccc328bcb` (`COMPLETE`, `FULL`, `REVERIFY`, commit `b4df8998`),
  `.standards/CONTEXT.md` `dd2b24bdced2`, study plan
  `graveyard/long_horizon_evals_v2/PLAN.md` `508e09778ae2`. This report before
  this pass: `e4dd591517a1`.
- Superseded: design `a595bf5af93b`, plan `1908f5f10322`, verification
  `12816b9e9350` (the summary-rework pass, which opened F-002); scope
  `0d1696e1b2e4`, design `6d85e7b3d5bd`, plan `e2bc3adae90d`, verification
  `6abac718d4bb` (the F-001 re-review); design `47693dbd5d72`, plan
  `46487d0bf21a`, verification `021c5af6505b` (the first pass).
- Repository: branch `tz6/evals`, `HEAD` `b4df8998`, clean tracked tree apart
  from this report and `STATE.md`. Comparison range: cycle start `8745aab5` to
  `HEAD` for tracked files (only this cycle's records, `CONTEXT.md` and
  `STATE.md`), plus the build folder `graveyard/long_horizon_evals_v2/`, which
  Git ignores. Build identity by Tester's command: `d0bf797633a2bafb` (was
  `a4128d1f0dd5c6c9`). Build files changed for D17, each matching the plan
  and Tester's report: `lib/driver.mjs` `72790915788d`, `lib/checks.mjs`
  `3afc85e83793`, `lib/summary.mjs` `12bf7a150d00`, `test/cases/loop.mjs`
  `f64c845c0219`, `test/cases/judge.mjs` `1392e23f5c6d`,
  `test/cases/checks.mjs` `6f8ce5cbe97d`, `test/cases/summary.mjs`
  `1d2f4420284c`, `README.md` `81ada9e4c5d7`. `lib/judge.mjs` is unchanged
  (`09e61bd33bd5`). No build file is newer than the verification report.
- Tags: `v0.15.2` -> `392638249c1d`; `eval/noref-0.15.2` -> `030c5201a315`.
- Project references loaded: `NONE` (`.standards/project-references/reviewer/`
  does not exist).
- Inspected for this pass: the design diff `3bad52d5..dd97805b` (D9, D15, D17,
  **Command line**, **Run records**, **Stand-in rule check**, **Summary
  rules**, **Bias-check figures**, the self-test list, the criteria for
  `AC-031`, `AC-036`, `AC-048` and `AC-057`, step 14 and the risks); in
  `lib/driver.mjs`, `readRun`, `currentAttempts`, `doneAttempt`,
  `latestAttempt`, `endedAt`, `finalWorkspace`, `planAttempt`,
  `markUnfinished`, `replaceAttempts` and the new attempt record; in
  `lib/judge.mjs`, `copySources` and `notReady`; the rule check's attempt list
  in `lib/checks.mjs`; `leftOutReason`, `effort` and `biasAttempts` in
  `lib/summary.mjs`; the new and changed loop cases; the README's judging,
  rule check and `--again` text; the plan's D17 rerun evidence and Tester's
  D17 reconciliation. Excluded: the owner-run steps (Docker, paid calls),
  which the cycle forbids.
- Session: this review runs in a session that holds no authoring history for
  the artifacts under review. Model identity of the authoring sessions is not
  known.

## Contract and Evidence Assessment

| Obligation / criterion | Assessed evidence | Current disposition |
| --- | --- | --- |
| AC-001, AC-002 / D13 | `framework/build-noref.mjs`; `framework build --check` run here | Supported |
| AC-003 | `git rev-parse` of the tag; Tester's remote check; no push in code | Supported |
| AC-004 / D13 | Self-test installs from both archives (25 and 0 references) | Supported |
| AC-005, AC-006, AC-007, AC-008 | `project/requests.md`, `answers.md`, `survey-export.csv` read | Supported (files unchanged) |
| AC-009, AC-010, AC-011 | `project/checklist.md` (15/11/9/4 checks, 13 `reference` at milestone 1) | Supported (unchanged) |
| AC-012 | 17 cited lines at `v0.15.2` match their checks | Supported (unchanged) |
| AC-013 | `project/rubric.md` | Supported (unchanged) |
| AC-014 | `prompts/standin.md`, `standin-rules.md`; prompt build in `lib/standin.mjs` | Supported (unchanged) |
| AC-015 / D6 | `actionProblems` shape and handoff checks; self-test | Supported (unchanged) |
| D6, design **Stand-in** (`next_request`, starting cycle ID) | `lib/standin.mjs`, `lib/driver.mjs`; stand-in and loop cases | Supported; F-001 resolved |
| AC-016, AC-017 | `lib/checks.mjs` reads `currentAttempts`; `prompts/standin-check.md`, `spec-audit.md`; rule check cases | Supported, rechecked for D17 |
| AC-018, AC-019 | `image/Dockerfile` pins and evidence comment; `lib/config.mjs` | Supported for the definition; image unbuilt (owner step) |
| AC-020, AC-021, AC-022, AC-023, AC-024 / D3, D4, D8 | `lib/docker-env.mjs`, `lib/redact.mjs`; self-test command checks | Supported (unchanged) |
| AC-025 | `lib/driver.mjs` first messages; self-test | Supported |
| AC-026 / D5 | `lib/claude.mjs` session command and idle rule | Supported; see limitation L-02 |
| AC-027 | `lib/driver.mjs` action handling; milestone 2 and 3 loop case | Supported |
| AC-028, AC-029, AC-030, AC-032 / D7 | `lib/driver.mjs`, `lib/standin.mjs` cap; loop cases; `readRun` refuses an attempt without `replaced` | Supported, rechecked for D17 |
| AC-031 / D9, D15, D17 | `planAttempt`, `replaceAttempts`, `endedAt`, `currentAttempts`; the `--again` loop cases and the D17 loop case; planted defect here | Supported; F-002 resolved |
| AC-033 | Stranger part with handoffs off; self-test | Supported |
| AC-034, AC-035, AC-036, AC-037, AC-038, AC-039, AC-040 / D10, D11, D17 | `lib/judge.mjs` (`notReady` reads `latestAttempt`, which reads current attempts; `copySources` uses the stalled milestone for later ones); judge prompts; judge cases and the D17 loop case | Supported; F-002 resolved |
| AC-041, AC-042, AC-043, AC-044, AC-045, AC-046, AC-047 / **Summary rules** | `lib/summary.mjs`; the seven earlier summary cases | Supported |
| AC-048 / **Summary rules**, **Stand-in rule check**, D17 | `leftOutReason` compares the rule check with `currentAttempts`; summary and D17 loop cases | Supported, rechecked for D17 |
| AC-057 / D15, D16, D17, **Run records**, **Bias-check figures** (attempts) | `biasAttempts` reads every attempt by status, replaced or not; summary attempts case; D17 loop case (B counts 1 failed, 1 stopped, 1 superseded) | Supported |
| AC-058 / D16, **Bias-check figures** (not `reference`) | `subsetRates`, `biasFigures`; independent subset count in the last pass (2, 7, 13) | Supported (unchanged by D17) |
| AC-059 / D16, **Bias-check figures** (trigger source) | `triggerGroup`; independent grouping of all 39 checks in the last pass | Supported (unchanged by D17) |
| AC-057 to AC-059 / D16 (reporting only) | `buildSummary`: rules, difficulty and blinding read only `context.rates`, `context.pairs` and guesses; "the rules do not change" case, extended for D17 | Supported |
| AC-049, AC-050 / D14 | Self-test run here: 140 passed, no key, no Docker | Supported |
| AC-051, AC-052, AC-053, AC-054 | `README.md` judging, rule check and `--again` text read against D17; Tester's command runs; 79 `lh2.mjs` lines, all with `EVAL_ENV_FILE=/dev/null` | Supported |
| AC-055, AC-056 | Tracked diff; static scan in the self-test | Supported |

Tester's evidence was checked against the code, and the D17 cases were read for
what they assert. Reviewer runs below are diagnostics, not acceptance evidence.
AC rows whose files did not change for D17 keep their earlier evidence: D17
changed only how attempts are marked and which ones count, in the eight files
above, and none of those rows rests on them.

## Checks and Results

All commands ran on 21 Dec 2026, without the API key and with
`EVAL_ENV_FILE=/dev/null`. No Docker command and no paid call ran.

F-002 re-review, at `HEAD` `b4df8998`, build identity `d0bf797633a2bafb`:

- Record and build-file hashes recomputed: all match the values above, the
  plan and Tester's report. `find ... -newer` the verification report lists no
  build file. `node .standards/bin/check.mjs` before this edit: "STANDARDS
  check passed."
- Repository root: `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node
  graveyard/long_horizon_evals_v2/lh2.mjs selftest`: 140 passed, 0 failed,
  exit 0; no `lh2-` folder left in `$TMPDIR`, no `results/` folder.
- The D17 loop case runs the sequence from F-002 (milestone 1 done, milestone 2
  stopped then failed, milestone 1 with `--again` stalled, stranger test done).
  It asserts that `judge prepare --stage 2` refuses on the current failed
  attempt before `--again`. After `--again` it goes ahead, with the milestone 2
  and 3 copies made from `m1/a2`. The rule check reads only `m1/a2` and
  `s/a1`, and the summary still counts the two replaced attempts as stopped
  and failed. This covers the reproduction from the last pass. Tester's
  scratch run covers the same sequence one milestone later.
- Planted defect, served in memory by a Node load hook (no file edited;
  `lib/driver.mjs` hash unchanged after): `--again` replacing only the parts
  after the named one, not the named part itself, gives 136 passed, 4 failed
  (the stall case, the snapshot `--again` case, the kept-status case and the
  D17 loop case). A no-op change through the same hook: 140 passed.
- Code reading: `currentAttempts` is the only filter on `replaced`. The
  driver's `doneAttempt`, `latestAttempt` and `endedAt`, the judge's
  `notReady` (through `latestAttempt`), the rule check and the summary's
  coverage test all read it. `biasAttempts` reads `run.attempts` by status, as
  D17 says. `planAttempt` runs before `replaceAttempts`, so a refused
  `--again` changes no record. `readRun` refuses an attempt without a boolean
  `replaced`, and no code accepts older records, which matches the design and
  the user style.
- `lh2.mjs framework build --check`: builds `030c5201a315`, the expected
  commit, exit 0.
- `git diff --name-only 8745aab5 HEAD`: only this cycle's records,
  `CONTEXT.md` and `STATE.md`.

Earlier passes (the summary-rework pass at `d1186ce9`, the F-001 re-review at
`50397045` and the first pass) are superseded where D17 changed their inputs.
Their results for unchanged files still apply, as the table says.

## Findings

### F-001 — the sign-off check passes without a new sign-off in milestones 2 and 3

`Severity`: `P2` `Status`: `RESOLVED` `Owner`: `Architect` `FailureType`:
`ARCHITECTURE`

- **Reference:** design "Stand-in contract", `next_request` bullet, design
  `47693dbd5d72`; `lib/standin.mjs` lines 81-84 (`d10210a4f1f9`);
  `lib/driver.mjs` lines 207 and 319 (`8d1c96d19f1d`). D6, AC-027.
- **Failure case:** in version A or C, milestone 2 copies the milestone 1
  snapshot, which always shows `SIGNED_OFF`, so an early `next_request` in
  milestone 2 or 3 passed the check.
- **Impact:** a stand-in mistake in milestone 2 or 3 lowered A or C scores
  only, biasing the main comparison.
- **Evidence:** code reading; no case started a milestone from a signed-off
  snapshot.
- **Smallest correction:** require a sign-off made in this milestone, for
  example a cycle ID other than the starting one.
- **Reassessment:** resolved at `HEAD` `50397045`, build identity
  `c9ec85b58cfb1808`: the design and code require `SIGNED_OFF` with a set
  `Active Work.Id` other than the attempt's starting one, and removing the
  comparison fails 2 cases. Neither the rework nor D17 changed
  `lib/standin.mjs` or the stand-in part of `lib/driver.mjs`.

### F-002 — after `--again`, a run that ends early can never be judged in stage 2

`Severity`: `P2` `Status`: `RESOLVED` `Owner`: `Architect` `FailureType`:
`ARCHITECTURE`

- **Reference:** design `a595bf5af93b`: D15, the **Command line** rule that
  `judge prepare` refuses a run whose latest attempt is `failed` or
  `stopped`, D9 ("judging refuses a run until it has ended or finished"), and
  the risk "Failed attempts after `--again`" ("`judge prepare` waits until
  that milestone runs again, which `--again` requires anyway").
  `lib/driver.mjs` `supersede` and `planAttempt` (`c1f02fb02470`);
  `lib/judge.mjs` `notReady` lines 116-128 (`09e61bd33bd5`). AC-031, AC-036,
  AC-057.
- **Failure case:** a study run has a failed or stopped attempt at milestone
  2 or 3. The owner runs an earlier milestone again with `--again`, and that
  new attempt stalls, so the run ends there (D9). D15 keeps the failed
  attempt as a current attempt. The driver refuses the later milestone for
  good, because the run has ended. But `judge prepare --stage 2` still reads
  that kept failed attempt as the milestone's latest one and refuses the run.
  Reproduced: `m1 a1 superseded, m2 a1 failed, m1 a2 stalled, s a1 done`
  gives "its latest milestone 2 attempt (a1) is failed".
- **Impact:** `judge prepare` refuses the whole stage while any run is not
  ready, so stage 2 could not be judged for any run. The owner's only ways
  out were to run the stalled milestone again until it did not stall, which
  discards a stall that should count, or to edit `run.json` by hand.
- **Evidence:** the reproduction through the build's local env and fake
  `claude`; code reading of `latestAttempt`, `notReady` and `planAttempt`.
- **Smallest correction:** Architect states how judging treats a kept
  `failed` or `stopped` attempt at a milestone after the one where the run
  ended, so that D9 and D15 agree, and the bias-check count still includes
  it. Developer implements it; Tester adds a case for this sequence.
- **Reassessment:** resolved at `HEAD` `b4df8998`, build identity
  `d0bf797633a2bafb`. Design D17 (`17b211bdd066`) splits the two things that
  status used to decide. Status says how an attempt ended, which the
  bias-check count reads. A new `replaced` field says whether it still counts.
  `--again` sets `replaced` on every attempt of its part and every later part,
  whatever the status. Judging, the rule check and the summary's coverage test
  read only current attempts, defined once in `lib/driver.mjs`. D9 now says a
  milestone after the end has no current attempt. The wrong risk note was
  rewritten. The code matches: `notReady` reads `latestAttempt`, which now
  returns null for a milestone whose attempts were all replaced, so the
  readiness rule falls through to `copySources`, which judges it on the
  stalled milestone's snapshot. The self-test runs the F-002 sequence and
  passes (140 passed). Tester's planted defect (`latestAttempt` reading every
  attempt) fails that case, and so does my own (`--again` not replacing the
  named part), along with 3 other cases. A current failed attempt still
  blocks `judge prepare`, so the earlier protection stays. The README's
  judging, rule check and `--again` text match D17.

## Questions, Limitations, and Later Dependencies

- **L-01 — owner-run steps unverified.** Image build, pins, model recognition,
  skill loading over stream-json, and session totals need the owner's Docker
  and paid runs. The README smoke run checks them. This does not block this
  gate: the cycle forbids those runs.
- **L-02 — idle detection and late events.** In Claude Code 2.1.319, print
  mode can write background-task events after a `result`; the driver may then
  wait with no time limit. The design accepts that a hung session runs until
  the owner stops it, and the smoke run covers background jobs. Not a
  finding.
- **L-03 — bias figures on recorded results only.** The new figures are
  checked on synthetic results; the first real check is the owner's summary.
  Not a finding: the code paths are the same ones the rules already use.
- **L-04 — `--again` and stage 2 readiness checked through the local env
  only.** The F-002 sequence runs through the build's local env and fake
  `claude`, not Docker. Not a finding: D17 changes only run records and which
  attempts are read, and no Docker step reads `replaced`.
- Later dependencies: `NONE`.

## Progress and Conclusion

- Re-review of F-002 after recovery frame 2 (`ARCHITECTURE`, `RerunThrough:
  TESTING`, popped by Tester) is complete, and so is the re-review of the
  rework under recovery frame 1 (user rework, `RerunThrough:
  REVIEWING_IMPLEMENTATION`, `ResumeAt: DOCUMENTING`). Changed inputs since
  the last pass: design, plan, verification report and eight build files; the
  scope did not change. AC-016, AC-028 to AC-032, AC-034 to AC-040, AC-048,
  AC-049 to AC-054 and AC-057 were rechecked against current content; every
  other row rests on unchanged files and keeps its earlier evidence.
- Gate: passes. F-001 and F-002 are resolved, no new finding is established,
  every current AC and technical criterion has current evidence, and no later
  dependency remains.
- Next: this review is frame 1's `RerunThrough`, so frame 1 is popped and the
  workflow resumes at `DOCUMENTING` with `Handoff.Kind: RESUME`. The recovery
  stack is then empty.
- Plain-language summary: the work can move forward to documentation. The
  problem I found last time is fixed. Each attempt now records two separate
  things: how it ended, and whether a later `--again` replaced it. Judging and
  the stand-in rule check skip replaced attempts, so a run that stalls after
  `--again` can still be judged. The attempt counts in the summary still
  include the replaced failed and stopped attempts. I ran the self-test (140
  passed), and I broke the fix on purpose to check that the tests catch it.
  They did. Docker and paid steps remain unchecked, as before. Passing this
  gate does not finish the cycle: documentation, final review and
  synchronization are still to come.
