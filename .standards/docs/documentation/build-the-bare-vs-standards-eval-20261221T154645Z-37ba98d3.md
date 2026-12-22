<!-- STANDARDS
Artifact: DOCUMENTATION
Cycle: build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3
-->

# Documentation Record

`Cycle`: `build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3`
`Status`: `COMPLETE` `Collaboration`: `AUTONOMOUS` `Target`:
`ACTIVE_CHANGE` `Target Detail`:
`build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3` `User Style`:
`tony`

## Assessed Inputs and Boundary

- **Current pass (rework after the first study runs, 22 Dec 2026).** A rerun
  under recovery frame 1 (`From: SYNCHRONIZING`, `Owner: SCOPING`,
  `RerunThrough: REVIEWING_FINAL`, `ResumeAt: SYNCHRONIZING`), entered by
  `FORWARD` from `REVIEWING_IMPLEMENTATION`. Documenter does not own the frame.
  No outstanding obligations, `BlockedOn: NONE`. `HEAD` `560cf436`, clean
  tracked tree at entry.
  - Current acceptance set: `AC-001` to `AC-027`, `AC-029` to `AC-060` and
    `AC-062` to `AC-076`. `AC-028` and `AC-061` are retired.
  - Records: scope `2201dc8044ee`, design `77d99f936a5c`, development plan
    `0b4b1066ad52` (`COMPLETE`), verification report `67348ff03741`
    (`COMPLETE`, `FULL`), implementation review `456060d5026a` (`COMPLETE`, no
    open finding, no later dependency), final review `803cf4605499` (made before
    this rework), `.standards/CONTEXT.md` `dd2b24bdced2`, `PLAN.md`
    `e6e83cb0d465`.
  - Entry identities, both as the implementation review assessed them:
    `README.md` `1d7f2015c349`, build `4862edd8be913a40`. After this pass:
    `README.md` `decda82d3c4e`, build `e8bffed186700da8`. `README.md` is the
    only build file this pass changed.
  - `results/`: 83 files, digest `e43a60b22316a08f` before and after (`AC-076`),
    by the command in the verification report.
  - Read for this pass: the scope; the design diff `acb72b6e..HEAD` and its
    **README** contract; the implementation review; DEV-023; the README parts of
    the verification report; all of `README.md`, `lib/standin.mjs` and the three
    stand-in prompts; `PLAN.md` "The Stand-in"; the session loop, wait and
    attempt functions in `lib/driver.mjs`; the comments in `lib/claude.mjs`; the
    two waiting times in `lib/config.mjs`; `attemptActions` and `runRuleCheck` in
    `lib/checks.mjs`; `leftOutReason` and the wall time in `lib/summary.mjs`; the
    commands and usage text in `lh2.mjs`.
  - Styles and project references: unchanged from the first pass (same hashes;
    no project reference folder).
- **Earlier pass (smoke-run rework, 22 Dec 2026).** A rerun under recovery
  frame 1 (`Owner: DEVELOPING`, `RerunThrough: REVIEWING_FINAL`, `ResumeAt:
  SYNCHRONIZING`), entered by `FORWARD` from `REVIEWING_IMPLEMENTATION`.
  Documenter does not own the frame. No outstanding obligations, `BlockedOn:
  NONE`. `HEAD` `5ada51f8`, clean tracked tree at entry.
  - Current acceptance set: `AC-001` to `AC-027`, `AC-029` to `AC-060` and
    `AC-062` to `AC-065`. `AC-028` and `AC-061` are retired.
  - Records: scope `c8da05dee363`, design `4566b0289f4d`, development plan
    `f3935aa65382` (`COMPLETE`), verification report `6fad8d60506a`
    (`COMPLETE`, `FULL`), implementation review `7099fb900f77` (`COMPLETE`, no
    open finding, no later dependency), final review `bcf4bc261ad9` (made
    before this rework), `.standards/CONTEXT.md` `dd2b24bdced2`, `PLAN.md`
    `fa42b6fab978`.
  - Entry identities, both as the implementation review assessed them:
    `README.md` `ee9e83ada212`, build `e76125b3a895968c`. After this pass:
    `README.md` `4db54fd05aba`, build `78970ea2abf07bcd`. `README.md` is the
    only build file this pass changed.
  - Read for this pass: the scope's changed conditions; the design diff
    `25034c92..HEAD`; the implementation review; the start of the verification
    report; all of `README.md`, `lib/standin.mjs`, `prompts/standin.md`,
    `prompts/standin-rules.md` and `prompts/standin-check.md`; `PLAN.md` "The
    Stand-in"; in `lib/driver.mjs`, `createRun`, `endedAt`, `runAttempt`,
    `runSession`, `writeSessionLine` and `statusText`; in `lib/checks.mjs`,
    `describeAction` and `runRuleCheck`; in `lib/judge.mjs`, `copySources` and
    `notReady`; in `lib/summary.mjs`, `leftOutReason`; the `rule-check` output
    in `lh2.mjs`. The owner's saved smoke runs in `results/` were read only.
  - Styles and project references: unchanged from the first pass (same
    hashes; no project reference folder).
- That bullet and the ones below record the earlier passes. Their hashes are
  superseded where the current pass gives a newer one. The build-identity command, the editing
  boundary and the style entries still apply.
- Cycle mode `STANDARD`, completion policy `FULL_DELIVERABLE`. Entered
  `DOCUMENTING` by `RESUME` from `REVIEWING_IMPLEMENTATION` after recovery
  frame 1 closed; recovery inactive, no outstanding obligations. This is the
  first documentation pass of the cycle: no earlier documentation record
  exists.
- Current acceptance set: `AC-001` to `AC-059` (`AC-057` to `AC-059` added in
  the summary rework). No retired IDs.
- Records (SHA-256, first 12 hex digits), all read for this pass:
  - scope `.standards/docs/scope/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md`
    `d2ed3b30fb2b`;
  - design `.standards/docs/specs/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md`
    `17b211bdd066`, mainly **README**, **Command line**, **Run records**,
    **Judge copies**, **Judge sessions**, **Summary rules**, **Bias-check
    figures** and **Self-test**;
  - development plan
    `.standards/docs/development/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md`
    `d68ee10d65ca` (`COMPLETE`; DEV-014 holds the README's first evidence);
  - verification report
    `.standards/docs/verification/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md`
    `d74ccc328bcb` (`COMPLETE`, `FULL`; no later-phase dependency);
  - implementation review
    `.standards/docs/reviews/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3/implementation.md`
    `550ecc58f04d` (`COMPLETE`;
    `.standards/docs/reviews/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3/implementation.md#F-001`
    and
    `.standards/docs/reviews/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3/implementation.md#F-002`
    resolved; later dependencies
    `NONE`; limitations L-01 to L-04 are owner-run steps);
  - `.standards/CONTEXT.md` `dd2b24bdced2`;
  - study plan `graveyard/long_horizon_evals_v2/PLAN.md` `508e09778ae2`.
- Repository: branch `tz6/evals`, `HEAD` `01881c7c`, clean tracked tree before
  this record. Comparison range: cycle start `8745aab5` to `HEAD` for tracked
  files (this cycle's records, `CONTEXT.md` and `STATE.md` only), plus the build
  folder `graveyard/long_horizon_evals_v2/`, which Git ignores (`.gitignore`
  line 24, `graveyard/`). Its identity uses the verification report's command,
  run in that folder:
  `find . -type f ! -path './results/*' ! -name PLAN.md -print0 | sort -z | xargs -0 shasum -a 256 | shasum -a 256`
  (first 16 hex digits). At entry it was `d0bf797633a2bafb`, the value the
  verification report and the implementation review assessed. After this
  pass it is `6b7f8d4779f4fe31`. The only file that changed is `README.md`.
- Deliverable identity: `README.md` `81ada9e4c5d7` at entry (the reviewed
  version), `3c0925085076` after this pass. No other build file changed.
- Recovery pass (21 Dec 2026): reopened by recovery frame 1 from
  `REVIEWING_FINAL` (`FailureType: DOCUMENTATION`, `ResumeAt:
  REVIEWING_FINAL`, `RerunThrough: NONE`) for
  `.standards/docs/reviews/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3/final-deliverable.md#F-001`.
  `HEAD` `93333c52`, clean tracked tree at entry. Every record hash above,
  `PLAN.md` `508e09778ae2`, `README.md` `3c0925085076` and the build
  identity `6b7f8d4779f4fe31` matched at entry, so the first pass's evidence
  still applies to everything this pass did not change. Also read: the final
  review report `e6bd31c473ea`; `PLAN.md` "The Stand-in"; the design risk
  "Failed attempts after a plain rerun"; in `lib/summary.mjs`,
  `leftOutReason`; in `lib/checks.mjs`, `attemptActions` (reply references)
  and `runRuleCheck` (results of replaced attempts are dropped); in
  `lib/driver.mjs`, `planAttempt`, `replaceAttempts`, `endedAt` and `PARTS`;
  in `lh2.mjs`, the `run milestone` and `run stranger` argument parsing.
  After this pass: `README.md` `a846bffe1410`, build identity
  `58d0e5cfafb326d4`. `README.md` is still the only build file newer than
  the implementation review.
- Behavior sources read for this pass: `lh2.mjs` `5fc7eef439ac` (usage text,
  key check, Ctrl-C handling, command output); in `lib/driver.mjs`,
  `statusText`, `snapshotOf`, `PARTS`, the run refusals, `endSession` and
  `writeSessionLine`; in `lib/claude.mjs`, `sessionMetrics` fields; in
  `lib/judge.mjs`, the header comment, `STAGES` and `judgmentFiles`; in
  `lib/summary.mjs`, `leftOutReason`, difficulty and blinding statuses; in
  `lib/docker-env.mjs`, `labels` and judge object names; `lib/config.mjs`
  image constants; `lib/checks.mjs` rule-check reuse; `image/Dockerfile`
  header; `framework/build-noref.mjs` header; `prompts/standin-rules.md`.
- Editing boundary: the build folder `graveyard/long_horizon_evals_v2/` only,
  as the scope requires. Documenter edits are limited to prose in `README.md`
  and to comments. `PLAN.md` is the owner's study plan and the authority for
  the study's design, so it is read and not edited. Project files and prompts
  are study inputs, not documentation, and are not edited.
- Styles: `.claude/skills/documenter/styles/universal.md` `21dce31e9669`; user
  style `.standards/user-styles/documenter/tony.md` `e93537bf4a93`, selected
  in the invocation; `.claude/skills/documenter/references/readme.md`
  `c5d226a7f9a3` read as fallback guidance only (the README keeps its own
  structure). No technology style applies: no Python, TypeScript, HTML or CSS
  documentation was assessed or changed, and the JavaScript comments were
  scanned, not rewritten.
- Project references loaded: `NONE` (`.standards/project-references/documenter/`
  does not exist).

## Documentation Work and Evidence

### Study README (`graveyard/long_horizon_evals_v2/README.md`)

- Audience and purpose: the owner, who runs the study from this one document
  without reading the code. It is the deliverable of work item 9.
- ACs: `AC-051`, `AC-052`, `AC-053`, `AC-054`; design **README**, **API key**
  and **Command line**. The README also is the owner-facing documentation for
  the other work items, as listed under the AC inventory below.
- Assessment: every section read against the code named above. Accurate at
  entry: the commands and their order, the usage line, the key prompt, the
  `status` text (`m1 a1 done`, `snapshots: m1`, `ended: milestone 1
  stalled`), the session and action record fields, the stall reason text,
  the image and PostgreSQL pins, the labels and `lh2j-` judge object names,
  the left-out reasons that name `rule-check <run>`, the summary statuses
  ("not yet judged", "too easy", "too hard", "not blind", "no checks"), and
  the `--again` and current-attempt text after D17. Two discrepancies, both
  Documenter-owned, are recorded as DOC-001 and DOC-002 and are resolved.
- Saved changes (prose only; no fenced command block changed):
  - Terms: added **Milestone**, **Workspace**, **Session**, **Handoff**,
    **final workspace** (under Snapshot), **study run** (under Smoke run) and
    **Checks, rubric and pairs**, which the README used without defining
    (DOC-002). The stand-in now plays "the project owner", as the plan and
    scope say. The Stall entry says the same rule in shorter sentences
    without a semicolon.
  - Self-test: "takes about 30 seconds" became "takes less than a minute"; it
    took 39 s in both runs here.
  - Where the results are: `judging/<step>/<copy>/<k>.json` became
    `<target>`, with a note that a pair's target is two names joined by `-`,
    and a note on `<k>.jsonl` and `<k>.failed.json` (DOC-001).
  - "Run a finished milestone again": split into shorter sentences and an
    ordered list of what to run again. Same meaning as before: replaced
    attempts no longer count for judging or the rule check; finished ones
    become `superseded`; failed and stopped ones keep their status for the
    attempt figures and no longer make `judge prepare` refuse the run.
  - "A stall is a result, not a fault" became a plain statement that a stall
    counts against its version and that `--again` on it replaces that result
    (true per D17: `--again` replaces every attempt of its part).
  - User-style wording fixes, same meaning: semicolons between clauses in
    the smoke run, stage 2, rule check and stop sections replaced by separate
    sentences; "ever" removed from the results-folder note; the colon in
    "the run ends there: the next milestone is refused" replaced by "and";
    one link line wrapped under 80 characters.
- Saved outcome inspected: the edited sections reread in the saved file
  (Terms lines 16-54, the stop and `--again` section, the results layout).
- Recovery pass changes (DOC-003, prose and copy-ready commands only):
  - New section "A run whose stand-in added to the answer sheet", after the
    stop and `--again` section. It states the plan's rule, explains the
    reason text and the reply references (`<part>/a<attempt>/<line>` in
    `actions.jsonl`), and gives the remedy: `--again` on the earliest part
    in the reason (`run milestone` for `m1` to `m3`, `run stranger` for
    `s`), then what `--again` replaced, as "Run a finished milestone again"
    lists, skipping what the study has not run yet. It gives the commands
    for the first-summary case (rule check, the four stage 1 judging steps
    and `summary`) and says to repeat if the new attempt is left out for the
    same reason.
  - "10. First summary", **Left-out runs**: one sentence and a link to the
    new section.
  - "15. Final summary": one paragraph that links to the new section and
    says to run the summary again.
  - Saved outcome inspected: the three places reread in the saved file
    (`a846bffe1410`).

- Smoke-run rework pass changes (prose, and one copy-ready command block):
  - Developer's edits at entry were checked against the code and kept: the
    Stall term, and items 5 (stall rule) and 6 (finished work) under "What to
    look for in the smoke run". The stall reason text matches `STALL_REASON`
    character for character. Items 1 to 4 and 7 are still accurate.
  - Terms, **Stall**: says "attempt" where it said "milestone", and says what a
    stall in the stranger test does (DOC-004).
  - "6. Smoke run": how to repeat a smoke run under a new name, with its two
    commands (DOC-005).
  - "9. Rule checks" and "A run whose stand-in added to the answer sheet": which
    listed answers leave a run out, and that taking offered work counts
    (DOC-006).
  - Items 5 and 6: one line each rewrapped to 80 columns, no wording change.
  - Saved outcome inspected: each changed passage reread in the saved file
    (`4db54fd05aba`).

- Current pass changes (prose, and one copy-ready command block):
  - Developer's edits at entry were checked against the code and kept: the wait
    text and its log line in "6. Smoke run", item 4 (background jobs and the
    `waits` list) and item 7 (assumptions). The log line matches `waitForJobs`
    word for word, and the three ends of a wait match its records.
  - Stage 1 order: the rule checks are now step 8 and judging is step 9. Step 8
    says to read the list before judging, what the `adds to the answer sheet`
    mark means, and that two unmarked faults can still make runs hard to compare.
    Step 12 points back to it (DOC-007).
  - "5. Spec audit" says when a saved audit is out of date. "7. Stage 1" says when
    to run milestone 1 again with `--again`, with the commands for `a-1`, `b-1`
    and `c-1` (DOC-008).
  - "A run whose stand-in added to the answer sheet" also covers a run found by
    the rule check before judging, and says that `judge prepare` is not paid
    (DOC-007).
  - Terms: **Background job** added, **turn** defined under Session, and Stall
    says that a wait does not count. The smoke-run section says how to read
    another attempt. The self-test takes about a minute. "15. Final summary" says
    that wall time includes the waits (DOC-009).
  - Saved outcome inspected: each changed passage reread in the saved file, and
    the whole difference from the entry version read.

### Code comments and the image definition

- Audience: whoever reads or changes the build. Scanned `lh2.mjs`, `lib/`,
  `framework/`, `image/` and `test/` for workflow wording: no acceptance,
  plan, finding, design-decision or record IDs. Role names appear only as
  STANDARDS commands that are part of the study (`/scoper`, `/architect` and
  so on). The `image/Dockerfile` header records the Claude Code pin evidence
  (`AC-019`) and matches the design's version pin evidence.
- Disposition: no change. "Copied from ..." comments in `lib/docker-env.mjs`
  and `framework/build-noref.mjs` stay: design D1 requires copied code to name
  its source in a comment, and the active contract takes precedence over the
  user style's rule against source notes.

### Other surfaces

- `PLAN.md`: no change. It is the owner's study plan and the authority for the
  design; the README points to it for cost estimates and for the difficulty
  rule, and both pointers are correct (PLAN.md "Cost Estimate" and "Stage 1:
  References").
- `lh2.mjs` usage text: behavior, not Documenter-owned. It matches the README's
  command table.
- Repository documentation, docs site and project agent guidance
  (`AGENTS.md`, `CLAUDE.md`): no change. The scope keeps every built file in
  the Git-ignored build folder and forbids changes outside it (`AC-055`), and
  no repository document describes this study.

### AC inventory

- `AC-051`, `AC-052`, `AC-053`, `AC-054`: the README, above, with the checks
  below.
- `AC-001`, `AC-002`, `AC-003`, `AC-004`: README "Before you start" (the
  `v0.15.2` tag) and "2. Version C build"; `framework/build-noref.mjs` header
  comment. No change needed.
- `AC-005`, `AC-006`, `AC-007`, `AC-008`, `AC-009`, `AC-010`, `AC-011`,
  `AC-012`, `AC-013`: the project files are the study's inputs, not
  documentation; the README names `project/checklist.md`, `project/rubric.md`
  and `project/requests.md` in Terms and "5. Spec audit". No other
  documentation needed.
- `AC-014`, `AC-015`, `AC-016`, `AC-017`: README Terms (Stand-in, Handoff,
  Stall), "5. Spec audit" and "9. Rule checks". For `AC-016`, step 9 now says
  which listed answers leave a run out (DOC-006).
- `AC-060`: README Terms (Stall) and smoke-run item 5 (DOC-004).
- `AC-066`, `AC-067`: README Terms (Background job, Stall), the wait text in "6.
  Smoke run" and the three ends of a wait in smoke-run item 4.
- `AC-068`, `AC-069`: no README impact. They are inside the driver and the
  self-test. Item 4 lists the sessions with a job.
- `AC-070`, `AC-071`, `AC-072`: smoke-run item 7. The rules themselves live in
  `PLAN.md` and `prompts/standin-rules.md`, and the README does not repeat them.
- `AC-073`: "8. Rule checks of the stage 1 runs" (DOC-007).
- `AC-074`: a project file, not documentation. "5. Spec audit" says to run the
  audit again after such a change (DOC-008).
- `AC-075`: smoke-run item 4. No change to the command.
- `AC-076`: a limit on this cycle's work, kept by this pass. No documentation
  impact.
- `AC-062`: no README impact. The shared rules live in `PLAN.md` and
  `prompts/standin-rules.md`, and the README does not repeat them.
- `AC-063`: smoke-run item 3 (`skillLoaded`). No change needed.
- `AC-064`, `AC-065`: smoke-run item 6, and the note on offered work in "A run
  whose stand-in added to the answer sheet" (DOC-006). The sign-off limit for
  versions A and C needs no owner step.
- `AC-018`, `AC-019`, `AC-020`, `AC-021`, `AC-022`, `AC-023`, `AC-024`: README
  "3. Study image", "The API key", "Before you start", Terms (Workspace);
  Dockerfile header for `AC-019`. No change needed beyond the Workspace term.
- `AC-025`, `AC-026`, `AC-027`, `AC-029`, `AC-030`, `AC-031`,
  `AC-032`, `AC-033`: README Terms (Session, Handoff, Snapshot, Stall,
  Stranger test), "6. Smoke run", "7. Stage 1", "11. Stage 2", "Stop a run,
  and run a milestone again", "Where the results are". Terms added (DOC-002);
  the `--again` text reworded with the same meaning.
- `AC-034`, `AC-035`, `AC-036`, `AC-037`, `AC-038`, `AC-039`, `AC-040`:
  README Terms (Judge copy; Checks, rubric and pairs), "8. Judge stage 1",
  "13. Judge stage 2", "14. Blinding guesses"; results layout corrected
  (DOC-001).
- `AC-041`, `AC-042`, `AC-043`, `AC-044`, `AC-045`, `AC-046`, `AC-047`,
  `AC-048`, `AC-057`, `AC-058`, `AC-059`: README "10. First summary" and
  "15. Final summary". For `AC-048`, the recovery pass added what to do with
  a run left out because its stand-in added to the answer sheet (DOC-003).
- `AC-049`, `AC-050`: README "1. Self-test". Run time corrected.
- `AC-055`, `AC-056`: no documentation impact. They are build boundaries, which
  the self-test's static scan checks; the README states the
  `EVAL_ENV_FILE=/dev/null` guard.
- Design technical criteria: the **README** contract's list (each command in
  order, stopping and `--again`, the key, the smoke-run checks, removal by
  label, US spelling, plain wording, terms defined at first use) is met. The
  rule checks of the stage 1 runs come before the first summary, as approved
  in DEV-014. No other technical criterion has documentation impact.

## Checks and Applicability

All commands ran on 21 Dec 2026 from the repository root with
`ANTHROPIC_API_KEY` unset. No Docker command and no paid call ran.

- `node .standards/bin/check.mjs` at entry: "STANDARDS check passed.", exit 0.
- Build identity at entry: `d0bf797633a2bafb` (matches the reviewed build).
- Before the edits, run as the README writes them:
  - `selftest`: exit 0, "140 passed, 0 failed", 39 s; every other line starts
    with `ok`; no `lh2-` folder left in `$TMPDIR`.
  - `framework build --check`: exit 0, "Version C builds as
    030c5201a315cbe8ce09235182323b440e3d61bd, the expected commit. Nothing was
    saved."
  - `framework build`: exit 0, "Version C is already built: eval/noref-0.15.2
    points to 030c5201a315cbe8ce09235182323b440e3d61bd."
  - `status`: exit 0, "No runs yet."
  - `summary`: exit 0, four "not yet judged" lines; `summary.md` has the
    bias-check section and "no checks" for the stranger request group.
  - No command: exit 2 with the usage.
  - `models check` and `judge prepare --stage 1` with no key: exit 1, "lh2:
    ANTHROPIC_API_KEY is empty. ..." before any Docker step.
- After the edits, every no-Docker, no-paid command extracted from the saved
  README's `bash` blocks and run as written with `zsh -c`: `framework build`,
  `framework build --check`, `selftest` ("140 passed, 0 failed"), `status`
  and `summary`, all exit 0 with the same output as above; the no-command
  line exits 2. `results/` did not exist before and was removed after each
  run.
- Static checks on the saved README: 79 lines mention `lh2.mjs`, and all 79
  start with `EVAL_ENV_FILE=/dev/null`; the only `.env` mention is the
  explanation of that guard; no line reads `~/.config/standards-eval/anthropic.env`;
  no acceptance, plan, finding or decision ID and no workflow role name; no
  British spellings from a list of common ones.
- Markdown: the repository has `.markdownlint.yaml` (MD013 at 80 columns,
  tables exempt) and no installed markdownlint or Prettier binary, and the
  build folder is outside the repository's lint scope. Checked by hand: prose
  lines outside code blocks are 80 characters or less, except line 109, an
  unbreakable inline command, which MD013's default non-strict mode allows.
  The heading anchor `#remove-the-studys-docker-objects` matches its heading.
- Retained evidence, still applicable because no fenced command changed:
  DEV-014 and the verification report's `AC-052` and `AC-053` runs of the key
  lines (bash and zsh, placeholder value) and of the six smoke-run look-for
  commands on fake records.
- Not run (Docker or paid, forbidden in this cycle): the image build and
  PostgreSQL pull, `models check`, `spec-audit`, `run new`, `run milestone`,
  `run stranger`, `run clean`, `rule-check`, every `judge` step, the
  `docker volume ls` look-for and the cleanup commands. The owner's smoke run
  is their first real check.
- `node .standards/bin/check.mjs` before handoff: recorded under Resume and
  Conclusion.

Recovery pass checks, 21 Dec 2026, with `ANTHROPIC_API_KEY` unset. No Docker
command and no paid call ran.

- `node .standards/bin/check.mjs` at entry: "STANDARDS check passed.", exit 0.
- Every `lh2.mjs` line of the new section's `bash` blocks, extracted from the
  saved README and run as written with `zsh -c`:
  - `run milestone a-2 1 --again`, `rule-check a-2`, `judge prepare --stage
    1` and `judge checks|rubric|pairs --stage 1 --jobs 3`: each exit 1, "lh2:
    ANTHROPIC_API_KEY is empty. ..." before any Docker step. For `run
    milestone` the arguments are parsed before the key check (`lh2.mjs`
    `runMilestoneCommand`), so this also shows that the line is valid usage.
    The other lines repeat the syntax of steps 8 and 9.
  - `run stranger a-2 --again` (the inline form): exit 1, the same key
    message, after its argument check.
  - `summary`: exit 0. `results/` did not exist before and was removed after.
- Code reading for the remedy: `leftOutReason` names `<part>/a<n>/<line>`
  references. `--again` replaces every current attempt of its part and of
  each later part (`replaceAttempts`, `PARTS` order `m1`, `m2`, `m3`, `s`),
  and `planAttempt` allows it on a stalled milestone and on a part whose
  latest attempt failed. `runRuleCheck` drops the results of replaced
  attempts. So `--again` on the earliest part, then the rule check, removes
  every flagged reply from the run's rule check.
- Static checks on the saved README: 86 lines mention `lh2.mjs`. 85 start
  with `EVAL_ENV_FILE=/dev/null`, and line 109 holds it inside backticks. No
  semicolon in the new section. No acceptance, plan, finding or decision ID,
  no workflow role name and no British spelling from the earlier list.
  Prose lines over 80 characters outside code blocks and tables: 109, 360
  and 465, each with no space past column 80 (unbreakable command or link),
  which MD013's non-strict mode allows. Every in-page link
  (`#a-run-whose-stand-in-added-to-the-answer-sheet`,
  `#stop-a-run-and-run-a-milestone-again`,
  `#remove-the-studys-docker-objects`) matches a heading's slug.
- Not rerun: the self-test. It does not read the README, and no other build
  file changed (identity check above), so its 140-pass result from the first
  pass and the final review still applies.

Smoke-run rework pass checks, 22 Dec 2026, from the repository root with
`ANTHROPIC_API_KEY` unset. No Docker command and no paid call ran.

- `node .standards/bin/check.mjs` at entry: five problems, all in this record
  (it did not yet account for `AC-060` and `AC-062` to `AC-065`).
- Every no-Docker, unpaid `lh2.mjs` line in the saved README's `bash` blocks,
  run as written with `zsh -c`: `selftest` ("146 passed, 0 failed"),
  `framework build --check` (builds `030c5201a315`, the expected commit),
  `framework build` (already built), `status` (the owner's three smoke runs)
  and `summary` (leaves the three smoke runs out). All exit 0. `summary` wrote
  `summary.md` and `summary.json`, which did not exist before. Only those two
  files were removed, and the owner's results are otherwise untouched.
- The self-test ran before the last rewrap of README lines. No test reads the
  study README (searched `lib/`, `test/` and `lh2.mjs`), so its result applies.
- Smoke-run item commands on the owner's saved records: items 3 to 7 all run.
  Item 3 shows `"skillLoaded":false` for all 12 `smoke-a` milestone 1 sessions,
  because that `sessions.jsonl` was saved before the skill check was fixed. The
  design accepts this, and a new run records the right value. Items 4 and 5
  print nothing (no background job, no milestone 1 stall). Item 6 lists the
  `smoke-b` actions. Item 7 shows `costNeverFalls` true, with `output` equal to
  `turnOutput` on every line.
- `run new smoke-b --version B --smoke`: exit 1, "lh2: run smoke-b already
  exists", before any Docker step. This is the behavior DOC-005 describes.
- `run milestone smoke-b2 1` with no key: exit 1 with the key message, after
  its arguments parsed. The `run new smoke-b2` line was not run, because it
  needs Docker; its name is valid under `RUN_NAME`.
- Static checks on the saved README: 88 Node command lines, all with
  `EVAL_ENV_FILE=/dev/null`; no acceptance, plan or finding ID; no British
  spelling from the pattern list; every in-page link matches a heading. Four
  prose lines are over 80 characters (112, 258, 390 and 495), each an
  unbreakable command, quoted reason or link.
- Comments in the build files that the rework changed: scanned, no workflow ID
  or record reference. Role names appear only as STANDARDS commands or cited
  file paths. No change.
- A temporary folder, `lh2-results-8UxHgf`, was already in the temporary
  directory from 09:56, before this pass. It is not from this pass and was left.

Current pass checks, 22 Dec 2026, from the repository root with
`ANTHROPIC_API_KEY` unset. No Docker command and no paid call ran.

- `node .standards/bin/check.mjs` at entry: 11 problems, all in this record (it
  did not yet account for `AC-066` to `AC-076`).
- Run as the README writes them: `selftest` ("162 passed, 0 failed", exit 0,
  53 s), `framework build --check` (builds `030c5201a315`, the expected commit,
  exit 0), `status` (exit 0) and no command (the usage). `selftest` ran before one
  last wording change in the README, which no test reads.
- `summary`, which writes to `results/`, ran in a scratch clone with a copy of the
  build folder: exit 0. It leaves out `a-1` (no rule check) and the smoke runs. The
  copies were removed.
- Smoke-run commands on the saved runs, read only: item 4's first command lists
  `a-1/m1/a1/session-04.jsonl` and `smoke-a/m2/a1/session-04.jsonl`. Its second
  prints nothing, because no saved run holds a wait. Item 7's filter finds
  messages in `smoke-a`, `a-1` and `c-1`, so the path change that the section
  describes works.
- The three new `run milestone ... --again` lines were not run. The client blocked
  a batch that held them, because they remove the owner's snapshots when a key is
  set, and nothing in that batch ran. By reading: `runMilestoneCommand` accepts a
  run name, a milestone and `--again`, `planAttempt` allows `--again` on a `done`
  or `stalled` milestone and refuses it without the flag, and `replaceAttempts`
  removes the snapshot. `status` shows `a-1` stalled and `b-1` and `c-1` done at
  milestone 1, so these are the lines that the owner needs.
- `framework build` was not run again. Its command and code did not change, so its
  earlier result still applies.
- Static checks on the saved README: 91 `lh2.mjs` lines, all with
  `EVAL_ENV_FILE=/dev/null`; every in-page link matches a heading; no acceptance,
  plan or finding ID; no British spelling. Five prose lines are over 80 characters
  (116, 296, 424, 467 and 575), each an unbreakable command, quoted reason or
  link.
- Comments in the build files that the rework changed: `lib/claude.mjs`,
  `lib/driver.mjs`, `lib/standin.mjs`, `lib/checks.mjs` and the two waiting times
  in `lib/config.mjs` describe the current behavior. No change.

## Discrepancies, Dependencies, and Remaining Work

### DOC-001 — the results layout named a judge copy where a pair has two

`Status`: `RESOLVED` `Owner`: `Documenter`

- Path: `graveyard/long_horizon_evals_v2/README.md` `81ada9e4c5d7`, "Where the
  results are". Affects `AC-051` and design **Run records**.
- Evidence: the README showed `judging/<step>/<copy>/<k>.json`.
  `lib/judge.mjs` (header comment and `stageJudgments`) names the folder
  after a target: one judge copy's name, or two names joined by `-` for a
  pair. Invalid answers go to `<k>.failed.json`, which the README did not
  mention.
- Correction: the layout now shows `<target>` and explains it, the transcript
  and `<k>.failed.json`. Verified in the saved file (`3c0925085076`).

### DOC-002 — the README used terms it did not define

`Status`: `RESOLVED` `Owner`: `Documenter`

- Path: `README.md` `81ada9e4c5d7`, Terms. Affects the scope's README
  constraint ("defines terms at first use") under `AC-051` and the design's
  **README** contract.
- Evidence: milestone, workspace, session, handoff, final workspace, study
  run, checks, rubric and pairs were used in Terms and later steps with no
  definition.
- Correction: short Terms entries for each, checked against the scope's terms,
  `PLAN.md` and the code (D5 sessions, D9 final workspace, the judging
  stages). Verified in the saved file.

### DOC-003 — the README did not say to run again a run whose stand-in added to the answer sheet

`Status`: `RESOLVED` `Owner`: `Documenter`

- Source: final review
  `.standards/docs/reviews/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3/final-deliverable.md#F-001`,
  routed by recovery frame 1 (`FailureType: DOCUMENTATION`, `ResumeAt:
  REVIEWING_FINAL`).
- Path: `README.md` `3c0925085076`, "10. First summary" (the **Left-out runs**
  bullet) and "15. Final summary". Affects `AC-051`, `AC-048` and the
  design's **README** contract.
- Evidence: `PLAN.md` "The Stand-in" says a run with a reply that adds a
  requirement, advice or a fact not on the answer sheet is run again. The
  design risk "Failed attempts after a plain rerun" names `--again` on that
  milestone as the remedy. The README gave the fixing command for the other
  two left-out reasons only.
- Correction: the README section "A run whose stand-in added to the answer
  sheet", with links from "10. First summary" and "15. Final summary" (see
  Recovery pass changes). Verified in the saved file (`a846bffe1410`)
  against `PLAN.md`, the design risk and the code under Recovery pass checks.
  The finding itself stays open for final review to reassess.

### DOC-004 — the Stall term did not cover the stranger test

`Status`: `RESOLVED` `Owner`: `Documenter`

- Path: `README.md` `ee9e83ada212`, Terms. Affects `AC-060` and `AC-051`.
- Evidence: the term said that the study marks "the milestone" stalled and that
  the run ends there. The stall limit also applies in the stranger test
  (`runSession`), which is where the owner saw the loop. `endedAt` reads
  milestones only, so a stranger stall does not end the run, and `copySources`
  accepts a stalled stranger attempt, so its workspace is judged.
- Correction: the term says "attempt" and gives both cases. Verified in the
  saved file.

### DOC-005 — the README did not say how to repeat a smoke run

`Status`: `RESOLVED` `Owner`: `Documenter`

- Path: `README.md` `ee9e83ada212`, "6. Smoke run". Affects `AC-051`.
- Evidence: the request and the design's Build Plan step 15 have the owner run a
  new version B smoke run. The README's commands use `smoke-b`, which exists,
  so `run new` refuses them.
- Correction: a short paragraph and the two commands for a new name,
  `smoke-b2`. Verified in the saved file and by the checks above.

### DOC-006 — the README did not say which rule breaks leave a run out

`Status`: `RESOLVED` `Owner`: `Documenter`

- Path: `README.md` `ee9e83ada212`, "9. Rule checks of the stage 1 runs" and "A
  run whose stand-in added to the answer sheet". Affects `AC-016`, `AC-048`,
  `AC-051` and `AC-064`.
- Evidence: the rule check now also lists breaks of the finished-work rule that
  add nothing (`adds` `false`), and it counts taking offered work as adding a
  requirement, apart from a push or a pull request
  (`prompts/standin-check.md`). `leftOutReason` leaves a run out for `adds`
  `true` only, and `rule-check` prints `adds to the answer sheet` for those.
  The README said neither, so the owner could run a sound run again.
- Correction: two sentences in step 9 and one in the later section. Verified in
  the saved file.

### DOC-007 — the README judged stage 1 before its rule checks

`Status`: `RESOLVED` `Owner`: `Documenter`

- Path: `README.md` `1d7f2015c349`, steps 8, 9 and 12, and "A run whose stand-in
  added to the answer sheet". Affects `AC-051` and `AC-073`.
- Evidence: the design risk "Rule 7 depends on the stand-in's reading" has the
  owner read the rule check's list before any judging, because a volunteered fact
  or a skipped question does not leave a run out of the summary. The README put
  the paid judging first and did not mention these two faults. A run marked
  `adds to the answer sheet` would also have been judged and then run again.
- Correction: the two steps changed places, and step 8 says how to read the list.
  The order still fits the design's **README** contract, which does not place the
  stage 1 rule checks, and it is now the same as in steps 12 and 13. Verified in
  the saved file.

### DOC-008 — the README did not say what a change to the rules or answers makes out of date

`Status`: `RESOLVED` `Owner`: `Documenter`

- Path: `README.md` `1d7f2015c349`, "5. Spec audit" and "7. Stage 1". Affects
  `AC-051` and `AC-074`.
- Evidence: the request and the design's Build Plan step 16 have the owner run the
  spec audit again, and milestone 1 of `a-1`, `b-1` and `c-1` again with
  `--again`. The README's stage 1 commands fail for these runs: `run new` refuses
  the name, and `run milestone` refuses a finished milestone without `--again`.
- Correction: one sentence in step 5, and a paragraph with the three commands in
  step 7. Verified in the saved file.

### DOC-009 — small gaps left by the wait for background jobs

`Status`: `RESOLVED` `Owner`: `Documenter`

- Path: `README.md` `1d7f2015c349`. Affects `AC-051` and `AC-053`.
- Evidence: "background job" was used in Terms and step 6 and defined only in
  smoke-run item 4, and "turn" was not defined. The smoke-run commands name
  attempt `a1` only, while the owner's next attempts are `a2`. The self-test was
  said to take less than a minute, and took 57 s for the implementation review and
  53 s here. The summary's wall time includes the waits (`writeSessionLine`, and
  the design risk "A server left running"), which the README did not say.
- Correction: see Current pass changes. Verified in the saved file.

### Remaining work and limits

- Remaining documentation work: `NONE`.
- Non-blocking limits: the Docker and paid README commands are unverified
  until the owner runs them (implementation review L-01); this cycle forbids
  running them, and the README's smoke-run checks cover them. The self-test
  time is from this machine.
- Two results need the owner's paid runs: whether the stand-in follows its rules
  on assumptions, unasked facts and finished work, and whether `S-04` passes the
  spec audit with its new trigger. Both are implementation review L-05, and
  neither is a documentation gap.
- Not documented, by choice: Node's harmless `TimeoutOverflowWarning` in a rare
  case (implementation review L-10). It changes nothing that the owner does.
- Later dependencies: final review of the changed README and this rework, then
  synchronization. These are the preserved route after this gate, not
  prerequisites of it.

## Resume and Conclusion

- Selected target (`ACTIVE_CHANGE`) and the full Documenter gate are both
  complete for the current inputs: README `decda82d3c4e`, build identity
  `e8bffed186700da8`, and the records and hashes under the current pass.
  DOC-001 to DOC-009 are resolved.
- `node .standards/bin/check.mjs` with this record saved and the state still
  `DOCUMENTING`: "STANDARDS check passed.", exit 0. After the handoff, any problem
  it reports is in the final review report, which does not yet account for
  `AC-066` to `AC-076`. Reviewer owns that report and reassesses it next.
- Blocking question: `NONE`. Documenter-owned outstanding obligation: `NONE`.
- Recovery: this is a rerun state of frame 1, which Scoper owns. The frame stays
  on the stack, because its `RerunThrough` is `REVIEWING_FINAL`. Next is a
  `FORWARD` handoff to `REVIEWING_FINAL`, Reviewer kind `FINAL_DELIVERABLE`,
  under `FULL_DELIVERABLE`. After that review passes, the workflow resumes at
  `SYNCHRONIZING`.
- On resumption, recompute the README hash and the build identity. Any change
  after `decda82d3c4e` and `e8bffed186700da8` reopens this record. Full
  documentation completion is not cycle completion or sign-off.
