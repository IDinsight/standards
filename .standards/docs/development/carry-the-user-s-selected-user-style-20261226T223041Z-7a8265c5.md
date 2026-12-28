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
  returns `active.userStyle`. Both find sections, labels, list items, and frames
  only outside field values and comments.
- `templates/greenfield/.standards/STATE.md` and
  `templates/brownfield/.standards/STATE.md`: add `UserStyle` with `NONE` after
  `PendingVerificationCadence`.

**Expected Outcome**

- A missing field, `NONE`, and a name such as `tony.md` or `my style.md` are
  accepted. A name that is wrapped at a space, also at the space next to its
  backticks or at one of several spaces in a row, is read as if it were on one
  line.
- A repeated field, a value without `.md`, a value with a slash or backslash,
  `NONE.md`, an empty value, and a value without backticks are errors that name
  `UserStyle`.
- Any value other than `NONE` is an error when no cycle is active.
- `UserStyle` inside another field's value or a comment is not an error.
- A name that contains a comment mark, a heading, or a label is read back as it
  was saved, and so is such text in any other field.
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

**Correction, 27 December 2026**

Corrects `.standards/docs/reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-001`.

- **Cause:** the reader removed comments and looked for headings, labels, list
  items, and frames in the raw text, before it separated the field values. Text
  inside a value could then count as structure. This affected every field, not
  only `UserStyle`, in the header, the sections, the baseline list, and the
  recovery frames.
- **Correction:** `withoutComments` in `runtime/lib/core.mjs` removes only the
  comments outside field values. `blankFieldValues` gives a copy of the same
  length without the values. `runtime/lib/state.mjs` finds all structure in that
  copy and reads the values from the original. The discovery helper uses the
  same functions, so it needed no change.

Evidence, run from the repository root on commit `3def1af4` plus uncommitted
changes. Assessed content by `git hash-object`; these replace the two earlier
identities:

- `runtime/lib/core.mjs`: `9eb00fc478`
- `runtime/lib/state.mjs`: `64f6bd9fbb`

Results:

- A throwaway script saved 20 names, with comment marks, headings, labels, list
  markers, backticks, and `<...>`, in 10 forms of `STATE.md`: CRLF, BOM, wrapped
  values, real comments before, after, and between label and value, a baseline
  list, and the field after the baseline. All 200 were read back exactly. The
  same text in `Request`, `Reason`, `PendingCycleRequest`, a baseline entry, and
  a recovery frame also stayed a value. Repeated fields, repeated sections, a
  heading that exists only in a comment, and unreadable values were still
  errors.
- The same script ran the checker and the helper in a temporary project for the
  20 names, Scoper and Developer, and both clients. All 80 results gave the
  sentence for the saved file, `check` found no problem, and `STATE.md` did not
  change.
- Old and new reader compared on 26 real states (the fixtures, the templates,
  and each committed `STATE.md` of this branch), each as LF, CRLF, and BOM: equal
  results.
- Old and new reader compared on 25,000 randomly damaged states. 49 states that
  the old reader accepted are now errors. The samples inspected all had a value
  with a broken or misplaced backtick. States accepted only by the new reader
  had structural text inside a value or a comment in the samples inspected.
- The Reviewer's two-client probe: both corrected cases now give the saved file.
  `team|compact.md` still gives `add` for Developer, which `DEV-002` corrects.
- `node --test` on `state`, `protocol`, `completion`, `review`, `cli`,
  `invocation`, `runtime`, `installer`, `reset`, and `uninstaller` in `test/`:
  386 of 386 passed. None of them covers the corrected cases yet.
- `node scripts/check-release.mjs` in a temporary clone with its tags, these
  changes, and version `0.16.0`: the upgrade from `v0.15.2` passed for every
  saved state.
- ESLint on `bin lib runtime scripts test docs/scripts docs/src`: no problems.

Limit at that time: a name that contains a backtick was an error when a line
break replaced the space next to its outer backticks. The next correction
removes this limit.

**Second correction, 27 December 2026**

Corrects the defect under **Developer correction for AC-006 and AC-008** in
`.standards/docs/verification/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md`.

- **Guarantee:** Markdown reads a line break in a code span as one space. A
  saved name must therefore read the same wherever it is wrapped.
- **Cause:** the reader removed the padding spaces first and joined the wrapped
  lines afterward. A break in place of a padding space was not seen as padding.
  The joining step had two more errors of the same kind. It dropped a space
  before the break, so a wrapped `my  style.md`, with two spaces, was read as
  `my style.md`, which can be another file. It also joined lines across a blank
  line, where Markdown has no code span.
- **Correction:** `wrappedValue` in `runtime/lib/core.mjs` joins the lines and
  then removes the padding. `savedUserStyle` in `runtime/lib/state.mjs` applies
  it to the text between the backticks, which the new `fieldSpans` returns.
- **Other readers of fields:** `fieldPairs` gives the same values as before, so
  no other field and no record changes. `UserStyle` is the only field that may
  be wrapped and whose exact characters select a file. A `User Style` in a
  record must still be on one line. If it is not, the helper reports `unknown`
  and leaves the sentence out, as before.

Evidence, run from the repository root on commit `244c01d3` plus uncommitted
changes. Assessed content by `git hash-object`; these replace the earlier
identities:

- `runtime/lib/core.mjs`: `d2766ae8d8`
- `runtime/lib/state.mjs`: `f1c0b9c3ff`

Results:

- The Tester's reproducer passes for both forms.
- A throwaway script wrapped 27 names at every space and at every pair of
  spaces, with LF, CRLF, and an indented next line. The names include double and
  leading spaces, backticks, labels, headings, comment marks, and `<...>`. All
  1,700 forms were read back as the saved name. In the 375 forms that the
  workspace's Markdown parser sees as one code span, it gives the same name. The
  reader at `244c01d3` failed 892 of the 1,700 and returned another name for 24.
- 24 malformed values are errors, including a missing `.md`, a path, a space
  after `.md`, a repeated field, and a blank line inside the backticks. The
  reader at `244c01d3` accepted four of the six values with a blank line that
  it should reject.
- Old and new reader compared on 29 real states (the fixtures, the templates,
  and each committed `STATE.md` of this branch), each as LF, CRLF, and BOM: equal
  results. `fieldPairs` and the record headers are equal for all 383 tracked
  Markdown files.
- A temporary project with 20 forms of seven names, for all nine roles and both
  clients: each wrapped form gave the same helper output as the name on one
  line, 360 results. `check` passed for all 20 forms, and the helper changed no
  file. Reviewer gives `unknown` in this project, because its state does not set
  a review kind.
- Every test file in `test/`: 400 of 400 passed, including `packed-install`
  and `docs-versions`. None of them covers a break next to the
  backticks, a double space at a break, or a blank line yet.
- `node scripts/check-release.mjs` in a temporary clone with its tags, these
  changes, and version `0.16.0`: the upgrade from `v0.15.2` passed for every
  saved state.
- ESLint on `bin lib runtime scripts test docs/scripts docs/src`: no problems.

Limit: a lone carriage return is not a line break here, and stays an error. This
correction also read a space directly after a line break as indentation. That
was wrong, and the next correction removes it.

**Third correction, 27 December 2026**

Corrects the defect under **Developer correction for the space after a line
break** in
`.standards/docs/verification/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md`.

- **Guarantee:** unchanged from the second correction. A line break in the value
  stands for one space, and every other character belongs to the name.
- **Cause:** `wrappedValue` replaced the break together with the spaces and tabs
  after it. The second correction kept the spaces before the break, but took
  those after it for indentation. Markdown keeps both.
- **Why the earlier check missed it:** its script counted an indented next line
  as a valid way to write the same name, so it expected the wrong result. The
  expected results now come from two Markdown parsers and Prettier.
- **Correction:** `wrappedValue` in `runtime/lib/core.mjs` replaces only the
  line break. Removing the padding and rejecting a blank line work as before.
- **Other readers of fields:** `wrappedValue` has one caller, `savedUserStyle`
  in `runtime/lib/state.mjs`. No other function changed.

Evidence, run from the repository root on commit `c8980bcc` plus uncommitted
changes. Assessed content by `git hash-object`; `runtime/lib/state.mjs` is
unchanged at `f1c0b9c3ff`, and this replaces the earlier identity:

- `runtime/lib/core.mjs`: `46037be1d4`

Results:

- The Tester's three forms of `my  style.md` are all read as that name. Before
  the change, the form with the break first gave `my style.md`.
- A throwaway script put a line break in place of each space, and of each pair
  of spaces that are not adjacent, in 27 names, with LF and CRLF. The names
  include double, triple, and leading spaces, tabs, backticks, labels, headings,
  comment marks, and `<...>`. All 796 forms were read back as the saved name.
  The reader at `89d11b1b` returned another name for 186 of them.
- In the 716 forms that markdown-it and micromark both see as one code span,
  both give the same name. Of the wrapped forms, 614 were also formatted with
  Prettier, and the name stayed the same.
- 19 malformed values are errors, including four with a blank line inside the
  backticks, a lone carriage return, and a space or line break after `.md`.
- Old and new reader compared on 31 real states (the fixtures, the templates,
  and each committed `STATE.md` of this branch), each as LF, CRLF, and BOM: equal
  results.
- A temporary project with `my style.md` and `my  style.md`, for all nine roles
  and both clients: 16 wrapped forms gave the same helper output as the name on
  one line, 288 results. A role that has only `my style.md` gets `unavailable`
  for a saved `my  style.md`. `check` passed for every form, and the helper did
  not change `STATE.md`.
- `node scripts/check-release.mjs` in a temporary clone with its tags, this
  change, and version `0.16.0`: the upgrade from `v0.15.2` passed for every
  saved state.
- ESLint on `bin lib runtime scripts test docs/scripts docs/src`: no problems.
- Every test file in `test/`: 402 of 402 passed, including the Tester's test that
  failed before. `packed-install` also passed in a separate run with access to
  the npm registry.

Limit: spaces that someone adds by hand to indent the next line become part of
the name, as in Markdown. The name then matches no file, unless one with those
spaces exists, and the handoff says that the style is not available.

### DEV-002 — The discovery helper says whether to carry the style

`Status`: `DONE` `Depends On`: `DEV-001` `Acceptance`:
`AC-003, AC-008, AC-009, AC-010, AC-011, AC-012, AC-015`

**Goal**

`invocation.mjs <role>` returns `userStyles.handoff` with `status`, `saved`,
`sentence`, and `reason`, following the seven rows of the design's table in
order.

**Affected Area**

- `runtime/lib/records.mjs`: says whether a record can store a style name, and
  gives a record's text without that name.
- `runtime/check.mjs`: looks for identifiers and references in that text.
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
- A role with a record gets no sentence for a name that it cannot save in the
  record. The result is `unavailable`, and the choice stays saved.
- A name that a role saves in its record does not change what `check` reports
  about that record, or which identifier `id.mjs` gives next.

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

**Correction, 27 December 2026**

Corrects `.standards/docs/reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-002`.

- **Cause:** the handoff trusted any `selector`. The rule behind `selector` is
  the checker's placeholder check, which rejects a bar only with a space on both
  sides. **User Styles** in `PROTOCOL.md` rejects every `|` for a name that a
  record must store.
- **Correction:** `canRecordStyleName` in `runtime/lib/records.mjs` holds the
  protocol's rule: not blank, no `|`, and not wholly inside `<...>`.
  `styleHandoff` in `runtime/lib/invocation.mjs` applies it to a role with a
  record, also before the record exists, and gives `unavailable` when it fails.
  The checks for a saved style and a lock still come first. Roles that keep the
  style in the conversation still get `add`.
- `options`, `selector`, and saved values are unchanged, so a record that holds
  `team|compact` stays readable. `runtime/schemas/invocation-metadata.md` now
  says which bar `selector` rejects and which one `handoff` rejects.

Evidence, run from the repository root on commit `04aaaf04` plus uncommitted
changes. Assessed content by `git hash-object`; `runtime/invocation.mjs` is
unchanged, and the others replace the earlier identities:

- `runtime/lib/records.mjs`: `7c35b84673`
- `runtime/lib/invocation.mjs`: `793f408955`
- `runtime/schemas/invocation-metadata.md`: `e3baae2e40`

Results:

- A throwaway script compared the helper with the one at `04aaaf04` and the one
  in 0.15.2: nine roles, both clients, 19 names and no choice, and four record
  conditions (no record, unlocked `NONE`, an own style, a locked `NONE`), 1,440
  results. `handoff` differs from `04aaaf04` only where a role with a record got
  `add` for a name with `|`; it is now `unavailable`. All other output equals
  0.15.2, except for `x ## Handoff.md`, which 0.15.2 cannot read. No `STATE.md`
  changed.
- For the 12 names still offered to a role with a record, the script stored the
  name in the record of each of the five roles and read it back. All 60 selected
  the saved file.
- The Reviewer's two-client probe: `team|compact.md` gives `unavailable` for
  Developer and `add` for Scoper. All other cases are correct.
- The 200 state forms and 80 helper results of `DEV-001` passed again.
- Every test file in `test/`: 396 of 396 passed, including `packed-install` and
  `docs-versions`. None of them covers a bar without spaces yet.
- `node scripts/check-release.mjs` in a temporary clone with its tags, these
  changes, and version `0.16.0`: the upgrade from `v0.15.2` passed for every
  saved state.
- ESLint on `bin lib runtime scripts test docs/scripts docs/src`, Prettier, and
  markdownlint: no problems.
- Since commit `50c45454`, the only changes under `.standards/`, `.claude/`, and
  `.agents/` are `STATE.md` and this cycle's records.

**Second correction, 27 December 2026**

Corrects `.standards/docs/reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/implementation.md#F-001`.

- **Guarantee:** the style name in a record's header is the name of a file that
  the user made. It is never a reference, coverage, or an identifier.
- **Cause:** the scans for identifiers read the whole record, and its header
  holds the style name. The scans are older than this feature, but the style
  sentence now brings such names into records. There are five of them: bare
  references, references with a path, acceptance coverage, acceptance IDs in an
  expedited cycle, and the highest number in `id.mjs`. The finding names the
  first four. The fifth made `id.mjs` skip numbers.
- **Correction:** `withoutStyleName` in `runtime/lib/records.mjs` gives the
  record's text with spaces in place of the `User Style` value in the header.
  All five scans use it. `headerFieldPairs` and `withoutStyleName` find the
  header with the same function, `splitHeader`. `blankFieldValues` in
  `runtime/lib/core.mjs` can now be limited to one field.
- **Unchanged:** which names are allowed, what the helper offers, and the checks
  for template choices and for the lock, which still read the real value. A
  `User Style` field outside the header is ordinary text and is still searched.

Evidence, run from the repository root on commit `143e3288` plus uncommitted
changes. Assessed content by `git hash-object`; `runtime/id.mjs`,
`runtime/invocation.mjs`, `runtime/lib/invocation.mjs`, `runtime/lib/state.mjs`,
and `runtime/schemas/invocation-metadata.md` are unchanged, and these replace the
earlier identities:

- `runtime/check.mjs`: `401d3d62c9`
- `runtime/lib/core.mjs`: `93b8ef0aea`
- `runtime/lib/records.mjs`: `a2f54dccf0`

Results:

- The Reviewer's installed probe: `check` accepts each offered name, as the stem
  and as the full file name, and reports the missing acceptance condition for
  every style. Before the change, both failures appeared as the finding says. A
  style named like a documentation entry also made `id.mjs` skip to number 101;
  it now gives 002.
- A throwaway script saved 25 names in all six records with a header, in four
  projects made from the upgrade fixtures. The names include every kind of
  identifier, references with a path, links, headings, labels, comments, and
  backticks. The projects cover standard, expedited, and documentation cycles,
  recovery, and sign-off, and records with good, wrong, and missing references,
  as LF, CRLF, BOM, and wrapped text. `check` reported the same problems as for
  `tony` in all 20,000 runs, half of them as the stop hook runs it. The checker
  at `143e3288` differed in 14,230. For `tony`, the old and new checker gave
  equal results, so real references and real gaps are still reported.
- In the same projects, `id.mjs` gave the same number as for `tony` in all
  60,000 comparisons. At `143e3288` it differed in 5,520.
- Old and new code compared on 529 texts, each as LF, CRLF, and BOM: every
  tracked Markdown file, and the cycle records in the last 40 commits. Header
  fields, identifiers, references, and next numbers are equal.
- Every test file in `test/`: 402 of 402 passed, including `packed-install` with
  access to the npm registry. None of them covers a style name that looks like
  an identifier yet.
- `node scripts/check-release.mjs` in a temporary clone with its tags, this
  change, and version `0.16.0`: the upgrade from `v0.15.2` passed for every
  saved state.
- ESLint on `bin lib runtime scripts test docs/scripts docs/src`: no problems.

Limits: a style name that a role repeats in the body of its record is still read
as text there, so an identifier in it counts. Other header fields, such as
`Target Detail`, are also still searched, as in 0.15.2. No handoff message fills
them.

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

- Recovery frame 2 returned two findings of the final review. They reopen
  `DEV-001` and `DEV-002`, and each step names its finding. The approved intent
  is unchanged, so no new approval is needed. `DEV-003` and `DEV-004` still
  hold. The finding about the resume guide belongs to Documenter.
- An earlier recovery frame 3 returned one defect from full verification, twice:
  first a break next to the backticks, then a space after a break. Each reopened
  `DEV-001` only. The approved intent is unchanged, so no new approval is
  needed. No other finished work comes before `TESTING`, so there is no rerun,
  and the frame returns to Tester. Frame 2 still reruns the later phases.
- Reruns for frame 2, through `DOCUMENTING`. The verification report, the
  implementation review, and the documentation record all assessed the runtime
  files that changed. Synchronizer runs after final review under frame 1.
- The current recovery frame 3 returned one finding of the implementation review.
  It reopened `DEV-002` only. The approved intent is unchanged, so no new
  approval is needed. The verification report assessed the runtime files that
  changed, so the rerun is `TESTING`, and the frame then returns to Reviewer.
  Frame 2 still reruns the later phases.
- For Tester: tests for a style name that looks like an identifier, in both
  directions. `check` accepts the record, and still reports a missing or wrong
  reference beside such a name. The same holds for the next number.
- `test/runtime.test.js` covers the corrections of frame 2 at the level of the
  shared functions, and the Tester's two later tests there cover a space after a
  break and a blank line. The tests belong to Tester.
- Documenter still has to correct the open finding about the resume guide and
  recheck the runtime reference against the corrected helper.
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
