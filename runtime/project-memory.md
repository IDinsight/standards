<!-- standards:project-memory -->

# Project memory

This folder records what was done in this project, why it was done, and what
must stay true in later work. Read the **Still applies** and **Rejected**
sections of every entry before you plan or change anything. Open the rest of an
entry when one of their items is relevant.

Keep the comment on the first line of this file. It shows that this folder is
project memory, and STANDARDS writes nothing here without it.

## Files

| Path                            | Content                                                                                                                            |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `cycles/<date>-<cycle ID>.md`   | One entry for each STANDARDS cycle. The date is the day in the cycle ID.                                                           |
| `notes/<date>-<short title>.md` | One fact that someone added when no cycle was active, or the facts from one existing file. The date is the day the note was saved. |

Write every date as `YYYY-MM-DD`, in UTC, in file names and in entries. For
example, the cycle ID `add-search-20261111T071500Z-b80d42e7` gives the date
`2026-11-11`.

## Never save secrets or personal data

Do not write passwords, keys, tokens or personal data in an entry, its title,
its file name, its links or its `Source` line. This also applies when someone
asks for it. Leave that part out and tell them.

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
  **Still applies** and every idea under **Rejected**. If the reason is not
  known, say so in the item. If you leave it out because it is private, say that
  it was withheld.
- `Cycle`, `Links` and `Ended` appear only in a cycle's entry. `Links` holds
  plain links or `none`. Add `Ended` when the cycle is over, with what happened
  and the date.
- `Source` appears only in a note that was written from an existing file. See
  **Write a note from an existing file**.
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

## Write a note from an existing file

A project can already have its decisions in other files, such as a style guide
or a decision log. To save them here, write one note for each file, also during
a cycle. With the tool, add `--note`, which always creates a new note:

```bash
node .standards/bin/memory.mjs new --title "Rules from the style guide" --note
```

Without the tool, create the note as described above. Name the file after the
title:

```markdown
# Rules from the style guide

Source: `docs/style-guide.md`

**Still applies:**

- Phone numbers are saved as typed. Reason: some extensions have 4 digits.
- Names are sorted by last name. The file gives no reason.
```

- `Source` is the path from the project root, in backticks. For a file outside
  the project, or a path with private parts, give a name that identifies the
  file and nothing private. If there is no such name, do not write the note.
- Read the other entries and all the files you were given before you create a
  note. Do not save a fact that is already here. When several files give the
  same fact, save it once, in the note for the first of them.
- A fact in a proposal between the draft comments is also already here. Do not
  write it in a note, even if nobody has accepted the proposal. Leave the
  proposal as it is. If the proposal is removed later, the fact goes with it.
- When a statement conflicts with an entry or with another file, ask the person
  who wants the note which one applies before you save it.
- Write only what the file supports. If it gives no reason, do not take one from
  somewhere else.
- Leave out what the file marks as out of date, or describe it as history under
  **Done** or **Learned**.
- Do not create a note for a file with nothing to save. Do not change the file
  itself.

The date in the note's name does not show when the decisions were made.

## Change an entry

Right before you change or remove text in a file here, read the file again. Keep
everything else in it, including text that someone added since you last read it.
Change only ordinary files. An edit to a symbolic link, or to a file with a
second hard link, would also change a file somewhere else.

In a file under `cycles/`, also check which cycle it belongs to. The first line
with text is the title, which starts with `#` and a space. The next one is
`Cycle: <cycle ID>`, with the cycle you mean. No other line may name a cycle:

- Before the first section label or draft comment, a line names a cycle when its
  first word is `Cycle`, also after a number or marks such as `-`.
- Below that point, a line names a cycle when it starts with `Cycle:`, also in
  bold, with a space before the colon, or after spaces, `>` or `#`. A list item
  such as `- Cycle: 14 days.` is an ordinary fact.
- There is one exception below that point, because a formatter can wrap a fact
  right before such words. An indented line such as `cycle: 14 days.` is
  ordinary text when it has a word or number after the colon and no `>` or `#`
  before the label. It still names a cycle when it holds the date or time of a
  cycle ID, such as `20261111T` or `071500Z`.

Capital letters make no difference, and neither does a code block. If a check
fails, leave the file as it is and tell the person who asked for the change. Do
not add a line that names a cycle yourself.

## If Git ignores this folder

You can ignore this folder in Git to keep it private. The memory then stays on
one machine, and Git keeps no copy that could restore it. People and agents who
work in another copy of the project do not see it.
