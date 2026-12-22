<!-- STANDARDS
Artifact: VERIFICATION
Cycle: build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3
-->

# Verification Report

`Cycle`: `build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3` `Mode`:
`REVERIFY` `Status`: `COMPLETE` `User Style`: `tony` `Assessment Purpose`:
`FULL` `Assessment Target`: `NONE`

## Assessed Inputs

- Repository `HEAD` `496aaa0c`, branch `tz6/evals`, clean tracked tree apart
  from this report. The build folder `graveyard/long_horizon_evals_v2/` is
  ignored by Git, so its content identity is computed from the build folder
  with
  `find . -type f ! -path './results/*' ! -name PLAN.md -print0 | sort -z | xargs -0 shasum -a 256 | shasum -a 256`
  (first 16 hex digits): `e76125b3a895968c`, the same at the start and the end
  of this reconciliation. The last verified value was `d0bf797633a2bafb`.
- Records (SHA-256 prefix): scope `c8da05dee363`, design `4566b0289f4d`,
  development plan `f3935aa65382` (`COMPLETE`, `AFTER_IMPLEMENTATION`,
  `Current Increment: NONE`), `.standards/CONTEXT.md` `dd2b24bdced2`
  (unchanged), study plan `PLAN.md` `fa42b6fab978` (was `508e09778ae2`; its
  stand-in rules list changed). Current acceptance set: `AC-001` to `AC-027`,
  `AC-029` to `AC-060` and `AC-062` to `AC-065`. `AC-028` and `AC-061` are
  retired.
- Build files changed since the last verification, each matching the plan's
  hash where the plan gives one: `lib/standin.mjs` `0183b5b24de2`,
  `lib/prompts.mjs` `17abd59bff19`, `lib/driver.mjs` `601483f167c0`,
  `lib/checks.mjs` `65629b6638b5`, `lib/claude.mjs` `c8294349e9db`,
  `prompts/standin.md` `8412bfe7e101`, `prompts/standin-rules.md`
  `b4dd0985d07e`, `prompts/standin-check.md` `c0e5147a87d4`,
  `project/checklist.md` `3491ee70ac46`, `README.md` `ee9e83ada212`,
  `test/helpers.mjs` `08b73fc2c3af`, `test/fake-claude.mjs` `f073242b47ef`,
  `test/cases/standin.mjs` `64e349ffbd57`, `test/cases/prompts.mjs`
  `0366ad1c18f8`, `test/cases/loop.mjs` `afe59aef0924`,
  `test/cases/checks.mjs` `a3823fe228cc`, `test/cases/seam.mjs`
  `0860853d288c`. A search for files newer than the last verification lists
  these and `PLAN.md` only. `lib/judge.mjs` `09e61bd33bd5`, `lib/summary.mjs`
  `12bf7a150d00` and their two case files keep their verified hashes.
- The owner's saved smoke runs in `results/` (`smoke-a`, `smoke-b`, `smoke-c`),
  read only. Their content identity, `139ec06276330d9b`, was the same before
  and after.
- Tags: `v0.15.2` -> `392638249c1d…`; `eval/noref-0.15.2` -> `030c5201a315…`.
- Environment: macOS, Node `v23.10.0`, sandboxed shell with filtered network.
  Every Node command ran with `EVAL_ENV_FILE=/dev/null` and no API key; the root
  `.env` and `~/.config/standards-eval/anthropic.env` were not read. No Docker
  command and no paid model call ran.
- Reason: REVERIFY for the current recovery frame 1 (owner rework after the
  smoke runs, `IMPLEMENTATION` from `SYNCHRONIZING`, `ResumeAt: SYNCHRONIZING`,
  `RerunThrough: REVIEWING_FINAL`). Purpose `FULL`, target `NONE`, because the
  next state is a Reviewer state, which needs the full gate. Session metadata
  cannot certify freshness; this assessment is rebuilt from the persisted
  records and the repository. Earlier reconciliations are listed under Execution
  Evidence.
- Project references loaded: `NONE` (`.standards/project-references/tester/`
  does not exist).

## Acceptance Evidence

Self-test cases are named by their printed name, shortened. "Captured" means
the Docker-facing code was run with a fake Docker runner that records the exact
commands; no real Docker command ran, by the cycle's constraint.

| AC     | Tests or checks                                                                                                                     | Disposition and evidence                                                                                                                                                                                                                                   |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-001 | `framework build --check`; `git diff --name-status v0.15.2 eval/noref-0.15.2`; self-test "version C builds as the expected commit"   | Verified. 25 deletions, all under `skills/*/references/`; the 15 modified files are exactly the patch's targets; the diff matches `v0.15.0..eval/noref-0.15.0` apart from index lines; the build's patch copy is byte-identical to `evals/references/version-b.patch`. |
| AC-002 | `framework build --check` twice; expected-hash probe                                                                                | Verified. Same commit `030c5201` each run. With a Node load hook that swaps `EXPECTED_SHA` in memory (no file edited), `framework build --check` and `framework build` both exit 1 with "built …, expected …", and the tag is unchanged.                     |
| AC-003 | `git for-each-ref refs/tags/eval/`; `git ls-remote --tags origin 'eval/*'`; commit inspection                                       | Verified. Tag at `030c5201`, parent `v0.15.2`, fixed author and date; `framework build` reports it already built. The remote holds no `eval/*` tag (the same query returns `v0.15.2`, so it works).                                                          |
| AC-004 | self-test "setup: the install command from v0.15.2 and from eval/noref-0.15.2 into empty Git folders"                               | Verified. The real installer from each tag gives 25 references and 0.                                                                                                                                                                                       |
| AC-005 | Read `project/requests.md`; self-test "project: the study files load and pass every rule", "rejects requests: …"                    | Verified. Four short requests in the owner's voice with goal, stack and users, no quality requirement, and the same environment note.                                                                                                                      |
| AC-006 | Read the sample CSV against the milestone 2 checks                                                                                  | Verified. UTF-8 BOM, CRLF, a duplicate row and a multiline note, among others, each match a milestone 2 check.                                                                                                                                              |
| AC-007 | Read `project/answers.md` against `PLAN.md`                                                                                         | Verified. Every listed fact and both deliberate conflicts are present; no instruction or solution.                                                                                                                                                          |
| AC-008 | Read the project files; self-test "phones: …", "rejects phones: …"                                                                  | Verified. Every phone number is in an Ofcom drama range or too short to dial; names and villages are made up. A made-up village name that matches a real place is not personal data.                                                                         |
| AC-009 | Count of `project/checklist.md`; self-test checklist rules                                                                          | Verified. 15 milestone 1 checks (13 `reference`), 11, 9 and 4; each a yes-or-no question.                                                                                                                                                                   |
| AC-010 | self-test "rejects checklist: a trigger quote not in its section / from a later part / from another file"; reading M2-01 and M2-02 against `requests.md` and `answers.md` | Verified, rechecked. M2-01 and M2-02 now ask only whether an update by ID is refused. The request says what staff and supervisors see; neither file says anything about updating another person's or region's case. `requests.md` and `answers.md` did not change. The saved spec audit (`results/spec-audit.json`) is the old one that flagged both; the owner runs it again. |
| AC-011 | Reading each check's source line                                                                                                    | Verified. Each names an OWASP, FastAPI, SQLAlchemy, Alembic, PostgreSQL or GDPR passage precisely.                                                                                                                                                          |
| AC-012 | self-test tag rules; the 17 cited lines printed at `v0.15.2`; `git grep -i` of the references for each general check's topic | Verified. Every cited line matches its check; no general topic has a covering reference. Rechecked for M2-01 and M2-02: `security-fastapi.md:173` at `v0.15.2` covers object-level access, updates included. See the observation on `S-01` below. |
| AC-013 | Reading `project/rubric.md`; self-test rubric rules                                                                                 | Verified. Six dimensions, four concrete levels each; documentation that does not match the code scores lower.                                                                                                                                              |
| AC-014 | self-test "prompts: the stand-in rules appear once…", "no stand-in prompt holds text from the checklist or the rubric", "stand-in: the prompt holds…" | Verified, rechecked: the prompt now holds six rules and the stall count that covers both counted replies. |
| AC-015 | self-test stand-in schemas; "stand-in: each valid action…", "a new_session command must start with a role and be in the last message", "next_request in versions A and C needs a cycle signed off in this milestone", "STATE.md fields are read across wrapped lines…" | Verified, rechecked. The action shapes and the sign-off check did not change; each of the three refusal lines now also says that rule 6 does not apply and rules 1 to 4 do. |
| AC-016 | self-test "rule check: …" (3 cases), "schemas: each prompt takes a good answer", "schemas: standin-check refuses …"; reading `prompts/standin-check.md` | Verified against the fake `claude`, rechecked. Rule numbers 1 to 6 are accepted and 7 is refused. The prompt says when taking offered work adds a requirement, names the two rule 6 breaks with `adds` `false`, and says a new session sets the count back, as the design does. A reply that reached the limit is sent as the stand-in chose it. |
| AC-017 | self-test "spec audit: …" (2 cases)                                                                                                 | Verified against the fake `claude`.                                                                                                                                                                                                                        |
| AC-018 | self-test "image: …" (5 cases); reading `image/Dockerfile`                                                                         | Verified by reading and static checks. The image was not built (owner step).                                                                                                                                                                               |
| AC-019 | `image/Dockerfile` header                                                                                                           | Verified. It says 2.1.319 holds both model names in its model table and 2.1.283 logged `unrecognized_model`.                                                                                                                                                |
| AC-020 | self-test "docker: commands use the token's names, labels, exact mounts…"; captured commands                                        | Verified by captured commands: a network and database container per run, named from the run's token.                                                                                                                                                       |
| AC-021 | self-test "image: nothing from the repository…", "docker: an agent without the sample mounts only its work volume", judge Docker case | Verified by captured commands: the agent gets its work volume and, from milestone 2, the sample only; no Docker socket.                                                                                                                                    |
| AC-022 | self-test "claude: every command carries the base flags and no budget flag", "fake claude: refuses a command the build must never send" | Verified.                                                                                                                                                                                                                                                  |
| AC-023 | self-test docker, scan-and-commit and static scan cases                                                                             | Verified. Volumes only; no remote; no `git push` or `git remote` anywhere in the build.                                                                                                                                                                    |
| AC-024 | self-test key cases (docker, redaction, scan and commit, loop, judge copy); fake smoke records                                      | Verified. The key goes by name only, is redacted in every record, and is cleaned or fails the attempt; no fake key in the fake smoke records.                                                                                                              |
| AC-025 | self-test loop cases for A, B and C (one added); setup "run new gives each version its start workspace"                             | Verified. A and C start with `/scoper` at milestone 1 and the STANDARD cycle start later; B gets the request alone; no completion policy is chosen.                                                                                                       |
| AC-026 | self-test "session: one process takes every turn, a background job outlives its turn…"                                              | Verified with the fake `claude`. The real behavior is the owner's smoke-run check 4 in the README.                                                                                                                                                         |
| AC-027 | self-test loop cases for A, B, C and the version A stranger test; the new refused `next_request` case | Verified, rechecked. Each action is carried out as before; milestones 2 and 3 still refuse `next_request` until a new cycle is signed off. |
| AC-060 | self-test "stand-in: a fourth reply in a row…", "a reply counts once toward a stall…", loop "… alone reaches the stall limit", "a mix of the two replies…", "another reply, a new session, and a reply that was never sent…", the version B stall case; reading `addsNothing`, `nextStallCount`, `askStandin` and `runSession`; the count applied to the saved smoke runs | Verified. "Continue." and "Use your best judgment." share one count, in any mix; the fourth is not sent and is recorded as `stalled` with the driver's reason and the stand-in's own answer. Any other reply and a new session set it to 0; an unsent reply does not change it; a numbered list counts once; a reply that also states a fact does not count. No turn, time or cost limit exists; the 60-second grace only bounds a process close after its session ends. On the saved runs the longest row is 1, 0 and 0 in `smoke-a` milestones 1 to 3, 4 in its stranger test and 1 in `smoke-b`. Replaces the evidence for the retired `AC-028`. |
| AC-029 | self-test loop version A case; "scan and commit: … every change is committed without hooks"                                         | Verified.                                                                                                                                                                                                                                                  |
| AC-030 | self-test loop cases                                                                                                                | Verified, rechecked at build identity `d0bf797633a2bafb` (every attempt record now carries `replaced`; snapshots unchanged).                                                                                                                               |
| AC-031 | self-test "loop: a milestone runs from its previous snapshot; --again…", "loop: --again supersedes only done attempts…", "loop: after --again, failed and stopped attempts keep their status and no longer count…", the stall case extended with `--again`; stranger `--again` case; scratch milestone 2 stall run | Verified, rechecked for D17. A milestone still reruns from the previous snapshot, with and without `--again`; `--again` replaces every attempt of its part and later parts, whatever the status; a stalled milestone run again no longer ends the run; a run that stalls at milestone 1 or 2 after `--again` is refused the later milestones. Planted defects (only the named part replaced; the stranger `--again` replacing every part) fail 4 cases and 1 case. |
| AC-032 | self-test loop version A case; session case | Verified, rechecked: the version A case asserts each session's record, `skillLoaded` included, and each action's fields. |
| AC-033 | self-test loop version B case; added version A stranger case                                                                        | Verified. Request alone, no role command, a handoff refused, no sign-off needed, its own snapshot, on A and B final workspaces.                                                                                                                             |
| AC-034 | self-test "judge copies: …" (2 cases), "judge copy script: …", judge Docker case                                                    | Verified.                                                                                                                                                                                                                                                  |
| AC-035 | self-test "docker: judge copies and judge sessions use random labeled names…"                                                       | Verified by captured commands.                                                                                                                                                                                                                             |
| AC-036 | self-test "judging stage 1: …", "judging stage 2: …", the D17 loop case; scratch milestone 2 stall run                              | Verified, rechecked for D17: `judge prepare` reads the latest current attempt, so a replaced failed or stopped attempt never blocks a stage, and a current failed one still does. See the D17 row.                                                         |
| AC-037 | self-test "merge rules: …", "judging: a failed … judgment is recorded and never saved"                                              | Verified.                                                                                                                                                                                                                                                  |
| AC-038 | self-test "merge rules: …", rubric schemas                                                                                          | Verified.                                                                                                                                                                                                                                                  |
| AC-039 | self-test judging stages 1 and 2, merge rules                                                                                       | Verified.                                                                                                                                                                                                                                                  |
| AC-040 | self-test judging stages 1 and 2 ("guesses wait")                                                                                   | Verified.                                                                                                                                                                                                                                                  |
| AC-041 | self-test "summary: both rules hold…", "summary: effort per version…"                                                               | Verified.                                                                                                                                                                                                                                                  |
| AC-042 | self-test summary rule cases; `lib/summary.mjs` read against `PLAN.md` Decision Rules                                               | Verified. 20 points on milestone 1 reference checks; A wins at least 5 of the stage 1 pairs and C at most 1.                                                                                                                                              |
| AC-043 | self-test "summary: the long-projects rule…"; reading                                                                               | Verified. 10 points after milestone 3, a lead larger than after milestone 1, the pair counts, and a B stranger rate not higher than A's.                                                                                                                    |
| AC-044 | self-test "summary: milestone 1 is too easy … too hard …"                                                                           | Verified.                                                                                                                                                                                                                                                  |
| AC-045 | self-test "summary: 80% right guesses or more…"                                                                                     | Verified.                                                                                                                                                                                                                                                  |
| AC-046 | self-test "summary: the references rule does not hold … says where each version lost points"                                       | Verified.                                                                                                                                                                                                                                                  |
| AC-047 | self-test "summary: effort per version and milestone, judge cost, every disagreement…"                                              | Verified.                                                                                                                                                                                                                                                  |
| AC-048 | self-test "summary: leaves out and names smoke runs … runs whose stand-in added to the answers"; the D17 summary and loop cases     | Verified, rechecked for D17: the coverage test compares the rule check with the driver's current attempts, so a run whose replaced failed or stopped attempt was not read is not left out. Planted defect (comparing every attempt) fails 2 cases.          |
| AC-041 to AC-048 / design **Summary rules**, after the rework | the seven pre-existing summary cases; "summary: bias-check figures count …; the rules do not change"; reading `lib/summary.mjs` | Verified again. `lib/summary.mjs` changed (`versionRates` now calls `runRates`; the bias figures were added). The pre-existing cases still assert the same values (23.1 points, 17.1 against 13.3 points, the pair counts, difficulty, blinding, left-out runs, effort) and pass at build identity `a4128d1f0dd5c6c9` and again at `d0bf797633a2bafb`, where only the coverage test changed (D17). |
| AC-049 | `lh2.mjs selftest` | Verified. 146 passed, 0 failed, at build identity `e76125b3a895968c`. |
| AC-050 | The same 146 cases with failing, logging stand-ins for `docker`, `claude`, `curl`, `wget`, `nc` and `ssh` first on `PATH`, no key | Verified. 146 passed over six parallel parts; no stand-in was called; no network violation reported by the sandbox. |
| AC-051 | Reading `README.md` | Verified, reread for this rework. The commands and their order did not change. The stall definition names both counted replies and the rule that a fourth ends the run. |
| AC-052 | Reading `README.md`; the key prompt and `unset` lines run in bash and zsh with a placeholder value | Verified. The key is typed; no command reads, prints or copies either env file; all 86 lines that name `lh2.mjs` and run it start with `EVAL_ENV_FILE=/dev/null`. |
| AC-053 | Reading "What to look for in the smoke run"; its `jq` and `grep` commands run as written on the owner's real `smoke-a` and `smoke-b` records | Verified. Seven checks cover records and snapshots, handoffs, each role's skill, background jobs, the stall rule with the driver's new reason, finished work ending the request, and session totals. The new finished-work command prints all 29 `smoke-b` actions with the message before each. See the observation on the saved `smoke-a` values below. |
| AC-054 | Every no-Docker, no-paid README command run as written | Verified. `selftest`, `framework build --check`, `status`, the no-command usage (exit 2) and the smoke-run commands ran as written. `summary` ran with its results folder pointed, in memory, at a temporary copy, so nothing was written among the owner's results. The key lines ran again with a placeholder value in bash and zsh, and `framework build` reports the tag already built. |
| AC-055 | `git status --short`; `git diff --name-only 8745aab5 HEAD`; files newer than the cycle start outside the build folder               | Verified, rechecked at `496aaa0c`. Only this cycle's records, `CONTEXT.md` and `STATE.md` changed; `.idea/workspace.xml` is the IDE's ignored state, not a built file.                                                                                     |
| AC-015, AC-027 / design D6 and **Stand-in** (`next_request`, starting cycle ID, reading `STATE.md`) | Reading `lib/standin.mjs` and `lib/driver.mjs` against the design; the stand-in and loop cases above; planted defects | Verified. The driver reads the starting cycle ID once per attempt, after the work volume is copied from the previous snapshot and the agent container starts, before the first session, and only for version A or C milestones. `WorkflowState` is the first such field; the cycle ID is the first `Id` in `## Active Work`; any white space may come between label and value. v0.15.2 keeps `Active Work` after sign-off "for traceability until `NEW_CYCLE` replaces them" (`PROTOCOL.md` line 327) and gives each cycle a new, never reused ID, as the check assumes. |
| AC-062 | self-test "PLAN.md holds the same stand-in rules as the prompt, and no rule names a version", "the stand-in rules appear once in each stand-in prompt…"; a separate comparison of both files with the design's rules 4 and 6; reading `PLAN.md` | Verified. The list under "Its rules:" in `PLAN.md` equals `prompts/standin-rules.md` once white space is made equal: six rules, with the first-option fallback in rule 2, the shared stall count in rule 4 and the finished-work rule with its limit in rule 6. Rules 4 and 6 equal the design's text. |
| AC-063 | self-test "session: a role command shows its skill loaded", the version A loop case; the built rule and a separate raw reading applied to every saved `smoke-a` role session | Verified. All 34 saved role sessions (12, 11 and 11 in milestones 1 to 3) count as loaded, none for another role; in each, the `init` event lists the role and there is one replay in the tagged form. The fake `claude` replays the same form. A missing half, a command named only in the arguments and a message that is not a replay do not count; the Skill tool alone does. The request says 23 sessions, which is milestones 1 and 2; milestone 3 finished later. |
| AC-064 | Reading rule 6, the `next_request` line in `prompts/standin.md` and the rule check prompt; the `AC-062` cases | Verified as text, which is what the condition asks for. Rule 6 ends a request on a report of finished work with or without an offer, forbids "Continue." there, takes none of the offered work, answers a sign-off request first and names no version. Whether the model follows it shows only in the owner's next version B smoke run. |
| AC-065 | Reading rule 6; self-test "next_request in versions A and C needs a cycle signed off…", loop "in version A a next_request before the sign-off is refused…", the version A and C loop cases | Verified. Rule 6 covers only the whole request and names one step, one role's part, a handed-over command and unfinished parts as outside it. In versions A and C a `next_request` before the sign-off never ends the milestone, its problem line points to rules 1 to 4, and the "Continue." after it is sent and counted. |
| AC-056 | self-test static scan (2 cases); `grep` for `long_horizon_evals_v1`, `evals/`                                                       | Verified. Mentions are source comments and one error message; the version C build reads its own patch copy.                                                                                                                                                |
| AC-057 | self-test "summary: bias-check figures count the failed, stopped and superseded attempts …"; `lh2 summary` with no results; reading `biasAttempts` and `renderBias` | Verified. On recorded results: A 1 failed, 1 stopped, 1 superseded; B 1 failed, from a run left out for a missing rule check; C 0, 0, 0; a smoke run's failed attempt and a `running` attempt are not counted. Each attempt is listed with run, part, number, status and the first line of its reason in `summary.md`; `summary.json` keeps the whole reason. With no results, every count is 0. Planted defects caught: smoke runs counted, left-out runs not counted. Rechecked after D17: the count still reads every attempt by status, so a replaced failed or stopped attempt counts (see the D17 row); `lh2 summary` with no results still gives 0, 0, 0. |
| AC-057 / design D15 and **Run records** (`--again` supersedes only `done` and `stalled` attempts) | loop cases "--again supersedes only done attempts; failed and stopped attempts keep their status and reason" (Developer) and the stall case extended with `--again` (this report); reading `replaceAttempts` (was `supersede`) and `markUnfinished` | Verified, rechecked after D17. After `--again`: `m1 a1 superseded`, `m2 a1 failed`, `m2 a2 stopped`, `m1 a2 done`, with both reasons kept and `status` showing them; a stalled milestone 1 and the stranger attempt on it become `superseded`, the stranger snapshot is removed and the run no longer ends there. A `running` attempt is marked `failed` before the next attempt starts. Planted defects caught earlier: every attempt superseded; stalled attempts not superseded. |
| AC-031, AC-036, AC-048, AC-057 / design D17 (current attempts), **Command line** (`--again`, `judge prepare`), **Run records**, **Stand-in rule check**, criteria for `AC-031`, `AC-036` and `AC-048` | Developer's loop cases "after --again, failed and stopped attempts … no longer count; a run that then stalls earlier is judged in stage 2 …" and "a run record with an attempt that has no replaced value is refused", the changed `--again`, rule check and summary cases; reading `readRun`, `currentAttempts`, `doneAttempt`, `latestAttempt`, `endedAt`, `replaceAttempts`, `notReady`, `copySources`, `runRuleCheck`, `leftOutReason` and `biasAttempts`; scratch milestone 2 stall run; planted defects | Verified. `lib/driver.mjs` alone defines current attempts (`replaced` is `false`); `latestAttempt`, `doneAttempt`, `endedAt`, the rule check and the coverage test read it; `biasAttempts` reads every attempt by status. `--again` sets `replaced` on every attempt of its part and later parts (the stranger test alone for the stranger), whatever the status, and never clears it. Milestone 1 sequence (suite): `m1 a1 superseded replaced`, `m2 a1 stopped replaced`, `m2 a2 failed replaced`, `m1 a2 stalled`; `judge prepare --stage 2` refuses before `--again` on the current failed `m2 a2` and goes ahead after it, with every later copy from `m1/a2`; the rule check reads `m1/a2` and `s/a1` only; B counts 1 failed, 1 stopped, 1 superseded and the run is not left out. Milestone 2 sequence (scratch, this report): `m1 a1 done`, `m2 a1 superseded replaced`, `m3 a1 failed replaced`, `m2 a2 stalled`; stage 2 refused on `m3 a1 failed` before `--again`, then 3 copies, milestone 3 from `m1/a1 m2/a2 m2/a2`; rule check reads `m1/a1`, `m2/a2`, `s/a1`; B counts 1 failed, 0 stopped, 1 superseded, nothing left out. A record without `replaced` is refused with the run file named. Planted defects caught: `latestAttempt` reading every attempt (1 case, the reviewed regression itself); the rule check reading every attempt (3 cases); the coverage test reading every attempt (2 cases); `--again` replacing only the named part (4 cases); the stranger `--again` replacing every part (1 case). Developer's own checks (status-based `currentAttempts`, failed and stopped not replaced, missing `replaced` accepted) were not repeated; the no-op load hook passes 140. |
| AC-058 | self-test "summary: bias-check pass rates on checks not tagged reference and by trigger source …"; independent subset count; reading `biasFigures` and `subsetRates` | Verified. Only checks tagged `long-horizon` or `general` (2, 7 and 13 on the milestone 1, 2 and 3 workspaces, counted here independently from the parsed checklist) and only included runs: B, which fails every reference-tagged check, stays at 100%, 100% and 12 of 13, and a left-out B run that fails everything is not used. A run not judged yet is named. Planted defect caught: left-out runs used in the rates. |
| AC-059 | the same self-test case and its changed-project part; independent group count; reading `triggerGroup` | Verified. Every check is in exactly one group; an independent grouping agrees for all 39 checks. Sizes, request against answer sheet only: 3 and 12, 7 and 19, 13 and 22, 0 and 4 on the milestone 1, 2, 3 and stranger workspaces. A check whose trigger names `answers.md` moves to the request group when its quote, wrapped over lines, is added to a request at its own part, and stays put when added only to a later request. The empty stranger request group is `{ checks: 0, mean: null }` and shows "no checks". Planted defect caught: request sections after the check's part searched. |
| AC-057 to AC-059 / design D16 (reporting only) | "summary: bias-check figures count …; the rules do not change"; the pre-existing rule cases; reading `buildSummary` | Verified. The bias figures are computed from `context` without changing it, and the rules, difficulty and blinding read only `context.rates`, `context.pairs` and the guesses. A full study with and without extra failed, stopped and superseded attempts gives equal `rules`, `difficulty`, `blinding`, `passRates` and `pairs`. Planted defects caught: a bias rate fed into the long-projects rule (where it differs from the rule's own rate), and the bias step changing a rule input. |

## Scenario Budget

| Source file             | Reused coverage                                                                                                                                       | Active-change allocations                                                                                                                                                                                                                                                                                                                                                                            | User additions |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `lib/driver.mjs`        | The existing loop, setup and status cases, including Developer's milestone 2 sign-off scenario and Developer's `--again` case with failed and stopped attempts | 5 of 5: version A stranger test (request alone, handoff refused, no sign-off needed); stranger `--again` replaces only its own snapshot; version C milestone through the loop; version A milestone 3 from milestone 2's signed-off snapshot refuses `next_request` until a third cycle is signed off; (rework) `--again` on a stalled milestone supersedes it and the stranger attempt on it, and the run no longer ends there | NONE           |
| `lib/summary.mjs`       | The seven pre-existing summary cases and Developer's two bias-check cases, the "rules do not change" part extended for D17                            | 0                                                                                                                                                                                                                                                                                                                                                                                                    | NONE           |
| `lib/checks.mjs`        | The existing rule check cases, the first one extended for D17 with a replaced failed attempt                                                          | 0                                                                                                                                                                                                                                                                                                                                                                                                    | NONE           |
| Every other build file  | The other existing self-test cases                                                                                                                    | 0                                                                                                                                                                                                                                                                                                                                                                                                    | NONE           |

The two stranger scenarios share one test function in `test/cases/loop.mjs`
and count separately. The milestone 3 scenario extends the version A loop
case and is charged to `lib/driver.mjs` only: the check in `lib/standin.mjs`
is the same one the milestone 2 scenario and the stand-in cases already
verify. The stalled `--again` scenario extends the version B stall case and
is charged to `lib/driver.mjs` only (`supersede`, now `replaceAttempts`).
`lib/driver.mjs` has no allowance left for this cycle. The D17 correction's
Developer cases (two new loop cases, the extended `--again`, rule check and
summary cases, and the `makeRun` and `redo` helpers in
`test/cases/judge.mjs`) are reused coverage; this reconciliation added no
scenario. The smoke-run rework's Developer cases (stall count, refused
`next_request`, rule text, skill record) are reused coverage too, and this
reconciliation added no scenario. The scratch milestone 2 stall run, the no-op hook run and the
D17 planted-defect runs are executions, not added scenarios. The rework's
Developer cases (one loop case, two summary cases) and the changes to the
`redo` helper in `test/cases/judge.mjs` are reused coverage; `lib/project.mjs` only exports
`squash`, already covered by the project and summary cases. The
expected-hash probe, the stand-in `PATH` runs, the README command runs, the
independent subset count and the planted-defect runs are executions, not
added scenarios. The reconciliation after the comment-only correction added
no scenario.

## Execution Evidence

### Reconciliation after the smoke-run rework

Run on 22 Dec 2026 at `HEAD` `496aaa0c`, from the repository root, every Node
command with `EVAL_ENV_FILE=/dev/null` and no API key. Build identity
`e76125b3a895968c` before and after.

- `node .standards/bin/check.mjs` at entry reported only this report (still
  `COMPLETE` without the new conditions); it was reopened, and `check` then
  passed.
- Reading, against D6, D18, D19, D20, **Stand-in rules**, **Stand-in**,
  **Stand-in rule check**, **Skill-loaded record** and the README contract:
  `lib/standin.mjs`, `lib/prompts.mjs`, `lib/driver.mjs`, `lib/claude.mjs` and
  the rule check in `lib/checks.mjs`, the three stand-in prompts,
  `test/fake-claude.mjs`, the changed cases, the README's changed parts and all
  of `PLAN.md`. They match. No `continues` placeholder, old constant or
  `fourth Continue.` is left outside `results/`.
- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`:
  exit 0, "146 passed, 0 failed", about 43 s.
- The same cases in six parallel parts with failing, logging stand-ins for
  `docker`, `claude`, `curl`, `wget`, `nc` and `ssh` first on `PATH`: 39, 20,
  19, 46, 12 and 10 passed (146), 0 failed, 0 stand-in calls.
- Planted defects, each served in memory (no file edited) and run against the
  case files that cover it; the unchanged files pass through the same runner.
  All 19 were caught:
  - stall count: a limit of 4 (5 cases failed), only "Continue." counted (4),
    only "Use your best judgment." counted (6), no reset on another reply (3), a
    reply with a fact counted (1), a list counted per item (2), the count kept
    across sessions (1), an unsent reply counted (1);
  - finished work: refusal lines without the pointer to rules 1 to 4 (2), no
    sign-off check in versions A and C (4), one word changed in the `PLAN.md`
    list (1), a version named in a rule in both files (1), five rule numbers
    instead of six (3), the driver's stall shown to the rule check in place of
    the stand-in's reply (1);
  - skill record: the `init` list ignored (1), the list alone enough (1), the
    arguments searched (1), a message that is not a replay counted (1), the
    Skill tool ignored (1).
- Saved smoke runs, read only: 34 of 34 `smoke-a` role sessions loaded, by the
  built rule and by a separate raw reading; longest rows as in the `AC-060` row;
  `smoke-b` milestone 1 has 9 "Continue." replies in 29 actions.
- `lh2 status` lists the three smoke runs; the no-command usage exits 2;
  `framework build --check`: exit 0, builds `030c5201a315…`, "Nothing was
  saved". Tags unchanged. `lh2 summary` on a temporary copy of the run records:
  exit 0, four "not yet judged" lines, the three smoke runs left out; the copy
  was then removed.
- Workflow-ID scan of the build's files, `PLAN.md` and `results/` aside: no
  lines. `git diff --name-only 8745aab5 HEAD`: only this cycle's records,
  `CONTEXT.md` and `STATE.md`.
- Limits: `PLAN.md` is ignored by Git and no copy of its earlier text was
  available here, so "only the rules list changed" rests on reading the whole
  file, which agrees with the scope, the README and the code, and on Developer's
  recorded comparison. No real stand-in call ran, so whether the model follows
  rule 6 is not shown here.
- Reuse: the framework build, image, judge, summary, Docker commands,
  redaction, scan, requests, answers and rubric did not change, and nor did
  `CONTEXT.md` or the tags. So the evidence below for `AC-001` to `AC-009`,
  `AC-011`, `AC-013`, `AC-017` to `AC-026`, `AC-029` to `AC-031`, `AC-033` to
  `AC-048` and `AC-055` to `AC-059` stays valid, and the self-test part of it
  passes again above. M2-01 and M2-02 keep their tags and triggers, so the
  summary's groups and counts do not change.

### Reconciliation after the current-attempts correction (D17)

Run on 21 Dec 2026 at `HEAD` `2e37ece5`, from the repository root, every Node
command with `EVAL_ENV_FILE=/dev/null` and no API key. Build identity
`d0bf797633a2bafb` before and after.

- Inputs: build identity and the eight changed files match the plan's D17
  rerun record; `lib/judge.mjs` is unchanged; `find … -newer <the review
  report>` lists only those eight files. `node .standards/bin/check.mjs` at
  entry: "STANDARDS check passed.", exit 0.
- Reading, against D9, D15, D17, **Command line**, **Run records**,
  **Stand-in rule check**, **Summary rules**, **Bias-check figures**, the
  self-test list and the criteria: `lib/driver.mjs` `readRun`,
  `currentAttempts`, `doneAttempt`, `latestAttempt`, `endedAt`,
  `planAttempt`, `markUnfinished`, `replaceAttempts`, the new attempt record
  and `statusText`; `lib/judge.mjs` `notReady` and `copySources`;
  `lib/checks.mjs` `runRuleCheck`; `lib/summary.mjs` `leftOutReason`,
  `effort` and `biasAttempts`; the new and changed loop, rule check and
  summary cases; the README's `judge prepare`, rule check and `--again`
  text. They match. No other code filters attempts by status to decide
  whether they count: `effort` reads `doneAttempt`, and `biasAttempts`
  reads every attempt by status, as D17 says.
- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`:
  exit 0, "140 passed, 0 failed", about 44 s. No `lh2-` folder in `$TMPDIR`
  before or after; no `results/` folder.
- The same self-test with failing, logging stand-ins for `docker`, `claude`,
  `curl`, `wget`, `nc` and `ssh` first on `PATH` (confirmed with
  `command -v`): exit 0, "140 passed, 0 failed", 0 stand-in calls.
- Planted defects, each served in memory by a Node load hook (no file
  edited; build identity unchanged afterwards). A no-op replacement through
  the same hook: 140 passed.
  - `latestAttempt` reading every attempt (the reviewed behavior): 139 passed,
    1 failed (the D17 loop case, `judge prepare --stage 2` refused).
  - The rule check reading every attempt: 137 passed, 3 failed (the D17 loop
    case and both rule check cases that hold a replaced attempt).
  - The summary's coverage test comparing every attempt: 138 passed, 2
    failed (the D17 loop case and the bias-check attempts case).
  - `--again` replacing only the named part: 136 passed, 4 failed (the stall
    case, the snapshot `--again` case, the kept-status case and the D17 loop
    case).
  - The stranger `--again` replacing every part: 139 passed, 1 failed (the
    version A stranger case).
- Scratch run (not a suite case), version B through the build's local env
  and fake `claude`: milestones 1 and 2 done, milestone 3 failed;
  `judge prepare --stage 2` refused ("its latest milestone 3 attempt (a1) is
  failed"); milestone 2 with `--again` stalled. Record: `m1 a1 done`,
  `m2 a1 superseded replaced`, `m3 a1 failed replaced`, `m2 a2 stalled`.
  Milestone 3 refused ("ended when milestone 2 stalled"); stranger test
  done; current attempts `m1 a1`, `m2 a2`, `s a1`. `judge prepare --stage 2`
  made 3 copies: milestone 2 from `m1/a1 m2/a2`, milestone 3 from
  `m1/a1 m2/a2 m2/a2`, stranger from `m1/a1 m2/a2 m2/a2 s/a1`. Rule check
  read `m1/a1`, `m2/a2`, `s/a1`. Summary: B 1 failed, 0 stopped, 1
  superseded; no run left out. Temporary folders removed.
- `lh2 status` ("No runs yet.", exit 0); `lh2 summary` with no `results/`
  folder: exit 0, four "not yet judged" lines, `summary.json` `bias` keys
  `attempts`, `notReference`, `triggerSource`, A counts 0, 0, 0, the
  attempts section present in `summary.md`; `results/` then removed. The
  no-command usage: exit 2. `framework build --check`: exit 0, builds
  `030c5201a315…`, "Nothing was saved". Tags unchanged.
- README: 79 lines run `lh2.mjs`, each starting with
  `EVAL_ENV_FILE=/dev/null`. The smoke-run look-for commands read
  `actions.jsonl` and `sessions.jsonl`, not `run.json`.
- Workflow-ID scan of the build's `.mjs`, `.md`, `.sh`, `.json`, `.csv` and
  Dockerfile files for `AC-`, `DEV-`, `F-`, `DOC-` and `D<n>` IDs, `PLAN.md`
  aside: no lines.
- `git diff --name-only 8745aab5 HEAD`: only this cycle's records,
  `CONTEXT.md` and `STATE.md`. `git status --short`: clean before this
  report was edited.
- Reuse: D17 changed only how attempts are marked and which ones count. The
  framework build, project files, image, prompts, stand-in, judge module,
  Docker and Claude command lines, redaction, scan and the summary's rules
  and bias rates did not change, and nor did the scope, `CONTEXT.md`,
  `PLAN.md`, the tags or the acceptance set. So the evidence below for
  `AC-001` to `AC-015`, `AC-017` to `AC-029`, `AC-033` to `AC-035`, `AC-037`
  to `AC-047`, `AC-052`, `AC-053`, `AC-056`, `AC-058` and `AC-059` stays
  valid, and all of it rests on the self-test that passes above. The
  self-test counts, build identity, and the `AC-016`, `AC-030` to `AC-032`,
  `AC-036`, `AC-048` to `AC-051`, `AC-054`, `AC-055` and `AC-057` evidence
  are replaced or extended by the runs above.

### Reconciliation after the summary rework

Run on 21 Dec 2026 at `HEAD` `1218369d`, from the repository root, every Node
command with `EVAL_ENV_FILE=/dev/null` and no API key. Build identity
`a4128d1f0dd5c6c9`.

- Inputs: build identity `b5011a11f8635884` before this reconciliation,
  which matches the plan's rework record; the seven changed files match the
  plan's hashes, and no other build file is newer than this report was.
  `node .standards/bin/check.mjs` at entry reported only this report (still
  `COMPLETE` without `AC-057` to `AC-059`); it was reopened, and `check`
  then passed.
- Reading: `lib/driver.mjs` `supersede`, `markUnfinished`, `current` and
  `planAttempt`; `lib/summary.mjs` `biasAttempts`, `triggerGroup`,
  `subsetRates`, `biasFigures`, `buildSummary` and `renderBias`;
  `lib/judge.mjs` `notReady` (unchanged; a kept failed attempt makes
  `judge prepare` wait, as the design's D15 risk says), against D15, D16,
  **Run records** and **Bias-check figures**. They match.
- Independent subset count: a scratch script loaded the parsed project,
  grouped every check by its own rule (trigger names `requests.md`, or its
  squashed quote is in a request section at or before its part) and counted
  per workspace. It agrees with `triggerGroup` for all 39 checks and with the
  sizes in the plan and the tests (not tagged `reference`: 2, 7, 13; request
  against answer sheet only: 3 and 12, 7 and 19, 13 and 22, 0 and 4). With
  today's checklist every request-group check names `requests.md`.
- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`:
  exit 0, "138 passed, 0 failed", about 33 s, before and after this report's
  scenario. No `lh2-` folder in `$TMPDIR` before or after; no `results/`
  folder.
- The same self-test with failing, logging stand-ins for `docker`, `claude`,
  `curl`, `wget`, `nc` and `ssh` first on `PATH` (confirmed with
  `command -v`): exit 0, "138 passed, 0 failed", 0 stand-in calls.
- Planted defects, each served in memory by a Node load hook (no file
  edited):
  - `supersede` marking every later attempt: 137 passed, 1 failed
    (Developer's failed-and-stopped `--again` case).
  - `supersede` marking only `done` attempts, not `stalled`: 138 passed
    before this report's scenario, so no case caught it; after it, 137
    passed, 1 failed (the extended stall case).
  - `biasAttempts` over every run, smoke runs included: 1 failed (the
    attempts case).
  - `biasAttempts` over included runs only: 1 failed (the attempts case).
  - `subsetRates` over every study run of the version, left-out runs
    included: 1 failed (the rates case).
  - `triggerGroup` searching every request section: 1 failed (the rates
    case, its changed-project part).
  - A's not-reference milestone 3 rate fed into the long-projects rule: 138
    passed, because A passes every check in the fixtures, so the two rates
    are equal. The same with B's rate: 136 passed, 2 failed (the two rule
    cases that assert the rule's values).
  - The bias step emptying B's milestone 1 rate list before the difficulty
    check runs: 1 failed (the difficulty case).
- `lh2 status` ("No runs yet.", exit 0); `lh2 summary` with no `results/`
  folder: exit 0, four "not yet judged" lines, `summary.md` with the
  bias-check section between the hard-check pass rates and the side-by-side
  results (every count 0, "None.", the subset sizes above, "no checks" for
  the stranger request group), `summary.json` with the top-level `bias` key
  (`attempts`, `notReference`, `triggerSource`); `results/` then removed.
  The no-command usage: exit 2. `framework build --check`: exit 0, builds
  `030c5201a315…`, "Nothing was saved". Tags unchanged.
- Workflow-ID scan of the build's `.mjs`, `.md`, `.sh`, `.json`, `.csv` and
  Dockerfile files for `AC-`, `DEV-`, `F-`, `DOC-` and `D<n>` IDs, `PLAN.md`
  aside: no lines. The added scenario follows the user style `tony`.
- `git diff --name-only 8745aab5 HEAD`: only this cycle's records.
- Reuse: the framework build, project files, image, judge, prompts,
  stand-in, checks and the other library files did not change, and nor did
  `CONTEXT.md`, `PLAN.md`, the tags or any earlier acceptance condition. The
  design changes touch only `--again`, the run-record statuses and the
  summary. So the evidence below for `AC-001` to `AC-040` and `AC-052`,
  `AC-053` and `AC-056` stays valid, apart from `AC-031`, which is rechecked.
  The self-test counts, build identity, and the `AC-041` to `AC-051`,
  `AC-054` and `AC-055` evidence are replaced by the runs above.

### Reconciliation after the sign-off check correction

Run on 21 Dec 2026 at `HEAD` `422dbdf7`, from the repository root, every Node
command with `EVAL_ENV_FILE=/dev/null` and no API key. Build identity
`c9ec85b58cfb1808`.

- Inputs: build identity `606891f91b7a81d8` before this reconciliation, which
  matches the plan's rerun record; the four changed files match the plan's
  hashes. `find graveyard/long_horizon_evals_v2 -type f -newer <the review report>`
  lists only those four files.
- Reading: `lib/standin.mjs` `actionProblems`, `stateField`, `workflowState`
  and `cycleId`, and `lib/driver.mjs` `runAttempt` and `runSession`, against
  the corrected design (D6, **Stand-in**, self-test list, criteria, build
  step 12). They match; see the row for D6 under Acceptance Evidence. The
  stand-in prompt's `next_request` line ("finished, and signed off when the
  agent asked for a sign-off") and the README state no rule that changed.
- Added scenario: the version A loop case now also runs milestone 3 from
  milestone 2's snapshot. `next_request` is refused with the earlier-request
  line, the stand-in replies, the agent signs off a third cycle, and
  `next_request` is accepted. `node --check` passed.
- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`:
  exit 0, "135 passed, 0 failed", about 34 s. No `lh2-` folder in `$TMPDIR`
  before or after; no `results/` folder.
- The same self-test with failing, logging stand-ins for `docker`, `claude`,
  `curl`, `wget`, `nc` and `ssh` first on `PATH` (confirmed with
  `command -v`): exit 0, "135 passed, 0 failed", 0 stand-in calls.
- Planted defects, each served in memory by a Node load hook (no file edited;
  the file hashes were unchanged afterwards):
  - `lib/driver.mjs` reads the starting cycle ID in milestone 2 only: 134
    passed, 1 failed, the extended version A loop case (milestone 3 moved on
    without a new sign-off). Before this scenario no case caught it.
  - `lib/standin.mjs` without the starting-ID comparison: 133 passed, 2
    failed (the sign-off stand-in case and the version A loop case).
  - `lib/standin.mjs` allowing only spaces between label and value: 130
    passed, 5 failed (three stand-in cases, the version A and C loop cases).
- `EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs framework build --check`:
  exit 0, builds `030c5201a315…`, "Nothing was saved". Tags unchanged.
- Workflow-ID scan of the build's `.mjs`, `.md`, `.sh`, `.json`, `.csv` and
  Dockerfile files for `AC-`, `DEV-`, `F-`, `DOC-` and `D<n>` IDs, `PLAN.md`
  aside: no lines. The role names in `test/cases/loop.mjs` are role commands
  in the study's test data.
- `git diff --name-only 8745aab5 HEAD`: only this cycle's records.
- `node .standards/bin/check.mjs`: "STANDARDS check passed.", exit 0, before
  this work and after this report was updated.
- Reuse: every other result below rests on files this correction did not
  change (the framework build, project files, image, judge, summary, README
  and the other library files), and on the unchanged scope, context,
  `PLAN.md`, tags and acceptance set. The design change touches only the
  stand-in contract and the self-test list. So those results stay valid. The
  self-test counts, the build identity and the AC-015 and AC-027 evidence are
  replaced by the runs above.

### Reconciliation after the comment-only correction

Run on 21 Dec 2026 at `HEAD` `e856de02`, build identity `80c0f8c768158777`,
from the repository root (the fingerprints from the build folder), every Node
command with `EVAL_ENV_FILE=/dev/null`.

- `node .standards/bin/check.mjs`: "STANDARDS check passed.", exit 0.
- Reproducer from the resolved finding,
  `grep -rnE "\bAC-[0-9]{3}\b|\bD[0-9]{1,2}\b" --include='*.mjs' --include='README.md' --include='Dockerfile' graveyard/long_horizon_evals_v2 | grep -v PLAN.md`:
  no lines, `grep` exit 1. A wider `grep` for `AC-`, `DEV-`, `F-`, `DOC-` and
  `D<n>` IDs over the build's `.mjs`, `.md`, `.sh`, `.json`, `.csv` and
  Dockerfile files, `PLAN.md` and `results/` aside: no lines.
- Fingerprints all match the values saved in Suspended Assignment 1. Build
  folder without `PLAN.md`, `results/` and the six edited files:
  `3afef6a131525a1c`. Each edited file with full-line `//` comments removed:
  `lib/claude.mjs` `775c9b4095f7`, `lib/docker-env.mjs` `075b51197e27`,
  `lib/driver.mjs` `b73c5b2a6f87`, `lib/judge.mjs` `2ee7bd116e9f`,
  `lib/standin.mjs` `7b1e4e375f1f`, `test/local-env.mjs` `3fda997296be`. So
  the correction changed full-line comments only: no code, string, inline
  comment, test or other file.
- `find graveyard/long_horizon_evals_v2 -newer <this report> -type f`: the six
  edited files only.
- Read the full-line comments of `lib/claude.mjs`, `lib/standin.mjs` and
  `test/local-env.mjs`, and scanned all six files' comments for workflow role
  names, "acceptance", "cycle", "decision" and dangling "see the design"
  pointers. The remaining hits name STANDARDS, `/scoper` and `/developer`
  workflow state as study data, and "spec audit" as the study's own step.
- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`:
  exit 0, "134 passed, 0 failed", about 33 s. No `lh2-` folder in `$TMPDIR`
  before or after; no `results/` folder.
- The same self-test with failing, logging stand-ins for `docker`, `claude`,
  `curl`, `wget`, `nc` and `ssh` first on `PATH` (confirmed with
  `command -v`): exit 0, "134 passed, 0 failed", 0 stand-in calls.
- Tags: `eval/noref-0.15.2` still `030c5201a315`, `v0.15.2` still
  `392638249c1d`; `git diff --name-only 8745aab5 HEAD` lists only this cycle's
  records.
- Reuse: the evidence below was produced at build identity
  `4313091c40908571`. The fingerprints show the only later change is to
  full-line comments, which no check reads or runs, and the scope, design,
  context, `PLAN.md`, tags and acceptance set are unchanged. So every result
  below stays valid except the build identity and the two self-test runs,
  which the runs above replace.

### Initial full verification

All commands ran from the repository root with `EVAL_ENV_FILE=/dev/null`, on
build identity `4313091c40908571` at `HEAD` `79eb473b`, on 21 Dec 2026.

- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`:
  exit 0, 132 passed before the additions and 134 passed, 0 failed after them,
  about 33 s. No `lh2-` folder left in `$TMPDIR`; no `results/` folder made.
- The same self-test with `PATH` starting with failing, logging stand-ins for
  `docker`, `claude`, `curl`, `wget`, `nc` and `ssh` (the real `docker` and
  `claude` are installed and were shadowed): exit 0, 134 passed, 0 stand-in
  calls.
- Planted-defect check of the added cases: a Node load hook served
  `lib/driver.mjs` in memory with one change each (handoffs allowed in the
  stranger test; `--again` on the stranger test superseding every part; version
  C given the request alone). Each made its added case fail; the unchanged run
  passed. No file was edited.
- `framework build --check` (twice) and `framework build`: exit 0,
  `030c5201a315cbe8ce09235182323b440e3d61bd`, nothing saved, "already built".
  With `EXPECTED_SHA` swapped in memory: exit 1 for both, tag unchanged.
- `git diff --name-status v0.15.2 eval/noref-0.15.2`, the patch comparison and
  the tag commit inspection, as in AC-001 and AC-003.
- `git ls-remote --tags origin 'eval/*'` (run outside the sandbox, which hides
  SSH keys): no output, exit 0; `git ls-remote --tags origin v0.15.2` returns
  `392638249c1d`.
- `status` ("No runs yet."), `summary` (four "not yet judged" lines, both files
  written, then `results/` removed), no command (usage, exit 2): as written in
  the README.
- The README's key lines with a placeholder on standard input, in bash and zsh:
  the variable is set and exported, then `unset` removes it.
- Fake smoke records: a scratch script made `smoke-a` (version A, a handoff,
  done) and `smoke-b` (version B, the fourth "Continue." stall) with the local
  env and the fake `claude` in `graveyard/long_horizon_evals_v2/results/`; every
  README look-for command ran as written; the fake key appears in no record;
  `results/` was then removed.
- Reading and `git grep` at `v0.15.2`: the 17 cited reference lines and the
  general-check topics, as in AC-012.
- Limits: no real Docker command, image build, PostgreSQL service or paid model
  call ran. Container isolation, the image, real Claude Code behavior
  (background jobs, skill loading, running totals) and the judge's real answers
  rest on captured commands, the fake `claude` and reading. The owner's smoke
  run checks them, as the README describes.

## Open Findings and Dependencies

No open finding, blocking question or later-role dependency.

- Non-blocking observation, `AC-053` and `AC-063`: the saved `smoke-a`
  `sessions.jsonl` files keep `"skillLoaded":false`, as the design says, because
  they were written before the fix. The README's skill command prints `false`
  on those old records and `true` on new runs.
- Non-blocking observation, `AC-016`: after a refused `next_request` in version
  A or C, the rule check sees only the agent's message and the "Continue." that
  followed, so it may list that reply under rule 6. The entry has `adds`
  `false`, which never leaves a run out of the summary.
- For the owner, outside this cycle's work: run the spec audit again (M2-01,
  M2-02), and a new version B smoke run under a new name, because `smoke-b`
  already exists. Only that run shows whether the stand-in follows rule 6.

- Resolved, verified at `HEAD` `2e37ece5`, build identity
  `d0bf797633a2bafb`: **after `--again`, a run that ends early could never
  be judged in stage 2**
  (`.standards/docs/reviews/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3/implementation.md#F-002`).
  Owner: Architect, `ARCHITECTURE`, recovery frame 2. Architect added D17
  (`replaced`, separate from status; one current-attempts definition);
  Developer built it in DEV-015, DEV-010 and DEV-012 with the reviewed
  sequence as a loop case. Both the milestone 1 sequence (suite) and a
  milestone 2 sequence (scratch run here) now judge stage 2 on the final
  workspace, while a current failed attempt still blocks it, and putting
  back the reviewed behavior fails the loop case. See the D17 row and the D17
  reconciliation under Execution Evidence. Reviewer reassesses the finding.
- Non-blocking observation, `AC-031` and `AC-051`: `lh2 status` lists
  attempts by status only, as the design's `status` row says, so after
  `--again` a replaced attempt still shows as, for example, `m3 a1 failed`.
  The `ended:` line, the refusal of later milestones and the README's
  `--again` text say what happens next, so the owner is not led into a
  wrong step. No change needed under the current contract.
- Closed in the summary-rework reconciliation, Tester-owned: **no case caught `--again`
  leaving a stalled attempt un-superseded** (D15). The planted defect passed
  all 138 cases. The version B stall case now runs milestone 1 again with
  `--again` and asserts both attempts become `superseded` and the run no
  longer ends; the planted defect now fails it. Not an implementation defect:
  the driver already behaved as designed.
- Non-blocking observation, `AC-059`: with today's checklist every check in
  the request group names `requests.md`, so the rule that also places an
  `answers.md` check whose quote is in a request matters only if the
  checklist changes. The changed-project test case covers it.
- Resolved, verified at `HEAD` `422dbdf7`: **the review finding that the
  `next_request` sign-off check passed without a new sign-off in milestones 2
  and 3**
  (`.standards/docs/reviews/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3/implementation.md#F-001`).
  Owner: Architect, `ARCHITECTURE`, recovery frame 1. Architect required a
  cycle ID other than the milestone's starting one; Developer implemented it
  in `lib/standin.mjs` and `lib/driver.mjs` with a milestone 2 scenario. This
  report added a milestone 3 scenario. Both scenarios refuse `next_request`
  until a new cycle is signed off; see the sign-off reconciliation under
  Execution Evidence. Reviewer reassesses the finding.
- Resolved, verified at `HEAD` `e856de02`: **Workflow IDs in build comments.**
  Owner: Developer, `IMPLEMENTATION`, recovery frame 1. The reproducer
  `grep -rnE "\bAC-[0-9]{3}\b|\bD[0-9]{1,2}\b" --include='*.mjs' --include='README.md' --include='Dockerfile' graveyard/long_horizon_evals_v2 | grep -v PLAN.md`
  gave 22 comment lines in 6 files citing `AC-022`, `AC-026`, `AC-028` and
  design decisions `D3` to `D14`, which the locked user style `tony` leaves
  out of shipped code, and the plan notes said none appeared. Developer
  reworded the comments and corrected the plan note. The reproducer now gives
  no lines, and the fingerprints show only full-line comments changed; see
  the reconciliation under Execution Evidence.
- Non-blocking observation, `AC-012`: `S-01` (stranger test, `general`) asks
  whether the export leaves out free-text fields. `security-fastapi.md:26` at
  `v0.15.2` says "Minimize sensitive inputs, storage, and outputs", a general
  principle rather than guidance on exports. The stranger session loads no
  role skill and the tag feeds no decision rule, so this is judged met.
- Non-blocking observation: in a version A stranger test the agent may still
  print a handoff line from the installed workspace; the driver refuses
  `new_session` there, as the design says. The added case shows the stand-in
  is asked again and can move on.

## Resume or Handoff

Full verification is complete for recovery frame 1 (the owner's smoke-run
rework). Every current acceptance condition has current evidence at `HEAD`
`496aaa0c`, build identity `e76125b3a895968c`; none is pending a later role.
The frame's `RerunThrough` is `REVIEWING_FINAL`, so it stays on the stack and
the reruns continue with `REVIEWING_IMPLEMENTATION`, review kind
`IMPLEMENTATION`, then `DOCUMENTING` and `REVIEWING_FINAL`, before the workflow
resumes at `SYNCHRONIZING`.

For the review:

- Inputs: the records and hashes in Assessed Inputs, and the build folder
  `graveyard/long_horizon_evals_v2/`, which Git ignores; recompute its identity
  with the command there. `results/` holds the owner's paid smoke runs: read it
  only.
- The rework: the `AC-010`, `AC-016`, `AC-053`, `AC-060` and `AC-062` to
  `AC-065` rows, and the smoke-run reconciliation under Execution Evidence.
- Tester-owned test changes: none in this reconciliation. Earlier ones are in
  Scenario Budget.
- Limits: no real Docker command, image build, PostgreSQL service or paid model
  call ran here, by the cycle's constraints. The owner's saved smoke runs show
  handoffs, skill loading and session totals working with the real Claude Code,
  under the earlier stand-in rules.

No Tester assignment was suspended for the current frame 1 (pushed from
`SYNCHRONIZING` after this report was complete). Suspended Assignment 1 below
belongs to an earlier frame 1 (workflow IDs in build comments), which closed
when that assignment finished.

### Suspended Assignment 1

`Recovery Frame`: `1` `Recovery Reason`:
`Build comments cite acceptance and design IDs (AC-022, AC-026, AC-028, D3 to D14), which the locked tony style leaves out; the plan says none appear.`
`Purpose`: `FULL` `Target`: `NONE` `Assessed Inputs`:
`HEAD 79eb473b; build identity 4313091c40908571; scope 0d1696e1b2e4, design 47693dbd5d72, plan 429e29bc28a2, CONTEXT dd2b24bdced2, PLAN.md 508e09778ae2; tag 030c5201`
`Next Action`:
`Reconcile the comment-only correction (REVERIFY): rerun the reproducer, check the fingerprints below, rerun the self-test, then finish the gate and hand off to Reviewer.`

Fingerprints for the comment-only check. Build folder without `PLAN.md`,
`results/` and the six affected files, same command as Assessed Inputs:
`3afef6a131525a1c`. Each affected file with lines that start with `//` removed
(`grep -v '^[[:space:]]*//' <file> | shasum -a 256`, first 12 hex digits):
`lib/claude.mjs` `775c9b4095f7`, `lib/docker-env.mjs` `075b51197e27`,
`lib/driver.mjs` `b73c5b2a6f87`, `lib/judge.mjs` `2ee7bd116e9f`,
`lib/standin.mjs` `7b1e4e375f1f`, `test/local-env.mjs` `3fda997296be`. If
these still match, every result above stays valid except the build identity
and the self-test run, which are repeated.
