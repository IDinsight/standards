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
  acceptance set `AC-001` to `AC-056`; no retired IDs.
- Records (SHA-256, first 12 hex digits): scope `0d1696e1b2e4`, design
  `47693dbd5d72`, development plan `46487d0bf21a` (`COMPLETE`,
  `AFTER_IMPLEMENTATION`, `Current Increment: NONE`), verification report
  `021c5af6505b` (`COMPLETE`, `FULL`), `.standards/CONTEXT.md` `dd2b24bdced2`,
  study plan `graveyard/long_horizon_evals_v2/PLAN.md` `508e09778ae2`.
- Repository: branch `tz6/evals`, `HEAD` `806e162d`, clean tracked tree apart
  from this report. Comparison range: cycle start `8745aab5` to `HEAD` for
  tracked files (only this cycle's records), plus the build folder
  `graveyard/long_horizon_evals_v2/`, which Git ignores. Build identity by
  Tester's command: `80c0f8c768158777`. Files named in the finding:
  `lib/standin.mjs` `d10210a4f1f9`, `lib/driver.mjs` `8d1c96d19f1d`,
  `test/cases/standin.mjs` `c479c3bf92a7`.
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
| AC-005 to AC-008 | `project/requests.md`, `answers.md`, `survey-export.csv` read | Supported |
| AC-009, AC-010, AC-011 | `project/checklist.md` (15/11/9/4 checks, 13 `reference`) | Supported |
| AC-012 | 17 cited lines at `v0.15.2` match their checks; no reference covers a `general` check | Supported |
| AC-013 | `project/rubric.md` | Supported |
| AC-014 | `prompts/standin.md`, `standin-rules.md`; prompt build in `lib/standin.mjs` | Supported |
| AC-015 / D6 | `actionProblems` shape and handoff checks; self-test | Supported |
| D6, design "Stand-in contract" (sign-off before the next request) | `lib/standin.mjs` 81-84; `lib/driver.mjs` 207, 319 | Finding F-001 |
| AC-016, AC-017 | `lib/checks.mjs`, `prompts/standin-check.md`, `spec-audit.md`; self-test | Supported |
| AC-018, AC-019 | `image/Dockerfile` pins and evidence comment; `lib/config.mjs` | Supported for the definition; image unbuilt (owner step) |
| AC-020 to AC-024 / D3, D4, D8 | `lib/docker-env.mjs` commands, labels, scan scripts; `lib/redact.mjs`; self-test command checks | Supported by inspection and fake runs |
| AC-025 | `lib/driver.mjs` first messages; self-test | Supported |
| AC-026 / D5 | `lib/claude.mjs` session command and idle rule | Supported; see limitation L-02 |
| AC-027 | `lib/driver.mjs` action handling | Finding F-001 (next_request in milestones 2 and 3) |
| AC-028 to AC-032 / D7, D9 | `lib/driver.mjs`, `lib/standin.mjs` cap; self-test loop cases | Supported |
| AC-033 | Stranger part with handoffs off; self-test | Supported |
| AC-034 to AC-040 / D10, D11 | `lib/judge.mjs`, `JUDGE_COPY_SCRIPT`, judge prompts; self-test | Supported |
| AC-041 to AC-048 | `lib/summary.mjs` thresholds match PLAN; self-test summary cases | Supported |
| AC-049, AC-050 / D14 | Self-test run here: 134 passed, no key, no Docker | Supported |
| AC-051 to AC-054 | `README.md`; free commands run here | Supported |
| AC-055, AC-056 | Tracked diff, file times, imports | Supported |

Tester's evidence was checked against the code, and the self-test cases read
for what they assert. Reviewer runs below are diagnostics, not acceptance
evidence.

## Checks and Results

All commands ran from the repository root on 21 Dec 2026, without the API key
and with `EVAL_ENV_FILE=/dev/null`.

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

`Severity`: `P2` `Status`: `OPEN` `Owner`: `Architect` `FailureType`:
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
- **Reassessment:** none yet.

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
- Gate: does not pass. F-001 is open.
- Next: Architect corrects the stand-in contract under recovery, then
  Developer and Tester rerun. Reviewer rechecks F-001 and the affected
  boundaries when this state resumes.
- Plain-language summary: the build is close and almost all of it checks out.
  One guard is weak. In versions A and C, the program should refuse to move to
  the next request until the agent's work is signed off. From milestone 2 on,
  the workspace already shows the earlier milestone's sign-off, so the guard
  can let an early "next request" through. The Architect needs to say what
  counts as a new sign-off, and then the code and tests follow.
