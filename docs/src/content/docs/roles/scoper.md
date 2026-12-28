---
title: Scoper
description: Decide what must be achieved and what counts as done.
---

Scoper turns your request into a clear, bounded scope: the outcome you want,
what is included, what is excluded, and how to tell when the work is done. It
asks about choices that would change the result.

## When to use Scoper

Run Scoper in `SCOPING`: first in a new project's standard cycle, after Auditor
in an existing project, or when requirements need correction. It does not run in
expedited cycles. In
[documentation cycles](../../guides/updating-documentation/), Scoper defines
audiences, targets, editing boundaries, and observable documentation outcomes
from Auditor's baseline. It preserves your Documenter choices without adding
implementation tasks or formal-testing dependencies.

```text
Codex:       $scoper Continue from .standards/STATE.md.
Claude Code: /scoper Continue from .standards/STATE.md.
```

## Discover your options

Ask Scoper for help to see what you can choose:

| Client      | Prompt         |
| ----------- | -------------- |
| Codex       | `$scoper help` |
| Claude Code | `/scoper help` |

The answer lists Scoper's modes, which Scoper chooses itself after reading your
request, and your user styles. Asking for help changes nothing. See
[Ask a role for help](../overview/#ask-a-role-for-help) for how it works.

## Inputs and output

Scoper uses your saved request, constraints, any existing scope, and relevant
project context from Auditor. An existing project needs context checked for the
current cycle. Before a new project's first audit, Scoper can proceed if the
facts it needs are already known; otherwise it returns the question to Auditor.

The [scope document](../../reference/templates/scoper/) describes goals,
boundaries, required outcomes, and dependencies. Each outcome that must be
checked gets an **acceptance condition**, with an ID such as `AC-001`. Later
roles use that same ID to connect design and results to the requirement.

Scoper can update an appropriate existing project scope document or create a new
one at `.standards/docs/scope/<cycle-id>.md`. Its location is saved in
`Active Work.Scope`. Documents belonging to earlier cycles are preserved. If
Scoper reuses a shared scope document that already lists another cycle's
conditions, it moves them under a "Previous Cycles" heading at the end of the
document and continues numbering from the highest ID, so an ID never changes
meaning.

## Target maturity levels

You can describe how finished the work should be with a maturity level from 1
(spike) to 5 (public production), for example "Build the survey API at Level 3".
Scoper records the level as a constraint, turns the expectations that apply to
your request into acceptance conditions, and lists higher-level capabilities you
might assume, such as rate limiting at Level 4, as non-goals. If you name no
level and the expected rigor would change the scope, Scoper infers one and notes
the assumption, or asks when it cannot safely assume.

The level only shapes the scope. Later roles work from the acceptance
conditions, so the level never adds hidden requirements. To check where an
existing project stands first, use [Navigator](../navigator/)'s ASSESS mode.

## User styles

You can select a [user style](../../reference/runtime-files/#user-styles) from
`.standards/user-styles/scoper/<name>.md`. The agent saves your choice for
[later handoffs](../../reference/runtime-files/#name-a-style-once-per-cycle)
unless you limit it to Scoper. For example,
`Use user style tony for Scoper only.` leaves the cycle's style unchanged.

Scoper keeps no style record. If you want the same style in a new chat, name it
again unless the handoff already includes it. If you limited it to Scoper,
[repeat the limit](../../guides/resuming-work/#keep-a-user-style-in-a-new-chat)
too. A style never changes the scope's required shape or the form of acceptance
conditions.

## Modes

### PLAN

Create the first scope for this cycle, including a new change to an existing
project.

### REPLAN

Revise the current scope while preserving unaffected requirements.

When a requirement keeps its meaning, it keeps its ID. Removed or replaced
conditions are retired, and new conditions get unused IDs. See
[acceptance traceability](../../concepts/acceptance-traceability/) for details.

## Completion and handoff

Scoper finishes when the scope is saved, every required outcome can be checked,
and no unanswered question prevents the next step. It normally hands off to
Architect; corrections follow the saved recovery route.

A completed scope does not require a separate approval unless your project adds
one. Scoper defines the requirements; technical design and implementation belong
to Architect and Developer.
