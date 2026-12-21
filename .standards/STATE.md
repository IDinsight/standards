# S.T.A.N.D.A.R.D.S. Workflow State

`WorkflowState`: `DEVELOPING` `CycleMode`: `STANDARD` `PendingCycleMode`: `UNSET`
`PendingCycleRequest`: `UNSET` `PendingCycleBlockedOn`: `NONE`

## Active Work

`CompletionPolicy`: `FULL_DELIVERABLE` `Id`:
`build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3` `Request`:
`Start a STANDARD cycle. Build the bare vs STANDARDS eval described in graveyard/long_horizon_evals_v2/PLAN.md (gitignored; read it from disk). Build everything inside graveyard/long_horizon_evals_v2/: the project files, the prompts, the driver, the version C build (local tag eval/noref-0.15.2), the container image definition, the summary script, and a README with every command the owner runs. Versions A and C use STANDARDS v0.15.2; version B is plain Claude Code. The agent is claude-sonnet-5-5 at high effort; the stand-in and the judge are claude-opus-5-5 at high effort. No budget or spending limits. Constraints: make no paid model calls and run no Docker commands (the owner runs those); test the driver and judge steps against a stand-in claude command; run every Node process that imports evals/harness with EVAL_ENV_FILE=/dev/null; never read, print or copy the root .env or ~/.config/standards-eval/anthropic.env. Code from graveyard/long_horizon_evals_v1/ may be copied when needed, and nothing imports from that folder.`
`Scope`:
`.standards/docs/scope/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md` `Architecture`:
`.standards/docs/specs/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md` `Development`:
`.standards/docs/development/build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3.md`
`PromotionReason`: `NONE` `AuditTarget`: `NONE` `BlockedOn`: `NONE`
`PendingVerificationCadence`: `NONE`

`BaselineReconciliation`: `NONE`

<!-- When non-NONE, use one Markdown list entry per source cycle:
- `SourceCycle`: `<cancelled-cycle-id>`
  `Request`: `<source-cycle request summary>`
Preserve existing entries; see PROTOCOL.md, Baseline Reconciliation Format.
-->

## Handoff

`Kind`: `FAILURE` `From`: `TESTING` `FailureType`: `IMPLEMENTATION` `Reason`:
`Build comments cite acceptance and design IDs (AC-022, AC-026, AC-028, D3 to D14), which the locked tony style leaves out; the plan says none appear.`

## Recovery

`Active`: `true`

### Frame 1

`From`: `TESTING` `Owner`: `DEVELOPING` `FailureType`: `IMPLEMENTATION`
`Reason`:
`Build comments cite acceptance and design IDs (AC-022, AC-026, AC-028, D3 to D14), which the locked tony style leaves out; the plan says none appear.`
`ResumeAt`: `TESTING` `RerunThrough`: `NONE`

## Outstanding Obligations

`Active`: `false`
