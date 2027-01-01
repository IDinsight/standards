# S.T.A.N.D.A.R.D.S. Workflow State

`WorkflowState`: `DEVELOPING` `CycleMode`: `STANDARD`
`PendingCycleMode`: `UNSET` `PendingCycleRequest`: `UNSET`
`PendingCycleBlockedOn`: `NONE`

## Active Work

`CompletionPolicy`: `FULL_DELIVERABLE`

`Id`: `enforce-project-root-containment-across-20270101T211648Z-787defbd`

`Request`:
`Enforce project-root containment consistently across installer filesystem
operations through shared path validation in lib/install-files.js. Source:
https://github.com/IDinsight/standards/issues/119 (open, labeled enhancement, no
comments when read on 2027-01-01), plus the user's cycle instruction.
PROBLEM: containment currently relies on callers constructing valid relative
paths. Centralizing validation should give a consistent, independently testable
guarantee, as defense in depth against future implementation mistakes. The issue
rejects the alternative of continuing to rely on individual callers.
COVERAGE: apply validation consistently across filesystem inspection, file
reads, directory creation, replacement, removal, and transaction management.
ACCEPTANCE CRITERIA FROM THE ISSUE: (1) Reject absolute paths, parent-directory
traversal, empty paths, and operation targets that resolve to the project root
itself. (2) Validate containment using platform-appropriate path semantics. (3)
Validate all operation targets and transaction directory prefixes before making
any filesystem changes. (4) Reject invalid paths with clear, actionable error
messages. (5) Preserve existing symbolic link protections, ownership checks, and
transactional rollback behavior. (6) Preserve legitimate installation from
framework assets located outside the target project. (7) Maintain compatibility
with existing install, upgrade, reset, and uninstall workflows.
REGRESSION TESTS REQUIRED BY THE ISSUE: (a) Cover direct and nested
parent-directory traversal. (b) Cover absolute paths and platform-specific path
separators. (c) Cover sibling directories whose names share a prefix with the
project root. (d) Verify that a transaction containing both valid and invalid
operations fails without modifying any files. (e) Verify that files outside the
project root remain unchanged. (f) Verify that valid nested paths and newly
created directories continue to work. (g) Ensure all existing installer tests
pass. The user asks for particular attention to (c), (d), and (e).
WORKFLOW INSTRUCTIONS FROM THE USER: run a STANDARD cycle; the user explicitly
selected FULL_DELIVERABLE completion. Make product changes in the source files.
Leave the installed framework copies in this repository untouched, except for
this cycle's workflow state and records.`

`Scope`:
`.standards/docs/scope/enforce-project-root-containment-across-20270101T211648Z-787defbd.md`
`Architecture`:
`.standards/docs/specs/enforce-project-root-containment-across-20270101T211648Z-787defbd.md`
`Development`:
`.standards/docs/development/enforce-project-root-containment-across-20270101T211648Z-787defbd.md`
`PromotionReason`: `NONE` `AuditTarget`: `NONE` `BlockedOn`: `NONE`
`PendingVerificationCadence`: `NONE` `UserStyle`: `tony.md`

`BaselineReconciliation`: `NONE`

<!-- When non-NONE, use one Markdown list entry per source cycle:
- `SourceCycle`: `<cancelled-cycle-id>`
  `Request`: `<source-cycle request summary>`
Preserve existing entries; see PROTOCOL.md, Baseline Reconciliation Format.
-->

## Handoff

`Kind`: `FAILURE` `From`: `REVIEWING_IMPLEMENTATION`
`FailureType`: `IMPLEMENTATION` `Reason`:
`An invalid removal with an embedded NUL can commit earlier changes.`

## Recovery

`Active`: `true`

### Frame 1

`From`: `REVIEWING_IMPLEMENTATION` `Owner`: `DEVELOPING`
`FailureType`: `IMPLEMENTATION` `Reason`:
`An invalid removal with an embedded NUL can commit earlier changes.`
`ResumeAt`: `REVIEWING_IMPLEMENTATION` `RerunThrough`: `NONE`

## Outstanding Obligations

`Active`: `false`
