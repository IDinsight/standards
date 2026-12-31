<!-- STANDARDS
Artifact: SCOPE
Cycle: add-project-memory-and-raise-the-20261230T212409Z-217aec9f
-->

# Project Memory and the Discovery Read Limit

## Goal

This cycle has two separate parts.

**Part 1, project memory.** A project that uses STANDARDS can keep a small set
of Markdown files that record what was done, why, and what must stay true in
later work. Agents read them before they plan or change anything. Today the code
shows what a project does and not why, so a later cycle can break an earlier
decision or repeat an idea that failed, and reset and uninstall delete the cycle
records that held the reasons. A project that already records its decisions in
other files can have its memory written from them.

**Part 2, discovery read limit.** The invocation discovery helper (the tool that
lists a role's options and saved settings) reads every file that the workflow
checker accepts. Today a valid development plan between 2 MiB and 4 MiB passes
the checker, and discovery cannot read its saved collaboration mode, user style
or style lock.

"The design" below means the local file named in `Active Work.Request`. "Check
the entries" means to read the **Still applies** and **Rejected** lines of every
project memory file.

## Constraints

Both parts:

- Change the source files. The installed copies in `.standards/`, `.claude/` and
  `.agents/` change only for this cycle's own state and records.
- No backward compatibility is kept.
- Keep the two parts separate in the design, the development plan and the
  verification evidence. Work items 1 to 8 and 11 are part 1, and work item 9
  is part 2.

Part 1:

- The design's settled decisions belong to the user. Ask the user before
  changing one. Its open points are answered as it recommends, and this scope
  includes those answers.
- The design does not cover work item 11, which the user added on 31 December
  2026. The user decided that each source file gets its own note, even during a
  cycle. This is an exception to the design's rule that an addition during a
  cycle goes into that cycle's entry, and it covers only this kind of request.
- Git ignores the design. Do not commit it, and do not link to it from committed
  files.
- Commits and pull requests refer to
  <https://github.com/IDinsight/standards/issues/88> without words that close
  it.
- Memory is optional for the user. No part of it blocks a sign-off,
  cancellation, reset or uninstall.

Part 2:

- Use the existing shared `MAX_WORKFLOW_BYTES` constant. Add no separate or
  configurable limit.
- Keep the file access safeguards, the handling of oversized files and all other
  size limits as they are.

## Non-goals

- Tickets, a backlog, statuses, dependencies, a copy of the workflow state, and
  sync with Jira or Google Sheets.
- A command that lists entries, automatic capture without a role or a user
  request, and dashboards.
- Finding a `standards-memory/` folder that the user moved or renamed.
- Searching for files that could serve as memory, or offering to use them. The
  user names the files.
- Updating a note when its source file changes later.
- Writing project memory for this repository, including for this cycle. This
  cycle runs on the installed version, which does not have the feature.
- The time the workflow checker takes on a file that holds one very long
  unbroken word. The checker already runs for more than 25 seconds on such a
  file at 250 KiB. Discovery reads the same file in under a second, so part 2
  does not affect this.

## Work

### 1. Memory files with one clear format

**Intent:** People and agents can find, read and trust the entries without
knowing how STANDARDS works inside.

**Done when:**

- `AC-001`: The first saved entry creates `standards-memory/` at the project
  root with a `README.md` that starts with `<!-- standards:project-memory -->`.
  The README explains the entry format and how to add an entry. It also says
  that if Git ignores the folder, the memory stays on one machine and Git keeps
  no copy. Nothing creates the folder earlier, including installation.
- `AC-041`: A cycle has at most one entry, at
  `standards-memory/cycles/<date>-<cycle ID>.md`, with the date taken from the
  cycle ID. Each fact that the user adds with no active cycle is a separate note
  at `standards-memory/notes/<date>-<short title>.md`. Each file that memory is
  written from (work item 11) also gets its own note there, with or without an
  active cycle. A runtime tool chooses the name and creates the file, and it
  never overwrites an existing file.
- `AC-003`: An entry uses only the sections it needs from Done, Why, Still
  applies, Learned, Rejected and Left for later, and the labels are the same in
  every file. A cycle's entry also gives the cycle ID, how the cycle ended, and
  a Links line with plain links.
- `AC-004`: If `standards-memory/` exists and its `README.md` is missing or does
  not start with the marker, the agent asks the user before anything is written
  there, and the runtime tool writes nothing by itself.
- `AC-005`: The README and the instructions for writing entries say that entries
  never contain secrets or personal data. An agent leaves such content out, even
  when the user asks to add it, and tells the user.

**Depends on:** None.

### 2. An entry at the end of each cycle

**Intent:** The reasons behind a cycle are saved while they are still known,
with little work for the user.

**Done when:**

- `AC-006`: On every route, the last role before sign-off drafts the cycle's
  entry and shows it to the user. This is Synchronizer for full-deliverable and
  documentation cycles, and the implementation Reviewer for
  implementation-reviewed and expedited cycles. The role says that the user can
  correct, accept or skip the draft, and that signing off without an answer
  keeps it.
- `AC-007`: The user's choice is carried out. A correction changes the entry.
  Accepting it, or signing off without mentioning it, keeps it. Skipping it
  removes the draft and keeps anything the user asked to add during the cycle.
  None of these delays or prevents sign-off.
- `AC-008`: After a cycle ends, its saved entry describes the final work and how
  the cycle ended, including when the work was changed or the cycle was
  cancelled after the draft.
- `AC-009`: The last role may write the entry for its own cycle, and any role
  may add what the user asks it to add, in every cycle mode. Neither permission
  covers a file outside `standards-memory/`.
- `AC-010`: A change only to `standards-memory/` changes no workflow state,
  never makes an assessment out of date, and does not require any role to repeat
  or add work.

**Depends on:** 1.

### 3. Adding to memory on request

**Intent:** A user can save a fact at the moment it comes up, in whatever chat
is open.

**Done when:**

- `AC-011`: "Add X to project memory", or a similar statement, works in a chat
  with any role, including Navigator, and in a chat with no role. With an active
  cycle, X goes into that cycle's entry, which is created if needed. With no
  active cycle, X becomes a new note.
- `AC-012`: If it is unclear whether the user wants to add something, the agent
  asks first and writes nothing until the user answers.
- `AC-013`: Navigator writes only what the user asked for and only in
  `standards-memory/`. It never drafts the end-of-cycle entry and never rewrites
  existing lines, and it asks before it marks an old line as replaced. The
  protocol, the role skills and their evaluation cases describe this as
  Navigator's only write, and none of them still says that Navigator never
  writes.
- `AC-014`: An agent writes an entry for a past cycle only when the user asks
  for it.

**Depends on:** 1.

### 4. Checking entries before planning or changing anything

**Intent:** Later work keeps earlier decisions, or changes them only when the
user decides to.

**Done when:**

- `AC-015`: Auditor checks the entries in every audit. It records each relevant
  line in `.standards/CONTEXT.md` with the path of its entry, and it states any
  conflict with the request.
- `AC-016`: Developer in an expedited cycle, and an agent in a chat with no
  role, check the entries before they plan or make a change. The managed block
  in `AGENTS.md` gives this instruction to every chat, with or without a role.
- `AC-017`: If a request conflicts with a line under Still applies or Rejected,
  the agent names the entry and asks the user before it continues. It never
  drops the line or the request by itself. If the user changes the rule, the old
  line is marked "Replaced by", and later checks treat it as history.
- `AC-018`: A check finds the same lines when Git ignores `standards-memory/` or
  the files in it. An ordinary search can skip ignored files and report no
  matches.
- `AC-019`: An agent reads the Still applies and Rejected lines first and opens
  a full entry only when one of its lines is relevant.
- `AC-020`: In a project with no `standards-memory/` folder, checking causes no
  question, error or new file.

**Depends on:** 1.

### 5. Catching up on past work

**Intent:** A person who is new to a project, or returning to it, can learn what
was done and why.

**Done when:**

- `AC-021`: Navigator offers a `CATCH_UP` mode, and it appears when Navigator's
  options are listed. It explains the project's past work from its memory,
  covers what was done, why, what still applies and what was rejected, and names
  the entries it used. It presents replaced lines as history.
- `AC-022`: When the project has no entries, or the entries do not answer the
  question, `CATCH_UP` says so and does not fill the gap with guesses. The mode
  itself writes nothing.

**Depends on:** 1.

### 6. Memory outlasts a cancellation, reset or uninstall

**Intent:** Deleting the workflow files does not delete the project's memory,
and the user gets one chance to save what is not yet written down.

**Done when:**

- `AC-023`: Installation, upgrade, reset and uninstall never create, change or
  delete anything in `standards-memory/`.
- `AC-024`: `standards-memory/` does not count as project implementation. When
  the CLI chooses the project mode, a project that holds only memory and the
  files already treated as metadata is `GREENFIELD`.
- `AC-025`: An agent that leads a cancellation, reset or uninstall offers once
  to save an entry before anything is deleted. A cancellation that also runs a
  reset gives one offer in total. The action continues if the user declines or
  ignores the offer.
- `AC-026`: When a reset or uninstall will delete cycle records, the `standards`
  command prints one general warning that anything not saved in project memory
  is lost with them. The warning does not match memory to cycles and adds no
  question.
- `AC-027`: When `standards-memory/` exists, uninstall prints where the entries
  are and gives the design's suggested instruction text, for `AGENTS.md` (Codex)
  and `CLAUDE.md` (Claude Code). It does not add the text to either file.

**Depends on:** 1.

### 7. Evidence for project memory

**Intent:** Most of part 1 is instructions that agents follow, so tests of the
text alone cannot show that it works.

**Done when:**

- `AC-028`: Automated tests cover the runtime tool, the CLI behavior in work
  item 6, the discovery of `CATCH_UP`, and the presence of the memory
  instructions at each place that must have them.
- `AC-029`: A short live trial runs on a small sample project, in separate
  chats, after the user approves the run. It covers these cases: the last role
  in a cycle drafts an entry by itself; a later request conflicts with that
  entry; the user adds to memory from Navigator and from a chat with no role; it
  is unclear whether the user wants to add something; and `CATCH_UP` explains
  the past work. Each case behaves as this scope requires.
- `AC-030`: The trial's record gives the client, the model, the number of runs,
  each result, and what the trial does not show.
- `AC-042`: After the user approves the run, the live trial also covers writing
  memory from existing files. One of the files mixes rules and rejected ideas
  with content that does not belong in memory. The result behaves as work item
  11 requires.

**Depends on:** 1 to 6, and 11.

### 8. Documentation for project memory

**Intent:** Users can find out what project memory is, how to use it, and what
happens to it.

**Done when:**

- `AC-031`: The docs site explains what project memory is, where it is stored,
  how entries are written, corrected and skipped, how agents use them, what it
  means to ignore the folder in Git, and what cancellation, reset and uninstall
  do with it. It covers `CATCH_UP` on Navigator's page.
- `AC-032`: No page of the docs site, `README.md` or `INSTALLER.md` contradicts
  the new behavior, including statements that Navigator never writes. The docs
  build and its link check pass.
- `AC-043`: The docs site explains how to write project memory from existing
  files, where the notes go, and when this helps a brownfield project.

**Depends on:** 1 to 6, and 11.

### 9. Discovery reads files up to 4 MiB

**Intent:** Discovery reports the saved settings of every development plan that
the checker accepts.

**Done when:**

- `AC-033`: Discovery reads valid Markdown files up to and including 4 MiB. For
  a valid development plan larger than 2 MiB, it reports the saved collaboration
  mode, user style and style lock correctly.
- `AC-034`: A file larger than 4 MiB stays unavailable to discovery, as
  oversized files are today. The diagnostic names the file and the 4 MiB limit,
  and no content is silently cut off.
- `AC-035`: Discovery takes its limit from the shared `MAX_WORKFLOW_BYTES`
  constant. Its file access safeguards and every other size limit are unchanged.
- `AC-036`: Regression tests cover a valid development plan larger than 2 MiB, a
  file of exactly 4 MiB, and a file one byte over 4 MiB.
- `AC-037`: The invocation metadata specification states the 4 MiB limit.
- `AC-038`: The docs site states that the 4 MiB limit also applies to discovery.

**Depends on:** None.

### 10. The change stays inside its boundary

**Intent:** The cycle delivers source changes only and leaves existing behavior
intact.

**Done when:**

- `AC-039`: The installed copies in `.standards/`, `.claude/` and `.agents/`
  differ from their state at the start of the cycle only in this cycle's state
  and records, and no committed file links to the design.
- `AC-040`: The existing automated tests and linters pass with both parts in
  place.

**Depends on:** 1 to 9, and 11.

### 11. Writing memory from existing files

**Intent:** Many existing projects already record their decisions in other
files. The user can turn those files into project memory without copying the
facts by hand.

**Done when:**

- `AC-044`: When the user gives the paths of one or more existing files and asks
  for project memory from them, the agent reads each file, selects what belongs
  in project memory, and saves it. This works in the same chats as work item 3,
  including Navigator and chats with no role, in every cycle mode, and with or
  without an active cycle.
- `AC-045`: Each note names the file it came from and uses the same format as
  every other entry, so the checks in work item 4 and `CATCH_UP` use it in the
  same way.
- `AC-046`: A note says only what its source file supports. If the file gives no
  reason for a rule or a rejected idea, the note says so and does not invent
  one. Something that the file marks as out of date is never saved as a current
  rule.
- `AC-047`: The agent does not save a fact again if memory already holds it. If
  a statement conflicts with an entry or with another file that the user named,
  the agent asks the user before it saves the statement as a current rule.
- `AC-048`: After saving, the agent gives the user the path of each note and the
  rules and rejected ideas in it, and says that the user can correct them. It
  also says what it left out because of `AC-005`, and which files it could not
  read or found nothing to save in. Those files get no note, and they do not
  stop the others.
- `AC-049`: The source files are not changed, moved or deleted.

**Depends on:** 1 and 3.

## Retired Acceptance Identifiers

- `AC-002`: Replaced by `AC-041`. It allowed a note only when no cycle was
  active, and only for a single fact.

## Assumptions

- The design says that the CLI prints one general warning and does not say when.
  This scope ties it to the existing warning about deleted cycle records, so a
  project with nothing to lose does not see it.
- The design does not mention the project mode. The condition about
  `standards-memory/` and `GREENFIELD` is here because a new folder at the
  project root would otherwise make an empty project look like an existing one.
- One run of each trial case is enough evidence for this cycle. It shows that
  the instructions can work, and it does not measure how often they do.
- The user names files that are still accurate. The agent compares them with
  each other and with the existing entries, and it does not check each statement
  against the code.
- The user described the agent writing the memory directly, so the agent saves
  the notes first and shows them afterwards. It does not wait for approval of
  each note.
