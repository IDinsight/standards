# S.T.A.N.D.A.R.D.S. Workflow State

`WorkflowState`: `DEVELOPING` `CycleMode`: `STANDARD`
`PendingCycleMode`: `UNSET` `PendingCycleRequest`: `UNSET`
`PendingCycleBlockedOn`: `NONE`

## Active Work

`Id`: `carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5`
`CompletionPolicy`: `FULL_DELIVERABLE`

`Request`:
`Carry the user's selected user style into the next role's handoff message
(https://github.com/IDinsight/standards/issues/112). Problem: a user who selects
a style, for example "Use user style tony", must type it again for every new
role. The handoff message lists available styles but leaves out the selected
one, and PROTOCOL.md forbids carrying a style to the next role. Wanted: the
copyable handoff message ends with "Use user style <name>." when the user has
selected a style. The user can edit or delete that sentence. Other options still
appear beside the message. Rules: (1) Save the user's latest explicit style
choice for the cycle in STATE.md. (2) Add the sentence only when the next role
has a selectable style with that name. Otherwise leave it out, say so briefly,
and keep the saved choice for later roles. (3) If the next role already has a
saved or locked style for this cycle, keep that one. (4) "Use user style NONE"
clears the saved choice. (5) Never infer a style the user did not select. (6)
Apply the same rules to failure, recovery, and checkpoint handoffs. (7) Clear
the choice at sign-off or cancellation. (8) A STATE.md without the new field
means no style chosen, so existing projects can still upgrade, and the change
ships as a minor release (user decision, 26 December 2026). Done when: a style
selected in Scoper appears in the Architect message, is skipped for a role
without that style, and returns for the next role that has it; a locked
Developer style is never replaced; with no selection, the message is the same as
today. For Scoper and Architect to weigh: base the rule on the user's saved
explicit choice, not on the user sending the message, so it still holds if issue
111 later lets roles open the next session themselves. Issue 111 itself is out
of scope. Audit focus: "Next-Role Invocation Options", "User Styles", and
"Workflow State Reference" in PROTOCOL.md, plus protocol/user-decisions.md; how
STATE.md is parsed, checked, and preserved on upgrade (runtime/lib/state.mjs,
runtime/check.mjs, scripts/check-release.mjs, INSTALLER.md, and
test/fixtures/upgrade/); what the discovery helper already reports about styles
and locks (runtime/lib/invocation.mjs); skills, templates, docs, tests, and
evals that state the current style rules. The framework source is PROTOCOL.md,
protocol/, runtime/, skills/, and templates/. The copies in .standards/,
.claude/skills/, and .agents/skills/ are this branch's installation; do not edit
them as part of the change.`

`Scope`:
`.standards/docs/scope/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md`
`Architecture`:
`.standards/docs/specs/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md`
`Development`:
`.standards/docs/development/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md`
`PromotionReason`: `NONE` `AuditTarget`: `NONE` `BlockedOn`: `NONE`
`PendingVerificationCadence`: `NONE`

`BaselineReconciliation`: `NONE`

<!-- When non-NONE, use one Markdown list entry per source cycle:
- `SourceCycle`: `<cancelled-cycle-id>`
  `Request`: `<source-cycle request summary>`
Preserve existing entries; see PROTOCOL.md, Baseline Reconciliation Format.
-->

## Handoff

`Kind`: `FAILURE` `From`: `REVIEWING_IMPLEMENTATION`
`FailureType`: `IMPLEMENTATION` `Reason`:
`The checker mistakes a saved style name for a reference or coverage.`

## Recovery

`Active`: `true`

### Frame 1

`From`: `SYNCHRONIZING` `Owner`: `DOCUMENTING` `FailureType`: `DOCUMENTATION`
`Reason`:
`AC-022 guidance conflicts with cycle start and independent handoff rules.`
`ResumeAt`: `SYNCHRONIZING` `RerunThrough`: `REVIEWING_FINAL`

### Frame 2

`From`: `REVIEWING_FINAL` `Owner`: `DEVELOPING` `FailureType`: `IMPLEMENTATION`
`Reason`:
`Style handoffs can select the wrong file or offer an unusable record name.`
`ResumeAt`: `REVIEWING_FINAL` `RerunThrough`: `DOCUMENTING`

### Frame 3

`From`: `REVIEWING_IMPLEMENTATION` `Owner`: `DEVELOPING`
`FailureType`: `IMPLEMENTATION` `Reason`:
`The checker mistakes a saved style name for a reference or coverage.`
`ResumeAt`: `REVIEWING_IMPLEMENTATION` `RerunThrough`: `NONE`

## Outstanding Obligations

`Active`: `false`
