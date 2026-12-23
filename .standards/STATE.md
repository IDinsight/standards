# S.T.A.N.D.A.R.D.S. Workflow State

`WorkflowState`: `DEVELOPING` `CycleMode`: `EXPEDITED` `PendingCycleMode`:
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

`Kind`: `FAILURE` `From`: `REVIEWING_IMPLEMENTATION` `FailureType`: `IMPLEMENTATION` `Reason`:
`Implementation review found three material defects in the cleaning rules (F-001 to F-003 in .standards/docs/reviews/remove-the-traces-that-tell-the-judge-20261223T134924Z-b8c500f1/implementation.md): broken JavaScript, TypeScript or CSS, traces left without stopping the build, and damaged text in documents.`

## Recovery

`Active`: `true`

### Frame 1

`From`: `REVIEWING_IMPLEMENTATION` `Owner`: `DEVELOPING` `FailureType`: `IMPLEMENTATION` `Reason`:
`Implementation review found three material defects in the cleaning rules (F-001 to F-003 in .standards/docs/reviews/remove-the-traces-that-tell-the-judge-20261223T134924Z-b8c500f1/implementation.md): broken JavaScript, TypeScript or CSS, traces left without stopping the build, and damaged text in documents.`
`ResumeAt`: `REVIEWING_IMPLEMENTATION` `RerunThrough`: `NONE`

## Outstanding Obligations

`Active`: `false`
