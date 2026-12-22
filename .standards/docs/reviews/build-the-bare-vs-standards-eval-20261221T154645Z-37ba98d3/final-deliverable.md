<!-- STANDARDS
Artifact: REVIEW
Cycle: build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3
ReviewKind: FINAL_DELIVERABLE
-->

# Review Report

`Cycle`: `build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3`
`ReviewKind`: `FINAL_DELIVERABLE` `Status`: `COMPLETE` `User Style`: `tony`

## Assessed Inputs and Scope

- Cycle mode `STANDARD`, completion policy `FULL_DELIVERABLE`. This pass (22 Dec
  2026) is the last rerun of recovery frame 1, the owner's rework after the
  first study runs (`Owner: SCOPING`, `RerunThrough: REVIEWING_FINAL`,
  `ResumeAt: SYNCHRONIZING`). Entered by `FORWARD` from `DOCUMENTING`. No
  outstanding obligations, `BlockedOn: NONE`.
- Current acceptance set: `AC-001` to `AC-027`, `AC-029` to `AC-060` and
  `AC-062` to `AC-076`. Two IDs are retired (28, replaced by `AC-060`, and 61,
  replaced by `AC-064`).
- Records (SHA-256, first 12 hex digits): scope `2201dc8044ee`, design
  `77d99f936a5c`, development plan `0b4b1066ad52` (`COMPLETE`, every step
  `DONE`), verification report `67348ff03741` (`COMPLETE`, `FULL`),
  implementation review `456060d5026a` (`COMPLETE`, no open finding, no later
  dependency), documentation record `6a15287faed9` (`COMPLETE`),
  `.standards/CONTEXT.md` `dd2b24bdced2`, study plan
  `graveyard/long_horizon_evals_v2/PLAN.md` `e6e83cb0d465`. This report before
  this pass: `803cf4605499`.
- Build folder `graveyard/long_horizon_evals_v2/` (Git ignores it). Identity by
  the verification report's command: `e8bffed186700da8`, the same at the start
  and the end of this pass, and equal to the documentation record's. `README.md`
  `decda82d3c4e`. The implementation review assessed build `4862edd8be913a40`;
  `README.md` is the only build file newer than that review.
- Repository: branch `tz6/evals`, `HEAD` `464464c7`, clean tracked tree at
  entry. `git diff --name-only 8745aab5 HEAD`: this cycle's records,
  `CONTEXT.md` and `STATE.md` only. Tags: `v0.15.2` -> `392638249c1d`;
  `eval/noref-0.15.2` -> `030c5201a315`.
- The owner's saved runs in `results/`: read only. 83 files, digest
  `e43a60b22316a08f` before and after this pass, equal to the value recorded
  before the rework.
- Read for this pass: the scope; the design changes `acb72b6e..HEAD` with the
  README contract, technical criteria, Build Plan steps 16 and 17 and risks; the
  verification report's acceptance rows, latest reconciliations and handoff; the
  implementation review; the documentation record; the whole of `PLAN.md` and
  `README.md`; `lh2.mjs`, `lib/driver.mjs`, `lib/claude.mjs`, `lib/standin.mjs`,
  `lib/prompts.mjs`, `lib/config.mjs` and `lib/checks.mjs`; the copy and
  readiness part of `lib/judge.mjs`; `leftOutReason` and the wall-time lines in
  `lib/summary.mjs`; the three stand-in prompts; `project/requests.md`,
  `project/answers.md` and the `S-` checks in `project/checklist.md`; parts of
  the self-test's loop cases, helpers and fake `claude`.
- Excluded: the owner-run steps (Docker and paid calls), which the cycle
  forbids. Files that did not change since the last passing review were not
  reassessed line by line. Their evidence is reused (see the note under the
  table).
- Project references loaded: `NONE` (`.standards/project-references/reviewer/`
  does not exist).
- Session: this review runs in a session that holds no authoring history for the
  artifacts under review. The authoring sessions' model identities are not
  known.
- Superseded inputs: the pass after the smoke-run rework (22 Dec 2026) assessed
  scope `c8da05dee363`, design `4566b0289f4d`, plan `f3935aa65382`, verification
  `6fad8d60506a`, implementation review `7099fb900f77`, documentation
  `0d9bf88d6557`, `PLAN.md` `fa42b6fab978`, `README.md` `4db54fd05aba` and build
  `78970ea2abf07bcd`. The 21 Dec passes assessed `README.md` `3c0925085076` and
  then `a846bffe1410`.

## Contract and Evidence Assessment

"Verification rows" are Tester's formal evidence. Everything marked "here" is a
Reviewer diagnostic.

| Obligation / criterion | Assessed evidence | Current disposition |
| --- | --- | --- |
| AC-001, AC-002, AC-003, AC-004 / D13 | Verification rows; `framework build --check` and `framework build` run here; tags | Supported |
| AC-005, AC-006, AC-007, AC-008, AC-009, AC-011, AC-012, AC-013 | Verification rows; self-test run here | Supported (unchanged, apart from `S-04`'s trigger) |
| AC-010 | `S-04` read against `requests.md` and `answers.md`; the owner's spec audit of 22 Dec | Supported. That audit flags only `S-04`, on its old trigger, and passes M2-01 and M2-02. The new fact makes the file grow every month, so the requirement follows from it (L-02) |
| AC-074 | `answers.md` and `checklist.md` read here | Supported: the owner's exact words, in the place asked for, and `S-04`'s question is unchanged |
| AC-014, AC-015, AC-017 / **Stand-in**, **Spec audit** | Prompts and code read; self-test | Supported |
| AC-016, AC-073 / **Stand-in rule check** | `prompts/standin-check.md` and `lib/checks.mjs` read; probe here | Supported. A volunteered fact and a skipped question are both listed without the mark, and such a listing did not leave the run out in the probe |
| AC-060 / D18, **Stall count**, **Stall limit** | `lib/standin.mjs` and `lib/driver.mjs` read; probe here | Supported. A wait neither adds to the count nor resets it |
| AC-062 | The seven rules in `PLAN.md`, `standin-rules.md` and the design compared here | Supported: equal |
| AC-063 / **Skill-loaded record** | `lib/claude.mjs` read; probe here; verification rows | Supported (L-03) |
| AC-064, AC-065 / D6, D20 | Rule 6 read; the owner's `smoke-b2` and `b-1` records | Supported. In both runs the stand-in chose `next_request` at the first report of finished work |
| AC-066, AC-067 / D21, D24, **Background jobs** | Driver and session code read; replay and probe here; verification rows, which include a background subagent of the real program | Supported. The driver sends, asks and counts nothing during a wait, and a wait ends on the next turn, on the jobs' end or at the time limit |
| AC-068 / D22 | `messagesSince` and `runSession` read; probe here | Supported. The stand-in got the message from before the wait and the one from after it |
| AC-069 | The 51 saved session files replayed here through the built `ClaudeSession`, and read a second way without it | Supported: a job running at exactly turns 2 to 5 of `a-1/m1/a1/session-04.jsonl` out of 110 turn ends |
| AC-070, AC-071, AC-072 / D23, **Stand-in rules** | Rules 1 and 7 and the earlier replies in the prompt read; probe here | Supported as text and as input to the stand-in. Whether the model follows them needs the owner's runs (L-02) |
| AC-018, AC-019, AC-020, AC-021, AC-022, AC-023, AC-024 | Verification rows; README "3. Study image", "The API key" | Supported (unchanged) |
| AC-025, AC-026, AC-027, AC-029, AC-030, AC-031, AC-032, AC-033 / D5 to D9, D15, D17 | `lib/driver.mjs` read in full; `--again` probe here; verification rows | Supported |
| AC-034, AC-035, AC-036, AC-037, AC-038, AC-039, AC-040 / D10, D11, D17 | Verification rows; the copy and readiness code read against the README | Supported (unchanged) |
| AC-041, AC-042, AC-043, AC-044, AC-045, AC-046, AC-047, AC-057, AC-058, AC-059 / **Summary rules**, **Bias-check figures** | Verification rows; `summary` run here on a copy | Supported (unchanged) |
| AC-048 | `leftOutReason` reads only violations with `adds` `true`; README step 8 and "A run whose stand-in added to the answer sheet" | Supported (F-001 stays resolved) |
| AC-049, AC-050 / D14, **Self-test** | Self-test run here without the key: 162 passed | Supported |
| AC-051 / design **README** | Whole README read against `PLAN.md`, the design and the code | Supported |
| AC-052 | 91 `lh2.mjs` command lines, all with `EVAL_ENV_FILE=/dev/null`; the only `.env` mention explains that guard | Supported |
| AC-053, AC-075 | The smoke-run commands run as written on the owner's records, apart from `docker volume ls` | Supported. The job command lists `a-1/m1/a1/session-04.jsonl` (Monitor) and `smoke-a/m2/a1/session-04.jsonl` |
| AC-054 | Every no-Docker, unpaid README command run here | Supported |
| AC-055, AC-056 | Tracked diff; static scan in the self-test | Supported |
| AC-076 | `results/` digest before and after | Supported: unchanged. `summary` ran on a copy |

The README changes of this rework were checked against the code and are
accurate:

- `.standards/docs/documentation/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md#DOC-007`:
  the stage 1 rule checks now come before judging. The mark "adds to the answer
  sheet" is the text that `rule-check` prints, and only that mark leaves a run
  out.
- `.standards/docs/documentation/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md#DOC-008`:
  the README says when a saved spec audit is out of date, and gives the three
  `--again` commands for `a-1`, `b-1` and `c-1`. The probe below shows that they
  do what it says.
- `.standards/docs/documentation/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md#DOC-009`:
  the terms for a background job and a turn, the path for other attempts, the
  length of the self-test, and wall time that includes waits.

Evidence reuse: only `README.md` changed after Tester's last run and the
implementation review, and no code or prompt reads it. So their evidence applies
to the current build. For the rows marked unchanged, the rework did not touch
the behavior they cover.

## Checks and Results

All commands ran on 22 Dec 2026 with `ANTHROPIC_API_KEY` unset and
`EVAL_ENV_FILE=/dev/null`. No Docker command and no paid call ran. They are
Reviewer diagnostics, not acceptance evidence.

- `node .standards/bin/check.mjs` at entry: 11 problems, all in this report,
  which did not yet account for `AC-066` to `AC-076`.
- `lh2.mjs selftest` from the repository root: "162 passed, 0 failed", exit 0,
  50.5 s. It left no new temporary folder.
- README commands: `framework build --check` (exit 0, `030c5201a315`),
  `framework build` (exit 0, already built), `status` (exit 0), no command (exit
  2 with the usage). `models check`, `spec-audit`, `run milestone a-2 1`, `run
  stranger a-1`, `rule-check a-1` and the three stage 1 and 2 `judge` commands
  each exit 1 with the key message, before any Docker step.
- `summary` ran in a scratch clone, so that nothing was written among the
  owner's results: exit 0. It leaves out `a-1`, which has no rule check, and the
  four smoke runs. The rest is "not yet judged".
- Replay of the 51 saved session files: 110 turn ends, 110 turns started, idle
  after each one, and only an `init` event ever follows a `result`.
- `--again` probe on copied records, with an environment that only records
  calls: for `a-1` (stalled), `b-1` and `c-1` (done), a plain run of milestone 1
  is refused and names `--again`. With `--again`, attempt 1 becomes superseded
  and attempt 2 starts from the starting snapshot.
- Assembled probe through the real driver, the self-test's local environment and
  the fake `claude`: a stall, `--again`, a wait for a background subagent,
  assumptions beside a handoff, the handoff, a sign-off, a rule check and a
  summary. Attempt 1 ended `stalled` and attempt 2 `done`. The wait ended as
  `turn`. The rule check read only the current attempt.
- README static checks: no broken in-page link, no workflow ID, no British
  spelling from a list of common ones. A scan of the build found no
  compatibility code for older run records.
- Not run: `docker volume ls`, by the cycle's constraint.

Results of earlier passes on the superseded inputs are replaced by the ones
above.

## Findings

No new material findings in this pass. The one earlier finding stays resolved.

### F-001 — the README never says to run again a run that the rule check flags

`Severity`: `P2` `Status`: `RESOLVED` `Owner`: `Documenter` `FailureType`:
`DOCUMENTATION`

- **Reference:** `graveyard/long_horizon_evals_v2/README.md` `3c0925085076`,
  "9. Rule checks of the stage 1 runs" (line 327), "10. First summary"
  (line 357, the **Left-out runs** bullet) and "15. Final summary". `PLAN.md`
  "The Stand-in": "A run with a reply that adds a requirement, advice, or a
  fact not on the answer sheet is run again." Design risk "Failed attempts
  after a plain rerun": running that milestone with `--again` "is the plan's
  remedy". `AC-051`, `AC-048`; scope intent of work item 9 ("The owner runs
  the study from one document without reading the code").
- **Failure case:** the rule check of `a-2` finds a stand-in reply that adds
  a fact not on the answer sheet. The summary lists `a-2` as left out, with
  the reason "its stand-in added to the answer sheet (m1/a1/7)". The README
  says only that left-out runs are listed, and gives the fixing command for
  the other two reasons. So the owner goes on with `a-2` left out instead of
  running it again.
- **Impact:** the study departs from the plan's procedure, and the decision
  rules run on less data with the same fixed thresholds. With one A run left
  out, stage 1 has 6 pairs instead of 9, and A still needs 5 wins, so the
  references rule is much harder to meet. The same applies to stage 2. A
  stand-in mistake can then turn into "no clear difference".
- **Evidence:** README read in full; `lib/summary.mjs` `leftOutReason` names
  the reason and the replies but no remedy; the pair rules use
  `RULES.minWins` and `RULES.maxLosses` on the pairs that remain, and dropped
  pairs are only counted. No record (plan, design, documentation record)
  says that the README covers this case.
- **Smallest correction:** the README tells the owner what to do when a run
  is left out because its stand-in added to the answer sheet: run it again,
  as `PLAN.md` says, by running the earliest part named in the reason with
  `--again`, and then the follow-up steps that "Run a finished milestone
  again" already lists. Prose only; no code change.
- **Reassessment:** resolved on 21 Dec 2026 in `README.md` `a846bffe1410`
  (`.standards/docs/documentation/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md#DOC-003`). The new section "A run whose
  stand-in added to the answer sheet" states the plan's rule, explains the
  reason text and the reply refs, and says to run the earliest named part
  with `--again`, then what "Run a finished milestone again" lists. It gives
  the exact commands for the first-summary case and says to repeat if the
  new attempt is flagged again. "10. First summary" and "15. Final summary"
  link to it. The original failure case now has a clear path: the owner
  sees `a-2` left out with `m1/a1/7`, runs `run milestone a-2 1 --again`,
  the rule check, the stage 1 judging and the summary, and `a-2` comes back
  into the pairs if its new attempt passes. Checked against `PLAN.md` "The
  Stand-in", the design risk and the code (see Re-review checks). No other
  build file changed, so nothing else regressed.
- **Rechecked on 22 Dec 2026** in `README.md` `decda82d3c4e`: the section is
  still there and now also covers a run found before judging. Steps 8, 10 and 15
  link to it. The finding stays resolved.

## Questions, Limitations, and Later Dependencies

- **L-01 — owner-run steps.** No Docker or paid step ran here, by the cycle's
  constraint. The owner's saved runs show the image, both models, the handoffs
  and the session totals working with the real Claude Code. Judging has not run.
  This does not block this gate.
- **L-02 — what only new paid runs can show.** They show whether the stand-in
  follows rules 1 and 7, and whether `S-04` passes the spec audit with its new
  trigger. The saved rule checks were made under the old six rules. `AC-010` and
  `AC-070` to `AC-072` ask for the content and the rules, and both were checked
  by reading, so neither blocks this gate. The earlier limit on rule 6 and on
  M2-01 and M2-02 is answered by the owner's saved runs.
- **L-03 — old skill records.** `smoke-a`'s `sessions.jsonl` was saved before
  the skill check was fixed, so README item 3 still prints `false` for it. The
  design accepts this. Not a finding.
- **L-04 — earlier implementation review limits.** L-03, L-04 and L-06 to L-10
  of
  `.standards/docs/reviews/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3/implementation.md`
  still apply, for the reasons given there. None depends on the README.
- Later dependencies: `NONE`.
- Blocking user questions: `NONE`.

## Progress and Conclusion

- 21 Dec 2026, first pass and re-review (superseded inputs): one finding on the
  README, corrected by Documenter and resolved.
- 22 Dec 2026, smoke-run rework (superseded inputs): passed with no new finding.
- 22 Dec 2026, this pass: the rework after the first study runs reconciled
  across scope, design, plan, code, tests and README, and every current AC
  accounted for. Inputs were rechecked just before marking this report
  `COMPLETE`: unchanged.
- Gate: passes. Every current AC and relevant design criterion has current
  evidence. No open finding, material gap, later dependency, blocking question
  or obligation owned by this review remains.
- Next: this review is the `RerunThrough` boundary of recovery frame 1, so the
  frame closes and the workflow resumes at `SYNCHRONIZING`. Passing this gate
  does not complete the cycle.
- Plain-language summary: the work can move on to the last check before
  sign-off. I found no problems that need fixing. The driver now waits while the
  agent's own background jobs run, the stand-in's rules tell it to answer a
  request to correct assumptions before it moves on, and `S-04` rests on a fact
  that supports it. Applied to the saved runs, the new wait covers exactly the
  four pauses in `a-1` that caused the false stall. Whether the stand-in follows
  the new rules shows only in the owner's next runs.
