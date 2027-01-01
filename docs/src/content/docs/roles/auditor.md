---
title: Auditor
description: Establish the project facts a change depends on.
---

Auditor examines the existing project so later roles know what they are building
on. It records relevant behavior, tools, commands, conventions, and constraints,
with evidence for important claims. This account of the existing project is
called its **baseline**.

## When to use Auditor

Run Auditor in `AUDITING`: at the start of standard work in an existing project,
after a new project's initial scope and design, or when project context needs
correction. It also runs when expedited work moves to the standard workflow. It
is also the first working role in a Brownfield
[documentation cycle](../../guides/updating-documentation/), establishing
existing behavior and relevant documentation/check conventions before scoping.

```text
Codex:       $auditor Continue from .standards/STATE.md.
Claude Code: /auditor Continue from .standards/STATE.md.
```

## Discover your options

Ask Auditor for help to see what you can choose:

| Client      | Prompt          |
| ----------- | --------------- |
| Codex       | `$auditor help` |
| Claude Code | `/auditor help` |

The answer lists Auditor's modes, which Auditor chooses itself, shows how to ask
it to look at one part of the project, and lists your user styles. Asking for
help changes nothing. See
[Ask a role for help](../overview/#ask-a-role-for-help) for how it works.

## Inputs and output

Auditor uses the saved request, project instructions, repository files and
history, previous context, and relevant work from other roles. It inspects
without changing project code or inventing missing facts.

Its output is `.standards/CONTEXT.md`, following the
[context template](../../reference/templates/auditor/). The document gives later
roles enough information to work without repeating the investigation. Planned
design stays separate from facts about what already exists.

Every audit also checks [project memory](../../guides/project-memory/). Auditor
lists the rules and rejected ideas that matter for the work in the context, with
the path of each entry. If one conflicts with your request, it asks you which
applies.

You can select a [user style](../../reference/runtime-files/#user-styles) from
`.standards/user-styles/auditor/<name>.md`. The agent saves your choice for
[later handoffs](../../reference/runtime-files/#name-a-style-once-per-cycle)
unless you limit it to Auditor. For example,
`Use user style tony for Auditor only.` leaves the cycle's style unchanged.

Auditor keeps no style record. If you want the same style in a new chat, name it
again unless the handoff already includes it. If you limited it to Auditor,
[repeat the limit](../../guides/resuming-work/#keep-a-user-style-in-a-new-chat)
too. A style never changes the context's required shape or what counts as an
established fact.

## Modes

Auditor chooses the narrowest inspection that can establish reliable context. A
focused inspection can broaden if it reveals wider problems. It cannot
substitute for missing project-wide context.

### GREENFIELD

Inspect the starting repository after the initial scope and design, before
implementation.

### WHOLE-REPO

Establish a project-wide account when none is usable.

### GAPFILL

Check and refresh an otherwise useful account.

### SUBTREE

Examine a specified area more deeply while keeping valid project-wide context.

## Promotion and cancellation audits

When expedited work becomes standard work, Auditor separates what existed before
the cycle from code written during it. That new code is still tentative: its
presence does not decide the requirements or design.

After cancellation, leftover changes are not automatically accepted as part of
the project. Auditor checks every unresolved source cycle and asks you when
their status is unclear. It clears the saved reconciliation list only after all
listed sources are resolved. Old notes excluding a previous cycle's changes also
need reassessment.

See [cancellation and new cycles](../../guides/cancelling-and-new-cycles/) and
[the saved reconciliation record](../../reference/runtime-files/#outstanding-baseline-reconciliation)
for the detailed rules.

## Completion and handoff

Auditor finishes when the context is reliable enough for later work, important
unknowns are resolved, and required checks of earlier changes are complete. A
standard or documentation brownfield audit normally goes to Scoper; the initial
greenfield audit goes to Developer. Corrections follow the saved recovery route.

Auditor records facts. It leaves requirements to Scoper, design to Architect,
and implementation to Developer. Expected implementation changes do not, by
themselves, make otherwise valid context wrong.
