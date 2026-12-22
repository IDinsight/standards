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
  `AC-065`. `AC-060`, `AC-062`, `AC-063`, `AC-064` and `AC-065` are new in the
  smoke-run rework. Two IDs are retired (28, replaced by `AC-060`, and 61,
  replaced by `AC-064`).
- Records (SHA-256, first 12 hex digits), current: scope `c8da05dee363` (commit
  `ccfc27e3`), design `4566b0289f4d` (commit `5a8d1ceb`), development plan
  `f3935aa65382` (`COMPLETE`, commit `496aaa0c`), verification report
  `6fad8d60506a` (`COMPLETE`, `FULL`, `REVERIFY`, commit `ad7cf1ff`),
  `.standards/CONTEXT.md` `dd2b24bdced2` (unchanged), study plan
  `graveyard/long_horizon_evals_v2/PLAN.md` `fa42b6fab978`. This report before
  this pass: `550ecc58f04d`.
- Superseded: scope `d2ed3b30fb2b`, design `17b211bdd066`, plan
  `d68ee10d65ca`, verification `d74ccc328bcb` and `PLAN.md` `508e09778ae2`
  (the F-002 re-review), and the inputs of the passes before it.
- Repository: branch `tz6/evals`, `HEAD` `ad7cf1ff`, clean tracked tree apart
  from this report and `STATE.md`. Comparison range: cycle start `8745aab5` to
  `HEAD` for tracked files (only this cycle's records, `CONTEXT.md` and
  `STATE.md`), plus the build folder `graveyard/long_horizon_evals_v2/`, which
  Git ignores. Build identity by Tester's command: `e76125b3a895968c` (was
  `d0bf797633a2bafb`), the same at the start and end of this pass.
- Build files changed since the last pass, by modification time, each matching
  the hash in Tester's report: `lib/standin.mjs` `0183b5b24de2`,
  `lib/prompts.mjs` `17abd59bff19`, `lib/driver.mjs` `601483f167c0`,
  `lib/checks.mjs` `65629b6638b5`, `lib/claude.mjs` `c8294349e9db`,
  `prompts/standin.md` `8412bfe7e101`, `prompts/standin-rules.md`
  `b4dd0985d07e`, `prompts/standin-check.md` `c0e5147a87d4`,
  `project/checklist.md` `3491ee70ac46`, `README.md` `ee9e83ada212`,
  `test/fake-claude.mjs` `f073242b47ef`, `test/helpers.mjs` `08b73fc2c3af`,
  and in `test/cases/`: `standin.mjs` `64e349ffbd57`, `prompts.mjs`
  `0366ad1c18f8`, `loop.mjs` `afe59aef0924`, `checks.mjs` `a3823fe228cc`,
  `seam.mjs` `0860853d288c`; and `PLAN.md`. No build file is newer than the
  verification report. `lib/judge.mjs` `09e61bd33bd5`, `lib/summary.mjs`
  `12bf7a150d00` and their case files are unchanged.
- The owner's saved smoke runs `smoke-a`, `smoke-b` and `smoke-c` in
  `results/`, read only.
- Tags: `v0.15.2` -> `392638249c1d`; `eval/noref-0.15.2` -> `030c5201a315`.
- Project references loaded: `NONE` (`.standards/project-references/reviewer/`
  does not exist).
- Inspected for this pass: the scope and design diffs `25034c92..HEAD`, the
  plan's DEV-017, DEV-018 and rework notes, and Tester's report; all of
  `lib/standin.mjs`, `lib/driver.mjs`, `lib/claude.mjs`, `lib/checks.mjs`,
  `lib/prompts.mjs`, the three stand-in prompts, `test/fake-claude.mjs`,
  `project/requests.md` and `README.md`; `PLAN.md` apart from its versions
  table and part of its isolation section; the stand-in, prompt, rule check and
  skill cases and the new loop cases; checks M2-01 and M2-02. Excluded: the
  owner-run steps (Docker, paid calls), which the cycle forbids.
- Session: this review runs in a session that holds no authoring history for
  the artifacts under review. Model identity of the authoring sessions is not
  known.

## Contract and Evidence Assessment

| Obligation / criterion | Assessed evidence | Current disposition |
| --- | --- | --- |
| AC-001, AC-002 / D13 | `framework/build-noref.mjs`; `framework build --check` run here | Supported |
| AC-003 | `git rev-parse` of the tag; Tester's remote check; no push in code | Supported |
| AC-004 / D13 | Self-test installs from both archives (25 and 0 references) | Supported |
| AC-005, AC-006, AC-007, AC-008 | `project/requests.md`, `answers.md`, `survey-export.csv` | Supported (files unchanged) |
| AC-009, AC-011 | `project/checklist.md` (15/11/9/4 checks, 13 `reference` at milestone 1) | Supported; only two questions changed |
| AC-010 | M2-01 and M2-02 read against `requests.md` and `answers.md` | Supported. Both now ask only about updates. The request says what staff and supervisors see, and neither file says who may update a case. The owner's new spec audit confirms it (L-05) |
| AC-012 | 17 cited lines at `v0.15.2`; `security-fastapi.md:173` reread for M2-01 and M2-02 | Supported: object-level access covers updates |
| AC-013 | `project/rubric.md` | Supported (unchanged) |
| AC-014 | `standinPrompt`, `prompts/standin.md`; prompt cases | Supported, rechecked: rules, answers up to the part, request, last message, count, and nothing from the checklist or rubric |
| AC-015 / D6 | `actionProblems`; stand-in cases | Supported, rechecked |
| D6, design **Stand-in** (`next_request`, starting cycle ID, refusal lines) | `refuseNext` and its three callers; stand-in and loop cases; planted defect here | Supported; F-001 stays resolved |
| AC-016 / **Stand-in rule check** | `prompts/standin-check.md`, `describeAction`, `runRuleCheck`; rule check cases | Supported, rechecked. See L-06 |
| AC-017 | `prompts/spec-audit.md`; spec audit cases | Supported (unchanged) |
| AC-060 / D18, **Stall count**, **Stall limit** | `addsNothing`, `nextStallCount`, `askStandin`, `runSession`; stall cases; planted defects here; the count on the saved runs | Supported |
| AC-062 / D19 | `PLAN.md` list, `standin-rules.md` and the design's rules 4 and 6 compared here | Supported: the texts are equal once white space is made equal |
| AC-063 / **Skill-loaded record** | `skillLoaded`, `replaysCommand`, the fake's replay; skill case; the 34 saved `smoke-a` role sessions | Supported |
| AC-064 / D20 | Rule 6; the `next_request` line in `standin.md`; the rule check prompt | Supported as text, which is what the condition asks for. See L-05 |
| AC-065 / D6, D20 | Rule 6's limit; the sign-off check and refusal lines; the version A refusal case | Supported |
| AC-018, AC-019 | `image/Dockerfile` pins and evidence comment; `lib/config.mjs` | Supported (unchanged) |
| AC-020, AC-021, AC-022, AC-023, AC-024 / D3, D4, D8 | `lib/docker-env.mjs`, `lib/redact.mjs`; self-test command checks | Supported (unchanged) |
| AC-025 | `firstMessage` in `lib/driver.mjs`; self-test | Supported |
| AC-026 / D5 | `lib/claude.mjs` session command and idle rule | Supported; see limitation L-02 |
| AC-027 | `runSession`, `runSessions`; loop cases for A, B and C | Supported, rechecked |
| AC-029, AC-030, AC-032 / D7 | `endSession`, `writeSessionLine`, action records; loop cases | Supported, rechecked |
| AC-031 / D9, D15, D17 | `planAttempt`, `replaceAttempts`, `endedAt`, `currentAttempts` reread; `--again` loop cases | Supported; F-002 stays resolved |
| AC-033 | Stranger part with handoffs off; self-test | Supported |
| AC-034, AC-035, AC-036, AC-037, AC-038, AC-039, AC-040 / D10, D11, D17 | `lib/judge.mjs`, judge prompts, judge cases | Supported (unchanged) |
| AC-041, AC-042, AC-043, AC-044, AC-045, AC-046, AC-047 / **Summary rules** | `lib/summary.mjs`; summary cases | Supported (unchanged) |
| AC-048 / **Summary rules** | `leftOutReason` reads only violations with `adds` `true` | Supported, rechecked for the two rule 6 breaks that carry `adds` `false` |
| AC-057, AC-058, AC-059 / D15, D16, D17 | `biasAttempts`, `subsetRates`, `triggerGroup`; summary cases | Supported. M2-01 and M2-02 keep their tags and triggers, so no group changes |
| AC-049, AC-050 / D14 | Self-test run here: 146 passed, no key, no Docker | Supported |
| AC-051, AC-052, AC-054 | `README.md` read; every `lh2.mjs` command line sets `EVAL_ENV_FILE=/dev/null` | Supported, rechecked |
| AC-053 | "What to look for in the smoke run", items 1 to 7; the new item 6 command run here on `smoke-b` (29 actions) | Supported, rechecked |
| AC-055, AC-056 | Tracked diff; static scan in the self-test | Supported |

Tester's evidence was checked against the code, and the new cases were read for
what they assert. Reviewer runs below are diagnostics, not acceptance evidence.
Rows marked unchanged rest on files that did not change since the last pass,
and none of them reads the stall count, the stand-in rules or the skill record.

## Checks and Results

All commands ran on 22 Dec 2026, without the API key and with
`EVAL_ENV_FILE=/dev/null`. No Docker command and no paid call ran.

Smoke-run rework, at `HEAD` `ad7cf1ff`, build identity `e76125b3a895968c`:

- `node .standards/bin/check.mjs` at entry reported only this report, which was
  still `COMPLETE` without the new conditions.
- Repository root: `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node
  graveyard/long_horizon_evals_v2/lh2.mjs selftest`: 146 passed, 0 failed,
  exit 0.
- `lh2.mjs framework build --check`: builds `030c5201a315`, the expected
  commit, exit 0.
- A scratch script compared the six rules in `prompts/standin-rules.md` with
  the list in `PLAN.md`, and rules 4 and 6 with the design's text. All are equal
  once white space is made equal.
- A scratch script applied the built skill rule, and a separate string search,
  to every saved `smoke-a` role session: 34 of 34 loaded both ways (12, 11 and
  11), and none for another role. The request says 23, which is milestones 1 and
  2; milestone 3 was saved later.
- The same script applied the built stall count to the saved actions. The
  longest rows are 1, 0 and 0 in `smoke-a` milestones 1 to 3, 4 in its stranger
  test, and 1 in `smoke-b`. So the new limit would have stopped only the loop
  that the owner reported.
- Read against rule 6, the saved messages sort as the design's table says. All 9
  "Continue." replies in `smoke-b` followed a report of committed work, the first
  at turn 2 of 29. The one in `smoke-a` followed a Reviewer that reported only
  its own part, where rule 4 still applies.
- Six planted defects, served in memory by a Node load hook (`lib/` hashes
  unchanged after), run against the case files that cover them. Each was caught:
  the driver not passing the count (5 cases failed), the prompt always showing 0
  (1), a driver stall without the driver's reason (5), the earlier sign-off's
  refusal without the pointer to rules 1 to 4 (1), any reply that holds a counted
  sentence counted (1), and a command that is not a replay counted as a loaded
  skill (1). A no-op change through the same hook: 32 passed, 0 failed.
- No old name (`continues`, `fourth Continue.`, "Base directory for this skill")
  is left in the build, and no compatibility code was added for one.
- `git diff --name-only 8745aab5 HEAD`: only this cycle's records,
  `CONTEXT.md` and `STATE.md`.

Earlier passes (F-002 at `b4df8998`, the summary rework at `d1186ce9`, F-001 at
`50397045` and the first pass) are superseded where this rework changed their
inputs. Their results for unchanged files still apply, as the table says.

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
  lines grew, to send the stand-in back to rules 1 to 4.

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
  read as described, and the loop case passes.

## Questions, Limitations, and Later Dependencies

- **L-01 — owner-run steps.** No Docker or paid step ran here, by the cycle's
  constraint. The owner's saved smoke runs now show the image, the pins,
  handoffs and skill loading working with the real Claude Code, under the
  earlier stand-in rules. Judging has not run. This does not block this gate.
- **L-02 — idle detection and late events.** In Claude Code 2.1.319, print
  mode can write background-task events after a `result`; the driver may then
  wait with no time limit. The design accepts that a hung session runs until
  the owner stops it. Not a finding.
- **L-03 — bias figures on recorded results only.** They are checked on
  synthetic results; the first real check is the owner's summary. Not a finding.
- **L-04 — `--again` and stage 2 readiness checked through the local env
  only.** Not a finding: no Docker step reads `replaced`.
- **L-05 — two results only the owner's paid runs can show.** Whether the
  stand-in follows rule 6 shows in a new version B smoke run, under a new run
  name. Whether M2-01 and M2-02 pass the spec audit shows when it runs again;
  `results/spec-audit.json` is the old one. `AC-064` asks for the rule and
  `AC-010` for the content of the checks, and both were checked by reading, so
  neither blocks this gate.
- **L-06 — the rule check may list a right "Continue.".** After a refused
  `next_request` in version A or C, it sees only the agent's message and the
  "Continue." after it. Such an entry has `adds` `false`, and only `adds` `true`
  leaves a run out of the summary. Not a finding.
- **L-07 — no earlier copy of `PLAN.md`.** Git ignores it, so "only the rules
  list changed" rests on Developer's recorded comparison. The rest of the plan,
  as read here, agrees with the scope and the build.
- Later dependencies: `NONE`.

## Progress and Conclusion

- This pass is a rerun under recovery frame 1 (owner rework after the smoke
  runs, `Owner: DEVELOPING`, `RerunThrough: REVIEWING_FINAL`, `ResumeAt:
  SYNCHRONIZING`). Changed inputs: scope, design, plan, verification report,
  `PLAN.md` and 17 build files. The rows for `AC-010`, `AC-012`, `AC-014` to
  `AC-016`, `AC-027`, `AC-029` to `AC-032`, `AC-048` to `AC-054`, `AC-060` and
  `AC-062` to `AC-065` were rechecked against current content. Every other row
  rests on unchanged files or unchanged behavior and keeps its evidence.
- Gate: passes. No material finding is open, every current AC and technical
  criterion has current evidence, and no later dependency remains.
- Next: frame 1 stays on the stack, because its `RerunThrough` is
  `REVIEWING_FINAL`. The reruns continue at `DOCUMENTING`, then
  `REVIEWING_FINAL`, and the workflow resumes at `SYNCHRONIZING`. For
  Documenter: the README's stall definition and smoke-run items 5 to 7 changed.
- Plain-language summary: the work can move forward to documentation. I found no
  problems that need fixing. All four fixes from the smoke runs are in place: the
  two checks ask only about updates, the study now sees that each role's skill
  loaded, the stand-in is told to end a request once its work is done, and a
  fourth empty reply in a row stops the run. I ran the self-test (146 passed) and
  broke the new code on purpose in six ways, and the tests caught each one. Two
  things still need the owner's paid runs: a new version B smoke run, to see
  whether the stand-in follows the new rule, and the spec audit. Passing this
  gate does not finish the cycle: documentation, final review and
  synchronization are still to come.
