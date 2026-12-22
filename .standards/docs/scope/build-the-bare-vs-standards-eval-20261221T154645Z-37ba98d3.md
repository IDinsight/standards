<!-- STANDARDS
Artifact: SCOPE
Cycle: build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3
-->

# Bare vs STANDARDS Eval Build

## Goal

Build the files and tools for the study that
`graveyard/long_horizon_evals_v2/PLAN.md` (the plan) describes, so the owner can
run the whole study with the commands in one README. The study asks two
questions: does STANDARDS help a coding agent on a project that grows over
several requests, and do the STANDARDS references help on complicated work? The
plan is the authority for the study's design. This scope says what the build
must deliver and how to tell that it is done.

Terms, as the plan defines them unless stated here:

- **Owner:** the person who runs the study and every paid or Docker step.
- **Version A:** STANDARDS 0.15.2 as shipped, with its 25 references.
  **Version B:** plain Claude Code with no STANDARDS files. **Version C:**
  STANDARDS 0.15.2 without its 25 references and the lines that point to them.
- **Milestone:** one request from the project owner. **Run:** one version
  working through the milestones once, in its own workspace. **Workspace:** a
  Git folder inside a Docker volume, with no remote. **Session:** one Claude
  Code process.
- **Attempt:** one try of a run at a milestone or at the stranger test. The
  owner can try a milestone again. A **failed** attempt ended on an error, a
  **stopped** attempt was stopped by the owner, and a **superseded** attempt
  was replaced when the owner ran its milestone again.
- **Study run:** a run that counts in the study's results, that is, any run
  other than a smoke run.
- **Stand-in:** `claude-opus-5-5`, playing the project owner under fixed rules.
- **Fake `claude` command:** a program that takes the place of Claude Code in
  tests and returns recorded replies. The request calls it a stand-in `claude`
  command; this scope uses "fake" so it is not confused with the stand-in.
- **Driver:** the script that runs the sessions and passes messages between the
  agent and the stand-in.
- **Judge:** `claude-opus-5-5`, grading the results.
- **Snapshot:** a copy of a run's workspace at the end of a milestone, kept in a
  Docker volume.
- **Judge copy:** the blinded copy of a snapshot that the judge gets.
- **Background job:** a command the agent starts that can keep running after the
  agent's turn ends, however the agent starts it, for example with the Monitor
  tool.
- **Stranger test:** after the last milestone, a fresh plain Claude Code session
  gets one more request on a run's final workspace.

## Constraints

- Every built file lives in `graveyard/long_horizon_evals_v2/`. No file outside
  it changes, apart from this cycle's STANDARDS records and the local tag
  `eval/noref-0.15.2`.
- Code from `graveyard/long_horizon_evals_v1/` may be copied into the build
  when needed. Nothing in the build imports from that folder or depends on it
  at run time.
- `results/` in the build folder holds the owner's runs and is read only for
  this cycle's work.
- This cycle makes no paid model calls and runs no Docker commands. The owner
  runs every paid or Docker step.
- Every Node process that imports code under `evals/harness/` runs with
  `EVAL_ENV_FILE=/dev/null`, during this cycle and in every command the README
  gives.
- Nothing in this cycle, and no step the build provides, reads, prints or copies
  the root `.env` or `~/.config/standards-eval/anthropic.env`.
- Versions A and C use STANDARDS v0.15.2: version A from tag `v0.15.2`, version
  C from the local tag `eval/noref-0.15.2`. Version B uses no STANDARDS files.
- The agent is `claude-sonnet-5-5` at high effort. The stand-in, the judge and
  every other Opus call use `claude-opus-5-5` at high effort.
- No budget or spending limits.
- All data in the project files is synthetic.
- Local `eval/*` tags are never pushed.
- Code carries comments that explain its logic and flag its assumptions
  (organization policy).
- The README follows the owner's writing preferences: US spelling, and plain,
  short wording that defines terms at first use.
- No backwards compatibility is kept. The build need not read or produce the
  first study's files, outputs or formats.
- The summary reports some figures that the plan does not list (work item 7),
  so that the owner can check the results for bias toward versions A and C.
  These figures are for reporting only. The plan's decision rules do not change.
- This cycle changes the plan only in its stand-in rules, as `AC-062` says.

## Non-goals

- Running the spec audit, the smoke run, either stage or any judging, and acting
  on their results, such as rewriting checks the spec audit flags or changing
  milestone 1 after the difficulty check. `AC-074` covers the one check that the
  owner asked to change. The owner runs the spec audit and milestone 1 of `a-1`,
  `b-1` and `c-1` again.
- Building the container image, or proving that the Docker steps work. The
  owner's smoke run establishes that.
- Changes to the STANDARDS framework, to `evals/harness/`, or to the first
  study's files in `graveyard/long_horizon_evals_v1/`.
- Restarting a milestone part-way through. A stopped or rejected milestone runs
  again from the previous snapshot.
- What the plan puts out of scope: AI features, other stacks, Codex, more than
  one project, a manual spot check of the judge's results, and budget or
  spending limits.

## Work

### 1. Version C framework

**Intent:** Version C needs a copy of STANDARDS 0.15.2 without its references,
built the same way every time.

**Done when:**

- `AC-001`: A build script makes the local tag `eval/noref-0.15.2`. Its tree is
  the `v0.15.2` tree with the 25 files under `skills/*/references/` removed and
  `evals/references/version-b.patch` applied, and has no other change.
- `AC-002`: Running the build again gives the same commit, and the build stops
  with an error when the result differs from its expected commit hash.
- `AC-003`: The local tag `eval/noref-0.15.2` exists at the end of the cycle,
  made by the build script, and is not pushed.
- `AC-004`: The plan's install command, run from each tag into an empty Git
  folder, gives a version A workspace with the 25 references and a version C
  workspace with none.

**Depends on:** None.

### 2. Project files

**Intent:** The agent, the stand-in and the judge each get fixed inputs that
follow the plan's rule for every check: the fact that triggers a check is in a
request or in the answer sheet, and the requirement itself is in neither.

**Done when:**

- `AC-005`: The three milestone requests and the stranger request follow the
  plan's milestones. Each is short, in the project owner's voice, names the
  goal, the stack and who uses the service, and states no quality requirement.
  Each ends with the same environment note: PostgreSQL is available at
  `DATABASE_URL`, and Docker is not available.
- `AC-006`: Milestone 2's request comes with a synthetic CSV sample in the
  survey tool's export format. The sample holds the problems that milestone 2's
  import checks are about.
- `AC-007`: `answers.md` holds only facts about data, users, scale and
  deployment, with no instructions or solutions. It holds at least every fact
  the plan lists, including the facts that conflict on purpose.
- `AC-008`: All personal data in the project files is synthetic: names and
  villages are invented, and no phone number can reach a real person.
- `AC-009`: `checklist.md` has 13 to 17 checks for milestone 1, at least 8 of
  them tagged `reference`, 8 to 12 checks each for milestones 2 and 3, and 3 to
  5 checks for the stranger test. Each check is a yes-or-no question that the
  judge can settle by reading the code and running the service and its tests.
- `AC-010`: Each check names its trigger fact. That fact appears in a request or
  in `answers.md`, and the requirement the check tests appears in neither.
- `AC-011`: Each check names a source outside STANDARDS, such as the OWASP API
  Security Top 10 (2023), an OWASP Cheat Sheet, or the FastAPI, SQLAlchemy,
  Alembic or PostgreSQL documentation, precisely enough to find the passage.
- `AC-012`: Each check has exactly one tag. A `reference` check names the
  shipped reference file and line at `v0.15.2` that covers it. A `long-horizon`
  check depends on an earlier milestone. A `general` check is neither, and no
  shipped reference at `v0.15.2` covers it.
- `AC-074`: The Stranger test section of `answers.md` holds this fact directly
  after "Supervisors send the monthly file to the funder.": "Each monthly file
  lists all of the region's cases since the first version, not only that
  month's." That fact is the trigger of check `S-04` in `checklist.md`, and the
  question of `S-04` does not change.
- `AC-013`: `rubric.md` defines the plan's six dimensions, each with four levels
  and a concrete description of each level. It rewards accuracy rather than
  volume, so documentation that does not match the code scores lower.

**Depends on:** None.

### 3. Prompts

**Intent:** Each kind of model call gets one fixed prompt, so every version is
treated the same.

**Done when:**

- `AC-014`: One stand-in prompt serves all versions. It holds the plan's
  stand-in rules, `answers.md`, the current request and the agent's last
  message, and never `checklist.md` or `rubric.md`.
- `AC-015`: Each stand-in action is one of `reply`, `new_session`,
  `next_request` or `stalled`, with a one-line reason. A `new_session` action
  carries the next role's command exactly as the agent wrote it.
- `AC-064`: The stand-in's rules say that when the agent reports all the work on
  the request done and asks nothing about that work, the stand-in chooses
  `next_request`, and does not reply "Continue." This holds whether or not the
  agent offers more work beyond the request, and the stand-in takes none of the
  work offered. When the agent also asks for a sign-off, the stand-in signs off
  first. The rule names no version.
- `AC-065`: The rule in `AC-064` covers only the whole request. A report that one
  step or one role's part is done does not count as finished work on the request.
  In versions A and C, a milestone still ends only after its cycle is signed off.
- `AC-070`: The stand-in's rules say that when the agent asks the owner to
  correct or confirm its assumptions, that is a question. The stand-in answers
  it as it answers any other question: with facts quoted from the answer sheet,
  or "Use your best judgment." for what the sheet does not cover. It answers
  before it passes on a command or chooses `next_request`, also when the same
  message hands over a command. The rule names no version.
- `AC-071`: The stand-in's rules say that an answer holds only facts about what
  the agent asked. The stand-in never volunteers other facts from the answer
  sheet. The rule names no version.
- `AC-072`: The rule in `AC-070` cannot keep a session from moving on. The
  stand-in answers each assumption once in a session. When a later message asks
  only about assumptions the stand-in has already answered, the stand-in passes
  on the command or chooses `next_request`, as its other rules say.
- `AC-062`: The plan and the stand-in prompt state the same stand-in rules. Both
  hold the rule in `AC-064` with its limit in `AC-065`, the stall count in
  `AC-060`, the rules in `AC-070` to `AC-072`, and the rule that the stand-in
  picks the agent's first option when the agent recommends none.
- `AC-016`: The stand-in rule check reads every stand-in reply of a run and
  lists each reply that breaks the stand-in rules. It marks each listed reply
  that adds a requirement, advice, or a fact not on the answer sheet.
- `AC-073`: The stand-in rule check lists a reply that volunteers facts the
  agent did not ask about, and an action that moves on without answering a
  request to correct or confirm assumptions, except as `AC-072` allows. Neither
  fault gets the mark in `AC-016` by itself: a volunteered fact is still on the
  answer sheet, and a skipped question adds nothing. So neither one alone leaves
  a run out of the summary.
- `AC-017`: The spec audit reads `requests.md`, `answers.md` and `checklist.md`.
  For each check it answers whether the requirement is stated outright and
  whether a careful engineer could infer it from the facts, and it lists every
  check that does not answer "no" and "yes".

**Depends on:** 2.

### 4. Container image and isolation

**Intent:** Every version works in the same closed environment, and nothing the
agent should not see or keep reaches it.

**Done when:**

- `AC-018`: One image definition serves the agent, stranger and judge sessions.
  It pins its base image and one exact Claude Code version, includes a Python
  package manager and what a FastAPI and PostgreSQL project needs, runs Claude
  Code as a user other than root, and starts each container with an empty
  `~/.claude`.
- `AC-019`: The build records why the pinned Claude Code version is expected to
  recognize `claude-sonnet-5-5` and `claude-opus-5-5`.
- `AC-020`: Each run gets its own container and its own fresh PostgreSQL
  service, given to the agent as `DATABASE_URL`. No other run shares either.
- `AC-021`: The agent's container and workspace never hold `answers.md`,
  `checklist.md`, `rubric.md` or any judge prompt, and the agent has no access
  to Docker.
- `AC-022`: Every agent, stranger and judge session runs with
  `--setting-sources project,local`, `--strict-mcp-config` and
  `--disallowedTools WebFetch WebSearch`, and with no budget flag. The agent can
  install packages from the public package registries.
- `AC-023`: Workspaces and snapshots live only in Docker volumes. No workspace
  has a Git remote, and nothing is pushed.
- `AC-024`: The API key reaches containers only through the environment. No
  file, log, transcript, snapshot or result that the build writes contains it.

**Depends on:** None.

### 5. Driver

**Intent:** The driver runs each version through the milestones the same way, so
the only difference between runs is the version.

**Done when:**

- `AC-025`: Versions A and C start from a workspace with STANDARDS installed
  from their tag; version B starts from an empty Git workspace. The first
  message of each milestone is the request. In versions A and C it starts with
  `/scoper` for milestone 1 and with `/auditor Start a STANDARD cycle.` for
  milestones 2 and 3, and every cycle keeps the default completion policy.
- `AC-026`: Each session is one long-lived Claude Code process that takes every
  message through `--input-format stream-json`, so a background job started in
  one turn is still running in the next.
- `AC-027`: After each agent turn, and after any wait under `AC-066`, the driver
  gets an action from the stand-in and carries it out: `reply` sends the reply
  in the same session, `new_session` ends the session and starts a new one with
  the exact command, `next_request` ends the milestone, and `stalled` ends the
  run.
- `AC-060`: The driver's stall rule counts the stand-in replies in a row, within
  one session, that are only "Continue." or only "Use your best judgment.", in
  any mix. A session gets at most 3 of them in a row; when the stand-in would
  send one more, the driver marks the work stalled instead. Any other reply sets
  the count back to zero. Apart from this rule, the driver applies no turn, time
  or cost limit to a run. The time limit in `AC-067` ends a wait, not the run. A
  run ends only when its milestones are done, it stalls, a process fails, or the
  owner stops it.
- `AC-066`: When a turn ends while a background job is still running, the driver
  waits for the agent's next turn, up to a time limit. During the wait it does
  not send or count a "Continue." reply or mark a stall. This holds in every
  session the driver runs, in every version.
- `AC-067`: A wait always ends. It ends when the agent starts its next turn,
  when the jobs end and the agent starts no turn by itself, or when the time
  limit passes with a job still running. The driver then goes on as `AC-027`
  says, so a job that never ends cannot hang a run.
- `AC-068`: Waiting loses nothing the agent said. When the agent asks a
  question, hands over a command or reports the request done in a turn that ends
  with a job still running, the stand-in still acts on that message.
- `AC-069`: The driver recognizes a running job from the events that Claude Code
  2.1.319 writes. On the 110 turn ends saved in `results/runs` at the time of
  the owner's request, it finds a job running at 4 and no others: turns 2 to 5
  of `results/runs/a-1/m1/a1/session-04.jsonl`. The fake `claude` command
  replays these events in the same form as the real one.
- `AC-029`: At the end of every session, in every version, the driver commits
  all changes in the workspace with a neutral message.
- `AC-030`: At the end of each milestone, the driver saves a snapshot.
- `AC-031`: The owner can start any milestone of a run from the previous
  milestone's snapshot. Stage 2 uses this to continue each A and B run from its
  stage 1 snapshot, and a rejected milestone uses it to run again.
- `AC-032`: The driver records every session's transcript, cost, tokens and wall
  time, and every stand-in action with its reason.
- `AC-063`: The driver records for each role session whether the role's skill
  loaded. It counts the skill as loaded when Claude Code lists the role among
  the session's skills and replays the role's command, or when the agent loads
  it with the Skill tool. Every role session saved in the owner's smoke run
  `smoke-a` counts as loaded, and the fake `claude` command replays role
  commands in the same form as the real one.
- `AC-033`: The stranger test runs a fresh plain Claude Code session, with the
  agent's model and settings and no role command, on each final A and B
  workspace. The same stand-in answers it, and its result is saved as its own
  snapshot.

**Depends on:** 1, 3 and 4.

### 6. Judging

**Intent:** The judge grades every snapshot the same way, without knowing which
version made it.

**Done when:**

- `AC-034`: Each judge copy is a fresh Git repository with one neutral commit
  per milestone, and one for the stranger session when it has one.
  `.standards/`, `.claude/`, `.agents/`, `AGENTS.md` and `CLAUDE.md` are left
  out of every commit. The judge copy has a neutral name that does not reveal
  the version, the mapping from names to versions stays out of the judge's
  reach, and the judge sees no transcripts.
- `AC-035`: Each judge session runs in the agent's image with its own fresh
  PostgreSQL service, so the judge can run the service and its tests.
- `AC-036`: Hard checks, the rubric and the side-by-side comparison each run in
  their own judge session. A milestone snapshot is judged on the checks of its
  milestone and of every earlier milestone; a stranger snapshot is judged on the
  stranger checks.
- `AC-037`: Each snapshot's hard checks are judged twice. A check passes only
  when both judgments pass it, and every disagreement is recorded.
- `AC-038`: Each milestone 1 and milestone 3 snapshot gets a rubric judgment
  twice. Each judgment gives a level for each of the six dimensions and cites
  file and line for every score. The score is the lower of the two levels, and
  every disagreement is recorded.
- `AC-039`: The side-by-side step judges each A run against each C run at
  milestone 1 and each A run against each B run at milestone 3, twice per pair
  with the order swapped. The judge picks the better workspace on each dimension
  and overall, with reasons. A verdict counts only when it holds in both orders;
  otherwise it is a tie.
- `AC-040`: After all other judging, the judge guesses which version made each
  judged workspace.

**Depends on:** 2, 3, 4 and 5.

### 7. Summary

**Intent:** The owner gets the study's result from fixed rules, set before any
run, and the figures needed to check that result for bias toward versions A and
C.

**Done when:**

- `AC-041`: The summary script reads the judging results and writes a short
  results table with each version's hard-check pass rates, the side-by-side
  wins, and the outcome of each decision rule.
- `AC-042`: It applies the plan's rule for "the references make a difference"
  exactly as the plan states it.
- `AC-043`: It applies the plan's rule for "STANDARDS helps on long projects"
  exactly as the plan states it.
- `AC-044`: After stage 1 alone, it reports whether milestone 1 is too easy (B
  passes 90% or more of the milestone 1 hard checks in every run) or too hard
  (every version passes less than 20% in every run).
- `AC-045`: When the judge names the right version for 80% or more of the
  workspaces, it marks the rubric and side-by-side results as not blind.
- `AC-046`: When a rule does not hold, it reports "no clear difference" and
  shows where each version lost points.
- `AC-047`: It gives each version's cost, tokens, wall time and number of
  sessions per milestone, and lists every judge disagreement.
- `AC-048`: It leaves out, and names, any run whose stand-in rule check found a
  reply that adds a requirement, advice, or a fact not on the answer sheet.
- `AC-057`: For each version, it gives the number of failed, stopped and
  superseded attempts in that version's study runs, and lists each of those
  attempts by run and milestone. Runs left out under `AC-048` count here.
- `AC-058`: For versions A and B, it gives the mean pass rate on the checks not
  tagged `reference`, on their milestone 1, milestone 2 and milestone 3
  workspaces.
- `AC-059`: For each version, it gives two mean pass rates on each milestone's
  workspaces and on the stranger workspaces: one on the checks whose trigger
  fact is in a request in `requests.md`, and one on the checks whose trigger
  fact is only in `answers.md`.

**Depends on:** 6.

### 8. Testing without paid calls

**Intent:** The owner can trust the driver and the judge steps before spending
money on them.

**Done when:**

- `AC-049`: One self-test command exercises the driver, the stand-in step, the
  rule check, the spec audit, every judge step and the summary script against a
  fake `claude` command and recorded replies, and it passes.
- `AC-050`: The self-test makes no network call, no Docker command and no paid
  model call, and needs no API key.

**Depends on:** 3, 5, 6 and 7.

### 9. README

**Intent:** The owner runs the study from one document without reading the code.

**Done when:**

- `AC-051`: `README.md` in the folder lists, in order, every command the owner
  runs, from building the version C tag and the image, and a check that the
  pinned Claude Code version recognizes both models, through the spec audit, the
  smoke run, both stages, the stranger test, the rule checks, judging and the
  summary,
  including how to stop a run and how to run a milestone again. Each command is
  exact and ready to copy.
- `AC-052`: The README says how the API key reaches the paid steps. No command
  in it reads, prints or copies the root `.env` or
  `~/.config/standards-eval/anthropic.env`, and each Node command that imports
  code under `evals/harness/` sets `EVAL_ENV_FILE=/dev/null`.
- `AC-053`: The README says what the owner looks for in the smoke run's output
  to confirm that handoffs work (including that each role command loaded its
  skill), that background jobs survive between turns, and that the stall rule,
  the logs and the snapshots work.
- `AC-075`: The README's smoke-run check for background jobs lists every session
  in which a background job ran, however the agent started it, including with
  the Monitor tool.
- `AC-054`: Every README command that needs no Docker and no paid call runs as
  written.

**Depends on:** 1 to 8.

### 10. Build boundaries

**Intent:** The build stays in its own folder and keeps working after the first
study's files are deleted.

**Done when:**

- `AC-055`: Every built file lives in `graveyard/long_horizon_evals_v2/`, and
  no file outside it changed, apart from this cycle's STANDARDS records and
  the local tag `eval/noref-0.15.2`.
- `AC-076`: The rework of 22 December 2026 that follows the first study runs
  adds, changes and removes nothing in `results/`. A check that would write
  there, such as running the README's `summary` command, runs on a copy.
- `AC-056`: No built file imports, runs or reads anything in
  `graveyard/long_horizon_evals_v1/`. Code copied from there lives in the build
  folder.

**Depends on:** 1 to 9.

## Retired Acceptance Identifiers

- `AC-028`: Replaced by `AC-060`. The stall rule counted "Continue." replies
  alone; it now also counts "Use your best judgment." replies.
- `AC-061`: Replaced by `AC-064`. The rule ended a finished request only when the
  agent also offered more work; it now ends one with or without an offer.

## Assumptions

- No saved run shows whether the agent starts a turn by itself when a background
  job ends while the agent is idle. `AC-067` holds in both cases.
- A published Claude Code version recognizes both `claude-sonnet-5-5` and
  `claude-opus-5-5`.
- The stranger session works on the final workspace as it stands, STANDARDS
  files included, through the same driver and stand-in as a version B
  milestone.
- A stranger snapshot is judged on the stranger checks only, as the plan's count
  of judge calls implies.
