# S.T.A.N.D.A.R.D.S. Workflow State

`WorkflowState`: `REVIEWING_IMPLEMENTATION` `CycleMode`: `EXPEDITED` `PendingCycleMode`:
`UNSET` `PendingCycleRequest`: `UNSET` `PendingCycleBlockedOn`: `NONE`

## Active Work

`CompletionPolicy`: `NONE` `Id`:
`remove-the-traces-that-tell-the-judge-20261223T134924Z-b8c500f1` `Request`:
`Start an EXPEDITED cycle. Use user style tony. Use autonomous collaboration. In graveyard/long_horizon_evals_v2/, remove the traces that tell the judge which version made a workspace. Judge copies still carry names such as .standards and .claude inside project files (a-1's pyproject.toml) and AC-NNN labels in test files. Clean the copies of every version by the same rules, without breaking their code or tests. Also make judge prepare rebuild copies made before this fix and stop using their old judgments. Do not change the runs, prompts, requests, answers or decision rules. Make no paid model calls and run no Docker commands, set EVAL_ENV_FILE=/dev/null for every Node process, never read the root .env or ~/.config/standards-eval/anthropic.env, and treat results/ as read only.`
`Scope`: `NONE` `Architecture`: `NONE` `Development`:
`.standards/docs/development/remove-the-traces-that-tell-the-judge-20261223T134924Z-b8c500f1.md`
`PromotionReason`: `NONE` `AuditTarget`: `NONE` `BlockedOn`: `NONE`
`PendingVerificationCadence`: `NONE`

`BaselineReconciliation`: `NONE`

<!-- When non-NONE, use one Markdown list entry per source cycle:
- `SourceCycle`: `<cancelled-cycle-id>`
  `Request`: `<source-cycle request summary>`
Preserve existing entries; see PROTOCOL.md, Baseline Reconciliation Format.
-->

## Handoff

`Kind`: `RESUME` `From`: `DEVELOPING` `FailureType`: `NONE` `Reason`:
`The three defects in the cleaning rules (F-001 to F-003) are corrected in lib/blind.py and self-checked; implementation review resumes.`

## Recovery

`Active`: `false`

## Outstanding Obligations

`Active`: `false`
