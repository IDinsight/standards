<!-- STANDARDS
Artifact: REVIEW
Cycle: remove-the-traces-that-tell-the-judge-20261223T134924Z-b8c500f1
ReviewKind: IMPLEMENTATION
-->

# Review Report

`Cycle`: `remove-the-traces-that-tell-the-judge-20261223T134924Z-b8c500f1`
`ReviewKind`: `IMPLEMENTATION` `Status`: `COMPLETE` `User Style`: `tony`

## Assessed Inputs and Scope

- Cycle mode `EXPEDITED`. The contract is `Active Work.Request` in
  `.standards/STATE.md` and the approved cleaning rules in the development plan
  (SHA-256, first 16 digits: `0e84a44071aa3aeb`; `dc36fb45eb255c01` in the
  first pass).
- Repository: branch `tz6/evals`, `HEAD` `bc82c29f` (`9217f132` in the first
  pass), clean tracked tree apart from this report and `STATE.md`.
  Git ignores the build folder `graveyard/long_horizon_evals_v2/`, so the
  comparison was made against the Developer's saved copies of the files from before the change.
- Changed files (SHA-256, first 16 digits): `lib/blind.py` `decb7a937bd285c4`
  (new; `57d90ad13c8d3a93` in the first pass), `lib/config.mjs`
  `913ff4c1219477bf`, `lib/docker-env.mjs` `1ddc377e2ee3d158`, `lib/judge.mjs` `95ae18f0929ce78f`. The other files in
  `lib/` are identical to their saved copies.
- Also read: `image/Dockerfile`, `README.md` on judge copies,
  `project/rubric.md`, the users of `currentCopy` and `readNames` in
  `lib/summary.mjs`, the Developer's self-check scripts, and the saved a-1 and
  c-1 transcripts for files that the rebuilt workspaces miss.
- Second pass, after Developer's corrections: by checksum, `lib/blind.py` is the
  only one of the 210 files in the build folder that changed. All of it was read
  again. Conclusions about `config.mjs`, `docker-env.mjs` and `judge.mjs` still
  hold, because those files are the same, and the checks that use them were
  rerun.
- Project references loaded: `NONE`.
- Session: this session holds no authoring history for the work under review.
  The model that wrote it is not known.

Paths below are relative to `graveyard/long_horizon_evals_v2/`.

## Contract and Evidence Assessment

| Obligation | Evidence | Disposition |
| --- | --- | --- |
| Remove the traces from project files | All 31 workspaces cleaned; every changed line read; probe files | Supported; F-002 resolved |
| Same rules for every version | `JUDGE_COPY_SCRIPT` runs one program with the same arguments on every commit | Supported |
| Do not break code or tests | Code guard for every file type; labels put into 497 Python, 522 Markdown and 851 JavaScript, TypeScript and CSS files; compiled copies | Supported; F-001 and F-003 resolved |
| `judge prepare` rebuilds copies from before the fix | `prepare.mjs` rerun on a scratch copy of `results/` | Supported |
| Old judgments stop counting | Same run: all four judging steps refuse before the rebuild; 6 checks, 6 rubric and 2 pair judgments are due after it | Supported |
| Runs, prompts, requests, answers and decision rules unchanged | Only four files in `lib/` differ | Supported |
| No paid calls, no Docker, `results/` read only | SHA-256 of all 210 files in the build folder, the same before and after this review | Supported for this review |

## Checks and Results

All on 23 Dec 2026, with Python 3.11.6 and `EVAL_ENV_FILE=/dev/null` for every
Node process. These are the results of the second pass, on the corrected files.
The first pass ran the same self-test, workspace, copy and rebuild checks on the
earlier `lib/blind.py`, with the same results.

- **Self-test:** its 12 parts, six at a time: 162 passed, 0 failed.
  `python3 -B -m doctest lib/blind.py`: passed.
- **Workspaces:** `lib/blind.py` on scratch copies of the 13 rebuilt and 18
  first-study workspaces: exit code 0 for all, and every file is the same as the
  output of the first pass, whose changed lines were all read. That pass also
  searched for the framework's name, role names, cycle IDs and label forms, and
  found only the two phrases under "Remaining phrases".
- **Copies:** the Developer's `copies.mjs`: 7 copies built, no Git object with a
  trace, all Python compiles.
- **Rebuild:** the Developer's `prepare.mjs` on a scratch copy of `results/`: 3
  old copies replaced, a stopped build kept the finished copies, a second run
  made 0 and kept 3, and 14 judgments are due.
- **Failure cases:** the probe files of the first pass, again through the real
  copy script without Docker, and 24 more small cases (`e2e3.mjs`, `edge2.py`,
  `prose.py`, `agents.py`).
- **Labels in real files:** `inject.py` put 9,087 labels into the comments and
  docstrings of 497 Python files, and 6,031 into 522 Markdown files. After
  cleaning, every Python syntax tree without docstrings is the same, no label is
  left, and a second pass changes nothing. Every document kept its headings,
  items, table rows and pairs of backquotes. The Developer's `inject.mjs`, rerun
  on 851 JavaScript, TypeScript and CSS files: the same code in all, no label
  left in a comment.
- **Size and time:** the copy script is 40,925 bytes of the 131,072 allowed for
  one argument. Files of 1 to 2 MB take up to 1.3 seconds.
- **Nothing else changed:** SHA-256 of all 210 files in the build folder,
  `results/` included, is the same before and after this pass.
- **Probe scripts:** in
  `/private/tmp/claude-501/s/842490740749/scratchpad/`, a temporary folder.

## Findings

All three were found in `lib/blind.py` `57d90ad13c8d3a93`, and the line numbers
refer to that version. No new material finding in the second pass.

### F-001 — Cleaning can break JavaScript, TypeScript and CSS without stopping

`Severity`: `P2` `Status`: `RESOLVED` `Owner`: `DEVELOPER` `FailureType`:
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
- **Reassessment:** resolved in `decb7a937bd285c4`. Both files now run after a
  real copy build, and the comment keeps its marks. `load().agents[0]` and the
  class `.agents` stay as they are, also in Python. The code guard now covers
  every file type. The code of 851 real files stayed the same.

### F-002 — Labels and the framework's name can stay in a copy without stopping it

`Severity`: `P2` `Status`: `RESOLVED` `Owner`: `DEVELOPER` `FailureType`:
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
- **Reassessment:** resolved in `decb7a937bd285c4`. The YAML, HTML, SQL, TOML,
  shell and `//` cases lose their labels. The framework's name stops the build
  and names the file and line, in a document, a docstring and an ignore file.
  Two rare forms can still pass; see "Forms that still pass" below for why they
  do not block this review.

### F-003 — Labels in common places in documents leave damaged text

`Severity`: `P2` `Status`: `RESOLVED` `Owner`: `DEVELOPER` `FailureType`:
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
- **Reassessment:** resolved in `decb7a937bd285c4`. Every row of the table reads
  well now, and 522 Markdown files kept their structure with labels in headings,
  items and sentences.

## Questions, Limitations, and Later Dependencies

- **Docker:** no copy was built in Docker, because the request rules it out. Not
  material for this gate: the same script ran in the local environment, the
  image installs Debian's `python3` 3.11, the script is far below the limit for
  one argument, and a failed build stops before any judgment.
- **Rebuilt workspaces:** a-1, b-1 and c-1 were rebuilt from transcripts and are
  approximate. Not material: the real build runs the same checks on every file.
  "Forms that still pass" below names what those checks do not see.
- **Types:** not checked, because `ty` is not installed. Not material: the
  program ran on every input above.
- **Python on the owner's machine:** the self-test now needs `python3`, and 3.11
  when a TOML file changes. `README.md` does not say so. Not material here,
  since this machine has 3.11.6. Documenter's work is not part of this cycle.
- **Remaining phrases:** a-1's `tests/test_cases.py` will say "the test report's
  budget ledger", and a test title in one first-study workspace keeps "technical
  criterion". The approved rules do not cover these words, so this is not a
  finding.
- **Forms that still pass without a warning:** two, neither of which appears in
  the 31 workspaces.
  - A `DEV-`, `DOC-`, `F-` or `D-` label in a comment that starts with `;` in an
    `.ini` file. None of the workspaces has such a comment line.
  - `.standards`, `.claude` or `.agents` without a slash in a string, such as
    `ignores: [".standards"]` in a JavaScript file, when a line of a page has
    `class="…"` and later the plain word `standards`, `claude` or `agents`. The
    plan's limits mention only the use of the word as a class. None of the
    workspaces triggers this, four of which have web pages, and this study's
    requests ask for none.
- **Stops that need a person:** the build also stops, before any paid judgment,
  when a project file holds the framework's name, when a page's visible text in
  a `.tsx` file holds an `AC-` label, and when a Python file with Windows line
  endings has a comment that holds only labels. The last one prints a Python
  error that does not name the file. None of the workspaces has these. A stop
  means that the rules need an addition before that stage can be judged.
- **Rules number:** no copy has been made with `BLINDING_RULES` 1, so the number
  can stay. A change to the rules after `judge prepare` has run needs a higher
  number.

## Progress and Conclusion

- Inspection is complete. The first pass found F-001 to F-003. The second pass
  checked each correction against its failure case, repeated all earlier checks
  and looked for new defects in the rewritten parts.
- The gate passes: no material finding or gap is open.
- **In plain words:** the work can move forward. Judge copies lose the names and
  labels that gave a version away, their code and documents stay whole, and the
  old copies and judgments no longer count. A real Docker build is still
  untested; the first `judge prepare` will be the first one.
- This cycle has no separate testing, documentation, final review or
  synchronization, so none of those guarantees is given.
