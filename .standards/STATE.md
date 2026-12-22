# S.T.A.N.D.A.R.D.S. Workflow State

`WorkflowState`: `SCOPING` `CycleMode`: `STANDARD`
`PendingCycleMode`: `UNSET`
`PendingCycleRequest`: `UNSET` `PendingCycleBlockedOn`: `NONE`

## Active Work

`CompletionPolicy`: `FULL_DELIVERABLE` `Id`:
`build-the-bare-vs-standards-eval-20261221T154645Z-37ba98d3` `Request`:
`Start a STANDARD cycle. Build the bare vs STANDARDS eval described in graveyard/long_horizon_evals_v2/PLAN.md (gitignored; read it from disk). Build everything inside graveyard/long_horizon_evals_v2/: the project files, the prompts, the driver, the version C build (local tag eval/noref-0.15.2), the container image definition, the summary script, and a README with every command the owner runs. Versions A and C use STANDARDS v0.15.2; version B is plain Claude Code. The agent is claude-sonnet-5-5 at high effort; the stand-in and the judge are claude-opus-5-5 at high effort. No budget or spending limits. Constraints: make no paid model calls and run no Docker commands (the owner runs those); test the driver and judge steps against a stand-in claude command; run every Node process that imports evals/harness with EVAL_ENV_FILE=/dev/null; never read, print or copy the root .env or ~/.config/standards-eval/anthropic.env. Code from graveyard/long_horizon_evals_v1/ may be copied when needed, and nothing imports from that folder. Rework (21 Dec 2026, after a check for bias toward versions A and C): the summary also reports (1) the failed, stopped and superseded attempts of each version; (2) A's and B's pass rates on the checks not tagged reference; and (3) each version's pass rates on the checks whose trigger fact is in a request and on those whose trigger fact is only in answers.md. These are added reporting; the plan's decision rules do not change. Rework (21 Dec 2026, after the owner's spec audit found that M2-01 and M2-02 test a requirement the milestone 2 request states outright, which breaks AC-010): narrow M2-01 and M2-02 in project/checklist.md to updates only. M2-01 asks whether a field staff member is unable to update another staff member's case by its ID; M2-02 asks whether a supervisor is unable to update a case from another region by its ID. requests.md and answers.md do not change. The owner runs the spec audit again to confirm. Rework (22 Dec 2026, after the owner's smoke runs): (1) Fix the skill-loaded check in lib/claude.mjs. Claude Code 2.1.319 does not print the skill's text; it replays the role command as a user event that holds <command-name>/<role></command-name>, so all 23 smoke-a role sessions show skillLoaded false although each one followed its skill (none read its SKILL.md, and each read the files that SKILL.md names). Count the skill as loaded when that replayed event names the role and the session's init event lists the role under skills, keep the Skill tool case, and make the fake claude replay the real shape. Confirm against the saved smoke-a session files in results/runs/smoke-a: all 23 role sessions should show the skill loaded. (2) Add a stand-in rule: when the agent says the work on the request is done and only offers more work beyond it, take none of it and choose next_request, after signing off when the agent asked for a sign-off. In smoke-b, rule 2's first-option fallback picked the agent's offer 8 times, including two security reviews and features the request did not ask for, such as a village filter and a visit date on notes. The rule names no version, fits the driver's sign-off checks for A and C, and goes in prompts/standin-rules.md, in the rule-check prompt where needed, and in PLAN.md's stand-in rules. PLAN.md's rule 2 also gains the first-option fallback, so the plan and the prompt match. The owner runs a new version B smoke run to confirm. (3) Cap repeated "Use your best judgment." replies. In the smoke-a stranger test, the agent asked for a git remote URL four times, the stand-in answered "Use your best judgment." each time, and then it ended the test with a next_request whose reason names no rule. The stall limit counts only "Continue." replies and the driver has no turn cap, so an agent that keeps asking for a fact the answer sheet lacks could loop with no end. A reply that is only "Use your best judgment." now counts with "Continue." toward the limit of 3 in a row, and one more such reply is a stall. This changes rule 4 in prompts/standin-rules.md and in PLAN.md, the count the stand-in prompt shows, the driver's cap in lib/standin.mjs (nextContinues and its reason), the rule-check prompt where needed, and the README's stall check.`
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

`Kind`: `FAILURE` `From`: `DEVELOPING` `FailureType`: `SCOPING` `Reason`:
`AC-061 ends a request only when the agent reports it done and also offers more work, so finished work with no offer still gets "Continue." under stand-in rule 4. The owner questioned this, and smoke-b shows it: all 9 "Continue." replies went to finished, committed work, and the agent offered more work right after each one.`

## Recovery

`Active`: `true`

### Frame 1

`From`: `SYNCHRONIZING` `Owner`: `DEVELOPING` `FailureType`: `IMPLEMENTATION`
`Reason`:
`Owner rework: narrow checklist checks M2-01 and M2-02 to updates only (AC-010), fix the skill-loaded check for the role command that Claude Code 2.1.319 replays, add a stand-in rule that ends a request when the agent only offers work beyond it, and count "Use your best judgment." replies toward the stall limit.`
`ResumeAt`: `SYNCHRONIZING` `RerunThrough`: `NONE`

### Frame 2

`From`: `DEVELOPING` `Owner`: `SCOPING` `FailureType`: `SCOPING` `Reason`:
`AC-061 ends a request only when the agent reports it done and also offers more work, so finished work with no offer still gets "Continue." under stand-in rule 4. The owner questioned this, and smoke-b shows it: all 9 "Continue." replies went to finished, committed work, and the agent offered more work right after each one.`
`ResumeAt`: `DEVELOPING` `RerunThrough`: `NONE`

## Outstanding Obligations

`Active`: `false`
