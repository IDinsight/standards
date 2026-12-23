<!-- STANDARDS
Artifact: REVIEW
Cycle: remove-the-traces-that-tell-the-judge-20261223T134924Z-b8c500f1
ReviewKind: IMPLEMENTATION
-->

# Review Report

`Cycle`: `remove-the-traces-that-tell-the-judge-20261223T134924Z-b8c500f1`
`ReviewKind`: `IMPLEMENTATION` `Status`: `BLOCKED` `User Style`: `tony`

## Assessed Inputs and Scope

- Cycle mode `EXPEDITED`. The contract is `Active Work.Request` in
  `.standards/STATE.md` and the approved cleaning rules in the development plan
  (SHA-256, first 16 digits: `dc36fb45eb255c01`).
- Repository: branch `tz6/evals`, `HEAD` `9217f132`, clean tracked tree apart
  from this report. Git ignores the build folder
  `graveyard/long_horizon_evals_v2/`, so the comparison was made against the
  Developer's saved copies of the files from before the change.
- Changed files (SHA-256, first 16 digits): `lib/blind.py` `57d90ad13c8d3a93`
  (new), `lib/config.mjs` `913ff4c1219477bf`, `lib/docker-env.mjs`
  `1ddc377e2ee3d158`, `lib/judge.mjs` `95ae18f0929ce78f`. The other files in
  `lib/` are identical to their saved copies.
- Also read: `image/Dockerfile`, `README.md` on judge copies,
  `project/rubric.md`, the users of `currentCopy` and `readNames` in
  `lib/summary.mjs`, the Developer's self-check scripts, and the saved a-1 and
  c-1 transcripts for files that the rebuilt workspaces miss.
- Project references loaded: `NONE`.
- Session: this session holds no authoring history for the work under review.
  The model that wrote it is not known.

Paths below are relative to `graveyard/long_horizon_evals_v2/`.

## Contract and Evidence Assessment

| Obligation | Evidence | Disposition |
| --- | --- | --- |
| Remove the traces from project files | All 31 workspaces cleaned; every changed line read; probe files | Met for the workspaces at hand. F-002 for traces that pass silently |
| Same rules for every version | `JUDGE_COPY_SCRIPT` runs one program with the same arguments on every commit | Supported |
| Do not break code or tests | Python token guard; syntax trees; compiled copies; probe files | Supported for Python. F-001 for JavaScript, TypeScript and CSS, F-003 for documents |
| `judge prepare` rebuilds copies from before the fix | `prepare.mjs` rerun on a scratch copy of `results/` | Supported |
| Old judgments stop counting | Same run: all four judging steps refuse before the rebuild; 6 checks, 6 rubric and 2 pair judgments are due after it | Supported |
| Runs, prompts, requests, answers and decision rules unchanged | Only four files in `lib/` differ | Supported |
| No paid calls, no Docker, `results/` read only | SHA-256 of all 210 files in the build folder, the same before and after this review | Supported for this review |

## Checks and Results

All on 23 Dec 2026, with Python 3.11.6 and `EVAL_ENV_FILE=/dev/null` for every
Node process.

- **Self-test:** its 12 parts, side by side: 162 passed, 0 failed.
  `python3 -m doctest lib/blind.py`: passed.
- **Workspaces:** `lib/blind.py` on scratch copies of the 13 rebuilt and 18
  first-study workspaces: exit code 0 for all. Every changed line was read. A
  wider search (framework name, role names, cycle IDs, label forms) found no
  further name or label that a judge copy would hold, only the two phrases under
  "Remaining phrases". The scope draft in the rebuilt a-1
  folder was moved into `.standards/` in the run, so it is not in the snapshot.
- **Copies:** the Developer's `copies.mjs`: 7 copies built, no Git object with a
  trace, all Python compiles.
- **Rebuild:** the Developer's `prepare.mjs`: 3 old copies replaced, a stopped
  build kept the finished copies, a second run made 0 and kept 3.
- **Probe copy:** one copy built through the self-test's local environment (the
  real script, no Docker) from small files made for this review. The build
  succeeded and its content shows F-001, F-002 and F-003.
- **Probe scripts:** `edge.py`, `prose.py`, `agents.py` and `e2e.mjs` in
  `/private/tmp/claude-501/s/842490740749/scratchpad/`, a temporary folder.

## Findings

### F-001 — Cleaning can break JavaScript, TypeScript and CSS without stopping

`Severity`: `P2` `Status`: `OPEN` `Owner`: `DEVELOPER` `FailureType`:
`IMPLEMENTATION`

- **Reference:** `lib/blind.py:132` (`_clean_block`), `lib/blind.py:177`
  (`_clean_lines`), `lib/blind.py:408` (`_name_pattern`), `lib/blind.py:576`.
- **Failure case 1:** a block comment whose first line holds only labels, with
  no star on the next line:

  ```js
  /* AC-NNN, AC-NNN
     Login form */
  export const x = 1;
  ```

  The first line is dropped with its `/*`, and `Login form */` stays as code.
- **Failure case 2:** the property `agents` after `)`, `]` or `?`, as in
  `load().agents[0]`. It is renamed to `.helpers`, while the object still says
  `agents`. The CSS class `.agents` is renamed too, while the HTML keeps it. In
  Python the same code stops the build with "would change its code".
- **Impact:** the judge gets code that does not run and marks down a version for
  a fault that the cleaning made. Only versions with labels can meet case 1.
- **Evidence:** in the probe copy, `node` ran the first file before the build
  and failed after it with `SyntaxError: Unexpected identifier 'form'`. The
  build reported success. In a separate run, the second case changed from exit
  code 0 to a `TypeError`. The first study has four workspaces with TypeScript
  or JavaScript. None of the 31 workspaces hits either case.
- **Smallest correction:** a comment keeps its opening and closing marks, and a
  blinded name is renamed only where it is a file or folder name, not a property
  or a class. If a file of these types could still change outside its comments
  in another way than the renames, the build stops, as it does for Python.
- **Reassessment:** not yet.

### F-002 — Labels and the framework's name can stay in a copy without stopping it

`Severity`: `P2` `Status`: `OPEN` `Owner`: `DEVELOPER` `FailureType`:
`IMPLEMENTATION`

- **Reference:** `lib/blind.py:107` (`_LEFT_LABEL`), `lib/blind.py:177`
  (`_clean_lines`), `lib/blind.py:389` (`_find_left`); rule 3 and the guards in
  the plan.
- **Failure case:** rule 3 removes `DEV-`, `DOC-`, `F-` and `D-` labels from
  comments. Outside Python this happens only when the comment starts its line
  with the file type's usual mark. These stay as they are:
  - `name: tests # review finding F-NNN, DEV-NNN` (YAML, TOML, shell; the same
    for `//` after code)
  - `<!-- F-NNN recovery, see DEV-NNN -->` (HTML)
  - `/* DEV-NNN */` (SQL)
  - `S.T.A.N.D.A.R.D.S.` and `STANDARDS` in any file, such as a README sentence,
    or the comment above a removed `.gitignore` entry
- **Impact:** the last check looks only for blinded names and `AC-` labels, so
  the build succeeds and nobody learns of the trace before the judgments are
  paid for. The plan's limits name only labels inside strings in code.
- **Evidence:** the probe copy was built with exit code 0 and still holds the
  YAML, HTML and README lines above. `edge.py` shows the others. None of the 31
  workspaces holds one of these traces.
- **Smallest correction:** no such label is left in a comment or a document of
  any text file, and the build stops, naming the file and line, when one is left
  there or when the framework's name is left anywhere. Labels inside strings in
  code may stay, as the plan says.
- **Reassessment:** not yet.

### F-003 — Labels in common places in documents leave damaged text

`Severity`: `P2` `Status`: `OPEN` `Owner`: `DEVELOPER` `FailureType`:
`IMPLEMENTATION`

- **Reference:** `lib/blind.py:36` (`_LABEL`), `lib/blind.py:65` (`_TIDY`),
  `lib/blind.py:573`; rule 3 in the plan ("the text around them stays").
- **Failure case:**

  | Before | After |
  | --- | --- |
  | `## AC-NNN: Login` | `##: Login` (no longer a heading) |
  | `1. AC-NNN: Export` | `1.: Export` (no longer a list item) |
  | `- [x] AC-NNN: Login` | `- [x]: Login` |
  | ``Run `pytest -k AC-NNN` first.`` | ``Run `pytest -k first.`` |
  | `This satisfies AC-NNN because rows lock.` | `This satisfies because rows lock.` |

- **Impact:** only versions that use labels get these cuts. They lower the
  documents that the rubric scores under "Docs match the code", and they show
  the judge that something was removed, which is a trace of its own.
- **Evidence:** the probe copy's `README.md` and `prose.py`. No document in the
  31 workspaces held a label; all of theirs were in tests and code comments,
  where the cleaned text reads well.
- **Smallest correction:** a heading, numbered item or checkbox stays one and
  loses the colon or dash that followed the label. A label inside backquotes
  with other text gets its neutral form (`scenario-NNN`), so that the command
  stays whole and matches the renamed code. A label that is a needed word of its
  sentence gets a neutral word instead of a gap.
- **Reassessment:** not yet.

## Questions, Limitations, and Later Dependencies

- **Docker:** no copy was built in Docker, because the request rules it out. Not
  material for this gate: the same script ran in the local environment, the
  image installs Debian's `python3` 3.11, the script is far below the limit for
  one argument, and a failed build stops before any judgment.
- **Rebuilt workspaces:** a-1, b-1 and c-1 were rebuilt from transcripts and are
  approximate. Not material: the real build runs the same checks on every file.
  F-002 names what those checks do not see.
- **Types:** not checked, because `ty` is not installed. Not material: the
  program ran on every input above.
- **Python on the owner's machine:** the self-test now needs `python3`, and 3.11
  when a TOML file changes. `README.md` does not say so. Not material here,
  since this machine has 3.11.6. Documenter's work is not part of this cycle.
- **Remaining phrases:** a-1's `tests/test_cases.py` will say "the test report's
  budget ledger", and a test title in one first-study workspace keeps "technical
  criterion". The approved rules do not cover these words, so this is not a
  finding.
- **Rules number:** no copy has been made with `BLINDING_RULES` 1 yet, so the
  corrections can keep that number. If `judge prepare` runs before they are
  done, the number must go up.

## Progress and Conclusion

- Inspection is complete for the inputs above. Next: Developer corrects F-001 to
  F-003, then Reviewer repeats the probes, the 31 workspaces, the self-test and
  the rebuild check on the changed files.
- The gate does not pass, because three material findings are open.
- **In plain words:** the main job works. Old judge copies are replaced, their
  judgments stop counting, and the workspaces we have come out clean and intact.
  The cleaner has three gaps with files it has not met yet: it can break
  JavaScript or CSS, it can leave some labels or the STANDARDS name behind
  without a warning, and it can leave broken headings and commands in documents.
  Developer needs to fix these before the paid judging.
