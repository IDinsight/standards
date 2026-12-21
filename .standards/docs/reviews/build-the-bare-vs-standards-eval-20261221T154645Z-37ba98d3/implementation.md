<!-- STANDARDS
Artifact: REVIEW
Cycle: build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3
ReviewKind: IMPLEMENTATION
-->

# Review Report

`Cycle`: `build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3`
`ReviewKind`: `IMPLEMENTATION` `Status`: `BLOCKED` `User Style`: `tony`

## Assessed Inputs and Scope

- Cycle mode `STANDARD`, completion policy `FULL_DELIVERABLE`. Current
  acceptance set `AC-001` to `AC-059`; `AC-057` to `AC-059` are new in the
  summary rework. No retired IDs.
- Records (SHA-256, first 12 hex digits), current: scope `d2ed3b30fb2b`
  (rework, commit `6f1a015c`), design `a595bf5af93b` (D15, D16,
  **Bias-check figures**, step 13, commit `30df7a34`), development plan
  `1908f5f10322` (`COMPLETE`, `AUTONOMOUS`, `AFTER_IMPLEMENTATION`,
  `Current Increment: NONE`; DEV-015 and DEV-016 `DONE`, commit `1218369d`),
  verification report `12816b9e9350` (`COMPLETE`, `FULL`, commit `d1186ce9`),
  `.standards/CONTEXT.md` `dd2b24bdced2`, study plan
  `graveyard/long_horizon_evals_v2/PLAN.md` `508e09778ae2`. This report before
  this re-review: `8c00f9b302e0`.
- Superseded: scope `0d1696e1b2e4`, design `6d85e7b3d5bd`, plan
  `e2bc3adae90d`, verification `6abac718d4bb` (the F-001 re-review); design
  `47693dbd5d72`, plan `46487d0bf21a`, verification `021c5af6505b` (the first
  pass).
- Repository: branch `tz6/evals`, `HEAD` `d1186ce9`, clean tracked tree apart
  from this report. Comparison range: cycle start `8745aab5` to `HEAD` for
  tracked files (only this cycle's records and `STATE.md`), plus the build
  folder `graveyard/long_horizon_evals_v2/`, which Git ignores. Build identity
  by Tester's command: `a4128d1f0dd5c6c9` (was `c9ec85b58cfb1808`). Build
  files changed in the rework, each matching the plan and Tester's report:
  `lib/driver.mjs` `c1f02fb02470`, `lib/project.mjs` `ebe36e20a56c`,
  `lib/summary.mjs` `fec8761bae3c`, `test/cases/loop.mjs` `b43c5649ce20`,
  `test/cases/judge.mjs` `56a70bfac4d3`, `test/cases/summary.mjs`
  `9df6a04c59b6`, `README.md` `9f171ec8b891`. No build file is newer than the
  verification report. Unchanged files read for this review: `lib/judge.mjs`
  `09e61bd33bd5`, `lib/checks.mjs` `13ec3932836a`.
- Tags: `v0.15.2` -> `392638249c1d`; `eval/noref-0.15.2` -> `030c5201a315`.
- Project references loaded: `NONE` (`.standards/project-references/reviewer/`
  does not exist).
- Inspected for the rework: `lib/summary.mjs` in full, the `--again`, attempt
  and readiness code in `lib/driver.mjs`, `lib/judge.mjs` and
  `lib/checks.mjs`, the quote helpers in `lib/project.mjs`, the new loop and
  summary cases, and the README's summary and `--again` text, against the
  scope, D9, D15, D16, **Run records**, **Bias-check figures** and the design's
  risks. Excluded: the owner-run steps (Docker, paid calls), which the cycle
  forbids.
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
| AC-016, AC-017 | `lib/checks.mjs`, `prompts/standin-check.md`, `spec-audit.md`; self-test | Supported (unchanged) |
| AC-018, AC-019 | `image/Dockerfile` pins and evidence comment; `lib/config.mjs` | Supported for the definition; image unbuilt (owner step) |
| AC-020, AC-021, AC-022, AC-023, AC-024 / D3, D4, D8 | `lib/docker-env.mjs`, `lib/redact.mjs`; self-test command checks | Supported (unchanged) |
| AC-025 | `lib/driver.mjs` first messages; self-test | Supported |
| AC-026 / D5 | `lib/claude.mjs` session command and idle rule | Supported; see limitation L-02 |
| AC-027 | `lib/driver.mjs` action handling; milestone 2 and 3 loop case | Supported |
| AC-028, AC-029, AC-030, AC-032 / D7 | `lib/driver.mjs`, `lib/standin.mjs` cap; self-test loop cases | Supported |
| AC-031 / D9, D15 | `supersede`, `planAttempt`, `endedAt` in `lib/driver.mjs`; `notReady` in `lib/judge.mjs`; loop cases; reproduction run here | Finding F-002: after `--again`, a run that ends early can be blocked from stage 2 judging for good |
| AC-033 | Stranger part with handoffs off; self-test | Supported |
| AC-034 to AC-040 / D10, D11 | `lib/judge.mjs`, judge prompts; self-test | Supported, apart from F-002's effect on `judge prepare` |
| AC-041 to AC-048 / **Summary rules** | `lib/summary.mjs` read in full; `versionRates` now calls `runRates` with the same result; the seven earlier summary cases | Supported |
| AC-057 / D15, D16, **Run records**, **Bias-check figures** (attempts) | `biasAttempts`, `renderBias`; `supersede`, `markUnfinished`; summary attempts case; `--again` loop cases | Counting supported; D15's effect on judging is F-002 |
| AC-058 / D16, **Bias-check figures** (not `reference`) | `subsetRates`, `biasFigures`; independent subset count here (2, 7, 13) | Supported |
| AC-059 / D16, **Bias-check figures** (trigger source) | `triggerGroup`; independent grouping of all 39 checks from the raw files, compared with the build's (identical); planted defect | Supported |
| AC-057 to AC-059 / D16 (reporting only) | `buildSummary`: rules, difficulty and blinding read only `context.rates`, `context.pairs` and guesses; "the rules do not change" case | Supported |
| AC-049, AC-050 / D14 | Self-test run here: 138 passed, no key, no Docker | Supported |
| AC-051, AC-052, AC-053, AC-054 | `README.md` summary and `--again` text read against the design; Tester's command runs | Supported; the `--again` text will need a change if F-002's correction changes what the owner does |
| AC-055, AC-056 | Tracked diff; static scan in the self-test | Supported |

Tester's evidence was checked against the code, and the new self-test cases
read for what they assert. Reviewer runs below are diagnostics, not acceptance
evidence. AC rows whose files and records did not change in the rework keep
their earlier evidence: the rework changed only the seven build files above,
and none of those rows rests on them.

## Checks and Results

All commands ran from the repository root on 21 Dec 2026, without the API key
and with `EVAL_ENV_FILE=/dev/null`. No Docker command and no paid call ran.

Re-review of the summary rework, at `HEAD` `d1186ce9`, build identity
`a4128d1f0dd5c6c9`:

- Record and build-file hashes recomputed: all match the values above, the
  plan and Tester's report. `find ... -newer` the verification report lists no
  build file.
- `node .standards/bin/check.mjs` before this edit: 3 problems, all in this
  report ("is COMPLETE but does not account for AC-057", AC-058, AC-059), as
  expected after the scope change. This report now accounts for them.
- `node graveyard/long_horizon_evals_v2/lh2.mjs selftest`: 138 passed, 0
  failed, exit 0; no `lh2-` folder left in `$TMPDIR`, no `results/` folder.
- Independent grouping: a scratch script parsed `checklist.md` and
  `requests.md` without the build's parser. Workspace subsets: not tagged
  `reference` 2, 7, 13; request against answer sheet only 3 and 12, 7 and 19,
  13 and 22, 0 and 4. Its group for each of the 39 checks equals the build's
  `triggerGroup`. No check moves group through the "quote also in a request"
  rule today, as Tester noted.
- Planted defects, served in memory by a Node load hook (no file edited,
  hashes unchanged after): `supersede` marking every later attempt fails the
  kept-status loop case (137 passed, 1 failed); `triggerGroup` searching every
  request section fails the trigger-source summary case (137 passed, 1
  failed). A no-op change through the same hook: 138 passed.
- F-002 reproduction: a scratch script using the build's local env and fake
  `claude` (version B run `b-1`): milestone 1 done, milestone 2 failed (early
  exit), milestone 1 with `--again` stalled, stranger test done. Attempts:
  `m1 a1 superseded, m2 a1 failed, m1 a2 stalled, s a1 done`. Milestone 2 is
  refused ("run b-1 ended when milestone 1 stalled"), and `judge prepare
  --stage 2` is refused ("its latest milestone 2 attempt (a1) is failed").
- `lh2.mjs framework build --check`: builds `030c5201a315`, the expected
  commit, exit 0.
- `git diff --name-only 8745aab5 HEAD`: only this cycle's records,
  `CONTEXT.md` and `STATE.md`.

Earlier passes (F-001 re-review at `50397045` and the first pass) are
superseded where the rework changed their inputs; their results for unchanged
files still apply, as the table says.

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
  comparison fails 2 cases. The rework did not change `lib/standin.mjs` or
  the stand-in part of `lib/driver.mjs`.

### F-002 — after `--again`, a run that ends early can never be judged in stage 2

`Severity`: `P2` `Status`: `OPEN` `Owner`: `Architect` `FailureType`:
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
  Reproduced here: `m1 a1 superseded, m2 a1 failed, m1 a2 stalled, s a1 done`
  gives "its latest milestone 2 attempt (a1) is failed". The design's risk
  note assumes the milestone runs again, which is false for a run that ended.
- **Impact:** `judge prepare` refuses the whole stage while any run is not
  ready, so stage 2 (the long-projects rule, the stranger figures and the
  stage 2 pairs) cannot be judged for any run. The owner's only ways out are
  to run the stalled milestone again until it does not stall, which discards
  a stall that should count against its version, or to edit `run.json` by
  hand. Before the rework, `--again` superseded the failed attempt, and the
  run was judged on its final workspace, as D9 says.
- **Evidence:** the reproduction above through the build's own local env and
  fake `claude`; code reading of `latestAttempt`, `notReady` and
  `planAttempt`. No self-test case covers `--again` followed by a stall with
  a kept failed or stopped attempt at a later milestone. How often the owner
  uses `--again` on a study run is unknown; the gap is that the tool cannot
  recover from this sequence.
- **Smallest correction:** Architect states how judging treats a kept
  `failed` or `stopped` attempt at a milestone after the one where the run
  ended, so that D9 and D15 agree (for example, the readiness rule ignores
  milestones the run can no longer run, and the D15 risk note is corrected).
  The bias-check count must still include the kept attempt. Developer
  implements it; Tester adds a case for this sequence.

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
- Later dependencies: `NONE`.

## Progress and Conclusion

- Re-review of recovery frame 1 (user rework, `RerunThrough:
  REVIEWING_IMPLEMENTATION`, `ResumeAt: DOCUMENTING`) is complete for every
  current AC and technical criterion. Changed inputs: scope, design, plan,
  verification report and seven build files. Every row resting on unchanged
  files keeps its earlier evidence; AC-031, AC-034 to AC-048, AC-049 to
  AC-054 and AC-057 to AC-059 were rechecked against current content.
- Gate: does not pass. F-002 is open. AC-057 to AC-059 are otherwise
  supported, and the bias figures do not touch the rules.
- Next: Architect corrects F-002 under a new recovery frame (`ResumeAt:
  REVIEWING_IMPLEMENTATION`); frame 1 stays on the stack. Then Reviewer
  rechecks F-002 and the rework.
- Plain-language summary: the work cannot move forward yet. The new summary
  figures are right: I counted the check groups a second way and got the same
  numbers, and they do not change the study's rules. One problem comes from
  the change that keeps failed attempts. If you rerun an earlier milestone
  and it stalls this time, a failed attempt kept from a later milestone
  blocks stage 2 judging for the whole study, and the tool offers no clean
  way out. Architect needs to say how judging treats that case. Docker and
  paid steps remain unchecked, as before.
