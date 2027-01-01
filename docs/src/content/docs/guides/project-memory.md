---
title: Using Project Memory
description:
  Save what was done and why, so later chats and teammates can find the reasons
  and follow the rules that still apply.
---

Project memory is a folder of short Markdown files, `standards-memory/`, at the
root of your project. Each file records what was done, why it was done, and what
must stay true in later work. Agents read it before they plan or change
anything, and you can read it like any other file.

The records in `.standards/docs/` cover one cycle in detail, and a reset deletes
them. Project memory keeps the reasons, rules, and rejected ideas after the
records are gone.

## What the folder contains

The first saved entry creates the folder. Installing STANDARDS does not create
it.

| Path                                             | Content                                                                       |
| ------------------------------------------------ | ----------------------------------------------------------------------------- |
| `standards-memory/README.md`                     | The format, with an example. Keep the comment on its first line.              |
| `standards-memory/cycles/<date>-<cycle ID>.md`   | One entry for a cycle. The date is the day in the cycle ID.                   |
| `standards-memory/notes/<date>-<short title>.md` | One fact saved when no cycle was active, or the facts from one existing file. |

An entry uses only the sections it needs:

| Section            | What it holds                                                     |
| ------------------ | ----------------------------------------------------------------- |
| **Done**           | The work that was finished.                                       |
| **Why**            | The reasons for the work.                                         |
| **Still applies**  | Rules that later work must follow, each with its reason.          |
| **Learned**        | Facts that came up during the work and can help later.            |
| **Rejected**       | Ideas that were considered and turned down, each with the reason. |
| **Left for later** | Work that was postponed.                                          |

For example, this is a complete entry for a cycle:

```markdown
# Add a command to remove a contact

Cycle: add-a-command-to-remove-a-contact-20261111T071500Z-b80d42e7

Links: https://example.com/issues/12

Ended: signed off, 2026-11-12

**Done:**

- Added the `remove` command.

**Why:**

- Some people asked to be taken off the list.

**Still applies:**

- A removed contact is deleted at once and no copy is kept. Reason: we promised
  this to the people who asked.

**Rejected:**

- An undo command. Reason: it needs a copy of the removed contact.
```

Agents never save passwords, keys, tokens, or personal data in project memory,
even when you ask. They leave that part out and tell you.

## Add something to memory

Ask in your own words, in any chat. You can ask any role, including Navigator,
or an agent with no role:

```text
Add to project memory: phone numbers are saved as typed, because some
extensions have only 4 digits.
```

During a cycle, the fact goes in that cycle's entry. When no cycle is active,
each fact becomes its own note. The agent tells you the path of the file it
wrote. If it isn't sure that you want something saved, it asks first.

You can also ask for an entry about a past cycle. Name the cycle, and say how it
ended if the project no longer shows that. Agents do not write entries about
past cycles on their own.

Agents use a small tool to create the file with its title. You can run it too,
then write in the file it names. During a cycle, it names that cycle's entry.

```sh
node .standards/bin/memory.mjs new --title "Sort by last name"
```

```text
created standards-memory/notes/2026-12-03-sort-by-last-name.md
```

## Review the draft at the end of a cycle

The last role before sign-off drafts the cycle's entry and shows it to you with
the sign-off choices. Synchronizer does this in a cycle with the full finish and
in a documentation cycle. Reviewer does it in an expedited cycle and in a cycle
that finishes after implementation review.

| To         | Do this                                                                      |
| ---------- | ---------------------------------------------------------------------------- |
| Correct it | Say what to change. Only the part you correct changes.                       |
| Accept it  | Say that you accept it, or sign off. Signing off without an answer keeps it. |
| Skip it    | Say that you don't want it. Facts that you asked to add separately stay.     |

Accepting the draft does not sign off the cycle. If the work changes before you
sign off, the role updates the draft and keeps your corrections.

Until the cycle ends, the draft sits between two comments in the entry,
`<!-- standards:memory-draft -->` and `<!-- standards:memory-draft-end -->`. At
sign-off, the agent adds the `Ended` line and removes the comments.

A problem with saving memory never delays a sign-off. The agent tells you what
was not saved and why.

## Save decisions from existing files

An existing project often has its decisions in other files, such as a style
guide, a decision log, or a design document. Ask an agent to write project
memory from them, and name the files:

```text
Write project memory from docs/style-guide.md and docs/decisions.md.
```

This helps most when you add STANDARDS to an existing project. The reasons and
rules in those files are then checked before every change, and nobody has to
remember which file to open. Name only files that are still accurate. The agent
does not compare their statements with the code.

The agent works as follows:

1. It reads all the files you named. It does not look for other files or suggest
   any.
2. It leaves out what project memory already holds and never saves something the
   file marks as out of date as a current rule. It takes a reason only from the
   file that gives the rule. If the file gives no reason, the note says so.
3. It asks you which statement applies when a file conflicts with project memory
   or with another file you named.
4. It saves one note for each file that has something new, in
   `standards-memory/notes/`, also during a cycle. It does not ask you to
   approve each note.
5. It lists the notes with their rules and rejected ideas. It also names the
   files it couldn't read, the files with nothing new, and what it left out for
   privacy.

Read the notes and tell the agent what to correct. Navigator can write these
notes but does not rewrite saved lines, so ask for corrections in another chat.

Each note names its file:

```markdown
# Rules from the style guide

Source: `docs/style-guide.md`

**Still applies:**

- Phone numbers are saved as typed. Reason: some extensions have 4 digits.
- Names are sorted by last name. The file gives no reason.
```

The date in the note's name is the day it was saved, not the day the decisions
were made. The original file is never changed, moved, or deleted. A note does
not follow later changes in its file, so ask again after you update the file.

If a cycle's draft already contains a fact from the file, the agent does not
save that fact in a note. If you skip the draft later, the fact goes with it, so
ask for it again if you want to keep it.

## How agents use memory

Before an agent plans or changes anything, it reads the **Still applies** and
**Rejected** sections of every entry. This applies to every role and to chats
with no role, and it includes entries that Git ignores. Auditor also lists the
items that matter for the cycle in `.standards/CONTEXT.md`. An expedited cycle
has no audit, so Developer checks the entries itself.

If your request conflicts with an item, the agent names the entry and the item
and asks you before it continues with that work:

- **For a one-time exception**, the item stays as it is.
- **For a changed rule**, the agent saves the new rule and marks the old item as
  replaced. The old item stays in its file as history.

```markdown
- Contacts are sorted by first name. Reason: the list was short.
  - Replaced by `standards-memory/notes/2026-12-03-sort-by-last-name.md`: sort
    by last name.
```

If the project has no `standards-memory/` folder, there is nothing to check and
work continues.

## Catch up on past work

Ask Navigator to explain what was done and why:

| Client      | Prompt                                             |
| ----------- | -------------------------------------------------- |
| Codex       | `$navigator CATCH_UP: What changed here, and why?` |
| Claude Code | `/navigator CATCH_UP: What changed here, and why?` |

Navigator names the entry behind each statement and tells you when project
memory does not have the answer. See
[CATCH_UP](../../roles/navigator/#catch_up).

## Commit the folder or keep it private

Commit `standards-memory/` with the project so that everyone who works on it has
the same memory.

To keep the entries on your machine instead, add `standards-memory/` to
`.gitignore` before any of its files are added to Git. Git then keeps no copy
that could restore them. People and agents who work in another copy of the
project do not see them.

Ignoring the folder has limits:

- **Files that Git already tracks.** Later changes to these files still go into
  your commits. Only new files are ignored. `git ls-files standards-memory`
  lists the tracked files. To stop tracking them and keep your copies, run
  `git rm -r --cached standards-memory` and commit the result. When other people
  pull that commit, Git deletes the files from their copies of the project.
- **Earlier commits.** They keep the entries that they already contain.
- **Other project files.** Agents can repeat a rule outside the folder. For
  example, Auditor lists the items that matter for a cycle in
  `.standards/CONTEXT.md`, with the paths of their entries, and that file is
  normally committed. Read such files before you share them.

## What happens when you cancel, reset, or uninstall

`standards-memory/` stays in the project after a cancellation, reset, or
uninstall. No `standards` command creates, changes, or deletes anything in it,
and that includes reinstalling and upgrading. To remove project memory, delete
the folder yourself.

When an agent leads a cancellation, reset, or uninstall, it offers once to save
what matters from the cycle. You can decline or ignore the offer, and nothing
waits for your answer. Accepting it does not approve a reset or an uninstall. If
the canceled cycle keeps its records, you can also accept the offer later.

If the cycle already has an entry, the agent finishes it once the cancellation,
reset, or uninstall succeeds. It corrects a draft that does not describe what
happened, adds the `Ended` line, and removes the draft comments. The draft
becomes part of the entry unless you ask the agent to skip it. Skipping removes
only the draft. Facts that you asked to add separately stay, and the file is
deleted only when nothing else is left in it. See
[Project memory when you cancel](../cancelling-and-new-cycles/#project-memory)
for when to say so.

If you run `standards reset` or `standards uninstall` yourself, no agent
finishes the entry. Its draft and comments stay as they are.

Reset and uninstall delete the cycle records. When there are records to delete,
the preview reminds you that anything not saved in project memory is lost with
them.

After an uninstall, agents no longer have the instructions that tell them to
check project memory. If the folder exists, the command prints text that you can
add to `AGENTS.md` and `CLAUDE.md` so that agents keep checking it. Uninstall
does not add the text for you. To read the text before you remove anything, run
the command with `--dry-run`. You can still add notes by hand with the format in
`standards-memory/README.md`.

For the full rules, see
[Project Memory in the protocol](../../reference/protocol/#project-memory).
