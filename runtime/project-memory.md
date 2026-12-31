<!-- standards:project-memory -->

# Project memory

This folder records what was done in this project, why it was done, and what
must stay true in later work. Read the **Still applies** and **Rejected**
sections of every entry before you plan or change anything. Open the rest of an
entry when one of their items is relevant.

Keep the comment on the first line of this file. It shows that this folder is
project memory, and STANDARDS writes nothing here without it.

## Files

| Path                            | Content                                                                     |
| ------------------------------- | --------------------------------------------------------------------------- |
| `cycles/<date>-<cycle ID>.md`   | One entry for each STANDARDS cycle. The date is the day in the cycle ID.    |
| `notes/<date>-<short title>.md` | One fact, saved when no cycle was active. The date is the day it was saved. |

Write every date as `YYYY-MM-DD`, in UTC, in file names and in entries. For
example, the cycle ID `add-search-20261111T071500Z-b80d42e7` gives the date
`2026-11-11`.

## Never save secrets or personal data

Do not write passwords, keys, tokens or personal data in an entry, its title,
its file name or its links. This also applies when someone asks for it. Leave
that part out and tell them.

## Format of an entry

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

- Use only the sections that have content: **Done**, **Why**, **Still applies**,
  **Learned**, **Rejected** and **Left for later**. Keep these labels, each in
  bold on its own line with a colon, so that one search finds them in every
  file.
- Write one list item for each fact. Give the reason for every rule under
  **Still applies** and every idea under **Rejected**.
- `Cycle`, `Links` and `Ended` appear only in a cycle's entry. `Links` holds
  plain links or `none`. Add `Ended` when the cycle is over, with what happened
  and the date.
- During a cycle, an agent's proposed text is between the comments
  `<!-- standards:memory-draft -->` and `<!-- standards:memory-draft-end -->`.
  Add other facts outside these comments. The comments are removed when the
  cycle ends.

When a rule or a rejected idea no longer applies, keep the old item and add a
nested item that names the entry with the new one:

```markdown
- Contacts are sorted by first name. Reason: the list was short.
  - Replaced by `standards-memory/notes/2026-12-03-sort-by-last-name.md`: sort
    by last name.
```

Only the item directly above it becomes history. The other items still apply.

## Add an entry

If `.standards/bin/memory.mjs` exists, run this from the project root:

```bash
node .standards/bin/memory.mjs new --title "Sort by last name"
```

It prints the path of the file to write in. During a cycle that is the cycle's
own entry, and otherwise it is a new note. To write about a past cycle, add
`--cycle <cycle ID>`.

Without that tool, create `notes/<date>-<short title>.md` yourself, with today's
date in UTC, such as `notes/2026-12-03-sort-by-last-name.md`. If the name is
taken, add `-2`, `-3` and so on. Never overwrite a file. Start the note with a
title and use the sections above.

## Change an entry

Right before you change or remove text in a file here, read the file again. Keep
everything else in it, including text that someone added since you last read it.
Change only ordinary files. An edit to a symbolic link, or to a file with a
second hard link, would also change a file somewhere else.

## If Git ignores this folder

You can ignore this folder in Git to keep it private. The memory then stays on
one machine, and Git keeps no copy that could restore it. People and agents who
work in another copy of the project do not see it.
