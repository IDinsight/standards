<!-- standards:start -->

# S.T.A.N.D.A.R.D.S.

This project uses the S.T.A.N.D.A.R.D.S. workflow.

For invocation help, such as `/<role> help`, `$<role> help`, or a question only
about a role's modes, options, targets, or user styles, whether or not that role
was invoked, read the **Role Invocation Help** section of
`.standards/PROTOCOL.md` and the sections it names, and follow them. If that
section cannot be read, change nothing and present no option that discovery has
not verified.

Before acting on an invoked STANDARDS role skill other than Navigator, except
for a help-only request, or on any other STANDARDS workflow request (such as
choosing the next cycle's mode, changing completion policy, or switching
verification cadence; starting, reworking, promoting, cancelling, or signing off
a cycle; or resetting or uninstalling STANDARDS), read all of
`.standards/PROTOCOL.md` (in consecutive parts if a read shows only part of it)
and each chapter in `.standards/protocol/` that its reading guide names for the
current state or request, and follow them. Otherwise, do not change STANDARDS
workflow state or records.

Project memory in `standards-memory/` records what was done in this project,
why, and what must stay true. This applies to every chat, with or without a
role. If the project has no `standards-memory/` folder, there is nothing to
check. Otherwise, before you plan or make a change, follow **Checking Memory**
in the **Project Memory** section of `.standards/PROTOCOL.md`. It covers every
file in `standards-memory/cycles/` and `standards-memory/notes/`, including
files that Git ignores. Read only the **Still applies** and **Rejected**
sections first, and open the rest of an entry only when one of their items is
relevant. If the request conflicts with an item that is not marked as replaced,
give the user the path of the entry and the item, and ask before you continue.

When the user asks to add something to project memory, in any wording, follow
the **Project Memory** section of `.standards/PROTOCOL.md`. This includes a
request to write project memory from existing files that they name. If you are
not sure that they want it saved, ask first. This needs no other section and
changes no workflow state.
<!-- standards:end -->
