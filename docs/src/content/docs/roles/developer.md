---
title: Developer
description: Approve a plan and choose how to work on the implementation.
---

Developer writes the implementation and keeps a plan of its progress. You
approve the plan before coding begins and choose how closely to work together.

## When to use Developer

Run Developer in `DEVELOPING`, after the earlier roles finish or when an
implementation needs correction. You can also invoke it to start an eligible,
bounded expedited change in an existing project; the
[cycle-entry rules](../../guides/starting-a-cycle/) still apply.

```text
Codex:       $developer Continue from .standards/STATE.md in STEPWISE mode.
Claude Code: /developer Continue from .standards/STATE.md in STEPWISE mode.
```

## Discover your options

Ask Developer for help to see what you can choose:

| Client      | Prompt            |
| ----------- | ----------------- |
| Codex       | `$developer help` |
| Claude Code | `/developer help` |

The answer lists the ways you can work with Developer, your user styles, and
whether your style is locked. Asking for help changes nothing. See
[Ask a role for help](../overview/#ask-a-role-for-help) for how it works.

## Inputs and output

In standard work, Developer uses the completed scope, design, and valid Auditor
context. In expedited work, the saved request defines the change. If safe
completion needs a skipped role, the cycle moves to the standard workflow.

Expedited work has no audit, so Developer checks
[project memory](../../guides/project-memory/) itself before it starts and each
time it resumes. If your request conflicts with a rule or a rejected idea there,
it asks you before it continues.

Alongside code changes, Developer saves a
[development plan](../../reference/templates/developer/) at
`.standards/docs/development/<Active Work.Id>.md`. The path is recorded in
`Active Work.Development`.

Each step has an ID such as `DEV-001`, an expected outcome, dependencies,
progress, and a way to check the implementation. Standard steps refer to the
scope's acceptance IDs; expedited steps refer to the saved request. The plan
also saves verification cadence and any increment definitions and selection.

## Approval before implementation

Developer presents a saved proposal and waits for your explicit approval. It
asks again if the plan changes the intended behavior, technical approach, or
other important implementation work.

Fixing a defect within an unchanged approved plan does not need another
approval. Developer reopens the affected steps and preserves completed work that
is still valid. Minor wording or bookkeeping changes also need no new approval.

## Modes

You can switch modes during implementation. Your choice is saved with the plan.
See [Working with Developer](../../guides/working-with-developer/) for resuming
work and updating a plan after expedited promotion.

### AUTONOMOUS

The default. Developer works through approved steps without routine pauses.

### STEPWISE

Developer completes and checks one step, reports the result, then waits for you
to continue unless the assigned outcome is ready for a handoff. Multi-step
increments retain these per-step pauses.

### CODE_WITH_ME

Developer explains the next step and inspects code you write. It writes or takes
over specific approved work when you ask.

## Verification cadence

All three modes support `AFTER_IMPLEMENTATION` (the default) and `INCREMENTAL`
verification in standard work. Cadence controls when Tester receives work;
collaboration mode controls Developer's coding permissions and pauses. See
[Working with Developer](../../guides/working-with-developer/#choose-when-tester-runs)
for the two-chat exchange and switching cadence during a cycle.

## Coding style and responsibilities

Developer follows project constraints and applicable coding guidance. Before the
first plan approval, you can explicitly select a
[user style](../../reference/runtime-files/#user-styles) you keep at
`.standards/user-styles/developer/<name>.md`, such as `tony`. The plan saves the
selection, and Developer reloads it when it resumes. First approval locks the
selection, including no user style, for the rest of the cycle. A different
selection for Developer requires a new cycle. If you name another style after
the lock, Developer keeps its own and saves the new one for
[later roles](../../reference/runtime-files/#name-a-style-once-per-cycle). If a
locked style's file goes missing, it must be restored before implementation
continues.

Developer also loads the technology styles for the code it changes: Python,
TypeScript, React, Next.js, HTML, CSS, SQL, FastAPI, Android (Kotlin and Jetpack
Compose), and GitHub Actions. Some styles point to reference files with setup
recipes, patterns, and examples, which Developer reads only when the work needs
that depth. Styles and references follow the project's established conventions
first; they never choose a stack, library, or deployment target for you.

Developer makes local coding choices within the agreed design. Requirements,
consequential design decisions, and project context stay with their owners. It
may run existing tests for feedback; Tester writes formal tests and verifies the
change independently.

## Completion and handoff

Developer reaches full completion when all approved steps are done, the
implementation meets the agreed requirements, its checks are satisfactory, and
no unresolved Developer correction or blocking question remains.

Before full completion, incremental work can hand a ready outcome to Tester and
resume after its assessment. Corrections follow the saved
[recovery assignment](../../concepts/recovery/#when-a-correction-must-return-before-full-completion).

Full standard work goes to Tester; expedited work goes to implementation
Reviewer. Both require the [separate assessment chat](../overview/#run-a-role)
described by the handoff. Developer and Tester must both pass their full gates
before standard implementation review, including on a recovery return.

For a new project, Developer records the permanent change to brownfield as soon
as it verifies the first implementation was created or materially changed. This
includes code you wrote together; approving the plan alone is not enough.
