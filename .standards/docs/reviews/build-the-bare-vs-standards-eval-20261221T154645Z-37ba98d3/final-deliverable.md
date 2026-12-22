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
  smoke runs (`Owner: DEVELOPING`, `RerunThrough: REVIEWING_FINAL`, `ResumeAt:
  SYNCHRONIZING`). Entered by `FORWARD` from `DOCUMENTING`. No outstanding
  obligations, `BlockedOn: NONE`.
- Current acceptance set: `AC-001` to `AC-027`, `AC-029` to `AC-060` and
  `AC-062` to `AC-065`. Two IDs are retired (28, replaced by `AC-060`, and 61,
  replaced by `AC-064`).
- Records (SHA-256, first 12 hex digits): scope `c8da05dee363`, design
  `4566b0289f4d`, development plan `f3935aa65382` (`COMPLETE`, every step
  `DONE`), verification report `6fad8d60506a` (`COMPLETE`, `FULL`),
  implementation review `7099fb900f77` (`COMPLETE`, no open finding),
  documentation record `0d9bf88d6557` (`COMPLETE`), `.standards/CONTEXT.md`
  `dd2b24bdced2`, study plan `graveyard/long_horizon_evals_v2/PLAN.md`
  `fa42b6fab978`. This report before this pass: `bcf4bc261ad9`.
- Build folder `graveyard/long_horizon_evals_v2/` (Git ignores it). Identity by
  the verification report's command: `78970ea2abf07bcd`, the same at the start
  and the end of this pass. `README.md` `4db54fd05aba`. Both match the
  documentation record. `find ... -newer` the verification report and the
  implementation review lists `README.md` only, so every other build file is the
  content that Tester verified and the implementation review assessed.
- Repository: branch `tz6/evals`, `HEAD` `dcd76852`, clean tracked tree at
  entry. `git diff --name-only 8745aab5 HEAD`: this cycle's records,
  `CONTEXT.md` and `STATE.md` only. Tags: `v0.15.2` -> `392638249c1d`;
  `eval/noref-0.15.2` -> `030c5201a315`.
- The owner's saved smoke runs in `results/`: read only, every file's hash the
  same before and after this pass.
- Read for this pass: the scope; the design changes `25034c92..HEAD`; the
  verification report's acceptance rows, observations and handoff; the
  implementation review; the documentation record; `PLAN.md`; the whole
  `README.md`; `lh2.mjs`, `lib/standin.mjs`, `lib/driver.mjs`, `lib/claude.mjs`,
  `lib/checks.mjs`, `lib/prompts.mjs`, the judge copy part of `lib/judge.mjs`
  and `leftOutReason` in `lib/summary.mjs`; the three stand-in prompts;
  `project/requests.md`, `project/answers.md` and `project/checklist.md`.
- Excluded: the owner-run steps (Docker and paid calls), which the cycle
  forbids. Files that did not change since the last passing review were not
  reassessed line by line. Their evidence is reused (see the note under the
  table).
- Project references loaded: `NONE` (`.standards/project-references/reviewer/`
  does not exist).
- Session: this review runs in a session that holds no authoring history for the
  artifacts under review. The authoring sessions' model identities are not
  known.
- Superseded inputs: the first pass and its re-review of 21 Dec 2026 assessed
  scope `d2ed3b30fb2b`, design `17b211bdd066`, plan `d68ee10d65ca`, verification
  `d74ccc328bcb`, implementation review `550ecc58f04d`, `PLAN.md`
  `508e09778ae2`, and `README.md` `3c0925085076` and then `a846bffe1410`.

## Contract and Evidence Assessment

| Obligation / criterion | Assessed evidence | Current disposition |
| --- | --- | --- |
| AC-001, AC-002, AC-003, AC-004 / D13 | Verification rows; `framework build --check` and `framework build` run here; tags | Supported |
| AC-005, AC-006, AC-007, AC-008, AC-009, AC-011, AC-013 | Verification rows; self-test run here | Supported (only two checklist questions changed) |
| AC-010, AC-012 | M2-01 and M2-02 read against `requests.md`, `answers.md` and the request | Supported. Both ask only about updates by ID, as the owner asked. Neither file says who may update a case. The saved spec audit is the old one (L-02) |
| AC-014, AC-015, AC-016, AC-017 / **Stand-in**, **Stand-in rule check** | Prompts and code read; a filled prompt checked here for the count and for checklist or rubric text; self-test | Supported |
| AC-060 / D18, **Stall count**, **Stall limit** | `addsNothing`, `nextStallCount`, `askStandin`, `runSession`; probe here; the count on the saved runs | Supported |
| AC-062 / D19 | `PLAN.md` list, `standin-rules.md` and the design's rules 4 and 6 compared here | Supported: equal once white space is made equal |
| AC-063 / **Skill-loaded record** | The built rule applied here to the saved `smoke-a` sessions | Supported: 34 of 34 role sessions loaded |
| AC-064, AC-065 / D6, D20 | Rule 6; `next_request` text in `standin.md`; refusal lines probed here | Supported as text and by the sign-off check. Whether the model follows rule 6 needs the owner's run (L-02) |
| AC-018, AC-019, AC-020, AC-021, AC-022, AC-023, AC-024 | Verification rows; README "3. Study image", "The API key" | Supported (unchanged) |
| AC-025, AC-026, AC-027, AC-029, AC-030, AC-031, AC-032, AC-033 / D5 to D9, D15, D17 | `lib/driver.mjs` read in full; verification rows; README Terms, "Stop a run", `--again` text | Supported |
| AC-034, AC-035, AC-036, AC-037, AC-038, AC-039, AC-040 / D10, D11, D17 | Verification rows; `copySources`, `notReady` and `prepareStage` read against the README's stall and `--again` text | Supported (unchanged) |
| AC-041, AC-042, AC-043, AC-044, AC-045, AC-046, AC-047, AC-057, AC-058, AC-059 / **Summary rules**, **Bias-check figures** | Verification rows; `summary` run here on a copy | Supported (unchanged) |
| AC-048 | `leftOutReason` reads only violations with `adds` `true`; README step 9 and "A run whose stand-in added to the answer sheet" | Supported (F-001 stays resolved) |
| AC-049, AC-050 / D14 | Self-test run here without the key: 146 passed | Supported |
| AC-051 / design **README** | Whole README read against `PLAN.md`, the design and the code; the three corrections below | Supported |
| AC-052 | 88 Node command lines, all with `EVAL_ENV_FILE=/dev/null`; the only `.env` mention explains that guard | Supported |
| AC-053 | Smoke-run items 1 to 7 run on the owner's records, apart from `docker volume ls`; the stall reason in item 5 equals `STALL_REASON` | Supported (see L-03) |
| AC-054 | Every no-Docker, unpaid README command run here; the key lines reused from Tester's run | Supported |
| AC-055, AC-056 | Tracked diff; static scan in the self-test | Supported |

The documentation corrections of this rework were checked against the code:

- `.standards/docs/documentation/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md#DOC-004`:
  the Stall term now covers the stranger test. `endedAt` reads milestones only,
  and `copySources` takes a stalled stranger attempt, so "only that test ends,
  and its workspace is still judged" is true.
- `.standards/docs/documentation/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md#DOC-005`:
  `run new smoke-b` refuses the used name, and `smoke-b2` is a valid name.
- `.standards/docs/documentation/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md#DOC-006`:
  only an answer that `rule-check` prints with "adds to the answer sheet" leaves
  a run out, and `prompts/standin-check.md` counts taken extra work that way,
  apart from a push or a pull request.

Evidence reuse: the build files that the rework did not touch have the same
hashes as when they were last verified and reviewed, and none of them reads the
stand-in rules, the stall count or the skill record. So Tester's evidence and
the earlier review conclusions for those rows still apply.

## Checks and Results

All commands ran on 22 Dec 2026 with `ANTHROPIC_API_KEY` unset and
`EVAL_ENV_FILE=/dev/null`. No Docker command and no paid call ran. They are
Reviewer diagnostics, not acceptance evidence.

- `node .standards/bin/check.mjs` at entry: five problems, all in this report,
  which did not yet account for `AC-060` and `AC-062` to `AC-065`.
- `lh2.mjs selftest` from the repository root: "146 passed, 0 failed", exit 0,
  40 s. It left no new `lh2-` folder in the temporary directory. The one there,
  `lh2-results-8UxHgf`, is from before this pass and was left alone.
- README commands run as written with `zsh -c`: `framework build --check` (exit
  0, `030c5201a315`, nothing saved), `framework build` (exit 0, already built),
  `status` (exit 0, the owner's three smoke runs), no command (exit 2 with the
  usage), `run new smoke-b --version B --smoke` (exit 1, "run smoke-b already
  exists"). `run milestone smoke-b2 1`, `run milestone a-2 1 --again`,
  `rule-check a-2`, `models check` and `judge prepare --stage 1` each exit 1
  with the key message, before any Docker step.
- `summary` ran on a scratch copy of the build folder, so that nothing was
  written among the owner's results: exit 0, the three smoke runs left out,
  "not yet judged" for the rest.
- Comparison script: the six rules in `PLAN.md` and `standin-rules.md` are
  equal, the design's rules 4 and 6 are equal to them, and no rule names a
  version.
- The built functions on the saved smoke runs: 12, 11 and 11 role sessions in
  `smoke-a` milestones 1 to 3, all loaded. The longest row of counted replies is
  1, 0 and 0 there, 4 in the stranger test and 1 in `smoke-b`. So the new limit
  would have stopped the loop that the owner reported and nothing else.
- Probe of the built stand-in step: a mixed row of three counted replies is sent
  and the fourth is recorded as `stalled` with the driver's reason. A numbered
  list of only "Use your best judgment." counts once. A reply with a fact sets
  the count to 0. In a version A milestone 2, `next_request` is refused on the
  earlier sign-off and on an unfinished cycle, each with the pointer to rules 1
  to 4, and accepted on a new sign-off.
- README static checks: no broken in-page link, no workflow ID, no British
  spelling from a list of common ones. No old name (`continues` as a
  placeholder, `fourth Continue.`, "Base directory for this skill") is left in
  the build, and no compatibility code was added for one.
- Reused, not rerun: Tester's query that the remote holds no `eval/*` tag (the
  sandbox hides the SSH keys it needs). No code path pushes, and the tag has not
  changed.

Results of the 21 Dec passes on the superseded inputs are replaced by the ones
above.

## Findings

No new material findings in this pass. The one earlier finding stays resolved:
the section it asked for is in `README.md` `4db54fd05aba`, and this rework added
one accurate sentence to it.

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

## Questions, Limitations, and Later Dependencies

- **L-01 — owner-run steps.** No Docker or paid step ran here, by the cycle's
  constraint. The owner's saved smoke runs show the image, both models, the
  handoffs, skill loading and session totals working with the real Claude Code,
  under the earlier stand-in rules. Judging has not run. This does not block
  this gate.
- **L-02 — two results only the owner's paid runs can show.** A new version B
  smoke run shows whether the stand-in follows rule 6. A new spec audit shows
  whether M2-01 and M2-02 pass. `AC-064` and `AC-010` ask for the rule and for
  the content of the checks, and both were checked by reading, so neither blocks
  this gate.
- **L-03 — old skill records.** `smoke-a`'s `sessions.jsonl` was saved before
  the skill check was fixed, so README item 3 still prints `false` for it. The
  design accepts this, and new runs record the right value. The owner reported
  the cause, so the README's "stop" does not mislead here. Not a finding.
- **L-04 — earlier implementation review limits.** L-02 to L-04, L-06 and L-07
  of
  `.standards/docs/reviews/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3/implementation.md`
  still apply, for the reasons given there. None depends on the README.
- Later dependencies: `NONE`.
- Blocking user questions: `NONE`.

## Progress and Conclusion

- 21 Dec 2026, first pass and re-review (superseded inputs): one finding on the
  README, corrected by Documenter and resolved.
- 22 Dec 2026, this pass: the smoke-run rework reconciled across scope, design,
  plan, code, tests and README, and every current AC accounted for. Inputs were
  rechecked just before marking this report `COMPLETE`: unchanged.
- Gate: passes. Every current AC and relevant design criterion has current
  evidence. No open finding, material gap, later dependency, blocking question
  or obligation owned by this review remains.
- Next: this review is the `RerunThrough` boundary of recovery frame 1, so the
  frame closes and the workflow resumes at `SYNCHRONIZING`. Passing this gate
  does not complete the cycle.
- Plain-language summary: the work can move on to the last check before
  sign-off. I found no problems that need fixing. The four fixes from the smoke
  runs are in place, and the plan, the prompts, the code and the README say the
  same thing about them. The build's own tests pass, and the new limit would
  have stopped the loop you saw in the stranger test without touching any other
  smoke run. Two things still need your paid runs: a new version B smoke run, to
  see whether the stand-in ends finished work, and the spec audit for the two
  narrowed checks.
