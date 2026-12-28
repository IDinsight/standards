---
title: Architect
description: Resolve the technical design before implementation.
---

Architect turns the completed scope into a design Developer can build. It
decides important questions such as how components communicate, where data
lives, and how failures are handled. Local, easily reversible coding choices
remain with Developer.

## When to use Architect

Run Architect in `ARCHITECTING`, usually after Scoper or when the design needs
correction. Expedited cycles skip this role; needing a consequential design
decision is a reason to move to the standard workflow. In `DOCUMENTATION`,
Architect runs after Scoper to establish existing technical facts and
constraints for the documentation; it hands off to Documenter.

```text
Codex:       $architect Continue from .standards/STATE.md.
Claude Code: /architect Continue from .standards/STATE.md.
```

## Discover your options

Ask Architect for help to see what you can choose:

| Client      | Prompt            |
| ----------- | ----------------- |
| Codex       | `$architect help` |
| Claude Code | `/architect help` |

The answer lists Architect's modes, which Architect or the workflow chooses for
you, and your user styles. Asking for help changes nothing. See
[Ask a role for help](../overview/#ask-a-role-for-help) for how it works.

## Inputs and output

Architect reads the scope, established project constraints, existing design, and
relevant Auditor context. Existing projects need valid context for this cycle. A
new project's initial design can proceed before the first audit when the
necessary facts are known.

The [design document](../../reference/templates/architect/) explains the
decisions, interfaces, data flow, technical checks needed to satisfy the
requirements, and a rough build order. It covers every current acceptance ID
from the scope. Where a condition needs no technical design, such as completing
a user guide, the design explains which other work it depends on.

Architect may update an appropriate existing project design document or create
one at `.standards/docs/specs/<cycle-id>.md`. The path is saved in
`Active Work.Architecture`. If a reused design document still covers another
cycle's acceptance conditions, Architect moves that coverage under a "Previous
Cycles" heading at the end of the document, so an old ID is never read as
current. Developer later writes the detailed implementation plan.

You can select a [user style](../../reference/runtime-files/#user-styles) from
`.standards/user-styles/architect/<name>.md`. The agent saves your choice for
[later handoffs](../../reference/runtime-files/#name-a-style-once-per-cycle)
unless you limit it to Architect. For example,
`Use user style tony for Architect only.` leaves the cycle's style unchanged.

Architect keeps no style record. If you want the same style in a new chat, name
it again unless the handoff already includes it. If you limited it to Architect,
[repeat the limit](../../guides/resuming-work/#keep-a-user-style-in-a-new-chat)
too. A style never changes the design's required shape or a technical decision.

## Modes

Architect chooses one mode based on the main design problem.

### FOUNDATION

Establish or substantially change the system's structure. When you, the scope,
and the project's existing constraints leave a foundational choice open, such as
the API framework, database, or hosting platform, Architect proposes the
framework's default stack (FastAPI with PostgreSQL, Next.js, Jetpack Compose,
GitHub Actions, and Railway or Google Cloud) and records each choice in the
design. Your explicit choices and an existing project's stack always take
precedence.

### FEATURE

Design a bounded capability within the existing structure.

### EVOLUTION

Change an existing design, with attention to migration and compatibility. For
example, moving from one authentication system to another is an evolution
problem when existing clients must keep working during the transition.

### CROSS-CUTTING

Define a shared technical rule across several components.

### DOCUMENTATION

Establish evidenced existing interfaces, commands, outputs, errors, and other
contracts needed for the scoped documentation. Account for every current
acceptance condition with technical facts or an explicit no-architectural-impact
disposition. Do not invent a build plan or new behavior. See the
[documentation workflow](../../guides/updating-documentation/).

## Completion and handoff

Architect finishes when the saved design covers the current requirements and
resolves the important technical decisions. Initial greenfield design normally
goes to Auditor; brownfield design with valid context goes to Developer.
Corrections follow the saved recovery route. Documentation architecture goes to
Documenter instead of Developer. If the documentation outcome requires
implementation, it blocks for a user decision rather than designing changes
inside this cycle.

Architect does not change what you asked for or write the implementation. If
requirements are unclear, it returns them to Scoper. If required project facts
are missing or wrong, it returns them to Auditor.
