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
  acceptance set: `AC-001` to `AC-027`, `AC-029` to `AC-060` and `AC-062` to
  `AC-076`. `AC-066` to `AC-076` are new in the rework of 22 Dec 2026 that
  follows the first study runs. Two IDs are retired (28, replaced by `AC-060`,
  and 61, replaced by `AC-064`).
- Records (SHA-256, first 12 hex digits), current: scope `2201dc8044ee`, design
  `77d99f936a5c`, development plan `0b4b1066ad52` (`COMPLETE`), verification
  report `67348ff03741` (`COMPLETE`, `FULL`, `REVERIFY`), `.standards/CONTEXT.md`
  `dd2b24bdced2` (unchanged), study plan
  `graveyard/long_horizon_evals_v2/PLAN.md` `e6e83cb0d465`. This report before
  this pass: `7099fb900f77`.
- Superseded: scope `c8da05dee363`, design `4566b0289f4d`, plan `f3935aa65382`,
  verification `6fad8d60506a`, `PLAN.md` `fa42b6fab978`, build
  `e76125b3a895968c` (the smoke-run rework, `HEAD` `ad7cf1ff`), and the inputs
  of the passes before it.
- Repository: branch `tz6/evals`, `HEAD` `e52b95a3`, clean tracked tree apart
  from this report and `STATE.md`. Comparison range: cycle start `8745aab5` to
  `HEAD` for tracked files (only this cycle's records, `CONTEXT.md` and
  `STATE.md`), plus the build folder `graveyard/long_horizon_evals_v2/`, which
  Git ignores.
- Build identity by Tester's command: `4862edd8be913a40`, equal to the value in
  the plan and in Tester's report, and the same at the start and end of this
  pass. `results/`: 83 files, digest `e43a60b22316a08f`, also the same at both
  times and equal to the recorded value.
- Main build files read: `lib/claude.mjs` `6cba9faf94a6`, `lib/driver.mjs`
  `7eb7236b9cec`, `lib/standin.mjs` `c4bda54243f6`, `lib/prompts.mjs`
  `4fa9ba96a293`, `lib/config.mjs` `ef2b147471d5`, `lib/checks.mjs`
  `ea1438641a51`, `prompts/standin.md` `546a688d0b41`,
  `prompts/standin-rules.md` `db9f13c6ca4c`, `prompts/standin-check.md`
  `4a2263299720`, `project/answers.md` `5e3b73d925ba`, `project/checklist.md`
  `69ad12ca9f04`, `README.md` `1d7f2015c349`, `test/fake-claude.mjs`
  `cd4a93a3cf20`, `test/cases/seam.mjs` `bf5eadff5ad9`, `test/cases/loop.mjs`
  `451058263c1e`. Unchanged since the last pass: `lib/judge.mjs`
  `09e61bd33bd5`, `lib/summary.mjs` `12bf7a150d00`.
- The owner's saved runs in `results/`, read only.
- Tags: `v0.15.2` -> `392638249c1d`; `eval/noref-0.15.2` -> `030c5201a315`.
- Project references loaded: `NONE` (`.standards/project-references/reviewer/`
  does not exist).
- Inspected for this pass: the scope; the design diff `acb72b6e..HEAD`; the
  plan's DEV-019 to DEV-023 and Plan Notes; Tester's report; all of the `lib`
  and prompt files named above; `PLAN.md`; `README.md`; `requests.md`;
  `answers.md`; the stranger checks in `checklist.md`; `test/fake-claude.mjs`;
  and the new seam and loop cases. Excluded: the owner-run steps (Docker, paid
  calls), which the cycle forbids.
- Session: this review runs in a session that holds no authoring history for
  the artifacts under review. Model identity of the authoring sessions is not
  known.

## Contract and Evidence Assessment

| Obligation / criterion | Assessed evidence | Current disposition |
| --- | --- | --- |
| AC-001, AC-002 / D13 | `framework/build-noref.mjs`; `framework build --check` run here | Supported |
| AC-003 | `git rev-parse` of the tag; Tester's remote check; no push in code | Supported |
| AC-004 / D13 | Self-test installs from both archives (25 and 0 references) | Supported |
| AC-005, AC-006, AC-007, AC-008 | `project/requests.md`, `answers.md`, `survey-export.csv` | Supported, rechecked for the one added stranger fact |
| AC-009, AC-011 | `project/checklist.md` | Supported; only the trigger of `S-04` changed |
| AC-010 | `S-04` read against `requests.md` and `answers.md` | Supported. The new fact makes the file grow every month, so the need to read the cases in batches or as a stream follows from it. The owner's next spec audit confirms it (L-05) |
| AC-012, AC-013 | The cited lines at `v0.15.2`; `project/rubric.md` | Supported (unchanged) |
| AC-014 / D22, D23 | `standinPrompt`, `prompts/standin.md`; prompt cases | Supported, rechecked. The prompt now also holds the replies sent earlier in the session, and still nothing from the checklist or rubric |
| AC-015 / D6 | `actionProblems`; stand-in cases | Supported, rechecked |
| D6, design **Stand-in** | `refuseNext` and its callers; stand-in and loop cases | Supported; F-001 stays resolved |
| AC-016 / **Stand-in rule check** | `prompts/standin-check.md`, `describeAction`, `runRuleCheck`; rule check cases | Supported, rechecked. See L-06 |
| AC-017 | `prompts/spec-audit.md`; spec audit cases | Supported (unchanged) |
| AC-018, AC-019 | `image/Dockerfile` pins; `lib/config.mjs` | Supported |
| AC-020, AC-021, AC-022, AC-023, AC-024 / D3, D4, D8 | `lib/docker-env.mjs`, `lib/redact.mjs`; self-test command checks | Supported |
| AC-025 | `firstMessage` in `lib/driver.mjs`; self-test | Supported |
| AC-026 / D5, D24 | `ClaudeSession`; replay of the 51 saved session files | Supported, rechecked |
| AC-027 | `runSession`, `runSessions`; loop cases for A, B and C | Supported, rechecked |
| AC-029, AC-030, AC-032 / D7 | `endSession`, `writeSessionLine`, action records with `waits` and `waitMs`; loop cases | Supported, rechecked |
| AC-031 / D9, D15, D17 | `planAttempt`, `replaceAttempts`, `endedAt`, `currentAttempts`; `--again` loop cases | Supported; F-002 stays resolved |
| AC-033 | Stranger part with handoffs off; self-test | Supported |
| AC-034, AC-035, AC-036, AC-037, AC-038, AC-039, AC-040 / D10, D11, D17 | `lib/judge.mjs`, judge prompts, judge cases | Supported (unchanged) |
| AC-041, AC-042, AC-043, AC-044, AC-045, AC-046, AC-047, AC-048 / **Summary rules** | `lib/summary.mjs`; summary cases | Supported (unchanged) |
| AC-057, AC-058, AC-059 / D15, D16, D17 | `biasAttempts`, `subsetRates`, `triggerGroup`; summary cases | Supported. `S-04` is a stranger check and its trigger is still only in `answers.md`, so no group changes |
| AC-049, AC-050 / D14 | Self-test run here: 162 passed, no key, no Docker | Supported |
| AC-051, AC-052, AC-054 | `README.md`; the changed commands run here as written | Supported, rechecked |
| AC-053 | "What to look for in the smoke run", with the changed items 4 and 7 | Supported, rechecked |
| AC-055, AC-056 | Tracked diff; static scan in the self-test | Supported |
| AC-060 / D18 | `nextStallCount`, `runSession`: the count changes only for replies that were sent; stall and wait cases | Supported, rechecked |
| AC-062 / D19, D23 | All 7 rules in `standin-rules.md` compared with `PLAN.md`; rules 1, 4, 6 and 7 with the design | Supported: equal once white space is made equal |
| AC-063 / **Skill-loaded record** | `skillLoaded`; skill case | Supported (unchanged behavior) |
| AC-064, AC-065 / D20 | Rule 6, now with rule 7 among the rules that come first; sign-off refusal cases | Supported, rechecked |
| AC-066 / D21, D24 | `runningJobs`, `waitForJobs`; seam and loop cases; planted defects here | Supported in every session: all versions and the stranger test share this loop |
| AC-067 / D21 | The three endings of `waitForJobs`; time counted per job over all waits; loop cases; Tester's recordings of the real program | Supported: a job that never ends delays a session by at most its 60 minutes |
| AC-068 / D22 | `messages`, `messagesSince`; loop cases with and without a later turn | Supported: the stand-in gets every message since its last reply |
| AC-069 | Replay here through the built `ClaudeSession`, compared with a separate reading of the raw events | Supported: 110 turn ends, a job running at exactly 4, turns 2 to 5 of `a-1/m1/a1/session-04.jsonl` |
| AC-070, AC-071, AC-072 / D23 | Rules 1 and 7; the earlier replies in the prompt; the assumption loop case; planted defect here | Supported as text and as input to the stand-in. See L-05 and L-08 |
| AC-073 | `prompts/standin-check.md` | Supported: it lists a volunteered fact, and a handoff that skips an assumption question unless it was answered earlier in the session |
| AC-074 | `answers.md` and `checklist.md` | Supported: the fact stands directly after "Supervisors send the monthly file to the funder.", is `S-04`'s trigger, and the question is unchanged |
| AC-075 | The README command, run here as written | Supported: it lists the Monitor session in `a-1` and the session in `smoke-a` milestone 2 where Claude Code moved a command to the background |
| AC-076 | `results/` digest at the start and end of this pass | Supported |

Tester's evidence was checked against the code, and the new cases were read for
what they assert. Reviewer runs below are diagnostics, not acceptance evidence.
Rows marked unchanged rest on files, or on behavior in a changed file, that this
rework did not touch.

## Checks and Results

All commands ran on 22 Dec 2026 from the repository root, without the API key
and with `EVAL_ENV_FILE=/dev/null`. No Docker command and no paid call ran.
Scratch scripts lived outside the repository.

- `node .standards/bin/check.mjs` at entry reported only this report, which was
  still `COMPLETE` without the new conditions.
- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node
  graveyard/long_horizon_evals_v2/lh2.mjs selftest`: 162 passed, 0 failed,
  exit 0, 57 s.
- `lh2.mjs framework build --check`: builds `030c5201a315`, the expected commit,
  exit 0.
- Replay of all 51 saved session files through the built `ClaudeSession`: 110
  turn ends, 110 turns started, idle after every one, and a job running at
  exactly the 4 turn ends named in `AC-069`. A separate reading of the raw
  events gave the same 4. No event but `init` followed a `result`.
- The README's background-job, `waits` and assumption commands ran as written.
  No saved run holds a wait yet, so the `waits` command was also run on a scratch
  record with two waits, and printed both correctly.
- Eleven runs of the 47 seam and loop cases through a Node load hook that changes
  one line in memory: a no-op and ten planted defects. The no-op passed all 47.
  Nine defects were caught:
  - a new job in the settle time not waited for (1 case failed);
  - the stand-in asked right after a turn ends a wait (4);
  - waiting time not recorded (5);
  - housekeeping jobs counted as the agent's (2);
  - a subagent's or agent's message opening a turn, the defect behind D24 (5);
  - only the newest message sent to the stand-in (8);
  - a dropped answer remembered as a reply (1);
  - old waits repeated on later action lines (6);
  - a job's used time forgotten between waits: the cases never end. With a limit
    of 20 s for each case, two of them timed out.
- The tenth defect was not caught: checking only the newest result for an error,
  not every result since the last idle point. See L-09.
- A run through the real loop with an error in a turn that a job's end started:
  the attempt failed with the right reason. The same scenario without the error
  ended `done`.
- `git diff --name-only 8745aab5 HEAD`: only this cycle's records, `CONTEXT.md`
  and `STATE.md`.

Results of earlier passes for unchanged files still apply, as the table says.
Their results for the driver, the session code, the stand-in rules and the README
are superseded by this pass.

## Findings

No new material findings in this pass. Both earlier findings stay resolved.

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
  comparison fails 2 cases. Rechecked at `ad7cf1ff`: the smoke-run rework
  changed `lib/standin.mjs`, but the comparison is the same. Only the refusal
  lines grew, to send the stand-in back to rules 1 to 4. Rechecked at
  `e52b95a3`: the comparison is still the same, and the loop cases pass.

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
  judging, rule check and `--again` text match D17. Rechecked at `ad7cf1ff`:
  `lib/judge.mjs` is unchanged, the attempt functions in `lib/driver.mjs` still
  read as described, and the loop case passes. Rechecked at `e52b95a3`, with the
  same result.

## Questions, Limitations, and Later Dependencies

None of these blocks this gate.

- **L-01 — owner-run steps.** No Docker or paid step ran here, by the cycle's
  constraint. The owner's saved runs show the image, the handoffs and skill
  loading working with the real Claude Code. Judging has not run.
- **L-02 — closed.** The old limitation (late events could leave the driver
  waiting with no limit) no longer holds: only an `init` event starts a turn, and
  every wait for a job has a time limit. One accepted risk stays, as the design
  says: a turn can start just as the driver sends a message. Claude Code then
  queues the message, and the driver asks again.
- **L-03 — bias figures on recorded results only.** The first real check is the
  owner's summary.
- **L-04 — `--again` and stage 2 readiness checked through the local env
  only.** No Docker step reads `replaced`.
- **L-05 — what only the owner's paid runs can show.** Whether the stand-in
  follows rules 1, 6 and 7, and whether `S-04` passes the spec audit with its new
  trigger. The saved audit is older than that fact. The conditions ask for the
  rules and the fact, and both were checked by reading.
- **L-06 — the rule check may list a right "Continue.".** After a refused
  `next_request` in version A or C it sees only the agent's message and the
  reply. Such an entry has `adds` `false`, which never leaves a run out of the
  summary.
- **L-07 — no earlier copy of `PLAN.md`.** Git ignores it, so "only the rules
  list changed" rests on Developer's recorded comparison. The rest of the plan,
  as read here, agrees with the scope and the build.
- **L-08 — another kind of question beside a command.** Rule 7 covers
  assumptions, as the scope asks. The rules do not say what comes first when a
  message holds a different question and a command. In the saved handoffs this
  shows once: `smoke-a` milestone 2, session 9, where the agent named an open
  decision, called it not blocking, and the stand-in passed on the command. The
  owner can watch for it in the next runs.
- **L-09 — one path without its own test case.** If an error result and the start
  of the next turn arrive together, the driver must still fail the attempt. The
  code does so, by reading and by a probe of the session code, but no self-test
  case would notice if that stopped. The neighboring paths have cases or were
  probed here.
- **L-10 — a harmless warning.** If a job starts and ends in one piece of output
  during the 60 s settle time, Node prints `TimeoutOverflowWarning` and the driver
  starts the settle time again. The wait still ends correctly. That job is missing
  from the wait's record.
- Later dependencies: `NONE`.

## Progress and Conclusion

- This pass is a rerun under recovery frame 1 (owner rework after the first study
  runs, `Owner: SCOPING`, `RerunThrough: REVIEWING_FINAL`, `ResumeAt:
  SYNCHRONIZING`).
- Gate: passes. No material finding is open, every current AC and technical
  criterion has current evidence, and no later dependency remains.
- Next: frame 1 stays on the stack, because its `RerunThrough` is
  `REVIEWING_FINAL`. The reruns continue at `DOCUMENTING`, then
  `REVIEWING_FINAL`, and the workflow resumes at `SYNCHRONIZING`. For Documenter:
  the README's background-job and assumption checks (items 4 and 7) and its note
  on waiting changed, and the README says the self-test takes less than a minute,
  while it took 57 s here.
- For the owner, after final review: run the spec audit again, run milestone 1 of
  `a-1`, `b-1` and `c-1` again with `--again`, and run their rule checks before
  any judging.
- Plain-language summary: the work can move forward to documentation. I found no
  problems that need fixing. The study now waits for an agent's background jobs
  and no longer counts the pause as a stall. The model that plays the owner is
  told to answer questions about assumptions before the work moves on, and to add
  no facts that nobody asked for. Check `S-04` has a fact that supports it. I ran
  the self-test (162 passed), replayed all the saved sessions, and broke the code
  on purpose in ten ways. The tests caught nine; the tenth is a rare case that the
  code handles correctly today. Only new paid runs can show whether the model
  follows the new rules. Passing this gate does not finish the cycle:
  documentation, final review and synchronization are still to come.
