<!-- STANDARDS
Artifact: ARCHITECTURE
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
-->

# Technical Design: Carry the Selected User Style Across Handoffs

## Context

The scope asks for one rule that holds at every handoff: the user's saved style
choice goes into the next role's message when that role can use it. This design
uses the scope's terms **saved choice**, **style sentence**, and **own style**.

Facts that shape the design:

- Agents write handoff messages from `PROTOCOL.md` and the JSON of the discovery
  helper, `runtime/invocation.mjs`. No code writes the message.
- `validateState` in `runtime/lib/state.mjs` serves the installer, `check`,
  `cycle.mjs`, `artifact.mjs`, and the helper. A required field would stop every
  upgrade.
- `fieldPairs` returns nothing for a field whose value has no backticks or is
  empty. Today that is safe because a required field with no value is an error.
  For an optional field it would read as "no choice". A test on the current
  parser confirmed this: `` `UserStyle`: tony.md `` and an empty value are both
  accepted and give no value.
- The helper reports `unknown` both for a record that does not exist yet and for
  a damaged one. The scope treats these two cases differently (`AC-008`,
  `AC-012`).
- The text that selects one style can differ by role. `tony.md` in a message can
  mean the file `tony.md` in one role's folder and `tony.md.md` in another's.

## Decision

1. **Save the choice in a new optional field, `Active Work.UserStyle`.** The
   value is `NONE` or the style's file name, such as `tony.md`. A missing field
   means `NONE`. The file name is the only form that means the same style in
   every role's folder, and `check` can reject a value that does not end in
   `.md`. The cost is that `STATE.md` shows `tony.md` where the message and the
   records usually show `tony`.
2. **The helper decides, and the agent writes.** The helper gets one new result,
   `userStyles.handoff`, which says whether to add the sentence, gives its exact
   text, or says why it is left out. Agents then do not have to work out the
   order of the rules themselves, and tests can cover the decision. The helper
   stays read-only.
3. **The full rule lives in one place in the protocol.** A new subsection,
   `### Saved Style Choice` under **User Styles**, says when the choice is
   saved, kept, and cleared. **Next-Role Invocation Options** says how it enters
   the message. Skills and templates refer to these and do not repeat them.
4. **Only a selection counts for the next role, never the field itself.** A role
   must not read `UserStyle` and apply it to its own work. Without this rule,
   deleting the sentence would have no effect (`AC-017`).

## Acceptance Coverage

- `AC-001`, `AC-002`, `AC-003`, `AC-004`, `AC-018`: **When the saved choice
  changes**.
- `AC-005`: **Lifecycle of the field**.
- `AC-006`, `AC-024`: **The `UserStyle` field**.
- `AC-025`: **Release and upgrade**.
- `AC-008`, `AC-009`, `AC-010`, `AC-011`, `AC-012`: **The `handoff` result** and
  **What the agent does with it**.
- `AC-013`: Every message for a next role already goes through **Next-Role
  Invocation Options**. The rule goes there and nowhere else, so all handoff
  kinds and cycle modes get it.
- `AC-014`, `AC-015`: **What the agent does with it**. The `none` status leaves
  the message and its options as they are today.
- `AC-016`, `AC-017`, `AC-019`: **What the receiving role does**.
- `AC-020`: **Text to change**.
- `AC-021`: **Text to change** lists the eval cases. Tester writes them.
- `AC-022`: No architectural impact. Documenter updates `README.md` and `docs/`
  in the documentation phase, from the rules in this design.
- `AC-023`: The build plan touches framework source only.

## Components

- `runtime/lib/state.mjs`: reads and validates `UserStyle`.
- `runtime/lib/invocation.mjs`: computes `userStyles.handoff`.
- `runtime/invocation.mjs`: prints the result in the readable output.
- `PROTOCOL.md`, `protocol/user-decisions.md`, `protocol/expedited.md`: the
  rules agents follow.
- `templates/*/.standards/STATE.md`: start new projects with `UserStyle` set to
  `NONE`.

## Interfaces and Contracts

### The `UserStyle` field

It sits in `Active Work`, next to `PendingVerificationCadence` and before
`BaselineReconciliation`:

```markdown
`UserStyle`: `tony.md`
```

- **Valid values:** `NONE`, or a file name that ends in `.md` and whose part
  before `.md` passes the helper's existing `validStyleId` rule. That rule
  rejects an empty name, `.`, `..`, `NONE`, and any slash, backslash, line
  break, or NUL. Move the function to a module that both files can import, so
  there is one copy.
- **Line breaks:** a formatter may wrap a name that contains a space. Read a
  line break inside the value as one space, as Markdown does, before validating.
- **Missing field:** valid, and read as `NONE`. Nothing writes the field during
  an upgrade.
- **Errors:** `validateState` reports a repeated field, an invalid value, and a
  `UserStyle` label that has no readable value (no backticks, or empty). To find
  the last case, look for the label in the `Active Work` fields after removing
  comments and the other fields' values. A request that mentions `UserStyle` in
  its text is not an error.
- **No active cycle:** when `Id` is `UNSET` or the state is `SIGNED_OFF` or
  `CANCELLED`, any value other than `NONE` is an error, as for
  `PendingVerificationCadence`.
- `parseState` returns the value as `active.userStyle`, with `NONE` for a
  missing field.

`check` cannot know whether a style file exists for some role, and does not try.

### When the saved choice changes

An **open selection** is an explicit choice that the user does not limit to one
role, such as `Use user style tony.` A **limited selection** names one role or
says "only for this role". A style given with a standalone Documenter request is
always limited to Documenter.

- **Open selection:** the role finds the one matching file in its own folder,
  applies the style as today, and saves that file's name in `UserStyle`. Any
  invoked workflow role does this while a cycle is active, even when another
  role owns the current state. It saves before its own work continues.
- **Open `NONE`:** set `UserStyle` to `NONE`, and clear the role's own style if
  it is not locked.
- **Locked Developer style:** Developer keeps the locked style, says so, and
  still saves the open selection or open `NONE` for later roles.
- **No matching file:** the role stops and asks, as today, and leaves
  `UserStyle` unchanged. If the user keeps the name for the cycle, save it as
  typed, adding `.md` when it is missing.
- **Limited selection:** never changes `UserStyle`. It is kept where it is kept
  today.
- **Everything else** leaves the field unchanged: help, Navigator, reloading a
  style from a record, a style file that exists, and a deleted style sentence.

### Lifecycle of the field

- **Start of a cycle:** set it to `NONE`, or to an open selection from the
  instruction that starts the cycle. An open selection made earlier in the same
  conversation while no cycle was active also counts, because there was nowhere
  to save it. A choice from the previous cycle does not count.
- **Blocked start:** keep the style in the `PendingCycleRequest` text and say
  whether it is for the cycle or for one role. When the cycle starts, move a
  choice for the cycle to `UserStyle` and leave it out of `Active Work.Request`.
- **During the cycle:** failure, recovery, rework, checkpoint, promotion, and
  completion-policy change all preserve it.
- **Sign-off and retained cancellation:** set it to `NONE`. If the field is
  missing, leave it missing. A greenfield cancellation resets `STATE.md` from
  the template, which already has `NONE`.

### The `handoff` result

The helper adds this object for the role it was asked about:

```json
{
  "status": "add",
  "saved": "tony.md",
  "sentence": "Use user style tony.",
  "reason": null
}
```

`saved` is the saved choice, or null. `sentence` is set only for `add`. `reason`
is set for `kept`, `unavailable`, and `unknown`. Use the first row that matches:

| Order | Condition                                                                                                         | `status`      |
| ----- | ----------------------------------------------------------------------------------------------------------------- | ------------- |
| 1     | No `STATE.md`, no active cycle, or no saved choice                                                                | `none`        |
| 2     | `STATE.md` exists and cannot be read or is invalid                                                                | `unknown`     |
| 3     | The role keeps a record, the record exists, and its style or lock cannot be read; or the review kind is not known | `unknown`     |
| 4     | The record's style is locked, including `NONE`, or is a style other than `NONE`                                   | `kept`        |
| 5     | The role's style folder cannot be fully read                                                                      | `unknown`     |
| 6     | The folder has no file with the saved name, or that file has no usable `selector`                                 | `unavailable` |
| 7     | Otherwise                                                                                                         | `add`         |

- **A record that does not exist** passes rows 3 and 4: the role has not
  started, so it has no own style and no lock. This holds only when nothing
  exists at the record's fixed path. For Developer, `Active Work.Development`
  must also be `NONE`; a path there with no file is a lost plan, which is
  `unknown`.
- **An own style whose file is missing** is still `kept`. The existing rules for
  a missing selected file apply when the role starts.
- **Row 6** compares the saved file name with the option's file name exactly. It
  does not use the looser matching for typed names. The sentence then uses that
  option's existing `selector`, which is the form the next role accepts.
- **Nothing else in the output changes.** `savedValue`, `selected`, `locked`,
  `options`, `complete`, and `diagnostics` keep today's values, including
  `unknown` for a record that does not exist. The new result adds no diagnostic.
- The readable output prints one line for the result, and none for `none`.

### What the agent does with it

The agent that persists the transition runs the helper for the next role, as
today, and then:

1. **Checks for a limited selection first.** The helper cannot read free text.
   If the next role has no record yet, look in `Active Work.Request` and the
   current conversation for a style that the user limited to that role. If there
   is one, leave the sentence out and name that style as the one the role keeps.
   If the role has a record, the record decides.
2. **`add`:** put `sentence` at the very end of the copyable message, on the
   same line, after one space. The rest of the message stays word for word as it
   is today, including the separate-chat instruction and review kind.
3. **`kept`, `unavailable`, `unknown`:** leave the sentence out and add one
   short note beside the message. It names the style the role keeps, or says
   that the role has no usable style with that name, or that the style could not
   be verified. For `kept`, the kept style is in `savedValue` and the lock in
   `locked`.
4. **`none`:** write the message and options exactly as today.

If the helper cannot run, leave the sentence out. With a saved choice, say that
the style could not be verified. The other options still appear beside the
message in every case. Navigator gets no handoff message, so its result is
ignored, and help ignores the result for every role.

### What the receiving role does

- A style sentence in its invocation is the user's explicit open selection,
  whoever sends the message. The role applies and records it under its existing
  rules. An unchanged sentence resolves to the same file, so saving it again
  changes nothing. A changed name becomes the new saved choice.
- With no sentence, the role has no new selection. It does not look at
  `UserStyle`, and does not mention it.
- **Two roles in one instruction:** when the second role continues at once and
  no message is written, the agent runs the same helper check and the same check
  for a limited selection. It treats `add` as if the user had typed the
  sentence. For any other status it uses only the style the role already keeps.
  A missing style does not stop the work in this case.

## Data and Control Flow

Example with `tony.md` in the Scoper, Architect, and Tester folders only:

1. The user tells Scoper `Use user style tony.` Scoper applies it and saves
   `UserStyle: tony.md`.
2. Scoper hands off. The helper returns `add` for Architect, and the message
   ends with `Use user style tony.`
3. Architect hands off. The helper returns `unavailable` for Developer. The
   message has no sentence, a note says why, and the field stays `tony.md`.
4. Developer's plan is approved with `NONE`, which locks it.
5. Developer hands off. The helper returns `add` for Tester.
6. Tester sends a failure back. The helper returns `kept` for Developer, because
   its style is locked.
7. The user signs off, and the field becomes `NONE`.

## Text to Change

Developer changes the framework source:

| File                                                    | Change                                                                                                                                                                                                                                                                            |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PROTOCOL.md`, **User Styles**                          | Add `### Saved Style Choice`. State that a style sentence is an explicit selection. Keep the rule that a role never infers a style. Limit "names it again" to resuming the same role in a new chat with no style sentence.                                                        |
| `PROTOCOL.md`, **Next-Role Invocation Options**         | Replace the sentence that forbids carrying a style and the rule that a conversation-only role's style must be in the current conversation. Say that the style sentence is the only addition to the base message. Apply the `handoff` result when a first plan does not exist yet. |
| `PROTOCOL.md`, **Handoff Rules** 7                      | Point to the rule for two roles in one instruction.                                                                                                                                                                                                                               |
| `PROTOCOL.md`, **Role Invocation Help**                 | Say that help ignores the `handoff` result.                                                                                                                                                                                                                                       |
| `PROTOCOL.md`, state sections                           | Add `UserStyle` to the `STATE.md` example, the **Active Work** field list (as the one optional field), **State-update rules**, and the list of allowed coordination updates under **Project context lifecycle**.                                                                  |
| `protocol/user-decisions.md`                            | **Standalone Documenter entry**, **Start a cycle**, **Change completion policy**, **Sign off**, and **Cancel an active cycle**: apply **Lifecycle of the field**.                                                                                                                 |
| `protocol/expedited.md`                                 | **Expedited Promotion** step 3 preserves the saved choice.                                                                                                                                                                                                                        |
| `skills/*/SKILL.md`                                     | In each style paragraph, refer to **Saved Style Choice**. Scoper, Architect, and Auditor limit "names it again" as above. Navigator says that its choice is never saved for the cycle. Developer says that a locked style does not stop it from saving the choice for others.     |
| `skills/*/template.md` for the five record roles        | `User Style` comes from an explicit selection, which includes a style sentence, and never from `Active Work.UserStyle`.                                                                                                                                                           |
| `runtime/schemas/invocation-metadata.md`                | Document `userStyles.handoff` in the output contract. The source metadata schema does not change.                                                                                                                                                                                 |
| `templates/{greenfield,brownfield}/.standards/STATE.md` | Add `UserStyle` with `NONE`.                                                                                                                                                                                                                                                      |

Tester owns the automated tests, the upgrade fixture, and the eval cases in
`skills/*/evals/evals.json`. The eval cases must cover at least:

- a style selected in Scoper is saved and appears in the Architect message;
- a role without the style gets no sentence, a note is given, and the choice
  stays saved;
- a later role that has the style gets the sentence again;
- a failure handoff to Developer keeps its locked style;
- no selection gives today's message;
- a role whose message has no sentence does not apply the saved choice.

Existing cases stay valid. Tester 39 and Scoper 24 already match these rules.

## Release and Upgrade

- Do not change the version in `package.json`. release-please sets it from the
  commits. Use `feat` with no breaking-change mark, which gives a minor release.
- Leave the six existing upgrade fixtures without `UserStyle`. They are the
  evidence that older states still work, with and without an active cycle.
- Add one fixture with an active cycle and a saved choice, so later releases are
  tested against it. Update the fixture list in `test/state.test.js` and say in
  the fixtures' `README.md` that the older ones must stay without the field.
- `pnpm run check:release` skips itself on this branch because the version has
  not changed. Evidence for `AC-025` needs a temporary clone with its tags and
  the version set to `0.16.0`, checked against `v0.15.2`. The existing test in
  `test/release.test.js` compares this checkout with itself, so it is not
  enough.

## Technical Acceptance Criteria

- `AC-006`: `validateState` accepts a missing field, `NONE`, and a valid file
  name. It rejects a repeated field, a value without `.md`, a value with a path,
  an empty value, a value without backticks, and any value other than `NONE`
  when no cycle is active.
- `AC-006`: The text `UserStyle` inside another field's value or a comment does
  not cause an error.
- `AC-008`, `AC-009`, `AC-010`, `AC-011`, `AC-012`: Each row of the `handoff`
  table gives its status, for a role with a record and for one without. A record
  that does not exist gives `add`, and a damaged one gives `unknown`.
- `AC-008`: With both `tony.md` and `tony.md.md` in the next role's folder, the
  sentence selects the file whose name was saved.
- `AC-010`: For Reviewer, only the report of the current review kind counts.
- `AC-015`: With no saved choice, `handoff` is `none` even when the next role's
  record is damaged, and every other part of the helper's output is the same as
  before.
- `AC-003`: Running the helper changes no file.
- `AC-020`: No framework source still forbids carrying the saved choice, or
  tells the user to name it again for each role.
- `AC-024`, `AC-025`: The upgrade check from `v0.15.2` passes with a minor
  version, and `STATE.md` is byte for byte the same after the upgrade.

## Build Plan

1. **State field.** `MODIFY` `runtime/lib/state.mjs` and both
   `templates/*/.standards/STATE.md`. Move `validStyleId` to a shared module
   (`CANDIDATE`: `runtime/lib/core.mjs`).
2. **Helper result.** `MODIFY` `runtime/lib/invocation.mjs`,
   `runtime/invocation.mjs`, and `runtime/schemas/invocation-metadata.md`. This
   needs step 1.
3. **Protocol.** `MODIFY` `PROTOCOL.md`, `protocol/user-decisions.md`, and
   `protocol/expedited.md`. This needs the names from steps 1 and 2.
4. **Skills and templates.** `MODIFY` the nine `skills/*/SKILL.md` files and the
   `template.md` files of Developer, Tester, Reviewer, Documenter, and
   Synchronizer. This needs the section name from step 3.

Steps 3 and 4 must be released together, because skills refer to the new
section. Do not edit `.standards/`, `.claude/skills/`, or `.agents/skills/` as
part of the change. `docs/` reference pages are generated from source.

## Risks and Follow-up

- **What stops working:** nothing that works in 0.15.2. A `STATE.md` without the
  field stays valid, and existing helper output keeps its values.
- **Agents still write the message.** The helper fixes the decision and the
  exact sentence. Placing the sentence, writing the note, and checking for a
  limited selection remain agent behavior, so they need sample handoffs and
  evals as evidence.
- **A limited selection for a later role can be lost.** If the user tells Scoper
  "use alice only for Developer" in the middle of a cycle, no record holds it
  once the conversation changes. That is already so today, and the scope keeps
  it. With this change, Developer's message could then carry the choice for the
  cycle instead. The user sees the sentence and can edit it.
- **`PROTOCOL.md` gets longer,** and every role reads all of it. Keep the new
  subsection short and do not repeat its rules elsewhere.

## Alternatives

- **Save the name as the user typed it:** simpler to read, and the same text can
  mean different files in different roles.
- **Make the field required, like `PendingVerificationCadence`:** simpler to
  validate, and it would stop existing projects from upgrading in a minor
  release.
- **Describe the decision only in the protocol:** no code change, and agents
  could not tell a record that does not exist from a damaged one in the helper's
  output.
- **Let the helper write the whole message:** more reliable text, and a much
  larger change than the scope asks for.
