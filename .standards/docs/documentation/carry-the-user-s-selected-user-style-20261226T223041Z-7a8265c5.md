<!-- STANDARDS
Artifact: DOCUMENTATION
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
-->

# Documentation Record

`Cycle`: `carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5`
`Status`: `COMPLETE` `Collaboration`: `AUTONOMOUS` `Target`: `ACTIVE_CHANGE`
`Target Detail`: `active cycle` `User Style`: `tony`

## Assessed Inputs and Boundary

First assessed on 27 December 2026 on commit `6e481a0a` plus the uncommitted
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

### Recovery from synchronization

Reopened at `3c26f3c3` on `tz6/feature-adds`. The index and working tree were
clean. The range `edbfdf23..3c26f3c3` includes no moves or deletions of
relevant documents. Since the first documentation pass (`b3834cac`, record
`aff3779e0e30`), only the state, the
[final review](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md)
(`e24dd2c36a23`) and the
[synchronization record](../synchronization/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
(`a0cd022d9815`) changed. The scope, design, 24 current IDs, retired
`AC-007`, upstream evidence and behavior sources are unchanged. The same
target, collaboration and style apply. See `STATE.md` for the recovery route.
This record and state updates are separate from the deliverable.

The four revised files below are working-tree changes to `3c26f3c3`.
Build inputs at that commit include `package.json` `cf030ebff3d4`,
`pnpm-lock.yaml` `aa9e9ce2141f`, `docs/package.json` `21e11b7e1e57`,
`docs/astro.config.mjs` `de43b55f4af9` and the scripts under `docs/scripts/`
for generating references and checking links. The `justfile` supersedes the
audit's Make commands. The installed framework and behavior sources are
unchanged.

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
| `reference/runtime-files.md` `6bf163514f`          | Which choices count at cycle start, how to change, limit, skip or clear a style, and when `Active Work.UserStyle` clears. How the rule applies with or without a handoff message.                                       |
| `README.md` `0733491f5e`                           | Style selection, omission and clearing, with a link to the reference. Principle 7 distinguishes immediate continuation from an independent handoff.                                                                     |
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
| `guides/starting-a-cycle.md` `61c47f5549`          | Which choice the agent saves, including earlier and pending requests, and which styles apply to one role. When to use the next invocation.                                                                              |
| `guides/cancelling-and-new-cycles.md` `141ca99b7c` | The previous choice clears. The guide links to the new cycle's style options without requiring the user to repeat a choice in the starting request.                                                                     |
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
- `AC-011` needs no extra instruction. An unlocked record with no style
  allows the usual offer. The reference distinguishes a locked Developer plan.
- `AC-013` uses the same rule for every handoff that gives a message. No
  separate instructions depend on the route or mode.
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

### First pass

D1 to D6 describe the first pass saved in `b3834cac`. Commands ran from the
repository root unless stated. The recovery checks below supersede D2 to D6
for the four revised files.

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

### Recovery checks

From the repository root on macOS 27.2.1, Node.js 23.10.0 and pnpm 10.34.5.
The four files are the README, both cycle guides and the runtime reference
identified above. All final checks below exited 0 or passed inspection.

- I compared the saved text with the design's **Lifecycle of the field** and
  **What the receiving role does**, source `protocol/user-decisions.md`
  lines 33–39 and 120–138, and source `PROTOCOL.md` under **Saved Style
  Choice**, **Handoff Rules** 7, **Next-Role Invocation Options** and
  **Independent Assessment Sessions**. The two entries below give the cases.
  I checked the matching style and lock decisions in `styleHandoff` and the
  field rules in `savedUserStyle`. D1 and Tester's E3 and E6 still apply to
  those inputs. No runtime, protocol, skill, template or test changed. E6
  sampled Auditor and Scoper together. The other examples rely on the
  written rules, without a new agent run.
- `pnpm exec just docs-build` ran `pnpm run docs:build` and
  `pnpm run docs:check-links`. The build regenerated 12 reference pages,
  built 54 pages and indexed them. All local links and fragments resolved.
  I also checked the README link against the reference heading. No external
  link or version selector changed, so I did not check external sites or
  rebuild archived versions.
- `node_modules/.bin/prettier --check` on the four files initially flagged
  wrapping in the reference. A piped diff could not use temporary storage.
  I ran Prettier 3.10.3 with `--write` on that page only, inspected it and
  repeated the check successfully. `node_modules/.bin/markdownlint-cli2` with
  the same four paths included the configured globs and reported zero issues
  in 382 files. `git diff --check` passed.
- `node --test test/docs-versions.test.js test/protocol.test.js` passed all
  12 tests. These check version navigation and protocol consistency. The
  accuracy of the prose rests on the inspection above.
- In `pnpm run docs:preview` I opened all three changed site pages at 1280
  and 375 pixels. The initial headless captures were blank. The live browser
  showed the new wording, readable code and table, and no horizontal page
  overflow at either width. I checked the sidebar and section navigation,
  followed the new-cycle link to **Choose a user style**, then the reference
  and independent chat links. Searching for “choose a user style” opened the
  new section. I stopped the preview after inspection.
- An inline Node comparison used `git ls-tree` and `git hash-object` to
  confirm all 22 prior page identities and the four replacements. All 271
  files checked outside the four edits and workflow updates, including the
  18 unchanged pages, match `3c26f3c3`. The sandbox initially blocked the
  shell's temporary file. The comparison passed on retry and again against
  the updated record. I compared the current IDs with the design,
  verification, final review and documentation coverage. A search of 44
  tracked Markdown files, including the README and handwritten pages, found
  no remaining instance of the two superseded instructions. The standalone
  example and the independent chat guidance match the corrections.
- `node .standards/bin/check.mjs` passed at entry. An intermediate check
  rejected two links that used rendered heading anchors. I replaced them with
  the required record paths and entry IDs. The check passed on rerun.

## Discrepancies, Dependencies, and Remaining Work

### DOC-001 — Which style the agent saves at cycle start

`Status`: `RESOLVED` `Owner`: `DOCUMENTER` `FailureType`: `DOCUMENTATION`

`../synchronization/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md#D-001`
affects `AC-022` through `AC-001`, `AC-004` and `AC-005`. The starting guide
(`cf759dcd23bc`) treated even a style for one role as a choice for the cycle.
The runtime reference (`d4c07b87b8a1`) excluded a choice made earlier in the
chat.

Verified in the two cycle guides and the runtime reference. A choice given
to Auditor while no cycle is active still counts when the task follows in the
same chat. A blocked request keeps the choice. The latest explicit choice for
the cycle applies. A style limited to one role, such as `concise` in the
standalone Documenter example, neither sets nor replaces it. With no choice,
the new cycle starts with `NONE` even if the previous cycle used a style.

### DOC-002 — When a handoff still needs a separate chat

`Status`: `RESOLVED` `Owner`: `DOCUMENTER` `FailureType`: `DOCUMENTATION`

`../synchronization/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md#D-002`
affects `AC-022` through `AC-014` and `AC-019`. The runtime reference
(`d4c07b87b8a1`) said invoking two roles together always skipped the message.
That would leave users without instructions for an independent assessment.

Verified in README principle 7, the starting guide and the runtime reference.
An explicitly invoked second role that starts immediately uses the choice
only when the message would have included it. For example, Scoper can
follow Auditor in that chat. Tester needs a chat separate from Developer's
implementation work. Reviewer needs a chat separate from the conversations
that produced the work. The handoff includes chat instructions and the usual
style decision even if the user invoked both roles together.

### Prior tooling changes

The final review's F1 and F4 postdate the tooling changes in `e8c25b5c`.
These prose corrections do not change their test or release inputs.

## Resume and Conclusion

The `ACTIVE_CHANGE` target and the full Documenter gate are complete under
`STANDARD` with `FULL_DELIVERABLE`. DOC-001 and DOC-002 have verified
corrections. The documentation evidence for `AC-022` covers the dependency
in Tester's report and the implementation review. No documentation task,
guided edit or owned obligation remains. Blocking question `NONE`.

The corrections affect only user guidance. The behavior, contract and tests
are unchanged, and implementation review left documentation for this phase.
No upstream reassessment is required. Final Reviewer assessed the previous
four file versions and record, so that conclusion needs reassessment.

Keep the recovery frame in `STATE.md` and rerun `REVIEWING_FINAL` only.
Reviewer should compare the saved files and this evidence with the source
rules in an independent `FINAL_DELIVERABLE` review. On a pass, resume
`SYNCHRONIZING` at the saved boundary. Both synchronization entries remain
open for Synchronizer to reassess against the new review and current files.
The cycle still needs that work before sign-off.
