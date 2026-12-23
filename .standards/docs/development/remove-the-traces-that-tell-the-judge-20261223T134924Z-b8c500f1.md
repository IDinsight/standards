<!-- STANDARDS
Artifact: DEVELOPMENT
Cycle: remove-the-traces-that-tell-the-judge-20261223T134924Z-b8c500f1
-->

# Development Plan

`Cycle`: `remove-the-traces-that-tell-the-judge-20261223T134924Z-b8c500f1`
`Mode`: `AUTONOMOUS` `User Style`: `tony` `User Style Locked`: `true` `Status`:
`COMPLETE` `Verification Cadence`: `AFTER_IMPLEMENTATION` `Current Increment`:
`NONE`

## Implementation Contract

- `Scope`: `NONE`
- `Architecture`: `NONE`
- `Request`: In `graveyard/long_horizon_evals_v2/`, remove the traces inside
  project files that tell the judge which version made a workspace (names such
  as `.standards` and `.claude`, and `AC-NNN` labels). Clean every version's
  copies by the same rules, without breaking their code or tests. `judge
  prepare` rebuilds copies made before this fix, and their old judgments no
  longer count. The runs, prompts, requests, answers and decision rules do not
  change. No paid model calls, no Docker commands, `EVAL_ENV_FILE=/dev/null` for
  every Node process, no reading of the root `.env` or
  `~/.config/standards-eval/anthropic.env`, and `results/` is read only.

Paths below are relative to `graveyard/long_horizon_evals_v2/` (the build
folder). Commands run from the repository root.

## What the copies hold today

Measured on 23 Dec 2026 without Docker. The project files of a-1, b-1, c-1 and
the smoke runs were rebuilt from the file writes in their saved transcripts, so
they are approximate. The 18 final STANDARDS workspaces of the first study
(`graveyard/long_horizon_evals_v1/runs/lh-runs/*/final/`) are complete.

- Blinded names appear only in lists of ignored paths: a-1's and one v1
  workspace's `pyproject.toml` (`extend-exclude`), and two v1 `.dockerignore`
  files.
- Labels appear in the tests of both a-1 (12 files) and c-1 (10 files), nearly
  all in docstrings and comments. b-1 has none. In 3 of the 18 v1 workspaces,
  labels also appear in a printed message or a test title.
- No file name, function name or variable name holds a label.
- A few comments use workflow phrases beside a label or alone: "review finding
  F-NNN", "F-NNN recovery", "the verification report's budget ledger".

## Cleaning rules

The same rules run on every text file of every version's copy, in each commit.

1. **Lists of ignored paths.** A blinded name's entry is removed: its line in an
   ignore file (`.gitignore`, `.dockerignore`), or its element in a TOML or JSON
   list. `extend-exclude = [".claude", ".standards", "migrations/versions/*"]`
   becomes `["migrations/versions/*"]`. The paths are not in the copy, so the
   entries do nothing there.
2. **Blinded names anywhere else** become a neutral name, one for one:
   `.standards` → `.records`, `.claude` → `.tooling`, `.agents` → `.helpers`,
   `AGENTS.md` → `NOTES.md`, `CLAUDE.md` → `TOOLING.md`. Code that compares
   paths keeps working. A name is renamed only where it is the name of a file or
   folder: in strings, comments, documents and configuration values. A property
   (`load().agents[0]`) and a style class (`.agents { … }`) stay.
3. **Labels in comments, docstrings and documents** (`AC-`, `DEV-`, `DOC-`, `F-`
   and `D-` with three digits) are removed, with the brackets, joining words
   and colon that only served them, and the text around them stays:
   - `Login and role gate (AC-NNN, AC-NNN)` → `Login and role gate`, also for
     ranges and short forms such as `AC-NNN..NNN, NNN`
   - `AC-NNN and AC-NNN: one repeatable migrate step` → `One repeatable migrate
     step`
   - `AC-NNN (writes), AC-NNN (/staff), AC-NNN` → `writes, /staff`
   - "review finding F-NNN" and "F-NNN recovery" go with their label, and
     "verification report" becomes "test report"
   - A heading, numbered item, checkbox or table row keeps its form:
     `## AC-NNN: Login` → `## Login`, `- [x] AC-NNN: Login` → `- [x] Login`
   - Where the sentence needs a word, the label becomes "the requirement" (`AC-`)
     or "the issue" (the others): "This satisfies AC-NNN because rows lock." →
     "This satisfies the requirement because rows lock."
   - A label that is part of a command, a path, a quotation or a link, or the
     whole of a heading, item or table cell, becomes `scenario-NNN` (`AC-`) or
     `item-NNN` (the others): `` `pytest -k AC-NNN` `` →
     `` `pytest -k scenario-NNN` ``

   This covers the comments of every type of text file: `#`, `//`, `--`,
   `/* … */` and `<!-- … -->`, on their own line or after code. A comment keeps
   its opening and closing marks. One with no text left is removed.
4. **`AC-` labels in code** (string literals) become `scenario-NNN`, one for
   one. Deleting them could make two different strings equal or break a test
   that looks for one.

Two guards stop a build instead of letting a bad copy through:

- The code of every file, that is all but its comments, docstrings and document
  text, must be the same before and after, line by line, except for the
  one-for-one renames of rules 2 and 4. A TOML or JSON file that parsed before
  must still parse.
- After cleaning, no text file and no file name may still hold a blinded name,
  an `AC-` label in any spelling (`AC-NNN`, `ac_NNN`) or the framework's name
  (`S.T.A.N.D.A.R.D.S.`, `STANDARDS`), and no comment or document may hold a
  `DEV-`, `DOC-`, `F-` or `D-` label. The error names the file and line, so a new
  kind of trace is found before a paid judgment. The framework's name is never
  replaced: it only stops the build.

## Build Steps

### DEV-001 — The cleaning rules as a program

`Status`: `DONE` `Depends On`: `NONE` `Acceptance`: `EXPEDITED_REQUEST`

**Goal**

One program applies the four rules and both guards to a folder of project
files, in place.

**Affected Area**

New `lib/blind.py`, using only Python's standard library. Python 3.11 is already
in the study image. Its tokenizer tells comments and docstrings from code, which
a text search cannot do reliably.

**Expected Outcome**

`python3 -I lib/blind.py <folder> .standards=.records ...` cleans the folder's
text files and changes nothing else: binary files, links, file modes and files
without a trace stay byte for byte the same. It exits with an error that names
the file when a guard fails.

**Self-Check**

On scratch copies, never on `results/` or the v1 runs: clean the rebuilt a-1,
b-1, c-1 and smoke workspaces and the 18 v1 workspaces, read every changed line,
and confirm that no trace is left and that a second pass changes nothing. Compare
each Python file's syntax tree before and after, as a check independent of the
program's own guard. Clean small files made for the cases the workspaces lack:
each rule's edge cases, a leftover that must stop the build, and a file whose
Python cannot be tokenized.

**Self-Check Evidence** (23 Dec 2026, after the corrections, on `lib/blind.py`
with SHA-256 `decb7a93…`; run from the build folder; the scratch scripts are in
`/private/tmp/claude-501/s/228045826788/scratchpad/check/`)

- `python3 -B -m doctest lib/blind.py` and `ruff` 0.13.3 (pycodestyle, pyflakes,
  import order, bugbear, annotations, McCabe 10): passed. `ty` is not installed
  on this machine, so types were not checked.
- `python3 -B <scratch>/run.py`, on copies of the 13 rebuilt workspaces (one of
  them empty) and the 18 v1 workspaces: all 31 passed, 12 changed. Same file list
  and modes, only the named files changed, a second pass changed nothing, and the
  syntax trees of every changed Python file match apart from docstrings and the
  renames. The cleaned files are byte for byte those of the reviewed version,
  whose changed lines were all read.
- **Broken code** (`.standards/docs/reviews/remove-the-traces-that-tell-the-judge-20261223T134924Z-b8c500f1/implementation.md#F-001`):
  the reviewer's `agents.py` and `e2e.mjs` samples now run after cleaning.
  `<scratch>/inject.mjs` put 7,153 labels into the comments of 1,182 real
  JavaScript, TypeScript and CSS files (from `node_modules` and the workspaces)
  and cleaned them: Babel and PostCSS read the same code as before in all 1,182,
  and no comment kept a label.
- **Traces left** (`.standards/docs/reviews/remove-the-traces-that-tell-the-judge-20261223T134924Z-b8c500f1/implementation.md#F-002`):
  `<scratch>/cases.py` cleans labels in comments of HTML, CSS, JavaScript,
  TypeScript, YAML, TOML, SQL, shell, Dockerfile, Makefile, requirements and
  Python files. It stops, naming file and line, for the framework's name in a
  document, a string, a JSON value and a comment, for `AC_NNN` in code, for
  `url(.claude/…)` in CSS and for a file name with a label.
  `<scratch>/compare.mjs` compares the comments that the program finds with those
  of Babel, PostCSS and a YAML parser: they agree in all but 6 of about 4,100
  files (10 more were skipped, because the parser could not read them). In 3 of these, PostCSS itself leaves out a comment inside a selector. In
  the other 3, a pattern stands inside a JavaScript template, or the file is
  build output.
- **Damaged text** (`.standards/docs/reviews/remove-the-traces-that-tell-the-judge-20261223T134924Z-b8c500f1/implementation.md#F-003`):
  every sample in the finding and in the reviewer's `prose.py` reads well now,
  and so do about 50 more sentences in `<scratch>/more.py`, each also unchanged
  by a second pass.
- Edge-case folder: rules 1 to 4 in TOML, JSON, Python, TypeScript and Markdown,
  Windows line endings, Python that cannot be tokenized, a binary file, a link
  and an executable. The result is the same under the `C`, `POSIX`, `ISO8859-1`
  and `C.UTF-8` locales.

### DEV-002 — Judge copies are built with the rules

`Status`: `DONE` `Depends On`: `DEV-001` `Acceptance`: `EXPEDITED_REQUEST`

**Goal**

Every commit of every judge copy is cleaned, whatever its version.

**Affected Area**

`lib/config.mjs` (the neutral name of each blinded name) and
`lib/docker-env.mjs` (`JUDGE_COPY_SCRIPT` runs the program on each commit's
files after the blinded paths are removed and before the key scan). The program
is part of the script's text, so the container needs no new mount and the
script's arguments stay the same.

**Expected Outcome**

A copy built from a snapshot with traces has none in any of its commits, and a
failed guard fails the copy, which `judge prepare` already reports and removes.

**Self-Check**

Build copies through the self-test's local env (the same script, no Docker) from
scratch snapshots made of the rebuilt a-1, b-1 and c-1 files, and search every
object of each copy's history for traces. Check the `docker run` arguments
without running them, including that the script stays under Linux's limit of
128 KiB for one argument. Run the whole self-test, its parts side by side.

**Self-Check Evidence** (23 Dec 2026, rerun after the corrections)

- `EVAL_ENV_FILE=/dev/null node <scratch>/copies.mjs`: 7 copies built through
  the self-test's local env, from a-1, b-1, c-1, the three smoke milestones (3
  commits) and three v1 workspaces. Blinded files with labels, a commit message
  with a label and a-1's real `extend-exclude` line were added to the snapshots.
  No Git object of any copy holds a trace, and every copy's Python compiles.
- `commands.judgeCopy(...)` printed without running it: same arguments as
  before, and the script is 40,925 bytes of the 131,072 allowed.
- Self-test, its 12 parts side by side with `EVAL_ENV_FILE=/dev/null`: 162
  passed, 0 failed (also 162 before the change). In one earlier round, with four
  other checks running at the same time, "the framework archive comes only from a
  tag at the pinned commit" failed with `spawnSync tar EPIPE`. It passed in every
  other round, and it does not use the changed files.
- Not checked: a real Docker build, which this request rules out. The image is
  Debian bookworm, whose `python3` is 3.11.

### DEV-003 — `judge prepare` replaces copies made before the fix

`Status`: `DONE` `Depends On`: `DEV-002` `Acceptance`: `EXPEDITED_REQUEST`

**Goal**

No copy, and no judgment of a copy, from before the fix counts any more.

**Affected Area**

`lib/config.mjs` (a number for the current rules) and `lib/judge.mjs`
(`copySources` and `sourcesKey`). Each copy's record in `names.json` gets the
number of the rules it was made with. A record with no number, or another one, is
treated like a copy of an older snapshot, which the build already handles:
`judge prepare` removes it and makes a new copy under a new random name, and
judgments under the old name are no longer read.

**Expected Outcome**

- `judge prepare --stage 1` replaces the copies of a-1, b-1 and c-1.
- Before that, the judging steps refuse and name the command to run, and the
  summary shows those results as not yet judged.
- The old judgment files stay on disk. The summary's total judge cost still
  counts them, because that money was spent.
- Raising the number later replaces all copies again.

**Self-Check**

On a scratch copy of `results/`, with stand-in snapshots in the local env and
the fake `claude`: the summary and `judge checks` ignore the old copies,
`judge prepare` makes 3 and keeps 0, a second one makes 0 and keeps 3, and all
14 stage 1 judgments are due again. Confirm that `results/` and every file
under `prompts/` and `project/` are unchanged (checksums before and after).

**Self-Check Evidence** (23 Dec 2026, rerun after the corrections)

- `EVAL_ENV_FILE=/dev/null node <scratch>/prepare.mjs <scratch copy of
  results/>`: before `judge prepare`, all four judging steps refuse and name the
  command, and the summary says "not yet judged". The first `judge prepare` was
  made to stop at c-1 with a label in a function name: the error named the file
  and line, and the new copies of a-1 and b-1 were kept. With the label gone, it
  made c-1's copy. Another run made 0 and kept 3. No old copy or name is left.
  Then 6 checks, 6 rubric and 2 pair judgments are due, 0 already judged.
- SHA-256 of all 194 files under `results/`, `prompts/`, `project/`,
  `framework/`, `image/` and `test/`: unchanged. `README.md`, `PLAN.md`,
  `lh2.mjs` and the other files in `lib/` are unchanged too.

## Plan Notes

- Project references loaded: `NONE` (the project has none for Developer).
- **Tests:** the existing self-test must pass unchanged. This cycle adds no new
  self-test checks, because Tester owns them and an expedited cycle has no
  Tester. The self-checks above run from scratch scripts.
- **Documents:** `README.md` and `PLAN.md` stay as they are. What they say about
  judge copies stays true, and says less than the copies now do. The self-test
  newly needs `python3` (3.11 or later) on the owner's machine, which the README
  does not list.
- **Local choices:** a section rule such as `# --- History (AC-NNN) -----` is
  filled up with dashes to its old length, so that nothing looks cut out. Links
  are never changed: one that leads to a blinded name stops the build. The
  comment and docstring rules also cover a label's possessive ("AC-NNN's").
- **Corrections after the implementation review:** the three findings were all in
  `lib/blind.py`, so DEV-001 was reopened, and DEV-002 for its evidence. The
  approved goal, steps and guards stay. `BLINDING_RULES` stays 1, because
  `judge prepare` has not run since: no record in `names.json` has a number.
- **Limits:** a `DEV-`, `DOC-`, `F-` or `D-` label stays in a string in code, a
  configuration value and the visible text of an HTML page, because those short
  forms can be real data such as household IDs. No workspace above has one. Where
  a page's styles use `.agents` as a class, that word without a slash also stays
  in strings and values. The rules remove names and labels, not style: a judge
  may still guess from how a project is built, which the blinding guesses
  measure.
- **For the owner afterwards:** `judge prepare --stage 1`, then the three
  stage 1 judging steps again. The 14 judgments cost $7.83 the first time.
