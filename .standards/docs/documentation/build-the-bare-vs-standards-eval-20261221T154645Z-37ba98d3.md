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
  Stall), "5. Spec audit" and "9. Rule checks". No change needed beyond the
  Handoff term (DOC-002).
- `AC-018`, `AC-019`, `AC-020`, `AC-021`, `AC-022`, `AC-023`, `AC-024`: README
  "3. Study image", "The API key", "Before you start", Terms (Workspace);
  Dockerfile header for `AC-019`. No change needed beyond the Workspace term.
- `AC-025`, `AC-026`, `AC-027`, `AC-028`, `AC-029`, `AC-030`, `AC-031`,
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
  "15. Final summary". No change needed.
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

### Remaining work and limits

- Remaining documentation work: `NONE`.
- Non-blocking limits: the Docker and paid README commands are unverified
  until the owner runs them (implementation review L-01); this cycle forbids
  running them, and the README's smoke-run checks cover them. The self-test
  time is from this machine.
- Later dependencies: final review and synchronization of this deliverable,
  which are the next phases, not prerequisites of this gate.

## Resume and Conclusion

- Selected target (`ACTIVE_CHANGE`) and the full Documenter gate are both
  complete for the current inputs: README `3c0925085076`, build identity
  `6b7f8d4779f4fe31`, and the records and hashes under Assessed Inputs.
- `node .standards/bin/check.mjs` after this record: "STANDARDS check
  passed.", exit 0.
- Blocking question: `NONE`. Verified owned correction outside the normal
  phase: `NONE`.
- Handoff: normal forward to `REVIEWING_FINAL`, Reviewer kind
  `FINAL_DELIVERABLE`, under `FULL_DELIVERABLE`. On resumption, recompute the
  README hash and the build identity; any change after `3c0925085076` and
  `6b7f8d4779f4fe31` reopens this record. Full documentation completion is not
  cycle completion or sign-off.
