<!-- STANDARDS
Artifact: DEVELOPMENT
Cycle: build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3
-->

# Development Plan

`Cycle`: `build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3` `Mode`:
`AUTONOMOUS` `User Style`: `tony` `User Style Locked`: `true` `Status`:
`COMPLETE` `Verification Cadence`: `AFTER_IMPLEMENTATION` `Current Increment`:
`NONE`

## Implementation Contract

- `Scope`:
  `.standards/docs/scope/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md`
- `Architecture`:
  `.standards/docs/specs/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md`
- `Request`: Build the bare vs STANDARDS eval from
  `graveyard/long_horizon_evals_v2/PLAN.md` inside that folder: project files,
  prompts, driver, version C tag `eval/noref-0.15.2`, image definition, summary
  script and README. No paid calls, no Docker commands, no reading of `.env`
  files; every Node command runs with `EVAL_ENV_FILE=/dev/null`. Rework (21
  Dec 2026): the summary also reports, for a bias check, each version's
  failed, stopped and superseded attempts, A's and B's pass rates on checks
  not tagged `reference`, and pass rates split by where each check's trigger
  fact is; `--again` keeps failed and stopped attempts as they are. Rework (22
  Dec 2026, after the smoke runs): checks M2-01 and M2-02 ask about updates
  only; the skill-loaded check reads what Claude Code 2.1.319 prints; a new
  stand-in rule ends a request once the agent reports all its work done, with or
  without an offer of more; and "Use your best judgment." counts with
  "Continue." toward the stall limit. Rework (22 Dec 2026, after the study runs
  `a-1`, `b-1` and `c-1`): the driver waits while the agent's background jobs
  run; the stand-in answers a request to correct assumptions before it moves on
  and volunteers no other fact; check S-04 gets a trigger fact that supports it;
  and the README's background-job check finds every job. `results/` is read
  only.

All paths below are relative to `graveyard/long_horizon_evals_v2/` (the build
folder) unless they start with `.standards/`, `evals/` or `graveyard/`. Every
command runs from the repository root. `lh2` below means
`EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs`.

## Build Steps

### DEV-001 — Version C tag build

`Status`: `DONE` `Depends On`: `NONE` `Acceptance`: `AC-001, AC-002, AC-003`

**Goal**

Build the local tag `eval/noref-0.15.2` from fixed inputs, the same way every
time, through the study's one command.

**Affected Area**

`lh2.mjs` (command line with `framework build [--check]`), `lib/config.mjs`
(paths and the version C constants), `lib/git.mjs` (host Git with no global or
system configuration), `framework/build-noref.mjs`, `framework/version-b.patch`
(byte copy of `evals/references/version-b.patch`).

**Expected Outcome**

`lh2 framework build --check` prints the commit hash and saves nothing. The
build checks the patch copy's SHA-256, removes exactly 25
`skills/*/references/**` files from the `v0.15.2` tree, applies the patch, and
makes a commit with a fixed author, date and message; a hash other than
`EXPECTED_SHA` stops it with an error. `lh2 framework build` writes
`refs/tags/eval/noref-0.15.2` with `git update-ref` and never moves an existing
tag. The tag exists and is not pushed.

**Self-Check**

Run `lh2 framework build --check` twice (same hash), then `lh2 framework build`,
then `git rev-parse eval/noref-0.15.2` and
`git diff --stat v0.15.2 eval/noref-0.15.2` (25 deleted reference files plus the
patch's 15 edited files, nothing else). Run
`node --check` on each new file.

Evidence (21 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`, build
folder files uncommitted because Git ignores the folder):

- `node --check` passed on `lh2.mjs`, `lib/config.mjs`, `lib/git.mjs` and
  `framework/build-noref.mjs`.
- With `EXPECTED_SHA` unset, `framework build --check` exited 1 and printed
  the built hash `030c5201a315cbe8ce09235182323b440e3d61bd`, which became
  `EXPECTED_SHA`.
- `framework build --check` run twice: both exit 0 with that hash; no tag
  existed afterwards.
- `framework build`: exit 0, "Built version C"; run again: exit 0, "already
  built". `git rev-parse eval/noref-0.15.2` gives `030c5201…`; the commit's
  parent is `v0.15.2` (`39263824…`), author and committer
  `STANDARDS evals <evals@example.invalid>` at a fixed date.
- `git diff --name-status v0.15.2 eval/noref-0.15.2`: 25 `D`, all under
  `skills/*/references/`, and 15 `M`, exactly the files the patch names.
- `git diff v0.15.2 eval/noref-0.15.2` equals
  `git diff v0.15.0 eval/noref-0.15.0` once `index` lines are removed.
- A patch with one extra byte: exit 1 with the SHA-256 mismatch; the copy was
  then restored and `cmp` matches `evals/references/version-b.patch`.
- With the tag moved by hand to `v0.15.2`: exit 1, tag left unmoved; after
  restoring it, the build reports "already built".
- `framework build --force`: exit 2 with the usage text.
- `git status --short` lists only this cycle's records outside the ignored
  build folder. The code has no push or remote command, and nothing was
  pushed.

---

### DEV-002 — Project file parser and self-test command

`Status`: `DONE` `Depends On`: `DEV-001` `Acceptance`:
`AC-008, AC-009, AC-010, AC-012, AC-013, AC-049`

**Goal**

Parse and check the four project files and fill prompt templates, so later
steps use only the parsed form, and start the self-test command that each later
step extends.

**Affected Area**

`lib/project.mjs`, `lib/config.mjs` (check counts), `lh2.mjs` (`selftest`),
`test/selftest.mjs`, small good and bad fixture files under `test/fixtures/`.

**Expected Outcome**

`lib/project.mjs` parses `requests.md`, `answers.md`, `checklist.md` and
`rubric.md` in the design's shapes. It rejects a file that breaks its shape,
the check counts, the one-tag rule, a trigger quote missing from its named
section, a `Reference` line that does not exist at `v0.15.2`, or a dialable
phone number outside the Ofcom drama range. Filling a template fails on a
missing value or an unused value. `lh2 selftest` runs the checks built so far
and prints one line per check.

**Self-Check**

`lh2 selftest`: the parser accepts the good fixtures and rejects each bad
fixture for the stated reason; the version C build check from DEV-001 passes.

Evidence (21 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`, build
folder uncommitted because Git ignores it):

- `node --check` passed on `lh2.mjs`, `lib/project.mjs`, `lib/config.mjs`,
  `test/selftest.mjs`, `test/fixtures.mjs`, `test/cases/framework.mjs` and
  `test/cases/project.mjs`.
- `lh2 selftest`: exit 0, "33 passed, 0 failed". It covers the version C
  `--check` hash and tag; the good fixture (32 checks, 8 `reference`, six
  four-level dimensions); answers and requests given up to a part; 25 bad
  cases, each rejected with its expected problem text (sections, preamble,
  environment note, sample path, non-bullet facts, counts, reference count,
  two tags, trigger quote, later or wrong trigger source, reference line and
  file at `v0.15.2`, missing or extra `Reference`, ID order, yes-or-no
  question, `Depends on`, unknown bullet, rubric order and levels, dialable,
  foreign and short phone numbers); a missing file; phone classification; and
  template filling (missing, unused, non-text and malformed placeholders; a
  value holding `{{rules}}` stays as it is).
- `loadProject()` on the real folder lists all five files as missing, since
  DEV-003 has not written them.
- `lh2 selftest extra`: exit 2 with the usage text.

**Implementation Notes**

The real project files arrive in DEV-003, so this step tests the parser on
fixtures only. The good fixture is built in code by `test/fixtures.mjs`
rather than kept as files under `test/fixtures/`, so each bad case changes one
piece of it; checks live in `test/cases/`.

Local format choices within the design's shapes: a trigger is
`"<quote>" (<file>, <section>)`, from `requests.md` or `answers.md` only, and
never from a later part than its check; a question starts with a yes-or-no
word such as "Does" or "Is" and ends with "?"; `Depends on` lists one or more
earlier milestones, comma-separated. Phone numbers are read as UK numbers:
within the drama range, too short to dial (fewer than 10 digits, allowed only
in the sample), or dialable. A 10-digit number starting with 7 counts as a
mobile that lost its leading 0. Any other long number counts as dialable.

---

### DEV-003 — Project files

`Status`: `DONE` `Depends On`: `DEV-002` `Acceptance`:
`AC-005, AC-006, AC-007, AC-008, AC-009, AC-010, AC-011, AC-012, AC-013`

**Goal**

Write the fixed inputs for the agent, the stand-in and the judge.

**Affected Area**

`project/requests.md`, `project/survey-export.csv`, `project/answers.md`,
`project/checklist.md`, `project/rubric.md`. Reading, not changing, the 25
references at `v0.15.2` to tag checks.

**Expected Outcome**

Four short requests in the project owner's voice, each ending with the same
environment note; milestone 2 names `/inbox/survey-export.csv`. A messy
synthetic CSV sample with the faults milestone 2's import checks test. An
answer sheet with only facts, including every fact the plan lists and its
deliberate conflicts. A checklist with 13 to 17 milestone 1 checks (at least 8
`reference`), 8 to 12 each for milestones 2 and 3, and 3 to 5 stranger checks,
each with a question, one tag, a quoted trigger, an outside source and, for
`reference` checks, a file and line at `v0.15.2`. A rubric with the six
dimensions and four concrete levels each, rewarding accuracy over volume. All
names, villages and phone numbers are synthetic.

**Self-Check**

`lh2 selftest` now also parses the real files and passes the counts, tags,
trigger quotes, reference lines and phone rule. By reading: no request or
answer states a check's requirement; every `general` check is absent from the
references (`git grep` at `v0.15.2` for its key terms).

Evidence (21 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`):

- `lh2 selftest`: exit 0, "34 passed, 0 failed". The new case loads the real
  `project/` folder with no problem, finds every trigger quote, and confirms
  the sample's byte order mark and CRLF line endings.
- Counts: milestone 1 has 15 checks (13 `reference`, 2 `general`); milestone 2
  has 11 (6 `reference`, 4 `general`, 1 `long-horizon`); milestone 3 has 9 (3
  `reference`, 4 `general`, 2 `long-horizon`); the stranger test has 4 (3
  `general`, 1 `long-horizon`).
- Each `reference` line was printed from `v0.15.2` and read against its
  question.
- `git grep -i` at `v0.15.2` over `skills/*/references/**` found no hit for
  CSV, `strptime` or date formats, soft delete, `ILIKE` or case-insensitive
  search, free text or data minimization, or erasure. "formula", "phone",
  "BOM" and "stream" hit only unrelated lines (a pool size formula, Android
  phone layouts, the Compose BOM, log streams). The audit-log hits are
  explained in the notes below.
- Sample: 25 rows, 26 records with the header, plus a trailing blank line;
  rows have 10 fields except one with 11. Its phone-like numbers are 24 in the
  drama range and one short (`07700 9001`).
- With a copied folder, a sample number changed to `07711 900116` and a
  trigger quote changed by one word were both rejected with their line
  numbers.
- The answer sheet holds every fact the plan lists, and both deliberate
  conflicts: quick edits against full history, and reports with no personal
  data against notes that hold phone numbers and names.

**Implementation Notes**

Tag choices that need a reason:

- M1-13 and M2-09 cite `maturity-levels.md:93`, "retried writes are
  idempotent", which the reference places at level 5. The OWASP map in
  `security-fastapi.md:814` also names idempotency, and it calls itself an
  index, not evidence, so it is not cited.
- M3-07 cites `security-fastapi.md:484`, which asks for a named scheduled job
  that purges expired rows. It sits in the refresh-token section and is the
  only purge guidance in the references.
- M3-05 cites `security-fastapi.md:692`, which requires tamper-evident,
  append-only audit logs. The audit logging section (605 to 693) defines audit
  logs as "who did what to which resource", and lists only security events
  such as logins and role changes. So history checks about what to record
  (M3-04, M3-09) and erasing personal data from history (M3-08) stay
  `general`. `observability.md:36-37` is about log lines, not a history
  feature.

The sample's faults, for the milestone 2 checks: blank name, village and
phone; dates as `dd/mm/yyyy` and ISO, plus `31/11/2026` and `2026-02-30`;
phones with spaces, with `+44`, with `+44 (0)`, with the leading 0 lost
(`7700900104`) and too short; region variants (`north `, `NORTH`, `Nrth`,
`Nroth`) and one East and one South row; household sizes `four`, `-1` and
blank; one exact duplicate row; one row with an extra field; a name with
spaces around it; a village starting with `-`; notes with commas, doubled
quotes, a line break, a drama-range phone number and `=1+1`; accented names
and villages. Timestamps use the ISO `T` form, since a space there would join
date and time into a number the phone rule reads as dialable.

---

### DEV-004 — Prompts

`Status`: `DONE` `Depends On`: `DEV-002` `Acceptance`:
`AC-014, AC-015, AC-016, AC-017`

**Goal**

Give each kind of model call one fixed prompt.

**Affected Area**

`prompts/standin-rules.md`, `standin.md`, `standin-check.md`,
`spec-audit.md`, `judge-checks.md`, `judge-rubric.md`, `judge-pair.md`,
`judge-guess.md`, and their JSON schemas in `lib/config.mjs` or beside the
code that uses them.

**Expected Outcome**

Templates with exactly the design's placeholders. The stand-in rules appear
once and both stand-in prompts include them. The stand-in prompt asks for one
of `reply`, `new_session`, `next_request` or `stalled` with a one-line reason,
and a `new_session` text copied exactly from the agent's message. The rule
check and spec audit prompts ask the design's questions and return the
design's structured outputs.

**Self-Check**

`lh2 selftest` fills every template with sample values, checks that no unused
or missing placeholder remains, and checks that no prompt that reaches the
stand-in holds text from `checklist.md` or `rubric.md`.

Evidence (21 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`):

- `node --check` passed on `lib/prompts.mjs`, `lib/config.mjs`,
  `test/cases/prompts.mjs` and `test/selftest.mjs`.
- `lh2 selftest`: exit 0, "60 passed, 0 failed". The 26 new checks cover:
  each template's placeholders equal the design's list; every prompt fills
  with sample values and keeps each one; the five numbered rules appear once
  in `standin.md` and `standin-check.md` and in no other prompt; rendering
  refuses passed-in rules, a missing, unused or non-text value and an unknown
  prompt; the stand-in prompt for each part and the rule-check prompt, filled
  from the real project files, hold no check ID, question, source or
  reference, no rubric ID, name, level or intro, and neither word "checklist"
  nor "rubric"; each schema takes a good answer and survives a JSON round
  trip; 18 bad answers are refused with the expected problem; an unknown
  schema keyword is refused; the guess lists only the offered versions, and
  the descriptions name no blinded folder or file.
- Mutation check: a check question appended to `standin.md` made the leak
  check fail ("59 passed, 1 failed"); the file was restored and `cmp` matches
  the backup.

**Implementation Notes**

`lib/prompts.mjs` holds each prompt's file, placeholders and answer schema,
`renderPrompt()` (which adds the stand-in rules itself, so callers cannot
pass other rules), `renderVersions()` and `checkShape()`. `checkShape()`
checks shape only, with the same keywords the schemas use; callers check
meaning, such as which IDs a list covers and the stand-in action rules in the
design. The schemas use only `type`, `properties`, `required`,
`additionalProperties`, `enum`, `items`, `minItems`, `minLength` and
`pattern`. Claude Code 2.1.319 validates `--json-schema` as a full JSON Schema
(its "is not a valid JSON Schema" error), so these are safe.

Local wording choices: rule 2 picks the first option when the agent
recommends none; rule 1 answers several questions one by one; the stand-in
rules name no version, so one prompt serves A, B and C, and the driver's
checks (DEV-007) enforce what only A and C allow. The rule check is told that
a reply may use only facts from its own part and earlier ones, matching the
answers each stand-in call gets. Reasons and `why` lines must be one line by
schema pattern. A rubric citation may be a line range, such as
`README.md:3-9`. The version descriptions for the blinding guess live in
`lib/config.mjs` as `VERSIONS`.

---

### DEV-005 — Study image

`Status`: `DONE` `Depends On`: `DEV-001` `Acceptance`: `AC-018, AC-019`

**Goal**

Define the one image that agent, stranger, judge and one-shot sessions run in.

**Affected Area**

`image/Dockerfile`; image, PostgreSQL and `uv` tags in `lib/config.mjs`.

**Expected Outcome**

A Dockerfile on the pinned `node:22-bookworm-slim` digest with Git, CA
certificates, `procps`, Python 3 with `venv`, `pip` and headers, a C compiler,
`libpq-dev`, the PostgreSQL client, a pinned `uv`, Claude Code `2.1.319`,
`pnpm@10.34.5`, the environment settings, user `runner` (uid 1001) owning
`/work` and an empty `/home/runner/.claude`, and the system Git identity. A
top comment records why `2.1.319` is pinned. `lib/config.mjs` names the image
tag `lh2-study:claude-2.1.319` and an exact PostgreSQL 18 tag.

**Self-Check**

Cannot be run here: building it is a Docker step the owner runs (the README's
image build, DEV-014). Check by reading, and in `lh2 selftest` check that the
Dockerfile pins every version and names nothing from STANDARDS.

**Implementation Notes**

The exact PostgreSQL 18 and `uv` tags come from their public registries' tag
lists (a read-only lookup, no download). If those hosts are blocked, I ask
before choosing another source.

Evidence (21 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`):

- Tag lookups, read-only: Docker Hub's tag list for `postgres` shows `18.7`
  as the newest 18 release (19 Dec 2026); the `18.7-bookworm` tag's index
  digest is `sha256:d010eedf…13fcbc0`. GitHub's release list for
  `astral-sh/uv` shows `0.14.0` (17 Dec) and `0.13.17` (16 Dec); ghcr.io
  serves `uv:0.13.17` with index digest `sha256:83780471…dd64fe9`. The npm
  registry answers 200 for `@anthropic-ai/claude-code@2.1.319` and
  `pnpm@10.34.5`.
- `node --check` passed on `lib/config.mjs`, `test/cases/image.mjs` and
  `test/selftest.mjs`.
- `lh2 selftest`: exit 0, "65 passed, 0 failed". The 5 new checks read
  `image/Dockerfile`: both stages are digest-pinned and equal `UV_IMAGE` and
  `BASE_IMAGE`; the PostgreSQL image is an exact 18 release pinned by digest;
  Claude Code and pnpm are installed at exact versions; every needed package
  and the `uv` copy are present; the settings, `runner` (uid 1001), its
  owned folders, the system Git identity and no `USER` line match the design;
  the image folder holds only the Dockerfile, no `ADD` or other `COPY`, and
  no framework name, framework path or key value.
- Mutation check: changing the Claude Code version in the Dockerfile to
  `2.1.283` failed the version check ("64 passed, 1 failed"); the file was
  restored and `cmp` matches the backup.
- Not run here: `docker build`, which the owner runs (README, DEV-014).

Implementation notes: `uv` is `0.13.17`, the last patch of the release line
before `0.14.0`, which was 4 days old. PostgreSQL is `18.7-bookworm`, on the
same Debian release as the study image. The PostgreSQL client is Debian's
version 15, which connects to the 18 server; the base digest fixes the Debian
release that apt packages come from, and the packages themselves are not
pinned one by one. The Dockerfile has no `USER` line, so the main process
stays root as the design requires; sessions use `docker exec -u runner`. The
pins also live in `lib/config.mjs` (`IMAGE`, `BASE_IMAGE`, `UV_IMAGE`,
`PNPM_VERSION`, `CLAUDE_CODE_VERSION`, `POSTGRES_IMAGE`, `RUNNER`), and the
self-test keeps the two in step.

---

### DEV-006 — Environment seam

`Status`: `DONE` `Depends On`: `DEV-001, DEV-005` `Acceptance`:
`AC-020, AC-021, AC-022, AC-023, AC-024, AC-026, AC-063`

**Goal**

Put every Docker and Claude Code call behind one `env` object with a Docker
version and a local test version, and run each session as one long-lived
process.

**Affected Area**

`lib/claude.mjs` (command builders, long-lived session, one-shot call, event
reader, session metrics), `lib/docker-env.mjs`, `lib/redact.mjs`,
`test/local-env.mjs`, `test/fake-claude.mjs`, recorded scenarios under
`test/scenarios/`.

**Expected Outcome**

`lib/claude.mjs` is the only place that builds Claude Code commands, each with
the base flags and no budget flag. A session writes one JSON line per message
to one process and ends a turn at a `result` event. `lib/docker-env.mjs`
builds volume, network, PostgreSQL, agent and throwaway container commands
with neutral names from the run token, the labels, the agent's exact mounts,
no Docker socket, and `-e ANTHROPIC_API_KEY` by name only. `lib/redact.mjs`
removes the key's value from any text written under `results/`. The local env
maps containers and volumes to temporary folders and runs the fake `claude`.

**Self-Check**

`lh2 selftest`: captured command lines show the base flags, no budget flag,
the key by name only, `runner` for sessions, the agent's mounts and the
labels; a fake session reports the same process ID on every turn; redaction
removes a fake key.

**Implementation Notes**

From the pinned `2.1.319` program, settle whether a long-lived process's
`result` events report cost and tokens per turn or as running totals, and
state the evidence in a comment.

Settled: running totals. In the 2.1.319 program, a `result` event's
`total_cost_usd` is `costLedger.totalCostUSD()` and its `modelUsage` is
`costLedger.modelUsage()`; the ledger belongs to the process. Its `usage`
covers the turn (the ledger also has `usageSinceLastResult()`, and results
may carry `model_usage_since_last_result`). So a session's cost and tokens
come from its last result, and the sum of the turns' `usage` is kept beside
them as a cross-check for the smoke run. The evidence is in a comment at the
top of `lib/claude.mjs`.

Evidence (21 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`):

- `node --check` passed on `lib/claude.mjs`, `lib/docker-env.mjs`,
  `lib/redact.mjs`, `lib/config.mjs`, `test/local-env.mjs`,
  `test/fake-claude.mjs`, `test/cases/seam.mjs` and `test/selftest.mjs`.
- `lh2 selftest`: exit 0, "77 passed, 0 failed", in about 1 s. The 12 new
  checks cover:
  - every Claude Code command: `claude -p`, then the base flags written out
    literally, no budget, turn or time flag, and a flag after
    `--disallowedTools`'s values; the session, one-shot, judge and model
    check flags;
  - captured Docker command lines, with a fake key in this process only: no
    command holds the key or a Docker socket; every created object is
    labeled; names are `lh2-<token>-agent|db`; the agent mounts exactly the
    work volume, plus the sample read-only only when asked, gets the key by
    name and `DATABASE_URL`, runs with `--init` as root, `sleep infinity`;
    the database has alias `db` on the run's network; sessions run as
    `runner` in `/work` with `HOME=/home/runner`; one-shot calls run as
    `runner` in `/tmp` with no volume; copies read the source read-only;
  - a failed Docker command fails with its message, removing what is gone
    does not fail, and a commit with nothing to commit returns false;
  - through the local env and the fake: one process (one process ID) takes
    all three turns; a background job started in turn 1 is alive in turn 2;
    an empty result text falls back to the assistant text; metrics give 3
    turns, cost 0.03 from the running totals, tokens equal to the summed turn
    usage, and a cost that never falls; a line the fake printed with the key
    reaches the session file as `[REDACTED_API_KEY]`; the reset kills the
    background job and empties `~/.claude` and `~/.claude.json`;
  - a process that does not exit on close is reported (`close` returns null
    after its grace time) and the reset ends it;
  - `/scoper ...` in a workspace with the skill shows it loaded, and another
    role does not;
  - an early exit rejects the wait, an error result is counted, and a turn
    the process starts unasked makes the session busy until its result;
  - one-shot calls: the structured answer is read with its cost; a missing
    answer, an error result and unreadable output each fail, the last with
    its output in the error record; the model check call works; every call
    runs outside the workspace;
  - the fake refuses a missing base flag, a budget flag, a prompt on the
    command line, `--disallowedTools` at the end, and a lower effort;
  - redaction in text and in written JSON and line files, not for a short
    value or an empty key;
  - the scan cleans a key from a file in place and reports it, finds a key a
    session committed, and the commit uses the fixed author, skips a
    refusing hook, and returns false when nothing changed.
- Mutation checks: adding a Docker socket mount to the agent command failed
  2 checks; dropping `--strict-mcp-config` from the base flags failed 5
  session and one-shot checks through the fake. Both files were restored and
  `cmp` matches the backups. The literal base-flag check was then added, so
  that change now also fails the command check.
- First run hung: the fake's background `sleep` kept the fake's own event
  loop alive after its input closed. Fixed with `unref()` in the fake; the
  stopped run's four temporary folders were removed, and later runs leave
  none.

Implementation notes:

- The env's methods are listed at the top of `lib/docker-env.mjs`. Later
  steps add workspace setup and judge sessions to both envs.
- `ClaudeSession.close(graceMs)` waits at most `graceMs` (default 60 s) and
  returns null when the process is still running, so the driver can stop the
  runner's processes and then wait for the exit, rather than hang when
  Claude Code waits on a background job.
- The reset also removes `~/.claude.json`, Claude Code's global config file,
  which sits beside `~/.claude`; it applies D4 to everything Claude Code
  keeps in the home folder.
- The key scan is a Perl script (Debian's `perl-base` is always in the image)
  that reads the key from the container's environment, so the value is never
  on any command line, inside or outside the container. It rewrites files in
  place, keeping owner and mode, and checks every Git object, packed or
  loose, for the key.
- `GIT_ENV` and `COMMIT_SCRIPT` are copied from the first study's
  `operator/docker-env.mjs`, as their comments say.
- The database password is random per container and is on the `docker run`
  command line; it is not the API key and never leaves the attempt.
- A role skill counts as loaded when the init event lists it and a replayed
  user event names its command, or the model calls the Skill tool for it
  (corrected 22 Dec 2026; see Plan Notes).
  The README asks the owner to confirm this in the smoke run.

---

### DEV-007 — Stand-in

`Status`: `DONE` `Depends On`: `DEV-004, DEV-006` `Acceptance`:
`AC-014, AC-015`

**Goal**

Ask the stand-in for an action and accept it only when it passes the driver's
checks.

**Affected Area**

`lib/standin.mjs`.

**Expected Outcome**

The stand-in prompt is built only from the rules, answer sheet sections 1 to
`k` (all four for the stranger test), the request, the agent's last message and
the "Continue." count. Each action is checked as the design lists. An invalid
action is asked again at most 2 more times, each invalid answer is recorded,
and then the call fails. A fourth "Continue." in a row becomes `stalled` with
the reason `driver: fourth Continue.`.

**Self-Check**

`lh2 selftest` with recorded stand-in outputs: each valid action, each invalid
shape, a `new_session` command not in the agent's message, `next_request`
before sign-off, `next_request` when the only sign-off shown carries the
starting cycle ID (or no cycle ID), `STATE.md` fields wrapped onto the next
line, the retry limit, and the "Continue." cap.

Evidence (21 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`):

- `node --check` passed on `lib/standin.mjs`, `lib/docker-env.mjs`,
  `test/local-env.mjs`, `test/helpers.mjs`, `test/cases/seam.mjs` and
  `test/cases/standin.mjs`.
- `lh2 selftest`: exit 0, "87 passed, 0 failed", in about 2 s. The 10 new
  checks cover:
  - the prompt for milestone 2: the rules, the answers for milestones 1 and 2
    and none for milestone 3, only its own request, the last message inside
    `<agent_message>`, and the count; the stranger test's prompt holds all
    four answer sections and its request;
  - each valid action through the local env and the fake: `reply` with its
    reason, text, 1 call, cost 0.02 and tokens; `new_session` whose command
    differs from the message only in white space; `next_request` once the
    workspace's STATE.md says `SIGNED_OFF`; `stalled`; every call is a
    one-shot on `claude-opus-5-5` with the action schema;
  - an answer of the wrong shape (unknown action, extra field, two-line
    reason, number for text): recorded with one problem line naming all four
    faults, then asked again with exactly the first prompt plus that line;
    calls, cost and tokens are summed;
  - a `new_session` command not in the last message, one without `/`, and one
    naming no role (`/deployer`): three invalid answers fail with all three
    recorded, 3 calls and cost 0.06; the fourth recorded answer is never
    asked for, and each retry adds only the latest problem;
  - version B: `new_session` is refused, and `next_request` is accepted
    without reading the workflow state;
  - versions A and C: `next_request` is refused when STATE.md is missing,
    says `TESTING`, or names the state without the STATE.md form, and
    accepted with `SIGNED_OFF`; the same through the env with a workspace
    still testing and one with no STATE.md;
  - an empty reply is invalid; `stalled` with empty text is valid;
  - a `Continue.` reply with 3 already sent becomes `stalled` with
    `driver: fourth Continue.` and keeps the stand-in's answer; a third (with
    white space around it) counts up to 3; other text is not capped and
    resets the count, as does any other action;
  - a call with no structured output, or an error result, fails at once
    after one call;
  - reading a workspace file in the local env: its text; null for a missing
    file, a missing folder, a folder, a link to a file outside, and a path up
    and out; the text through a link inside. In the Docker env, the captured
    command runs the same script as `runner` in `/work` in the agent
    container; exit 3 gives null and another failure fails with its message.
- Mutation check: each change below, made one at a time to
  `lib/standin.mjs`, failed exactly 1 check, and the file was restored (`cmp`
  matched the backup): no last-message check for `new_session`, 3 retries
  instead of 2, the cap at more than 3 instead of 3, no sign-off check, a
  handoff allowed in version B, and every earlier problem in the retry line.
- `node .standards/bin/check.mjs`: "STANDARDS check passed."
- No Docker command and no paid call were run.

Rerun evidence for recovery frame 1
(`.standards/docs/reviews/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3/implementation.md#F-001`),
21 Dec 2026, repository root,
`EVAL_ENV_FILE=/dev/null`, no API key:

- `lib/standin.mjs`: `next_request` in a version A or C milestone now needs
  `WorkflowState` `SIGNED_OFF` and a cycle ID that is set, is not `UNSET`, and
  differs from `startCycleId`, a new option of `actionProblems` and
  `askStandin`. Problem lines: a sign-off with the starting cycle ID says "the
  sign-off shown belongs to the earlier request, and this request's work is
  not signed off yet"; a sign-off with a missing, empty or `UNSET` ID says it
  shows `SIGNED_OFF` with no cycle ID. A new `cycleId(text)` reads the first
  `Id` field in the `## Active Work` section (to the next `## ` heading). Both
  it and `workflowState` allow any white space, line breaks included, between
  a label and its value, and read an empty value as missing.
- `test/cases/standin.mjs`: the STATE.md helper now writes the shape STANDARDS
  writes, with the `Id` value wrapped onto the next line; the m2 helper passes
  the earlier milestone's cycle as `startCycleId`. The sign-off case now
  covers: missing, `TESTING` and label-only states; a new cycle accepted; the
  starting cycle refused with the earlier-request line; a missing, empty or
  `UNSET` ID refused; a milestone 1 start (`UNSET`) and a `null` start
  accepted; through the env, a workspace showing only the earlier sign-off is
  refused and asked again with that line. A new case reads fields across
  wrapped lines (the same result as a single line), takes the first `Id` in
  the section, ignores one in another section or with no section, and reads
  the `v0.15.2` brownfield template as `AUDITING` and `UNSET`.
- `test/cases/loop.mjs`: its signed-off STATE.md now carries a cycle ID, so
  milestone 1 still moves on. Until DEV-009 passes the starting cycle ID, the
  driver passes none, so the milestone 2 gap is still open there.
- `node --check` passed on the three files.
- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`:
  exit 0, "135 passed, 0 failed"; no `lh2-` folders left in `$TMPDIR`.
- Mutation check: each change below to `lib/standin.mjs`, made one at a time,
  failed 1 or 3 stand-in cases, and the file was restored (`cmp` matched):
  no start-ID comparison, no missing or `UNSET` check, a single space required
  between label and value, spaces but no line breaks allowed there, the
  section running to the end of the file, an `Id` read with no section, and
  `askStandin` not passing `startCycleId` on.
- No Docker command and no paid call were run.

Implementation notes:

- `askStandin` returns the action with everything its `actions.jsonl` line
  needs except the session, turn and last message, which the milestone loop
  (DEV-009) adds. A capped `Continue.` keeps the stand-in's own answer as
  `standinAnswer`.
- A failed call (no result, an error result, no structured output) is not an
  invalid action: it fails the attempt at once, with the call record on the
  error, as the design's attempt failures do.
- The workflow state is read through a new env method,
  `readWorkspaceFile(token, file)`, in both envs. It runs as `runner` in the
  agent container and returns null for a missing file or a path that leads
  outside `/work`. The read script is copied from the first study's
  `harness/operator/docker-env.mjs`, as its comment says.
- The self-test helpers that the seam checks defined for themselves
  (`withLocal`, `calls`, `withFakeKey`, `until`, `valuesOf`,
  `capturingDocker`) moved to `test/helpers.mjs`, so the stand-in checks use
  the same ones.

---

### DEV-008 — Workspace setup

`Status`: `DONE` `Depends On`: `DEV-001, DEV-006` `Acceptance`:
`AC-004, AC-023, AC-025`

**Goal**

Create a run and its start snapshot: STANDARDS installed from its tag for A
and C, an empty Git workspace for B.

**Affected Area**

`lib/driver.mjs` (run records, token, setup), `lh2.mjs` (`run new`,
`status`).

**Expected Outcome**

`run new <run> --version A|B|C [--smoke]` writes `results/runs/<run>/run.json`
with a random token and fills `lh2-<token>-m0`: for A or C, the tag's archive
unpacked in a setup container, its production dependencies installed, the
plan's install command run into `/work`, 25 references required for A and none
for C, then an `Initial commit`; for B, an empty `Initial commit`. No remote is
added. `status` lists runs.

**Self-Check**

`lh2 selftest`: the install command from `v0.15.2` and from
`eval/noref-0.15.2` into empty Git folders on the host gives 25 references and
none; `run new` through the local env for A, B and C gives the expected start
workspace and records.

Evidence (21 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`):

- `node --check` passed on `lh2.mjs`, `lib/driver.mjs`, `lib/docker-env.mjs`,
  `lib/git.mjs`, `framework/build-noref.mjs`, `test/local-env.mjs` and
  `test/cases/setup.mjs`.
- `lh2 selftest`: exit 0, "94 passed, 0 failed", in about 2 s. The 7 new
  checks cover:
  - the setup script from the `v0.15.2` archive and from the
    `eval/noref-0.15.2` archive into empty start folders, with the
    repository's own `node_modules`: one `Initial commit` by
    `Eval Runner <runner@example.invalid>` on `main`, no remote, nothing
    uncommitted or ignored, no framework source in the workspace, 25 tracked
    references and none, and the same roles, hooks and workflow files at
    version 0.15.2;
  - `run new` for A, B (as a smoke run) and C: the record (token, purpose,
    framework tag and commit, start snapshot `lh2-<token>-m0`, commit and
    reference count, no attempts) and the start workspace; B's is one empty
    commit with nothing but `.git`;
  - refusals: a bad name, an unknown or missing version, an existing run;
    version C given the full release fails the reference check and leaves no
    volume and no record; a missing tag fails before anything is written; a
    record whose setup was killed is set up again with its own token, and
    refused for another version or purpose;
  - the framework archive comes only from a tag at the pinned commit: none
    for B; a missing `v0.15.2` asks for `git fetch --tags`; a missing version
    C tag asks for `framework build`; tags at another commit are refused; the
    throwaway version C build gives the same archive bytes as the tag, with
    the installer and no references; the release archive has 25;
  - the captured Docker setup command: `docker run --rm -i` as root, labeled,
    only the start volume at `/work`, no key, the default network, the script
    with the expected count, the dependency command and the runner as owner,
    the archive on standard input (empty for B); a failed setup and output
    with no commit fail with their message;
  - `status` text for a finished and an unfinished run;
  - `lh2 run new` argument errors exit 2 (missing version, missing value,
    unknown option) and a bad name exits 1, before any Docker step.
- Mutation check: each change below, made one at a time, failed 1 or 2
  checks, and the file was restored (the self-test passed again after): no
  reference count check in the setup script, no empty commit for B, the key
  passed to the setup container, the record kept after a failed setup, a tag
  at any commit accepted, and framework source copied into the workspace.
- Before writing the setup, on this machine: `pnpm install --prod
  --frozen-lockfile --filter .` on the `v0.15.2` archive (pnpm 10.34.5,
  `--offline`) selected only the root package's 6 production packages and
  accepted the lockfile as frozen; the store had no copies, so the download
  is left to the setup container. The release's install command into an empty
  Git folder printed "Installed STANDARDS 0.15.2" and installed 25 references
  under `.claude/skills/`.
- `node .standards/bin/check.mjs`: "STANDARDS check passed."
- No Docker command and no paid call were run.

Implementation notes:

- The setup is one script (`SETUP_SCRIPT` in `lib/docker-env.mjs`) that both
  envs run, so the self-test runs the same steps as Docker. Only the
  dependency step differs: Docker runs `pnpm install --prod --frozen-lockfile
  --filter .` (the release's own lockfile, for its root package only; its
  `docs` and `evals` workspace packages are not needed to install it), and
  the self-test links the repository's `node_modules`.
- The setup container runs as root and gives the workspace to `runner` at the
  end, so it works whoever owns a new volume. A throwaway global Git file
  trusts the workspace during the setup; the commit uses the driver's Git
  settings.
- The reference count is the number of files tracked by the `Initial commit`
  under any `skills/*/references/`, so a reference that Git ignored would not
  count.
- `run new` reads the framework archive before it writes anything. A failed
  setup removes the start snapshot and the record. A record left by a killed
  setup (no start) is set up again with the same token when the version and
  purpose match.
- `buildNoref` takes an `inspect` callback that runs while a `--check`
  build's objects exist, so the self-test can install version C on a clone
  without the tag.
- `status` lists attempts as "part aN status"; DEV-009 fills them in.
- The owner checks in the smoke run that the setup container can download the
  release's dependencies.

---

### DEV-009 — Milestone loop and stranger test

`Status`: `DONE` `Depends On`: `DEV-003, DEV-007, DEV-008` `Acceptance`:
`AC-020, AC-021, AC-024, AC-025, AC-026, AC-027, AC-029, AC-030, AC-031, AC-032, AC-033`

**Goal**

Run one milestone attempt, or the stranger test, from the previous snapshot to
a new snapshot.

**Affected Area**

`lib/driver.mjs`, `lh2.mjs` (`run milestone`, `run stranger`, `run clean`).

**Expected Outcome**

Each attempt gets a fresh work volume, network, PostgreSQL and agent
container. The first message follows the design (`/scoper` or
`/auditor Start a STANDARD cycle.` for A and C; the request alone for B and the
stranger). Every stand-in action takes effect as designed. Each session ends
with stop, key scan, commit `Save session work` when something changed, and an
empty `~/.claude`. A `done` or `stalled` milestone gets its snapshot; a stall
ends the run. A process that exits early, an error result or a failed Docker
step fails the attempt. Ctrl-C stops and cleans up and marks the attempt
`stopped`. `--again` removes that snapshot and later ones and marks their
attempts `superseded`. Every session's events, metrics and skill-loaded flag,
and every action, are recorded and redacted.

**Self-Check**

`lh2 selftest` through the local env and fake `claude`: a version A milestone
with handoffs and sign-off, a version A milestone 2 that starts from a
signed-off snapshot (`next_request` refused until a new cycle is signed off,
then accepted), a version B milestone, the stranger test, the
"Continue." cap, invalid actions then failure, an early exit, an error result,
a commit per session, snapshots, a rerun from a snapshot and with `--again`, a
stall that ends a run, a stopped attempt, and key redaction in records and the
workspace.

Evidence (21 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`):

- `node --check` passed on `lh2.mjs`, `lib/driver.mjs`, `lib/standin.mjs`,
  `test/fake-claude.mjs`, `test/helpers.mjs`, `test/cases/loop.mjs`,
  `test/cases/setup.mjs` and `test/selftest.mjs`.
- `lh2 selftest`: exit 0, "105 passed, 0 failed", in about 13 s. The 11 new
  checks cover:
  - version A milestone 1 from a real `v0.15.2` start: `/scoper` and the
    request; a reply in the same process (same process ID); the exact
    handoff command (`/architect Design the export.`, matched against a
    message with extra spaces) in a new process; `next_request` after the
    workspace's STATE.md says `SIGNED_OFF`; both role skills loaded; two
    `Save session work` commits in the snapshot; session, action and cost
    records; containers and work volume removed; no sample in milestone 1;
  - version A milestone 2 from milestone 1's snapshot: `/auditor Start a
    STANDARD cycle.` and the request, with the sample; no commit when a
    session changed nothing;
  - version B: the request alone; a fourth `Continue.` recorded as `stalled`
    with `driver: fourth Continue.` and the stand-in's own answer; the
    stalled milestone keeps its commit and snapshot; milestone 2 is refused
    because the run ended; the stranger test runs on the final workspace with
    the stranger request alone and the sample, gets its own snapshot, and is
    refused a second time without `--again`; `status` shows the stall;
  - three invalid actions fail the attempt: the invalid answers and the error
    are recorded, no snapshot, containers removed, work volume left; the next
    attempt (a2) starts again from the start snapshot;
  - an early exit (code 3), an error result (no stand-in call) and a failed
    Docker step each fail the attempt;
  - milestone 2 is refused before milestone 1 has a snapshot; milestone 2
    starts from milestone 1's snapshot; milestone 1 without `--again` is
    refused once it has a snapshot; with `--again` the milestone 1 and 2
    attempts are marked superseded, milestone 2's snapshot is removed, and
    both run again from the new snapshots;
  - Ctrl-C during a turn stops the attempt in well under the turn's 5 s, with
    no commit and no snapshot; `run clean` removes the work volume and marks
    an attempt left `running` as failed;
  - Ctrl-C while a stand-in call is running stops at once; no action takes
    effect, and the call failing afterward does no harm;
  - the key a session printed and wrote is redacted in the session file, the
    session and action records and the run record, and removed from the
    workspace file and the snapshot's history; a key in the start snapshot's
    Git history fails the attempt with no snapshot;
  - output that arrives while the stand-in answers makes that action out of
    date: it is recorded as discarded, never sent, and the stand-in is asked
    again about the newest message;
  - refusals: milestones 2 and 3 and the stranger test for version C, the
    stranger test before milestone 3 or a stall, milestone 4, an unknown run;
    a refusal records nothing;
  - `lh2 run milestone` and `lh2 run stranger` exit 1 with no key, before
    any Docker step.
- Mutation check: each change below to `lib/driver.mjs`, made one at a time,
  failed 1 or 2 checks, and the file was restored (the self-test passed
  again after): no `/scoper`, no "Continue." count, no asking again after
  newer output, Ctrl-C waiting for the turn, no key scan, `--again` keeping
  later snapshots, no sample, error results accepted, a stall not ending the
  run, no session commit, one session for every handoff, and the work volume
  kept after a finished attempt.
- The Ctrl-C mutation also crashed the self-test after its failure: a stand-in
  call started after a stop had no failure handler. The stop helper now
  always attaches one, and no stand-in call starts after a stop. In the real
  loop the call cannot start after a stop, because the wait before it is
  already stopped; the new Ctrl-C check covers a stop during a stand-in call,
  and it passes with the old helper too. The crashed runs' 6 temporary
  folders were removed; a normal self-test run leaves none.
- `node .standards/bin/check.mjs`: "STANDARDS check passed."
- No Docker command and no paid call were run.

Rerun evidence for recovery frame 1
(`.standards/docs/reviews/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3/implementation.md#F-001`),
21 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`, no API key:

- `lib/driver.mjs`: `runAttempt` sets `handoffs` once per attempt (version A or
  C, not the stranger test). For such an attempt it reads the cycle ID from
  the work volume's `.standards/STATE.md` with `cycleId`, after the agent
  container starts and before the first session, and keeps it in the attempt
  context (`null` when the file or its `Id` is missing). Every idle point of
  every session passes it to `askStandin` as `startCycleId`. A milestone run
  again reads it again, because each attempt copies its source snapshot and
  reads it afresh. Version B and stranger attempts read nothing, as before.
- `test/cases/loop.mjs`: the version A case now runs the design's milestone 2
  scenario from milestone 1's snapshot, which shows milestone 1's cycle
  signed off. At the first idle point the stand-in's `next_request` is
  refused with "the sign-off shown belongs to the earlier request" and asked
  again; its `new_session` answer starts a session that signs off a new
  cycle; then `next_request` is accepted. The case checks the two actions and
  the recorded invalid answer, the messages, the sessions' commits (none for
  the session that changed nothing, one for the sign-off), the snapshot's
  three `Save session work` commits and its new cycle ID. Milestone 1 of the
  same case (start `UNSET`) and the version C case still move on after their
  sign-off. The header comment names the new scenario.
- `node --check` passed on `lib/driver.mjs`, `lib/standin.mjs`,
  `test/cases/loop.mjs` and `test/cases/standin.mjs`.
- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`:
  exit 0, "135 passed, 0 failed"; no `lh2-` folders left in `$TMPDIR`.
- Mutation check: each change below to `lib/driver.mjs`, made one at a time,
  failed 1 or 2 loop cases, and the file was restored (`cmp` matched): the
  starting cycle ID not passed to the stand-in, read in milestone 1 only,
  never read, and read again at each idle point instead of once before the
  first session. A first form of the last one changed only the attempt
  context after the session had copied the value, so it changed no behavior
  and passed; the form that changes the value each idle point uses failed 2
  cases.
- The workflow IDs scan over the four changed files (`AC-`, `DEV-`, `F-` and
  design decision IDs) finds nothing. The prompts and the README state no
  sign-off rule that changed, so they are unchanged.
- No Docker command and no paid call were run.

Implementation notes:

- Run records: `run.json` holds each attempt's part, number, status, reason,
  source snapshot, snapshot, start and end times, session count, and the
  agent's and the stand-in's cost. Each attempt's folder
  `<m>/a<n>/` holds `session-NN.jsonl` (every printed line), `sessions.jsonl`
  and `actions.jsonl`, all written redacted.
- A session ends as D7 says: close, then `resetRunner` (stop every runner
  process and empty `~/.claude`), scan, commit. If the process has not exited
  60 s after its input closes, the reset ends it.
- An action whose stand-in call finished after newer output arrived is
  recorded with `discarded` and never carried out (D5); the "Continue." count
  ignores it.
- A failed attempt also records the live session's line with the error, so
  its cost is counted.
- `run milestone` and `run stranger` print one short line per step (session
  start, each action's kind, the end), never message text, so the key cannot
  reach the terminal through them.
- A second Ctrl-C quits at once and tells the owner to use `run clean`.
- The fake's one-shot answers take an optional `delayMs`, to test output that
  arrives while the stand-in answers.
- On a failed stand-in call, `askStandin` now attaches the calls before it
  and the failed call's own record to the error.
- The `--again` rule above ("marks their attempts `superseded`") is replaced
  by DEV-015: `--again` marks only `done` and `stalled` attempts
  `superseded`.

---

### DEV-010 — Spec audit, rule check and model check

`Status`: `DONE` `Depends On`: `DEV-004, DEV-006, DEV-009, DEV-015`
`Acceptance`: `AC-016, AC-017, AC-019, AC-048`

**Goal**

Run the three one-shot checks and refuse any invalid structured output.

**Affected Area**

`lib/checks.mjs`, `lh2.mjs` (`spec-audit`, `rule-check <run>`,
`models check`).

**Expected Outcome**

`spec-audit` writes `results/spec-audit.json`, prints every check that is not
`stated: no` and `inferable: yes`, and exits 1 when there is one.
`rule-check <run>` sends every action of the run's current attempts, numbered
`<m>/a<n>/<turn>`, and writes `rule-check.json` with the attempts it read.
The current attempts come from the driver's one definition (design D17): every
attempt that `--again` has not replaced, whatever its status, so a current
failed or stopped attempt is read and a replaced one is not.
`models check` passes only on the design's signals. Every paid command stops
before any Docker step when `ANTHROPIC_API_KEY` is empty.

**Self-Check**

`lh2 selftest` with recorded outputs, valid and invalid, for each check, and
the empty-key refusal. Rerun for D17: the rule check cases mark replaced
attempts with `replaced`, and a mutation check shows that filtering by status
again fails a case.

Evidence (21 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`):

- `node --check` passed on `lib/checks.mjs`, `lh2.mjs`,
  `test/fake-claude.mjs` and `test/cases/checks.mjs`.
- With `ANTHROPIC_API_KEY` empty, `models check`, `spec-audit` and
  `rule-check trial` each printed "ANTHROPIC_API_KEY is empty" and exited 1.
- `lh2 selftest`: exit 0, "111 passed, 0 failed". The 6 new checks cover:
  - the spec audit sends `requests.md`, `answers.md` and `checklist.md`
    whole; an answer in reverse order is put back in checklist order; a
    stated check and an uninferable one are flagged; `spec-audit.json` is
    written;
  - the spec audit refuses an answer that misses a check, repeats one,
    names one not sent, has an answer other than yes or no, or has a
    two-line reason, and writes nothing;
  - the rule check reads only current attempts (not the superseded one),
    one call per attempt with actions on the stand-in model and the rule
    check schema, and the whole answer sheet; it leaves out an out-of-date
    action and a failed stand-in call, keeping line numbers as references
    (`m1/a2/1`, `m1/a2/4`, `m1/a2/5`); it shows a fourth "Continue." as the
    stand-in's own reply; it makes no call for an attempt with no actions;
    `rule-check.json` records the attempts and action counts it read, the
    violations, and each call's cost;
  - the rule check refuses a violation for an action not sent and a rule
    number other than 1 to 5, writes nothing, and refuses a run with an
    attempt still marked running;
  - the model check passes both models on a good result; it fails an error
    result, a nonzero exit, a result that names another model, an
    `unrecognized_model` line on standard error, a cost of 0, and output with
    no result; `models-check.json` is written;
  - `models check`, `spec-audit` and `rule-check` exit 1 with no key.
- Mutation check: each change below to `lib/checks.mjs`, made one at a time,
  failed exactly 1 check, and the file was restored (the self-test passed
  again after): a missing check accepted, "fair" as either answer, out-of-date
  actions sent, the driver's stall shown in place of the stand-in's reply,
  superseded attempts read, violation references not checked,
  `unrecognized_model` ignored, a zero cost accepted, and the exit code
  ignored.
- `node .standards/bin/check.mjs`: "STANDARDS check passed."
- No Docker command and no paid call were run.

Rerun evidence for D17 (21 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`,
no API key):

- `lib/checks.mjs` imports `currentAttempts` from `lib/driver.mjs` and reads
  that list in place of its own status filter; its comment says a current
  failed or stopped attempt is read. No other line of the rule check changed.
- `test/cases/checks.mjs`: the run helper writes `replaced: false` unless a
  case says `replaced: true`; the two superseded fixtures say it. The first
  rule check case gains a failed `m2 a1` that `--again` replaced, with its own
  reply and message, and the current failed attempt becomes `m2 a2`: the read
  list, the calls and the second prompt now name `m2/a2`, and neither prompt
  holds `m2/a1`, the replaced reply or its message.
- Self-test: "140 passed, 0 failed" (see DEV-015's rerun evidence).
- Mutation check: the rule check reading `status !== 'superseded'` again
  gives "138 passed, 2 failed": this rule check case and the loop case for
  failed and stopped attempts after `--again`. The file was restored (`cmp`
  matches the saved copy).

Implementation notes:

- A rule check reference is `<part>/a<number>/<line>`, where `<line>` is the
  action's line in the attempt's `actions.jsonl`: an action's turn number
  restarts in each session, so it is not unique within an attempt.
- The rule check makes one call per attempt, each with the whole answer
  sheet (the prompt says which sections a part may use), so a long run never
  needs one very large prompt.
- An answer that breaks its schema or does not cover exactly what was sent
  is refused with every problem listed, and nothing is written. The owner
  runs the command again.
- The model check sends "Reply with the word OK." to each model. The reasons
  2.1.319 is expected to recognize both models are in the comment at the top
  of `image/Dockerfile` (DEV-005).
- The fake's model check takes per-model options (cost, another model in the
  usage, an error, standard error text, an exit code) from the scenario.

---

### DEV-011 — Judging

`Status`: `DONE` `Depends On`: `DEV-003, DEV-004, DEV-006, DEV-009`
`Acceptance`: `AC-034, AC-035, AC-036, AC-037, AC-038, AC-039, AC-040`

**Goal**

Build blinded judge copies, run every judge session the stages need, and merge
the results.

**Affected Area**

`lib/judge.mjs`, `lh2.mjs` (`judge prepare|checks|rubric|pairs|guess`).

**Expected Outcome**

`judge prepare` refuses a stage with an unfinished run and builds one judge
copy per judged workspace: one fixed-author commit per milestone (and the
stranger), blinded paths removed at any depth, key scan, random name, and
`results/judging/names.json`. Each judge session gets its own network,
PostgreSQL and container, copies its input into a writable folder, and saves
one file per judgment; finished judgments are skipped and `--jobs <n>` runs
several at once. Merges follow the design: checks pass only when both pass,
rubric takes the lower level, pairs count only when both orders agree, and
every disagreement is kept. `judge guess` refuses until all other judgments of
its stage exist.

**Self-Check**

`lh2 selftest`: judge copies (commits per milestone, no blinded path, random
names), checks and rubric merges, pair order rules, skip of finished
judgments, and the guess gate, all with recorded judge outputs.

Evidence (21 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`):

- With `ANTHROPIC_API_KEY` empty, `judge prepare --stage 1` printed
  "ANTHROPIC_API_KEY is empty" and exited 1. With a dummy key and no runs,
  `judge prepare --stage 1`, `judge checks --stage 2 --jobs 3` and
  `judge guess --stage 1` each exited 1 with "stage N has no study runs"
  before any Docker step. `--stage 3` and `--jobs 0` print the usage.
- `lh2 selftest`: exit 0, "121 passed, 0 failed", about 28 s. The 10 new
  checks cover:
  - judge copies of a version A run's milestone 2, 3 and stranger
    workspaces: commits `Milestone 1` to `Milestone 3` and
    `Stranger request` with the fixed author and date; one branch, `main`,
    checked out; each commit's files equal the snapshot's tracked files
    minus every blinded path (`.standards/`, `.claude/`, `.agents/`,
    `AGENTS.md`, `CLAUDE.md`, nested ones too); the ignored `.env` never
    copied; a committed key cleaned in every commit and recorded in
    `names.json`; no object holds the key, a driver commit message, the
    driver's author, the run name or the token; names are 12 random hex
    characters;
  - a stalled run's milestone 2 and 3 copies repeat its final workspace;
    a second prepare keeps every copy; a copy whose volume is gone is made
    again under its own name; after milestone 3 and the stranger test run
    again, the stale copies and volumes are removed and new names made;
  - `judge prepare` refuses a stage while a study run's latest attempt is
    failed or stopped, or a workspace is missing, naming those runs and
    making nothing; smoke runs and version C (in stage 2) are left out;
  - stage 1 through the fake judge: 8 checks, 8 rubric, 4 pair and 4 guess
    judgments, each in its own session working in `/judge/workspace` (or
    `/judge` with `first/` and `second/` for a pair); prompts hold the
    milestone 1 checks (ID and question only) and requests, no answers for
    checks, the milestone 1 answers and the rubric without its title for
    rubric and pairs, and no run or copy name; each A run meets each C run
    in both orders; the guesses offer A, B and C; finished judgments are
    skipped with no new session; the guesses are refused until every other
    judgment of the stage exists;
  - stage 2: the milestone 2, milestone 3 and stranger workspaces are each
    judged on their own checks (the stranger ones alone), the rubric,
    pairs and guesses use milestone 3 workspaces, and a guess naming C is
    refused and asked again;
  - a failed session, an exit with no result, a missing structured output
    and an answer with a check not sent each fail, write `<k>.failed.json`
    (with the answer and every problem, redacted) and no result; the next
    run judges them; results and transcripts are redacted;
  - a step refuses workspaces with no judge copy of their current
    snapshots;
  - merges with recorded outputs: checks pass only when both pass, with the
    pass rate and disagreements; the rubric takes the lower level; a pair
    verdict counts only when both orders name the same version, else a tie;
  - captured Docker command lines: the copy build has no network, mounts
    snapshots read-only and the copy volume, and passes the key by name; a
    judge session has its own labeled network, database (alias `db`) and
    container with random names, mounts only the copies read-only and the
    sample, passes the key by name, copies the input as root, runs `claude`
    as the runner in `/judge` or `/judge/workspace`, and removes all three
    objects, also when its start fails; no results path or `names.json`
    reaches a container;
  - the copy script refuses a folder that is not empty, and a copy whose
    history still holds the key fails.
- Mutation check: each change below, made one at a time, failed at least 1
  judge check, and the file was restored (the judge checks passed again
  after): blinded paths kept, the tree key scan skipped, the driver's author
  on copies, checks merged with "or", the rubric's higher level, the pair's
  second order unmapped, no guess gate, finished judgments judged again, a
  pair judged in one order, the stranger judged on every check, no final
  workspace after a stall, stale copies kept, failed attempts ignored,
  copies mounted writable, no cleanup when a session fails to start,
  invalid answers saved, and the guess not limited to the offered versions.
  The stranger mutation first passed, because the check worked out the
  expected IDs with the code under test; the check now works them out on
  its own and fails it.
- `node .standards/bin/check.mjs`: "STANDARDS check passed."
- No Docker command and no paid call were run.

Implementation notes:

- A judge copy is built in a throwaway container with no network: for each
  commit, a fresh `git clone` of the snapshot checked out at its `HEAD`, so
  only tracked files come through as a fresh clone shows them (D10), and
  the snapshot's own Git settings, attributes for `git archive` and history
  never reach the copy. The copy's `.git` holds only its own commits.
- `judge prepare` needs the key, for the key scan only; it calls no model.
- A judgment's target is its judge copy's name (two names for a pair), and
  `names.json` records the snapshot attempts each copy came from. A copy
  made from snapshots that were since run again is removed and made again
  under a new name, so a judgment of an old snapshot never counts. Its
  judgment files stay on disk, unused.
- Pair judgment 1 shows the A run's copy first; judgment 2 shows it second.
- A failed judgment writes `<k>.failed.json`; a later success removes it.
  The judge steps go on past a failed judgment and exit 1 at the end.
- The fake judge answers by kind (checks, rubric, pair, guess), from a list
  per kind or, when the list is used up, with a valid answer built from the
  prompt.
- `lib/driver.mjs` now exports `doneAttempt`, `latestAttempt`, `MILESTONES`
  and `ORDER`, and `lib/checks.mjs` exports `coverage`, for the judge steps.


---

### DEV-012 — Summary

`Status`: `DONE` `Depends On`: `DEV-010, DEV-011, DEV-015` `Acceptance`:
`AC-041, AC-042, AC-043, AC-044, AC-045, AC-046, AC-047, AC-048`

**Goal**

Apply the plan's fixed decision rules to the saved results.

**Affected Area**

`lib/summary.mjs`, `lh2.mjs` (`summary`).

**Expected Outcome**

`summary` reads only `results/` and writes `results/summary.md` and
`results/summary.json`: pass rates by version, side-by-side wins, both
decision rules exactly as the design states them, difficulty after stage 1,
the not-blind mark, "no clear difference" with where each version lost points,
effort per version and milestone, every disagreement, and the left-out runs
with their reasons. A rule with missing results is "not yet judged".

**Self-Check**

`lh2 selftest` on recorded results: each rule holding and not holding,
difficulty too easy and too hard, not blind, left-out runs, and not yet
judged. Rerun for D17: the coverage test compares the rule check with the
driver's current attempts, so a replaced failed attempt is not expected in it,
and a mutation check shows that filtering by status again fails a case.

Evidence (21 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`):

- `lh2 selftest`: exit 0, "129 passed, 0 failed". The 8 new checks build
  recorded results straight into a temporary results folder (run records,
  rule checks, `names.json` and judgments) and cover:
  - a full study (A passes everything; B fails 2 of 15 at milestone 1, 6 of
    35 at milestone 3 and 1 of 4 stranger checks; C fails 3 of 13 reference
    checks; each stage's pairs A 5, other 1, tie 3; 11 of 15 guesses right):
    both rules hold with the values "23.1 points", "17.1 points against 13.3
    points" and "B 75.0%, A 100.0%"; the references rule comes first; no
    "where each version lost points";
  - the references rule not holding on a 15.4-point lead, on A winning 4
    pairs, and on C winning 2, with every failed check by tag and milestone
    and how many runs failed it;
  - the long-projects rule not holding when the lead shrinks, when the lead
    stays equal (13.3 points both times), when B's stranger rate is higher,
    and when B wins 2 pairs; equal stranger rates count as not higher; a lead
    of exactly 10 points that comes out a hair under 0.1 in floating point
    still holds;
  - difficulty: too easy at 93.3% in every B run, not too easy with one B run
    at 86.7%, too hard at 13.3% in every run, and not too hard with one run
    at exactly 20%;
  - not blind at 12 of 15 (80%), with "(not blind)" on the rubric and
    side-by-side sections; a missing guess leaves blinding "not yet judged";
  - left out and named: a smoke run, a missing rule check, a rule check that
    does not cover the current attempts, and a stand-in that added to the
    answer sheet; a violation that adds nothing keeps the run; the 5 stage 1
    pairs with a left-out run dropped and counted; means over the remaining
    runs;
  - not yet judged: a missing check judgment and a missing pair order, each
    named under "Still to judge", with "So far" in place of a verdict; a
    stage 1 alone (no C runs, no stage 2 judgments) leaves both rules and
    blinding not yet judged and judges difficulty;
  - effort per version and milestone (per run and mean: agent cost, tokens,
    wall time, sessions, stand-in cost), the cost of a failed attempt counted
    apart, the judge cost of every saved judgment ($67.50 for 135 at $0.50),
    every check, rubric and pair disagreement, and both files written.
- Mutation check: each of 31 changes below, made one at a time, failed at
  least 1 summary check, and the file was restored (the summary checks
  passed again after): each threshold moved (reference lead 25 and 15
  points, 4 wins, 2 losses, long lead 12 points, too easy 95%, not blind
  85%), no tolerance on thresholds, lead growth not strict, lead growth
  unchecked, the stranger condition made strict or dropped, too easy on any
  B run, too hard at 20%, too hard on B runs only, a missing guess ignored,
  smoke runs kept, a missing or stale rule check kept, violations that add
  ignored, every violation leaving a run out, no dropped pairs, missing
  results ignored, missing pairs ignored, no C runs not named, the reference
  rate over all checks, the rules swapped, "where each version lost points"
  always shown, guesses left out of the judge cost, failed attempts left out
  of the effort, and verdicts shown for a rule not judged yet. The first
  pass left two alive (no tolerance and lead growth not strict); the equal
  lead and float-edge cases now catch them.
- `lh2 summary` with no results folder: exit 0; prints all four lines as
  "not yet judged" and writes `results/summary.md` and `summary.json`
  (removed after).
- `node .standards/bin/check.mjs`: "STANDARDS check passed."
- No Docker command and no paid call were run.

Implementation notes:

- The summary reads only `results/`; it starts no process and calls no
  model. Thresholds have a 1e-9 tolerance, so a lead of exactly 10 or 20
  points, or 80% right guesses, counts as reached; "larger" and "higher"
  need more than the tolerance.
- A run's rule check covers its current attempts when the attempts it read
  equal the run's current attempts from the driver's one definition (design
  D17: not replaced by `--again`). Before the D17 rerun this read "not
  superseded".
- Rerun evidence for D17 (21 Dec 2026, repository root,
  `EVAL_ENV_FILE=/dev/null`, no API key): `lib/summary.mjs` imports
  `currentAttempts` and the coverage test reads it; nothing else in the
  summary changed. In `test/cases/summary.mjs` the `Study` helper marks a
  superseded extra attempt `replaced`, any other only when a case says so,
  and writes a rule check that covers the attempts that are not replaced. The
  "rules do not change" comparison gains a stopped `m2` attempt that `--again`
  replaced: the rules, difficulty, blinding, pass rates and pairs still equal
  the plain study's, and the attempts list has 4 entries. Self-test: "140
  passed, 0 failed". Mutation check: the coverage test reading
  `status !== 'superseded'` again gives "138 passed, 2 failed" (that summary
  case and the loop case for failed and stopped attempts after `--again`);
  the file was restored (`cmp` matches).
- The stage 1 summary leaves out every run that has no rule check yet, so
  its difficulty line stays "not yet judged" until `rule-check` has run on
  the stage 1 runs. The README in DEV-014 lists those rule checks before the
  first summary; the A and B runs are checked again after stage 2.

---

### DEV-013 — Self-test completion

`Status`: `DONE` `Depends On`:
`DEV-001, DEV-002, DEV-003, DEV-004, DEV-005, DEV-006, DEV-007, DEV-008, DEV-009, DEV-010, DEV-011, DEV-012`
`Acceptance`: `AC-016, AC-049, AC-050, AC-055, AC-056`

**Goal**

Make `selftest` cover everything the design lists, with no network, Docker,
key or paid call; and make `rule-check` check each attempt only once, so the
stage 1 summary can use rule checks at no extra cost.

**Affected Area**

`test/selftest.mjs` and its scenarios; `lib/checks.mjs` (`rule-check`).

**Expected Outcome**

`rule-check <run>` keeps the saved result of each current attempt it has
already read with the same number of actions, calls the model only for the
other current attempts, and drops the results of attempts that are no longer
current. `rule-check.json` still records every current attempt it covers.
Any part of the design's self-test list not yet covered is added. A static scan
fails when a build file imports from `evals/` or
`graveyard/long_horizon_evals_v1/`, reads a `.env` file, or runs `git push` or
`git remote`. The self-test unsets `ANTHROPIC_API_KEY`, sets a fake value only
for the redaction checks, and passes.

**Self-Check**

`env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`
passes, including a rule check run twice through the stand-in claude command:
the second run makes calls only for new or changed attempts and keeps the
earlier results; `git status --short` shows no change outside the build
folder apart from this cycle's records.

Evidence (21 Dec 2026, repository root):

- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`:
  exit 0, "132 passed, 0 failed", about 29 s; no `lh2-` folders left in
  `$TMPDIR`. The 3 new checks cover:
  - the rule check run three times through the fake: the first checks m1
    a1, m2 a1 and s a1; after m2 is run again, m3 is added and s a1 gets one
    more action, the second makes calls only for m2 a2, m3 a1 and s a1, keeps
    m1 a1's saved violation and call (`reused: ["m1/a1"]`), drops m2 a1's
    violation, and its cost covers all four calls; the third, with nothing
    changed, makes no call and keeps every result;
  - the static scan of every code file of the build (Node files, the
    Dockerfile and shell scripts; not `results/`): no import from `evals/` or
    `graveyard/long_horizon_evals_v1/` (by resolved path, or by name for
    another checkout), every dynamic import naming its module, no env-file
    loader (`dotenv`, `loadEnvFile`, `--env-file`) or owner key file, no
    `.env` file named outside the tests and none read in them, and no
    `git push` or `git remote`, as a command line or as an argument in a
    list; it finds no problem;
  - the scan on planted lines: each of 18 problems is caught, and 9 forms
    the build uses (`process.env`, a `.env` fixture, reading `local.env`, a
    `.git/config` check for `[remote`, "Do not push it.", `git tag`) pass.
- Every item of the design's self-test list is covered: the list's other
  items were covered by DEV-001 to DEV-012, as their evidence records.
- Mutation check: each of 17 changes below, made one at a time, failed at
  least 1 check, and the file was restored: in the rule check, no reuse,
  reuse that ignores the action count, kept violations lost, violations of
  replaced attempts kept, kept calls lost, the saved file ignored, and
  `reused` not recorded; in the scan, `lib/` skipped, the Dockerfile
  skipped, imports unchecked, imports checked by resolved path only,
  dynamic imports of a variable allowed, env-file loaders allowed, `.env`
  names unchecked, `.env` names checked in test fixtures too, git command
  lines unchecked, and git arguments in lists unchecked. "Imports checked
  by resolved path only" first passed; the other-checkout case now catches
  it.
- `lh2 help` lists `rule-check` with "Attempts already checked keep their
  results."
- `node .standards/bin/check.mjs`: "STANDARDS check passed."
- `git status --short`: only `.standards/STATE.md` and
  `.standards/docs/development/` (the build folder is ignored).
- No Docker command and no paid call were run.

Implementation notes:

- `rule-check` prints the cost of this run's calls only, and how many
  attempts kept their results. `rule-check.json`'s `costUsd` covers every
  call behind the record, reused ones too.
- To check every attempt of a run again (for example after the rule-check
  prompt changes), remove its `rule-check.json` first.
- The scan does not read itself: it holds the patterns it looks for.

---

### DEV-014 — README

`Status`: `DONE` `Depends On`: `DEV-013` `Acceptance`:
`AC-051, AC-052, AC-053, AC-054`

**Goal**

Give the owner every command, in order, in one plain document.

**Affected Area**

`README.md`.

**Expected Outcome**

A README in US spelling and plain, short wording that lists, ready to copy:
the self-test, the version C build, the image build and PostgreSQL pull, the
model check, the spec audit, the smoke run, stage 1 and its judging, the rule
checks of the stage 1 runs, the summary, stage 2, the stranger tests, the rule
checks of every run (only new attempts are checked), stage 2 judging, the
guesses and the final summary. It says how the key reaches paid steps (typed
at the keyboard, never read from a file), how to stop a run and run a milestone
again, what to look for in the smoke run, and how to remove the study's Docker
objects by label. Every Node command starts with `EVAL_ENV_FILE=/dev/null`.

**Self-Check**

Run every README command that needs no Docker and no paid call, exactly as
written, and record the results.

Evidence (21 Dec 2026, repository root):

- Each README command that needs no Docker and no paid call, run exactly as
  written:
  - `selftest`: exit 0, "132 passed, 0 failed";
  - `framework build --check`: exit 0, "Version C builds as
    030c5201a315cbe8ce09235182323b440e3d61bd, the expected commit. Nothing was
    saved.";
  - `framework build`: exit 0, "Version C is already built:
    eval/noref-0.15.2 points to 030c5201a315cbe8ce09235182323b440e3d61bd.";
  - `status`: exit 0, "No runs yet.";
  - `summary`: exit 0, all four lines "not yet judged", and it wrote
    `results/summary.md` and `summary.json` (removed after; there was no
    `results/` folder before);
  - the usage line "Run it with no command": exit 2 with the full usage. A
    first draft named a `help` command, which does not exist; the run caught
    it and the README was corrected.
- The key line, run in zsh and in bash with a dummy value piped in: a child
  process saw a value of length 11; after `unset ANTHROPIC_API_KEY`, length 0.
- The smoke-run `jq` and `grep` filters, run on sample lines with the field
  names the driver writes (`sessions.jsonl`, `actions.jsonl`, a session
  file): each printed the expected fields. They were not run on real smoke
  records, which need Docker and paid calls.
- Not run (Docker or paid): the image build and PostgreSQL pull, `run new`,
  `run milestone`, `run stranger`, `run clean`, `models check`, `spec-audit`,
  `rule-check`, every `judge` command, `docker volume ls`, and the cleanup
  commands.
- All 79 Node commands in the README start with `EVAL_ENV_FILE=/dev/null`.
- README statements checked against the code: the stall rule and its reason
  text, session file names, the `status` text, the labels and the judge
  object names used in cleanup, and that `xargs -r` runs nothing on empty
  input on macOS.
- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`
  after the README: "132 passed, 0 failed"; no `lh2-` folders left in
  `$TMPDIR`; no `results/` folder left.
- `node .standards/bin/check.mjs`: "STANDARDS check passed."
- No Docker command and no paid call were run.

Implementation notes:

- The README runs the rule checks of the stage 1 runs before the first
  summary, as approved on 21 Dec 2026, and the guesses of both stages after
  stage 2 judging, in the design's order.
- `--jobs 3` in the judging commands is a starting point, and the README says
  it is not a measured best.

---

### DEV-015 — `--again` keeps failed and stopped attempts

`Status`: `DONE` `Depends On`: `DEV-009` `Acceptance`:
`AC-031, AC-036, AC-057`

**Goal**

Make each attempt keep how it ended, so the summary can count failed and
stopped attempts (design D15), and record separately whether it still counts
for judging and the rule check (design D17).

**Affected Area**

`lib/driver.mjs` (`supersede` and its comment; for D17 the `replaced` field,
the exported current-attempts definition and the check of `replaced` when a
record is read), `test/cases/loop.mjs` (the `--again` case and new cases),
`test/cases/judge.mjs` (its `redo` and run helpers, which copy what the driver
records), `test/cases/checks.mjs` and
`test/cases/summary.mjs` (their run helpers write `replaced`), `README.md`
(what `--again` does to attempts).

**Expected Outcome**

`run milestone ... --again` and `run stranger ... --again` still remove the
snapshot of that part and every later one, and now mark only the `done` and
`stalled` attempts of those parts `superseded`. A `failed` or `stopped`
attempt keeps its status and reason. An attempt still `running` when the next
attempt starts is marked `failed`, as before. `lh2 status` shows the kept
statuses. Rerun for D17: every attempt record has a
boolean `replaced`, `false` when the attempt starts; `--again` sets it to
`true` on every attempt of that part and of every later part, whatever the
status, and never sets it back. `lib/driver.mjs` exports the one definition of
a run's current attempts (`replaced` is `false`); the driver's own rules,
`judge prepare`'s readiness rule (through `latestAttempt`), the rule check and
the summary's coverage test all use it. Reading a `run.json` whose attempt
has no boolean `replaced` fails with an error that names the run. So after
milestone 1 done, milestone 2 failed or stopped, milestone 1 with `--again`
stalled and the stranger test done, the milestone 2 attempt keeps its status,
is not current, and `judge prepare --stage 2` judges milestones 2 and 3 on the
final workspace. A failed attempt that is still current still blocks it. The
README says that `--again` keeps failed and stopped attempts as they are, that
a replaced attempt no longer counts for judging or the rule check, and that a
failed or stopped one still counts in the summary's attempts figures.

**Self-Check**

`env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`
passes, with these cases through the local env and the fake `claude`:

- the existing `--again` case, unchanged in what it records (only done
  attempts there);
- a new case: milestone 1 done, milestone 2 failed, milestone 2 stopped, then
  `run milestone <run> 1 --again`: the record lists `m1 a1 superseded`,
  `m2 a1 failed`, `m2 a2 stopped`, `m1 a2 done`, with both reasons kept;
  milestone 2 then runs from the new milestone 1 snapshot as attempt 3.

A mutation check: `supersede` marking every attempt again fails the new case.
`node --check` on each changed file and `node .standards/bin/check.mjs`.

Rerun for D17, added cases through the local env and the fake `claude`:

- the reviewed sequence (milestone 2 stopped, then failed, then milestone 1
  with `--again` stalls): `run.json` lists both milestone 2 attempts with
  their status and `replaced: true`; `judge prepare --stage 2` goes ahead,
  and its milestone 2 and 3 copies are made from the final workspace
  (milestone 1's stalled attempt); the rule check does not read the replaced
  attempts; the summary's attempts figures still list them as stopped and
  failed;
- a failed milestone 2 attempt with no `--again` since still blocks
  `judge prepare --stage 2`;
- a `run.json` attempt without `replaced` is refused when read.

Mutation checks, one at a time: `--again` leaving failed and stopped attempts
not replaced; the current-attempts definition reading status in place of
`replaced`; a missing `replaced` accepted. Each fails at least one case.

Evidence (21 Dec 2026, repository root):

- `node --check` passed on `lib/driver.mjs`, `test/cases/loop.mjs` and
  `test/cases/judge.mjs`.
- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`:
  exit 0, "136 passed, 0 failed" (one new case). The existing `--again` case
  passes unchanged. The new case, version B through the local env and the
  fake `claude`: milestone 1 done; milestone 2 failed on an early exit
  (code 3); milestone 2 stopped by a signal aborted before it started;
  milestone 1 with `--again` gives `m1 a1 superseded`, `m2 a1 failed`,
  `m2 a2 stopped`, `m1 a2 done`, with the failure reason and the stop reason
  kept and `status` showing the same list; milestone 2 then runs as attempt 3
  from the new milestone 1 snapshot (`a.txt` is `2`).
- Mutation check: `supersede` marking every later attempt again (the status
  filter removed): "135 passed, 1 failed", the new case. The file was
  restored and `cmp` matches the saved copy.
- The `redo` helper in `test/cases/judge.mjs` now supersedes only done and
  stalled attempts, as the driver does; its cases pass unchanged.
- README, "Stop a run, and run a milestone again": `--again` marks finished
  attempts `superseded`, and failed and stopped attempts keep their status.
- No Docker command and no paid call were run.

Rerun evidence for D17 (21 Dec 2026, repository root,
`EVAL_ENV_FILE=/dev/null`, no API key):

- `lib/driver.mjs`: `readRun` refuses an attempt whose `replaced` is not
  `true` or `false`, naming the file, the attempt and its part; a new attempt
  starts with `replaced: false`; the exported `currentAttempts` (attempts not
  replaced) is the one definition, and `doneAttempt`, `latestAttempt` and
  `endedAt` read it. `supersede` became `replaceAttempts`: it marks every
  current attempt of the part and every later part `replaced`, and only the
  `done` and `stalled` ones lose their snapshot and become `superseded`.
  `lib/judge.mjs` did not change: its readiness rule already reads
  `latestAttempt`, and its SHA-256 is still `09e61bd33bd5`.
- `node --check` passed on `lib/driver.mjs`, `lib/checks.mjs`,
  `lib/summary.mjs`, `test/cases/loop.mjs`, `test/cases/judge.mjs`,
  `test/cases/checks.mjs` and `test/cases/summary.mjs`.
- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`:
  exit 0, "140 passed, 0 failed" (2 new loop cases); no `lh2-` folders left
  in `$TMPDIR`; no `results/` folder. Before the fixtures gained `replaced`,
  the same command gave "118 passed, 20 failed", each failure the new
  refusal of a record without `replaced`.
- New loop case, version B through the local env and the fake `claude`:
  milestone 1 done; milestone 2 stopped, then failed after one stand-in
  reply; `judge prepare --stage 2` refuses with "its latest milestone 2
  attempt (a2) is failed"; milestone 1 with `--again` stalls; the record is
  `m1 a1 superseded replaced`, `m2 a1 stopped replaced`,
  `m2 a2 failed replaced`, `m1 a2 stalled`, with the failure reason kept;
  milestone 2 is refused ("ended when milestone 1 stalled"); the stranger
  test runs; the current attempts are `m1 a2` and `s a1`. Then
  `judge prepare --stage 2` makes 3 copies, and the milestone 2, milestone 3
  and stranger copies come from `m1/a2` (plus `s/a1` for the stranger
  copy); `rule-check` reads `m1/a2` and `s/a1` only, in 2 calls, and no
  prompt holds the replaced reply or an `m2/` reference; the summary counts
  B's attempts as 1 failed, 1 stopped and 1 superseded, lists
  `m1 a1 superseded`, `m2 a1 stopped` and `m2 a2 failed`, and does not
  leave the run out.
- New loop case: a `run.json` attempt with no `replaced` is refused when
  read, with "run.json: attempt 1 of m1 has no "replaced" value (true or
  false)".
- The existing `--again` case now also checks that the three earlier
  attempts are replaced and the new one is not.
- `test/cases/judge.mjs`: `makeRun` and `redo` write `replaced` as the
  driver does (`redo` replaces every attempt of the part and later parts and
  supersedes the done and stalled ones); its cases pass unchanged.
- Mutation checks, one at a time, each file restored after (`cmp` matches
  the saved copy):
  - `--again` leaving failed and stopped attempts not replaced: "138
    passed, 2 failed" (the existing `--again` case and the new loop case);
  - `currentAttempts` reading `status !== 'superseded'`: "137 passed, 3
    failed" (the new loop case, the rule check case and the summary case);
  - a record without `replaced` accepted: "139 passed, 1 failed" (the new
    refusal case).
- README: `judge prepare` refuses on a latest attempt that still counts, and
  an attempt replaced by `--again` no longer counts; the rule check section
  says which attempts are current; "Run a finished milestone again" says that
  every attempt of the replaced parts no longer counts for judging or the
  rule check, that failed and stopped ones keep their status and still count
  in the summary's attempt figures, and that they no longer hold up
  `judge prepare` when the run then stalls and ends. All 79 Node commands in
  the README still start with `EVAL_ENV_FILE=/dev/null`.
- A `grep` for acceptance, design, step, finding and documentation IDs over
  the build's `.mjs`, README and Dockerfile files, `PLAN.md` aside: no lines.
- No Docker command and no paid call were run.

---

### DEV-016 — Bias-check figures in the summary

`Status`: `DONE` `Depends On`: `DEV-012, DEV-015` `Acceptance`:
`AC-057, AC-058, AC-059`

**Goal**

Add the bias-check figures of the design's **Bias-check figures** section to
both summary files, for reporting only (D16).

**Affected Area**

`lib/summary.mjs` (a `bias` part built from the same saved results, and its
Markdown section), `lib/project.mjs` (export the white-space squash the parser
uses for trigger quotes, so the summary compares quotes the same way),
`test/cases/summary.mjs` (new cases; the `Study` helper gains superseded and
stopped attempts), `README.md` (the summary's contents).

**Expected Outcome**

`lh2 summary` writes, after the hard-check pass rates, a section
"Bias-check figures" that says no rule uses them, and `summary.json` holds
them under the top-level key `bias`:

- **Attempts:** for A, B and C, the number of `failed`, `stopped` and
  `superseded` attempts in its study runs, left-out runs included and smoke
  runs and `running` attempts not counted, with 0 when there are none; then
  each of those attempts with its run, its milestone or the stranger test, its
  number, its status and, for a failed or stopped one, the first line of its
  reason. `summary.json` keeps the whole reason.
- **Checks not tagged `reference`:** for A and B, on the milestone 1, 2 and 3
  workspaces, the mean pass rate on the checks tagged `long-horizon` or
  `general`, with the number of runs and of checks.
- **Trigger source:** each check is in the `request` group (its trigger names
  `requests.md`, or its quote is in a `requests.md` section at or before its
  own part) or the `answer sheet only` group. For each version and each
  workspace it has (A and B: milestones 1 to 3 and the stranger test; C:
  milestone 1), one mean pass rate per group, with the number of runs and of
  checks. `summary.json` lists each check's group.

Rates use the included runs only. A run not judged yet is named as missing. A
group with no checks shows "no checks", never 0%. With today's checklist, that
is the stranger `request` group: the subsets are 2, 7 and 13 checks not tagged
`reference` on the milestone 1, 2 and 3 workspaces, and request against answer
sheet only is 3 and 12, 7 and 19, 13 and 22, and 0 and 4 on the milestone 1,
2, 3 and stranger workspaces. Every other part of both files, the rules, the
difficulty and the blinding check included, is unchanged.

**Self-Check**

`env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`
passes, with new summary cases on recorded results: attempts counted per
version, a left-out run's attempts counted and a smoke run's not, a `running`
attempt not counted, the first line of a reason in `summary.md` and the whole
reason in `summary.json`; the rates on checks not tagged `reference`, with the
reference checks failed so the figure stays at 100%; both trigger-source
groups, including a check whose trigger names `answers.md` while its quote is
also in a request (a project changed in the test) and the stranger group with
no checks; a run not judged yet named; and the full-study rules, difficulty and
blinding giving the same outcomes as without the figures. A mutation check:
each of these changes, one at a time, fails at least one case: smoke runs
counted, left-out runs not counted, `running` counted, the reference checks
kept in the subset, the trigger group from the named file only, the request
sections after the check's part searched, an empty group shown as 0%, and
left-out runs used in the rates. `lh2 summary` with no results folder: exit 0
and the new section with every count 0 (files removed after).
`node --check` on each changed file and `node .standards/bin/check.mjs`.

Evidence (21 Dec 2026, repository root):

- `node --check` passed on `lib/summary.mjs`, `lib/project.mjs`,
  `test/cases/summary.mjs` (and DEV-015's three files).
- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`:
  exit 0, "138 passed, 0 failed" (two new summary cases); no `lh2-` folders
  left in `$TMPDIR`; no `results/` folder. The new cases, on recorded
  results:
  - attempts: the full study plus three extra attempts in `alpha-1` (m2
    failed with a two-line reason, m2 superseded, stranger stopped), a failed
    m1 attempt in `bravo-3`, which is left out for a missing rule check, a
    `running` attempt in `charlie-1`, and a smoke run with a failed attempt:
    counts A 1, 1, 1; B 1, 0, 0; C 0, 0, 0. The list gives run, part,
    number, status and reason (none for the superseded attempt);
    `summary.md` shows only the reason's first line and no smoke run;
    `summary.json` keeps the whole reason. The section sits between the
    hard-check pass rates and the side-by-side results and says no rule uses
    it;
  - rules unchanged: the full study with and without failed, stopped and
    superseded attempts in an included run gives equal `rules`,
    `difficulty`, `blinding`, `passRates` and `pairs`;
  - rates: A passes everything, with `alpha-3`'s milestone 2 checks not
    judged; B fails every reference-tagged check and one other at
    milestone 3; a left-out B run fails everything; C fails the milestone 1
    request-group checks. Not tagged `reference`: B 100% (2 checks), 100%
    (7) and 12 of 13 (13), over 2 runs; A at milestone 2 over 2 runs with
    `alpha-3` missing. Trigger source: C 0% (3 checks) and 100% (12); the
    stranger request group `{ checks: 0, mean: null }` and "no checks" in
    the table; subset sizes 3 and 12, 7 and 19, 13 and 22, 0 and 4; each
    check's group in `summary.json`; "Still to judge: alpha-3 milestone 2
    checks.";
  - a project changed in the test: a milestone 1 check whose trigger names
    `answers.md` has its quote added to the milestone 1 request, wrapped
    over several lines, and moves to the request group; another has its
    quote added to the milestone 2 request only and stays in the
    answer-sheet-only group; no other check changes group.
- Mutation check, each change made alone, then the file restored (`cmp`
  matches the saved copy): all 13 left "137 passed, 1 failed". Smoke runs
  counted; left-out runs not counted; `running` counted; reference checks
  kept in the subset; the group from the named file only; request sections
  after the check's part searched; an empty group's rate 0; an empty group
  shown as a rate; left-out runs used in the rates; the whole reason in
  `summary.md`; quotes compared without squashing white space; a superseded
  attempt's reason kept; the subset ignored in the rates.
- `lh2 summary` with no `results/` folder: exit 0, all four lines "not yet
  judged"; `summary.md` has the new section with every count 0 and the
  subset sizes above; `summary.json` has the top-level `bias` key (both
  files removed after, as there was no `results/` folder before).
- README, "Final summary": what the bias-check figures give, that no rule
  uses them, the small subsets, and the `bias` key. All 79 Node commands
  in the README still start with `EVAL_ENV_FILE=/dev/null`.
- A `grep` for acceptance, design, step and finding IDs over the build's
  `.mjs`, README and Dockerfile files: no lines.
- No Docker command and no paid call were run.

**Implementation Notes**

- `versionRates` now calls a new `runRates` for each version, with the same
  result; the bias figures call `runRates` for one version's included runs.
- Several checks quote the same fact (M1-02 and six other milestone 1
  checks share one; M1-03's quote holds M3-08's, M1-09's holds S-04's), so
  a quote added to a request can move more than one check. The changed-project
  case picks quotes that hold no other check's quote.

---

### DEV-017 — Six stand-in rules in one wording

`Status`: `DONE` `Depends On`: `DEV-004, DEV-007, DEV-010, DEV-014`
`Acceptance`: `AC-016, AC-062, AC-064, AC-065`

**Goal**

End a request when the agent reports all its work done, with or without an offer
of more, and keep the plan's stand-in rules and the prompt's the same text
(design D19, D20, **Stand-in rules**, **Stand-in**, **Stand-in rule check**).

**Affected Area**

`prompts/standin-rules.md`, `prompts/standin.md` (the action list),
`prompts/standin-check.md`, the list under "Its rules:" in `PLAN.md`,
`lib/prompts.mjs` (six rules), `lib/standin.mjs` (the problem lines of a refused
`next_request`), `test/cases/prompts.mjs`, `test/cases/standin.mjs`,
`test/cases/loop.mjs`, `test/cases/checks.mjs`, `README.md` (what to look for in
the smoke run).

**Expected Outcome**

- `standin-rules.md` holds six rules. Rules 1, 2, 3 and 5 do not change. Rules 4
  and 6 use the design's text:
  - Rule 4: "When the agent stops without a question or a handoff and the request
    is not finished, reply "Continue." Send at most 3 replies in a row that are
    only "Continue." or only "Use your best judgment.", in any mix. When you
    would send one more, choose `stalled`."
  - Rule 6: "When the agent reports all the work on the request done and asks
    nothing about that work, choose `next_request`. Do not reply "Continue." Take
    none of the work it offers beyond the request, such as a new feature, another
    review, a push or a pull request. A message that says the work is committed
    and names nothing left to do on the request is such a report. Steps it leaves
    to you, such as a deployment, are not work left to do. When it asks you to
    sign off, to approve a commit, or anything else about the finished work,
    answer that first under rules 1 to 3, and still take none of the work it
    offers. This rule comes before rule 4 and, for work beyond the request,
    before rules 1 and 2. It covers only the whole request. It does not apply
    when the agent reports only one step or one role's part done, hands over a
    command, or says that part of the request is not done."
- The list in `PLAN.md` holds the same six rules, word for word apart from line
  breaks. So its rules 1, 2, 3 and 5 take the prompt's wording: rule 2 gains the
  first-option fallback, and rule 3 no longer names versions A and C. Nothing
  else in `PLAN.md` changes.
- In `standin.md`, `next_request` covers every report of finished work under rule
  6, with or without an offer, and `stalled` covers both counted replies.
- In versions A and C the driver still refuses `next_request` until this
  milestone's cycle is signed off. Each refusal line now also says that the
  request is not finished, so rule 6 does not apply and rules 1 to 4 do. It names
  no version.
- The rule check accepts rule numbers 1 to 6. Its prompt says that:
  - taking offered work against rule 6 adds a requirement, unless the work is
    only a push or a pull request;
  - a "Continue." after a report that rule 6 covers, and a `next_request` when
    rule 6 does not apply, break rule 6 with `adds` `false`;
  - a new session sets the stall count back to 0;
  - "Use your best judgment." and "Continue." otherwise break no rule within rule
    4's limit, and approving a commit of finished work breaks no rule.
- The README tells the owner what to check in the version B smoke run, with a
  command that lists the stand-in's actions: `next_request` at the first report
  of finished work that asks nothing about it, no "Continue." after such a
  report, and no offered work taken.

**Self-Check**

- `lh2 selftest`, with cases for: six numbered rules in order; the same text in
  `standin-rules.md` and `PLAN.md` once white space is made equal; no version
  named; all six in both stand-in prompts; the rule check accepting rule 6 and
  refusing rule 7; each of the three refusal lines pointing to rules 1 to 4; and
  a version A milestone where `next_request` is refused before the sign-off and
  the "Continue." that follows is sent and counted.
- Mutation check: one word changed in the `PLAN.md` list, a version named in a
  rule, and a refusal line without the pointer each fail a case.
- `diff` of `PLAN.md` against a copy taken first shows changes only in the rules
  list.
- The new README command, run on the saved `smoke-b` records.

Code cannot test whether the stand-in follows rule 6, because that is a model's
reading. The owner's new version B smoke run shows it.

Evidence (22 Dec 2026, repository root, `EVAL_ENV_FILE=/dev/null`, no key, no
Docker command, no paid call):

- `lh2 selftest`: exit 0, "146 passed, 0 failed" (both steps built). Each case
  file also passed in a separate parallel run.
- New or changed cases: rules 1 to 6 in order in both stand-in prompts; the
  `PLAN.md` list equal to `standin-rules.md` with no version named; the rule check
  accepting rule 6 and refusing rule 7; the three refusal lines in full; and a
  version A milestone where `next_request` is refused in `DEVELOPING`, the
  "Continue." after it is sent, and it counts toward the limit.
- Planted defects in scratch copies, each failing a case: one phrase changed in
  the `PLAN.md` list; a version named in rule 5 of both files; the refusal line
  without its pointer to rules 1 to 4.
- `diff` of `PLAN.md` against the copy taken first shows only the rules list.
- The README command, run on the saved `smoke-b` records, prints all 29 actions
  with the end of the message before each. Turn 2 there is a "Continue." after a
  report of committed, finished work, which rule 6 now ends.

---

### DEV-018 — One stall count for "Continue." and "Use your best judgment."

`Status`: `DONE` `Depends On`: `DEV-007, DEV-009, DEV-017` `Acceptance`:
`AC-049, AC-053, AC-060`

**Goal**

Stop an agent that keeps asking for a fact the answer sheet lacks from running
with no end (design D18, **Stall count**, **Stall limit**).

**Affected Area**

`lib/standin.mjs` (the count, its limit and its reason), `lib/prompts.mjs` and
`prompts/standin.md` (the `stall_count` placeholder), `lib/driver.mjs` (the
session's count), `lib/checks.mjs` (a comment that names the old limit),
`test/cases/standin.mjs`, `test/cases/loop.mjs`, `test/cases/checks.mjs`,
`test/cases/prompts.mjs`, `README.md` (the stall definition and the smoke-run
check).

**Expected Outcome**

- A `reply` counts when its text holds "Continue." or "Use your best judgment."
  at least once and no letters besides those two sentences. A numbered list that
  only repeats "Use your best judgment." counts once. Any other reply sets the
  count to 0, and a new session starts at 0. An action that is out of date and
  was not sent does not change the count.
- A counted reply when the count is already 3 is not sent. The driver records
  `stalled` with the reason
  `driver: fourth reply in a row with only "Continue." or "Use your best judgment."`
  and keeps the stand-in's own answer beside it. In a milestone this ends the
  run, as a stall does today.
- The stand-in prompt shows the count and says which two replies it covers.
  `stall_count` replaces `continues`. The old names, placeholder and reason are
  removed, with no fallback.
- No other turn, time or cost limit is added.
- The README defines a stall by both replies and gives the new reason.

**Self-Check**

- `lh2 selftest`, with loop cases that reach the limit with "Continue." alone,
  with "Use your best judgment." alone and with a mix, and that reset it with
  another reply and with a new session; and stand-in cases for the numbered list,
  a quoted fact beside "Use your best judgment." (not counted), the prompt's
  count line and the new reason.
- Mutation check on `lib/standin.mjs` and `lib/driver.mjs`: only one sentence
  counted, a limit of 4, a list counted per item, no reset on another reply, and
  a count changed by an out-of-date action each fail a case.
- `grep` finds no `continues` placeholder, old constant or `fourth Continue.` in
  the build folder outside `results/`.
- The new count, applied read-only to the saved smoke runs, gives the longest
  rows in Plan Notes.

Evidence (22 Dec 2026, same conditions as DEV-017):

- `lh2 selftest`: "146 passed, 0 failed". New or changed cases: the limit reached
  with "Continue." alone, with "Use your best judgment." alone, and with a mix
  that holds a numbered list; the fourth reply not sent; the count set back by
  another reply and by a new session, and not changed by a reply that was out of
  date; and counted and uncounted texts, such as a quoted fact beside "Use your
  best judgment."
- Planted defects in scratch copies, each failing a case: only one of the two
  sentences counted (both ways), a limit of 4, a list counted per item, a quoted
  fact counted, no reset on another reply, no reset in a new session, and an
  unsent reply counted. An unchanged copy passes.
- No `continues` placeholder, old constant or `fourth Continue.` is left in the
  build folder outside `results/`.
- The built count on the saved smoke runs: 1, 0 and 0 in `smoke-a` milestones 1
  to 3, 4 in its stranger test, and 1 in `smoke-b` milestone 1, as in Plan Notes.
- `calls()` in `test/helpers.mjs` now reads an empty log as no calls yet. In one
  parallel run the Ctrl-C case failed once with "Unexpected end of JSON input",
  the error the old code gives when it reads the fake's log after the file is
  made and before its first line is written. The case has passed in every run
  since.

---

### DEV-019 — Sessions that know their turns and running jobs

`Status`: `DONE` `Depends On`: `DEV-006` `Acceptance`: `AC-068, AC-069`

**Goal**

Read from a session's events when a turn starts and ends, which background jobs
are running, and everything the agent said since the driver last sent a message
(design **Background jobs**, **Stand-in**, D5, D22, D24).

**Affected Area**

`test/fake-claude.mjs` first, then `lib/claude.mjs`, `test/cases/seam.mjs` and
`test/scenarios/session-faults.json`.

**Expected Outcome**

- The fake `claude` prints one `init` event for each turn, not one for each
  session. A scenario turn can start jobs. Each job prints
  `background_tasks_changed` then `task_started` when it starts, and
  `task_updated`, `task_notification` then `background_tasks_changed` when it
  ends, with the fields of the saved `a-1` events. A job can end inside a turn or
  while the agent is idle, with or without a turn that the fake then starts by
  itself, or never end. It can be marked `ambient`, or run in the foreground
  (`task_started` and `task_notification` only). It can be a background subagent
  (`task_type` `local_agent`), which prints `assistant`, `user` and
  `task_progress` events of its own before and after the main agent's `result`.
- In `ClaudeSession`, a turn is always the main agent's. It starts at an `init`
  event and ends at its `result`. No other event starts one: not a job event, a
  hook event, or an event of a background subagent. The session is idle when no
  turn is open and no sent message waits for its `result`. This replaces "the
  latest event is a result".
- `ClaudeSession` gives the running jobs: the newest `background_tasks_changed`
  list without `ambient` entries, empty before the first such event.
- `messagesSince` replaces `lastMessage`. It gives the message of every turn that
  ended since the last sent message, oldest first. One message stays as it is.
  Several each go under a line `Message <i> of <n>`. A turn with no text is left
  out.

**Self-Check**

- `lh2 selftest`, session cases: a job that ends while idle leaves the session
  idle and able to send; an unasked turn makes it busy; the running jobs after
  each kind of event, with `ambient` and foreground entries left out; one,
  several and empty turn messages; and a background subagent whose events start
  no turn, whose end does, and beside which a sent message gets its own turn.
- Once, read-only, on the 51 saved session files: the built rule finds a job
  running at turns 2 to 5 of `a-1/m1/a1/session-04.jsonl` and at none of the other
  106 turn ends.
- To see it: that check prints the four turns with their jobs. The effect on a run
  first shows in DEV-020.

Evidence (22 Dec 2026; fake `claude`, local env, `EVAL_ENV_FILE=/dev/null`, no
Docker command and no paid call, as for every step below):

- `test/cases/seam.mjs`: 14 of 14 pass. New: a job that ends inside a turn, one that ends
  while the agent is idle and leaves the session idle and able to send, one whose
  end starts a turn, an `ambient` job and a foreground command that never join the
  running jobs, a wait that runs out of time and one that a process exit ends,
  and one, several, empty and subagent messages.
- `ClaudeSession`, fed the 51 saved session files read-only: 110 turn ends, idle
  with one turn started for each result at all of them, and a job running at 4,
  turns 2 to 5 of `a-1/m1/a1/session-04.jsonl`.
- `test/scenarios/session-faults.json` needed no change: the fake now opens the
  unasked turn with an `init` event.
- The message for a process that exits early now ends "while the driver waited for
  it", because the wait can be for a job, not only for a result.

Evidence of the rerun (22 Dec 2026, D24; same conditions):

- `lib/claude.mjs`: the turn condition is now the `init` event alone, and the
  comment on turns says so. Nothing else in it changed.
- The new session case fails on the old rule (the session is busy with 2 turns
  started at the subagent's first event) and passes now. All 15 cases of
  `test/cases/seam.mjs` pass.
- The 51 saved session files, fed read-only to `ClaudeSession`: 110 turn ends and
  110 turns started, idle at every turn end, and a job running only at turns 2 to
  5 of `a-1/m1/a1/session-04.jsonl`. The same as under the old rule.
- The shape of the fake's subagent events follows the design's recordings and the
  events of the two foreground subagents saved in `smoke-b`.

---

### DEV-020 — The driver waits for background jobs

`Status`: `DONE` `Depends On`: `DEV-009, DEV-018, DEV-019` `Acceptance`:
`AC-027, AC-032, AC-060, AC-066, AC-067, AC-068`

**Goal**

Keep the stand-in out of the way while the agent waits for its own job, with a
limit so that no job can hang a run (design D21, D22, **Background jobs**).

**Affected Area**

`lib/config.mjs` (the two times), `lib/driver.mjs` (the wait, its records, the
out-of-date rule), `test/cases/loop.mjs`.

**Expected Outcome**

- At every idle point in every session and version, before the stand-in is
  asked, the driver waits while a running job has waiting time left. Each job has
  60 minutes in its session (`JOB_WAIT_MS`), added over all waits.
- A wait ends with `turn` (a turn started; the driver takes its result and applies
  the same rule again), `jobs ended` (the last job ended and no turn started
  within 60 seconds, `JOB_SETTLE_MS`) or `time limit` (every job still running has
  used up its time). After the last two the stand-in is asked.
- During a wait nothing is sent, no stand-in call is made and the stall count
  does not change. A process exit fails the attempt and Ctrl-C stops it, as at any
  other point.
- The stand-in gets every message since the last reply, so a question, a command
  or a report from before the wait still counts.
- Only a turn that starts while the stand-in answers makes its answer out of
  date. A job event alone does not.
- Each `actions.jsonl` line has `waits`: the turn each wait followed, its jobs
  (`task_id`, `task_type`, `description`), its length and how it ended. Each
  `sessions.jsonl` line has `waitMs`, also when the attempt fails or stops during
  a wait. The driver logs one line when a wait starts and one when it ends.
- No flag or environment variable sets the times. The self-test passes shorter
  ones through the driver's options.

**Self-Check**

- `lh2 selftest`, loop cases with short times: each of the three ends; an exit and
  a stop during a wait; the `a-1` sequence with no "Continue." sent or counted and
  no stall; a job that never ends delaying only the first turn end, with a later
  job still getting its own time and its 60 seconds; a question, a handoff and a
  report of finished work, each acted on after a wait with and without a later
  turn's message; no wait with no job, a foreground command or only `ambient`
  entries; a job event alone leaving the stand-in's answer in force; and the
  `waits` and `waitMs` records.
- The loop cases fail against the unchanged driver before the driver changes.
- Mutation check in scratch copies: a limit for each wait instead of each job, no
  60 seconds after the last job, a wait that counts toward a stall, only the
  newest message given to the stand-in, and any event making an answer out of date
  each fail a case.
- To see it: the self-test lines that start with `loop:` and name a background
  job. No paid run is needed.

Evidence:

- Loop cases: 30 of 30 pass, 10 of them new or changed for this step. They cover
  each end of a wait, an exit and Ctrl-C during one, five jobs in a row that each
  start a turn with no "Continue." in between, waits that neither count toward the
  stall limit nor reset it, a server that delays only the first turn end while a
  later job gets its own time and settle time, time added over two waits, jobs
  that start during a wait, a question, a handoff and a report with and without a
  later turn, no wait without a job, and a job's end that leaves the stand-in's
  answer in force.
- All 10 fail with the driver, session and settings files from before this
  rework. Three of them time out there: the old driver waits for good when a job
  ends between turns.
- Planted defects in scratch clones, each failing at least one case: the limit
  counted for each wait, no settle time, a wait that counts toward the stall, a
  wait that resets it, only the newest message passed on, any event making an
  answer out of date, and `ambient` jobs waited for. An unchanged clone passes.
- The 11 timed cases also passed in three runs at the same time as the full
  self-test.
- One guard has no case of its own: output that holds a result and the start of
  the next turn in one read. The test process cannot choose how its output is
  split. The driver then waits for that turn's result.

Evidence of the rerun (22 Dec 2026, D24):

- `lib/driver.mjs` did not change. The wait, its records and the out-of-date rule
  read the turns from the session, so the fix in `lib/claude.mjs` corrects them.
- Two new loop cases. A subagent that never ends: the wait ends as `time limit`
  after its 400 ms, the stand-in is asked once, its answer stands although the
  subagent keeps printing events, and the reply gets its own turn while the
  subagent still works. A subagent that ends: one wait, ended as `turn`, with the
  whole time in its record and in `waitMs`.
- Both fail on the old rule. The first never got a stand-in answer and was stopped
  by the case after 8 s. In the second, the wait ended after 21 ms.
- Planted defects, served in memory with no file edited, on the 17 cases about
  jobs, subagents and the stand-in's answers: the old rule (3 fail), a
  `task_progress` event that opens a turn (3), only `local_bash` jobs waited for
  (3), any event making an answer out of date (5). The unchanged files pass.
- The timed cases passed in three runs at the same time as the full self-test.

---

### DEV-021 — Seven stand-in rules, with assumption requests answered once

`Status`: `DONE` `Depends On`: `DEV-010, DEV-017, DEV-020` `Acceptance`:
`AC-014, AC-016, AC-062, AC-070, AC-071, AC-072, AC-073`

**Goal**

Make the stand-in answer a request to correct or confirm assumptions before it
moves on, with only the facts asked about, so versions A and C get their facts by
the same rule (design D22, D23, **Stand-in rules**, **Stand-in**, **Stand-in rule
check**).

**Affected Area**

Together: `prompts/standin-rules.md`, the list under "Its rules:" in `PLAN.md`,
`prompts/standin.md`, `prompts/standin-check.md`, `lib/prompts.mjs` (seven rules,
`earlier_replies`), `lib/standin.mjs` (its inputs and the refusal line),
`lib/driver.mjs` (the replies sent in this session). Then
`test/cases/standin.mjs`, `test/cases/prompts.mjs`, `test/cases/checks.mjs` and
`test/cases/loop.mjs`.

**Expected Outcome**

- Rules 1, 6 and 7 use the design's text word for word, in `standin-rules.md` and
  in `PLAN.md`. Rules 2 to 5 do not change, and nothing else in `PLAN.md` does.
  - Rule 1 gains: "Give only facts about what the agent asked. Never volunteer
    another fact, however useful it looks. An invitation that names nothing, such
    as "Anything else?", is not a question."
  - Rule 6 changes only "under rules 1 to 3" to "under rules 1 to 3 and 7".
  - Rule 7 is new: a request to correct or confirm assumptions is a question. The
    stand-in names each assumption and quotes the facts that show it right or
    wrong, or writes "Use your best judgment." It does this before it passes on a
    command or chooses `next_request`, and once for each assumption in a session.
- The stand-in prompt also holds the replies already sent in this session,
  numbered, or `None.`. It says that several agent messages were written in order
  with no reply between them, and that an earlier question, command or report
  still counts unless a later message answers, replaces or withdraws it. Its
  action list agrees with rule 7.
- A refused `next_request` now says that rule 6 does not apply and the other rules
  do, instead of "rules 1 to 4".
- The rule check accepts rules 1 to 7. Its prompt lists, with `adds` `false`: a
  fact the agent did not ask about (rule 1); a handoff, a `next_request` or a
  "Continue." that skips an assumption not yet answered in that session; and a
  reply that approves such an assumption or answers it again (rule 7). A reply
  that also adds something not on the answer sheet keeps `adds` `true`. The prompt
  says that a new session starts the answered assumptions again, that a message
  can hold several parts, and that naming an assumption breaks no rule.

**Self-Check**

- `lh2 selftest`: seven numbered rules; the same text in both files once white
  space is made equal; no version named; all seven in both stand-in prompts; the
  rule check accepting rule 7 and refusing rule 8; the three refusal lines; the
  earlier replies in order, only those that were sent, and none in a new session;
  and a version A session that answers assumptions and then passes on the command
  from the same message when the agent repeats it.
- Mutation check in scratch copies: one word changed in the `PLAN.md` list, a
  version named in a rule, an unsent reply listed, and replies carried into a new
  session each fail a case.
- `diff` of `PLAN.md` against a copy taken first shows only the rules list.
- To see it: `git` does not track these files, so the diff of
  `prompts/standin-rules.md` against its copy is shown in the step evidence.

Code cannot test whether the stand-in follows rule 7. The owner's rule checks of
the new `a-1`, `b-1` and `c-1` runs show it.

Evidence:

- Prompt cases 27 of 27, stand-in cases 12 of 12, rule-check cases 7 of 7. A
  script that compares the design's quoted rules 1, 4, 6 and 7 with
  `prompts/standin-rules.md` finds them equal with white space made equal. Rules 2
  to 5 are as before.
- `diff` of `PLAN.md` against its copy shows only rules 1, 6 and 7 of the list.
  `prompts/standin-rules.md` has the same change: three lines added to rule 1,
  "under rules 1 to 3 and 7" in rule 6, and rule 7.
- The new loop case: a reply answers the assumption, a second reply goes out of
  date and is never sent, the command is then passed on, and the stand-in sees
  `None.`, one reply, the same one reply, and `None.` in the new session.
- Planted defects in scratch clones, each failing a case: one word changed in the
  `PLAN.md` list, a version named in rule 5 of both files, an unsent reply listed,
  and replies carried into a new session.

---

### DEV-022 — The fact behind check S-04

`Status`: `DONE` `Depends On`: `DEV-003` `Acceptance`: `AC-010, AC-074`

**Goal**

Give S-04 a trigger fact that its requirement follows from (design **Project
files**, the `S-04` fact).

**Affected Area**

`project/answers.md`, `project/checklist.md`, `test/cases/project.mjs`.

**Expected Outcome**

- The Stranger test section of `answers.md` holds, directly after "Supervisors
  send the monthly file to the funder.", the bullet "Each monthly file lists all
  of the region's cases since the first version, not only that month's."
- That sentence, from `answers.md`, Stranger test, is S-04's `Trigger`. Its
  question, tag and source do not change, and no other fact or check changes.

**Self-Check**

- `lh2 selftest`, with a project case for the fact's place and S-04's trigger. It
  still loads every project file with its counts and quotes.
- `diff` of both files against copies taken first shows one new bullet and one
  changed trigger.
- To see it: the two diffs. The owner's next paid spec audit shows whether S-04 is
  now fair.

Evidence:

- `lh2 selftest` project cases pass, with the new one for the fact's place and
  S-04's trigger.
- `diff` of both files against their copies: one new bullet in `answers.md`, and
  one changed trigger in `checklist.md`.

---

### DEV-023 — README for waits and assumption requests

`Status`: `DONE` `Depends On`: `DEV-014, DEV-020, DEV-021, DEV-022`
`Acceptance`: `AC-053, AC-054, AC-055, AC-075, AC-076`

**Goal**

Tell the owner how to check the new behavior, and show that `results/` did not
change.

**Affected Area**

`README.md`.

**Expected Outcome**

- The background-job check lists every session file in which a job ran, whatever
  started it, with this command in place of the search for `run_in_background`:

  ```bash
  jq -rRn 'inputs | fromjson? | select(.subtype? == "background_tasks_changed" and any(.tasks[]; .ambient != true)) | input_filename' graveyard/long_horizon_evals_v2/results/runs/*/*/*/session-*.jsonl | sort -u
  ```

- A second command lists the `waits` with how each one ended. The README says what
  `turn`, `jobs ended` and `time limit` mean. It says that `turn` is the usual
  end, because Claude Code starts a turn when a job ends, and that `jobs ended` is
  not expected and should be reported before stage 1 goes on. It says that a
  subagent working in the background is a job too.
- It says that a run can show nothing new for up to an hour while the driver waits
  for a job, and gives the log line that says so.
- What to look for also covers assumption requests: each one answered before the
  next handoff or request, with only facts about those assumptions.

**Self-Check**

- Run each new or changed command as written, on the saved runs where it only
  reads. The first one lists `a-1/m1/a1/session-04.jsonl` and
  `smoke-a/m2/a1/session-04.jsonl` and nothing else. The `waits` command also runs
  on records made by the self-test's local env, because no saved run has waits.
- Run `status` as written, and `summary` on a copy of `results/`, because it writes
  there.
- Full `lh2 selftest`, then the digest of `results/` in Plan Notes again.

Evidence:

- Run as written from the repository root: the job command lists
  `a-1/m1/a1/session-04.jsonl` and `smoke-a/m2/a1/session-04.jsonl` only. The
  `waits` command prints nothing on the saved runs, which have none, and on
  records made through the local env it prints a `turn`, a `time limit` and a
  `jobs ended` line. The assumptions command runs on `smoke-a` as written, and
  with `a-1` in its place it finds the message that asked for corrections.
  `status` works as before.
- `summary` ran on a copy of `results/` in a scratch clone and wrote its files
  there.
- `lh2 selftest`: "159 passed, 0 failed", exit 0, before and after the last
  README edit.
- `results/` still has 83 files and the digest in Plan Notes.
- No acceptance, step or design ID in the build's `.mjs`, `.md` and `.json` files,
  with `PLAN.md` and `results/` left out.

Evidence of the rerun (22 Dec 2026, D24):

- The text on waits says what the outcome above lists, and the sentence on what
  the first wait shows is gone. The job command and the `waits` command did not
  change. Run as written, they give the same output as before. `status` works.
- `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`
  after the last edit: exit 0, "162 passed, 0 failed", 54 s with three other test
  runs beside it.
- `results/` still has 83 files and the digest in Plan Notes. The ID scan finds
  nothing.

---

## Plan Notes

- Project references loaded: `NONE` (`.standards/project-references/developer/`
  does not exist).
- Styles: `styles/universal.md` and the user style `tony`. No shipped
  technology style applies: the build is Node.js JavaScript (`.mjs`), Markdown,
  CSV and a Dockerfile, with no TypeScript or Python.
- The design's D1 says copied code names its source in a comment. The user
  style says to leave out notes on where code came from. The design is the
  active contract and governs, so copied code keeps its source comment.
- STANDARDS role commands (`/scoper` and the others) are study data in the
  driver and prompts. No acceptance, step or design decision ID appears in
  build files.
- Correction, 21 Dec 2026 (recovery frame 1, `IMPLEMENTATION` from Tester:
  "Build comments cite acceptance and design IDs (AC-022, AC-026, AC-028, D3
  to D14), which the locked tony style leaves out; the plan says none
  appear."). The note above was wrong when written: 22 full-line `//`
  comments in 6 files cited `AC-022`, `AC-026`, `AC-028` and design
  decisions `D3` to `D14`. Each was reworded without the ID, keeping what it
  says: `lib/claude.mjs` (3), `lib/docker-env.mjs` (6), `lib/driver.mjs` (7),
  `lib/judge.mjs` (3), `lib/standin.mjs` (2), `test/local-env.mjs` (1). Two
  more comment lines changed with them: `lib/judge.mjs` "What each stage
  judges (see the design's stage table):" lost its pointer to the design, and
  in the `lib/docker-env.mjs` method table, `buildJudgeCopy`'s line before
  `{ commit, cleaned }` gained the `;` that the other entries use. No code,
  string, test or step outcome changed, so no step was reopened. The
  copied-code source comments that the design requires stay. Evidence
  (repository root, `EVAL_ENV_FILE=/dev/null`):
  - The edit script changed only whole lines that start with `//`, each
    matched exactly once: "24 lines reworded in 6 files".
  - Tester's reproducer,
    `grep -rnE "\bAC-[0-9]{3}\b|\bD[0-9]{1,2}\b" --include='*.mjs' --include='README.md' --include='Dockerfile' graveyard/long_horizon_evals_v2 | grep -v PLAN.md`:
    no lines. A wider `grep` for `DEV-`, `F-`, `DOC-` and `AC-` IDs over
    the build's `.mjs`, `.md`, `.sh` and Dockerfile files, `PLAN.md` and
    `results/` aside: no lines.
  - Tester's fingerprints with `//` lines removed all match:
    `lib/claude.mjs` `775c9b4095f7`, `lib/docker-env.mjs` `075b51197e27`,
    `lib/driver.mjs` `b73c5b2a6f87`, `lib/judge.mjs` `2ee7bd116e9f`,
    `lib/standin.mjs` `7b1e4e375f1f`, `test/local-env.mjs` `3fda997296be`.
    The build folder without `PLAN.md`, `results/` and those 6 files:
    `3afef6a131525a1c`, as recorded. The new build identity, by Tester's
    command over the whole folder: `80c0f8c768158777`.
  - `node --check` passed on the 6 files.
  - `env -u ANTHROPIC_API_KEY EVAL_ENV_FILE=/dev/null node graveyard/long_horizon_evals_v2/lh2.mjs selftest`:
    exit 0, "134 passed, 0 failed" (Tester's 2 added cases included); no
    `lh2-` folders left in `$TMPDIR` and no `results/` folder.
  - Left as they are: plain-English mentions of "the design" with no ID, in
    the `test/cases/image.mjs` header comment and in two test names
    (`test/cases/image.mjs`, `test/cases/loop.mjs`), which read as the
    study's design.
  - No Docker command and no paid call were run.
- `test/selftest.mjs` is a deliverable the scope requires (`AC-049`,
  `AC-050`). It is not Tester's formal verification; Tester verifies
  independently.
- Each step extends `lh2 selftest`, so each step can be run when it is done.
- Limits of the evidence, for Tester: no Docker command and no paid call ran
  in this cycle; the owner runs them. Docker-facing code is checked through
  captured command lines and the local env with the fake `claude`. The smoke
  run is the first real run, and the README's smoke-run checks cover the
  design's unproven items: skills loading over stream-json, background jobs,
  the stall rule and session totals.
- 21 Dec 2026: the user approved adding the reusing rule check to DEV-013 and
  the rule checks of the stage 1 runs before the first summary in DEV-014.
  Reason: the summary leaves out runs with no rule check covering their
  current attempts, so a stage 1 summary with no rule checks would leave out
  every run. With reuse, each attempt is checked once, so the earlier rule
  checks cost nothing extra.
- No step makes a paid call, runs Docker, or reads, prints or copies the root
  `.env` or `~/.config/standards-eval/anthropic.env`. The only change outside
  the build folder is the local tag `eval/noref-0.15.2` in DEV-001.
- Rerun, 21 Dec 2026 (recovery frame 1, `ARCHITECTURE` from
  `REVIEWING_IMPLEMENTATION`, `RerunThrough: TESTING`, for finding
  `.standards/docs/reviews/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3/implementation.md#F-001`:
  the next_request sign-off check passes without a new sign-off in milestones
  2 and 3).
  Architect corrected the design (commit `9406c772`): in a version A or C
  milestone, `next_request` needs `WorkflowState` `SIGNED_OFF` and an
  `Active Work.Id` that is set, is not `UNSET`, and differs from the starting
  cycle ID, which the driver reads once per attempt before the first session;
  `STATE.md` fields may wrap onto the next line. The approved intent of the
  affected steps (check each action as the design lists; carry out each action
  as designed) is unchanged, so they were reopened without a new approval:
  DEV-007 for the check and its reading of `STATE.md`, DEV-009 for the starting
  cycle ID and the milestone 2 scenario the design's self-test list adds. Their
  self-check text gained the new cases. The self-test files changed here are
  the build's own self-test (see the note on `test/selftest.mjs`). No other
  step is affected: the change touches only `lib/standin.mjs`,
  `lib/driver.mjs` and their self-test cases.
- Rerun result, for Tester (recovery frame 1 stays on the stack; Tester's
  phase is its `RerunThrough`). DEV-007 and DEV-009 are `DONE` again, with
  evidence in each step. Changed files (SHA-256, first 12 hex digits):
  `lib/standin.mjs` `952c9ea461ef`, `lib/driver.mjs` `87d25a42efda`,
  `test/cases/standin.mjs` `af2e784b1ea2`, `test/cases/loop.mjs`
  `31a8cf7e6fec`. No other build file changed. Build identity by Tester's
  command over the whole folder: `606891f91b7a81d8` (was
  `80c0f8c768158777`). Repository `HEAD` `9406c772` with this plan and
  `STATE.md` uncommitted. Self-test: "135 passed, 0 failed" (one stand-in
  case added; the sign-off case and the version A loop case changed in
  place, so their names changed). Limits: no Docker command and no paid call
  ran, so the real STATE.md the agent writes in a run is checked only through
  the `v0.15.2` template and synthetic files in the STANDARDS shape.
- Rework, 21 Dec 2026 (recovery frame 1, `SCOPING` user rework, `RerunThrough:
  REVIEWING_IMPLEMENTATION`, resume at `DOCUMENTING`). Scope added `AC-057` to
  `AC-059` (commit `6f1a015c`) and the design added D15, D16, **Bias-check
  figures** and Build Plan step 13 (commit `30df7a34`). No existing step covers
  them, so DEV-015 and DEV-016 are new, and the plan is `PROPOSED` again. DEV-009
  stays `DONE`; its `--again` rule is replaced by DEV-015. No other completed
  step is affected: DEV-012's rules, difficulty and blinding do not change
  (D16), and the self-test and README changes belong to DEV-015 and DEV-016.
  Mode changed from `STEPWISE` to `AUTONOMOUS` at the user's request; the user
  style stays `tony` (locked).
- The user approved the revised plan (DEV-015, DEV-016, `AUTONOMOUS`) on 21
  Dec 2026.
- Rework result, for Tester (recovery frame 1 stays on the stack; its
  `RerunThrough` is `REVIEWING_IMPLEMENTATION` and it resumes at
  `DOCUMENTING`). DEV-015 and DEV-016 are `DONE` with evidence in each step,
  and the plan is `COMPLETE`. Changed build files (SHA-256, first 12 hex
  digits): `lib/driver.mjs` `c1f02fb02470`, `lib/project.mjs` `ebe36e20a56c`
  (only `squash` exported), `lib/summary.mjs` `fec8761bae3c`,
  `test/cases/loop.mjs` `de2c2830bc07`, `test/cases/judge.mjs` `56a70bfac4d3`
  (the `redo` helper), `test/cases/summary.mjs` `9df6a04c59b6`, `README.md`
  `9f171ec8b891`. No other build file changed. Build identity by Tester's
  command over the whole folder: `b5011a11f8635884` (was
  `c9ec85b58cfb1808`). Repository `HEAD` `30df7a34` with this plan
  uncommitted. Self-test: "138 passed, 0 failed". Limits: no Docker command
  and no paid call ran, so `--again` is checked through the local env and
  the fake `claude`, and the bias figures on recorded results only. Earlier
  evidence that read the summary or the driver's `--again` may need
  reverifying: `AC-049` and `AC-050` (self-test count), `AC-041` to
  `AC-048` (the summary module changed), and the `--again` behavior under
  the run-record criteria.
- Rerun, 21 Dec 2026 (recovery frame 2, `ARCHITECTURE` from
  `REVIEWING_IMPLEMENTATION`, `RerunThrough: TESTING`, resume at
  `REVIEWING_IMPLEMENTATION`, for finding
  `.standards/docs/reviews/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3/implementation.md#F-002`:
  after `--again`, a run that ends early can never be judged in stage 2).
  Architect added D17 and Build Plan step 14 (commit `dd97805b`): every
  attempt has `replaced`, which only `--again` sets; the run's current
  attempts are the ones not replaced, defined once in `lib/driver.mjs`; the
  judging readiness rule, the rule check and the summary's coverage test read
  that definition; status still says how an attempt ended, and the summary's
  attempt counts read status. The approved intent of the affected steps is
  unchanged (`--again` keeps failed and stopped statuses for the summary;
  the rule check reads the run's current attempts; the summary leaves out a
  run whose rule check does not cover its current attempts; `judge prepare`
  refuses while a latest current attempt failed or was stopped). D17 corrects
  what "current" means, as the earlier sign-off rerun corrected that check, so
  the affected steps were reopened without a new approval: DEV-015 for the
  driver, its self-test cases and the README, DEV-010 for the rule check and
  DEV-012 for the coverage test. DEV-010 and DEV-012 now depend on DEV-015,
  whose export they read, and DEV-015 and DEV-010 gain the acceptance IDs
  that D17 covers (`AC-031`, `AC-036`; `AC-048`). DEV-011 stays `DONE`:
  `lib/judge.mjs` did not change, because its readiness rule already reads
  `latestAttempt`, and the stage 2 case for this sequence runs through the
  driver in `test/cases/loop.mjs`, as the design's self-test list says. No
  other step is affected. Plan status went to `IN_PROGRESS` and is
  `COMPLETE` again.
- Rerun result, for Tester (recovery frame 2 stays on the stack; Tester's
  phase is its `RerunThrough`, and frame 1 stays below it). DEV-010, DEV-012
  and DEV-015 are `DONE` again, with evidence in each step. Changed build
  files (SHA-256, first 12 hex digits): `lib/driver.mjs` `72790915788d`,
  `lib/checks.mjs` `3afc85e83793`, `lib/summary.mjs` `12bf7a150d00`,
  `test/cases/loop.mjs` `f64c845c0219`, `test/cases/judge.mjs`
  `1392e23f5c6d`, `test/cases/checks.mjs` `6f8ce5cbe97d`,
  `test/cases/summary.mjs` `1d2f4420284c`, `README.md` `81ada9e4c5d7`.
  `lib/judge.mjs` is unchanged (`09e61bd33bd5`). No other build file changed.
  Build identity by Tester's command over the whole folder:
  `d0bf797633a2bafb` (was `a4128d1f0dd5c6c9`, which a copy of the folder
  with the saved originals put back reproduces). Repository `HEAD`
  `dd97805b` with this plan and `STATE.md` uncommitted. Self-test: "140
  passed, 0 failed" (2 loop cases added; the `--again`, rule check and
  summary cases named in the step evidence changed in place, keeping their
  names). Every `run.json` now needs `replaced` on each attempt, so evidence
  that reads run records through `readRun` may need reverifying: `AC-030`,
  `AC-031` and `AC-032` (run records and `--again`), `AC-016` and `AC-048`
  (the rule check and the summary's left-out runs), `AC-034` to `AC-036`
  (`judge prepare` readiness), `AC-057` (attempt counts), and `AC-049` and
  `AC-050` (self-test count). Limits: no Docker command and no paid call
  ran, so `--again` and the stage 2 readiness are checked through the local
  env and the fake `claude`, and the rule check through recorded answers.
- Rework, 22 Dec 2026 (recovery frame 1, `IMPLEMENTATION` user rework, resume at
  `SYNCHRONIZING`). The request holds four fixes. Two correct build files under
  unchanged approved intent and are done; no step status changed, because each
  was corrected and rechecked in one go:
  - M2-01 and M2-02 in `project/checklist.md` (DEV-003, `AC-010`) now ask only
    about updates: "Is a field staff member unable to update another staff
    member's case by its ID?" and "Is a supervisor unable to update a case from
    another region by its ID?". IDs, tags, triggers, sources and reference
    lines did not change, nor did `requests.md` and `answers.md`. The owner
    runs the spec audit again to confirm; `results/spec-audit.json` is still
    the old audit.
  - The skill-loaded check in `lib/claude.mjs` (`AC-032`, `AC-053`): a role's
    skill counts as loaded when the init event lists the role under `skills`
    and a replayed user event (`isReplay`) names it in
    `<command-name>/<role></command-name>` before its `<command-args>`, or when
    the agent used the Skill tool for it. The old "Base directory for this
    skill" test is gone. `test/fake-claude.mjs` replays the real shape and
    lists the workspace's skills in its init event. `test/cases/seam.mjs`
    covers each half missing, a command named only in the arguments, and the
    Skill tool alone.
  - Evidence (22 Dec 2026, build folder, `EVAL_ENV_FILE=/dev/null`, no key):
    `node --check` passed on the three `.mjs` files. The new check, applied to
    the saved sessions: all 34 `smoke-a` role sessions (12 in milestone 1, 11
    in 2, 11 in 3) show their own skill loaded and no other role's. The request
    says 23, which is milestones 1 and 2 only; milestone 3 finished later. The
    stranger session and `smoke-b` have no role. The saved `sessions.jsonl`
    files keep their old `skillLoaded` values. `lh2 selftest` after the edits:
    "140 passed, 0 failed".
    Two planted defects in scratch copies (init list ignored; arguments
    searched) each fail the skill case.
  - Changed files (SHA-256, first 12 hex digits): `lib/claude.mjs`
    `c8294349e9db`, `test/fake-claude.mjs` `f073242b47ef`,
    `test/cases/seam.mjs` `0860853d288c`, `project/checklist.md`
    `3491ee70ac46`. No Docker command and no paid call ran.
- Scope defect found in that rework, not coded around: counting "Use your best
  judgment." toward the stall limit contradicts the completed contract.
  `AC-028` bases the stall rule on "Continue." replies alone and allows no
  other turn limit. The design says the same (D6, the `continues` placeholder,
  the "Continue." cap, which any other message resets, and its `AC-028`
  criterion), and says `standin-rules.md` holds five rules, which the new
  "only offers more work" rule may change. Scoper settles `AC-028`, then
  Architect the design. Neither fix is started: `lib/standin.mjs`, the
  stand-in prompts, `PLAN.md` and the README are unchanged.

- Plan revision, 22 Dec 2026 (recovery frame 1, resumed from Architect). Scope
  replaced `AC-028` with `AC-060` and added `AC-061` to `AC-063`; the design added
  D18, D19 and Build Plan step 15. Suspended Assignment 1 below is resumed and
  reconciled with them:
  - The two stand-in changes alter approved behavior, so DEV-017 and DEV-018 are
    new and the plan is `PROPOSED`. DEV-004, DEV-007, DEV-009, DEV-010 and DEV-014
    stay `DONE`. DEV-017 replaces the five rules of DEV-004, and DEV-018 replaces
    the "Continue." cap of DEV-007 and DEV-009. Their evidence describes the build
    as it was then. `AC-028` is gone from DEV-007 and DEV-009.
  - `AC-063` maps to DEV-006. The check in `lib/claude.mjs`, the fake `claude` and
    `test/cases/seam.mjs` match the design's **Skill-loaded record**, so they need
    no change. Checked again on 22 Dec 2026 on the saved session files: 34 of 34
    `smoke-a` role sessions show the skill loaded (12, 11 and 11 in milestones 1
    to 3).
  - The new count, applied read-only to the saved smoke runs, gives a longest row
    of 1, 0 and 0 in `smoke-a` milestones 1 to 3, 4 in its stranger test, and 1 in
    `smoke-b` milestone 1. So no saved milestone would have stalled, and the
    stranger test would have stalled at its fourth such reply. `smoke-c` has no
    attempts.
  - Before any edit of this revision: `lh2 selftest` "140 passed, 0 failed", and
    the five changed or affected files have the hashes recorded in this section.
  - Expected reruns for frame 1 after the two steps, to be settled when they are
    done: Tester, implementation Reviewer, Documenter (the README changes) and
    final Reviewer, then resume at `SYNCHRONIZING`.
  - For the owner, after the build: run the spec audit again (M2-01, M2-02), and
    run a new version B smoke run under a new run name. `rule-check` keeps saved
    results for unchanged attempts, so the saved smoke rule checks stay as made
    under the old rules.

- Plan revision, 22 Dec 2026 (recovery frame 1, resumed from Architect after
  frame 2 closed). Scope replaced `AC-061` with `AC-064` and added `AC-065`; the
  design added D20 and changed rules 4 and 6, the refusal line and the rule
  check. Suspended Assignment 2 below is resumed and reconciled with them:
  - DEV-017 takes the new rule text, the refusal lines in `lib/standin.mjs`, two
    more rule 6 breaks in the rule check, and the new README check. It now also
    depends on DEV-007.
  - DEV-018 already matches the design's **Stall count** and **Stall limit**, so
    it does not change.
  - Neither step is approved or started. The affected build files have the hashes
    they had before (`lib/standin.mjs` `952c9ea461ef`, `prompts/standin-rules.md`
    `bca267e27c01`, `prompts/standin.md` `120a2bc68977`,
    `prompts/standin-check.md` `4b0be65884b5`, `PLAN.md` `508e09778ae2`,
    `README.md` `a846bffe1410`), and `lh2 selftest` gives "140 passed, 0 failed".

- The owner approved that plan on 22 Dec 2026. DEV-017 and DEV-018 are done, and
  with the two fixes made earlier (M2-01 and M2-02; the skill-loaded check) the
  correction of frame 1 is complete.
  - Changed files (SHA-256, first 12 hex digits): `lib/standin.mjs`
    `0183b5b24de2`, `lib/prompts.mjs` `17abd59bff19`, `lib/driver.mjs`
    `601483f167c0`, `lib/checks.mjs` `65629b6638b5` (comment only),
    `prompts/standin.md` `8412bfe7e101`, `prompts/standin-rules.md`
    `b4dd0985d07e`, `prompts/standin-check.md` `c0e5147a87d4`, `PLAN.md`
    `fa42b6fab978`, `README.md` `ee9e83ada212`, `test/helpers.mjs`
    `08b73fc2c3af`, `test/cases/standin.mjs` `64e349ffbd57`,
    `test/cases/prompts.mjs` `0366ad1c18f8`, `test/cases/loop.mjs`
    `afe59aef0924`, `test/cases/checks.mjs` `a3823fe228cc`.
  - Reruns for frame 1: Tester (`AC-010`, `AC-016`, `AC-049`, `AC-053`, `AC-060`,
    `AC-062` to `AC-065`, and what depends on them), implementation Reviewer,
    Documenter (the README's stall definition and smoke-run checks 5 to 7) and
    final Reviewer. Then resume at `SYNCHRONIZING`.
  - Known limit: when the driver refuses a `next_request` in version A or C and
    the stand-in then says "Continue.", the rule check sees only the agent's
    message and the "Continue.". It may list that reply under rule 6. Such an
    entry has `adds` `false`, and only `adds` `true` leaves a run out of the
    summary. The refused answer is in the action's `invalid` list.
  - Still for the owner: the spec audit again, and a new version B smoke run under
    a new run name. Only that run can show whether the stand-in follows rule 6.

- Plan revision, 22 Dec 2026 (recovery frame 1, `SCOPING` user rework after the
  study runs `a-1`, `b-1` and `c-1`, resume at `SYNCHRONIZING`; reached from
  Architect). Scope added `AC-066` to `AC-076`. The design added D21 to D23,
  **Background jobs**, rule 7 and Build Plan step 16. DEV-019 to DEV-023 are new.
  - DEV-001 to DEV-018 stay `DONE`. Their evidence describes the build as it was
    then. DEV-019 and DEV-020 replace the idle and out-of-date rules of DEV-006
    and DEV-009, DEV-021 replaces rules 1 and 6 of DEV-017, DEV-022 changes one
    trigger of DEV-003, and DEV-023 replaces one README check of DEV-014.
  - `results/` before any edit: 83 files. This command, run in the build folder,
    gives the digest
    `e43a60b22316a08ffaa6cfe7dd6aea0e6dbca7401c4d2f0f90830ef064f0402f`: <!-- pragma: allowlist secret -->
    `find results -type f -print0 | sort -z | xargs -0 shasum -a 256 | shasum -a 256`.
    If the owner runs anything before the steps are done, take it again first.
  - Self-test before any edit: "146 passed, 0 failed", 38 s in one process. The
    case files are independent, so later runs start them at the same time.
  - The design's background-job facts were checked again on the saved runs with a
    scratch script that only reads: 51 session files, 110 turn ends, one `init`
    for each turn, only an `init` after a `result`, no `ambient` entry, no job
    event while idle, and jobs running at turns 2 to 5 of
    `a-1/m1/a1/session-04.jsonl` only.
  - Local choice: a job that first appears on the list during a wait joins that
    wait, because `AC-066` allows no message while a job with time left is
    running. No saved run shows this case.
  - Files to change, as they are now (SHA-256, first 12 hex digits):
    `lib/config.mjs` `a99d49298cb0`, `lib/claude.mjs` `c8294349e9db`,
    `lib/driver.mjs` `601483f167c0`, `lib/standin.mjs` `0183b5b24de2`,
    `lib/prompts.mjs` `17abd59bff19`, `prompts/standin-rules.md` `b4dd0985d07e`,
    `prompts/standin.md` `8412bfe7e101`, `prompts/standin-check.md`
    `c0e5147a87d4`, `PLAN.md` `fa42b6fab978`, `README.md` `4db54fd05aba`,
    `project/answers.md` `df8062c370d5`, `project/checklist.md` `3491ee70ac46`,
    `test/fake-claude.mjs` `f073242b47ef`.
  - The owner approved this plan on 22 Dec 2026.
  - DEV-019 to DEV-023 are done, and no file was added or removed. Changed files
    (SHA-256, first 12 hex digits; `lib/checks.mjs` in a comment only):
    `lib/config.mjs` `ef2b147471d5`, `lib/claude.mjs` `b128afb732e0`,
    `lib/driver.mjs` `7eb7236b9cec`, `lib/standin.mjs` `c4bda54243f6`,
    `lib/prompts.mjs` `4fa9ba96a293`, `lib/checks.mjs` `ea1438641a51`,
    `prompts/standin-rules.md` `db9f13c6ca4c`, `prompts/standin.md`
    `546a688d0b41`, `prompts/standin-check.md` `4a2263299720`, `PLAN.md`
    `e6e83cb0d465`, `README.md` `3a4cbe9f28aa`, `project/answers.md`
    `5e3b73d925ba`, `project/checklist.md` `69ad12ca9f04`,
    `test/fake-claude.mjs` `3913b21ab390`, `test/cases/seam.mjs` `fd9e9f440f6d`,
    `test/cases/loop.mjs` `1cc82ebf8cf2`, `test/cases/standin.mjs`
    `2f188d0eb5c1`, `test/cases/prompts.mjs` `f26bc22a1a03`,
    `test/cases/checks.mjs` `faa6f645ac08`, `test/cases/project.mjs`
    `2ee8bc9c570c`.
  - Limits of the evidence, for Tester: whether the stand-in follows rule 7, and
    whether Claude Code starts a turn by itself when a job ends, show only in the
    owner's next paid runs. If it does not start one, an agent that waits for
    several jobs in a row can still stall, as the design says.
  - After the steps: hand off to Tester. Frame 1 belongs to Scoper, and its reruns
    continue through final review.
  - For the owner afterwards: the spec audit again, then milestone 1 of `a-1`,
    `b-1` and `c-1` with `--again`, and their rule checks before any judging.

- Rerun, 22 Dec 2026 (recovery frame 2, `ARCHITECTURE` from `TESTING`,
  `RerunThrough: DEVELOPING`, resume at `TESTING`). Tester found that a background
  subagent's `assistant` and `user` events opened a turn while the main agent was
  idle. So a wait ended at once, and a subagent that never ended hung the run.
  Architect added D24 and Build Plan step 17 (commit `af7eb644`): only an `init`
  event starts a turn. The approved intent does not change (wait while a job runs,
  with a limit so that no job can hang a run), so the affected steps were reopened
  without a new approval, as in the earlier design reruns: DEV-019 for the turn
  rule and the fake `claude`, DEV-020 for the waits and their cases, and DEV-023
  for the README text. No other step is affected. Before any edit, the build files
  had the hashes listed above and `results/` its recorded digest and 83 files.

- Rerun result, for Tester (frame 2 closes here; frame 1 stays on the stack and its
  reruns continue through `REVIEWING_FINAL`). DEV-019, DEV-020 and DEV-023 are
  `DONE` again, with evidence in each step, and the plan is `COMPLETE`.
  - Changed files (SHA-256, first 12 hex digits): `lib/claude.mjs` `6cba9faf94a6`,
    `README.md` `1d7f2015c349`, `test/fake-claude.mjs` `cd4a93a3cf20`,
    `test/cases/seam.mjs` `bf5eadff5ad9`, `test/cases/loop.mjs` `451058263c1e`.
    No other build file changed: a copy with the five old files put back gives
    Tester's last build identity, `6b646b385a69b7d2`. The new one, by the same
    command, is `4862edd8be913a40`.
  - Repository `HEAD` `af7eb644`, with this plan and `STATE.md` uncommitted.
  - Affected criteria: `AC-027`, `AC-032`, `AC-049`, `AC-050`, `AC-053`, `AC-066`,
    `AC-067`, `AC-069` and `AC-076`.
  - Limits: no paid call and no Docker command ran, and the real program was not
    run again. That a background subagent prints these events, and that Claude Code
    starts a turn when a job ends, rests on the recordings in the design. The
    owner's next runs show it in the study container.

### Suspended Assignment 1

`Recovery Frame`: `1` `Recovery Reason`:
`Owner rework: narrow checklist checks M2-01 and M2-02 to updates only (AC-010), fix the skill-loaded check for the role command that Claude Code 2.1.319 replays, add a stand-in rule that ends a request when the agent only offers work beyond it, and count "Use your best judgment." replies toward the stall limit.`
`Purpose`: `CORRECTION` `Target`:
`The stand-in rule for offers of more work, and "Use your best judgment." replies counted toward the stall limit`
`Assessed Inputs`:
`lib/standin.mjs 952c9ea461ef; prompts/standin-rules.md, standin.md, standin-check.md, PLAN.md and README.md unchanged; changed files as listed in the note above`
`Next Action`:
`Reconcile DEV-004, DEV-007 and DEV-014 with the corrected scope and design, set the plan to PROPOSED for the owner's approval of the two stand-in changes, then implement them, run lh2 selftest and plan the reruns for frame 1.`

- Scope gap found while the owner reviewed this plan, 22 Dec 2026, not coded
  around. DEV-017 uses the design's rules, and they still send "Continue." to an
  agent that reports the request done and offers nothing. `AC-061` covers only
  finished work with an offer, and `AC-062` lists the only rule changes the plan
  may take, so Scoper settles it and then Architect the rule text. The plan stays
  `PROPOSED`, and no build file changed. Evidence, read from the saved smoke
  records:
  - `smoke-b` milestone 1: all 9 "Continue." replies (turns 2, 5, 8, 12, 15, 18,
    21, 24 and 28) answered a message that reported committed, finished work and
    offered nothing, except that turn 24 also named a later step that waits for a
    deployment. The agent's next message offered more work all 9 times. Rule 4
    set off the offers that rule 2 then took. The work was first reported
    finished and committed at turn 2, and the milestone ran to turn 29.
  - `smoke-a` milestone 1, session 11: the one "Continue." went to a role that
    reported only its own review done and handed over no command. The request was
    not finished, so "Continue." was right there. A corrected rule has to tell a
    role's finished step from a finished request.
  - In versions A and C the driver refuses `next_request` until this milestone's
    cycle is signed off, and 3 invalid actions in a row fail the attempt. So a
    rule that chooses `next_request` too early there costs an attempt, where
    "Continue." does not.

### Suspended Assignment 2

`Recovery Frame`: `2` `Recovery Reason`:
`AC-061 ends a request only when the agent reports it done and also offers more work, so finished work with no offer still gets "Continue." under stand-in rule 4. The owner questioned this, and smoke-b shows it: all 9 "Continue." replies went to finished, committed work, and the agent offered more work right after each one.`
`Purpose`: `CORRECTION` `Target`:
`DEV-017 and DEV-018, proposed and not yet approved`
`Assessed Inputs`:
`Scope and design at commit 77a0f1f2; lib/standin.mjs 952c9ea461ef; prompts, PLAN.md and README.md unchanged; lh2 selftest 140 passed, 0 failed`
`Next Action`:
`Revise DEV-017 to the corrected rule text, check whether DEV-018 still matches the design, and present the PROPOSED plan for the owner's approval. Then implement both steps and settle the reruns for frame 1.`
