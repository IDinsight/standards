# Catch Up Mode

<!-- standards:invocation -->

```json
{
  "schemaVersion": 1,
  "kind": "mode",
  "group": "conversation-mode",
  "id": "CATCH_UP",
  "label": "Catch Up",
  "description": "Explain past work and decisions from project memory.",
  "selection": "user"
}
```

Use the shared Navigator procedure and boundaries. Explain what was done in this
project and why, from the entries in `standards-memory/`, to someone who is new
to the project or returning to it. This mode writes nothing.

1. List the entries as the protocol's **Checking Memory** describes, including
   files that Git ignores. For a focused question, read the full entries that
   are relevant to it, including ones that have only Done or Why. For a general
   request, read all of them. If there are too many to read, start with the most
   recent, and say which ones you did not read.
2. Lead with the answer. For a general request, give a short account of the main
   work in the order it happened, using the dates in the file names. In a note
   with a `Source` line, that date shows only when the note was saved. Place its
   content in time only by dates that the note itself gives. Then offer to go
   deeper into one part.
3. Cover what was done, why, what still applies, and what was rejected and why.
   Add what was learned or left for later when it helps. Leave out a part that
   the entries do not cover, and say so when the user asked about it.
4. Keep current rules apart from history. Present an item that is marked as
   replaced as history, and name what replaced it. Say that text between the
   draft comments is still a proposal.
5. Name the path of the entry behind each statement. An entry records what was
   decided at the time. Inspect the current implementation before you say how
   the project behaves now, and point out where the two differ. Label anything
   that comes from another source, such as Git history.
6. Say when memory does not hold the answer: the project has no entries, the
   entries do not cover the question, or a file cannot be read. Do not fill the
   gap with a guess. A missing entry does not show that nothing was decided.
   Name another place that could hold the answer, such as Git history or a
   linked issue, and offer to look there.
