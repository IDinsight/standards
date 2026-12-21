<!-- STANDARDS
Artifact: VERIFICATION
Cycle: build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3
-->

# Verification Report

`Cycle`: `build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3` `Mode`:
`REVERIFY` `Status`: `COMPLETE` `User Style`: `tony` `Assessment Purpose`:
`FULL` `Assessment Target`: `NONE`

## Assessed Inputs

- Repository `HEAD` `e856de02`, branch `tz6/evals`, clean tracked tree apart
  from this report. The build folder `graveyard/long_horizon_evals_v2/` is
  ignored by Git, so its content identity is computed from the build folder
  with
  `find . -type f ! -path './results/*' ! -name PLAN.md -print0 | sort -z | xargs -0 shasum -a 256 | shasum -a 256`
  (first 16 hex digits): `80c0f8c768158777` after Developer's comment-only
  correction. Superseded values: `4313091c40908571` (after this assessment's
  test additions, `test/cases/loop.mjs` `2ddb415b4972`, which is unchanged)
  and `cad8e9ef04c671c2` (before them).
- Records (SHA-256 prefix): scope `0d1696e1b2e4`, design `47693dbd5d72`,
  development plan `46487d0bf21a` (`COMPLETE`, `AFTER_IMPLEMENTATION`,
  `Current Increment: NONE`; changed from `429e29bc28a2` only in Plan Notes),
  `.standards/CONTEXT.md` `dd2b24bdced2`, study plan `PLAN.md`
  `508e09778ae2`. Current acceptance set `AC-001` to `AC-056`, unchanged.
- Tags: `v0.15.2` -> `392638249c1d…`; `eval/noref-0.15.2` -> `030c5201a315…`.
- Environment: macOS, Node `v23.10.0`, jq, sandboxed shell with filtered
  network. Every Node command ran with `EVAL_ENV_FILE=/dev/null`; the root
  `.env` and `~/.config/standards-eval/anthropic.env` were not read. No Docker
  command and no paid model call ran.
- Reason: initial full verification after Developer's `FORWARD` handoff, then
  (REVERIFY) reconciliation after Developer's `RESUME` from recovery frame 1,
  which reworded workflow IDs out of comments in `lib/claude.mjs`,
  `lib/docker-env.mjs`, `lib/driver.mjs`, `lib/judge.mjs`, `lib/standin.mjs`
  and `test/local-env.mjs`. Those six are the only build files newer than this
  report's first commit `1f2774be`. Session metadata cannot certify
  freshness; this assessment is rebuilt from the persisted records and the
  repository.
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
| AC-010 | self-test "rejects checklist: a trigger quote not in its section / from a later part / from another file"; reading                   | Verified.                                                                                                                                                                                                                                                  |
| AC-011 | Reading each check's source line                                                                                                    | Verified. Each names an OWASP, FastAPI, SQLAlchemy, Alembic, PostgreSQL or GDPR passage precisely.                                                                                                                                                          |
| AC-012 | self-test tag rules; the 17 cited lines printed at `v0.15.2`; `git grep -i` of the references for each general check's topic        | Verified. Every cited line matches its check; no general topic has a covering reference. See the observation on `S-01` below.                                                                                                                              |
| AC-013 | Reading `project/rubric.md`; self-test rubric rules                                                                                 | Verified. Six dimensions, four concrete levels each; documentation that does not match the code scores lower.                                                                                                                                              |
| AC-014 | self-test "prompts: the stand-in rules appear once…", "no stand-in prompt holds text from the checklist or the rubric", "stand-in: the prompt holds…" | Verified.                                                                                                                                                                                                                                                  |
| AC-015 | self-test stand-in schemas; "stand-in: each valid action…", "a new_session command must start with a role and be in the last message" | Verified.                                                                                                                                                                                                                                                  |
| AC-016 | self-test "rule check: …" (3 cases)                                                                                                 | Verified against the fake `claude`.                                                                                                                                                                                                                        |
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
| AC-027 | self-test loop cases for A, B and the version A stranger test                                                                       | Verified.                                                                                                                                                                                                                                                  |
| AC-028 | self-test "stand-in: a fourth Continue…", loop "version B … stalls"; reading the driver                                             | Verified. No turn, time or cost limit; the 60-second grace only bounds a process close after its session ends.                                                                                                                                             |
| AC-029 | self-test loop version A case; "scan and commit: … every change is committed without hooks"                                         | Verified.                                                                                                                                                                                                                                                  |
| AC-030 | self-test loop cases                                                                                                                | Verified.                                                                                                                                                                                                                                                  |
| AC-031 | self-test "loop: a milestone runs from its previous snapshot; --again…"; added stranger `--again` case                              | Verified.                                                                                                                                                                                                                                                  |
| AC-032 | self-test loop version A case; session case                                                                                         | Verified.                                                                                                                                                                                                                                                  |
| AC-033 | self-test loop version B case; added version A stranger case                                                                        | Verified. Request alone, no role command, a handoff refused, no sign-off needed, its own snapshot, on A and B final workspaces.                                                                                                                             |
| AC-034 | self-test "judge copies: …" (2 cases), "judge copy script: …", judge Docker case                                                    | Verified.                                                                                                                                                                                                                                                  |
| AC-035 | self-test "docker: judge copies and judge sessions use random labeled names…"                                                       | Verified by captured commands.                                                                                                                                                                                                                             |
| AC-036 | self-test "judging stage 1: …", "judging stage 2: …"                                                                                | Verified.                                                                                                                                                                                                                                                  |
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
| AC-048 | self-test "summary: leaves out and names smoke runs … runs whose stand-in added to the answers"                                     | Verified.                                                                                                                                                                                                                                                  |
| AC-049 | `lh2.mjs selftest`                                                                                                                  | Verified. 134 passed, 0 failed, rerun at build identity `80c0f8c768158777`.                                                                                                                                                                                |
| AC-050 | `lh2.mjs selftest` with failing, logging stand-ins for `docker`, `claude`, `curl`, `wget`, `nc` and `ssh` first on `PATH`, no key  | Verified. 134 passed; no stand-in was called; no network violation reported by the sandbox. Rerun at build identity `80c0f8c768158777`.                                                                                                                    |
| AC-051 | Reading `README.md`                                                                                                                 | Verified. Every command in order, from the version C build and images through the model check, spec audit, smoke run, both stages, stranger test, rule checks, judging, guesses and summary, with stopping and `--again`.                                  |
| AC-052 | Reading `README.md`; the key prompt and `unset` lines run in bash and zsh with a placeholder value                                  | Verified. The key is typed; no command reads, prints or copies either env file; every Node line starts with `EVAL_ENV_FILE=/dev/null`.                                                                                                                     |
| AC-053 | The six smoke-run look-for commands run as written on fake `smoke-a` and `smoke-b` records                                          | Verified. Each command runs and shows the handoff command, `skillLoaded`, the stall reason and the session totals; the background-job `grep` lists nothing, as the README says it may.                                                                     |
| AC-054 | Every no-Docker, no-paid README command run as written                                                                              | Verified. `selftest`, `framework build --check`, `framework build`, `status`, `summary`, the no-command usage (exit 2), the key lines and the look-for commands; `results/` removed afterwards.                                                           |
| AC-055 | `git status --short`; `git diff --name-only 8745aab5 HEAD`; files newer than the cycle start outside the build folder               | Verified, rechecked at `e856de02`. Only this cycle's records changed; `.idea/workspace.xml` is the IDE's ignored state, not a built file.                                                                                                                  |
| AC-056 | self-test static scan (2 cases); `grep` for `long_horizon_evals_v1`, `evals/`                                                       | Verified. Mentions are source comments and one error message; the version C build reads its own patch copy.                                                                                                                                                |

## Scenario Budget

| Source file                         | Reused coverage                                                     | Active-change allocations                                                                                                                                                   | User additions |
| ----------------------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `lib/driver.mjs`                    | The 12 existing loop cases and the setup and status cases           | 3 of 5: version A stranger test (request alone, handoff refused, no sign-off needed); stranger `--again` replaces only its own snapshot; version C milestone through the loop | NONE           |
| Every other build file              | The other 120 existing self-test cases                              | 0                                                                                                                                                                           | NONE           |

The two stranger scenarios share one test function in `test/cases/loop.mjs`
and count separately. The expected-hash probe, the stand-in `PATH` run, the
README command runs and the planted-defect runs are executions, not added
scenarios. The reconciliation after the comment-only correction added no
scenario; its reproducer, fingerprints and self-test reruns are executions.

## Execution Evidence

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

Full verification is complete. Suspended Assignment 1 below was restored on
Developer's `RESUME` from recovery frame 1 and finished as REVERIFY: the
correction is verified and the full gate passes at `HEAD` `e856de02`, build
identity `80c0f8c768158777`. Every current acceptance condition, `AC-001` to
`AC-056`, has current evidence; none is pending a later role. Hand off to
Reviewer, review kind `IMPLEMENTATION`.

For the review:

- Inputs: the records and hashes in Assessed Inputs, and the build folder
  `graveyard/long_horizon_evals_v2/`, which Git ignores; recompute its identity
  with the command there.
- Tester-owned test change: two scenarios in `test/cases/loop.mjs`, recorded
  in Scenario Budget. Developer's `test/selftest.mjs` and the other cases are
  a scope deliverable that this report reused as coverage.
- Limits: no real Docker command, image build, PostgreSQL service or paid
  model call ran, by the cycle's constraints. Container isolation, the image,
  real Claude Code behavior and the judge's real answers rest on captured
  commands, the fake `claude` and reading; the README's smoke-run checks are
  the owner's first real check of them.
- The two non-blocking observations above need no change.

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
