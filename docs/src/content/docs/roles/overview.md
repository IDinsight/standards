---
title: Role Overview
description: Find the right role and understand how to work with it.
---

STANDARDS divides work among nine roles. Each has a clear responsibility:

| Role                             | What it helps you do                                                |
| -------------------------------- | ------------------------------------------------------------------- |
| [Scoper](../scoper/)             | Decide what to build and what counts as done.                       |
| [Tester](../tester/)             | Test the change and record what the results prove.                  |
| [Architect](../architect/)       | Resolve the technical design before coding.                         |
| [Navigator](../navigator/)       | Understand the project or check your understanding.                 |
| [Developer](../developer/)       | Plan and implement the change with your approval.                   |
| [Auditor](../auditor/)           | Establish the project facts the change depends on.                  |
| [Reviewer](../reviewer/)         | Get an independent assessment of the work.                          |
| [Documenter](../documenter/)     | Keep documentation accurate and useful.                             |
| [Synchronizer](../synchronizer/) | Check that the work offered for sign-off matches what was assessed. |

Their initials spell S.T.A.N.D.A.R.D.S.; this is not their running order. The
[workflow](../../concepts/states-and-handoffs/) depends on whether the project
is new or existing and whether the cycle uses standard, expedited, or
documentation work. A cycle is one request, ending in your sign-off or
cancellation.

Each role has eval cases describing expected behavior. The
[skill eval report](../../reference/skill-eval-report/) shows how the role
skills scored on all 457 cases at release 0.15.0. The
[reference eval report](../../reference/reference-eval-report/) tests whether
the role references make the roles' work better, on 10 tasks.

## Run a role

You choose when to run each role. Use `$scoper` in Codex or `/scoper` in Claude
Code, replacing `scoper` with the role's name. Each page below includes
examples.

The saved workflow state determines which role can work next. At a handoff, the
outgoing role saves its progress and gives you the next command; it does not
automatically run it. Tester and Reviewer require
[separate assessment conversations](../../reference/protocol/#independent-assessment-sessions).

Navigator is available at any point, even without an active cycle. It explains
existing work without changing it or the workflow state. Its only writing is in
[project memory](../../guides/project-memory/), when you ask. For a standalone
documentation assignment, Documenter can initialize the Brownfield route before
handing off to Auditor; see
[Updating Documentation on Its Own](../../guides/updating-documentation/).

## Ask a role for help

Any role can tell you what you can choose, at any point. Ask it for help:

| Client      | Prompt            |
| ----------- | ----------------- |
| Codex       | `$developer help` |
| Claude Code | `/developer help` |

Use the name of the role you want in place of `developer`. You can also ask a
question such as "What modes does Developer have?"

The answer shows:

- the choices you can make, with an example of how to ask for each one;
- the choices the role or the workflow makes for you, so you don't need to set
  them;
- anything the role can focus on, such as a file or a folder;
- your user styles for that role, and whether your choice is locked.

Asking for help doesn't change any files, start or continue work, or count as an
answer to a question the role asked you. It works even when no cycle is running.
It always checks what is installed right now, with nothing for you to set up, so
a new mode or style file shows up the next time you ask. If it can't check, it
tells you so instead of guessing.

If you type just "help" while a role is waiting for your answer, such as when
Developer is waiting for you to approve its plan, the role helps you with that
question instead. To see its options then, use the full command, such as
`/developer help`.

## Know what completion means

Each workflow role saves its work and checks it before moving on. These checks
are its **completion gate**. If a problem belongs to another role, work returns
to that role for correction. The [recovery process](../../concepts/recovery/)
keeps track of what must be repeated and where to return.

A role's completion does not mean the whole change is accepted. You make the
final [sign-off decision](../../concepts/human-decisions/). Expedited cycles run
only Developer and implementation Reviewer; if they need a skipped role, the
cycle must move to the standard workflow.

Standard cycles can also
[finish after implementation review](../../guides/finishing-after-implementation-review/)
when you choose that policy and Reviewer confirms that no required work remains.
This keeps all standard steps through full testing and implementation review.

## Files and setup

The role pages explain what each role produces. The
[templates](../../reference/artifact-templates/) define the required contents;
[ownership rules](../../concepts/ownership/#artifact-provenance) protect files
from other cycles. In the paths shown here, `<Active Work.Id>` means the current
cycle's saved identifier.

See [Installation and Setup](../../getting-started/installation/) for the
installer command. The packages' evaluation scenarios describe intended
behavior, not proof of successful model runs.
