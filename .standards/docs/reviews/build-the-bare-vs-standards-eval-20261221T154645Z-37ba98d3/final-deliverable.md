<!-- STANDARDS
Artifact: REVIEW
Cycle: build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3
ReviewKind: FINAL_DELIVERABLE
-->

# Review Report

`Cycle`: `build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3`
`ReviewKind`: `FINAL_DELIVERABLE` `Status`: `BLOCKED` `User Style`: `tony`

## Assessed Inputs and Scope

- Cycle mode `STANDARD`, completion policy `FULL_DELIVERABLE`. Entered
  `REVIEWING_FINAL` by a normal `FORWARD` handoff from `DOCUMENTING`. Recovery
  inactive at entry, no outstanding obligations, `BlockedOn: NONE`. Current
  acceptance set `AC-001` to `AC-059`. No retired IDs.
- Records at entry (SHA-256, first 12 hex digits): scope `d2ed3b30fb2b`,
  design `17b211bdd066`, development plan `d68ee10d65ca` (`COMPLETE`, every
  step `DONE`), verification report `d74ccc328bcb` (`COMPLETE`, `FULL`),
  implementation review `550ecc58f04d` (`COMPLETE`), documentation record
  `e30a3817cf9e` (`COMPLETE`), `.standards/CONTEXT.md` `dd2b24bdced2`, study
  plan `graveyard/long_horizon_evals_v2/PLAN.md` `508e09778ae2`.
- Build folder `graveyard/long_horizon_evals_v2/` (Git ignores it). Identity
  by the verification report's command, run in that folder:
  `6b7f8d4779f4fe31`, the same at the start and the end of this pass.
  `README.md` `3c0925085076`. Both match the documentation record's values.
  `find ... -newer` the implementation review report and the verification
  report lists `README.md` only, so every other build file is the content
  that Tester verified and the implementation review assessed.
- Repository: branch `tz6/evals`, `HEAD` `f535f7f6`, clean tracked tree
  before this report. `git diff --name-only 8745aab5 HEAD`: this cycle's
  records, `CONTEXT.md` and `STATE.md` only. Tags: `v0.15.2` ->
  `392638249c1d`; `eval/noref-0.15.2` -> `030c5201a315`.
- Read for this pass: the scope, the design (all of it), the verification
  report, the implementation review, the documentation record, `PLAN.md`, the
  whole `README.md`, `lh2.mjs`, and in `lib/` the parts the README describes:
  `driver.mjs` (current attempts, `planAttempt`, `replaceAttempts`,
  `runAttempt`, `cleanUpFailure`, `endSession`, `writeSessionLine`,
  `cleanRun`, `statusText`), `judge.mjs` (header, `STAGES`, `copySources`,
  `notReady`, `prepareStage`), `summary.mjs` (`leftOutReason`, pair rules,
  statuses), `checks.mjs` (result paths), `docker-env.mjs` (labels, names),
  `config.mjs` (pins), `standin.mjs` (cap reason), `claude.mjs` (session
  totals).
- Excluded: the owner-run steps (Docker and paid calls), which the cycle
  forbids. Code that did not change since the implementation review was not
  reassessed line by line; its evidence is reused (see Checks and Results).
- Project references loaded: `NONE` (`.standards/project-references/reviewer/`
  does not exist).
- Session: this review runs in a fresh session that holds no authoring history
  for the artifacts under review. The authoring sessions' model identities are
  not known.

## Contract and Evidence Assessment

| Obligation / criterion | Assessed evidence | Current disposition |
| --- | --- | --- |
| AC-001 to AC-004 / D13 | Verification rows; `framework build --check` and `framework build` run here; tags | Supported |
| AC-005 to AC-013 | Verification rows on unchanged project files; self-test run here | Supported (files unchanged) |
| AC-014 to AC-017 | Verification rows; implementation review F-001 resolved; self-test | Supported (files unchanged) |
| AC-018 to AC-024 | Verification rows (captured commands, reading); README "3. Study image", "The API key" match `lib/config.mjs` pins and `-e ANTHROPIC_API_KEY` | Supported; image and Docker unbuilt (owner step) |
| AC-025 to AC-033 / D3 to D9, D17 | Verification rows; README Terms, "Stop a run", `--again` text read against `runAttempt`, `replaceAttempts`, `cleanRun`, `statusText` | Supported |
| AC-034 to AC-040 / D10, D11, D17 | Verification rows; README "Where the results are" and judge copy replacement read against `lib/judge.mjs` | Supported |
| AC-041 to AC-047 / **Summary rules** | Verification rows; `summary` run here | Supported |
| AC-048 / **Summary rules**, design risk "Failed attempts after a plain rerun" | `leftOutReason`; README steps 9, 10 and 15 | Code supported. README: see F-001 |
| AC-057 to AC-059 / D15, D16, **Bias-check figures** | Verification rows; `summary.md` bias section written here (counts 0, subset sizes 2/7/13, 3+12, 7+19, 13+22, "no checks") | Supported |
| AC-049, AC-050 / D14 | Self-test run here without the key: 140 passed | Supported |
| AC-051 / design **README** | Whole README read against `PLAN.md`, the design and the code | Finding F-001 |
| AC-052 | 79 `lh2.mjs` lines, all with `EVAL_ENV_FILE=/dev/null`; only `.env` mention is the guard's explanation; no read of either env file | Supported |
| AC-053 | Look-for commands' fields (`firstMessage`, `role`, `skillLoaded`, `turns`, `costNeverFalls`, `tokens`, `turnTokens`, `action`, `text`, `turn`, `reason`) match `writeSessionLine` and the actions record; cap reason `driver: fourth Continue.` matches `lib/standin.mjs`; Tester's runs on fake records reused (no fenced command changed) | Supported |
| AC-054 | Every no-Docker, no-paid README command run as written with `zsh -c` | Supported |
| AC-055, AC-056 | Tracked diff; self-test static scan | Supported |

Evidence reuse: only `README.md` changed after the verification report and the
implementation review, and the scope, design, plan, context, `PLAN.md`, tags
and acceptance set did not change. So Tester's evidence and the implementation
review's conclusions for every row that rests on code still apply. The README
rows were reassessed against the saved README.

## Checks and Results

All commands ran on 21 Dec 2026 from the repository root, with
`ANTHROPIC_API_KEY` unset and `EVAL_ENV_FILE=/dev/null`. No Docker command and
no paid call ran.

- `node .standards/bin/check.mjs` at entry: "STANDARDS check passed.", exit 0.
- Record and build hashes recomputed: all match the values above.
- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`:
  "140 passed, 0 failed", exit 0, 34 s. No `lh2-` folder in `$TMPDIR` before
  or after; no `results/` folder made.
- README commands run as written (`zsh -c`): `framework build --check` (exit
  0, `030c5201a315...`, "Nothing was saved."), `framework build` (exit 0,
  "already built"), `status` (exit 0, "No runs yet."), `summary` (exit 0, four
  "not yet judged" lines; `summary.md` has the bias-check section), no command
  (usage, exit 2), `models check` with no key (exit 1, "ANTHROPIC_API_KEY is
  empty" before any Docker step). `results/` was then removed; build identity
  unchanged.
- Static checks on the README: 79 lines run `lh2.mjs`, none without the
  prefix; the only `.env` mention is line 62, the guard's explanation.
- Code reading against the README: Ctrl-C once marks the attempt `stopped`
  and takes no snapshot; `run clean` marks an unfinished attempt `failed` and
  removes containers, network and work volume; `--again` replaces every
  current attempt of its part and later parts and supersedes only `done` and
  `stalled` ones; `judge prepare` removes and remakes a judge copy whose
  snapshots changed; judge objects are named `lh2j-...` with the `lh2=1`
  label; `judge prepare` needs the key and `run new` does not; result paths
  match "Where the results are". All match.
- Reused, not rerun: `framework build` tag checks against the remote
  (`git ls-remote` needs SSH keys the sandbox hides). No code path pushes,
  and the tag object is unchanged since Tester's check.

## Findings

### F-001 — the README never says to run again a run that the rule check flags

`Severity`: `P2` `Status`: `OPEN` `Owner`: `Documenter` `FailureType`:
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
- **Reassessment:** not yet.

## Questions, Limitations, and Later Dependencies

- **L-01 — owner-run steps unverified.** The image build, the pins, model
  recognition, skill loading over stream-json, session totals and the Docker
  cleanup commands need the owner's Docker and paid runs. The README's smoke
  run checks them. This does not block this gate: the cycle forbids those
  runs.
- **L-02 — earlier implementation review limits.** L-02 to L-04 of
  `.standards/docs/reviews/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3/implementation.md`
  still apply, for the reasons given there. None depends on the README.
- Later dependencies: `NONE`.
- Blocking user questions: `NONE`.

## Progress and Conclusion

- Completed: inputs reconciled, every current AC accounted for, the README
  read in full against `PLAN.md`, the design and the code, the self-test and
  every no-Docker, no-paid README command run.
- Gate: does not pass. F-001 is open.
- Next: route F-001 to Documenter (`DOCUMENTATION`, recovery frame from
  `REVIEWING_FINAL`). After the correction, re-review the changed README
  sections, recompute the README hash and the build identity, and recheck
  that no other build file changed.
- Plain-language summary: the work cannot move on yet. The build and its tests
  are sound, and the README's commands work as written. One thing is missing
  from the README: the study plan says that when the stand-in makes up a fact
  or gives advice, that run must be done again. The README never tells the
  owner to do this, so a run could quietly drop out of the results and make
  the main comparisons harder to win. Documenter adds a short instruction. The
  Docker and paid steps are still untested, as expected for this cycle.
