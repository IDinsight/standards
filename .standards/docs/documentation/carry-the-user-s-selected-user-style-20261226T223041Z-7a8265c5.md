<!-- STANDARDS
Artifact: DOCUMENTATION
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
-->

# Documentation Record

`Cycle`: `carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5`
`Status`: `COMPLETE` `Collaboration`: `AUTONOMOUS` `Target`: `ACTIVE_CHANGE`
`Target Detail`: `active cycle` `User Style`: `tony`

## Assessed Inputs and Boundary

Assessed on 27 December 2026 on commit `6e481a0a` plus the uncommitted
documentation edits listed below, on macOS 27.2.1 with Node.js 23.10.0. Content
is identified by `git hash-object`.

- Contract: scope `419aaea76c` (`AC-001` to `AC-006`, `AC-008` to `AC-025`;
  `AC-007` is retired), architecture `064b211e9d`, project context `165445dbe9`.
- Owner evidence: development plan `605f676d4f`, verification report
  `e1c221d595` (`COMPLETE`, purpose `FULL`), implementation review `a7673b171e`
  (`COMPLETE`, no findings).
- Behavior sources: `PROTOCOL.md` `d86bbbcd5d`, `protocol/user-decisions.md`
  `eac2519201`, `protocol/expedited.md` `50c6fd9cc9`, `runtime/invocation.mjs`
  `3363ae4c7a`, `runtime/lib/invocation.mjs` `dbee26b422`,
  `runtime/lib/state.mjs` `e0821f03ad`, `runtime/lib/core.mjs` `a94db8962e`,
  `runtime/schemas/invocation-metadata.md` `3719b33b8a`, state templates
  `872a78b0a4` and `2581e17e6f`, and the changed style paragraphs in
  `skills/*/SKILL.md` and `skills/*/template.md`. All match the identities that
  Tester assessed.
- Comparison range: `edbfdf23..6e481a0a`. `edbfdf23` installed STANDARDS on this
  branch. Before this phase, the cycle's commits had changed no user
  documentation.
- Unrelated work on the branch, left as it is: commits `e8c25b5c` (repository
  tooling and npm publishing) and `6e481a0a` (removal of npm setup steps). They
  are not part of the request. They changed parts of `README.md`,
  `docs/README.md`, `INSTALLER.md` (line wrapping only), and some contributor
  pages, and their text was not assessed here.
- Editing boundary: `README.md` and handwritten pages in
  `docs/src/content/docs/`. The framework source, tests, evals, and this
  branch's installed files were not edited. The protocol, installer, and
  template reference pages are generated from source and were not edited by
  hand.
- Styles: `styles/universal.md` `19cc923ea1`, user style `tony` `fe0837c6a9`. No
  technology style applies, because only Markdown prose changed.
  `references/readme.md` was read for the inventory.
- Project references loaded: `NONE`. The folder does not exist.

## Documentation Work and Evidence

The audience is people who use STANDARDS in their projects. The behavior was
read in the sources above and checked with the probe D1 under **Checks and
Applicability**.

### `AC-022`: saved changes

The full explanation is in one place, the new section **Name a style once per
cycle** in `reference/runtime-files.md`. Other pages say what matters for their
topic and link to it. Paths are under `docs/src/content/docs/` unless they start
with `README.md`.

| File                                               | What changed                                                                                                                                                                                                            |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reference/runtime-files.md` `d4c07b87b8`          | When the style is carried, when it is left out, and how to change, skip, limit, or clear it. When it is cleared automatically. The `Active Work.UserStyle` field. The old "name it again when you resume" text is gone. |
| `README.md` `979d22d10c`                           | A short account of the same points with a link. Principle 7 says that the invocation can end with the user's style.                                                                                                     |
| `concepts/states-and-handoffs.md` `27ad67057a`     | The style sentence at the end of an invocation, and its removal when a cycle ends.                                                                                                                                      |
| `faq.md` `08d2c6cd3e`                              | "Can I make a role follow my own preferences?" says that a style is named once per cycle.                                                                                                                               |
| `guides/resuming-work.md` `4b374fafdc`             | Which roles still need the style named when they resume in a new chat, and that a copied handoff message may already have it.                                                                                           |
| `guides/writing-user-styles.md` `3880c320b2`       | Use the same filename for every role, so that the style can be carried.                                                                                                                                                 |
| `guides/working-with-developer.md` `aaf7905af2`    | Developer's message can end with the style, and the lock applies to Developer only.                                                                                                                                     |
| `roles/developer.md` `5c31e6801a`                  | A style named after the lock is saved for later roles.                                                                                                                                                                  |
| `roles/scoper.md` `1048ab85e3`                     | The choice is passed on to later roles, and is named again only when the same role resumes in a new chat.                                                                                                               |
| `roles/architect.md` `f5c63bb449`                  | Same as Scoper.                                                                                                                                                                                                         |
| `roles/auditor.md` `2dc6c5c202`                    | Same as Scoper.                                                                                                                                                                                                         |
| `roles/navigator.md` `6d3f01165e`                  | Navigator does not save the choice for the cycle.                                                                                                                                                                       |
| `roles/documenter.md` `c487ca83f8`                 | A change of style also applies to later roles, unless the user limits it to Documenter.                                                                                                                                 |
| `guides/updating-documentation.md` `480fc6dff0`    | A style in a standalone documentation request applies only to Documenter.                                                                                                                                               |
| `guides/starting-a-cycle.md` `cf759dcd23`          | A style named in the starting request is saved for the cycle.                                                                                                                                                           |
| `guides/cancelling-and-new-cycles.md` `7be5f5f217` | The choice does not carry over to the next cycle.                                                                                                                                                                       |
| `reference/glossary.md` `04898b94e0`               | **User style** mentions the message for later roles.                                                                                                                                                                    |

### `AC-022`: assessed, no change needed

- `guides/overview.md` `1e32b846ba`: Tester and Reviewer listed it. Its one
  statement, that the resume guide explains which roles reload a style and when
  to name it again, is still true, and the linked section is updated.
- `roles/tester.md` `50fdf0fb21`, `roles/reviewer.md` `60f6c52804`,
  `roles/synchronizer.md` `ac7b379e10`: they say that the record saves the style
  and the role reloads it. That has not changed, and each links to the updated
  section.
- `roles/overview.md` `c1f1681f39`: help still lists styles and the lock.
- `concepts/human-decisions.md`, `concepts/ownership.md`,
  `concepts/recovery.md`, and `getting-started/`: they make no statement about
  carrying a style.
- `docs/README.md` and the contributor pages: the change adds no command, page,
  or contributor step.
- `INSTALLER.md`: framework source, and the design plans no change to it. It
  makes no statement about carrying a style.
- Generated pages (`reference/protocol.md`, `reference/installer.md`,
  `reference/templates/`): the build regenerates them from the changed source.
- `CHANGELOG.md`: release-please writes it from the commits.
- `AGENTS.md`, `CLAUDE.md`: they hold only this branch's installed framework
  block.

### Other acceptance conditions

Implementation and verification belong to their owners. These entries say where
the documentation describes the part that a user sees.

- `AC-001`, `AC-002`, `AC-003`, `AC-004`, `AC-005`: `reference/runtime-files.md`
  covers saving, `NONE`, the lock, a style for one role, and automatic clearing.
  The Navigator, Developer, and cycle guide pages cover their own cases.
- `AC-008`, `AC-009`, `AC-010`, `AC-012`: `reference/runtime-files.md` says when
  the sentence is added and gives each reason for leaving it out.
- `AC-011`: no separate statement is needed. A record with no style is the
  ordinary case in which the sentence is added.
- `AC-013`: the pages say "each later role" and name no exception, which is the
  verified behavior.
- `AC-014`, `AC-015`: `concepts/states-and-handoffs.md` keeps its description of
  the message and the options, and adds only the sentence for a user who chose a
  style.
- `AC-016`, `AC-017`, `AC-018`, `AC-019`: `reference/runtime-files.md` covers
  sending, deleting, and changing the sentence, and two roles in one
  instruction.
- `AC-024`: `reference/runtime-files.md` says that a missing field means `NONE`.
  An upgrade needs no action from the user.
- `AC-006`: `reference/runtime-files.md` states the valid values.
- `AC-020`, `AC-021`: owned by Developer and Tester. No user documentation is
  needed.
- `AC-023`: this phase changed no installed framework file. Under `.standards/`
  it changed only this record and `STATE.md`.
- `AC-025`: no release documentation is needed, because release-please writes
  the release notes.
- The technical criteria in the design concern the runtime, the protocol, and
  the release. None asks for user documentation.

## Checks and Applicability

All commands ran from the repository root on the final content, unless stated.

- **D1, behavior probe.** This checkout was installed into a temporary project
  with a `tony.md` for five roles, and `UserStyle` was set to `tony.md` in an
  active cycle. The installed helper gave `Use user style tony.` for Scoper,
  Architect, and Tester, and `unavailable` for Developer, which had no such
  file. `check` accepted `tony.md`, and rejected `tony`, a value without
  backticks, an empty value, and a style in a canceled cycle. `standards reset`
  set the field to `NONE` and kept the style files. The other statements rest on
  the protocol text and on E3 and E6 in the verification report.
- **D2, site build and links.** `pnpm run docs:build`: 54 pages, exit 0.
  `pnpm run docs:check-links`: all local links and anchors in 54 pages resolve,
  exit 0. This does not check external links or the links in `README.md`. The
  target file and heading of the new `README.md` link were checked by hand.
- **D3, format and lint.** Prettier 3.10.3 `--check` and markdownlint-cli2
  0.25.0 on the 17 changed files: no problems.
- **D4, tests.** `node --test test/docs-versions.test.js test/protocol.test.js`:
  12 of 12 passed. Run before the last edit to `README.md`, which these tests do
  not read.
- **D5, old wording.** A search of `README.md`, `INSTALLER.md`,
  `docs/README.md`, and `docs/src/content/docs/` for phrases such as "name it
  again", "in each new chat", and "never carry" found only statements that are
  still true: the same role resuming in a new chat, Navigator, and a style
  limited to one role.
- **D6, rendered page.** The new section was viewed in the production preview at
  desktop width and at 375 pixels. The table and code block are readable, and
  the page does not scroll sideways. The other changed pages were not viewed.

Limits: the pages describe what agents are told to do. How often agents follow
those rules was sampled by Tester and not measured. The multi-version site build
was not run, because this change does not affect it.

## Discrepancies, Dependencies, and Remaining Work

NONE. No defect was found in the behavior or in another role's record.

For the final review, not a defect: commit `e8c25b5c` changed `package.json`,
`pnpm-lock.yaml`, and the CI files after Tester's last full run (E1) and release
check (E5). No runtime, protocol, skill, template, or test file changed with it.

## Resume and Conclusion

- Next action: none in this phase. If an input above changes, recheck the pages
  that describe it.
- Blocking question: `NONE`.
- The `ACTIVE_CHANGE` target and the full Documenter gate are both complete.
  `AC-022` has its evidence. No recovery is active. The normal handoff is to
  Reviewer for the `FINAL_DELIVERABLE` review. This is not cycle completion or
  sign-off.
