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
  acceptance set `AC-001` to `AC-056`; no retired IDs.
- Records (SHA-256, first 12 hex digits), current: scope `0d1696e1b2e4`
  (unchanged), design `6d85e7b3d5bd` (F-001 correction, commit `9406c772`),
  development plan `e2bc3adae90d` (`COMPLETE`, `AFTER_IMPLEMENTATION`,
  `Current Increment: NONE`; DEV-007 and DEV-009 rerun), verification report
  `6abac718d4bb` (`COMPLETE`, `FULL`), `.standards/CONTEXT.md` `dd2b24bdced2`,
  study plan `graveyard/long_horizon_evals_v2/PLAN.md` `508e09778ae2`.
  Superseded at the first pass: design `47693dbd5d72`, plan `46487d0bf21a`,
  verification `021c5af6505b`.
- Repository: branch `tz6/evals`, `HEAD` `50397045`, clean tracked tree apart
  from this report. Comparison range: cycle start `8745aab5` to `HEAD` for
  tracked files (only this cycle's records), plus the build folder
  `graveyard/long_horizon_evals_v2/`, which Git ignores. Build identity by
  Tester's command: `c9ec85b58cfb1808` (first pass `80c0f8c768158777`). Files
  changed since the first pass, and the only build files newer than it:
  `lib/standin.mjs` `952c9ea461ef` (was `d10210a4f1f9`), `lib/driver.mjs`
  `87d25a42efda` (was `8d1c96d19f1d`), `test/cases/standin.mjs`
  `af2e784b1ea2` (was `c479c3bf92a7`), `test/cases/loop.mjs`
  `adea64614619`.
- Tags: `v0.15.2` -> `392638249c1d`; `eval/noref-0.15.2` -> `030c5201a315`.
- Local Claude Code binary 2.1.319
  (`~/.local/share/claude/versions/2.1.319`), read for event behavior only.
- Project references loaded: `NONE` (`.standards/project-references/reviewer/`
  does not exist).
- Inspected: every file in the build folder (`lh2.mjs`, `lib/`, `framework/`,
  `image/`, `project/`, `prompts/`, `test/`, `README.md`) against the scope,
  design and plan. Excluded: the owner-run steps (Docker, paid calls), which
  the cycle forbids.
- Session: this review runs in a session that holds no authoring history for
  the artifacts under review. Model identity of the authoring sessions is not
  known.

## Contract and Evidence Assessment

| Obligation / criterion | Assessed evidence | Current disposition |
| --- | --- | --- |
| AC-001, AC-002 / D13 | `framework/build-noref.mjs`; `framework build --check` run here; self-test build cases | Supported |
| AC-003 | `git rev-parse` of the tag; Tester's remote check; no push in code | Supported |
| AC-004 / D13 | Self-test installs from both archives (25 and 0 references) | Supported |
| AC-005, AC-006, AC-007, AC-008 | `project/requests.md`, `answers.md`, `survey-export.csv` read | Supported |
| AC-009, AC-010, AC-011 | `project/checklist.md` (15/11/9/4 checks, 13 `reference`) | Supported |
| AC-012 | 17 cited lines at `v0.15.2` match their checks; no reference covers a `general` check | Supported |
| AC-013 | `project/rubric.md` | Supported |
| AC-014 | `prompts/standin.md`, `standin-rules.md`; prompt build in `lib/standin.mjs` | Supported |
| AC-015 / D6 | `actionProblems` shape and handoff checks; self-test | Supported |
| D6, design **Stand-in** (`next_request`, starting cycle ID, reading `STATE.md`) | `lib/standin.mjs` 41-57, 93-111; `lib/driver.mjs` 316-329, 395, 419; stand-in and loop cases; planted defect run here | Supported; F-001 resolved |
| AC-016, AC-017 | `lib/checks.mjs`, `prompts/standin-check.md`, `spec-audit.md`; self-test | Supported |
| AC-018, AC-019 | `image/Dockerfile` pins and evidence comment; `lib/config.mjs` | Supported for the definition; image unbuilt (owner step) |
| AC-020, AC-021, AC-022, AC-023, AC-024 / D3, D4, D8 | `lib/docker-env.mjs` commands, labels, scan scripts; `lib/redact.mjs`; self-test command checks | Supported by inspection and fake runs |
| AC-025 | `lib/driver.mjs` first messages; self-test | Supported |
| AC-026 / D5 | `lib/claude.mjs` session command and idle rule | Supported; see limitation L-02 |
| AC-027 | `lib/driver.mjs` action handling; loop case for milestones 2 and 3 from signed-off snapshots | Supported; F-001 resolved |
| AC-028, AC-029, AC-030, AC-031, AC-032 / D7, D9 | `lib/driver.mjs`, `lib/standin.mjs` cap; self-test loop cases | Supported |
| AC-033 | Stranger part with handoffs off; self-test | Supported |
| AC-034, AC-035, AC-036, AC-037, AC-038, AC-039, AC-040 / D10, D11 | `lib/judge.mjs`, `JUDGE_COPY_SCRIPT`, judge prompts; self-test | Supported |
| AC-041, AC-042, AC-043, AC-044, AC-045, AC-046, AC-047, AC-048 | `lib/summary.mjs` thresholds match PLAN; self-test summary cases | Supported |
| AC-049, AC-050 / D14 | Self-test run here: 135 passed, no key, no Docker | Supported |
| AC-051, AC-052, AC-053, AC-054 | `README.md`; free commands run here | Supported |
| AC-055, AC-056 | Tracked diff, file times, imports | Supported |

Tester's evidence was checked against the code, and the self-test cases read
for what they assert. Reviewer runs below are diagnostics, not acceptance
evidence.

## Checks and Results

All commands ran from the repository root on 21 Dec 2026, without the API key
and with `EVAL_ENV_FILE=/dev/null`.

Re-review of F-001, at `HEAD` `50397045`, build identity `c9ec85b58cfb1808`:

- Record and build-file hashes recomputed: all match the current values above
  and Tester's report. `find ... -newer` this report's first version lists only
  the four changed files.
- `node .standards/bin/check.mjs`: "STANDARDS check passed.", exit 0.
- `node graveyard/long_horizon_evals_v2/lh2.mjs selftest`: 135 passed, 0
  failed, exit 0; no `lh2-` folder left in `$TMPDIR`, no `results/` folder.
- Planted defect: the same self-test with a Node load hook that serves
  `lib/standin.mjs` without the starting-ID comparison (F-001's gap; no file
  edited, hash unchanged after): 133 passed, 2 failed, the sign-off stand-in
  case and the milestone 2 and 3 loop case. The tests catch the original gap.
- `git show v0.15.2:templates/brownfield/.standards/STATE.md`: a fresh install
  holds `Id`: `UNSET` in `## Active Work`, so milestone 1 starts at `UNSET`.
  `v0.15.2` `PROTOCOL.md` lines 327-328 keep `Active Work` after sign-off until
  a new cycle replaces it, as the check assumes.
- `lh2.mjs framework build --check`: builds `030c5201a315`, the expected
  commit, exit 0.
- `git diff --name-only 8745aab5 HEAD`: only this cycle's records.
- The stand-in prompt and README state no rule that changed.

First pass:

- `node .standards/bin/check.mjs`: "STANDARDS check passed.", exit 0.
- `node graveyard/long_horizon_evals_v2/lh2.mjs selftest`: 134 passed, 0
  failed, exit 0.
- `node graveyard/long_horizon_evals_v2/lh2.mjs framework build --check`:
  builds `030c5201a315`, the expected commit, exit 0. It matches the tag.
- `git show v0.15.2:<file>` at the 17 cited reference lines: each line covers
  its check's topic. `git grep` at `v0.15.2` for the `general` check topics
  found no covering reference.
- `git diff --name-only 8745aab5 HEAD` and a file-time search outside the build
  folder: only this cycle's records changed.
- Record hashes and build identity: all match Tester's recorded values.
- Not run: Docker, image build, paid calls, `git ls-remote` (the sandbox blocks
  the remote; Tester checked it).

## Findings

### F-001 — the sign-off check passes without a new sign-off in milestones 2 and 3

`Severity`: `P2` `Status`: `RESOLVED` `Owner`: `Architect` `FailureType`:
`ARCHITECTURE`

- **Reference:** design "Stand-in contract", `next_request` bullet ("the
  workspace's `.standards/STATE.md` shows `WorkflowState` `SIGNED_OFF`"),
  design `47693dbd5d72`; `lib/standin.mjs` lines 81-84 (`d10210a4f1f9`);
  `lib/driver.mjs` lines 207 and 319 (`8d1c96d19f1d`). D6, AC-027.
- **Failure case:** in version A or C, milestone 2 copies the milestone 1
  snapshot. That snapshot always shows `SIGNED_OFF`, because milestone 1 can
  end only after that check passes. So when milestone 2 starts, the check
  already passes. If the stand-in picks `next_request` early (for example,
  when the auditor asks a question before it starts the new cycle, which
  leaves `WorkflowState` unchanged), the driver accepts it. The milestone is
  recorded as done with little or no work, and the next milestone starts from
  that snapshot. Milestone 3 has the same gap.
- **Impact:** D6 says the driver enforces "sign-off before the next request"
  in versions A and C. That guard works only in milestone 1. A stand-in
  mistake in milestone 2 or 3 lowers A or C scores, and only for those
  versions. The rule check marks such an action with `adds: false`, so the
  summary keeps the run (AC-048), and the error biases the main comparison.
- **Evidence:** code reading. The self-test case "next_request in versions A
  and C needs a signed-off workspace" shows that any `SIGNED_OFF` STATE.md
  passes. No case starts a milestone from a signed-off snapshot. How often the
  stand-in makes this mistake is unknown; the gap is that the code cannot
  catch it.
- **Smallest correction:** Architect states a check that requires a sign-off
  made in this milestone, for example: `WorkflowState` is `SIGNED_OFF` and
  `Active Work.Id` differs from the one in the milestone's starting workspace.
  Developer implements it; Tester adds a case that starts a milestone from a
  signed-off snapshot.
- **Reassessment:** resolved at `HEAD` `50397045`, build identity
  `c9ec85b58cfb1808`. The design (`6d85e7b3d5bd`, D6 and **Stand-in**) now
  requires `SIGNED_OFF` with a set `Active Work.Id` other than the one the
  attempt started with. `lib/standin.mjs` refuses a missing, empty or `UNSET`
  ID and the starting ID, each with its own line, and reads fields across
  wrapped lines. `lib/driver.mjs` reads the starting ID once per version A or
  C attempt, after the copy from the snapshot and before the first session,
  and passes it at every idle point; a rerun reads it again from the same
  snapshot. The original failure case (milestone 2 or 3 from a signed-off
  snapshot, early `next_request`) is now refused in the loop case for both
  milestones, and milestone 1 and version C still move on. Removing the
  comparison fails 2 cases. Nothing else in the build changed.

## Questions, Limitations, and Later Dependencies

- **L-01 — owner-run steps unverified.** Image build, pins, model recognition,
  skill loading over stream-json, and session totals need the owner's Docker
  and paid runs. The design lists these as risks, and the README smoke run
  checks them. This does not block this gate: the cycle forbids those runs.
- **L-02 — idle detection and late events.** In Claude Code 2.1.319, print
  mode writes background-task events (`task_updated`, `task_notification`,
  `background_tasks_changed`) when they happen, even after a `result`. If one
  prints while the session is idle and no new turn follows, the latest event
  is no longer a `result`, and the driver waits with no time limit. A paid run
  is needed to see whether this happens. The design accepts that a hung
  session runs until the owner stops it, and the README's smoke run covers
  background jobs. Not a finding; worth watching in the smoke run.
- Later dependencies: `NONE`.

## Progress and Conclusion

- Assessment complete for every current AC and technical criterion.
- Re-review: recovery frame 1 (F-001) closed with Tester's full gate. Changed
  inputs were the design's stand-in contract, self-test list, criteria, build
  step 12 and risk, and four build files. Every other AC row rests on files and
  records that did not change, so its first-pass evidence still applies. The
  AC-015, AC-027, D6 and AC-049 rows were rechecked against current content.
- Gate: passes. No open finding, no material gap, no blocking question, no
  later dependency. L-01 and L-02 stay as non-blocking limits.
- Next: Documenter (`FULL_DELIVERABLE`).
- Plain-language summary: the build can move forward. The one weak guard is
  fixed. In versions A and C, the program now moves to the next request only
  when the workspace shows a sign-off for a new cycle, not the one carried over
  from the earlier milestone. Tests show the old gap would now be caught. What
  is still unchecked is anything that needs Docker or paid model calls; the
  owner checks those in the smoke run.
