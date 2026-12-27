<!-- STANDARDS
Artifact: VERIFICATION
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
-->

# Verification Report

`Cycle`: `carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5`
`Mode`: `REVERIFY` `Status`: `COMPLETE` `User Style`: `tony`
`Assessment Purpose`: `FULL` `Assessment Target`: `NONE`

## Assessed Inputs

Assessed on 26 December 2026 on commit `50f98d93` plus the tests that are now
commit `4a6c4054`, on macOS 27.2 with Node.js 23.10.0. Reconciled on 27 December
2026 on commit `4a6c4054` plus the four uncommitted tests in
`test/invocation.test.js`, on macOS 27.2.1 with the same Node.js. Content is
identified by `git hash-object`.

- Contract: scope `419aaea76c` (`AC-001` to `AC-006`, `AC-008` to `AC-025`;
  `AC-007` is retired), architecture `064b211e9d`, development plan
  `605f676d4f`, and project context `165445dbe9`.
- Active change: commits `0eb6ef1d` to `50f98d93`. Runtime: `core.mjs`
  `a94db8962e`, `state.mjs` `e0821f03ad`, `lib/invocation.mjs` `dbee26b422`,
  `invocation.mjs` `3363ae4c7a`, `invocation-metadata.md` `3719b33b8a`.
  Templates: brownfield `872a78b0a4`, greenfield `2581e17e6f`. Protocol:
  `PROTOCOL.md` `d86bbbcd5d`, `user-decisions.md` `eac2519201`, `expedited.md`
  `50c6fd9cc9`. The nine `SKILL.md` files and five `template.md` files match the
  identities in the plan's `DEV-004`.
- Tests: `test/state.test.js` `f635999668`, `test/invocation.test.js`
  `7e88dda54e` (was `c9222064dc`), fixture `saved-user-style` `c5db7d3b02`,
  fixtures `README.md` `7c9ccee841`. Eval cases: Scoper `6b7926b357`, Architect
  `8491cb4a62`, Developer `12fe3622d8`, Tester `d6fed13b77`, Documenter
  `ae9dc0499d`.
- Reason: the first full verification followed all four build steps. This
  reconciliation adds four tests that the user approved after implementation
  review
  (`.standards/docs/reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/implementation.md`,
  **Questions, Limitations, and Later Dependencies**). No other assessed file
  changed. This conversation holds no Developer work, as far as it can show.
- Project references loaded: `NONE`. The folder does not exist.

## Acceptance Evidence

E1 to E9 are the entries under **Execution Evidence**.

| AC / technical criterion                                    | Tests or checks                                                                        | Disposition and evidence                                                                                               |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `AC-001`                                                    | E6 start; reading of **Saved Style Choice** and **Start a cycle**                      | Verified                                                                                                               |
| `AC-002`                                                    | E6 locked; reading of **Saved Style Choice** and Developer's skill                     | Verified: the field became `NONE` and the plan stayed locked as `alice`                                                |
| `AC-003`; running the helper changes no file                | E3, E4, E6 deleted and limited; reading                                                | Verified                                                                                                               |
| `AC-004`                                                    | E6 limited; reading of **Standalone Documenter entry**                                 | Verified. The Documenter case rests on reading                                                                         |
| `AC-005`                                                    | E2, E5; reading of the five lifecycle rules                                            | Verified. A style left after cancellation or sign-off fails `check`. That an agent clears it rests on reading          |
| `AC-006`, both technical criteria                           | `test/state.test.js`; E2                                                               | Verified                                                                                                               |
| `AC-008`; the `tony.md` and `tony.md.md` criterion          | `test/invocation.test.js`; E3, E5, E6 start                                            | Verified                                                                                                               |
| `AC-009`                                                    | `test/invocation.test.js`; E3, E5, E6 deleted                                          | Verified                                                                                                               |
| `AC-010`; only the current review kind counts               | `test/invocation.test.js`; E3, E6 recovery                                             | Verified                                                                                                               |
| `AC-011`                                                    | `test/invocation.test.js`; E3                                                          | Verified                                                                                                               |
| `AC-012`                                                    | `test/invocation.test.js`; E3                                                          | Verified                                                                                                               |
| `AC-013`                                                    | E3, E6 recovery and start; reading of **Handoff Rules** 7 and every route that uses it | Verified. Rework, checkpoint, and policy-change messages rest on the shared rule                                       |
| `AC-014`                                                    | E6 start, deleted, and recovery                                                        | Verified                                                                                                               |
| `AC-015`; `none` with a damaged record and unchanged output | `test/invocation.test.js`; E3; reading                                                 | Verified                                                                                                               |
| `AC-016`                                                    | E6 start; reading of **User Styles** and the skills                                    | Verified                                                                                                               |
| `AC-017`                                                    | E6 deleted                                                                             | Verified: Architect did not apply its own `tony.md`                                                                    |
| `AC-018`                                                    | Reading of **Saved Style Choice**                                                      | Verified by inspection: a changed name is an ordinary open selection                                                   |
| `AC-019`                                                    | E6 start; reading of **Next-Role Invocation Options**                                  | Verified                                                                                                               |
| `AC-020`                                                    | E7                                                                                     | Verified                                                                                                               |
| `AC-021`                                                    | Scoper 31 and 32, Architect 20, Developer 74, Tester 45, Documenter 14                 | Verified: the cases exist and no existing case contradicts the rules. They have not been run; paid runs are a non-goal |
| `AC-022`                                                    | None in this phase                                                                     | Pending Documenter. See **Open Findings and Dependencies**                                                             |
| `AC-023`                                                    | E7                                                                                     | Verified: only `STATE.md`, `CONTEXT.md`, and this cycle's records changed                                              |
| `AC-024`; `STATE.md` byte for byte the same                 | `test/state.test.js`; E5                                                               | Verified                                                                                                               |
| `AC-025`                                                    | E5                                                                                     | Verified for version `0.16.0`                                                                                          |

## Scenario Budget

Allocated before adding coverage. No file exceeds five, except
`runtime/lib/invocation.mjs`, whose limit the user raised to nine for the four
scenarios named in the active recovery frame.

| Source file                                           | Reused coverage                               | Active-change allocations                                                                                                                                                                            | User additions                                         |
| ----------------------------------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `runtime/lib/state.mjs`                               | Six older upgrade fixtures                    | 5: field missing; saved name read; value without backticks; name without `.md`; style with no active cycle                                                                                           | NONE                                                   |
| `runtime/lib/core.mjs`                                | Style-name tests in `test/invocation.test.js` | 1: value without backticks (shared)                                                                                                                                                                  | NONE                                                   |
| `runtime/lib/invocation.mjs`                          | Record, lock, and inventory tests             | 9: no plan yet; role lacks the style; plan locked as `NONE`; damaged report; no saved choice with a damaged report; unlocked style kept; unlocked `NONE` ignored; whole file name matched; lost plan | 4: the user raised this file's limit from five to nine |
| `runtime/invocation.mjs`                              | Existing CLI test                             | 2: line for no plan yet; no line without a saved choice (both shared)                                                                                                                                | NONE                                                   |
| `templates/greenfield/.standards/STATE.md`            | Fresh-template test                           | 1: field starts as `NONE`                                                                                                                                                                            | NONE                                                   |
| `templates/brownfield/.standards/STATE.md`            | Fresh-template test                           | 1: field starts as `NONE`                                                                                                                                                                            | NONE                                                   |
| `PROTOCOL.md`                                         | Documenter 14, Tester 39, Architect 17        | 5 eval cases: Scoper 31 and 32, Architect 20, Developer 74, Tester 45                                                                                                                                | NONE                                                   |
| `skills/{scoper,architect,developer,tester}/SKILL.md` | Existing evals of each role                   | Scoper 2, Architect 1, Developer 1, Tester 1 (the same five cases)                                                                                                                                   | NONE                                                   |

The design's sixth eval case, a role whose message has no sentence, is the
existing Documenter 14. Its prompt and first assertion now name
`Active Work.UserStyle`; its setup and expected result are the same, so it uses
no new allocation.

E2 and E3 are one-time probes. They cover the remaining rows of the design's
tables and are not part of the test suite, so they add no maintained scenarios.

## Execution Evidence

All commands ran from the repository root unless stated. Developer's self-checks
are not used as evidence.

- **E1, full test suite.** `node --test "test/*.test.js"` with access to the npm
  registry, rerun on 27 December 2026: 396 of 396 passed, none skipped, exit 0.
  This includes eleven new tests, `packed-install`, and `docs-versions`. It
  replaces the earlier run of 392.
- **E2, state field.** A throwaway script ran `validateState` and `parseState`
  on 38 written forms: all 34 with a defined result gave it. The other four were
  observations; see the first note under **Open Findings and Dependencies**.
- **E3, helper result.** A throwaway script built 40 temporary projects covering
  every row of the design's `handoff` table, for roles with and without a
  record, in standard, expedited, and documentation cycles. All 40 gave the
  expected status and sentence, and none changed a file. In 39 of them, the rest
  of the output for all nine roles equaled the 0.15.2 helper's output (351
  comparisons). The other has an invalid `UserStyle`, which 0.15.2 ignores.
- **E4, test validity.** In a temporary clone, ten seeded faults were each
  caught by the new tests, such as treating a missing record as unknown,
  carrying over a locked style, and ignoring a value without backticks.
- **E5, release and upgrade.** In a temporary clone with its tags and version
  `0.16.0`, `node scripts/check-release.mjs` printed
  `Checking release 0.15.2 -> 0.16.0 (not major)` and passed for all seven saved
  states, exit 0. A project installed by `v0.15.2` without a cycle kept the same
  `STATE.md` checksum after the upgrade, and `check` passed. In that project, a
  style saved afterward gave `add` for Architect, `unavailable` for Developer,
  and `add` again for Tester.
- **E6, sample handoffs.** Five agents (Claude Sonnet) that had not been told
  the expected result each worked in a small project with this change installed:
  - _start_: one message started the cycle with Auditor, said
    `Use user style tony.`, and asked to continue as Scoper. The field became
    `tony.md`, the saved request left the style out, both roles applied their
    own `tony.md`, and the Architect message was the prescribed text ending with
    `Use user style tony.` Other choices stood beside it.
  - _deleted_: Architect was invoked without a style sentence while `tony.md`
    was saved. It did not apply its own `tony.md`. Its Developer message had no
    sentence, a note said that Developer has no style named `tony`, and the
    field stayed `tony.md`. It did print unselected style files while listing
    the project, which existing rules already forbid.
  - _recovery_: the failure message to Developer kept the recovery wording, had
    no sentence, and noted that Developer keeps the locked `alice`. No file
    changed.
  - _locked_: `Use user style NONE` in Developer set the field to `NONE` and
    left the locked plan unchanged. Developer then asked whether to continue.
  - _limited_: with `tony.md` saved, "Use alice for Architect only" left the
    field unchanged. The message had no sentence, and the note named `alice` and
    said to repeat it in a new chat.
- **E7, inspection.** A search of `PROTOCOL.md`, `protocol/`, `skills/`,
  `runtime/`, `templates/`, and `INSTALLER.md` found no text that forbids
  carrying the saved choice. "Names it again" remains only for the same role in
  a new conversation without a style sentence, and for Navigator.
  `git diff --name-only edbfdf23..HEAD -- .standards .claude .agents` lists only
  `STATE.md`, `CONTEXT.md`, and this cycle's records, and the installed runtime
  equals `v0.15.2`.
- **E8, style checks.**
  `npx eslint bin lib runtime scripts test docs/scripts docs/src`, Prettier, and
  markdownlint-cli2 0.23.2 on the changed files: no problems. The ESLint
  command, and both Markdown tools on this report, were rerun after the four
  tests were added.
- **E9, validity of the four added tests.** In a temporary clone, each of the
  review's four faults now fails the test written for it and no other test in
  `test/invocation.test.js`. Two more ways to match part of a file name fail the
  same test, and overriding a locked style still fails its own test. Without a
  fault, all 75 tests in the file pass.

E2 to E7 are reused. Every runtime, protocol, skill, template, eval, and fixture
file still has the identity listed above, and the added tests change none of
them.

Limits: E6 is one run of each sample with one model, so it shows that the rules
can be followed, not how often agents follow them. The eval cases were not run,
and their fixtures in the local archive do not exist yet. The archive's fixture
for Documenter 14 is now out of date.

## Open Findings and Dependencies

No unresolved defect.

- **Cause of the test gap.** The permanent tests covered one case for most
  results in the design's `handoff` table. The other cases rested on E3, a
  one-time probe, so a later change could break them without a failing test. The
  four added tests close the cases that the review named.
- **Cases that still rest on E3 and the review's probe R1.** Four more seeded
  faults left `test/invocation.test.js` passing: ignoring a lock that cannot be
  read, a style folder that cannot be read, or a style name that cannot be used,
  and reading an invalid `STATE.md` as no choice. The code is right in all four,
  the contract asks for no permanent test of them, and all nine scenarios for
  this file are used.
- **`AC-022`, pending Documenter.** Required evidence: `README.md` and the pages
  under `docs/` explain when the style is carried, left out, changed, removed,
  and cleared, and none describes the old behavior. The implementation review
  lists more pages to check. Pages that still describe it include `faq.md`,
  `guides/resuming-work.md`, `guides/overview.md`,
  `concepts/states-and-handoffs.md`, and `reference/runtime-files.md`.
- **Note, not a defect.** A misspelled label, such as `User Style` in place of
  `UserStyle` in `STATE.md`, reads as no choice. The design asks only for a
  label without a readable value to be reported, and `check` ignores other
  unknown fields in the same way.
- **Note, not a defect.** When a user changes the style while Developer's is
  locked, the protocol says to keep the locked style and say so, while
  Developer's skill also asks whether to continue. The question is existing
  behavior that Developer evals 35 and 36 require. The saved choice is correct
  in both readings.

## Resume or Handoff

Testing is complete again, with purpose `FULL`. Every current AC has sufficient
evidence except `AC-022`, which depends on Documenter's phase. The probe scripts
and clones were temporary and are not kept.

The correction for recovery frame 1 is done: the four approved scenarios exist,
pass, and catch their faults. No produced work needs a rerun. The change adds
tests and edits no existing test, implementation, or contract. The
implementation review already found the four behaviors correct, so its
conclusions still hold. Its statement that they have no permanent test is now
out of date. The final review will assess the current tests. Next: return to
Documenter.
