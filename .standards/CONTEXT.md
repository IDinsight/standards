# Project Context

## Project Baseline

- The repository is the S.T.A.N.D.A.R.D.S. framework (`@idinsight/standards`,
  `package.json` version `0.15.2`): an installer CLI, a runtime of workflow
  tools, a protocol, and nine role skills for coding agents.
- The active cycle builds an evaluation study, not framework code. The owner's
  plan is `graveyard/long_horizon_evals_v2/PLAN.md` (gitignored, local only).
  It is the authoritative description of the study; this file does not restate
  it.
- `graveyard/long_horizon_evals_v2/` holds only `PLAN.md` (and an empty
  `.claude/.cc-writes/` folder that Claude Code made). Nothing of the study is
  built yet.
- Branch `tz6/evals`. Working tree clean apart from this cycle's workflow files.

## Stack and Tooling

- Node.js ESM throughout (`"type": "module"`), `engines.node >=22.12.0`, pnpm
  `10.34.5` (`packageManager`). Local machine: Node `v23.10.0`, pnpm `10.34.5`.
- Installer dependency: `@clack/prompts` (`1.9.0` at `v0.15.2`, `1.8.1` at
  `v0.15.0`). The runtime tools in `runtime/` have no dependencies.
- The eval workspace package `evals/` (gitignored contents, unpacked from a
  Drive archive) depends on `@anthropic-ai/sdk` `0.130.0` and `yaml` `2.9.1`;
  both are installed in the local checkout.
- Local Claude Code: `2.1.319`. Published on npm on 21 Dec 2026: `latest` and
  `next` `2.1.353`, `stable` `2.1.352`.
- `docker` is installed on the host (`/usr/local/bin/docker`). The owner runs
  every Docker command; this cycle runs none.

## Structure and Boundaries

- `bin/standards.js`, `lib/` — the installer CLI (`install`, `reset`,
  `uninstall`).
- `runtime/` — the tools the installer copies to `.standards/bin/` (`check`,
  `cycle`, `artifact`, `id`, `invocation`, `hook`).
- `skills/<role>/` — role skills; `skills/<role>/references/` holds the 25
  shipped references. `skills/*/evals/` is never installed
  (`lib/installer.js` `NOT_INSTALLED = /^evals\//`).
- `PROTOCOL.md`, `protocol/` — the protocol the installer copies.
- `evals/` — the local eval harness (see External Systems and Data). Its
  `harness/`, `references/`, `catalog/`, `fixtures/`, `cli.mjs`, `runs/` and
  `spend.jsonl` are gitignored by `evals/.gitignore`.
- `graveyard/` — gitignored retired work. `graveyard/long_horizon_evals_v1/`
  holds the scrapped long-horizon study (design, `harness/`, `runs/`).
  `graveyard/long_horizon_evals_v2/` is this cycle's build location.

## Nearest Analogues

- `evals/harness/references/build-b.mjs` — builds the local tag
  `eval/noref-0.15.0` from `v0.15.0` plus `evals/references/version-b.patch`:
  temporary index, removes the 25 `skills/*/references/**` files, applies the
  patch with `git apply --cached --whitespace=nowarn`, `commit-tree` with a
  fixed author, date and message, checks a fixed `EXPECTED_SHA`, then writes
  the tag with `git update-ref` (never `git tag`). `--check` builds in a
  throwaway object directory. It is fixed to `v0.15.0` (`BASE_COMMIT`
  `184b5b41…`) and imports `../lib/config.mjs`. The version C build differs
  only in its base (`v0.15.2`, commit `39263824…`), tag and expected hash.
- `evals/harness/lib/framework.mjs` `frameworkAt(commit)` — exports a commit
  with `git archive` into `$TMPDIR/standards-eval-framework/<sha>-h` and
  symlinks the checkout's `node_modules` so `bin/standards.js` can import
  `@clack/prompts`.
- `evals/harness/run.mjs` lines 105-111 — the first study's Claude Code
  command: `claude -p … --model --effort --output-format stream-json
  --verbose --include-hook-events --permission-mode bypassPermissions
  --max-budget-usd … --setting-sources project,local --strict-mcp-config
  --disallowedTools WebFetch WebSearch`. The new study drops the budget flag
  (no spending limits).
- `evals/harness/Dockerfile` — runner image: pinned `node:22-bookworm-slim`
  digest, global `@anthropic-ai/claude-code@<version>` and `pnpm`, git,
  `python3`, `python3-pytest`, unprivileged user `runner` (uid 1001; Claude
  Code refuses `bypassPermissions` as root), `/work`, empty
  `/home/runner/.claude`, `DISABLE_AUTOUPDATER=1`,
  `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1`. No pip, venv or FastAPI.
  `evals/harness/image.mjs` builds it and records `image.json`.
- `graveyard/long_horizon_evals_v1/harness/env/Dockerfile.python` — a stack
  image on the runner image: uv with Pythons 3.11-3.14, in-container
  PostgreSQL 18 and Redis, a proxy and an offline package store. The new plan
  instead allows public package registries and runs PostgreSQL as a separate
  service per run.
- `graveyard/long_horizon_evals_v1/harness/operator/` — the first study's
  driver: `run.mjs` (session loop; one `claude -p` per turn with
  `--session-id`, then `--resume`), `standin.mjs` (Opus stand-in through
  `lib/anthropic.mjs`, structured quote-only answers), `docker-env.mjs`
  (containers, networks, labels), and `fake-env.mjs` (an in-memory fake
  environment and fake `claude` that writes stream-json, used by
  `selftest-run.mjs`). The plan replaces per-turn `claude -p` with one
  long-lived process per session (`--input-format stream-json`).
- `evals/harness/lib/trace.mjs` `parseTranscript` — parses Claude Code
  stream-json output (tool calls, text, `result` events with
  `total_cost_usd`, `usage`, `num_turns`, `duration_ms`).
- `evals/harness/lib/anthropic.mjs` — SDK wrapper: refuses unless
  `EVAL_ALLOW_MODEL=1`, logs usage and cost to `evals/spend.jsonl`, takes a
  fake transport via `setTransport()` for tests.

## Commands

- `node .standards/bin/check.mjs` — STANDARDS runtime check (read-only).
- `pnpm test` — `node --test "test/*.test.js"` (framework tests).
- `pnpm lint:js` — ESLint; `graveyard/` and the gitignored `evals/` folders
  are in `globalIgnores`, so the study's code is not linted by it.
- `pnpm evals <command>` — `node evals/cli.mjs`; `pnpm evals references
  build-b [--check]` runs the version B (0.15.0) build.
- `node bin/standards.js install --project <dir> --client claude --mode
  greenfield --yes` — the install command the plan names. Valid flags at
  `v0.15.2`: `--project --client --mode --hooks --no-hooks --yes`; hooks
  default to on for a fresh install.
- Docker image builds, paid runs and judging have no established command for
  this study yet.

## Conventions and Constraints

- Every Node process that imports anything under `evals/harness/` runs with
  `EVAL_ENV_FILE=/dev/null`. `evals/harness/lib/config.mjs` parses the root
  `.env` (which holds the API key) as soon as it is imported, unless
  `EVAL_ENV_FILE` points elsewhere. `build-b.mjs` imports it.
- Never read, print or copy the root `.env` or
  `~/.config/standards-eval/anthropic.env` (explicit user constraint, repeated
  in the first study's handoff notes).
- This cycle makes no paid model calls and runs no Docker commands; the owner
  runs those. The driver and judge steps are tested against a stand-in
  `claude` command (explicit user constraint).
- Agent `claude-sonnet-5-5` at high effort; stand-in and judge
  `claude-opus-5-5` at high effort; no budget or spending limits (explicit
  user constraint). `evals/harness/lib/config.mjs` `PRICES` has both models.
- The harness never copies the key into `process.env`; Docker gets it as
  `-e ANTHROPIC_API_KEY` with the value only in the docker client's
  environment (`evals/harness/lib/credentials.mjs`), and `redactKey` scrubs
  saved files.
- Harness git runs hermetic (`GIT_CONFIG_GLOBAL=/dev/null`,
  `GIT_CONFIG_NOSYSTEM=1`, `core.autocrlf=false`, and others) so builds are the
  same on every machine.
- Local `eval/*` tags are built from fixed inputs and never pushed.
- The pre-commit config runs detect-secrets; commit hashes in harness code
  carry `// pragma: allowlist secret`.
- Owner's standing preferences: US spelling; plain, short wording that defines
  terms at first use; committed docs read as final; no Claude attribution
  trailers in commits or PRs; the owner gets exact commands for every paid or
  Docker step.

## External Systems and Data

- Anthropic API: the only paid service. Key source is the root `.env` or the
  shell (`evals/harness/lib/config.mjs`); variable name `ANTHROPIC_API_KEY`.
- Docker on the host: images, volumes and per-run services are the owner's
  to create.
- npm registry: reachable from this sandbox only when a command lists
  `registry.npmjs.org`.

## Testing and Verification Baseline

- Framework tests: `node --test` in `test/`.
- Eval harness selftest: `evals/harness/selftest.mjs` (173 checks per the
  owner's notes; not run in this audit).
- The first study tested its driver with a fake environment and a fake
  `claude` (`graveyard/long_horizon_evals_v1/harness/operator/fake-env.mjs`,
  `selftest-run.mjs`) with no Docker, model or network. That is the closest
  pattern for testing the new driver against a stand-in `claude`.

## Relevant Existing Behavior

- Tags: `v0.15.2` → `392638249c1dc4a48b578ead5df4c5cd96cfb5c5`; `v0.15.0` →
  `184b5b4170f170b2665b8661acce0cf06830b3c8`; local `eval/noref-0.15.0`
  exists; `eval/noref-0.15.2` does not.
- `v0.15.2` ships 25 references, as `v0.15.0` did. None of the 15 files that
  `version-b.patch` edits changed between the two tags, and no file under
  `skills/*/references/`, `skills/*/SKILL.md`, `protocol/` or `PROTOCOL.md`
  changed. Between the tags only `lib/`, `runtime/`, `skills/*/evals/` and the
  Codex hook template changed. HEAD differs from `v0.15.2` in installed paths
  only in `package.json`.
- Reference line counts at `v0.15.2` match the plan's table (for example
  `developer/references/fastapi.md` 1,162 and
  `architect/references/default-stack.md` 81).
- The installed runtime reads git history (`runtime/lib/core.mjs` `git()`,
  `committedText`) and skips git-based checks when the folder is not a
  repository.
- Next-role handoff text (`PROTOCOL.md`, **Handoff Rules** and **Independent
  Assessment Sessions**): a `Claude Code: /<skill> Continue the active
  workflow from .standards/STATE.md. …` line, with “active recovery” during
  recovery, and a fresh-chat prefix before Tester and Reviewer invocations.
  No invocation is
  emitted at `AWAITING_USER_SIGNOFF`; the user's options there are sign off,
  rework or cancel. Models paraphrase the fresh-chat prefixes in about 1 in 5
  handoffs (skill eval suite notes, Oct 2026).
- A fresh install with hooks adds a Claude Code stop hook that runs `check`
  when workflow files have uncommitted changes and sends the agent back once.
- Claude Code `2.1.319` CLI: `--input-format stream-json` works only with
  `--print`; `--effort` accepts low, medium, high, xhigh, max;
  `--setting-sources`, `--strict-mcp-config`, `--disallowedTools`,
  `--session-id`, `--resume`, `--replay-user-messages` exist.

## Known Unknowns

- Whether a skill slash command (`/scoper …`) sent as a stream-json user
  message is expanded the same way as a `-p` prompt in the version that will be
  pinned. The first study proved skill loading only with `claude -p`.
- Which Claude Code version recognizes `claude-sonnet-5-5` and
  `claude-opus-5-5` without `unrecognized_model`: `2.1.283` did not; no newer
  version has been checked against these models in Docker.

## Evidence

- `graveyard/long_horizon_evals_v2/PLAN.md` — the owner's study plan.
- `package.json`, `evals/package.json`, `eslint.config.mjs`,
  `.pre-commit-config.yaml`, `evals/.gitignore`, `.gitignore` — stack and
  ignore rules.
- `git show v0.15.2:lib/cli.js`, `git show v0.15.2:lib/installer.js` —
  install flags and hook default.
- `git diff --stat v0.15.0 v0.15.2`, `git ls-tree v0.15.2 -- skills` — what
  changed between releases and the reference count.
- `evals/harness/references/build-b.mjs`, `evals/references/version-b.patch`,
  `evals/harness/lib/{config,credentials,anthropic,framework,trace}.mjs`,
  `evals/harness/Dockerfile`, `evals/harness/run.mjs` — harness conventions.
- `graveyard/long_horizon_evals_v1/harness/` (`config.mjs`,
  `env/Dockerfile.python`, `operator/`) — the first study's environment and
  driver.
- `claude --version`, `claude --help`, `npm view @anthropic-ai/claude-code
  dist-tags` — CLI facts on 21 Dec 2026.
