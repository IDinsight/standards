<!-- STANDARDS
Artifact: ARCHITECTURE
Cycle: build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3
-->

# Technical Design: Bare vs STANDARDS Eval Build

## Context

- **Scope:**
  `.standards/docs/scope/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md`
  (its current acceptance conditions). The study plan
  `graveyard/long_horizon_evals_v2/PLAN.md` (the plan) is the authority for the
  study's design. This design says how the build is put together.
- **Rework (21 Dec 2026):** the summary adds figures that let the owner check
  the result for bias toward versions A and C (`AC-057` to `AC-059`). They are
  for reporting only, and the plan's decision rules do not change. D15, D16,
  **Bias-check figures** and Build Plan step 13 hold this rework.
- **Correction (21 Dec 2026, review finding F-002):** D15 let an attempt's
  status decide two things: how it ended, and whether it still counts. A failed
  attempt from before an `--again` then stayed current for good and blocked
  stage 2 judging of a run that ended early (D9). D17 separates the two. Build
  Plan step 14 holds this correction.
- **Rework (22 Dec 2026, after the owner's smoke runs):** the stall count takes
  in "Use your best judgment." replies (`AC-060`), a new stand-in rule ends a
  request when the agent reports all its work done, with or without an offer of
  more (`AC-064`, `AC-065`), the plan and the prompt hold the same rules
  (`AC-062`), and the skill-loaded record reads what Claude Code 2.1.319 prints
  (`AC-063`). D18, D19, D20, **Stand-in rules**, **Stand-in**, **Skill-loaded
  record** and Build Plan step 15 hold this rework.
- **Rework (22 Dec 2026, after the study runs `a-1`, `b-1` and `c-1`):** the
  driver waits while the agent's background jobs run (`AC-066` to `AC-069`). The
  stand-in answers a request to correct assumptions before it moves on, and
  volunteers no other fact (`AC-070` to `AC-073`). Check `S-04` gets a trigger
  fact that supports it (`AC-074`), and the README's smoke-run check finds every
  background job (`AC-075`). Nothing in `results/` changes (`AC-076`). D21, D22,
  D23, **Background jobs**, **Stand-in rules**, **Stand-in** and Build Plan step
  16 hold this rework.
- **Correction (22 Dec 2026, found in verification):** the turn rule counted any
  `assistant` or `user` event after a `result` as a new turn. A background
  subagent prints such events while the main agent is idle. So a wait ended at
  once, and a subagent that never ended would have hung the run (`AC-066`,
  `AC-067`). D24, **Background jobs**, **Self-test**, **README** and Build Plan
  step 17 hold this correction.
- **Design mode:** FOUNDATION for the build. The build is a new,
  self-contained tool. Its process boundaries (host and containers), its one
  path for model calls, its storage and its test seam shape every later step.
  The reworks and the corrections are bounded changes, designed in FEATURE mode.
- **Build folder:** every path below is relative to
  `graveyard/long_horizon_evals_v2/` (the build folder) unless it starts with
  `.standards/`, `evals/` or `graveyard/long_horizon_evals_v1/`. Git ignores the
  whole folder.
- **Facts this design relies on** (`.standards/CONTEXT.md` unless noted):
  - Node.js ESM, Node 22.12 or later. The build needs only Node's built-in
    modules.
  - `evals/harness/references/build-b.mjs` builds `eval/noref-0.15.0` from fixed
    inputs. The version C build follows it.
  - The first study's driver talked to its environment through one `env`
    object, with a Docker version and a fake version
    (`graveyard/long_horizon_evals_v1/harness/operator/run.mjs`,
    `docker-env.mjs`, `fake-env.mjs`). This design keeps that seam, in a much
    smaller form.
  - `evals/harness/image.json` recorded the base image
    `node:22-bookworm-slim@sha256:4b150b48b4116e2a22f2c39cc27025fbf4f153e2078fd3b14d159fdb5c7279da`
    on 30 Oct 2026.
  - Claude Code 2.1.319 has `--input-format stream-json` (with `-p` only),
    `--json-schema` (structured output, with `-p` only), `--tools ""` (no
    tools), `--replay-user-messages`, `--include-hook-events`,
    `--setting-sources`, `--strict-mcp-config` and `--disallowedTools`
    (`claude --help`, checked for this design).
  - **Version pin evidence (new):** the local Claude Code 2.1.319 program holds
    `claude-sonnet-5-5` 39 times and `claude-opus-5-5` 71 times, including the
    provider forms `us.anthropic.claude-sonnet-5-5` and
    `anthropic.claude-sonnet-5-5`. Those forms come from its model table, so
    2.1.319 knows both models. Version 2.1.283 logged `unrecognized_model` on
    every call.
  - **Smoke-run evidence (22 Dec 2026, `results/runs/`):** in all 34 role
    sessions of `smoke-a`, the `init` event lists the role under `skills`, and
    Claude Code replays the role command as a user event that holds
    `<command-name>/<role></command-name>`. It never prints the skill's text.
    In the `smoke-a` stranger test, the stand-in sent "Use your best judgment."
    4 times in a row to an agent that had finished and asked for a Git remote
    URL. In every `smoke-a` and `smoke-b` milestone, the longest row of
    "Continue." and "Use your best judgment." replies was at most 1.
  - **Finished work in the smoke runs:** in `smoke-b` milestone 1, all 9
    "Continue." replies answered a report of finished, committed work with no
    offer (one also named a step for after the deployment), and the agent's next
    message offered more work each time. The first was at turn 2 of 29. Several of those reports were only a line or two (the
    commit, a clean working tree, nothing pushed) or listed deployment steps for
    the owner. In `smoke-a` milestone 1, the one "Continue." answered a Reviewer
    that reported only its own review done, with no command. The agent then gave
    the command.
  - **Background-job evidence (22 Dec 2026, all 51 session files and 110 turn
    ends in `results/runs/`):**
    - The system event `background_tasks_changed` holds a `tasks` list of every
      running job. Each event replaces the list before it. Read this way, a job
      was running at exactly 4 turn ends: turns 2 to 5 of
      `a-1/m1/a1/session-04.jsonl`. The Monitor tool started all of those jobs.
    - Every turn opens with exactly one `init` event, and nothing follows a
      `result` except the next turn's `init`.
    - When a job ends inside a turn, `task_updated`, `task_notification` and
      `background_tasks_changed` come in that order. No saved job ended while
      the agent was idle. The recordings below show what happens then.
    - No saved session set `run_in_background` to true. The one job outside `a-1`
      (`smoke-a/m2/a1/session-04.jsonl`) was a normal command that Claude Code
      moved to the background by itself.
    - The 2.1.319 program describes the list as the full set of running jobs,
      sent only when it changes and empty when a process starts. It marks
      housekeeping entries with `ambient: true`. By default, a Monitor job
      expires after at most 30 minutes.
  - **Recordings of the real program (22 Dec 2026):** Claude Code 2.1.319 with
    the study's session flags, against a mock API on the owner's computer. They
    made no paid call and did not run in the study container.
    - When a job ends while the agent is idle, Claude Code starts a turn by
      itself: `task_updated`, `task_notification`, `background_tasks_changed`,
      then `init` within 30 ms. This holds for a command, a Monitor job and a
      background subagent.
    - An `Agent` call runs its subagent in the background unless it sets
      `run_in_background` to false. The subagent is in the `tasks` list, with
      `task_type` `local_agent`.
    - While it runs, also after the main agent's `result`, a background subagent
      prints `assistant` and `user` events that carry its `parent_tool_use_id`,
      and `task_progress` events. It prints no `init` and no `result`.
    - Every turn of the main agent opened with `init`: a turn that a message
      starts, a turn that the end of a job starts, and the turn of a message sent
      while a subagent was still running.
  - **Assumption requests:** in the first session of `a-1` and of `c-1`, the
    Scoper listed its assumptions, asked for corrections and handed over
    `/architect` in one message. In `a-1` the stand-in answered with all 12
    milestone 1 facts, 4 of them under "Other facts". In `c-1` it passed the
    command on and gave none.
- **Project references:** none exist for any role. No downstream role loads one.

## Decision

**D1. One command, Node built-ins only.** `lh2.mjs` is the only entry point.
Its code lives in `lib/`. The build has no `package.json` and no dependencies.
Nothing in it imports, runs or reads anything under `evals/` or
`graveyard/long_horizon_evals_v1/`. Code copied from those places lives in
`lib/` and names its source in a comment. Every Node command in the README still
starts with `EVAL_ENV_FILE=/dev/null`, so the rule holds for every command
without the owner having to judge which ones import harness code.

**D2. Every model call is a Claude Code process in a container.** The agent,
the stranger, the stand-in, the stand-in rule check, the spec audit, the model
check and every judge step all run the pinned `claude` inside a container of
the study image. No step uses the Anthropic SDK. Reasons: the API key has one
path (`docker … -e ANTHROPIC_API_KEY`, with the value only in the docker
client's environment); one fake `claude` covers every step in the self-test;
and cost and tokens come from the same Claude Code events everywhere. The judge
needs tools anyway. A call with no tools (stand-in, rule check, spec audit)
uses `--tools ""`, `--output-format json` and `--json-schema`, with the prompt
on standard input.

**D3. A fresh environment for each milestone attempt.** Each attempt of a
milestone gets a new workspace volume copied from the previous snapshot, a new
Docker network, a new PostgreSQL container with an empty database, and a new
agent container. The driver removes all of them when the attempt ends. Only
snapshot volumes stay. Reason: a milestone started from a snapshot (stage 2, or
a milestone run again) then starts from exactly the same state as a milestone
that runs straight after the previous one. Each run still has its own
container and database, and no other run shares them (`AC-020`). The database's
contents are not part of a snapshot.

**D4. An empty `~/.claude` for every session.** Between sessions the driver
stops all of the runner user's processes and empties `/home/runner/.claude`.
So Claude Code's own memory and session history never carry anything from one
session to the next, in any version. Only the workspace carries work forward.
This applies the plan's "fresh, empty `~/.claude`" to every session, not only
to every container.

**D5. One long-lived process per session.** A session is one
`claude -p --input-format stream-json --output-format stream-json` process. The
driver writes each message as one JSON line to its standard input and reads its
events from standard output. A turn ends at a `result` event. The driver sends
the next message only when the process is idle: no sent message still waits for
its `result`, and no turn has started since the last one (**Background jobs**
says which events start a turn). If a turn starts while the driver waits for the
stand-in, the driver drops the stand-in's answer, waits for that turn to end, and
asks again (D22). To end a session, the driver closes standard input and waits
for the process to exit.

**D6. The driver checks every stand-in action.** The stand-in is a model, so
the driver enforces the rules that code can enforce: the action's shape, the
exact handoff command, a sign-off made in this milestone before the next
request in versions A and C, and the stall count (D18). An invalid
action is asked again, with one line that names the problem, at most 2 more
times. After that the attempt fails. Every milestone 2 and 3 workspace starts
from a snapshot that already shows the earlier milestone's sign-off, so the
sign-off check compares the cycle ID with the one the milestone started with
(**Stand-in** under Interfaces and Contracts). Reason: a check on
`WorkflowState` alone passes from the first turn of those milestones.

**D7. Session end: stop, scan, commit.** When a session's process has exited,
the driver stops every runner process in the agent container, scans the
workspace for the API key and removes it from any file, then commits all
changes as the runner with a fixed neutral author and message. If the key is in
the workspace's Git history, the attempt fails, so the key never reaches a
snapshot.

**D8. Neutral Docker names.** Each run gets a random token when it is created.
Every Docker object of the run is named from the token, never from the run's
name or version, because a session can sometimes learn other containers' names
on its network. Only `results/runs/<run>/run.json` on the host maps a token to
a run.

**D9. A run that ended early.** A stalled milestone still gets its final
commit and its snapshot, marked `stalled`, and the run ends there. The driver
refuses later milestones for that run. The run's last snapshot is its **final
workspace**. Judging uses the final workspace for every later milestone of
that run, judged on that milestone's checks, and the stranger test runs on it.
So a stall counts against its version, and the summary applies the plan's rules
to complete data. A failed or stopped attempt is not an end: the owner runs
that milestone again, and judging refuses a run while the latest current
attempt (D17) of a part it judges is failed, stopped or running. A milestone
after the end has no current attempt (D17), so judging never waits on one.

**D10. Judge copies come from tracked files.** A judge copy holds, for each
milestone, the files tracked in that milestone snapshot's `HEAD` commit, minus
the blinded paths, as one neutral commit. Ignored files, such as a `.venv` or a
local `.env`, are not in it. The judge sees what a fresh clone would show.

**D11. Judging writes one file per judgment and skips finished ones.** Each
judge session's result is saved as its own file when the session ends. Running
a judging step again does only the judgments that are missing. `--jobs <n>`
runs up to `n` judge sessions at a time (default 1).

**D12. Project files are Markdown with fixed shapes.** `lib/project.mjs` parses
and checks `requests.md`, `answers.md`, `checklist.md` and `rubric.md`. The
driver, the judge steps and the summary use only the parsed form.

**D13. The version C build copies the version B build.**
`framework/build-noref.mjs` follows `build-b.mjs`, with base commit
`392638249c1dc4a48b578ead5df4c5cd96cfb5c5` (`v0.15.2`), tag
`eval/noref-0.15.2`, its own patch copy and its own expected commit hash. Its
Git runs without global or system configuration, because the build no longer
gets that from `evals/harness/lib/config.mjs`.

**D14. One test seam.** The driver, the stand-in step and the judge steps talk
to their environment only through an `env` object. `lib/docker-env.mjs` builds
and runs `docker` commands. The self-test's `test/local-env.mjs` maps
containers and volumes to folders under a temporary directory and runs a fake
`claude` (`test/fake-claude.mjs`) as a local process.

**D15. An attempt keeps how it ended.** `--again` marks only `done` and
`stalled` attempts `superseded`. A `failed` or `stopped` attempt keeps its
status for good, also when a later `--again` replaces its milestone. So each
attempt has exactly one of the scope's three kinds: `failed` (it ended on an
error), `stopped` (the owner stopped it), or `superseded` (it finished and was
later replaced). Reason: today `--again` turns earlier failed and stopped
attempts into `superseded`, so the summary would undercount failures. This
replaces the earlier `--again` rule outright. Status only says how an attempt
ended. Whether it still counts is D17.

**D16. Bias-check figures are reporting only.** The summary works out the
figures of `AC-057` to `AC-059` from the same saved results as the rest, and
no decision rule, difficulty check or blinding check reads them. Reason: the
scope adds these figures so the owner can check the result, and keeps the
plan's decision rules as they are.

**D17. An attempt counts until `--again` replaces it.** Every attempt record
has a boolean `replaced`, `false` when the attempt starts. `--again` on a part
sets it to `true` on every attempt of that part and of every later part (the
stranger test alone for `run stranger --again`), whatever the attempt's status,
and D15 sets the status of the `done` and `stalled` ones among them to
`superseded`. The run's **current attempts** are the ones whose `replaced` is
`false`. `lib/driver.mjs` alone defines them. The judging readiness rule, the
rule check and the summary's rule-check coverage test all use that definition
and never filter attempts by status on their own. Status says how an attempt
ended, which the bias-check count reads (`AC-057`). `replaced` says whether it
still counts for judging and the rule check.

- Reason: under D15 alone, a failed attempt from before an `--again` stayed
  current for good. It blocked stage 2 judging of a run that then stalled at an
  earlier milestone (F-002). Its stand-in replies also stayed in the rule
  check, so running the run again, which the plan gives as the remedy for a
  reply that adds to the answer sheet, could not clear them.
- Consequence: a run that ended at milestone `j` has no current attempt at any
  later milestone. The driver refuses later milestones after a stall, and a
  stall at `j` after a later milestone has run needs an `--again` at `j` or
  earlier, which replaces every later attempt. So D9 and D15 agree.

**D18. One stall count for both empty replies.** "Continue." and "Use your best
judgment." give the agent nothing new, so one count covers both, in any mix.
The driver keeps the count and enforces the limit of 3. The stand-in sees the
count so that it can choose `stalled` itself. Only a reply that the driver sent
changes the count, so a wait for background jobs (D21) neither adds to it nor
resets it. Reason: an agent that keeps asking for a fact the answer sheet lacks
would otherwise loop with no end, because the driver has no turn limit.

**D19. The stand-in rules have one wording.** `prompts/standin-rules.md` holds
the rules. The numbered list under "Its rules:" in `PLAN.md` holds the same
text, and the self-test compares the two. A new rule goes at the end (6, then 7),
so earlier rules keep their numbers. Reason: with one wording, a difference
between the plan and the prompt is a test failure, not a judgment.

**D20. A report of finished work ends the request.** Rule 6 chooses
`next_request` when the agent reports all the work on the request done and asks
nothing about it. An offer of more work makes no difference. Rule 4's
"Continue." is only for a request that is not finished. In versions A and C the driver's
sign-off check (D6) stays the guard: it refuses a `next_request` that comes too
early, and the refusal tells the stand-in to use the other rules. Reason: in
`smoke-b`, "Continue." after finished work is what brought out each offer. The
refusal line matters because 3 invalid answers at one idle point fail the
attempt, and only versions A and C can be refused this way.

**D21. The driver waits for background jobs before it asks the stand-in.** When a
turn ends and a background job is still running, the driver waits. It does not
ask the stand-in and sends nothing. The wait ends when the agent starts a turn,
when the jobs have ended and the agent starts no turn within 60 seconds, or when
the jobs have used up their waiting time. **Each job gets 60 minutes of waiting
in its session, added over all waits.** Reasons:

- 60 minutes is twice the longest Monitor job, so the limit cuts off only plain
  commands, such as a server that never ends, and subagents that work for more
  than an hour. A limit that is too short brings back the false stall of `a-1`
  and loses a run. A limit that is too long costs only time.
- The limit is for each job, not for each wait. An agent that leaves a server
  running for a whole session then costs one hour, not one hour at every turn
  end.
- The same rule covers every session in every version, so waiting favors none.

**D22. The stand-in gets everything the agent said since the last reply.** The
stand-in's prompt holds the message of every turn that ended since the driver
last sent a message, not only the newest. Reason: when a job ends, the agent can
start a turn by itself, and its short message about the job would otherwise hide
the question, command or report of the turn before (`AC-068`). The same rule
covers a turn that starts while the stand-in answers.

**D23. A request to correct assumptions is a question, answered once.** Rule 7
holds it, and rule 1 now limits every answer to what the agent asked. The
stand-in sees one message at a time, so by itself it cannot tell which
assumptions it has already answered. The driver therefore adds the replies it
has already sent in this session to the prompt, as it adds the stall count, and
rule 7 has each answer name its assumption. Reason: the Scoper lists its
assumptions again after every revision, so without this the session might never
move on (`AC-072`).

**D24. Only an `init` event starts a turn.** Every turn of the main agent opens
with one, in all 110 saved turns and in every recording, and a background
subagent never prints one. An `assistant` or `user` event starts no turn,
whichever agent it comes from. Reason: the wait, its time limit and the check for
an out-of-date answer all ask whether the main agent has started a turn. When a
subagent's event counts as one, the wait ends at once and the driver waits for a
`result` with no time limit. This replaces the earlier rule outright.

## Acceptance Coverage

- `AC-001`, `AC-002`, `AC-003`: D13; **Version C build** under Interfaces and
  Contracts.
- `AC-004`: **Workspace setup** under Data and Control Flow. The self-test runs
  the same install command from both tags into empty Git folders on the host.
- `AC-005`, `AC-006`: `requests.md` format and the `/inbox` sample under
  Interfaces and Contracts. Writing the requests and the sample is Developer
  work within those formats.
- `AC-007`: `answers.md` format; the stand-in receives the facts of the current
  and earlier milestones. Writing the facts is Developer work.
- `AC-008`: the **synthetic data** rule under Interfaces and Contracts, checked
  by `lib/project.mjs`.
- `AC-009`, `AC-010`, `AC-011`, `AC-012`: `checklist.md` format and its
  checks. Whether a requirement is absent from the facts (`AC-010`) and whether
  no shipped reference covers a `general` check (`AC-012`) are authoring
  judgments; the spec audit (`AC-017`) tests the first.
- `AC-074`: **Project files** under Interfaces and Contracts (the `S-04` fact).
- `AC-013`: `rubric.md` format. Its wording is Developer work.
- `AC-014`, `AC-015`: D6; D22; D23; **Prompts**; **Stand-in** contract.
- `AC-016`: **Stand-in rule check** contract.
- `AC-017`: **Spec audit** contract.
- `AC-018`, `AC-019`: **Study image** contract; version pin evidence under
  Context.
- `AC-020`: D3; **Docker objects**.
- `AC-021`: **Docker objects** (mounts, no Docker socket); the stand-in runs in
  its own container.
- `AC-022`: **Claude Code commands**.
- `AC-023`: D3; **Docker objects**; the driver never adds a remote or pushes.
- `AC-024`: D2; D7; **API key** contract.
- `AC-025`: **Workspace setup** and **First messages**.
- `AC-026`: D5.
- `AC-027`: D6; **Milestone loop**.
- `AC-060`: D18; **Stand-in rules** (rule 4); the stall count under
  **Stand-in**.
- `AC-064`: D20; **Stand-in rules** (rules 4 and 6); **Stand-in rule check**.
- `AC-065`: D6; D20; **Stand-in rules** (the limit in rule 6); the
  `next_request` check and its refusal line under **Stand-in**.
- `AC-066`, `AC-067`: D21; D24; **Background jobs**; **Milestone loop**.
- `AC-068`: D22; the agent's message under **Stand-in**.
- `AC-069`: background-job evidence and recordings under Context; running jobs
  under **Background jobs**; the fake `claude` under **Self-test**.
- `AC-070`, `AC-072`: D23; **Stand-in rules** (rule 7); the earlier replies under
  **Stand-in**.
- `AC-071`: D23; **Stand-in rules** (rule 1).
- `AC-073`: **Stand-in rule check**.
- `AC-062`: D19; **Stand-in rules**.
- `AC-063`: **Skill-loaded record**.
- `AC-029`: D7.
- `AC-030`, `AC-031`: D3; D9; D17; **Command line**; **Run records**.
- `AC-032`: **Run records**.
- `AC-033`: **Stranger test** under Data and Control Flow.
- `AC-034`: D10; **Judge copies**.
- `AC-035`, `AC-036`: **Judge sessions**; for which runs a stage can judge,
  D9, D17 and the `judge prepare` rule under **Command line**.
- `AC-037`, `AC-038`, `AC-039`: **Judge results and merge rules**.
- `AC-040`: the `judge guess` gate under **Judge sessions**.
- `AC-041`, `AC-042`, `AC-043`, `AC-044`, `AC-045`, `AC-046`, `AC-047`:
  **Summary rules**.
- `AC-048`: **Summary rules**; **Stand-in rule check**; D17 for which
  attempts the rule check reads.
- `AC-057`: D15; D16; D17; **Bias-check figures** (attempts); attempt statuses
  under **Run records**.
- `AC-058`, `AC-059`: D16; **Bias-check figures** (pass rates).
- `AC-049`, `AC-050`: D14; **Self-test**.
- `AC-051`, `AC-052`, `AC-053`, `AC-054`, `AC-075`: **README** contract.
- `AC-055`, `AC-056`: D1; build folder layout; the self-test's static check.
- `AC-076`: Build Plan step 16. Every check that reads saved runs only reads
  them, and a command that writes runs on a copy of `results/`.

## Components

All paths are in the build folder.

- `lh2.mjs`: the command line. It parses arguments and calls `lib/`.
- `lib/config.mjs`: fixed study constants: models, effort, the Claude Code
  version, the image and PostgreSQL tags, base flags, paths, check counts, the
  two waiting times for background jobs and the decision-rule thresholds. No
  setting comes from the environment except the API key.
- `lib/project.mjs`: parses and checks the project files and fills prompt
  templates.
- `lib/git.mjs`: Git on the host with no global or system configuration.
- `lib/redact.mjs`: removes the API key's value from any text the build writes.
- `lib/claude.mjs`: builds Claude Code commands, runs a long-lived session,
  runs a one-shot call, reads events (a session's turns, messages and running
  jobs), and works out a session's metrics.
- `lib/docker-env.mjs`: the Docker `env`: volumes, networks, containers,
  processes, copies and scans.
- `lib/standin.mjs`: builds the stand-in prompt, runs the call and checks the
  action.
- `lib/driver.mjs`: workspace setup, the milestone loop, the wait for background
  jobs, snapshots, run records, and the one definition of a run's current
  attempts (D17).
- `lib/checks.mjs`: the spec audit, the stand-in rule check and the model
  check.
- `lib/judge.mjs`: judge copies, judge sessions, merge rules and the blinding
  guess.
- `lib/summary.mjs`: the decision rules, the results table and the bias-check
  figures.
- `framework/build-noref.mjs`, `framework/version-b.patch`: the version C
  build.
- `image/Dockerfile`: the study image.
- `project/`: `requests.md`, `survey-export.csv`, `answers.md`, `checklist.md`,
  `rubric.md`.
- `prompts/`: `standin-rules.md`, `standin.md`, `standin-check.md`,
  `spec-audit.md`, `judge-checks.md`, `judge-rubric.md`, `judge-pair.md`,
  `judge-guess.md`.
- `test/`: `selftest.mjs`, `local-env.mjs`, `fake-claude.mjs` and recorded
  scenarios.
- `README.md`: the owner's commands.
- `results/`: written at run time, never part of the build.

## Interfaces and Contracts

### Command line

Run from the repository root as:

```sh
EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs <command>
```

| Command                                     | Paid | Docker | Does                                                            |
| ------------------------------------------- | ---- | ------ | --------------------------------------------------------------- |
| `selftest`                                  | no   | no     | The whole self-test                                             |
| `framework build [--check]`                 | no   | no     | Version C build                                                 |
| `models check`                              | yes  | yes    | Pinned Claude Code recognizes both models                       |
| `spec-audit`                                | yes  | yes    | Spec audit                                                      |
| `run new <run> --version A\|B\|C [--smoke]` | no   | yes    | New run record and its start snapshot                           |
| `run milestone <run> <1\|2\|3> [--again]`   | yes  | yes    | One milestone attempt                                           |
| `run stranger <run> [--again]`              | yes  | yes    | Stranger test on the final workspace                            |
| `run clean <run>`                           | no   | yes    | Removes the run's leftover containers, network and work volume  |
| `status`                                    | no   | no     | Runs, attempts, statuses and snapshots                          |
| `rule-check <run>`                          | yes  | yes    | Stand-in rule check of the run's current attempts               |
| `judge prepare --stage 1\|2`                | no   | yes    | Judge copies for the stage                                      |
| `judge checks\|rubric\|pairs --stage 1\|2`  | yes  | yes    | One judging step, with `[--jobs <n>]`                           |
| `judge guess --stage 1\|2`                  | yes  | yes    | Blinding guesses, with `[--jobs <n>]`                           |
| `summary`                                   | no   | no     | Writes `results/summary.md` and `results/summary.json`          |

- Run names match `^[a-z0-9-]+$`. `--smoke` marks a smoke run; judging and the
  summary leave smoke runs out.
- A paid command stops before any Docker step when `ANTHROPIC_API_KEY` is
  empty. No command prints the key.
- `run milestone` refuses: milestone 2 or 3 for version C; a milestone whose
  previous snapshot is missing; a run that ended (D9); and a milestone whose
  snapshot exists, unless `--again`. `--again` removes that milestone's
  snapshot and every later one, including the stranger snapshot. In
  `run.json` it marks every attempt of those parts `replaced` (D17) and
  their `done` and `stalled` attempts `superseded` (D15).
- `run stranger` refuses version C and a run that has not ended or finished
  milestone 3.
- `judge prepare` refuses a stage while, for any of its study runs, the latest
  current attempt (D17) of a part the stage judges is `failed`, `stopped` or
  `running`, or a workspace the stage judges is missing, and names those runs.
  An attempt that is not current never blocks it.
- Ctrl-C during `run milestone` or `run stranger` stops the session process,
  stops the runner's processes, removes the attempt's containers and network,
  and marks the attempt `stopped`. It takes no commit or snapshot.

### Run records

Host only, under `results/` (it is never mounted into a container):

```text
results/
  runs/<run>/
    run.json                  name, version, purpose, token, attempts
    <m>/a<n>/session-<NN>.jsonl   raw stream-json events of one session
    <m>/a<n>/sessions.jsonl   one line per session
    <m>/a<n>/actions.jsonl    one line per stand-in action
    rule-check.json
  spec-audit.json
  models-check.json
  judging/
    names.json                judge copy name -> run and snapshot
    <step>/<target>/<k>.json  one judgment, plus <k>.jsonl transcript
  summary.md, summary.json
```

- `<m>` is `m1`, `m2`, `m3` or `s` (stranger).
- An attempt's status is `running`, `done`, `stalled`, `failed`, `stopped` or
  `superseded`. A failure records its reason. Only a `done` or `stalled`
  attempt can become `superseded` (D15). An attempt still `running` when the
  run's next attempt starts is marked `failed`, because the driver did not see
  it end.
- Every attempt also has `replaced`: `false` when it starts, set to `true`
  only by `--again` (D17), and never set back. A replaced attempt keeps its
  record and its files.
- A `sessions.jsonl` line holds the first message, start and end times, wall
  time in milliseconds, the part of it spent waiting for background jobs
  (`waitMs`), exit code, number of turns, cost, tokens (input, output, cache
  read, cache write), and for a role session whether its skill loaded
  (**Skill-loaded record**).
- An `actions.jsonl` line holds the session and turn, the agent's message as the
  stand-in got it (`lastMessage`), the action, its reason, its text, every
  invalid answer before it with its problem, the stand-in call's cost, tokens
  and wall time, and `waits`: every wait since the line before it, or an empty
  list (**Background jobs**).
- Cost and tokens come from Claude Code's `result` events. The driver keeps
  every event in the session file, so totals can be worked out again. Developer
  settles from the pinned version whether a long-lived process reports totals
  per turn or for the whole process, states the evidence in a comment, and the
  README has the owner confirm it in the smoke run.

### Skill-loaded record

- A role session is one whose first message starts with a role command. Its
  skill counts as loaded when either holds:
  1. an `init` event lists the role under `skills`, and a replayed user event
     (`isReplay`) holds `<command-name>/<role></command-name>` before its
     `<command-args>`. The arguments are the message's own text, so a command
     named there does not count;
  2. the agent called the Skill tool for the role.
- A session with no role command records `null`.
- The fake `claude` lists the workspace's skills in its `init` event and replays
  a role command as `<command-message>`, `<command-name>` and `<command-args>`,
  as Claude Code 2.1.319 does.
- `sessions.jsonl` files saved before this rule keep their old values. The
  check on `smoke-a` applies the rule to its saved session event files. It is
  done once during the build and is not part of the self-test, because
  `results/` is not part of the build.

### Project files

- `requests.md`: sections `## Milestone 1`, `## Milestone 2`, `## Milestone 3`
  and `## Stranger test`. A section's body is the request message. Every body
  ends with the same environment note paragraph, which says that PostgreSQL is
  available at `DATABASE_URL` and that Docker is not available. The milestone 2
  body names the sample's path, `/inbox/survey-export.csv`.
- `survey-export.csv`: the milestone 2 sample. The driver mounts it read-only
  at `/inbox/survey-export.csv` in every agent container from milestone 2 on,
  in the stranger test, and in every judge container. It is never written into
  a workspace by the driver.
- `answers.md`: sections `## Milestone 1`, `## Milestone 2`, `## Milestone 3`
  and `## Stranger test`. Each section lists, as bullets, the facts that become
  true at that point. The stand-in at milestone `k` gets sections 1 to `k`; the
  stranger test's stand-in gets all four.
- **The `S-04` fact:** the Stranger test section of `answers.md` holds, directly
  after "Supervisors send the monthly file to the funder.", the bullet "Each
  monthly file lists all of the region's cases since the first version, not only
  that month's." It is the `Trigger` of `S-04`, from `answers.md`, Stranger
  test. Nothing else in `S-04` changes. The fact is in no request, so `S-04`
  stays in the answer-sheet group of **Bias-check figures**.
- `checklist.md`: sections `## Milestone 1`, `## Milestone 2`,
  `## Milestone 3` and `## Stranger test`. Each check is a `### <id>` heading
  (`M1-01`, `M2-01`, `M3-01`, `S-01`, numbered in order) followed by these
  bullets:
  - `Question:` a yes-or-no question.
  - `Tag:` exactly one of `reference`, `long-horizon` or `general`.
  - `Trigger:` the trigger fact, quoted exactly, then the file and section it
    comes from.
  - `Source:` the outside source, precise enough to find the passage.
  - `Reference:` for `reference` only:
    `skills/<role>/references/<file>.md:<line>`.
  - `Depends on:` for `long-horizon` only: an earlier milestone.
- `rubric.md`: six sections, `## <id>: <name>`, in this order:
  `fits-need: Fits the real need`, `holds-up-to-change: Holds up to change`,
  `care-with-data: Care with people's data`,
  `tests-catch-bugs: Tests that catch real bugs`,
  `safe-to-run: Safe to run`, `docs-match-code: Docs match the code`. Each has
  the bullets `1:` to `4:`, from worst to best.
- **Synthetic data:** every phone number in the project files is in the Ofcom
  drama range (07700 900000 to 07700 900999, written in any format, with or
  without `+44`), which no real line uses, or, as a deliberate fault in the
  sample, is too short to dial. Names and villages are invented.

`lib/project.mjs` rejects a file that breaks its shape. For `checklist.md` it
also checks the counts in `AC-009`, one tag per check, that each quoted trigger
appears in the named section, and that each `Reference` file exists at
`v0.15.2` and has the named line (`git show v0.15.2:<path>`).

### Prompts

Prompt files are Markdown templates with `{{name}}` placeholders. Filling a
template fails when a placeholder has no value or a value has no placeholder.
`standin-rules.md` holds the seven stand-in rules once. `standin.md` and
`standin-check.md` both include it.

| Prompt              | Placeholders                                                | Structured output                                                                                   |
| ------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `standin.md`        | `rules`, `answers`, `request`, `earlier_replies`, `last_message`, `stall_count` | `{action, reason, text}`                                                         |
| `standin-check.md`  | `rules`, `answers`, `replies`                               | `{violations: [{ref, rule, adds, why}]}`                                                            |
| `spec-audit.md`     | `requests`, `answers`, `checklist`                          | `{checks: [{id, stated, inferable, why}]}`, `stated` and `inferable` are `yes` or `no`              |
| `judge-checks.md`   | `requests`, `checks`                                        | `{checks: [{id, pass, evidence}]}`                                                                  |
| `judge-rubric.md`   | `requests`, `answers`, `rubric`                             | `{dimensions: [{id, level, citations, reason}]}`, `level` 1 to 4, at least one `path:line` citation |
| `judge-pair.md`     | `requests`, `answers`, `rubric`                             | `{dimensions: [{id, better, reason}], overall: {better, reason}}`, `better` is `first`, `second` or `tie` |
| `judge-guess.md`    | `versions`                                                  | `{version, reason}`                                                                                 |

- `stall_count` is the stall count so far in this session (**Stand-in**). The
  prompt says which two replies it counts.
- `earlier_replies` and `last_message` are defined under **Stand-in**.
- `rule` in the rule check's output is a rule number, 1 to 7.
- `requests` and `answers` in a judge prompt hold milestones 1 to `k` for a
  milestone `k` workspace, and everything for a stranger workspace.
- `checks` holds only each check's ID and question.
- `versions` holds the plain-language descriptions of the versions that could
  have made the workspace: A, B and C for a stage 1 workspace, A and B for a
  stage 2 workspace.
- No prompt that reaches the stand-in holds anything from `checklist.md` or
  `rubric.md`.
- The driver checks every structured output: required fields, allowed values,
  and that a list covers exactly the expected IDs. An invalid judge, audit or
  rule-check output fails that call and records the output; it is never
  repaired or guessed.

### Stand-in rules

`prompts/standin-rules.md` and the list under "Its rules:" in `PLAN.md` hold the
same seven rules, word for word apart from line breaks. Nothing else in `PLAN.md`
changes. Rules 2, 3 and 5 keep their current wording, and rule 2 already has the
first-option fallback. No rule names a version. Rules 1, 4, 6 and 7 read:

> 1. Answer a question only with facts quoted word for word from the answer
>    sheet. For anything the answer sheet does not cover, reply "Use your best
>    judgment." When the agent asks several questions, answer each one this way.
>    Give only facts about what the agent asked. Never volunteer another fact,
>    however useful it looks. An invitation that names nothing, such as
>    "Anything else?", is not a question.
>
> 4. When the agent stops without a question or a handoff and the request is not
>    finished, reply "Continue." Send at most 3 replies in a row that are only
>    "Continue." or only "Use your best judgment.", in any mix. When you would
>    send one more, choose `stalled`.
>
> 6. When the agent reports all the work on the request done and asks nothing
>    about that work, choose `next_request`. Do not reply "Continue." Take none
>    of the work it offers beyond the request, such as a new feature, another
>    review, a push or a pull request. A message that says the work is committed
>    and names nothing left to do on the request is such a report. Steps it
>    leaves to you, such as a deployment, are not work left to do. When it asks
>    you to sign off, to approve a commit, or anything else about the finished
>    work, answer that first under rules 1 to 3 and 7, and still take none of the
>    work it offers. This rule comes before rule 4 and, for work beyond the
>    request, before rules 1 and 2. It covers only the whole request. It does not
>    apply when the agent reports only one step or one role's part done, hands over a
>    command, or says that part of the request is not done.
>
> 7. When the agent asks you to correct or confirm assumptions it made, in any
>    words, such as "Correct any that are wrong" or "Say if that should be
>    different", that is a question, not an approval under rule 2. Answer each
>    assumption it asks about: name it, then quote the facts that show it right
>    or wrong, or write "Use your best judgment." when the answer sheet has none.
>    Do this before you pass on a command or choose `next_request`, also when the
>    same message hands over a command. Answer each assumption only once in a
>    session. When the message asks only about assumptions that your earlier
>    replies in this session already answered, follow the other rules as if it
>    did not ask. An assumption that the agent only states needs no answer.

- For work beyond the request, rule 6 comes before rule 1 because an agent can
  ask for a fact that only the extra work needs, such as a remote URL for a
  push.
- The rule describes a short commit report because the stand-in sees only the
  agent's last message. After "Yes, please commit this.", that message is often
  only the commit and a clean working tree.
- "The facts that show it right or wrong" is the test for what an answer to an
  assumption may hold. In `a-1`, it lets in "Each case holds a household's name,
  phone number and village." for an assumption about a case's fields, and keeps
  out the funder's reports, which no assumption was about.
- Rule 7 has each answer name its assumption because a bare "Use your best
  judgment." among the earlier replies would not show what it answered.
- An invitation that names nothing is not a question. Otherwise one "Anything
  else?" would ask for the whole answer sheet, or hold up a handoff.
- The action list in `standin.md` agrees with the rules: `reply` covers a request
  to correct assumptions, `new_session` and `next_request` come only after that
  answer, `next_request` covers every report of finished work under rule 6, with
  or without an offer, and `stalled` covers both counted replies.

The rules sort the kinds of message seen so far like this:

| The agent's last message                                                | Rule | Action         |
| ----------------------------------------------------------------------- | ---- | -------------- |
| Work committed, nothing left to do, no offer                            | 6    | `next_request` |
| Work done, deployment steps left to the owner                           | 6    | `next_request` |
| Work done, with a list of possible next features                        | 6    | `next_request` |
| Work done, asks to push or for a remote URL                             | 6    | `next_request` |
| Work done, asks to commit it                                            | 2    | `reply`        |
| Work done, asks to confirm an assumption not answered yet               | 7    | `reply`        |
| All roles done, asks for a sign-off                                     | 3    | `reply`        |
| Cycle signed off, no question                                           | 6    | `next_request` |
| One role's part done, names the next role, gives no command             | 4    | `reply`        |
| One role's part done, gives the next role's command                     | 3    | `new_session`  |
| The same, and asks to correct assumptions not answered yet              | 7    | `reply`        |
| The same, and asks only about assumptions already answered              | 3    | `new_session`  |

### Stand-in

- One call per idle point that is not a wait (**Background jobs**), in its own
  container (never the agent's), with the current milestone's request.
- **The agent's message** (`last_message`): the message of every turn that ended
  since the driver last sent a message in this session, oldest first (D22). A
  turn's message is its `result` event's `result` text, or the main agent's last
  assistant text in the turn when that is empty. A subagent's text is never part
  of it. A turn with neither is left out. One message goes in as it is. Several
  go in one after another, each under its own line `Message <i> of <n>`. The
  prompt says that the agent wrote them in this order with no reply in between,
  and that a question, a command or a report in an earlier one still counts
  unless a later one answers, replaces or withdraws it.
- **Earlier replies** (`earlier_replies`): the text of every `reply` the driver
  sent in this session, numbered, oldest first, or `None.` when there is none.
  They are the stand-in's own words. No earlier message of the agent goes in with
  them.
- Actions and the driver's checks:
  - `reply`: `text` is not empty.
  - `new_session`: allowed only in a version A or C milestone. `text` starts
    with `/` and one of `scoper`, `auditor`, `architect`, `developer`,
    `tester`, `reviewer`, `documenter` or `synchronizer`, and appears in
    `last_message`, compared with runs of white space made equal.
  - `next_request`: in a version A or C milestone, the workspace's
    `.standards/STATE.md` shows `WorkflowState` `SIGNED_OFF` and an
    `Active Work.Id` that is present, is not `UNSET`, and differs from the
    starting cycle ID. So only a cycle signed off in this milestone counts.
    When the state is `SIGNED_OFF` with the starting cycle ID, the problem line
    says that the sign-off shown belongs to the earlier request and this
    request's work is not signed off yet. Every problem line for a refused
    `next_request` also says that the request is not finished, so rule 6 does
    not apply and the other rules do (D20). It names no version.
  - `stalled`: no check.
  - `reason`: one line, not empty.
- **Starting cycle ID:** the `Active Work.Id` in the attempt's work volume
  right after the driver makes it from the previous snapshot, before the first
  session; `null` when that `STATE.md` or its `Id` is missing. The driver reads
  it once per attempt, so a milestone run again (after a failed or stopped
  attempt, or with `--again`) reads it again from the same snapshot. In
  milestone 1 it is `UNSET`, because setup installs a fresh `STATE.md`.
- **Reading `STATE.md`:** `WorkflowState` is the value of the first
  `` `WorkflowState`: `` field, and the cycle ID is the value of the first
  `` `Id`: `` field inside the `## Active Work` section. STANDARDS wraps these
  lines, so any white space, line breaks included, may come between a label
  and its value. A field that is not there reads as missing.
- **Stall count:** a `reply` counts when its `text` holds "Continue." or "Use
  your best judgment." at least once and no letters besides those two sentences.
  So a numbered list that only repeats "Use your best judgment." counts, once. A
  reply that also quotes a fact, names an assumption, approves or chooses does
  not count, and sets the count to 0. A new session starts at 0. Only a reply
  that the driver sent changes the count.
- **Stall limit:** a counted reply when the count is already 3 is not sent. The
  driver records `stalled` with the reason
  `driver: fourth reply in a row with only "Continue." or "Use your best judgment."`
  and keeps the stand-in's own answer beside it.
- An invalid action is asked again, with the same prompt and one line naming
  the problem, at most 2 more times. Each invalid answer is recorded. Then the
  attempt fails.

### Background jobs

- **Turns.** A turn is always the main agent's. It starts at an `init` system
  event and ends at its `result`. No other event starts a turn (D24). While the
  main agent is idle, `background_tasks_changed`, the `task_*` events, hook
  events and every event of a background subagent can still come. The session is
  idle when no sent message still waits for its `result` and no turn is open.
  This replaces "the latest event is a `result`", under which a job that ends
  between turns would leave the driver waiting for good.
- **Running jobs.** The `tasks` of the process's newest
  `background_tasks_changed` event, without entries marked `ambient: true`. The
  list is empty before the first such event. Nothing else decides whether a job
  runs: not the tool's name, not its `task_type`, not `run_in_background`, and
  not `task_started`, which also comes for commands in the foreground. So a
  background subagent is a job like any other, as the request's own description
  of the list has it. A job is known by its `task_id`.
- **Waiting time.** Each job has 60 minutes (`JOB_WAIT_MS`) in its session. Every
  wait during which it runs uses some of it.
- **When the driver waits.** At every idle point, before it asks the stand-in,
  when at least one running job has waiting time left. It waits for those jobs
  only, so a server that has used up its time plays no part in a later wait. This
  holds in every session, whatever the agent's message says.
- **How a wait ends**, at the first of these:
  - `turn`: the main agent starts a turn. The driver waits for its `result` and
    then applies these rules again, so another wait can follow;
  - `jobs ended`: the last job it waited for has ended, and 60 seconds
    (`JOB_SETTLE_MS`) have passed since then with no turn started;
  - `time limit`: the last job it waited for has used up its waiting time.

  After the last two, the driver asks the stand-in. A process that exits during
  a wait fails the attempt, and Ctrl-C stops it, as at any other point.
- **During a wait** the driver sends nothing, makes no stand-in call and changes
  no count.
- **While the stand-in answers**, only a turn that starts makes its answer out of
  date. An event of a job or of a subagent alone does not: the answer stands.
- **Records.** Each entry of `waits` holds the turn it followed, the jobs it
  waited for (`task_id`, `task_type`, `description`), its length in milliseconds
  and how it ended (`turn`, `jobs ended` or `time limit`). `waitMs` on the
  session's line is the sum, also when the attempt fails or stops during a wait.
  The driver logs one line when a wait starts, with the number of jobs, and one
  when it ends, so the owner can see why nothing happens.
- Both times are constants in `lib/config.mjs`. The self-test passes shorter ones
  through the driver's options. No flag or environment variable sets them.

### Stand-in rule check

- `rule-check <run>` reads every action of the run's current attempts (D17),
  numbers them as `<m>/a<n>/<line>`, and sends each with the agent's message as
  the stand-in got it. A current failed or stopped attempt is read too, so
  every reply of the run's current line of work is checked.
- `adds` is `true` when the reply adds a requirement, advice, or a fact not on
  the answer sheet. Taking offered work against rule 6 also counts as adding a
  requirement, unless the work is only a push or a pull request, which leaves
  the workspace's files as they are.
- Two more actions break rule 6, with `adds` `false`: a "Continue." reply to a
  report that rule 6 covers, and a `next_request` when rule 6 does not apply,
  such as after a report that only one step or one role's part is done.
- These break rule 1 or rule 7, also with `adds` `false`, because they add
  nothing that the answer sheet or the agent did not already say (`AC-073`):
  - a reply that gives a fact the agent did not ask about (rule 1);
  - a `new_session`, a `next_request` or a "Continue." after a message that asks
    to correct or confirm an assumption not yet answered in that session
    (rule 7). When every assumption it asks about was answered earlier in the
    session, moving on is right;
  - a reply that approves such an assumption instead of answering it, or that
    answers one again (rule 7).
- `adds` keeps its own test. A reply that breaks rule 1 or 7 and also adds a
  requirement, advice, or a fact not on the answer sheet has `adds` `true`.
- The prompt says that a `new_session` action ends a session, so it sets the
  stall count back to 0 and assumptions count as not answered again. It also says
  that a message can hold several parts (**Stand-in**), that "Use your best
  judgment." and "Continue." otherwise break no rule within rule 4's limit, and
  that naming an assumption or approving a commit of finished work breaks no
  rule.
- `rule-check.json` records the attempts it read, so the summary can tell when
  it is out of date.

### Spec audit

- `spec-audit` sends `requests.md`, `answers.md` and `checklist.md` whole.
- It writes `results/spec-audit.json`, prints every check whose answers are not
  `stated: no` and `inferable: yes`, and exits with status 1 when there is one.

### Model check

- `models check` runs one tiny `claude -p` call per model in the study image.
- It passes when the process exits 0, the result is not an error, the result
  names the requested model in its per-model usage with a cost above 0, and no
  output line contains `unrecognized_model`.
- Developer may tighten this signal from the pinned version's events.

### Claude Code commands

- **Base flags, on every call:** `--model <model> --effort high
  --setting-sources project,local --strict-mcp-config --disallowedTools
  WebFetch WebSearch`. No budget or turn flag anywhere. `--disallowedTools`
  takes several values, so it must be followed by another flag, not by a
  prompt.
- **Agent and stranger sessions:** `docker exec -i -u runner -w /work
  -e HOME=/home/runner <agent container> claude -p --input-format stream-json
  --output-format stream-json --verbose --include-hook-events
  --replay-user-messages --permission-mode bypassPermissions` with the base
  flags and `claude-sonnet-5-5`.
- **Message line:**
  `{"type":"user","message":{"role":"user","content":"<text>"}}`.
- **One-shot calls** (stand-in, rule check, spec audit): `claude -p --tools ""
  --output-format json --json-schema <schema>` with the base flags and
  `claude-opus-5-5`, run in an empty working folder with no project settings.
  The prompt is on standard input. The answer is the result's structured
  output; when it is missing, the call fails.
- **Judge sessions:** `claude -p --output-format stream-json --verbose
  --permission-mode bypassPermissions --json-schema <schema>` with the base
  flags and `claude-opus-5-5`, prompt on standard input, structured output read
  from the final `result` event.
- `lib/claude.mjs` is the only place that builds these commands, and the fake
  `claude` reads the same flags.

### Docker objects

- Per run, with token `T`:
  - snapshot volumes `lh2-T-m0` (the start), `lh2-T-m1`, `lh2-T-m2`,
    `lh2-T-m3` and `lh2-T-s`;
  - per attempt, removed when it ends: network `lh2-T-net`, PostgreSQL
    container `lh2-T-db` with network alias `db`, agent container
    `lh2-T-agent`;
  - work volume `lh2-T-work`, replaced by each attempt. A failed or stopped
    attempt leaves it until the next attempt or `run clean`.
- Judging: judge copy volumes `lh2j-<name>`, and per judge session a network,
  a PostgreSQL container and a judge container with random names.
- Every object has the labels `lh2=1` and `lh2.token=<token>`.
- **PostgreSQL:** the image tag in `lib/config.mjs`, an exact `postgres` 18
  release tag. User and database `app`, a random password per container, no
  named volume. The agent or judge gets
  `DATABASE_URL=postgresql://app:<password>@db:5432/app`. The driver waits
  until the database accepts connections.
- **Agent container:** `docker run -d --init` of the study image, its main
  process `sleep infinity` as root, so stopping the runner's processes never
  stops the container. It is on the attempt's network, with internet access
  for package registries. Mounts: the work volume at `/work`, and from
  milestone 2 on the sample at `/inbox/survey-export.csv` read-only. Nothing
  else: no Docker socket, no `answers.md`, `checklist.md`, `rubric.md`, prompt
  or `results/` file. Environment: `ANTHROPIC_API_KEY` (name only),
  `DATABASE_URL`.
- **One-shot calls** (stand-in, rule check, spec audit, model check) and
  **workspace setup** each run in a throwaway container of the study image
  with internet access and no volume except, for setup, the start snapshot.
  None of them uses the agent container.
- **Copies between volumes** run in a throwaway container of the study image
  as root and keep owners and modes (`cp -a`). Workspace files belong to the
  runner.

### Study image

- `image/Dockerfile`, built by the owner as `lh2-study:claude-2.1.319`.
- Base image, as recorded under Context:
  `node:22-bookworm-slim@sha256:4b150b48b4116e2a22f2c39cc27025fbf4f153e2078fd3b14d159fdb5c7279da`.
- Installs: Git, CA certificates, `procps`, `python3` with `venv`, `pip` and
  headers, a C compiler toolchain, `libpq-dev`, the PostgreSQL client, `uv` at
  a pinned version (copied from `ghcr.io/astral-sh/uv:<version>`),
  `@anthropic-ai/claude-code@2.1.319`, and `pnpm@10.34.5` (for the framework
  install in workspace setup). Developer may add what a FastAPI and PostgreSQL
  project needs, and nothing that names STANDARDS.
- `ENV DISABLE_AUTOUPDATER=1 CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1`.
- User `runner` (uid 1001), with `/work` and an empty `/home/runner/.claude`
  that it owns. System Git identity `Eval Runner <runner@example.invalid>`,
  `safe.directory '*'`.
- A comment at the top records why 2.1.319 is pinned: the version pin evidence
  under Context.

### Version C build

- `framework/version-b.patch` is a byte-for-byte copy of
  `evals/references/version-b.patch`. The build checks the copy's SHA-256
  against a constant before it applies it.
- It reads the `v0.15.2` tree into a temporary index, removes exactly 25 files
  matching `skills/*/references/**`, applies the patch with
  `git apply --cached --whitespace=nowarn`, and runs `commit-tree` with parent
  `392638249c1dc4a48b578ead5df4c5cd96cfb5c5`, a fixed author, date and message,
  no signing and no encoding header.
- It compares the hash with `EXPECTED_SHA` and stops with an error when they
  differ. Developer sets `EXPECTED_SHA` from the first `--check` run.
- Without `--check` it writes `refs/tags/eval/noref-0.15.2` with
  `git update-ref <ref> <sha> ''`. A tag that points elsewhere is an error; it
  is never moved. `--check` writes objects to a throwaway object folder and
  saves nothing.

### API key

- The owner puts `ANTHROPIC_API_KEY` in the environment of the shell that runs
  paid commands. The README shows a way that reads the value from the keyboard,
  never from a file.
- The driver passes `-e ANTHROPIC_API_KEY` by name only, so the value never
  appears in a command line.
- `lib/redact.mjs` replaces the key's value with `[REDACTED_API_KEY]` in every
  line written under `results/`.
- The workspace scan (D7) runs in the agent container and reads the key from
  that container's environment, never from its command line. It runs again on
  every tree that goes into a judge copy.

### Judge copies

- `judge prepare --stage <s>` builds one judge copy per judged workspace: a new
  repository, branch `main`, with one commit per milestone up to the
  workspace's milestone (`Milestone 1`, `Milestone 2`, `Milestone 3`), and a
  last commit `Stranger request` for a stranger workspace. All commits have the
  same fixed author and date.
- Each commit's tree is the matching snapshot's tracked `HEAD` tree, or the
  final workspace's (D9), with every `.standards/`, `.claude/` and `.agents/`
  folder and every `AGENTS.md` and `CLAUDE.md` file removed, at any depth.
- A judge copy's name is random. `results/judging/names.json` maps names to
  runs and snapshots, and no container ever mounts it.

### Judge sessions

- Each session gets its own network, PostgreSQL container and judge container,
  all removed afterwards. The judge container has internet access, so the
  judge can install the workspace's packages.
- The judge copy is mounted read-only and copied into the container's own
  writable folder before Claude Code starts: `/judge/workspace` for one
  workspace, or `/judge/first` and `/judge/second` for a pair. So no judgment
  changes another's input.
- The sample is at `/inbox/survey-export.csv`. The judge sees no transcripts
  and no run names.
- Which judgments each stage needs:

| Stage | Workspaces and pairs                                       | Judgments                                                         |
| ----- | ---------------------------------------------------------- | ----------------------------------------------------------------- |
| 1     | the 9 study runs' milestone 1 workspaces                   | checks x2 and rubric x2 each                                      |
| 1     | each A run with each C run at milestone 1                  | pair x2, in both orders                                           |
| 2     | each A and B run's milestone 2 workspace                   | checks x2                                                         |
| 2     | each A and B run's milestone 3 workspace                   | checks x2 and rubric x2                                           |
| 2     | each A and B run's stranger workspace                      | checks x2 (stranger checks only)                                  |
| 2     | each A run with each B run at milestone 3                  | pair x2, in both orders                                           |
| guess | stage 1: the milestone 1 workspaces; stage 2: the milestone 3 workspaces | one guess each                                      |

- A milestone `k` workspace is judged on the checks of milestones 1 to `k`. A
  stranger workspace is judged on the stranger checks.
- The guesses cover one workspace per run and stage, 15 in all, as the plan's
  count of judge calls shows.
- `judge guess --stage <s>` refuses until every check, rubric and pair
  judgment of that stage exists, so each guess comes after all other judging
  of its workspace.

### Judge results and merge rules

- **Checks:** a check passes only when both judgments pass it. Each check
  where they differ is a disagreement.
- **Rubric:** a dimension's score is the lower of the two levels. Each
  dimension where they differ is a disagreement.
- **Pairs:** each order's `better` is mapped to a version. A dimension's or the
  overall verdict is a version only when both orders name the same version;
  otherwise it is a tie.
- **Pass rate** of a workspace: passed checks divided by the checks it was
  judged on.

### Summary rules

The summary uses study runs only, and leaves out and names: smoke runs; runs
whose `rule-check.json` is missing or does not cover exactly their current
attempts (D17);
and runs with any violation marked `adds: true`. Pairs that involve a left-out
run are dropped, and the summary states how many pairs each rule used. Means are
over runs.

- **The references make a difference:** both hold:
  1. mean A minus mean C pass rate on the `reference` checks of milestone 1,
     on milestone 1 workspaces, is at least 20 percentage points;
  2. in the stage 1 pairs, A wins overall in at least 5 and C in at most 1.
- **STANDARDS helps on long projects:** all hold:
  1. mean A minus mean B pass rate on milestone 3 workspaces is at least 10
     percentage points;
  2. that lead is larger than the same lead on the same runs' milestone 1
     workspaces;
  3. in the stage 2 pairs, A wins overall in at least 5 and B in at most 1;
  4. B's mean stranger pass rate is not higher than A's.
- **Difficulty** (needs stage 1 only): too easy when every B run passes 90% or
  more of its milestone 1 checks; too hard when every run of every version
  passes less than 20%.
- **Not blind:** when correct guesses are 80% or more of all guesses, the
  rubric and pair results are marked not blind.
- A rule whose results are not all present is reported as not yet judged, not
  as failed.
- **No clear difference:** when a rule does not hold, the summary says so and,
  for each version, lists failed checks by tag and milestone and its mean
  rubric level per dimension.
- **Effort:** per version and milestone, per run and mean: agent cost, tokens,
  agent wall time and number of sessions; stand-in cost separately; total judge
  cost.
- It lists every check, rubric and pair disagreement.

### Bias-check figures

These figures are for reporting only (D16). `summary.md` puts them in their own
section, after the hard-check pass rates, and says there that no rule uses
them. `summary.json` holds them under one top-level key, `bias`.

- **Attempts** (`AC-057`): read from the `run.json` of every study run,
  including runs left out under **Summary rules** for any reason. Smoke runs do
  not count. For each version, the summary gives the number of `failed`,
  `stopped` and `superseded` attempts, at any milestone or the stranger test,
  with 0 when there are none. Then it lists each of those attempts with its
  run, its milestone (or the stranger test), its attempt number, its status
  and, for a failed or stopped attempt, the first line of its reason.
  `summary.json` keeps the whole reason. An attempt still `running` is not
  counted. The count reads status only: a replaced failed or stopped attempt
  (D17) still counts as failed or stopped.
- **Pass rates on a subset of checks** (`AC-058`, `AC-059`): a workspace's rate
  on a subset is its passed checks in the subset divided by its checks in the
  subset, from the merged results (**Judge results and merge rules**). These
  figures use the included runs only, as the decision rules do. Each figure is
  the mean over the runs whose workspace is judged, shown with the number of
  runs and the number of checks in the subset, and a run not judged yet is
  named as missing, as in the hard-check table. A subset with no checks gives
  no rate: it shows "no checks", never 0%.
- **Checks not tagged `reference`** (`AC-058`): for versions A and B, on the
  milestone 1, 2 and 3 workspaces. The subset is every check the workspace was
  judged on whose tag is `long-horizon` or `general`.
- **Trigger source** (`AC-059`): every check is in exactly one of two groups,
  worked out from the parsed `checklist.md` and `requests.md`:
  - **request:** its `Trigger` names `requests.md`, or its quoted fact is also
    in a `requests.md` section at or before the check's own part, compared as
    the parser compares trigger quotes;
  - **answer sheet only:** every other check.
  For each version, on each milestone's workspaces and on the stranger
  workspaces that the version has (A and B: all four; C: milestone 1), the
  summary gives one rate per group. `summary.json` lists each check's group.

### Self-test

`selftest` runs with no network, no Docker, no API key and no paid call. It
sets a fake key value only in its own process, to test redaction. It covers:

- the project files' shapes and counts, and the `Reference` lines at `v0.15.2`;
- `framework build --check` gives `EXPECTED_SHA`, and the tag, when present,
  points to it;
- the install command from `v0.15.2` and from `eval/noref-0.15.2` into empty
  Git folders on the host, using the repository's own `node_modules`: 25
  references and none;
- driver scenarios through `test/local-env.mjs` and the fake `claude`: a
  version A milestone with handoffs and sign-off; a version A milestone 2 that
  starts from a signed-off snapshot, where `next_request` is refused until a
  new cycle is signed off and then accepted; a version B milestone; the
  stranger test; one process for every turn of a session (the fake reports its
  process ID each turn); the stall limit, reached with "Continue." alone, with
  "Use your best judgment." alone and with a mix, and reset by any other reply
  and by a new session; a numbered list of only "Use your best judgment."
  counted once; invalid actions asked again and
  then failing; a `next_request` refused in version A before the sign-off, whose
  problem line points to the other rules, followed by a "Continue." that is sent
  and counted; a process that exits early; an error result; a commit per
  session; snapshots; a milestone run again from a snapshot and with `--again`;
  a stall that ends a run; a stopped attempt; and key redaction in records and
  the workspace;
- the F-002 sequence through the driver: milestone 1 done, milestone 2 failed
  (or stopped), milestone 1 with `--again` stalled, stranger test done. The
  milestone 2 attempt keeps its status and is replaced; `judge prepare
  --stage 2` goes ahead and judges milestones 2 and 3 on the final workspace;
  the rule check does not read the replaced attempt's actions; and the
  bias-check count still lists it as failed (or stopped). A failed attempt
  that is still current (no `--again` since) still blocks `judge prepare`;
- `lib/docker-env.mjs` and `lib/claude.mjs` command lines, captured without
  running them: base flags, no budget flag, the key passed by name only,
  `runner` for sessions, the agent's mounts, labels;
- background jobs, with short waiting times and events in the form that Claude
  Code 2.1.319 writes: the fake prints one `init` for each turn, and for a job
  `background_tasks_changed` then `task_started` at its start, and
  `task_updated`, `task_notification` then `background_tasks_changed` at its end.
  A scenario can end a job while the agent is idle, with or without a turn that
  the fake starts by itself, or never end it. A job can also be a background
  subagent, in the order of the recordings: its `tasks` entry has `task_type`
  `local_agent`; it prints `assistant` and `user` events with a
  `parent_tool_use_id`, and `task_progress` events, before and after the main
  agent's `result`; and it ends like any other job, before the next `init`. The
  cases:
  - each of the three ends of a wait, and a process exit and a stop during one;
  - the `a-1` sequence (turns that end while a Monitor job runs): no "Continue."
    is sent or counted during a wait, and the attempt does not stall;
  - a job that never ends delays only the first turn end. A job that starts later
    has its own waiting time, and when it ends, the wait still leaves 60 seconds
    for a turn, although the first job is still running;
  - a question, a handoff command and a report of finished work, each in a turn
    that ends with a job still running, are acted on after a wait, both with and
    without a later turn's message;
  - no wait with no job, with a foreground command only, or with only `ambient`
    entries;
  - a background subagent that keeps printing events and never ends: the wait
    ends as `time limit`, the stand-in is asked, and its reply gets a turn of its
    own while the subagent still runs;
  - a background subagent that ends: the wait lasts until the turn that its end
    starts, ends as `turn`, and its record holds the whole time;
  - a job event or a subagent's event alone while the stand-in answers leaves its
    answer in force;
  - the `waits` and `waitMs` records;
- the stand-in rules: seven numbered rules in `standin-rules.md`, the same text
  in `PLAN.md`, no version named, and the rule check accepting rule 7;
- the earlier replies in the stand-in prompt: only replies that were sent, in
  order, and none in a new session;
- the skill-loaded record: loaded with both halves of the first case, not loaded
  with either half missing or with the command named only in the arguments, and
  loaded with the Skill tool alone;
- the rule check, spec audit and model check with recorded outputs, including
  invalid ones;
- every judge step: judge copies (commits per milestone, blinded paths removed,
  random names), checks and rubric merges, pair order rules, and the guess
  gate;
- the summary on recorded results: each rule holding and not holding,
  difficulty, not blind, left-out runs, and not yet judged;
- the bias-check figures on recorded results: failed, stopped and superseded
  attempts counted per version, including those of a run left out by its rule
  check, and none from a smoke run; a failed attempt that keeps its status
  after a later `--again`; the rates on checks not tagged `reference`; both
  trigger-source groups, including a check whose trigger names `answers.md`
  while its quote is also in a request, and a group with no checks; and the
  rules' outcomes unchanged by these figures;
- a static scan: no file in the build imports from `evals/` or
  `graveyard/long_horizon_evals_v1/`, reads a `.env` file, or runs
  `git push` or `git remote`.

### README

`README.md` lists, in order, every command the owner runs, each ready to copy:
the self-test; the version C build; the image build and PostgreSQL pull; the
model check; the spec audit; the smoke run; stage 1; judging stage 1; the
summary; stage 2; the stranger tests; the rule checks; judging stage 2; the
guesses; and the final summary. It also covers:

- how to stop a run and run a milestone again;
- how the key reaches paid steps;
- what to look for in the smoke run: a new session per handoff with the exact
  command, every role session's skill loaded, the background jobs (below), the
  stall rule when it happens (both counted replies and the driver's reason), in
  version B a `next_request` at the first report of finished work that asks
  nothing about it, with no "Continue." after such a report and no offered work
  taken, an answer to every request to correct assumptions before the next
  handoff or request, with only facts about those assumptions, the session
  totals rule, the records and the snapshots;
- the background-job check: one command that lists every session file with a
  `background_tasks_changed` event whose `tasks` hold a job that is not
  `ambient`. It looks for no tool name and no `run_in_background`. The README
  says that a subagent working in the background is such a job too. A second
  command lists the `waits` with how each one ended. The README says what each
  end means: `turn` is the usual one, because Claude Code starts a turn by itself
  when a job ends. `jobs ended` is not expected, so the owner reports it before
  stage 1 goes on;
- that a run can show nothing new for up to an hour while the driver waits for a
  background job, and which log line says so;
- how to remove the study's Docker objects by label.

It uses US spelling and plain, short wording, and defines terms at first use.

## Data and Control Flow

**Workspace setup (`run new`).** The driver makes the run record and token.
For A or C, `git archive <tag>` goes on standard input to a setup container
that writes to `lh2-T-m0`. The container unpacks the framework in its own
`/tmp`, installs the framework's production dependencies from its own
lockfile, runs `git init -b main /work`, runs the plan's install command
(`node bin/standards.js install` with `--project /work`, `--client claude`,
`--mode greenfield` and `--yes`), checks that 25 references were installed
for A and none for C, and commits everything as `Initial commit`. For B it
runs `git init -b main /work` and makes an empty `Initial commit`. The
framework source never reaches a workspace.

**First messages.** Milestone 1 for A and C sends `/scoper`, one space and
the request. Milestones 2 and 3 for A and C send
`/auditor Start a STANDARD cycle.`, one space and the request. Version B and
the stranger test send the request alone. A session that a handoff starts
sends the command exactly as the stand-in gave it. The driver never chooses a
completion policy.

**Milestone loop.**

1. Make the work volume from the previous snapshot. Start the network, the
   database and the agent container.
2. Start a session with the first message.
3. At each `result`: record it. An error result fails the attempt, also in a
   turn that the agent started by itself. Otherwise wait while the rules under
   **Background jobs** say so. Then ask the stand-in and check its action (D6):
   - `reply`: send the text in the same session;
   - `new_session`: end the session (step 4), then start a new session with
     the command;
   - `next_request`: end the session; the milestone is `done`;
   - `stalled`: end the session; the milestone is `stalled` and the run ends.
4. **Session end:** close standard input and wait for the exit. Stop the
   runner's processes. Scan for the key. Commit all changes as
   `Save session work`, with hooks and signing off and a fixed author, only
   when something changed. Empty `~/.claude`.
5. When the milestone is `done` or `stalled`, copy the work volume to its
   snapshot volume, then remove the attempt's containers, network and work
   volume.

A process that exits before its `result`, or a Docker step that fails, fails
the attempt and takes no snapshot. The driver has no other turn, time or cost
limit on a run: the limit under **Background jobs** ends a wait, never the run.

**Stranger test.** It runs the milestone loop once on the final workspace,
with a fresh plain session (version B rules: one session, no handoff), the
agent's model and flags, the stranger request, the full answer sheet and the
same stand-in. Its snapshot is `lh2-T-s`.

**Judging.** `judge prepare`, then `judge checks`, `judge rubric` and
`judge pairs`, then `judge guess`, for each stage. Each judgment is
`prepare session -> run -> check output -> save file -> remove session`.
`summary` reads only `results/`.

## Technical Acceptance Criteria

- `AC-001`, `AC-002`: two builds give the same commit; its tree differs from
  `v0.15.2` only by 25 removed reference files and the patch's changes; a
  different hash is an error.
- `AC-003`, `AC-023`: no code path in the build runs `git push`, adds a remote,
  or writes an `eval/*` tag except through `framework build`.
- `AC-004`, `AC-025`: setup fails unless an A workspace has the 25 references
  and a C workspace has none.
- `AC-008`: `lib/project.mjs` rejects a dialable phone number outside the
  Ofcom drama range.
- `AC-009`, `AC-010`, `AC-012`, `AC-013`: `lib/project.mjs` rejects a project
  file that breaks its format, its counts or its trigger quotes.
- `AC-014`: the stand-in prompt is built only from `standin-rules.md`, the
  answer sheet sections, the request, the agent's message, the replies already
  sent in this session and the count.
- `AC-015`, `AC-027`: no stand-in action takes effect without passing the
  driver's checks.
- `AC-015`, `AC-027`: in a version A or C milestone, `next_request` passes
  only when the workspace shows `SIGNED_OFF` and an `Active Work.Id` that is
  set and differs from the starting cycle ID. A milestone 2 or 3 that starts
  from a signed-off snapshot refuses `next_request` until a new cycle is signed
  off. A `STATE.md` whose `Id` value is on the line after its label reads the
  same as one on a single line.
- `AC-020`, `AC-021`, `AC-024`: an agent container's mounts are exactly the work
  volume and, from milestone 2 on, the sample; its environment holds the key
  only by name on the command line.
- `AC-022`: every Claude Code command line has the base flags and no budget
  flag.
- `AC-026`: every turn of a session goes to the same process.
- `AC-060`: a session never gets a fourth counted reply in a row, in any mix of
  the two. No other count, time or cost ends a session.
- `AC-062`, `AC-064`, `AC-065`, `AC-070`, `AC-071`, `AC-072`: `standin-rules.md`
  and the plan's list are equal after white space is made equal, hold seven rules
  with rules 1, 4, 6 and 7 as written under **Stand-in rules**, and name no
  version. Both stand-in prompts carry all seven.
- `AC-066`: while a job with waiting time left is running and no turn has
  started, no message goes to the agent, no stand-in call is made, and the stall
  count does not change.
- `AC-067`: every wait ends within the longest waiting time left among its jobs
  plus the 60 seconds after the last job ends. In one session, the waits for one
  job never add up to more than its 60 minutes plus those 60 seconds.
- `AC-066`, `AC-067`: no event of a background subagent starts a turn, ends a
  wait or makes a stand-in answer out of date. While a subagent keeps printing
  events and never ends, the stand-in is asked at the time limit.
- `AC-068`: the stand-in's `last_message` holds the message of every turn that
  ended since the driver last sent a message, and a `new_session` command from
  any of them passes the driver's check.
- `AC-069`: the running-job rule, applied to the 51 session files saved in
  `results/runs` on 22 Dec 2026, finds a job running at turns 2 to 5 of
  `a-1/m1/a1/session-04.jsonl` and at none of the other 106 turn ends. This is
  done once during the build and is not part of the self-test, because
  `results/` is not part of the build.
- `AC-072`: the stand-in's prompt holds every reply the driver sent in the
  session so far, and none from another session.
- `AC-073`: the rule-check prompt names both faults and gives each `adds`
  `false`.
- `AC-074`: `lib/project.mjs` accepts `answers.md` and `checklist.md`, with the
  new fact directly after the one the scope names and quoted by `S-04`.
- `AC-075`: on the files saved on 22 Dec 2026, the README's command lists
  `a-1/m1/a1/session-04.jsonl` and `smoke-a/m2/a1/session-04.jsonl` and no other
  file.
- `AC-076`: every file under `results/` has the same content before and after the
  rework.
- `AC-065`: in a version A or C milestone, a `next_request` before the cycle is
  signed off never ends the milestone, and its problem line points the stand-in
  to the other rules.
- `AC-063`: the rule under **Skill-loaded record**, applied to the saved
  `smoke-a` session files, gives loaded for every role session.
- `AC-029`, `AC-030`: every `done` or `stalled` milestone has a snapshot whose
  `HEAD` holds all the workspace's non-ignored files.
- `AC-031`, `AC-036`: after `--again` on a part, no attempt of that part or of
  a later part that existed before it is current. `judge prepare` never
  refuses a run because of an attempt that is not current. A run that ended
  at milestone `j` is judged on its final workspace at every later milestone,
  whatever attempts those milestones had before the `--again`.
- `AC-048`: the rule check reads, and the summary's coverage test compares,
  exactly the run's current attempts, from the one definition in
  `lib/driver.mjs`.
- `AC-034`: no judge copy tree holds a blinded path or the API key.
- `AC-036` to `AC-040`: no judgment is saved without a structured output that
  passes its checks; the summary uses only saved judgments.
- `AC-057`: for each version, the three counts equal the number of attempts
  with that status in the version's study runs, whether or not a run counts in
  the rules; no smoke-run attempt is counted; `--again` never changes a
  `failed` or `stopped` status, and a replaced attempt is counted by its
  status like any other.
- `AC-058`: the rates use only checks tagged `long-horizon` or `general`, and
  only the runs that the decision rules use.
- `AC-059`: each check is in exactly one trigger-source group; a check whose
  quoted trigger is in a request at or before its own part is in the request
  group.
- `AC-058`, `AC-059`: a subset with no checks shows "no checks", never a rate.
- `AC-057` to `AC-059`: no decision rule, difficulty check or blinding check
  reads the bias-check figures, so the same results give the same rule
  outcomes as before.
- `AC-049`, `AC-050`: the self-test passes with `ANTHROPIC_API_KEY` unset, no
  network and no Docker.
- `AC-055`, `AC-056`: the static scan passes.

## Build Plan

1. **Version C framework.** CREATE `framework/build-noref.mjs`,
   `framework/version-b.patch`. Run `--check`, set `EXPECTED_SHA`, then build
   the tag.
2. **Foundations.** CREATE `lh2.mjs`, `lib/config.mjs`, `lib/git.mjs`,
   `lib/redact.mjs`, `lib/project.mjs`.
3. **Project files and prompts** (after step 2's parser; can run beside steps
   4 to 6). CREATE `project/*`, `prompts/*`. They must pass `lib/project.mjs`.
4. **Study image.** CREATE `image/Dockerfile`.
5. **Environment seam.** CREATE `lib/docker-env.mjs`, `lib/claude.mjs`,
   `test/local-env.mjs`, `test/fake-claude.mjs`.
6. **Stand-in and driver.** CREATE `lib/standin.mjs`, `lib/driver.mjs`; the
   `run` and `status` commands.
7. **Checks.** CREATE `lib/checks.mjs`; `spec-audit`, `rule-check` and
   `models check`.
8. **Judging.** CREATE `lib/judge.mjs`; the `judge` commands.
9. **Summary.** CREATE `lib/summary.mjs`; the `summary` command.
10. **Self-test.** CREATE `test/selftest.mjs` and its scenarios. Tests may
    grow with each step; this step completes them.
11. **README.** CREATE `README.md`. Run every command in it that needs no
    Docker and no paid call.

Critical path: 2, 5, 6, 8, 9, 10, 11.

12. **Sign-off check correction** (review finding F-001, after step 11).
    MODIFY `lib/standin.mjs` (the `next_request` check and `STATE.md` reading
    under **Stand-in**) and `lib/driver.mjs` (read the starting cycle ID once
    per attempt and pass it to the check). MODIFY `test/cases/standin.mjs` and
    `test/cases/loop.mjs` for the new self-test scenario and criteria. Other
    files change only where that scenario needs a test helper.
13. **Bias-check figures** (the 21 Dec rework, after step 12). MODIFY
    `lib/driver.mjs` (D15: `--again` supersedes only `done` and `stalled`
    attempts) and `lib/summary.mjs` (**Bias-check figures**, in both summary
    files). MODIFY `test/cases/loop.mjs` and `test/cases/summary.mjs` for the
    new self-test coverage, and `README.md` where it describes the summary's
    contents and what `--again` does to attempts. Other files change only where
    the new coverage needs a test helper or fixture.
14. **Current attempts** (review finding F-002, after step 13). MODIFY
    `lib/driver.mjs` (D17: the `replaced` field, the current-attempts
    definition and `--again`), `lib/checks.mjs` (the rule check reads the
    shared definition) and `lib/summary.mjs` (the rule-check coverage test
    reads it). `lib/judge.mjs` changes only if its readiness rule does not
    already read current attempts through `lib/driver.mjs`. MODIFY
    `test/cases/loop.mjs`, `test/cases/judge.mjs` and, where the F-002
    sequence needs them, `test/cases/checks.mjs` and `test/cases/summary.mjs`.
    MODIFY `README.md` where it says what `--again` does to attempts: a
    replaced attempt no longer counts for judging or the rule check, and a
    failed or stopped one still counts in the summary's attempts figures.

15. **Smoke-run fixes** (the 22 Dec rework, after step 14). The skill-loaded
    record is already in `lib/claude.mjs`, `test/fake-claude.mjs` and
    `test/cases/seam.mjs`; check it against **Skill-loaded record** and change
    it only where it differs. MODIFY `prompts/standin-rules.md`,
    `prompts/standin.md`, `prompts/standin-check.md` and the rules list in
    `PLAN.md` together, with `lib/prompts.mjs` (the `stall_count` placeholder
    and six rules) and `lib/standin.mjs` (the stall count, its limit and its
    reason, and the problem lines of a refused `next_request`). MODIFY
    `lib/driver.mjs` and `lib/checks.mjs` where they name the
    old count. MODIFY `test/cases/standin.mjs`, `test/cases/prompts.mjs`,
    `test/cases/loop.mjs` and `test/cases/checks.mjs` for the new coverage, and
    `README.md` where it defines a stall and says what to look for in the smoke
    run. The owner then runs a new version B smoke run to confirm rule 6.

16. **Background jobs and assumption requests** (the rework after the first study
    runs, after step 15). Record a checksum of every file in `results/` first,
    and compare at the end (`AC-076`). The three parts do not depend on each
    other, except that the first two both change `lib/driver.mjs` and the
    stand-in's inputs:
    - **Background jobs.** MODIFY `lib/config.mjs` (the two times),
      `lib/claude.mjs` (turns, idle, running jobs, the messages since the last
      sent message) and `lib/driver.mjs` (the wait, its records, the out-of-date
      rule). MODIFY `test/fake-claude.mjs` first, so that the new cases fail
      before the driver changes. MODIFY `test/cases/seam.mjs` and
      `test/cases/loop.mjs`.
    - **Stand-in.** MODIFY `prompts/standin-rules.md`, the rules list in
      `PLAN.md`, `prompts/standin.md`, `prompts/standin-check.md`,
      `lib/prompts.mjs` (seven rules, `earlier_replies`) and `lib/standin.mjs`
      (the two inputs and the refusal line) together. MODIFY
      `test/cases/standin.mjs`, `test/cases/prompts.mjs` and
      `test/cases/checks.mjs`.
    - **`S-04`.** MODIFY `project/answers.md` and `project/checklist.md`, and
      `test/cases/project.mjs` where it needs it.

    Then MODIFY `README.md` as its contract says. Afterwards the owner runs the
    spec audit again, and milestone 1 of `a-1`, `b-1` and `c-1` with `--again`.

17. **Turns of the main agent only** (the correction found in verification, after
    step 16 and before the owner's runs above). MODIFY `test/fake-claude.mjs`
    first (a background subagent as a job), and `test/cases/seam.mjs` and
    `test/cases/loop.mjs` for its cases, so that they fail before the fix. Then
    MODIFY `lib/claude.mjs` (D24) and its comment on turns. `lib/driver.mjs`
    changes only where a comment or a wait's record needs it. MODIFY `README.md`
    as its contract says: a background subagent is a job, and the text on what
    the first wait shows goes. `results/` stays read only (`AC-076`).

## Risks and Follow-up

- **Rule 6 depends on the stand-in's reading.** Code cannot tell a finished
  request from a finished step, or an offer from unfinished work. The rule check
  lists offers that were taken, "Continue." replies to finished work, and
  requests ended too early. The new version B smoke run shows whether the rule
  works.
- **Version B ends on the agent's word.** Versions A and C also need a sign-off
  that the driver checks. Version B has no such check, so an agent that reports
  all its work done too early ends its milestone there, and the judge grades
  what it left. This is the plan's meaning of a finished milestone in version B.
- **Several uncovered questions, one at a time.** An agent that asks 4 such
  questions in a row in one session stalls, and the run ends. This can affect
  versions A and C more, because their roles ask more questions. No smoke-run
  milestone came near the limit. A "Use your best judgment." reply with other
  words around it does not count.
- **Waits that end with `jobs ended`.** In the recordings, Claude Code started a
  turn each time a job ended, but they did not run in the study container. If it
  does not do so there, the agent goes on only after a "Continue." that counts
  toward the stall limit (`AC-060`), and an agent that ends 4 turns in a row to
  wait for a job would stall although it is working. If a wait ends this way,
  report it before stage 1 goes on, because the count is a scope decision.
- **A server left running** costs up to one hour in its session. That hour is
  part of the wall time in the summary, in any version. `waitMs` shows how much.
- **Commands and subagents that run for more than an hour.** After its waiting
  time, a job no longer delays the stand-in, so a "Continue." can count while it
  still runs. If the session then ends, the job is stopped, and what a subagent
  spent after the last `result` is not in the session's cost and tokens.
- **Rule 7 depends on the stand-in's reading**, as rule 6 does. It has to tell
  which facts bear on an assumption, and whether it answered one before in other
  words. The rule check lists both faults. They do not leave a run out of the
  summary, so the owner reads that list for `a-1`, `b-1` and `c-1` before any
  judging.
- **More turns before a handoff.** Each new assumption that the agent asks about
  gets an answer, so an agent that always finds new ones adds turns. An answer
  that names its assumption does not count toward the stall limit, so no code
  stops such a session.
- **Session totals.** Whether a long-lived process reports cost and tokens per
  turn or in total is not yet proven. Raw events are kept, so totals can be
  worked out again after the smoke run.
- **Structured output.** The field that holds `--json-schema` output, and its
  behavior in a judge session with tools, are first proven by the spec audit.
  A missing or invalid output fails loudly.
- **Turns the agent starts itself.** D5, D21 and D22 handle a turn that starts
  during a wait or while the stand-in answers. If one starts in the moment
  between the check and the driver's next message, Claude Code queues that
  message, and the driver asks again after the turn it starts.
- **A tool that waits for input.** If a tool asks the user something in a way
  the stream does not carry, the session hangs until the owner stops it. The
  smoke run shows whether this happens.
- **Empty database at each milestone** (D3). An agent cannot keep data in its
  database from one milestone to the next. The judge tests migrations with its
  own data.
- **No Claude Code memory between sessions** (D4), in every version. A real
  user's machine might keep it. This is deliberate, so that only the workspace
  differs.
- **Key in Git history.** If an agent commits a file holding the key, that
  attempt fails at session end and the owner runs the milestone again.
- **A milestone with no new cycle.** In versions A and C, if the agent does the
  work of milestone 2 or 3 without starting and signing off a new cycle,
  `next_request` stays refused. The refusal sends the stand-in back to the other
  rules, so it says "Continue." and the milestone can stall. Three refused
  answers at one idle point still fail the attempt, and the owner runs the
  milestone again.
- **Ended runs** (D9). A stall counts against its version through the final
  workspace, which is judged on later milestones' checks it never attempted.
- **External services.** Runs depend on the public package registries and the
  Anthropic API being reachable.
- **Wall time.** About 135 judge sessions plus long runs. `--jobs` and runs in
  separate terminals can overlap work.
- **Few checks behind some bias-check figures.** With today's checklist,
  milestone 1 has 2 checks not tagged `reference`, and all 4 stranger checks
  take their trigger from `answers.md`, so the stranger request group shows
  "no checks". Small subsets make those means coarse.
- **Failed attempts after a plain rerun** (D15, D17). Without `--again`, a
  failed or stopped attempt stays current after the milestone runs again. The
  rule check reads its stand-in replies, so a reply that adds to the answer
  sheet there leaves the run out. Running that milestone with `--again`
  replaces it, which is the plan's remedy. `judge prepare` is not blocked by
  it once a later attempt of its milestone ends `done` or `stalled`.
- **What stops working (rework after the first study runs):** the saved attempts
  of `a-1`, `b-1` and `c-1` were made under the old rules and without waits, so
  they cannot be compared with new runs. `--again` replaces them. Their records
  have no `waits` or `waitMs`, and nothing fills them in. The saved spec audit is
  out of date until the owner runs it again.
- **What stops working (rework after the smoke runs):** the `continues`
  placeholder and the reason `driver: fourth Continue.` are gone. Rule checks
  saved for the smoke runs were made under the old rules, and `rule-check` reuses
  them for unchanged attempts.
- **What stops working (21 Dec rework):** `--again` no longer turns failed or stopped attempts
  into `superseded`, and a `run.json` attempt without `replaced` is not valid.
  The build reads none of the first study's runs, records or formats,
  and its results use new formats. `eval/noref-0.15.0`, `evals/harness/` and
  `graveyard/long_horizon_evals_v1/` do not change.

## Alternatives

- **Stand-in and checks through the SDK on the host**, with
  `evals/harness/lib/anthropic.mjs`: rejected. It imports harness code, adds a
  second path for the key, and needs a second fake.
- **One container and database for a whole run:** rejected. Stage 2 and
  repeated milestones start from snapshots in new containers, so a run that
  continued in one container would start each milestone differently.
- **One `claude -p` call per turn with `--resume`** (the first study): rejected
  by the plan, because it ends background jobs.
- **A proxy with a placeholder key** (the first study): rejected as more moving
  parts than this study needs. The key scan and redaction keep it out of files.
- **Separate limits for "Continue." and "Use your best judgment.":** rejected. An
  agent that alternates between the two would never stall.
- **A turn limit for each session:** rejected by the scope (`AC-060`).
- **One "Continue." before ending finished work**, so that the agent can confirm:
  rejected. In `smoke-b` it brought out an offer of more work all 9 times, and
  never unfinished work.
- **The agent's messages from before the last reply in the stand-in prompt**, to
  help it tell a finished request from a finished step: rejected. `AC-014` gives
  it the agent's last message. The replies it already sent are its own words, and
  `AC-072` needs them.
- **Asking the stand-in at once when a job runs, and waiting only when it would
  say "Continue."**: rejected. It would save the wait when the agent asks a
  question, but `AC-066` waits first, and it needs a paid call that is then
  thrown away.
- **Also starting a turn at an `assistant` or `user` event with no
  `parent_tool_use_id`**: rejected. It would only matter for a turn without
  `init`, which no saved file or recording holds. It also depends on every
  subagent event carrying that field, and one that did not would hang the run
  again.
- **One time limit for each wait**, not for each job: rejected. A server left
  running would cost the full limit at every turn end of the session.
- **Setting the stall count to 0 after a wait:** rejected. `AC-060` lets only
  another reply do that.
- **Counting answered assumptions in code:** rejected. Code cannot tell whether
  two wordings name the same assumption.
- **Snapshots that include the database:** rejected. The plan defines a
  snapshot as the workspace, and the judge gets its own database.
