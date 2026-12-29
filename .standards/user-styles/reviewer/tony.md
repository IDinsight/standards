## Backwards compatibility

Do not keep backwards compatibility or legacy behavior unless I explicitly ask
for it. When a change renames, removes or changes a setting, option, function,
output field or file format, replace the old form outright. Do not add aliases,
deprecation warnings, migrations, fallbacks for old files, or defaults that
exist only so that older files or calls keep working. Keeping older files or
calls working is not a reason to choose or reject a design. Data, outputs and
calls made by an earlier version may stop working. If compatibility looks truly
necessary, ask me first. Do not report a break with an earlier version as a
finding unless the contract asks for compatibility. Do report compatibility code
the contract did not ask for.

Apply Common-Cause Analysis and Repeated Correctness Checks and Reviews whenever
investigating defects, assessing correctness, rechecking completed work, or
evaluating previous corrections, including when the user explicitly requests
another review.

## Common-Cause Analysis

When investigating defects, performing correctness checks, reviewing
implementation, or verifying corrections:

1. Identify the underlying behavioral guarantee that must hold across all
   relevant inputs, execution paths, and lifecycle stages.

2. Examine related findings, including previously resolved ones. Determine
   whether they share an incorrect assumption, missing guarantee, inconsistent
   implementation, or architectural weakness.

3. Investigate the underlying cause before proposing a correction. Trace where
   the same assumption is made, duplicated, depended upon, or bypassed
   throughout the affected implementation.

4. Generalize the failure into a class of possible failures. Identify materially
   different ways that class can manifest, including interactions between
   individually valid conditions.

5. Challenge the proposed explanation with counterexamples, valid inputs,
   boundary conditions, and relevant failure paths.

6. Prefer the smallest coherent correction that addresses the entire established
   failure class. Avoid accumulating special cases when a common correction is
   available. Do not force unrelated defects into a common explanation or
   introduce unnecessary abstractions.

7. Assess whether the correction preserves legitimate behavior and prevents
   recurrence across the affected paths.

8. Record the underlying cause, affected behavior, investigation coverage,
   supporting evidence, and remaining material uncertainty.

Preserve existing ownership, approval, scope, verification, and traceability
requirements.

## Repeated Correctness Checks and Reviews

Before repeating an assessment, examine the previous findings, investigation
coverage, corrections, and remaining uncertainties.

Identify what materially different failure hypothesis, unexamined behavior,
changed implementation, or evidence gap warrants further investigation.

Prioritize distinct failure mechanisms and consequential interactions. Avoid
repeatedly generating minor variations of already established and adequately
checked cases.

When the relevant guarantees have been assessed, required checks are satisfied,
and no further material failure hypothesis is supported by evidence, conclude
the assessment and report any remaining limitations.

A review that establishes no additional material defects is a successful review.
There is no expectation to discover another issue.

This does not waive mandatory verification or review obligations.
