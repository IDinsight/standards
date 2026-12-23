<!-- STANDARDS
Artifact: SYNCHRONIZATION
Cycle: build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3
-->

# Synchronization Record

`Cycle`: `build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3` `Status`:
`COMPLETE` `User Style`: `NONE`

## Assessed Inputs

- Workflow context: `STANDARD`, `FULL_DELIVERABLE`, entered by `RESUME` from
  `REVIEWING_FINAL`. Recovery and outstanding obligations are inactive. Baseline
  reconciliation, pending cadence and blockers are `NONE`.
- User style: the owner asked for `tony`, which does not exist for Synchronizer
  (`.standards/user-styles/synchronizer/` is absent), and then chose no style.
- Project references loaded: `NONE` (the folder does not exist).
- Records, 23 Dec 2026 (SHA-256, first 12 hex digits). Each has this cycle's ID
  and the right type and kind, and equals the value that the final review
  assessed:

  | Record | Hash | Status |
  | --- | --- | --- |
  | Scope | `2201dc8044ee` | 74 current conditions, 2 retired |
  | Design | `77d99f936a5c` | covers all 74 |
  | Development plan | `0b4b1066ad52` | `COMPLETE`, all 23 steps `DONE` |
  | Verification report | `67348ff03741` | `COMPLETE`, `FULL` |
  | Implementation review | `456060d5026a` | `COMPLETE`, both findings resolved |
  | Documentation record | `6a15287faed9` | `COMPLETE` |
  | `.standards/CONTEXT.md` | `dd2b24bdced2` | baseline from the start of the cycle |

- Final review: `96c695c27ebf`, `COMPLETE`, its one finding resolved.
- Build folder `graveyard/long_horizon_evals_v2/`, by the verification report's
  command: `e8bffed186700da8`. `README.md` `decda82d3c4e`, `PLAN.md`
  `e6e83cb0d465`. All three equal the final review's values. No build file is
  newer than 22 Dec 14:03, before that review.
- Repository: branch `tz6/evals`, `HEAD` `301c4684`, clean at entry. The range is
  the cycle start `8745aab5` to `HEAD` for tracked files, because Git ignores the
  build folder. It holds only this cycle's records, `CONTEXT.md` and `STATE.md`.
- Tags: `v0.15.2` -> `392638249c1d`, `eval/noref-0.15.2` -> `030c5201a315`.
- Changed since the final review: only `results/`. The owner ran milestone 1 of
  `a-1`, `b-1` and `c-1` again and judged it. The folder went from 83 files
  (`e43a60b22316a08f`) to 157 (`e396812bfc9f0748`). By modification time, 78 of the 83
  are untouched, and the other 5 are the three `run.json` files and the
  `rule-check.json` files of `b-1` and `c-1`, which those commands rewrite. This
  pass only read the folder.

## Completion and Evidence References

Evidence still applies because every file it was taken from is unchanged. The new
results are not part of the build, and the self-test does not read them.

- **Version C build and project files:** `AC-001`, `AC-002`, `AC-003`, `AC-004`,
  `AC-005`, `AC-006`, `AC-007`, `AC-008`, `AC-009`, `AC-010`, `AC-011`, `AC-012`,
  `AC-013`, `AC-074`. Verification report, Acceptance Evidence. `framework build
  --check` run again here gives the expected commit.
- **Prompts and stand-in rules:** `AC-014`, `AC-015`, `AC-016`, `AC-017`,
  `AC-062`, `AC-064`, `AC-065`, `AC-070`, `AC-071`, `AC-072`, `AC-073`.
  Verification report and both reviews. The new runs agree (see below).
- **Image and isolation:** `AC-018`, `AC-019`, `AC-020`, `AC-021`, `AC-022`,
  `AC-023`, `AC-024`. Verification report.
- **Driver:** `AC-025`, `AC-026`, `AC-027`, `AC-029`, `AC-030`, `AC-031`,
  `AC-032`, `AC-033`, `AC-060`, `AC-063`, `AC-066`, `AC-067`, `AC-068`, `AC-069`.
  Verification report, with the reconciliation after the turn-rule correction.
- **Judging:** `AC-034`, `AC-035`, `AC-036`, `AC-037`, `AC-038`, `AC-039`,
  `AC-040`. Verification report and implementation review.
- **Summary:** `AC-041`, `AC-042`, `AC-043`, `AC-044`, `AC-045`, `AC-046`,
  `AC-047`, `AC-048`, `AC-057`, `AC-058`, `AC-059`. Verification report and both
  reviews.
- **Self-test:** `AC-049`, `AC-050`. The final review's run (162 passed) is on
  this exact build, and Node is still the verification report's `v23.10.0`, so it
  was not repeated.
- **README:** `AC-051`, `AC-052`, `AC-053`, `AC-054`, `AC-075`. Documentation
  record (all nine of its discrepancies are resolved) and final review.
- **Boundaries:** `AC-055`, `AC-056`, `AC-076`. Verification report and final
  review. The tracked range was checked again here. `AC-076` limits this cycle's
  work. The owner's own reruns are what the request asks for after it.
- **Technical criteria:** the design's criteria carry the same IDs, and the
  reviews assess them with D1 to D24. No later-role dependency was left open.
- **Final review:** it assessed the build and records as they are now. Its L-01
  says that judging had not run. Judging of milestone 1 has now run, which adds
  evidence and contradicts no conclusion.

### Checks made here

Run on 23 Dec 2026 from the repository root, with `EVAL_ENV_FILE=/dev/null` for
every Node command that runs the build. No Docker command and no paid call.

- `node .standards/bin/check.mjs` at entry: passed.
- All 74 current conditions appear in the design, plan, verification report,
  documentation record and both reviews.
- Raw events of all 85 saved session files, read without the build's code: 157
  turn ends, and a job running at 4, the ones `AC-069` names. None of the 47 new
  turn ends had one.
- New attempts `a-1/m1/a4`, `b-1/m1/a2` and `c-1/m1/a2`: all `done`. All 31 role
  sessions show `skillLoaded` true. In `a-1` and `c-1` the stand-in answered the
  Scoper's assumptions before it passed on the command. No "Continue." was
  sent and nothing stalled. Each milestone ended with `next_request`, after a sign-off in `a-1` and `c-1`.
- Rule checks: they list no answer for `a-1` and `b-1`, and one for `c-1`, an
  assumption answered twice, without the mark that leaves a run out.
- Check results, rubric levels and the pair verdict worked out from the raw
  judgments, without the build's code: equal to `summary.md` (13, 11 and 11 of
  15, no check disagreement, one rubric disagreement, A wins the pair in both
  orders). The attempt counts equal `run.json`.
- No text in the form of an Anthropic key is in `results/`. One session file
  holds the redaction mark, so the redaction worked in a real run.
- The README's job command lists the 2 sessions of `AC-075` and one new one,
  `c-1/m1/a2/session-14.jsonl`. `status` ran as written.

## Discrepancies and Dispositions

`NONE`.

## Limitations and Remaining Work

None of these blocks the conclusion.

- **L-01: traces of STANDARDS inside judge copies.** The judge copies leave out
  every path that `AC-034`, the design and `PLAN.md` name. Project files can
  still show where they came from. The judge's transcripts show `.standards` in
  the lint settings of `a-1`'s `pyproject.toml`, and acceptance labels in Python
  files of `a-1` and `c-1`, tests included. No saved judge answer mentions them.
  The contract is met as written, and its blinding check (`AC-045`), which has
  not run yet, is there to report results that are not blind. The owner's saved
  note of 23 Dec decides to finish this cycle and fix this in a separate one,
  before stage 2 is judged. Until then, read the rubric and
  pair results with that in mind.
- **L-02: the wait for background jobs has not run in a real study run.** No new
  turn ended with a job running. The evidence is the self-test and the real
  Claude Code on a mock API. The README says what to look for.
- **L-03: the saved spec audit is out of date.** It was made at 08:33 on 22 Dec,
  before the `S-04` fact was added at 11:32, so it still lists `S-04`. `AC-010`
  rests on reading. The owner runs the audit again before the stranger test.
- **L-04: one run for each version.** The milestone 1 results are a trial of the
  tools, not a finding.
- **L-05: earlier limits.** Those in both review reports still apply, apart from
  the parts on judging that the new results answer for milestone 1.
- Blocking question: `NONE`. Remaining Synchronizer work: `NONE`.

## Resume and Synchronization Conclusion

The work can go to the owner for sign-off. The records, the build and the
evidence describe the same work, every current condition has current evidence,
and nothing is open. The full Synchronization Gate passed. Recovery is inactive,
so no return is due, and the next state is `AWAITING_USER_SIGNOFF`. This is not
the owner's acceptance.

Before sign-off, or on resumption, compute the build identity, `README.md`,
`PLAN.md` and record hashes again. A change to any of them reopens this record. A
new run in `results/` does not, unless it contradicts a condition above.
