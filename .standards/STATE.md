# S.T.A.N.D.A.R.D.S. Workflow State

`WorkflowState`: `DEVELOPING` `CycleMode`: `STANDARD`
`PendingCycleMode`: `UNSET`
`PendingCycleRequest`: `UNSET` `PendingCycleBlockedOn`: `NONE`

## Active Work

`CompletionPolicy`: `FULL_DELIVERABLE` `Id`:
`build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3` `Request`:
`Start a STANDARD cycle. Build the bare vs STANDARDS eval described in graveyard/long_horizon_evals_v2/PLAN.md (gitignored; read it from disk). Build everything inside graveyard/long_horizon_evals_v2/: the project files, the prompts, the driver, the version C build (local tag eval/noref-0.15.2), the container image definition, the summary script, and a README with every command the owner runs. Versions A and C use STANDARDS v0.15.2; version B is plain Claude Code. The agent is claude-sonnet-5-5 at high effort; the stand-in and the judge are claude-opus-5-5 at high effort. No budget or spending limits. Constraints: make no paid model calls and run no Docker commands (the owner runs those); test the driver and judge steps against a stand-in claude command; run every Node process that imports evals/harness with EVAL_ENV_FILE=/dev/null; never read, print or copy the root .env or ~/.config/standards-eval/anthropic.env. Code from graveyard/long_horizon_evals_v1/ may be copied when needed, and nothing imports from that folder. Rework (21 Dec 2026, after a check for bias toward versions A and C): the summary also reports (1) the failed, stopped and superseded attempts of each version; (2) A's and B's pass rates on the checks not tagged reference; and (3) each version's pass rates on the checks whose trigger fact is in a request and on those whose trigger fact is only in answers.md. These are added reporting; the plan's decision rules do not change. Rework (21 Dec 2026, after the owner's spec audit found that M2-01 and M2-02 test a requirement the milestone 2 request states outright, which breaks AC-010): narrow M2-01 and M2-02 in project/checklist.md to updates only. M2-01 asks whether a field staff member is unable to update another staff member's case by its ID; M2-02 asks whether a supervisor is unable to update a case from another region by its ID. requests.md and answers.md do not change. The owner runs the spec audit again to confirm.`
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

`Kind`: `USER_REWORK` `From`: `SYNCHRONIZING` `FailureType`: `IMPLEMENTATION`
`Reason`:
`Owner rework: narrow checklist checks M2-01 and M2-02 to updates only, because the spec audit found the request states their read requirement (AC-010).`

## Recovery

`Active`: `true`

### Frame 1

`From`: `SYNCHRONIZING` `Owner`: `DEVELOPING` `FailureType`: `IMPLEMENTATION`
`Reason`:
`Owner rework: narrow checklist checks M2-01 and M2-02 to updates only, because the spec audit found the request states their read requirement (AC-010).`
`ResumeAt`: `SYNCHRONIZING` `RerunThrough`: `NONE`

## Outstanding Obligations

`Active`: `false`
