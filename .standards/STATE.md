# S.T.A.N.D.A.R.D.S. Workflow State

`WorkflowState`: `DEVELOPING` `CycleMode`: `STANDARD` `PendingCycleMode`:
`UNSET` `PendingCycleRequest`: `UNSET` `PendingCycleBlockedOn`: `NONE`

## Active Work

`CompletionPolicy`: `FULL_DELIVERABLE` `Id`:
`add-project-memory-and-raise-the-20261230T212409Z-217aec9f`
`Request`: `Workflow instruction: STANDARD cycle, FULL_DELIVERABLE completion
chosen explicitly by the user. The request has two separate parts. PART 1,
PROJECT MEMORY: add project memory to STANDARDS, a small set of Markdown files
in a user's project, in standards-memory/ at the project root, that record what
was done, why, and what must stay true in later work; agents read them before
they plan or change anything. The full design is in the local file
graveyard/project_memory/DESIGN.md, which every role reads during this cycle.
Git ignores that file: do not commit it or link to it from committed files. Its
"Settled decisions" are the user's decisions, so ask the user before changing
one. Its "Open points" have recommended answers for Scoper and Architect to use
unless they find a problem. What must work: (a) The last role in a cycle drafts
a memory entry before sign-off, and the user can correct it, accept it or skip
it. (b) "Add X to project memory" or a similar statement works in any chat,
including Navigator and chats with no role; it goes into the active cycle's
entry, or into a new note when no cycle is active; if it is unclear whether the
user wants to add something, the role asks the user first. (c) Auditor,
Developer in expedited cycles, and chats with no role check the entries; if a
request conflicts with one, they name the entry and ask the user before they
continue. (d) Navigator gains a CATCH_UP mode that explains past work from
project memory. (e) Install, reset and uninstall never change standards-memory/;
an agent that cancels, resets or uninstalls offers once to save an entry; the
command prints one general warning; nothing blocks the user. (f) The tests and
the docs site cover the feature. (g) Added by the user on 2026-12-31, after
development was finished and before Tester resumed: the user can specify the file
paths of other pre-existing files that can serve as memory for the project. The
role opens those files, extracts what makes sense for project memory, and writes
the project memory from them. This is useful for brownfield projects, where
existing documents already serve a similar purpose to the project memory files
of STANDARDS. The user clarified that every chat, including Navigator, must
ignore a fact already in the draft during import, whether or not the user
has accepted the draft. Leave the draft unchanged. Do not copy or move the
fact. Import only new facts and create no note if none remain. Skipping the
draft removes that fact with it. This supersedes the earlier assumption
that an import must preserve a matching draft fact after a skip. Keep
additions the user requested separately.
Constraints on part 1: it refers to
https://github.com/IDinsight/standards/issues/88 and does not close it; do not
add tickets, a backlog, statuses or Jira sync. PART 2, DISCOVERY READ LIMIT, one
runtime improvement independent of part 1 and of issue 88: raise the invocation
discovery helper's per-file Markdown read limit from 2 MiB to 4 MiB to match the
existing workflow file limit, using the existing shared MAX_WORKFLOW_BYTES
constant instead of a separate limit. Today a valid development plan can pass
the workflow checker while discovery cannot read its saved collaboration mode,
user style or style lock. What must work: discovery reads valid Markdown files
up to and including 4 MiB and correctly resolves saved settings from a
development plan larger than 2 MiB; files over 4 MiB stay unavailable, with an
accurate diagnostic and no silent truncation; regression tests cover a valid
development plan larger than 2 MiB, a file of exactly 4 MiB and a file one byte
over 4 MiB; the invocation metadata specification and the relevant documentation
state the new limit. Constraints on part 2: preserve the existing file access
safeguards, oversized-file handling and all other size limits; do not add a
configurable limit. CONSTRAINTS ON BOTH PARTS: change the source files; do not
edit the installed copies in .standards/, .claude/ or .agents/, except for this
cycle's own state and records. Nobody uses an older version of this feature, so
do not add code for backward compatibility. Track the discovery limit change
separately from project memory in the acceptance criteria, implementation plan
and verification evidence.`
`Scope`:
`.standards/docs/scope/add-project-memory-and-raise-the-20261230T212409Z-217aec9f.md`
`Architecture`:
`.standards/docs/specs/add-project-memory-and-raise-the-20261230T212409Z-217aec9f.md`
`Development`:
`.standards/docs/development/add-project-memory-and-raise-the-20261230T212409Z-217aec9f.md`
`PromotionReason`: `NONE`
`AuditTarget`: `NONE` `BlockedOn`:
`Continue with DEV-009, the repeat of the combined self-check?`
`PendingVerificationCadence`: `NONE` `UserStyle`: `tony.md`

`BaselineReconciliation`: `NONE`

<!-- When non-NONE, use one Markdown list entry per source cycle:
- `SourceCycle`: `<cancelled-cycle-id>`
  `Request`: `<source-cycle request summary>`
Preserve existing entries; see PROTOCOL.md, Baseline Reconciliation Format.
-->

## Handoff

`Kind`: `USER_REWORK` `From`: `ARCHITECTING` `FailureType`: `IMPLEMENTATION`
`Reason`:
`Ignore draft facts during import. A skip removes them with the draft.`

## Recovery

`Active`: `true`

### Frame 1

`From`: `TESTING` `Owner`: `ARCHITECTING` `FailureType`: `ARCHITECTURE`
`Reason`:
`Navigator needs a way to keep a draft fact without duplicating it.`
`ResumeAt`: `TESTING` `RerunThrough`: `NONE`

### Frame 2

`From`: `ARCHITECTING` `Owner`: `DEVELOPING` `FailureType`: `IMPLEMENTATION`
`Reason`:
`Ignore draft facts during import. A skip removes them with the draft.`
`ResumeAt`: `ARCHITECTING` `RerunThrough`: `NONE`

## Outstanding Obligations

`Active`: `false`
