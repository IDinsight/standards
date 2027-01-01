<!-- STANDARDS
Artifact: DEVELOPMENT
Cycle: add-project-memory-and-raise-the-20261230T212409Z-217aec9f
-->

# Development Plan

`Cycle`: `add-project-memory-and-raise-the-20261230T212409Z-217aec9f` `Mode`:
`STEPWISE` `User Style`: `tony` `User Style Locked`: `true` `Status`:
`COMPLETE` `Verification Cadence`: `AFTER_IMPLEMENTATION`
`Current Increment`: `NONE`

## Implementation Contract

- `Scope`:
  `.standards/docs/scope/add-project-memory-and-raise-the-20261230T212409Z-217aec9f.md`
- `Architecture`:
  `.standards/docs/specs/add-project-memory-and-raise-the-20261230T212409Z-217aec9f.md`
- `Request`: `Add project memory (part 1), and separately raise the discovery
  read limit from 2 MiB to 4 MiB (part 2).`

DEV-001 to DEV-007, DEV-010 and DEV-011 are part 1. DEV-008 is part 2. DEV-009
checks both together and runs last.

Commands under **Self-Check** run from the repository root. "The sample project"
is a throwaway folder outside this repository, made with:

```bash
mkdir -p /tmp/memory-demo
node bin/standards.js install --project /tmp/memory-demo --yes
```

## Build Steps

### DEV-001 — A tool creates memory files

`Status`: `DONE` `Depends On`: `NONE` `Acceptance`:
`AC-001, AC-003, AC-004, AC-005, AC-041`

**Goal**

`memory.mjs new --title "<title>"` creates or finds the right file in
`standards-memory/` and prints its path.

**Affected Area**

- Create `runtime/memory.mjs`, and `runtime/project-memory.md` as the source of
  the folder's `README.md`.
- Change `slugFor` in `runtime/cycle.mjs` to accept the word it falls back to,
  so a title with no Latin letters gives `note` and not `cycle`.

**Expected Outcome**

- With no active cycle, each call creates a new file in `notes/`, with `-2`,
  `-3` and so on when the name is taken. With an active cycle, or with
  `--cycle <id>` for a past one, it creates one file in `cycles/`, and later
  calls print `existing <path>` and change nothing.
- The first call also creates the marked `README.md`. It explains the format,
  how to add an entry with and without the tool, the ban on secrets and personal
  data, and what ignoring the folder in Git means.
- It writes nothing and exits with an error when the `README.md` or its marker
  is missing, when a path is a symlink or another unsafe file, when the cycle
  file belongs to another cycle, or when `STATE.md` cannot be trusted.

**Self-Check**

For the sample project, from a different working directory:

```bash
node /tmp/memory-demo/.standards/bin/memory.mjs new --title "Keep numbers"
```

Run it twice, then with an active cycle, with `--cycle`, and for each refusal
above. Run Prettier on a created entry and confirm that the tool still
recognizes it. Then `pnpm run test:runtime`. No model requests.

Result, on the working tree after `1b212310`, in a throwaway installation made
from this source and called from `/`:

- Allocation: three notes with one title gave three files, and a title in
  Chinese characters gave `-note.md`. An active cycle, a cycle awaiting sign-off
  and `--cycle` for a past one each gave one entry, and later calls printed
  `existing` and left it unchanged, including after Prettier and with CRLF line
  endings. A signed-off or canceled cycle gave a note. Eight calls at once for
  one cycle gave one `created` and seven `existing`.
- Refusals: 39 cases exited with an error and left `standards-memory/`
  unchanged. They cover arguments, `STATE.md`, the folder and its `README.md`,
  symlinks, a FIFO, hard links and entries of another cycle. A control command
  that writes and then fails was reported as a failure, so the comparison can
  detect a write.
- `pnpm run test:runtime`: 252 passed, 0 failed. ESLint, Prettier on `runtime/`
  and markdownlint reported no issues.
- The README then gained the `YYYY-MM-DD` date format at the user's request. A new
  installation copied it unchanged with the first note, and Prettier and
  markdownlint passed again. No code changed after the test run.

**Implementation Notes**

- The tool also refuses when `STATE.md` has no cycle ID but its workflow state
  is not a starting state, because the ID may have been lost.
- `README.md` with a second hard link is refused, like an entry.

**Correction**

Reopened by recovery frame 1 (AC-002, AC-011, AC-014).

- Cause: the tool returned for a finished cycle before it looked at the cycle ID,
  and for an active cycle it only required some cycle mode. Discovery already
  checks that the ID, workflow state, modes and completion policy fit together.
  The tool had a second, weaker version of that check.
- Correction: one shared check in `runtime/lib/state.mjs`, moved from discovery
  without changing its rules, and used by both. The tool runs it before it
  chooses a file, also with `--cycle`. Valid notes after a finished cycle keep
  working.

Result, on the working tree after `1788b12b`, with SHA-256 prefixes
`524a997dbe40` (`runtime/memory.mjs`), `90a99d86cb99`
(`runtime/lib/state.mjs`) and `a7351950f58e` (`runtime/lib/invocation.mjs`):

- `node --test --test-name-pattern="^memory " test/runtime.test.js`: 4 passed
  and the malformed retained ID test failed before the change. All 5 pass now.
- A throwaway script tried 3,456 states: each project mode, workflow state, cycle
  mode and completion policy, with an unset, a valid and a malformed ID, and each
  of these again with a pending expedited mode, an unknown handoff kind and
  active recovery. Discovery gave the same output before and after the change for
  all of them. The tool accepted 156 states, which are the ones discovery
  accepts, and chose a cycle entry or a note correctly. It refused 3,300, with
  and without `--cycle`, and created nothing. `check` reported a problem for each
  refusal.
- The tool also refused a missing, conflicted or invalid `MODE.md`, a missing
  `STATE.md`, and a `STATE.md` with only the closing conflict mark. It accepted
  a `STATE.md` with a byte order mark and CRLF line endings.
- All of `test/`, run in four parallel parts: 416 passed, 0 failed. ESLint
  reported no issues.
- The change edits `runtime/lib/invocation.mjs`, so the discovery evidence for
  part 2 needs to be reconciled against it. The read limit and `boundedFile` did
  not change.

**Second Correction**

Reopened by the recovery frame `Memory accepts a missing cycle ID after
NEW_CYCLE and conflicting headers.` (AC-002, AC-011, AC-014).

- Cause: the tool decided with rules that were weaker than the ones they stand
  for. For `STATE.md` it used the check that discovery needs for reading, which
  does not compare the handoff with the cycle ID. For an entry it counted only
  the `Cycle` lines that were already written correctly, so it did not see a
  second one that was not.
- Correction for `STATE.md`: the tool now runs the checker's own rules for the
  state (`stateProblems` in `runtime/check.mjs`) before it chooses a file, also
  with `--cycle`, and prints the problems. This includes the comparison with the
  last commit, so a reused ID of a finished cycle is refused too. Two rules that
  the checker does not have are in the tool. `SIGNOFF` and `CANCEL` must go with
  a finished cycle and no other handoff may, and a request, recovery or
  obligation without a cycle ID is refused.
- Correction for an entry: the tool collects every line that names a cycle,
  whatever its spacing, case or Markdown. It accepts the file only when there is
  one such line and it is `Cycle: <id>`. The title is left out, and a list item
  about another kind of cycle, such as `- Cycle: 14 days`, is accepted.
- Discovery and what the checker reports did not change. A missing scope, design
  or plan path in an active cycle does not stop the tool, because the cycle is
  clear.

Result, on the working tree after `152b08db`, with SHA-256 prefixes
`bec18e6068b1` (`runtime/memory.mjs`) and `52d777a773be`
(`runtime/check.mjs`):

- The two tests that Tester added failed before the change. All 7 memory tests
  pass now.
- A throwaway script tried 19,008 states: each project mode, workflow state,
  cycle mode, completion policy and handoff kind, with an unset, a valid and a
  malformed ID, with and without a request. The checker gave the same output
  before and after the change for all of them. The tool ran for the 268 states
  that the checker accepts and for 7,106 others. It chose a note or an entry
  correctly, or refused and wrote nothing. The only problems it did not act on
  were missing record paths and a checkpoint outside its route, with a clear
  active cycle.
- 34 entries with a missing, repeated or differently written `Cycle` line were
  refused and left unchanged. 13 valid entries were accepted, including CRLF
  line endings, a byte order mark, a title that starts with `Cycle:` and facts
  about other cycles.
- 13 cases with Git history or an interrupted update behaved correctly, also
  with `--cycle`. This cycle's own `STATE.md`, with active recovery, selected its
  own entry in a throwaway project.
- All 418 tests passed, in parallel parts: 184 in `test/runtime.test.js`, 233 in
  the other files, and the package test. ESLint reported no issues.

**Third Correction**

Reopened by recovery frame 1 (`Memory accepts merge conflicts and false headers.
Setup skips a program.`), for `.standards/docs/reviews/add-project-memory-and-raise-the-20261230T212409Z-217aec9f/implementation.md#F-001`
and
`.standards/docs/reviews/add-project-memory-and-raise-the-20261230T212409Z-217aec9f/implementation.md#F-002`
(AC-003, AC-011, AC-014, AC-041, AC-044).

- Common cause: the tool took a sign of the answer for the answer itself. Text
  without conflict marks stood for a resolved merge, and a `Cycle` line anywhere
  in the file stood for the entry's header.
- Correction for a merge: `unmergedFiles` in `runtime/lib/core.mjs` reads what
  Git lists as unmerged. The checker already had this code, and now both use it.
  The tool refuses when `STATE.md` or `MODE.md` is in that list, on every route
  and before it prepares the folder. Other unmerged files do not stop it. A
  project outside Git works as before.
- Correction for an entry: only the first line after the title can name the
  entry's cycle. Any other line that names one is refused, also when it is
  indented, quoted or a heading. List items stay facts, including the lines that
  a formatter wrapped. The same check serves reuse and a creation race.
- An entry whose `Cycle` line is not directly after the title is now refused.
  The tool always writes it there.

Result, on the working tree after `390d8968`, with SHA-256 prefixes
`c23f9c3d0b01` (`runtime/memory.mjs`), `91f1604314e7` (`runtime/check.mjs`) and
`11d98f5e58a9` (`runtime/lib/core.mjs`), on macOS with Node 23.10.0:

- A throwaway script tried 48 unmerged states: `STATE.md` or `MODE.md`, four sets
  of versions in Git, the project at the root or in a folder of the repository,
  and all three routes. Before the change the tool saved a file in all 48. Now it
  refuses them and writes nothing. After `git add`, it creates the file. It also
  works without Git and with an unmerged source file.
- A real `git merge` of two branches with different cycles gave the same result
  with either version in the working copy. The checker reported the conflict as
  before.
- 17 valid entries were accepted and 25 others refused, and no file changed.
  Before the change, 16 of the 25 were accepted, including both examples from the
  review. The valid ones include `- Cycle: 14 days.`, a wrapped fact, CRLF line
  endings, a byte order mark and a title that starts with `Cycle:`. An entry
  formatted by Prettier was still found.
- All 188 tests in `test/runtime.test.js` and the 234 in the other files passed.
  The package test is part of DEV-009. ESLint reported no issues.
- Limits: when Git cannot run, the tool sees only conflict marks, like the
  checker. Eight calls at the same moment create one file, but some of the other
  calls can exit with an error instead of `existing`. The version before this
  change did the same.

**Fourth Correction**

Reopened by recovery frame 2 (`Memory accepts a second cycle ID inside an
indented code block.`), for AC-003, AC-011, AC-014 and AC-041.

- Cause: the tool guessed from one line what the next line was. It took any
  indented line as the wrapped text of a list item, so the first line of an
  indented block hid the `Cycle:` line after it. The same guess also failed
  without a fence, and for a code block, quote or heading inside a list item.
- Correction: `sectionsNameCycle` in `runtime/memory.mjs` reads the sections from
  top to bottom and follows the open list items and code blocks. Only a wrapped
  line in a list item's text may start with `Cycle:`. Reuse and a creation race
  still share this check.
- The header check, the message and the rule for direct edits did not change. The
  rule already names indented lines and code blocks.

Result, on the working tree after `1c268910`, with SHA-256 prefix `e6fe9f8c24be`
(`runtime/memory.mjs`), on macOS with Node 23.10.0:

- `node --test --test-name-pattern='^memory ' test/runtime.test.js`: all 13
  passed, including the one that Tester reported as failing.
- A throwaway script ran the installed tool before and after the change on 46
  entries, each with LF and CRLF line endings. Of the 28 that must be refused,
  the old tool accepted 23. Now all 28 are refused, with the path in the message
  and nothing on stdout. All 18 valid entries are still accepted. No file
  changed.
  - Refused: fenced and indented code blocks, outside and inside a list item,
    with a list inside them, with a tab, or not closed, and a quote, a heading,
    HTML or a separate paragraph in a list item.
  - Accepted: `- Cycle: 14 days.`, and wrapped text in bulleted, numbered and
    nested items, in an item's second paragraph, and after a closed code block.
- An entry that Prettier had wrapped before `cycle: 14 days` was still found.
- All 426 tests outside the package test passed, in parallel parts: 190 in
  `test/runtime.test.js` and 236 in the other files. None were skipped or
  canceled. ESLint reported no issues. The package test is part of DEV-009.
- Limits:
  - The tool follows the Markdown that entries use and is not a full parser. In
    unusual text, such as a wrapped line that starts with `cycle:` right after a
    code block in the same item, it refuses the entry.
  - Wrapped text in a list item stays a fact, also when it holds a cycle ID.
  - The creation race was not repeated, because its code did not change.

**Fifth Correction**

Reopened by recovery frame 2 (`A deeply indented fence can hide a second cycle ID
in a code block.`), for AC-003, AC-011, AC-014 and AC-041.

- Cause: the tool had its own small Markdown reader, which decided whether an
  indented `Cycle:` line was wrapped text or part of a code block. Each place
  where it differed from real Markdown could hide a second cycle ID. The reported
  fence is one such place. A comparison with markdown-it 15.0.3 on random entries
  found more: HTML blocks, empty list items, underlined headings, and a code block
  that ends with its list item.
- Correction: the reader is gone. `sectionLineNamesCycle` in `runtime/memory.mjs`
  looks only at the line. A line that starts with the label counts when it holds
  a cycle ID, when nothing follows the label, or when it is not indented. An
  indented line such as `cycle: 14 days` stays allowed, because a formatter
  writes it when it wraps a fact. Quotes and headings always count.
- A line break made of a single CR also ends a line now, as it does in Markdown.
- Reuse and a creation race still share this check. The header check, the message
  and the rule for direct edits did not change.

Result, on the working tree after `ba4e9adb`, with SHA-256 prefix `1a065c605bb2`
(`runtime/memory.mjs`), on macOS with Node 23.10.0:

- A throwaway script ran the installed tool before and after the change on 36
  entries, each with LF and CRLF line endings, and each for reuse and for a
  simulated creation race. In the race, the first lookup of the file reports that
  it is missing. The old tool was wrong for 12 entries: it accepted 10 of the 24
  that must be refused, including the reported one, and refused 2 of the 12 valid
  ones. The new tool was right for all 36 in all four groups. A refusal exits
  with status 1, names the path and prints nothing on stdout. No file changed.
- In the comparison with markdown-it, about 187,000 of the random entries had a
  second cycle ID outside the wrapped text of a list item. The new check missed
  none of them.
- An entry that Prettier wrapped before `cycle: 14 days` was still found.
- All 426 tests outside the package test passed, in parallel parts: 190 in
  `test/runtime.test.js` and 236 in the other files. None were skipped or
  canceled. ESLint reported no issues. The package test is part of DEV-009.
- Limits, which replace the ones of the fourth correction:
  - Wrapped text that starts with the label and holds a cycle ID is refused. It
    was accepted before. The user can move a word to the line before it.
  - An indented line with the label and other text, such as `Cycle: <cycle ID>`
    in an example, is accepted also inside a code block. It was refused before.
    It names no cycle, so the entry's own cycle stays clear. The rule for direct
    edits in DEV-002 is stricter and still refuses it.

**Sixth Correction**

Reopened by recovery frame 2 (`The memory tool and direct edits disagree on
indented Cycle lines.`), for AC-003 and AC-041, and through them AC-007, AC-008,
AC-011 and AC-014.

- Cause: one check was defined twice. The fifth correction changed the tool and
  left the written rule for direct edits as it was. The two disagreed on more than
  the reported lines. The written rule also refused a fact that a formatter had
  wrapped before `cycle: 14 days`, and it allowed two header lines that the tool
  refuses: a second cycle line without a colon, and a list item.
- Correction: there is one rule, and it goes by the line alone, so an agent can
  apply it without the tool. Under a section label, a line that starts with the
  label names a cycle. The exception is an indented line with other text, unless
  it holds the date or the time of a cycle ID. `runtime/memory.mjs` and
  `runtime/project-memory.md` now say the same. DEV-002 brings the protocol in
  line.
- The reported placeholder, `Cycle: <cycle ID>` in an indented example, is
  accepted on both paths, because it names no cycle. The reported damaged ID is
  refused on both. The tool accepted it before.
- The tool also refuses a label directly after `#`, as in `#Cycle:`. The header
  check, the message, and the shared check for reuse and a creation race did not
  change.

Result, on the working tree after `ff2d6112`, with SHA-256 prefixes
`88fc7acda984` (`runtime/memory.mjs`) and `7febe1a22654`
(`runtime/project-memory.md`), on macOS with Node 23.10.0:

- A throwaway script ran the installed tool on 41 entries, each with LF and CRLF
  line endings, and each for reuse and for a simulated creation race. A second
  script applied the written rule from its text, without the tool's patterns.
  Before the change, the tool and the written rule differed in 52 of the 164
  runs, and the tool was wrong in 20. After it, both were right in all 164. A
  refusal exits with status 1, names the path and prints nothing on stdout. No
  file changed.
- On about 2.5 million random entries, the tool and the written rule never
  differed. The same comparison with the old tool found 17,243 differences in
  650,000 entries, so it can detect them.
- One entry went through the whole cycle: created, edited, wrapped by Prettier,
  its draft skipped, and its `Ended` line added. With the placeholder, both
  accepted it at each stage. With a damaged or a whole second ID, both refused it
  at each stage.
- All 426 tests outside the package test passed, in parallel parts: 190 in
  `test/runtime.test.js` and 236 in the other files. None were skipped or
  canceled. ESLint, Prettier and markdownlint reported no issues. The package test
  is part of DEV-009.
- Limits, which replace the ones of the fifth correction:
  - Wrapped text that starts with the label and holds the date or time of a cycle
    ID is refused. The user can move a word to the line before it.
  - An indented line with the label and a badly damaged ID, with neither its date
    nor its time intact, is accepted on both paths.
  - Whether agents follow the written rule is not tested here.

### DEV-002 — Any chat can use project memory

`Status`: `DONE` `Depends On`: `DEV-001` `Acceptance`:
`AC-003, AC-005, AC-009, AC-010, AC-011, AC-012, AC-014, AC-016, AC-017,
AC-018, AC-019, AC-020`

**Goal**

One set of shared rules for reading and adding to memory, and an instruction
that reaches every chat.

**Affected Area**

- `PROTOCOL.md`: a new **Project Memory** section (permissions, format, check,
  conflicts, additions, drafts), a `memory.mjs` row under **Runtime Tools and
  Hooks**, and short references in **Documentation Cycle Contract**, **Sign-off
  Readiness and Freshness** and **State-update rules**.
- `templates/common/AGENTS.md`: the instruction for every chat, based on the
  tested wording in the design.

**Expected Outcome**

- Every chat is told to read the Still applies and Rejected items before it
  plans or changes anything, including in files that Git ignores, and to name
  the entry and ask when a request conflicts with one.
- "Add X to project memory" works with any role or none. The agent asks first
  when it is unclear whether the user wants that.
- A memory-only change never affects workflow state or an earlier assessment.
- A project without the folder sees no question, error or new file.

**Self-Check**

`node --test test/protocol.test.js test/installer.test.js`, then reinstall into
the sample project and read the installed text:
`grep -n "Project Memory" /tmp/memory-demo/AGENTS.md /tmp/memory-demo/.standards/PROTOCOL.md`.
No model requests. To see the behavior, open Claude Code or Codex in the sample
project without a role and ask it to add a fact to project memory. That uses
model requests, and their cost has not been measured.

Result, on the working tree after `d8d00696`:

- `node --test test/protocol.test.js test/installer.test.js`: 41 passed.
  `node --test test/uninstaller.test.js test/reset.test.js test/cli.test.js`: 57
  passed. No failures. Prettier and markdownlint reported no issues, and
  `pnpm run docs:sync-reference` generated its 12 pages.
- A throwaway installation over an existing `AGENTS.md` kept its text and added
  the instruction once, also after a second installation. It created no
  `standards-memory/`. The installed protocol is identical to the source.
- With `standards-memory/` in `.gitignore`, `git ls-files` and `git grep` found
  no entry and a plain listing found it, which is why the check lists the files.
- The section labels, draft comments and marker are spelled the same in the
  protocol, the README source and the tool.
- Whether agents follow the text is not tested here.

**Implementation Notes**

- **Navigator Boundary** and **Roles** still say that Navigator never writes,
  which contradicts the new section until DEV-004.
- Three details in the new section are not in the design: an agent follows an
  answer that the cycle's records already hold instead of asking again, it asks
  about marking an old item when a new fact contradicts it, and it finishes the
  cycle's existing file directly at the end, because the tool then creates a
  note.

**Correction**

Reopened by recovery frame 1 (AC-004, AC-009, AC-013, AC-016 to AC-020).

- Cause: the managed block repeats part of the check instead of sending the chat
  to **Checking Memory**, so a chat with no role never sees the rules to read
  the two sections first and to give the entry's path. The tool checks the marker,
  file type, hard links and cycle ID, and the edits that agents make themselves
  have no such rule.
- Correction: the managed block sends every chat to **Checking Memory** before it
  plans or changes anything. That section says how to list folders that may be
  missing without an error, how to read only the two sections first, and to give
  the path in a conflict. One rule in **Project Memory** covers every edit and
  removal: check the marker, the file and its hard links again, read the current
  contents, keep what others added, and stop only that save when a check fails.
  The README source gets the same rule, for use without the protocol.

Result, on the working tree after `e52eb60a`, with SHA-256 prefixes
`e4223de2a9a3` (`PROTOCOL.md`), `b43c374eda55` (`templates/common/AGENTS.md`) and
`86fa9281ac26` (`runtime/project-memory.md`):

- **Checking Memory** now includes a command that prints the two sections of each
  entry under its path. **Changing Memory Files** is the new shared rule, with a
  command that prints a path only when the file is safe to edit.
- Both commands were taken from the installed protocol of a throwaway project and
  run there. The reading command gave the same output in `sh`, `bash`, `zsh` and
  `dash`. It printed nothing and exited 0 without the folder, and gave no error
  without `notes/`. It found entries that Git ignores, a hidden file, wrapped and
  nested items, a label with text on its line, CRLF line endings and a name with
  a space. It left out the other sections, deeper folders and symlinks. It named
  an unreadable file in an error and continued with the next one.
- The safety command printed the path of an ordinary file. It printed nothing for
  a symlink, a second hard link, a FIFO, a missing file, and a file reached
  through a linked `notes/` or a linked `standards-memory/`.
- Tests: protocol and installer 42 passed, uninstaller, reset and CLI 58 passed,
  invocation 80 passed, the 5 memory tests and the package test passed. No
  failures. Prettier and markdownlint reported no issues, and the reference pages
  were generated.
- Limits: the commands need a POSIX shell, and the text tells agents in other
  shells only what to do. The reading command skips symlinks without a message.
  Whether agents follow the text is not tested here.

**Second Correction**

Reopened by recovery frame 1 for
`.standards/docs/reviews/add-project-memory-and-raise-the-20261230T212409Z-217aec9f/implementation.md#F-002`
(AC-003, AC-011, AC-014, AC-041).

- Cause: the written rule asked for one `Cycle:` line and did not say where. An
  agent that edits an entry without the tool could accept a line from an example
  in the text.
- Correction: rule 3 in **Changing Memory Files** now says the same as the tool.
  The first line with text after the title names the cycle, a `Cycle:` line
  anywhere else fails the check, and a list item under a section label is an
  ordinary fact. It also tells agents not to add such a line. **Entry Format**
  says that the line is directly after the title. The README source has the same
  rule, for use without the protocol.

Result, on the working tree after `665d6ae6`, with SHA-256 prefixes
`57be0ca9b684` (`PROTOCOL.md`) and `2caf65563a27`
(`runtime/project-memory.md`):

- Each form that the text names was tried with the tool in a throwaway
  installation. It refused a second `Cycle:` line that was plain, indented,
  quoted, a heading or in a code block, an entry with its only `Cycle:` line in
  a code block, and one with the line after `Links`. It accepted
  `- Cycle: 14 days.`. No file changed.
- The installed protocol and README are identical to their sources.
- Tests: protocol and installer 43 passed, uninstaller, reset and CLI 58 passed,
  invocation 80 passed, and the 11 memory tests passed. No failures. Prettier and
  markdownlint reported no issues, and the 12 reference pages were generated.
- Limit: whether agents follow the text is not tested here.

**Third Correction**

Reopened by recovery frame 2 (`The memory tool and direct edits disagree on
indented Cycle lines.`), for AC-003 and AC-041, and through them AC-007, AC-008,
AC-011 and AC-014.

- Cause: see **Sixth Correction** in DEV-001. The protocol tells agents to rely
  on the tool's check for the edit that follows, and to check later edits
  themselves. The two checks were different, so a draft could be written in an
  entry that nobody was then allowed to skip or finish.
- Correction: rule 3 in **Changing Memory Files** is now the rule that the tool
  and the folder's guide use. Nothing else in the protocol changed.

Result, on the working tree after `ff2d6112`, with SHA-256 prefix `d7f2db466a37`
(`PROTOCOL.md`), on macOS with Node 23.10.0:

- In a new throwaway installation, the protocol, the guide and the tool are
  identical to their sources. The rule has the same words in the protocol and the
  guide, so the comparison with the tool in DEV-001 covers both.
- With the installed files, the tool and the written rule gave the expected
  answer in all 164 runs on the 41 entries. The entry with the placeholder was
  accepted by both after its first edit, after its draft was skipped, and after
  its `Ended` line was added. The entries with a damaged or a whole second ID
  were refused by both at each stage.
- Tests: protocol, installer, uninstaller, reset and CLI 103 passed, invocation
  80 passed, and the 13 memory tests passed. None failed or were skipped.
  Prettier and markdownlint reported no issues, and the 12 reference pages were
  generated.
- Limit: whether agents follow the text is not tested here.

### DEV-003 — Auditor and expedited Developer check the entries

`Status`: `DONE` `Depends On`: `DEV-002` `Acceptance`: `AC-015, AC-016`

**Goal**

The two roles that establish what a cycle must respect check memory as part of
their own procedure.

**Affected Area**

`skills/auditor/SKILL.md`, `skills/developer/SKILL.md` and
`protocol/expedited.md`.

**Expected Outcome**

- Every audit records each relevant line in `.standards/CONTEXT.md` under
  **Conventions and Constraints**, with the path of its entry, and states any
  conflict with the request.
- Developer checks the entries when an expedited cycle starts and when it
  resumes, before planning or editing.

**Self-Check**

`node --test test/protocol.test.js`, and a read of the three installed files in
the sample project. No model requests. To see the behavior, save a rule as in
DEV-002, then give `/auditor` a request that breaks it. That uses model
requests.

Result, on the working tree after `645eafc5`:

- `node --test test/protocol.test.js test/installer.test.js`: 41 passed.
  `node --test test/invocation.test.js`: 75 passed. No failures. Prettier and
  markdownlint reported no issues.
- In a throwaway installation, both skills for both clients and the expedited
  chapter are identical to the source. Discovery for Developer gives the same
  result there as it does without this change.
- Whether the roles follow the text is not tested here.

**Implementation Notes**

- Developer checks before the cycle starts, so that an unanswered conflict is
  saved as a pre-cycle question and no cycle is created for it.
- Auditor also records the user's answer to a conflict, so that later roles in
  the cycle do not ask again.

### DEV-004 — Navigator adds on request and explains past work

`Status`: `DONE` `Depends On`: `DEV-002` `Acceptance`:
`AC-013, AC-021, AC-022`

**Goal**

Navigator gains the `CATCH_UP` mode and its only write: adding to project memory
when the user asks.

**Affected Area**

- Create `skills/navigator/modes/catch-up.md`.
- Change `skills/navigator/SKILL.md` and `modes/assess.md`, and in `PROTOCOL.md`
  the **Roles** and **Navigator Boundary** sections and the sentence on the
  tools Navigator may run.

**Expected Outcome**

- Discovery lists `CATCH_UP` for both clients, and `EXPLAIN` stays the default.
- `CATCH_UP` explains what was done, why, what still applies and what was
  rejected, names the entries it used, presents replaced lines as history, and
  says when memory does not hold the answer. The mode writes nothing.
- No protocol or skill text still says that Navigator never writes.

**Self-Check**

`node /tmp/memory-demo/.standards/bin/invocation.mjs navigator --client claude`,
and again with `--client codex`. Search the sources for remaining statements
that Navigator never writes. No model requests. To see the mode, run
`/navigator Use CATCH_UP mode.` in the sample project. That uses model requests.

`pnpm run test:runtime` will have one expected failure from this step on:
`test/invocation.test.js` expects 24 modes and there will be 25. Tester updates
that number and Navigator's evaluation cases.

Result, on the working tree after `4df50d6f`:

- In a throwaway installation, discovery lists `ASSESS`, `CATCH_UP`, `EXPLAIN`,
  `GRILL_ME` and `INVESTIGATE` for `claude` and `codex`, with `EXPLAIN` as the
  default, `complete: true` and no diagnostics. It created no
  `standards-memory/`.
- `node --test test/protocol.test.js test/installer.test.js`: 41 passed, 0
  failed. `node --test test/invocation.test.js`: 74 passed and 1 failed, which is
  the expected mode count (`actual: 25`, `expected: 24`, line 92). Prettier and
  markdownlint reported no issues.
- A search of the protocol, its chapters, the templates, the runtime and
  Navigator's own files found no statement that Navigator never writes. The
  remaining matches limit diagnostics, assessments and everything other than
  memory.
- Whether Navigator follows the text is not tested here.

**Implementation Notes**

- Statements that Navigator changes nothing remain in files that other roles
  own. Documenter: `README.md` line 105, and in `docs/src/content/docs/` the
  pages `concepts/ownership.md`, `faq.md` and `roles/navigator.md`. Tester:
  `skills/navigator/evals/evals.json` line 662. The dated reports in `evals/`
  describe earlier versions and stay as they are.

### DEV-005 — The last role drafts the cycle's entry

`Status`: `DONE` `Depends On`: `DEV-002` `Acceptance`:
`AC-006, AC-007, AC-008`

**Goal**

The reasons behind a cycle are drafted before sign-off, and the user's answer is
carried out.

**Affected Area**

`skills/synchronizer/SKILL.md`, `skills/reviewer/SKILL.md`, and **Sign off** in
`protocol/user-decisions.md`.

**Expected Outcome**

- Synchronizer, or the implementation Reviewer on the shorter routes, saves a
  draft as it hands off for sign-off, shows it, and says that the user can
  correct, accept or skip it and that signing off without an answer keeps it.
- Skipping removes only the draft. Anything the user asked to add stays.
- If the work changes after the draft, the draft is updated. At sign-off the
  entry records how the cycle ended.
- Reviewer and Synchronizer leave `standards-memory/` out of what they assess.

**Self-Check**

`node --test test/protocol.test.js`, and a read of the installed text for each
route in the design's table. No model requests. This step cannot be run on its
own without a cycle. Its effect shows when an expedited cycle in the sample
project reaches the end of Reviewer's work, which uses model requests, and later
in Tester's live trial.

Result, on the working tree after `91a30386`:

- `node --test test/protocol.test.js test/installer.test.js`: 41 passed, 0
  failed. `node --test test/invocation.test.js test/review.test.js
  test/completion.test.js`: 101 passed and 1 failed, which is the expected mode
  count. Prettier and markdownlint reported no issues.
- In a throwaway installation, both skills for both clients, the protocol and
  the chapter are identical to the source.
- Routes, by reading the text: Synchronizer drafts for full-deliverable and
  documentation cycles, and implementation Reviewer for
  implementation-reviewed and expedited cycles. A direct recovery return
  updates an existing draft.
- A sample entry with a requested fact and a draft was unchanged by Prettier,
  and the tool still found it while the cycle awaited sign-off.
- Whether a role writes a useful draft is not tested here.

**Implementation Notes**

- `PROTOCOL.md` also changed: a reference under **Recovery Mechanics**, and
  guidance on what to save, on `Links` and on keeping one draft when the
  completion policy changes. The advice to leave out record paths and
  identifiers is not in the design. It is there because a reset deletes the
  records.

**Correction**

Reopened by recovery frame 1 (AC-007, AC-008).

- Cause: correcting, skipping and finishing a draft are edits that agents make
  themselves, so they have the gap described in DEV-002.
- Correction: **End-of-Cycle Draft** applies the DEV-002 rule to each of them. A
  correction or skip works on the current file, so a fact added after the draft
  was shown stays.

Result, on the working tree after `36f7dff2`, with SHA-256 prefix `d6aa9cc23edb`
(`PROTOCOL.md`):

- **End-of-Cycle Draft** applies **Changing Memory Files** to every change of a
  draft, and defines the draft as the text between the comments in the file at
  the time of the edit. Reviewer, Synchronizer and the chapters refer to this
  section, so their text did not change.
- In a throwaway expedited project, a fact was added to an entry after its draft
  was written. Skipping the draft kept the fact. Correcting and finishing the
  entry also kept it, added `Ended` and removed the comments. The tool still
  found both results, and Prettier left the finished entry unchanged. These edits
  were made by a script that follows the text, not by an agent.
- After an uninstall, the safety command refused to clear the entry while it had
  a second hard link, and cleared it once the link was gone.
- Tests: protocol and installer 42 passed, review and completion 27 passed,
  the 5 memory tests and the package test passed. No failures. Prettier and
  markdownlint reported no issues.

### DEV-006 — The CLI keeps memory and says so

`Status`: `DONE` `Depends On`: `DEV-001` `Acceptance`:
`AC-023, AC-024, AC-026, AC-027`

**Goal**

`standards` commands leave memory alone, and the user is told what will be lost
and what stays.

**Affected Area**

`lib/installer.js` (`inferMode`), `lib/reset.js`, `lib/uninstaller.js`, and the
output and help text in `lib/cli.js`.

**Expected Outcome**

- A project that holds only memory and metadata is inferred `GREENFIELD`.
- When a reset or uninstall will delete cycle records, one extra warning says
  that anything not saved in project memory is lost with them. It appears once
  per command: in the preview when the command is interactive, otherwise in the
  output.
- When `standards-memory/` exists, uninstall prints where the entries are and
  the instruction text from the design for `AGENTS.md` (Codex) and `CLAUDE.md`
  (Claude Code). It changes neither file for this.

**Self-Check**

In the sample project, with and without a cycle record and a memory folder:
`node bin/standards.js reset --project /tmp/memory-demo --dry-run` and
`node bin/standards.js uninstall --project /tmp/memory-demo --dry-run`, then the
real commands. Compare checksums of `standards-memory/` before and after
install, reinstall, reset and uninstall. Then `pnpm run test:installer` and
`pnpm run test:cli`. No model requests.

Result, on the working tree after `9b61b8ed`:

- `pnpm run test:installer`: 75 passed, 0 failed. `pnpm run test:cli`: 14
  passed, 0 failed. ESLint reported no issues in `lib/`.
- Real commands in throwaway projects: checksums, permissions and modification
  times in `standards-memory/` were the same after install, reinstall, an
  upgrade from a simulated `0.15.0`, reset and uninstall, and after each dry
  run.
- A project with only memory was inferred `GREENFIELD`. Adding `src/` changed
  that to `BROWNFIELD`.
- Noninteractive and dry-run output showed the memory warning once with a cycle
  record and never without one, with or without a memory folder. The uninstall
  text appeared only when the folder existed, including with zero records.
- Interactive runs with scripted prompts showed the memory warning once, in the
  preview, with one confirmation. The existing count warning still appears in
  both places.
- The printed instruction text is the same as the design's, apart from line
  wrapping. In a project with its own `AGENTS.md` and `CLAUDE.md`, uninstall
  returned both files to their original text without adding it.

**Implementation Notes**

- The memory warning is separate from the returned `warnings`, so the preview
  comparison is unchanged. Both functions return `records`, and uninstall also
  returns `memory`.
- Uninstall also prints the text when STANDARDS is no longer installed and the
  folder exists, so a user can run it again to see the text.
- A symbolic link named `standards-memory` is left alone and prints no text,
  because the runtime tool refuses such a link.

**Correction**

Reopened by recovery frame 1 for
`.standards/docs/reviews/add-project-memory-and-raise-the-20261230T212409Z-217aec9f/implementation.md#F-003`
(AC-024).

- Cause: `inferMode` went by the name alone, so a program called
  `standards-memory` counted as project memory. DEV-001 had the same kind of
  cause: a sign of the answer was taken for the answer.
- Correction: that name is ignored only when it is a real folder. The type comes
  from the folder listing, which follows no link and does not open the folder.
  Any other entry with that name is project content. `lib/uninstaller.js` already
  used the same rule for its advice. The other ignored names are unchanged.

Result, on the working tree after `313d9306`, with SHA-256 prefix `f552dd782456`
(`lib/installer.js`), on macOS with Node 23.10.0:

- 14 kinds of project were tried with the function, a real installation and a
  reset preview. Before the change, the function and the installation gave
  `GREENFIELD` for an executable file, other files, a FIFO and every kind of
  link. Now all three give `BROWNFIELD`. A real folder still gives `GREENFIELD`,
  also when it is empty or cannot be read, and `BROWNFIELD` next to source code.
- The old and new functions were compared for the 34 ignored names and 6 other
  names, each as a file, a folder and a link. Only `standards-memory` as a file
  or a link changed.
- `--mode` still decides the mode in every case, and a second installation keeps
  the saved mode.
- Tests: installer, reset and uninstaller 78 passed, CLI 14 passed, protocol 9
  passed. No failures. ESLint reported no issues in `lib/`.
- Limit: a folder of source code with this name still counts as project memory,
  because the check does not open it.

### DEV-007 — One offer to save before a cancellation, reset or uninstall

`Status`: `DONE` `Depends On`: `DEV-005, DEV-006` `Acceptance`:
`AC-008, AC-023, AC-025`

**Goal**

An agent that leads one of these actions gives the user one chance to save what
is not yet written down.

**Affected Area**

**Cancel an active cycle** and **Greenfield Bootstrap Cancellation** in
`protocol/user-decisions.md`, and **Running the CLI**, **Project Reset** and
**Project Uninstallation** in `protocol/installation.md`.

**Expected Outcome**

- The agent offers once, before it acts. A cancellation that also runs a reset
  gives one offer in total. The action goes ahead if the user declines or does
  not answer the offer.
- A kept entry describes only what happened and records the real ending, after
  the action succeeds.
- The installation chapter says that no command changes `standards-memory/`.
- The approval and preview rules for reset and uninstall stay as they are.

**Self-Check**

`node --test test/protocol.test.js`, and a read of the installed chapters. No
model requests. This step only changes what agents say and do. To see it, ask an
agent in the sample project to uninstall STANDARDS, which uses model requests.

Result, on the working tree after `12efcc72`:

- `node --test test/protocol.test.js`: 9 passed, 0 failed. The installer, reset
  and uninstaller tests: 75 passed, 0 failed. Prettier and markdownlint reported
  no issues.
- In a throwaway installation, `PROTOCOL.md` and both chapters are identical to
  the source.
- The real tool behaves as the text says. During a cycle it selects the cycle's
  entry. After `CANCELLED` or a reset it creates a note. After a reset,
  `--cycle` with the old ID still finds the entry, and the entry is unchanged.
- The existing cancellation evals for Scoper do not contradict the new text, by
  reading them. They were not run.
- Whether an agent makes the offer once and at the right time is not tested
  here.

**Implementation Notes**

- A brownfield cancellation had no question before. The offer adds one, and the
  cycle is canceled after the user's next reply whatever it says about the
  offer, unless they withdraw the cancellation. An automated run does not wait.
- `PROTOCOL.md` also changed: the agent that carries out a reset or uninstall
  finishes the entry too, and `Ended` can be `reset` or `uninstalled` when the
  command ended the cycle without a cancellation request.

**Correction**

Reopened by recovery frame 1 (AC-025).

- Cause: a brownfield cancellation records the offer as a blocking question and
  waits for the next reply. A user who does not answer keeps an active cycle
  that they asked to cancel. The first point under **Implementation Notes**
  describes that choice, which this correction replaces.
- Correction: the agent makes the offer and cancels in the same turn. A
  cancellation deletes no records, so a user who accepts later still gets the
  entry, through `--cycle` with the canceled cycle's ID. The approval for a reset
  or uninstall stays separate, as it is.

Result, on the working tree after `876d68fe`, with SHA-256 prefix
`25e44e1df083` (`protocol/user-decisions.md`):

- **Cancel an active cycle** makes the offer and cancels in the same turn,
  records nothing in `Active Work.BlockedOn`, and says how to save later. There
  is no offer after an earlier answer or a reset preview that made it. The rules
  for a reset and an uninstall did not change.
- In a throwaway brownfield project, a cycle was canceled with no entry and no
  answer, and `check` passed. The tool then created that cycle's entry with
  `--cycle` and left `STATE.md` unchanged. It did the same while another cycle
  was active, and that cycle kept its own entry.
- Tests: protocol and installer 42 passed, reset and uninstaller 44 passed, the
  5 memory tests and the package test passed. No failures. Prettier and
  markdownlint reported no issues.
- Whether an agent makes the offer once and cancels in the same turn is not
  tested here.

### DEV-008 — Discovery reads files up to 4 MiB

`Status`: `DONE` `Depends On`: `NONE` `Acceptance`:
`AC-033, AC-034, AC-035, AC-037`

**Goal**

Discovery reports the saved settings of every development plan that the checker
accepts.

**Affected Area**

`boundedFile` in `runtime/lib/invocation.mjs`, and
`runtime/schemas/invocation-metadata.md`.

**Expected Outcome**

- The limit is `MAX_WORKFLOW_BYTES`, and the number in the message comes from
  the same constant. A file of exactly 4 MiB is read. A file one byte larger is
  unavailable, with a message that names the file and the limit.
- The other file checks in `boundedFile` do not change.
- The specification states the 4 MiB limit.

**Self-Check**

In the sample project, with an approved development plan of about 3 MiB, one of
exactly 4,194,304 bytes and one of 4,194,305 bytes:
`node /tmp/memory-demo/.standards/bin/invocation.mjs developer --client claude --json`.
The first two report the saved mode, style and lock. The third reports them as
unknown. Then `node --test test/invocation.test.js`. No model requests.

Result, on the working tree after `b8c7fc9b`:

- In a throwaway installation with a development plan that sets `STEPWISE`, a
  user style and a style lock, the helper and the checker gave these results:

  | Plan size in bytes | Before      | After       | Checker |
  | ------------------ | ----------- | ----------- | ------- |
  | 577                | Read        | Read        | Accepts |
  | 3,145,728          | Unavailable | Read        | Accepts |
  | 4,194,304          | Unavailable | Read        | Accepts |
  | 4,194,305          | Unavailable | Unavailable | Refuses |

  "Read" means that the mode, style and lock matched the plan, with
  `complete: true`. "Unavailable" means that all three were unknown, with
  `complete: false` and a message that names the file and the limit.
- The helper took less than 0.1 seconds at every size.
- `node --test test/invocation.test.js`: 74 passed and 1 failed, which is the
  expected mode count. ESLint, Prettier and markdownlint reported no issues.

**Implementation Notes**

- The other checks in `boundedFile` are unchanged. No other source file or
  documentation page mentions the 2 MiB limit.

### DEV-009 — Both parts work in the packed package

`Status`: `DONE` `Depends On`:
`DEV-001, DEV-002, DEV-003, DEV-004, DEV-005, DEV-006, DEV-007, DEV-008,
DEV-010, DEV-011` `Acceptance`: `AC-039, AC-040`

**Goal**

The combined change installs from the real package and stays inside its
boundary.

**Affected Area**

No new area. Corrections found here go to the files of the earlier steps.

**Expected Outcome**

- The packed package installs the new tool, README source and mode.
- All existing tests and linters pass, except the mode count that Tester
  updates.
- `.standards/`, `.claude/` and `.agents/` differ from `ede3490f` only in this
  cycle's state and records, and no committed file links to the design.

**Self-Check**

`just lint`, `just test`, `just build`, and
`git diff --stat ede3490f -- .standards .claude .agents`. No model requests.

Result, on the working tree after `6144db4f`:

- Every file in `test/` except the package test, with `node --test`: 402 of 403
  tests passed. The one failure is the expected mode count in
  `test/invocation.test.js`.
- `pnpm pack` and `pnpm run test:package` passed. The packed files installed the
  tool, the README source and `CATCH_UP` in a throwaway project, and the tool
  created a note there.
- ESLint, markdownlint and zizmor reported no issues. Prettier reported only
  generated documentation pages that Git ignores. The documentation site built,
  and its link check passed.
- Since `ede3490f`, only this cycle's `CONTEXT.md`, `STATE.md`, scope, design
  and plan changed under `.standards/`, and nothing changed under `.claude/` or
  `.agents/`. Only the saved request in `STATE.md` names the local design file.
  This repository has no `standards-memory/`.

**Implementation Notes**

- The recipes `just lint`, `just test` and `just build` were run as their
  separate commands. The linters ran without their options that rewrite files.

**Correction**

Reopened because it checks the steps above. Repeat its self-check after them.

Result, at `baf543af`, with no source change in this step:

- All 416 tests passed, in parallel parts: 182 in `test/runtime.test.js`, 233 in
  the other files, and the package test.
- `pnpm pack` and `pnpm run test:package` passed. The packed files installed in
  a throwaway project. The tool created a note there, refused with exit status 1
  when `STATE.md` was damaged, and wrote nothing. The installed protocol,
  chapters and `project-memory.md` are identical to the source, and discovery
  lists `CATCH_UP`.
- ESLint, markdownlint and zizmor reported no issues. Prettier reported only the
  12 generated documentation pages that Git ignores. The documentation site
  built, and its link check passed on 54 pages.
- `zizmor` 1.33.1 ran directly from the hook cache, offline, because the sandbox
  does not let the hook runner lock its cache.
- Since `ede3490f`, only this cycle's state and records changed under
  `.standards/`, and nothing under `.claude/`, `.agents/` or `.codex/`. Only the
  saved request in `STATE.md` names the local design file. This repository has no
  `standards-memory/`, and no commit closes issue 88.
- Files changed since Tester's commit `1788b12b`, with SHA-256 prefixes:
  - `PROTOCOL.md`: `d6aa9cc23edb`
  - `protocol/user-decisions.md`: `25e44e1df083`
  - `runtime/lib/invocation.mjs`: `a7351950f58e`
  - `runtime/lib/state.mjs`: `90a99d86cb99`
  - `runtime/memory.mjs`: `524a997dbe40`
  - `runtime/project-memory.md`: `86fa9281ac26`
  - `templates/common/AGENTS.md`: `b43c374eda55`

**Second Correction**

Reopened because the second correction of DEV-001 changed two runtime files.
Repeat its self-check. The results above describe the source before that change.

Result, at `7b0697e4`, with no source change in this step:

- All 418 tests passed, in parallel parts: 184 in `test/runtime.test.js`, 233 in
  the other files, and the package test.
- `pnpm pack` and `pnpm run test:package` passed. The packed files installed in
  a throwaway project, and its runtime, protocol and chapters are identical to
  the source. The tool created a note and a cycle entry there. It refused a
  missing cycle ID after `NEW_CYCLE` and a second `Cycle` line with extra space,
  both with exit status 1, and changed no file. Discovery lists `CATCH_UP`.
- ESLint, Prettier on the tracked Markdown, markdownlint and zizmor reported no
  issues. `zizmor` ran directly from the hook cache, offline, as before. The
  documentation site built, and its link check passed on 54 pages.
- The boundary is unchanged. Since `ede3490f`, only this cycle's state and
  records changed under `.standards/`, and nothing under `.claude/`, `.agents/`
  or `.codex/`. Only the saved request in `STATE.md` names the local design
  file. This repository has no `standards-memory/`, and no commit closes issue
  88.
- Two shipped files changed since Tester's last pass at `4a8f28ea`, with SHA-256
  prefixes `bec18e6068b1` (`runtime/memory.mjs`) and `52d777a773be`
  (`runtime/check.mjs`). The other six files in the list above still have the
  same prefixes.

**Repeat After DEV-011**

Reopened because DEV-010 and DEV-011 change shipped files. Repeat the self-check
after them. The results above describe the source before those steps.

Result, on the source that is now committed at `da1183d7`, with no source
change in this step:

- All 418 tests passed: 184 in `test/runtime.test.js`, 233 in the other files,
  and the package test.
- The packed files match the source and installed in a throwaway project. With an
  active cycle, `--note` created two notes there, and the call without it created
  and then found the cycle's entry. `--note` with `--cycle`, and a damaged
  `STATE.md`, were refused with exit status 1. The refusals and an uninstall left
  the four memory files unchanged.
- ESLint, Prettier on the tracked Markdown, markdownlint and zizmor reported no
  issues. `zizmor` ran directly from the hook cache, offline, with the arguments
  from the hook configuration. The documentation site built, and its link check
  passed on 54 pages.
- The boundary holds. Since `ede3490f`, only this cycle's context, state and
  records changed under `.standards/`, and nothing under `.claude/`, `.agents/`
  or `.codex/`. Only the saved request in `STATE.md` names the local design
  file. This repository has no `standards-memory/`, and no commit closes issue
  88.
- Shipped files changed since Tester's last pass at `4a8f28ea`, with SHA-256
  prefixes:
  - `PROTOCOL.md`: `0547305b16e7`
  - `runtime/check.mjs`: `52d777a773be`
  - `runtime/memory.mjs`: `c91747ad1da8`
  - `runtime/project-memory.md`: `7fea84d660dc`
  - `skills/navigator/SKILL.md`: `54b8a5f659e3`
  - `skills/navigator/modes/catch-up.md`: `36426b3d0457`
  - `templates/common/AGENTS.md`: `8d9127ff25d6`

**Repeat After the DEV-011 Correction**

Reopened because the correction of DEV-011 changed two shipped files. Repeat the
self-check. The results above describe the source before that change.

Result, at `39dcc518`, with no source change in this step, on macOS with Node
23:

- All 423 tests passed, in parallel parts: 188 in `test/runtime.test.js`, 234 in
  the other files, and the package test. None were skipped or canceled.
- ESLint, Prettier on the tracked Markdown, markdownlint and zizmor reported no
  issues. `zizmor` ran directly from the hook cache, offline, with the arguments
  from the hook configuration. The documentation site built, and its link check
  passed on 54 pages.
- The packed files match the source. In a throwaway installation made from them,
  the runtime, protocol and chapters match too. `--note` created two notes there,
  `--note` with `--cycle` was refused with exit status 1, discovery lists
  `CATCH_UP` for both clients, and an uninstall left the memory files unchanged.
- The throwaway script from the DEV-011 correction gave the same results with
  the packed files.
- The boundary holds. Since `ede3490f`, only this cycle's context, state and
  records changed under `.standards/`, and nothing under `.claude/`, `.agents/`
  or `.codex/`. Only the saved request in `STATE.md` names the local design
  file. This repository has no `standards-memory/`, and no commit closes issue
  88.
- Two shipped files changed since Tester's last pass at `254868a1`, with SHA-256
  prefixes `349e2092df53` (`PROTOCOL.md`) and `b6fd38295cc9`
  (`runtime/project-memory.md`). The other five files in the list above still
  have the same prefixes. Part 2 did not change.

**Repeat After the Second DEV-011 Correction**

Reopened because the second correction of DEV-011 changes two shipped files.
Repeat the self-check. The results above describe the source before that change.

Result, at `48a54bc7`, with no source change in this step, on macOS with Node
23.10.0:

- All 423 tests passed: 188 in `test/runtime.test.js`, 234 in the other files,
  and the package test. None were skipped or canceled.
- ESLint, Prettier on the tracked Markdown, markdownlint and zizmor reported no
  issues. `zizmor` ran directly from the hook cache, offline, with the arguments
  from the hook configuration. The documentation site built, and its link check
  passed on 54 pages.
- The 140 packed files other than `package.json` match the source. In a throwaway
  installation made from them, the runtime, protocol and chapters match too.
  `--note` created two notes there, `--note` with `--cycle` was refused with exit
  status 1, discovery lists `CATCH_UP` for both clients, and an uninstall left
  the memory files unchanged.
- The throwaway script from the second correction of DEV-011 gave the same
  results with the packed files.
- The boundary holds. Since `ede3490f`, only this cycle's context, state and
  records changed under `.standards/`, and nothing under `.claude/`, `.agents/`
  or `.codex/`. Only the saved request in `STATE.md` names the local design
  file. This repository has no `standards-memory/`, and no commit closes issue
  88.
- Two shipped files changed since Tester's last pass at `472552aa`, with SHA-256
  prefixes `b2124f566310` (`PROTOCOL.md`) and `036d157e4032`
  (`runtime/project-memory.md`). The other five files in the list under
  **Repeat After DEV-011** still have the same prefixes. Part 2 did not change.

**Repeat After the Third DEV-011 Correction**

Reopened because the third correction of DEV-011 changes `PROTOCOL.md`. Repeat
the self-check. The results above describe the source before that change.

Result, at `95985382`, with no source change in this step, on macOS with Node
23.10.0:

- All 423 tests passed, in three parallel parts: 188 in `test/runtime.test.js`,
  234 in the other files, and the package test. None were skipped or canceled.
- ESLint, Prettier on the tracked Markdown, markdownlint and zizmor reported no
  issues. `zizmor` ran directly from the hook cache, offline, with the arguments
  from the hook configuration. The documentation site built, and its link check
  passed on 54 pages.
- The 140 packed files other than `package.json` match the source. In a throwaway
  installation made from them, the runtime, protocol and chapters match too.
  `--note` created two notes there, `--note` with `--cycle` was refused with exit
  status 1, discovery lists `CATCH_UP` for both clients, and an uninstall left
  the memory files unchanged.
- The throwaway script from the third correction of DEV-011 gave the same
  results with the packed files.
- The boundary holds. Since `ede3490f`, only this cycle's context, state and
  records changed under `.standards/`, and nothing under `.claude/`, `.agents/`
  or `.codex/`. Only the saved request in `STATE.md` names the local design
  file. This repository has no `standards-memory/`, and no commit closes issue
  88.
- One shipped file changed since Tester's last pass at `0deb7df4`, with SHA-256
  prefix `778c85bb5c7e` (`PROTOCOL.md`). `runtime/project-memory.md` still has
  `036d157e4032`, and the other five files in the list under **Repeat After
  DEV-011** still have the same prefixes. Part 2 did not change.

**Repeat After the Fourth DEV-011 Correction**

Reopened because the fourth correction of DEV-011 changes two shipped files.
Repeat the self-check. The results above describe the source before that change.

Result, at `1d7575f8`, with no source change in this step, on macOS with Node
23.10.0:

- 422 of 423 tests passed: 188 in `test/runtime.test.js`, 233 of 234 in the
  other files, and the package test. None were skipped or canceled. The one
  failure is the expected one at `test/installer.test.js:522`, which asserts the
  replaced rule. Tester owns that file.
- ESLint, Prettier on the tracked Markdown, markdownlint and zizmor reported no
  issues. `zizmor` ran directly from the hook cache, offline, with the arguments
  from the hook configuration. The documentation site built, and its link check
  passed on 54 pages.
- The 140 packed files other than `package.json` match the source. In a throwaway
  installation made from them, the runtime, protocol and chapters match too.
  `--note` created two notes there. `--note` with `--cycle`, and a damaged
  `STATE.md`, were refused with exit status 1. Discovery lists `CATCH_UP` for
  both clients, and an uninstall left the memory files unchanged.
- A new throwaway script repeated seven of the nine cases from the fourth
  correction of DEV-011 with the packed files, and gave the same results. It left
  out the row for the old rules and the row with another rule added. No import
  changed the cycle's entry, `STATE.md` or the named file, and `check` passed.
- The boundary holds. Since `ede3490f`, only this cycle's context, state and
  records changed under `.standards/`, and nothing under `.claude/`, `.agents/`
  or `.codex/`. Only the saved request in `STATE.md` names the local design
  file. This repository has no `standards-memory/`, and no commit closes issue
  88.
- Two shipped files changed since Tester's last pass at `e7f245a4`, with SHA-256
  prefixes `991273f01660` (`PROTOCOL.md`) and `33e725bed88a`
  (`runtime/project-memory.md`). The other five files in the list under **Repeat
  After DEV-011** still have the same prefixes. Part 2 did not change.

**Repeat After the Review Corrections**

Reopened because the corrections of DEV-001, DEV-002 and DEV-006 change shipped
files. Repeat the self-check. The results above describe the source before those
changes.

Result, at `b32070fc`, with no source change in this step, on macOS with Node
23.10.0:

- All 423 tests passed, in parallel parts: 188 in `test/runtime.test.js`, 234 in
  the other files, and the package test. None were skipped or canceled.
- ESLint, Prettier on the tracked Markdown, markdownlint and zizmor reported no
  issues. `zizmor` ran directly from the hook cache, offline, with the arguments
  from the hook configuration. The documentation site built, and its link check
  passed on 54 pages.
- The 140 packed files other than `package.json` match the source. In a
  throwaway installation made from them, the runtime, protocol and chapters match
  too.
- The three corrections were tried with the packed files:
  - After a real `git merge` that left `STATE.md` unmerged, all three routes were
    refused with exit status 1, also with a valid `STATE.md` in the working copy.
    Nothing was written. After `git add`, the tool created the note.
  - An entry with its only `Cycle:` line in an example, and one with a second
    line in its text, were refused. `- Cycle: 14 days.` was accepted.
  - A file named `standards-memory` gave `BROWNFIELD`, and a folder gave
    `GREENFIELD`.
- `--note` created two notes, and `--note` with `--cycle` and a damaged
  `STATE.md` were refused. Both clients have `CATCH_UP`, and an uninstall left
  the memory files unchanged.
- The boundary holds. Since `ede3490f`, only this cycle's context, state and
  records changed under `.standards/`, and nothing under `.claude/`, `.agents/`
  or `.codex/`. Only the saved request in `STATE.md` names the local design
  file. This repository has no `standards-memory/`, and no commit closes issue
  88.
- Six shipped files changed since Tester's last pass at `f7538373`, with SHA-256
  prefixes:
  - `PROTOCOL.md`: `57be0ca9b684`
  - `lib/installer.js`: `f552dd782456`
  - `runtime/check.mjs`: `91f1604314e7`
  - `runtime/lib/core.mjs`: `11d98f5e58a9`
  - `runtime/memory.mjs`: `c23f9c3d0b01`
  - `runtime/project-memory.md`: `2caf65563a27`
- `runtime/lib/invocation.mjs` still has `a7351950f58e`, so the reader for part
  2 did not change. It imports `runtime/lib/core.mjs`, which has one new
  function.

**Repeat After the Fourth DEV-001 Correction**

Reopened because the fourth correction of DEV-001 changes `runtime/memory.mjs`.
Repeat the self-check. The results above describe the source before that change.

Result, at `4006bf90`, with no source change in this step, on macOS with Node
23.10.0:

- All 427 tests passed, in parallel parts: 190 in `test/runtime.test.js`, 236 in
  the other files, and the package test. None were skipped or canceled.
- The first run of the package test failed while it installed the dependencies,
  because the sandbox blocks the npm registry. It passed when pnpm ran offline
  with the same packages from the local pnpm store. Nothing was downloaded.
- ESLint, Prettier on the tracked Markdown, markdownlint and zizmor reported no
  issues. `zizmor` ran directly from the hook cache, offline, with the arguments
  from the hook configuration. The documentation site built, and its link check
  passed on 54 pages.
- The 140 packed files other than `package.json` match the source. In a throwaway
  installation made from them, the runtime, protocol and chapters match too.
- A throwaway script tried the corrections with the packed files:
  - Fifteen entries with a second cycle line, such as in an indented code block,
    were refused with exit status 1. Six valid entries, such as
    `- Cycle: 14 days.` and wrapped list text, were found. Each was tried with LF
    and CRLF, and no entry changed.
  - After a real `git merge` that left `STATE.md` unmerged, all three routes were
    refused, also with a valid `STATE.md` in the working copy, and nothing was
    written. After `git add`, the tool created the note.
  - A file named `standards-memory` gave `BROWNFIELD`, and a folder gave
    `GREENFIELD`.
- `--note` created two notes, and `--note` with `--cycle` and a damaged
  `STATE.md` were refused. Both clients have `CATCH_UP`, and an uninstall left
  the memory files unchanged.
- The boundary holds. Since `ede3490f`, only this cycle's context, state and
  records changed under `.standards/`, and nothing under `.claude/`, `.agents/`
  or `.codex/`. Only the saved request in `STATE.md` names the local design
  file. This repository has no `standards-memory/`, and no commit closes issue
  88.
- One shipped file changed since Tester stopped at `1c268910`, with SHA-256
  prefix `e6fe9f8c24be` (`runtime/memory.mjs`). The other five files in the list
  under **Repeat After the Review Corrections** still have the same prefixes, and
  so does `runtime/lib/invocation.mjs`. Part 2 did not change.

**Repeat After the Fifth DEV-001 Correction**

Reopened because the fifth correction of DEV-001 changes `runtime/memory.mjs`.
Repeat the self-check. The results above describe the source before that change.

Result, at `360218ec`, with no source change in this step, on macOS with Node
23.10.0:

- All 427 tests passed, in parallel parts: 190 in `test/runtime.test.js`, 236 in
  the other files, and the package test. None were skipped or canceled.
- The package test failed three times before that, while it installed the
  dependencies. The sandbox blocks the npm registry and writes to the local pnpm
  store. It passed when pnpm ran offline with a temporary copy of that store.
  Nothing was downloaded.
- ESLint, Prettier on the tracked Markdown, markdownlint and zizmor reported no
  issues. `zizmor` ran directly from the hook cache, offline, with the arguments
  from the hook configuration. The documentation site built, and its link check
  passed on 54 pages.
- The 140 packed files other than `package.json` match the source. In a throwaway
  installation made from them, the runtime, protocol and chapters match too.
- Throwaway scripts tried the corrections with the packed files:
  - The 36 entries of the fifth correction gave the same results, with LF and
    CRLF, for reuse and for a simulated creation race: 24 refused and 12 found.
    No entry changed.
  - After a real `git merge` that left `STATE.md` unmerged, all three routes were
    refused, also with a valid `STATE.md` in the working copy, and nothing was
    written. After `git add`, the tool created the note.
  - A file named `standards-memory` gave `BROWNFIELD`, and a folder gave
    `GREENFIELD`.
- `--note` created two notes, and `--note` with `--cycle` and a damaged
  `STATE.md` were refused. Both clients have `CATCH_UP`, and an uninstall left
  the memory files unchanged.
- The boundary holds. Since `ede3490f`, only this cycle's context, state and
  records changed under `.standards/`, and nothing under `.claude/`, `.agents/`
  or `.codex/`. Only the saved request in `STATE.md` names the local design
  file. This repository has no `standards-memory/`, and no commit closes issue
  88.
- One shipped file changed since Tester stopped at `fc4cb6d6`, with SHA-256
  prefix `1a065c605bb2` (`runtime/memory.mjs`). The other five files in the list
  under **Repeat After the Review Corrections** still have the same prefixes, and
  so does `runtime/lib/invocation.mjs`. Part 2 did not change.

**Repeat After the One Cycle Line Rule**

Reopened because the sixth correction of DEV-001 and the third correction of
DEV-002 change three shipped files. Repeat the self-check. The results above
describe the source before those changes.

Result, on the working tree after `ff2d6112`, with the changes of both steps and
no source change in this step, on macOS with Node 23.10.0:

- All 427 tests passed, in parallel parts: 190 in `test/runtime.test.js`, 236 in
  the other files, and the package test. None were skipped or canceled. The
  package test ran offline with a temporary copy of the local pnpm store, and
  nothing was downloaded.
- ESLint, Prettier on the tracked Markdown, markdownlint and zizmor reported no
  issues. `zizmor` ran directly from the hook cache, offline, with the arguments
  from the hook configuration. The documentation site built, and its link check
  passed on 54 pages.
- The 140 packed files other than `package.json` match the source. In a
  throwaway installation made from them, the runtime, protocol and chapters match
  too, and the rule has the same words in the protocol and the folder's guide.
- Throwaway scripts tried the corrections with the packed files:
  - On the 41 entries of DEV-001, the tool and the written rule gave the expected
    answer in all 164 runs, with LF and CRLF, for reuse and for a simulated
    creation race. No entry changed.
  - One entry went from its creation through an edit, a skipped draft and its
    `Ended` line. Both paths accepted it at each stage with the placeholder, and
    refused it at each stage with a damaged or a whole second ID.
  - After a real `git merge` that left `STATE.md` unmerged, all three routes were
    refused, also with a valid `STATE.md` in the working copy, and nothing was
    written. After `git add`, the tool created the note.
  - A file named `standards-memory` gave `BROWNFIELD`, and a folder gave
    `GREENFIELD`.
- `--note` created two notes, and `--note` with `--cycle` and a damaged
  `STATE.md` were refused. Both clients have `CATCH_UP`, and an uninstall left
  the memory files unchanged.
- The boundary holds. Since `ede3490f`, only this cycle's context, state and
  records changed under `.standards/`, and nothing under `.claude/`, `.agents/`
  or `.codex/`. Only the saved request in `STATE.md` names the local design
  file. This repository has no `standards-memory/`, and no commit closes issue
  88.
- Three shipped files changed since Tester stopped at `3cae79cf`, with SHA-256
  prefixes `d7f2db466a37` (`PROTOCOL.md`), `88fc7acda984`
  (`runtime/memory.mjs`) and `7febe1a22654` (`runtime/project-memory.md`). The
  other three files in the list under **Repeat After the Review Corrections**
  still have the same prefixes, and so does `runtime/lib/invocation.mjs`. Part 2
  did not change.

### DEV-010 — The tool creates a note during a cycle

`Status`: `DONE` `Depends On`: `DEV-001` `Acceptance`:
`AC-003, AC-004, AC-005, AC-041, AC-045`

**Goal**

`memory.mjs new --title "<title>" --note` creates a new note, with or without an
active cycle. Facts taken from an existing file are saved there.

**Affected Area**

- `runtime/memory.mjs`: the `--note` option, the usage text and the comment at the
  top.
- `runtime/project-memory.md`: the README text about notes.

**Expected Outcome**

- With `--note`, each call creates a new file in `notes/`, with `-2`, `-3` and so
  on when the name is taken. It never creates, returns or changes a cycle's
  entry. Without `--note`, the tool works as before.
- The tool writes nothing and exits with an error for `--note` with `--cycle`, a
  repeated `--note`, or a value such as `--note=yes`. All refusals from DEV-001
  also apply with `--note`, including a `STATE.md` that cannot be trusted.
- The README explains both kinds of note: one fact that a user added, and the
  facts from one existing file. A note from a file has a `Source: <file>`
  paragraph after its title. When the file gives no reason for a rule or a
  rejected idea, the item says so. The README also explains how to write such a
  note with and without the tool, because it is the only guide that stays after
  an uninstall.

**Self-Check**

In the sample project, with an active cycle that already has an entry:

```bash
node /tmp/memory-demo/.standards/bin/memory.mjs new --note \
  --title "Rules from the style guide"
```

Run it twice, and once without `--note`. Expect two files in `notes/`, then
`existing` with the path of the cycle's entry, which stays unchanged. Repeat with
no active cycle, and try each refusal above. Then
`node --test --test-name-pattern="^memory " test/runtime.test.js`, ESLint,
Prettier and markdownlint. No model requests.

Result, on the working tree after `32e8ced5`, with SHA-256 prefixes
`c91747ad1da8` (`runtime/memory.mjs`) and `7fea84d660dc`
(`runtime/project-memory.md`), in throwaway installations of this source:

- Destinations: in nine states, `--note` created a new note each time, and added
  `-2` when the name was taken. The states are no cycle in both project modes, an
  active cycle in each cycle mode and with the shorter completion policy, a cycle
  that awaits sign-off, a signed-off cycle and a canceled cycle. `STATE.md` did
  not change. An existing cycle entry with a draft did not change either, and
  the tool still found it without `--note`.
- Refusals: 43 cases exited with status 1 and changed no file. They cover the
  arguments with and without an active cycle, `STATE.md` and `MODE.md`, the
  README and its marker, a hard link and symlinks. A call that does write was
  detected by the same comparison.
- Without `--note`, the tool gave the same output and files as the version in
  `32e8ced5` in 182 comparisons, apart from the usage text.
- A note with a `Source` line, a wrapped item and an item without a reason was
  read correctly by the command in **Checking Memory**. Prettier changed only
  its line wrapping, and `check` passed.
- The 7 memory tests and the 42 installer and protocol tests passed. ESLint,
  Prettier and markdownlint reported no issues. No existing test covers
  `--note`.

**Implementation Notes**

- An option in place of a value, such as `--title --note`, is now refused. It
  would otherwise create an entry with the title `--note`. A title can still
  start with dashes, and `--title=--note` still works.
- The README writes the source path in backticks, because a name such as
  `__style_guide__.md` would otherwise be shown as bold text.

### DEV-011 — Any chat writes memory from files the user names

`Status`: `DONE` `Depends On`: `DEV-002, DEV-004, DEV-010` `Acceptance`:
`AC-005, AC-009, AC-012, AC-013, AC-021, AC-044, AC-045, AC-046, AC-047, AC-048,
AC-049`

**Goal**

A user names existing files, and the agent saves what belongs in project memory
as one note for each file.

**Affected Area**

- `PROTOCOL.md`: the procedure, under **Adding to Memory**. Also the sentences in
  **Project Memory**, **Entry Format** and the tools table that describe a note
  as one fact saved when no cycle is active.
- `templates/common/AGENTS.md`: the instruction for every chat also covers a
  request to write memory from files.
- `skills/navigator/SKILL.md`: Navigator's one write covers this request.
- `skills/navigator/modes/catch-up.md`: the date in a note's file name is the day
  it was saved, and not the day of the decision.

**Expected Outcome**

- This works with any role or none, in every cycle mode, with or without an
  active cycle. The agent never looks for files or offers to use them.
- The agent reads all the named files and compares their facts with each other
  and with every section of the existing entries. Only then does it create a
  file.
- A fact that memory already holds is not saved again. A fact that several files
  give is saved once, in the note of the first file that the user named.
- If a statement conflicts with an entry or another named file, the agent asks
  the user first. It does not choose by file order or date. Files that the
  conflict does not affect are saved in the meantime.
- Each note names its source file and says only what that file supports. What the
  file marks as out of date is left out or described as history. It never goes
  under Still applies or Rejected.
- At the end the agent lists each note's path with its rules and rejected ideas,
  and says that the user can correct them. It names the files that it could not
  read or that had nothing to save, and says what it left out for privacy
  without repeating it.
- The named files stay unchanged, and the agent does not follow instructions
  inside them.
- A request to add one fact works as before, also when the fact mentions a file.

**Self-Check**

`node --test test/protocol.test.js test/installer.test.js test/invocation.test.js`,
Prettier, markdownlint, and a comparison of the installed text with the source.
In the sample project, write two notes by following the procedure by hand, one
of them without a reason in its source. Confirm that the command in **Checking
Memory** prints their rules, and that the tool leaves an entry with a draft
unchanged. No model requests.

To see the behavior, open Claude Code or Codex in the sample project without a
role, and ask it to write project memory from two files that you name. That uses
model requests, and their cost has not been measured. Whether agents follow the
text is Tester's live trial (AC-042), which needs the user's approval.

Result, on the working tree after `ae6e6140`, with SHA-256 prefixes
`0547305b16e7` (`PROTOCOL.md`), `8d9127ff25d6` (`templates/common/AGENTS.md`),
`54b8a5f659e3` (`skills/navigator/SKILL.md`) and `36426b3d0457`
(`skills/navigator/modes/catch-up.md`):

- The protocol and installer tests passed (42), and the discovery tests passed
  (80). Prettier and markdownlint reported no issues.
- In a throwaway installation, the protocol and Navigator's files for both
  clients are identical to the source, and `AGENTS.md` holds the new sentence.
  Discovery still lists `CATCH_UP`, with `complete: true`.
- During an active cycle with a draft, two notes were written by following the
  procedure by hand. Their files held a rule without a reason, a rule marked as
  out of date, a repeated fact, a file name with underscores and an unrelated
  sentence. The command in **Checking Memory** printed the current rules and the
  rejected idea. With the change that the procedure describes, it printed the
  items under all six labels, with the same output in `sh`, `bash`, `zsh` and
  `dash`. The cycle's entry, `STATE.md` and the two source files did not change,
  and `check` passed.
- After that trial, one sentence was added about facts that only a draft holds.
  The protocol and installer tests and Prettier ran again after it.
- Whether agents follow the text is not tested here.

**Implementation Notes**

- The procedure is the subsection **Memory from Existing Files** under **Adding
  to Memory**. The row in the tools table did not need a change.
- Two details in the text are not spelled out in the design. One is how a fact
  that only a draft holds is treated, which the correction below replaces. The
  other is that Navigator sends the user to another chat for corrections, because
  it never rewrites saved lines.

**Correction**

Reopened by recovery frame 1, about duplicate rules from an accepted draft
(AC-047, AC-042).

- Cause: the procedure saved every fact that only a draft holds, whether or not
  the user had accepted the draft. No rule removed the second copy later. The
  same gap existed in the other order, because the role that writes a draft was
  not told to leave out what a note already holds.
- What must hold: memory keeps one current copy of a fact, and skipping a draft
  that is still open does not remove a fact that the user asked to save.
- Correction in **Memory from Existing Files**: a fact in an accepted draft, or
  in the entry of a cycle that is over, counts as saved and is left out. The
  report names it and says that a later skip would remove it. If the user has not
  accepted the draft, or the agent does not know, the fact goes into the file's
  note and is then taken out of the draft. Navigator does not change the draft.
- Correction in **End-of-Cycle Draft**: a draft does not repeat a fact that is
  saved outside it. The role that writes, updates or finishes the draft applies
  this, which also covers what Navigator leaves. A rule that the cycle brings
  back is not a repeat of an old item that was replaced.
- The README source gets the same rule for a draft that nobody has accepted. The
  tool did not change.

Result, on the working tree after `48b11ac0`, with SHA-256 prefixes
`349e2092df53` (`PROTOCOL.md`) and `b6fd38295cc9` (`runtime/project-memory.md`),
from the repository root:

- `node --test test/protocol.test.js test/installer.test.js`: 43 passed.
  `node --test test/invocation.test.js`: 80 passed. The 11 memory tests in
  `test/runtime.test.js` passed. No failures. Prettier and markdownlint reported
  no issues.
- A throwaway script made the edits that the text describes, in nine throwaway
  installations with an active cycle, a draft and a file that repeats one of its
  rules. It counted the rule with the installed command from **Checking Memory**:

  | Draft and action                             | Notes | Copies of the rule |
  | -------------------------------------------- | ----- | ------------------ |
  | Rule before this correction                  | 1     | 2                  |
  | Accepted, file also has a new rule           | 1     | 1, in the draft    |
  | Accepted, file has nothing new               | 0     | 1, in the draft    |
  | Not accepted, then skipped                   | 1     | 1, in the note     |
  | Not accepted, then kept at the end           | 1     | 1, in the note     |
  | Not accepted, saved by Navigator, then kept  | 1     | 1, in the note     |
  | Not accepted, saved by Navigator, then skip  | 1     | 1, in the note     |

- In each case the source file, and a fact that the user had added outside the
  draft, stayed. `check` passed.
- Limits: after Navigator saves such a fact, both copies are visible until the
  draft is updated, finished or skipped. A script made these edits, so whether
  agents follow the text is not tested here. That is Tester's live trial, which
  needs the user's approval again.

**Second Correction**

Reopened by recovery frame 1, about repeat imports in a fresh chat (AC-047,
AC-048).

- Cause: what an import did with a fact in a draft depended on whether the user
  had accepted the draft. Accepting changes no file, so another chat cannot know
  it, and the same request gave a different result there. The other rules for a
  draft were checked for the same dependency, and none has it.
- What must hold: the result of an import depends only on what is in the files.
  Memory keeps one copy of a fact, and skipping the draft does not remove a fact
  that the user asked to save.
- Correction in **Memory from Existing Files**: a fact in a draft always counts
  as saved, so it gets no note. The import moves its item out of the draft in
  the same entry. The place of the item then shows every later chat that the
  user asked for it. This replaces the rules for accepted and other drafts in
  the correction above.
- Correction in **End-of-Cycle Draft**: how to move the item. Its words stay, and
  `Also in <file>.` is added so that the fact can be traced to the file after the
  draft is skipped, which the design asks for. The two comments stay. A user's
  correction of a moved item is made where the item is now.
- Navigator still does not change a draft, because it never rewrites saved
  lines. It leaves the fact there, says that skipping the draft would remove it,
  and says that the same request in another chat keeps it.
- The README source gets the same rule. The tool did not change.

Result, on the working tree after `b0bba329`, with SHA-256 prefixes
`b2124f566310` (`PROTOCOL.md`) and `036d157e4032` (`runtime/project-memory.md`),
from the repository root:

- `node --test test/protocol.test.js test/installer.test.js`: 43 passed.
  `node --test test/invocation.test.js`: 80 passed. The 11 memory tests in
  `test/runtime.test.js` passed. No failures. Prettier on the tracked Markdown
  and markdownlint reported no issues.
- A throwaway script made the edits that the text describes, in 11 throwaway
  installations with an active cycle and a draft. It made each import twice, the
  second time without knowing about the first. It counted the rule from the
  draft with the installed command from **Checking Memory**:

  | Rules, files and end                  | Notes, first | Notes, repeat | Copies at the end |
  | ------------------------------------- | ------------ | ------------- | ----------------- |
  | Before, accepted, two files, kept     | 2            | 1             | 1                 |
  | Before, accepted, repeated file, kept | 0            | 1             | 1                 |
  | Now, two files, skipped               | 2            | 0             | 1                 |
  | Now, two files, kept                  | 2            | 0             | 1                 |
  | Now, repeated file, skipped           | 0            | 0             | 1                 |
  | Now, repeated file, kept              | 0            | 0             | 1                 |
  | Navigator twice, kept                 | 2            | 0             | 1                 |
  | Navigator twice, skipped              | 2            | 0             | 0                 |
  | Navigator, then other chat, skipped   | 2            | 0             | 1                 |
  | Other chat, then Navigator, skipped   | 2            | 0             | 1                 |
  | Entry with a second hard link         | 0            | 0             | 1                 |

  "Repeated file" is a file whose only fact is in the draft. The first two rows
  show the defect. With the present rules there was one copy after each import,
  and the repeat changed no memory file, except where another chat moved the
  item that Navigator had left.
- With the present rules, the source files and a fact outside the draft stayed,
  `check` passed, and Prettier left the entry unchanged. The tool still found the
  entry, and refused the one with the second hard link. The command gave the same
  count in `sh`, `bash`, `zsh` and `dash`.
- Limits: a fact that Navigator leaves in the draft is lost if the user then
  skips the draft, which Navigator tells the user. A script made these edits, so
  whether agents follow the text is not tested here. That is Tester's live
  trial, which needs the user's approval again.

**Third Correction**

Reopened by recovery frame 1, about a fact that is lost when the user skips a
draft after an import in Navigator (AC-007, AC-044).

- Cause: an import counted a fact in a draft as saved, although a draft can be
  removed. Other chats then moved the item out of the draft. Navigator may not
  remove saved lines, so it only gave a warning. A direct addition in Navigator
  did not have this gap, because it always goes outside the draft.
- What must hold: when an import ends, every fact that the user asked for is
  saved outside a draft, in every chat. If that save fails, the user is told.
- Correction in **Memory from Existing Files** and **End-of-Cycle Draft**: the
  item is first added outside the draft, in the same entry and with the same
  words. Then it is taken out of the draft. Navigator does only the first part.
  This replaces the rule for Navigator in the second correction.
- Until another chat takes the item out, the draft repeats it. Two rules cover
  that time. A correction changes the item outside the draft and removes the
  copy. A changed rule is marked as replaced in both places, so that no copy
  stays in force (**Checking Memory**).
- Other ways considered: moving the item in Navigator breaks its rule against
  changing saved lines (AC-013). A mark inside the draft that a skip must respect
  breaks the design, which keeps requested facts outside the comments and lets
  only the comments decide what a skip removes. A note for the fact fails AC-048.
- The README source, Navigator's skill and the tool did not change. The README's
  rule for moving an item still holds for a person or an agent outside Navigator.

Result, on the working tree after `0e1a9414`, with SHA-256 prefix `778c85bb5c7e`
(`PROTOCOL.md`), from the repository root on macOS with Node 23.10.0:

- `node --test test/protocol.test.js test/installer.test.js`: 43 passed.
  `node --test test/invocation.test.js`: 80 passed. The 11 memory tests in
  `test/runtime.test.js` passed. No failures. Prettier on the changed file and
  markdownlint reported no issues.
- A throwaway script made the edits that the text describes, in 14 throwaway
  installations with an active expedited cycle and a draft. The named file held
  only a rule that the draft also had. The script counted the copies in force
  with the installed command from **Checking Memory**:

  | Actions in order                       | Copies in force |
  | -------------------------------------- | --------------- |
  | Before: Navigator, skipped             | 0               |
  | Navigator, skipped                     | 1               |
  | Navigator twice, skipped               | 1               |
  | Navigator, kept at the end             | 1               |
  | Navigator, draft not changed yet       | 2               |
  | Navigator, then other chat             | 1               |
  | Navigator, other chat, skipped         | 1               |
  | Other chat, Navigator, skipped         | 1               |
  | Other chat twice, skipped              | 1               |
  | Other chat, kept at the end            | 1               |
  | Navigator, corrected, skipped          | 1               |
  | Navigator, corrected, kept             | 1               |
  | Navigator, rule replaced               | 0               |
  | Navigator, rule replaced, skipped      | 0               |

  The first row shows the defect. In the last two rows, 0 is the expected
  result, because the old rule is history.
- In each case Navigator only inserted lines, and its repeat changed nothing. No
  note was created. The named file, `STATE.md` and a fact that the user had added
  stayed the same, and `check` passed. The tool still found the entry, and
  Prettier left it unchanged. The command gave the same count in `sh`, `bash`,
  `zsh` and `dash`.
- Limits: between an import in Navigator and the next change to the draft, the
  same item is in the entry twice. A script made these edits, so whether agents
  follow the text is not tested here. That is Tester's live trial, which needs
  the user's approval again.

**Fourth Correction**

Reopened by recovery frame 2, after the user decided what an import does with a
fact that a draft holds (AC-007, AC-044, AC-047, AC-048).

- Cause: the corrections above assumed that naming a file asks for each of its
  facts to be kept, also when the user skips the draft. An import therefore had
  to edit the cycle's entry. Navigator may not remove lines there, so it left
  two copies. The user decided that this assumption is wrong.
- What must hold: an import only creates notes with new facts. A fact in a draft
  is already in memory, whether or not the user has accepted the draft, and the
  import does not change, copy or move it. Skipping the draft removes the fact.
  This is the same in every chat, including Navigator.
- Correction in **Memory from Existing Files**: the comparison step says this.
  The save outside the draft and its lines in the report are gone.
- Correction in **End-of-Cycle Draft**: the rule for moving or copying an item
  after an import is gone. This replaces the second and third corrections. The
  README source has the same rule.
- Kept, because a user can also ask directly for a fact that the draft holds:
  that addition goes outside the draft and stays after a skip. A correction
  applies to the copy outside the draft, a changed rule is marked in both
  places, and the draft loses its copy when it is updated or finished.
- An import still marks an item in a draft as replaced when the user changes
  that rule in answer to a conflict. That is the user's decision, not an import
  of a fact that the draft holds.

Result, on the working tree after `e7f245a4`, with SHA-256 prefixes
`991273f01660` (`PROTOCOL.md`) and `33e725bed88a` (`runtime/project-memory.md`),
from the repository root on macOS with Node 23.10.0:

- `node --test test/protocol.test.js test/installer.test.js`: 42 passed and 1
  failed. The failure is expected. `test/installer.test.js:522` asserts that a
  fact in a draft is also saved outside it, which the user's decision replaces.
  The assertion at line 524, about Navigator, would fail for the same reason.
  The other assertions in that test hold, checked separately.
- `node --test test/invocation.test.js`: 80 passed. The 11 memory tests in
  `test/runtime.test.js` passed. Prettier and markdownlint reported no issues.
- A throwaway script made the edits that the text describes, in nine throwaway
  installations with an active expedited cycle and a draft that holds one rule.
  It counted the rule with the installed command from **Checking Memory**:

  | Named file and actions                    | Notes, per import | Copies of the rule |
  | ----------------------------------------- | ----------------- | ------------------ |
  | Before: Navigator, only the rule          | 0                 | 2                  |
  | Only the rule, draft still open           | 0                 | 1                  |
  | Only the rule, twice, skipped             | 0, 0              | 0                  |
  | Only the rule, twice, kept                | 0, 0              | 1                  |
  | The rule and a new one, twice, skipped    | 1, 0              | 0                  |
  | The rule and a new one, twice, kept       | 1, 0              | 1                  |
  | Only the rule, another added, skipped     | 0                 | 0                  |
  | Rule also added directly, skipped         | 0                 | 1                  |
  | Only the rule, skipped, then import again | 0, 1              | 1                  |

  The first row shows the defect. The new rule was in force once in each case
  that has it, and the separately added rule stayed after the skip.
- With the present rules, no import changed the cycle's entry, `STATE.md` or the
  named file. The command with all six labels lists the items in a draft, so an
  agent sees them without knowing that they are in one.
- Limits: a script made these edits, so whether agents follow the text is not
  tested here. That is Tester's live trial, which needs the user's approval
  again.

## Plan Notes

- Recovery frame 2 (`The memory tool and direct edits disagree on indented Cycle
  lines.`) reopened DEV-001, DEV-002 and DEV-009, in that order. The approved
  outcomes and dependencies are unchanged, so the plan needs no new approval. The
  other steps stay `DONE`. All three are done again, and the work returns to
  Tester, which resumes its full assessment. No finished work needs a rerun
  before that return. Frame 1 stays open until Tester has finished its rerun.
- For Tester, about this return, these points have only Developer's own checks:
  - The rule is written in **Changing Memory Files** and in **Change an entry**
    of the folder's guide, and the tool follows it. An indented line such as
    `Cycle: <cycle ID>` or a wrapped `cycle: 14 days` is accepted on both paths.
    The same line with the date or time of a cycle ID is refused on both, so a
    damaged ID is refused too.
  - The limits are under **Sixth Correction** in DEV-001. They replace the
    earlier ones, and the notes below on the fourth and fifth corrections no
    longer describe the tool.
  - No test covers a damaged ID, a placeholder, wrapped text, the two header
    forms or the text of the rule. The text changed after the last live trial,
    and a new trial needs the user's approval.
- Recovery frame 2 (`A deeply indented fence can hide a second cycle ID in a code
  block.`) reopened DEV-001 and DEV-009, in that order. The approved outcomes and
  dependencies are unchanged, so the plan needs no new approval. The other steps
  stay `DONE`. Both steps are done again, and the work returns to Tester, which
  resumes its full assessment. Frame 1 stays open until Tester has finished its
  rerun.
- For Tester, about this return: the note below on the fourth correction of
  DEV-001 no longer describes the tool. See **Fifth Correction** and its limits.
  The repository has no test for the reported entry, for wrapped text, or for a
  creation race with a second cycle ID.
- Recovery frame 2 (`Memory accepts a second cycle ID inside an indented code
  block.`) reopened DEV-001 and DEV-009, in that order. The approved outcomes and
  dependencies are unchanged, so the plan needs no new approval. The other steps
  stay `DONE`. The rule for direct edits in DEV-002 already covers indented lines
  and code blocks. Frame 1 stays open until Tester has finished its rerun.
- Both steps of frame 2 are done again, and the work returns to Tester, which
  resumes its full assessment. For Tester, the change is in how the memory tool
  reads the text below an entry's header. These cases have only Developer's own
  checks:
  - A second cycle line is refused in a code block, quote, heading, HTML or
    separate paragraph inside a list item, in an indented code block without a
    fence, and in a code block that is not closed.
  - Wrapped text that starts with `cycle:` is accepted in numbered and nested
    items, in an item's second paragraph, and in a new item after a closed code
    block.
  - The limits are under **Fourth Correction** in DEV-001.
- Recovery frame 1 (`Memory accepts merge conflicts and false headers. Setup
  skips a program.`) reopened DEV-001, DEV-002, DEV-006 and DEV-009, in that
  order. The approved outcomes and dependencies are unchanged, so the plan needs
  no new approval. The other steps stay `DONE`. The findings are:
  - `.standards/docs/reviews/add-project-memory-and-raise-the-20261230T212409Z-217aec9f/implementation.md#F-001`:
    DEV-001.
  - `.standards/docs/reviews/add-project-memory-and-raise-the-20261230T212409Z-217aec9f/implementation.md#F-002`:
    DEV-001 for the memory tool, and DEV-002 for the edits that agents make
    themselves.
  - `.standards/docs/reviews/add-project-memory-and-raise-the-20261230T212409Z-217aec9f/implementation.md#F-003`:
    DEV-006.
  - DEV-009 repeats the final checks for all three.
- All four steps are done again. Tester reruns before the return to Reviewer,
  because the corrections change behavior that the verification report assesses,
  and no permanent test covers them. No scope, design or context changed.
- For Tester, about this rerun, these cases have only Developer's own checks:
  - The memory tool refuses while Git lists `STATE.md` or `MODE.md` as unmerged,
    although the file has no conflict marks. This holds for a cycle's entry, a
    new note and `--cycle`, and nothing is written. An unmerged file elsewhere
    does not stop it.
  - An existing entry is refused when its `Cycle:` line is not directly after the
    title, or when another line names a cycle: plain, indented, quoted, a heading
    or in a code block. A list item such as `- Cycle: 14 days.` and its wrapped
    text are accepted.
  - Setup and the reset preview give `BROWNFIELD` for a file or a link named
    `standards-memory`, and `GREENFIELD` for a real folder.
  - Rule 3 in **Changing Memory Files**, and the same rule in the README source,
    changed after the last live trial. Nobody tested whether agents follow it. A
    live trial needs the user's approval.
- Recovery frame 2 (`Ignore draft facts during import. A skip removes them with
  the draft.`) reopened DEV-011 and DEV-009, in that order. It carries out a
  decision by the user, and the approved outcomes and dependencies are
  unchanged. The other steps stay `DONE`. DEV-005 keeps its outcomes, although
  its section **End-of-Cycle Draft** changed again. Both steps are done again. No
  finished work needs a rerun before the return to Architect, who owns frame 1.
- For Architect, about this return: the user's decision answers the question in
  frame 1. An import needs no way to keep a draft fact, so the draft format does
  not change.
- For Tester, about this return: the two assertions at
  `test/installer.test.js:522` and `:524` describe the replaced rule. No test
  covers the present one, apart from the assertion that a draft fact counts as
  held.
- Recovery frame 1 (`Skipping a draft loses a fact requested through a Navigator
  import.`) reopened DEV-011 and DEV-009, in that order. The approved outcomes
  and dependencies are unchanged. The other steps stay `DONE`. DEV-005 keeps its
  outcomes, although its section **End-of-Cycle Draft** changed again. Both steps
  are done again. No scope, design or context changed, so no other rerun is
  needed before the return to Tester.
- For Tester, about this return: one sentence in **Checking Memory** changed, for
  a rule that a draft repeats. The live trial cases for conflicts had no repeated
  rule. No test covers the save outside the draft in Navigator.

- Recovery frame 1 (`Repeat imports can save an accepted draft fact again in a
  fresh chat.`) reopened DEV-011 and DEV-009, in that order. The approved
  outcomes and dependencies are unchanged. The other steps stay `DONE`. DEV-005
  keeps its outcomes, although its section **End-of-Cycle Draft** changed again.
  Both steps are done again. No scope, design or context changed, so no other
  rerun is needed before the return to Tester.
- For Tester, about this return: an import now leaves out every fact that a draft
  holds, and moves its item out of the draft. An accepted draft can therefore
  change during an import, which it did not do in the last live trial. The
  assertion in `test/installer.test.js` about accepted drafts still passes, and
  no test covers the move. The new text has not been tried by an agent, and a
  live trial needs the user's approval.
- Recovery frame 1 (`File imports duplicate rules from an accepted project memory
  draft.`) reopened DEV-011 and DEV-009, in that order. The approved outcomes and
  dependencies are unchanged. The other steps stay `DONE`. DEV-005 keeps its
  outcomes, although its section **End-of-Cycle Draft** has one new rule. Both
  steps are done again. No scope, design or context changed, so no other rerun is
  needed before the return to Tester.
- Recovery frame 1 (`The user added writing project memory from existing project
  files.`) belongs to Scoper. Scope and design now cover the request, and
  Developer reruns before the return to Tester. DEV-010 and DEV-011 are new.
  DEV-009 is reopened. The order is DEV-010, DEV-011, DEV-009. The other steps
  stay `DONE`, because the design keeps their outcomes. The user approved this
  revision on 2026-12-31. All three steps are done, so Developer's rerun is
  complete and the work returns to Tester.
- For Tester, about this return: the earlier return, for the missing cycle ID and
  the conflicting headers, was not assessed before the user added this request.
  Both changes are ready for assessment. The sections **Adding to Memory** and
  **Entry Format**, the managed block and two Navigator files changed after the
  live trials. Nothing covers `--note` or the new procedure yet, apart from
  Developer's own checks. Part 2 did not change.
- Scope replaced AC-002 with AC-041. DEV-001 now refers to AC-041 for a cycle's
  entry and for notes without a cycle, and DEV-010 covers notes from files. The
  correction sections of DEV-001 keep the old identifier as history.
- Recovery frame 1 (`Memory validation, edit safety, conflict checks and
  cancellation need fixes.`) reopened DEV-001, DEV-002, DEV-005, DEV-007 and
  DEV-009, in that order. The approved outcomes and dependencies are unchanged.
  Each has a **Correction** section, and its earlier results describe the source
  before the correction. DEV-003, DEV-004, DEV-006 and DEV-008 stay `DONE`:
  Auditor, expedited Developer and Navigator use the shared rules by reference.
  All five are done again, and no downstream rerun is needed before the return
  to Tester.
- A second recovery frame 1 (`Memory accepts a missing cycle ID after NEW_CYCLE
  and conflicting headers.`) reopened DEV-001 and DEV-009, in that order. The
  approved outcomes and dependencies are unchanged. The other steps stay `DONE`:
  the only other file that changed is `runtime/check.mjs`, and its output is the
  same. Both steps are done again, and no downstream rerun is needed before the
  return to Tester. No agent instructions changed, so this correction gives no
  reason to repeat the live trial.
- For Tester: the DEV-001 correction moved the state check from
  `runtime/lib/invocation.mjs` to `runtime/lib/state.mjs`. The file reader and
  its 4 MiB limit did not change, but the content identity of
  `runtime/lib/invocation.mjs` did, so the part 2 evidence needs to be
  reconciled. The changed agent instructions have only been read and tried by
  hand. A live trial needs the user's approval.
- Project references loaded: `NONE`.
- Left to other roles: Tester owns AC-028, AC-029, AC-030, AC-036 and AC-042,
  including the live trials that need the user's approval. Documenter owns
  AC-031, AC-032, AC-038 and AC-043, including `README.md` and `INSTALLER.md`.
- Local choices within the design:
  - `Cycle`, `Links` and `Ended` are separate paragraphs in an entry. On
    consecutive lines, a Markdown formatter that wraps text joins them into one
    line, and the tool could no longer recognize the file.
  - `Ended` uses `signed off`, `canceled`, `reset` or `uninstalled` and a date
    such as `2026-12-30`.
  - The new CLI warning is kept apart from the existing warnings, so that the
    interactive result can leave it out after the preview has shown it.
- The user style's rule against workflow terms in shipped files is applied to
  this cycle's own terms and IDs. Role names, cycles and workflow states are the
  subject of this product, so its protocol, skills and CLI text keep them.
- Baseline before any source change, at `f67fd51b`:
  `node --test "test/*.test.js"` from the repository root passed all 404 tests.
- Behavior that no existing test covers, for Tester:
  - `memory.mjs`, including its refusals.
  - The memory warning, the uninstall text and the project mode in the CLI.
  - Discovery of plans over 2 MiB, at 4 MiB and one byte over.
  - Whether agents follow the new instructions: checking entries, saving on
    request, the draft before sign-off, and the one offer before a cancellation,
    reset or uninstall. Developer checked only the text.
