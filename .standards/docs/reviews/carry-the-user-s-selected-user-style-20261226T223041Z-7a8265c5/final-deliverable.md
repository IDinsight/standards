<!-- STANDARDS
Artifact: REVIEW
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
ReviewKind: FINAL_DELIVERABLE
-->

# Review Report

`Cycle`: `carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5`
`ReviewKind`: `FINAL_DELIVERABLE` `Status`: `COMPLETE` `User Style`: `tony`

## Assessed Inputs and Scope

Assessed on 27 December 2026 on commit `b3834cac`, on macOS 27.2.1 with Node.js
23.10.0 and a clean working tree apart from this report. Content is identified
by `git hash-object`.

- Contract: scope `419aaea76c` (`AC-001` to `AC-006`, `AC-008` to `AC-025`;
  `AC-007` is retired) and architecture `064b211e9d`. `STANDARD` cycle,
  `FULL_DELIVERABLE` policy.
- Records: development plan `605f676d4f`, verification report `e1c221d595`,
  implementation review `a7673b171e`, documentation record `aff3779e0e`, all
  `COMPLETE`; project context `165445dbe9`.
- Comparison range: `edbfdf23..b3834cac`. `edbfdf23` installed STANDARDS on this
  branch. Every source file and documentation page that the plan and the
  documentation record identify still has its recorded content. The runtime,
  protocol, skills, templates, and evals are also unchanged since the
  implementation review. Two things changed after it: the four added tests in
  `test/invocation.test.js` (`7e88dda54e`) and the user documentation.
- Project references loaded: `NONE`. The folder does not exist.
- Excluded: commits `e8c25b5c` (repository tooling, CI, and npm publishing) and
  `6e481a0a` (npm setup steps). They are not part of the request. They were read
  only for effects on this change, and no role in this cycle has reviewed them.
- Limits: this conversation holds only the review, as far as it can show. The
  models that produced the work are not recorded.

## Contract and Evidence Assessment

F1 to F7 are the entries under **Checks and Results**. E1 to E9 are Tester's
entries in the verification report, and R1 is in the implementation review.

| Obligation / criterion                                        | Assessed evidence                                                                                     | Current disposition                                                    |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `AC-001`, `AC-002`                                            | **Saved Style Choice**, **Start a cycle**, Developer's skill; E6 start and locked                     | Supported                                                              |
| `AC-003`; running the helper changes no file                  | **Saved Style Choice**; E6 deleted and limited; F2                                                    | Supported                                                              |
| `AC-004`                                                      | **Standalone Documenter entry**, **Saved Style Choice**; Scoper eval 24; E6 limited                   | Supported. The Documenter case rests on reading                        |
| `AC-005`                                                      | **Start a cycle**, **Sign off**, **Cancel an active cycle**, **Expedited Promotion**; F2              | Supported. `check` rejects a style left after a cycle ends             |
| `AC-006` and its two technical criteria                       | `runtime/lib/state.mjs`; `test/state.test.js`; F2                                                     | Supported                                                              |
| `AC-008`; the `tony.md` and `tony.md.md` criterion            | `styleHandoff` in `runtime/lib/invocation.mjs`; F1, F2, F3; R1                                        | Supported                                                              |
| `AC-009`, `AC-010`, `AC-011`, `AC-012`; review-kind criterion | F1, F2, F3; E3, E6 recovery                                                                           | Supported                                                              |
| `AC-013`                                                      | F2: forward, failure, rework, checkpoint, promotion, policy change, and new cycle; all three modes    | Supported                                                              |
| `AC-014`, `AC-015`; `none` and unchanged output               | **Next-Role Invocation Options**; F2; E6; R1 comparison with 0.15.2                                   | Supported                                                              |
| `AC-016`, `AC-017`, `AC-018`, `AC-019`                        | **User Styles**, **Saved Style Choice**, the nine skills, five templates; Documenter eval 14; E6      | Supported. `AC-018` rests on reading                                   |
| `AC-020`                                                      | Full reading of the source changes; F6                                                                | Supported                                                              |
| `AC-021`                                                      | Scoper 31 and 32, Architect 20, Developer 74, Tester 45, Documenter 14; other handoff and style cases | Supported. The cases were not run, which the scope leaves out          |
| `AC-022`                                                      | Reading of all 17 changed files against the protocol and F2; F5, F6                                   | Supported. This resolves the dependency from the implementation review |
| `AC-023`                                                      | F7                                                                                                    | Supported                                                              |
| `AC-024`, `AC-025`; the upgrade criterion                     | F4                                                                                                    | Supported on the current commit                                        |

The scope, design, implementation, tests, and documentation agree with each
other and with the eight rules in the request.

## Checks and Results

All commands ran from the repository root on commit `b3834cac` unless stated.

- **F1, test suite.** `node --test "test/*.test.js"` with access to the npm
  registry: 396 of 396 passed, none skipped, exit 0. This also covers the
  tooling commit, which landed after Tester's last full run.
- **F2, handoff probes.** Two throwaway scripts, written for this review,
  installed the checkout into temporary projects. They ran the installed helper
  for forward, failure, rework, checkpoint, promotion, policy-change, and
  new-cycle handoffs, and in all three cycle modes, with and without a saved
  style. With a style, each gave `Use user style tony.` Without one, each gave
  `none`. A role without the file, a report with its own style, and a name that
  a record cannot hold gave the expected reasons. The final review did not take
  the style of the implementation report. No run changed `STATE.md`. `check`
  rejected four invalid names and a style in a canceled cycle, and
  `standards reset` set the field to `NONE` and kept the style files.
- **F3, the four added tests.** In temporary copies, each fault that the
  implementation review named now fails exactly the test written for it, and
  overriding a lock still fails its own test. Without a fault, all 75 tests in
  the file pass.
- **F4, release and upgrade.** In a temporary clone with its tags and version
  `0.16.0`, `node scripts/check-release.mjs` printed
  `Checking release 0.15.2 -> 0.16.0 (not major)` and passed for every saved
  state, exit 0. No commit in the range has a breaking-change mark.
- **F5, documentation site.** `pnpm run docs:build`: 54 pages, exit 0.
  `pnpm run docs:check-links`: all local links and anchors resolve, exit 0. The
  `README.md` link to the new section was checked by hand. The pages were not
  viewed in a browser for this review.
- **F6, wording and style.** A search of `README.md`, `INSTALLER.md`, and all
  handwritten pages found no statement of the old rule. ESLint on the tracked
  folders, Prettier on the changed Markdown, and markdownlint on the repository
  reported no problems in the deliverable.
- **F7, installed files.** Since `edbfdf23`, the only changes under
  `.standards/`, `.claude/`, and `.agents/` are `STATE.md`, `CONTEXT.md`, and
  this cycle's records. The installed runtime, protocol, and skills equal
  `v0.15.2`.

## Findings

No material findings.

## Questions, Limitations, and Later Dependencies

- **Earlier dependency.** `AC-022` was the only one, and it is resolved.
- **Implementation review.** Its conclusions still hold. Its statement that four
  behaviors have no permanent test is out of date (F3). Tester lists four more
  cases that rest on one-time probes. The code for them has not changed since
  those probes, and the contract asks for no permanent test.
- **Two commands in the project context are out of date.** `CONTEXT.md` names
  `make lint-js` and `make lint-markdown`. Commit `e8c25b5c` replaced the
  `Makefile` with a `justfile` after the audit. This does not block the review:
  no acceptance condition, design decision, or evidence depends on these
  commands, the direct ESLint command beside them still works, and `CONTEXT.md`
  belongs only to this branch's installation, which `main` does not have.
- **Agent behavior is sampled, not measured.** Tester ran each sample handoff
  once, with one model, and the new eval cases have not been run. The scope
  accepts this evidence.

## Progress and Conclusion

The final review passes. Every current AC and technical criterion has sufficient
current evidence, and no dependency remains.

The work can move forward. A style named once is saved for the cycle and offered
to each later role that has it. A role that has its own style keeps it, and
nothing changes when no style is chosen. Older projects upgrade without edits.
The user documentation now says the same as the rules that agents follow.

Next: Synchronizer reconciles the records before sign-off. Sign-off on this
cycle does not cover the tooling and npm publishing commits. The probe scripts
and clones were temporary and are not kept.
