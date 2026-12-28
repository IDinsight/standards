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

The four revisions in this pass were saved in `09701560`.
Build inputs at that commit include `package.json` `cf030ebff3d4`,
`pnpm-lock.yaml` `aa9e9ce2141f`, `docs/package.json` `21e11b7e1e57`,
`docs/astro.config.mjs` `de43b55f4af9` and the scripts under `docs/scripts/`
for generating references and checking links. The `justfile` supersedes the
audit's Make commands. The installed framework and behavior sources are
unchanged.

### User rework from final review

Reopened the record (`b6d857b6467c`) at `09701560` with a clean index and
working tree. The preceding four edits are in that commit. Since
`3c26f3c3` only those files, this record and state changed. The user asked
to address the remaining guidance in Writing User Styles, Working with
Developer, the glossary, the FAQ, Runtime Files and the Scoper, Architect,
Auditor and Documenter pages, then return to final review. This is still
`AC-022` under the same contract, target and style. The earlier checks
describe their respective revisions. See `STATE.md` for both recovery
frames at re-entry. The README repeated the same filename assumption,
so I corrected its summary as well. The table below identifies the latest
saved versions. The ten files in this pass are the README and the nine
pages named here.

### Resume guide correction and runtime changes

Reopened the record (`b828a13df7b9`) at `8e020386` with a clean index and
working tree. The implementation review (`13fa02efbce1`) passed and returned
here through recovery frame 2. The final review (`0b5ed4ce31e5`) had found an
error in the resume guide. Two things changed since the last pass at
`96026622`.

- **Behavior.** `runtime/` moved from `55467e6be730` to `fd47d2592985` and
  `test/` from `cdda1e4ffa78` to `b21d9d5bc292`. The files in `runtime/` are
  `check.mjs` `401d3d62c979`, `lib/state.mjs` `f1c0b9c3ffdb`, `lib/core.mjs`
  `93b8ef0aea56`, `lib/records.mjs` `a2f54dccf0cc`, `lib/invocation.mjs`
  `793f40895589` and `schemas/invocation-metadata.md` `e3baae2e4084`. These
  supersede the identities at the top of this record.
- **Owner evidence.** Development plan `d179bcd0fcc8`, verification report
  `5c8e72014cd5` (`COMPLETE`, purpose `FULL`) and the implementation review
  above (`COMPLETE`, no open finding).

The scope, design, context, `PROTOCOL.md`, `protocol/`, `skills/`,
`templates/`, `package.json`, `pnpm-lock.yaml`, the site configuration and its
scripts are unchanged. So are the README and `docs/` before this pass. The
same target, collaboration and style apply. No project reference exists. This
pass edits six site pages. Nothing is staged or untracked.

## Documentation Work and Evidence

The audience is people who use STANDARDS in their projects. The behavior was
checked against the sources above, probe D1 and the follow-up checks under
**Checks and Applicability**.

### `AC-022`: saved changes

The full explanation is in one place, the new section **Name a style once per
cycle** in `reference/runtime-files.md`. Other pages say what matters for their
topic and link to it. Paths are under `docs/src/content/docs/` unless they start
with `README.md`.

| File                                               | What changed                                                                                                                                                                                                                     |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reference/runtime-files.md` `6bd42cbd26`          | Cycle start, matching files and ambiguous names, saved choices and locks, editing or clearing an offer, resuming and independent handoffs. Also covers when `Active Work.UserStyle` clears, and repeating a limit in a new chat. |
| `README.md` `597839e7a3`                           | Which handoffs include a style, which omit it and why. How to change or clear it. Principle 7 distinguishes immediate continuation from an independent handoff.                                                                  |
| `concepts/states-and-handoffs.md` `27ad67057a`     | The style sentence at the end of an invocation, and its removal when a cycle ends.                                                                                                                                               |
| `faq.md` `5b55361e36`                              | Send a handoff that names the desired style as written. Navigator has no handoff. The answer covers selection, locks, editing, clearing and repeating a limit.                                                                   |
| `guides/resuming-work.md` `ce44577e9f`             | New section **Keep a user style in a new chat**. Which roles need the style named again, when to send the handoff as written, and how the wording keeps or replaces the cycle's choice.                                          |
| `guides/writing-user-styles.md` `fceb72621a`       | Use the same filename for different instructions. Check the names a role can select. A saved style or lock takes precedence.                                                                                                     |
| `guides/working-with-developer.md` `a365430e1b`    | The handoff can offer a selectable file before approval. Approval locks Developer's own choice, including `NONE`. Later handoffs can still change.                                                                               |
| `roles/developer.md` `5c31e6801a`                  | A style named after the lock is saved for later roles.                                                                                                                                                                           |
| `roles/scoper.md` `fa6d0b3bb2`                     | A style for Scoper alone leaves the cycle's choice intact. A new chat needs no duplicate style sentence. Repeat the limit there.                                                                                                 |
| `roles/architect.md` `d0fa4c868a`                  | A style for Architect alone leaves the cycle's choice intact. A new chat needs no duplicate style sentence. Repeat the limit there.                                                                                              |
| `roles/auditor.md` `282190cbda`                    | A style for Auditor alone leaves the cycle's choice intact. A new chat needs no duplicate style sentence. Repeat the limit there.                                                                                                |
| `roles/navigator.md` `6d3f01165e`                  | Navigator does not save the choice for the cycle.                                                                                                                                                                                |
| `roles/documenter.md` `2d16750b6e`                 | Changing or clearing the style affects later offers. Other roles keep saved choices. A standalone request or a change limited to Documenter applies only there.                                                                  |
| `guides/updating-documentation.md` `480fc6dff0`    | A style in a standalone documentation request applies only to Documenter.                                                                                                                                                        |
| `guides/starting-a-cycle.md` `61c47f5549`          | Which choice the agent saves, including earlier and pending requests, and which styles apply to one role. When to use the next invocation.                                                                                       |
| `guides/cancelling-and-new-cycles.md` `141ca99b7c` | The previous choice clears. The guide links to the new cycle's style options without requiring the user to repeat a choice in the starting request.                                                                              |
| `reference/glossary.md` `0a0b503816`               | **User style** distinguishes a selectable match from a role's own style or locked `NONE`.                                                                                                                                        |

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
  the sentence is added and gives each reason for leaving it out. The corrected
  runtime now matches it for a name that a role cannot save, such as one with a
  `|`. The page needed no edit for that.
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

### Checks for user rework

These checks cover the ten working-tree revisions to `09701560` listed
above. They supersede the earlier page checks for these files. The previous
evidence for the other pages and D1, E3 and E6 still apply. The contract,
behavior sources, owner evidence, build tools and test inputs are unchanged.
Commands ran from the repository root in the same environment as the
recovery checks.

- I compared the examples with **User Styles**, **Saved Style Choice** and
  **Next-Role Invocation Options** in source `PROTOCOL.md`, the cycle start
  and standalone rules in `protocol/user-decisions.md`, and `matchingStyles`,
  `styleInventory` and `styleHandoff` in `runtime/lib/invocation.mjs`. Typing
  `tony.md` can match two files. The handoff looks up the saved filename
  first, then uses an unambiguous name for that file. A role can retain its
  own style even when unlocked. An unlocked `NONE` allows an offer and a
  locked `NONE` prevents it. I rechecked both corrections below, including
  the earlier or pending choice and the separate chat for an assessment.
- `node --test test/invocation.test.js test/docs-versions.test.js test/protocol.test.js`
  passed 87 of 87 tests. These include overlapping names, a missing exact
  filename, saved choices, both kinds of `NONE` and unreadable records.
  The tests check the helper and project rules. Limited choices in a chat
  and how a role responds to them rely on the written rules and the prior
  sampled evidence. I did not run a new agent evaluation.
- `pnpm exec just docs-build` regenerated 12 reference pages and built and
  indexed 54 pages. All local links and fragments passed. The README's
  relative link still targets the reference heading. External links and
  archived versions were unchanged and were not tested.
- In `pnpm run docs:preview` I checked new text, headings and page widths
  on all nine pages at 1280 and 375 pixels. No page overflowed. I checked
  sidebar and section links, followed the Scoper and FAQ links to the
  reference and inspected the example and table. The two-client code block
  scrolls within its box on mobile. Search for “matches both files” led
  to the example under **User styles**. I stopped the preview.
- After formatting the edits, `node_modules/.bin/prettier --check` passed
  on all ten paths. `node_modules/.bin/markdownlint-cli2` on those paths
  and its configured globs found no issues in 382 files. `git diff --check`
  and `node .standards/bin/check.mjs` passed before the record update.
  The checker then rejected two bare synchronization IDs in the conclusion.
  An edit guard stopped the first correction before writing. I used the
  existing links under DOC-001 and DOC-002. The checker passed on rerun.
- An inline Node check compared the prior record's 22 file identities
  with `09701560` and the ten revised files with their saved content.
  `git ls-tree` and `git hash-object` confirmed that 265 other assessed
  files match that commit. All 22 identities in the updated record match
  the saved pages. No staged or untracked work appeared. All
  24 current IDs agree across scope, design, verification, final review
  and this record's coverage. `AC-007` remains retired. A search of 44
  tracked Markdown files found none of the superseded instructions. The
  README and eight other pages link to the same handoff rules.

### Checks for the resume guide correction

These cover the six pages changed from `8e020386` and the changed runtime.
They supersede the earlier page checks for those files and D1 for the helper.
Commands ran from the repository root on macOS 27.2.1 with Node.js 23.10.0.
All exited 0.

- I compared the new text with **User Styles**, **Saved Style Choice** and
  **Next-Role Invocation Options** in source `PROTOCOL.md`. A bare
  `Use user style alice.` is an open selection and replaces the saved choice.
  A selection limited to Architect does not. Navigator saves neither. These
  are written rules for agents. I did not run a new agent sample.
- I read every passage about styles in the README and the handwritten pages,
  and searched them for advice about new chats. The FAQ and the runtime
  reference repeated the error and are corrected. The Scoper, Architect and
  Auditor pages left out the limit and now mention it. The other pages,
  including the README, give no advice that conflicts with the rule.
- An inline Node probe installed this checkout into a temporary project for
  both clients and called `discoverInvocation` and `runCheck`. Eight cases gave
  the documented outcome in both clients, and every state passed the check.
  With `tony.md` saved, Architect gets `Use user style tony.` With `alice.md`
  saved, as after a bare selection, Architect and Developer get `alice`. A
  folder with only `tony.md.md` gets no sentence. `team|compact.md` is offered
  to Scoper and not to Developer. `NONE` adds nothing.
- `pnpm exec just docs-build` built 54 pages. All local links and fragments
  resolve, including the new section's. The README's relative link and its
  target heading are unchanged. External links and archived versions were not
  tested.
- `node --test` passed on `test/invocation.test.js`, `test/state.test.js`,
  `test/docs-versions.test.js` and `test/protocol.test.js`. These do not check
  the prose.
- `node_modules/.bin/prettier --check` passed on the six pages.
  `node_modules/.bin/markdownlint-cli2` found no issues in 382 files.
  `git diff --check` passed.
- In `pnpm run docs:preview` I viewed the new section at 1280 and 375 pixels.
  It is readable and appears in the page's table of contents. A script loaded
  all six pages at both widths. Each has the new text and a link to the new
  section, and none scrolls sideways. I stopped the preview.
- A script compared the 22 page identities in this record with the files. The
  16 pages outside this pass still match, and the six rows above hold the saved
  versions. The 24 current IDs are unchanged and accounted for. `AC-007`
  remains retired.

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

### DOC-003 — Repeating a style for one role could change the cycle's choice

`Status`: `RESOLVED` `Owner`: `DOCUMENTER` `FailureType`: `DOCUMENTATION`

`../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-003`
affects `AC-022` through `AC-001` and `AC-004`. The resume guide
(`4b374fafdc`) told a user to add `Use user style <name>.` in a new chat and
said the cycle's choice stays saved. For a style chosen for one role, that
sentence replaces the cycle's choice, so later roles would get the wrong style.
The FAQ (`763a9d191e`) and the runtime reference (`237e15c8f2`) gave the same
advice.

Verified in the saved pages. The guide now shows both sentences, says what each
does, and works through the case with `tony` for the cycle and `alice` for
Architect only. The FAQ, the runtime reference and three role pages link to it.
Sending a handoff that already names the right style is still the first advice.
Reviewer owns the finding's disposition.

### Prior tooling changes

The final review's F1 and F4 postdate the tooling changes in `e8c25b5c`.
These prose corrections do not change their test or release inputs.

## Resume and Conclusion

The `ACTIVE_CHANGE` target and the full Documenter gate are complete under
`STANDARD` with `FULL_DELIVERABLE`. DOC-001, DOC-002 and DOC-003 are corrected.
The evidence for `AC-022` addresses the documentation dependency in Tester's
report and the implementation review. No documentation task, guided edit or
owned obligation remains. Blocking question `NONE`.

This was the last rerun for the runtime corrections, so that recovery frame
closes and `REVIEWING_FINAL` resumes. Only prose changed, so no implementation
or verification needs a rerun. The open final review assessed older runtime
files, pages and evidence. It needs an independent `FINAL_DELIVERABLE` review of
the current ones, including its three findings. The original synchronization
frame stays active in `STATE.md`. After a pass, Synchronizer must reassess both
entries linked under DOC-001 and DOC-002 and finish reconciliation before
sign-off.
