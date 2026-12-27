<!-- STANDARDS
Artifact: DEVELOPMENT
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
-->

# Development Plan

`Cycle`: `carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5`
`Mode`: `STEPWISE` `User Style`: `tony` `User Style Locked`: `true` `Status`:
`COMPLETE` `Verification Cadence`: `AFTER_IMPLEMENTATION` `Current Increment`:
`NONE`

## Implementation Contract

- `Scope`:
  `.standards/docs/scope/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md`
- `Architecture`:
  `.standards/docs/specs/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md`
- `Request`:
  `Save the user's explicit style choice for the cycle in STATE.md, and add it to
  the next role's handoff message when that role can use it.`

## Build Steps

### DEV-001 — `STATE.md` can hold the saved style choice

`Status`: `DONE` `Depends On`: `NONE` `Acceptance`: `AC-006, AC-024, AC-025`

**Goal**

The runtime reads an optional `UserStyle` field in `Active Work`, rejects a bad
value, and treats a missing field as `NONE`. New projects start with `NONE`.

**Affected Area**

- `runtime/lib/core.mjs`: takes `validStyleId` from
  `runtime/lib/invocation.mjs`, so both files share one copy. Also gets a small
  helper beside `fieldPairs` that removes readable fields from a text, so a
  leftover label can be found.
- `runtime/lib/state.mjs`: `validateState` checks the field, and `parseState`
  returns `active.userStyle`.
- `templates/greenfield/.standards/STATE.md` and
  `templates/brownfield/.standards/STATE.md`: add `UserStyle` with `NONE` after
  `PendingVerificationCadence`.

**Expected Outcome**

- A missing field, `NONE`, and a name such as `tony.md` or `my style.md` are
  accepted. A name that a formatter wrapped at a space is read with one space.
- A repeated field, a value without `.md`, a value with a slash or backslash,
  `NONE.md`, an empty value, and a value without backticks are errors that name
  `UserStyle`.
- Any value other than `NONE` is an error when no cycle is active.
- `UserStyle` inside another field's value or a comment is not an error.
- A project installed by 0.15.2 upgrades with `STATE.md` unchanged.

To see it, install into a temporary folder, edit `UserStyle` in its `STATE.md`,
and run its `check`.

**Self-Check**

- Script that runs `validateState` and `parseState` on each case above.
- `node --test test/state.test.js`, `node --test test/runtime.test.js`,
  `node --test test/invocation.test.js`, and
  `node --test test/installer.test.js test/reset.test.js`, run at the same time.
- Upgrade check from `v0.15.2` in a temporary clone with its tags, this working
  tree's files, and version `0.16.0`.
- ESLint on the changed folders.

Evidence, 26 December 2026, run from the repository root on commit `5ba87566`
plus uncommitted changes. Assessed content by `git hash-object`:

- `runtime/lib/core.mjs`: `a94db8962e`
- `runtime/lib/invocation.mjs`: `388037f87c`
- `runtime/lib/state.mjs`: `e0821f03ad`
- `templates/brownfield/.standards/STATE.md`: `872a78b0a4`
- `templates/greenfield/.standards/STATE.md`: `2581e17e6f`

Results:

- A throwaway script ran `validateState` and `parseState` on 45 forms of the
  field, including every form under **Expected Outcome**, CRLF files, and a
  label inside another field's value, a comment, and a baseline entry. All 45
  gave the expected value or an error that names the problem.
- `node --test` on `state`, `protocol`, `release`, `runtime`, `invocation`,
  `completion`, `review`, `installer`, `reset`, `uninstaller`, and `cli` in
  `test/`: 381 of 381 passed.
- `npx eslint bin lib runtime scripts test docs/scripts docs/src`: no problems.
- `node scripts/check-release.mjs` in a temporary clone with its tags, these
  changes, and version `0.16.0`:
  `Checking release 0.15.2 -> 0.16.0 (not major)`, and the upgrade from
  `v0.15.2` passed for all six saved states, none of which has the field.
- A project installed by `v0.15.2` that never started a cycle: `STATE.md` had
  the same checksum after the upgrade, and `check` passed.
- A new install has `UserStyle` with `NONE`. In a project with an active cycle,
  `check` accepted `tony.md` and rejected `tony` and a value without backticks.

Not run: `test/packed-install.test.js`, which needs the npm registry, and
`test/docs-versions.test.js`. `DEV-004` runs every test file.

### DEV-002 — The discovery helper says whether to carry the style

`Status`: `DONE` `Depends On`: `DEV-001` `Acceptance`:
`AC-003, AC-008, AC-009, AC-010, AC-011, AC-012, AC-015`

**Goal**

`invocation.mjs <role>` returns `userStyles.handoff` with `status`, `saved`,
`sentence`, and `reason`, following the seven rows of the design's table in
order.

**Affected Area**

- `runtime/lib/invocation.mjs`: decides the result. The context reader gains a
  way to read the saved choice, and to tell a record that does not exist from a
  damaged one, without adding a diagnostic.
- `runtime/invocation.mjs`: prints one line for the result, and none for `none`.
- `runtime/schemas/invocation-metadata.md`: documents the result in the output
  contract.

**Expected Outcome**

- Each row of the table gives its status, for a role with a record and for a
  role without one.
- A record that does not exist gives `add`. A damaged record, a Developer plan
  path with no file, and an unknown review kind give `unknown`.
- With both `tony.md` and `tony.md.md` in the folder, the sentence selects the
  file that was saved.
- With no saved choice, the status is `none`, even when the next role's record
  is damaged.
- Every other part of the output is the same as before, and no file changes.

To see it, set `UserStyle` in the temporary project and run the helper for
several roles.

**Self-Check**

- Script that builds a temporary project for each row and compares the result.
- Comparison of the full JSON from the 0.15.2 helper and the new one, without
  `handoff`, for all nine roles.
- `node --test test/invocation.test.js` and `node --test test/runtime.test.js`,
  run at the same time.
- ESLint on `runtime/`; Prettier on the changed Markdown.

Evidence, 26 December 2026, run from the repository root on commit `0eb6ef1d`
plus uncommitted changes. Assessed content by `git hash-object`:

- `runtime/invocation.mjs`: `3363ae4c7a`
- `runtime/lib/invocation.mjs`: `dbee26b422`
- `runtime/schemas/invocation-metadata.md`: `3719b33b8a`

Results:

- A throwaway script built 54 temporary projects that cover every row of the
  design's table, for roles with and without a record. Each gave the expected
  status, saved name, and sentence, and no file changed.
- In 53 of those projects, the output for each of the nine roles, without
  `handoff`, was equal to the output of the 0.15.2 helper (477 comparisons). The
  other project has an invalid `UserStyle`, which 0.15.2 does not check.
- `node --test` on `invocation`, `runtime`, `state`, `protocol`, `completion`,
  `review`, `installer`, `reset`, `uninstaller`, and `cli` in `test/`: 375 of
  375 passed.
- `npx eslint bin lib runtime scripts test docs/scripts docs/src`: no problems.
  Prettier and markdownlint: no problems.

**Implementation Notes**

The first row is decided before the second. When `STATE.md` is readable and
holds no saved choice, the status is `none` even if `MODE.md` is damaged, so a
project without a saved choice sees no change.

### DEV-003 — The protocol tells agents when to save, carry, and clear the choice

`Status`: `DONE` `Depends On`: `DEV-001, DEV-002` `Acceptance`:
`AC-001, AC-002, AC-003, AC-004, AC-005, AC-008, AC-009, AC-010, AC-011, AC-012,
AC-013, AC-014, AC-015, AC-016, AC-017, AC-018, AC-019, AC-020, AC-024`

**Goal**

The rule is written once, in a new `### Saved Style Choice` section under **User
Styles**, and the other sections point to it.

**Affected Area**

- `PROTOCOL.md`: **User Styles** with the new section, **Next-Role Invocation
  Options**, **Handoff Rules** 7, **Role Invocation Help**, the `STATE.md`
  example, **Active Work**, **State-update rules**, and **Project context
  lifecycle**.
- `protocol/user-decisions.md`: **Standalone Documenter entry**, **Start a
  cycle**, **Change completion policy**, **Sign off**, and **Cancel an active
  cycle**.
- `protocol/expedited.md`: **Expedited Promotion** step 3.

**Expected Outcome**

- The new section covers open and limited selections, `NONE`, a locked Developer
  style, a name with no matching file, and what never changes the choice.
- **Next-Role Invocation Options** says what to do for each `handoff` status and
  that the style sentence is the only addition to the message.
- The rule that a role never infers a style stays. The ban on carrying a style
  is gone.
- A role is told not to apply `UserStyle` to its own work.

This step changes instructions only, so it cannot be run on its own. Its effect
first shows in the sample handoffs of `DEV-004`.

**Self-Check**

- `node --test test/protocol.test.js`.
- Search of `PROTOCOL.md` and `protocol/` for text that contradicts the new
  rules.
- Walk through each case of the design's **When the saved choice changes**,
  **Lifecycle of the field**, and **What the receiving role does** against the
  text.
- Prettier and markdownlint on the changed files.

Evidence, 26 December 2026, run from the repository root on commit `20b8de37`
plus uncommitted changes. Assessed content by `git hash-object`:

- `PROTOCOL.md`: `d86bbbcd5d`
- `protocol/user-decisions.md`: `eac2519201`
- `protocol/expedited.md`: `50c6fd9cc9`

Results:

- `node --test` on `protocol`, `state`, `completion`, `review`, `runtime`,
  `invocation`, `installer`, `reset`, `uninstaller`, and `cli` in `test/`: 375
  of 375 passed.
- Search of `PROTOCOL.md` and `protocol/`: no text still forbids carrying the
  saved choice. "The user names the style again" remains only for the same role
  in a new conversation without a style sentence.
- Every case in the design's **When the saved choice changes**, **Lifecycle of
  the field**, **What the agent does with it**, and **What the receiving role
  does** was found in the text by reading. This is an inspection, not a test of
  agent behavior.
- Prettier and markdownlint: no problems. `PROTOCOL.md` is 80 lines longer.

**Implementation Notes**

The text settles three points where a literal reading of the design would leave
two rules in conflict:

- The `none` status comes before the check for a limited selection. Without a
  saved choice, the message and the options beside it then stay as they are.
- A role may use a selection limited to it in the saved request or scope. The
  rule against using `UserStyle` would otherwise also rule out the style given
  with a standalone Documenter request.
- When only the conversation holds a limited selection, the note says that the
  user must repeat it in a new conversation, because no record carries it.

### DEV-004 — The role skills and record templates follow the new rules

`Status`: `DONE` `Depends On`: `DEV-003` `Acceptance`:
`AC-002, AC-004, AC-016, AC-017, AC-020, AC-023, AC-025`

**Goal**

Each skill's style paragraph refers to **Saved Style Choice**, and no skill or
template still tells the user to name the style again for each role.

**Affected Area**

- The nine `skills/*/SKILL.md` files. Scoper, Architect, and Auditor limit
  "names it again" to resuming the same role in a new chat with no style
  sentence. Navigator says that its choice is never saved for the cycle.
  Developer says that a locked style does not stop it from saving the choice for
  later roles.
- `skills/{developer,tester,reviewer,documenter,synchronizer}/template.md`:
  `User Style` comes from an explicit selection, which includes a style
  sentence, and never from `Active Work.UserStyle`.

**Expected Outcome**

- The framework source states one consistent rule.
- Sample handoffs in a temporary project show the cases of the request: the
  style appears for Architect, is left out with a note for a role that lacks it,
  returns for a later role, never replaces a locked Developer style, and changes
  nothing when no style was selected.
- This branch's installed files in `.standards/`, `.claude/skills/`, and
  `.agents/skills/` are unchanged, apart from workflow state and cycle records.

To see it, install into a temporary folder and follow the sample handoffs.

**Self-Check**

- Search of `skills/`, `PROTOCOL.md`, `protocol/`, `runtime/`, and `templates/`
  for old wording.
- Sample handoff messages written from the installed protocol and the helper's
  output for the cases above.
- All test files, split into groups that run at the same time.
- Upgrade check from `v0.15.2` again, on the finished change.
- `git status` to confirm that no installed framework file changed.
- Prettier, markdownlint, and ESLint on the changed files.

Evidence, 26 December 2026, run from the repository root on commit `df588205`
plus uncommitted changes. Assessed content by `git hash-object`:

- `skills/architect/SKILL.md`: `6024a8d726`
- `skills/auditor/SKILL.md`: `138ab4ad4c`
- `skills/developer/SKILL.md`: `dc3d5e1b80`
- `skills/developer/template.md`: `58ec4b16fb`
- `skills/documenter/SKILL.md`: `1f2523de0a`
- `skills/documenter/template.md`: `6a37fe2994`
- `skills/navigator/SKILL.md`: `075fa1a5d2`
- `skills/reviewer/SKILL.md`: `63df62def4`
- `skills/reviewer/template.md`: `6c9dcfd1db`
- `skills/scoper/SKILL.md`: `7087f99fba`
- `skills/synchronizer/SKILL.md`: `645b732196`
- `skills/synchronizer/template.md`: `08cdefb101`
- `skills/tester/SKILL.md`: `b4907f79d9`
- `skills/tester/template.md`: `af8dd0d947`

Results:

- Search of `skills/`, `PROTOCOL.md`, `protocol/`, `runtime/`, and `templates/`:
  "names it again" remains only for the same role in a new conversation, and
  nothing forbids carrying the saved choice.
- A throwaway script installed the working tree into a temporary project, ran
  its installed `invocation.mjs` for six handoffs, and wrote each message as the
  installed protocol says. The style sentence appeared for Architect, for
  Developer without a plan, and for Reviewer. It was left out, with a reason,
  for Tester, which had no such style, and for a Developer plan locked to
  another style. The saved choice stayed in `STATE.md` each time. Without a
  saved choice, the message did not change. No agent was run, so this does not
  show how an agent behaves.
- The 54 helper scenarios of `DEV-002` passed again.
- Every test file in `test/`: 385 of 385 passed, including `packed-install` and
  `docs-versions`.
- `npx eslint bin lib runtime scripts test docs/scripts docs/src`: no problems.
  Prettier and markdownlint: no problems.
- `node scripts/check-release.mjs` in a new temporary clone with its tags, these
  changes, and version `0.16.0`:
  `Checking release 0.15.2 -> 0.16.0 (not major)`, and the upgrade from
  `v0.15.2` passed for every saved state.
- Since commit `50c45454`, the only changes under `.standards/`, `.claude/`, and
  `.agents/` are `STATE.md` and this cycle's three records.

**Implementation Notes**

For a locked style, Developer still persists the blocking question and asks. The
new text only adds that it saves the choice for later roles before it asks.

## Plan Notes

- Project references loaded: `NONE`. The folder
  `.standards/project-references/developer/` does not exist.
- `DEV-003` and `DEV-004` must be released together, because the skills refer to
  the new protocol section.
- `AC-021` belongs to Tester: the eval cases, the automated tests, the new
  upgrade fixture, and the fixture list in `test/state.test.js`. Developer
  changes none of these.
- `AC-022` belongs to Documenter: `README.md` and the pages under `docs/`.
- The version in `package.json` does not change. The commits use `feat` with no
  breaking-change mark.
- Baseline before any change, on commit `fcab71e3`:
  `node --test test/state.test.js test/protocol.test.js test/runtime.test.js test/invocation.test.js`
  passed 259 of 259.
