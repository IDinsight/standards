<!-- STANDARDS
Artifact: SCOPE
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
-->

# Carry the Selected User Style Across Handoffs

## Goal

A user who selects a user style names it once per cycle, not once per role. The
framework saves the choice in `STATE.md`, and the copyable handoff message for
the next role ends with `Use user style <name>.` when that role can use the
style. The user still sees the sentence before sending the message and can edit
or delete it.

Source: <https://github.com/IDinsight/standards/issues/112>.

## Terms

- **Saved choice**: the user's latest explicit style choice for the active
  cycle, held in `STATE.md`. It is either one style name or no choice.
- **Style sentence**: `Use user style <name>.` at the end of the handoff
  message.
- **Own style**: a style already kept for the next role in this cycle, either in
  that role's record or as a choice that the user made for that role only. For
  Reviewer, each review kind has its own report, and only the matching one
  counts.

## Constraints

- The rule rests on the saved choice, not on the user sending the message. It
  must still hold if roles later open the next session themselves (issue 111).
- No style is ever inferred from identity, from the files that exist, or from a
  style that another role's record holds.
- Existing limits stay in force: a style file belongs to one role, Developer
  locks its style (including `NONE`) at first plan approval, Navigator saves
  nothing, and a help request changes nothing.
- No backwards compatibility is kept, with one exception that the user asked
  for: a `STATE.md` without the new field means that no style is chosen, so
  existing projects can still upgrade.
- The change ships as a minor release, so it must meet the project's existing
  rules for a release that is not major.
- The framework source is `PROTOCOL.md`, `protocol/`, `runtime/`, `skills/`, and
  `templates/`. The copies in `.standards/`, `.claude/skills/`, and
  `.agents/skills/` are this branch's installation. This cycle runs on them, so
  its own handoffs follow the current rules.

## Non-goals

- Roles that start the next session on their own (issue 111).
- A default style for a project or for more than one cycle.
- Carrying any option other than the user style, such as a collaboration mode.
- Changing what happens when the user resumes the same role in a new chat. Roles
  that keep no style record still need the style named again.
- Changing how a role responds when the user names a style that the role does
  not have. It still stops and asks.
- Unlocking or changing Developer's style after plan approval.
- Running the paid role evals, or updating the eval harness and fixtures, which
  are kept outside the repository.

## Work

### 1. Save the user's choice for the cycle

**Intent:** Some roles keep no style record, and Tester and Reviewer start in
fresh chats, so the choice must be saved where every role can read it.

**Done when:**

- `AC-001`: When the user explicitly selects a style in any workflow role, or in
  the instruction that starts a cycle, `STATE.md` holds that style as the saved
  choice. A later explicit selection replaces it.
- `AC-002`: `Use user style NONE` clears the saved choice. This also holds while
  Developer's style is locked, and the locked style does not change.
- `AC-003`: Nothing else sets, changes, or clears the saved choice during a
  cycle. A help request, a choice made in Navigator, a style file that exists, a
  style held in a role's record, and a deleted style sentence all leave it
  unchanged.
- `AC-004`: A style that the user limits to one role, including one given with a
  standalone Documenter request, does not become the saved choice. It is kept
  and applied as it is today.
- `AC-005`: The saved choice lasts through failure, recovery, rework, and
  promotion in the same cycle. Sign-off and cancellation clear it, and a new
  cycle starts with no choice unless the user names a style when starting it.
- `AC-006`: The framework's state check accepts a valid saved choice and reports
  one that is malformed, repeated, or present when no cycle is active.
- `AC-024`: A project that the previous release installed upgrades with its
  `STATE.md` unchanged, with or without an active cycle. The missing field
  passes the state check and means that there is no saved choice. A style
  selected after the upgrade is saved normally.
- `AC-025`: The project's release check passes for this change with a minor
  version number, and the saved states that it upgrades include ones without the
  new field.

**Depends on:** None.

### 2. Put the choice in the handoff message

**Intent:** The user should not have to type the style again, and should see
exactly what the next role will be told.

**Done when:**

- `AC-008`: With a saved choice, the message ends with the style sentence when
  the next role has a selectable style with that name and has no own style. The
  name is written in a form that the next role accepts. This includes the first
  handoff to a role that has no record yet, such as Architect to Developer.
- `AC-009`: When the next role has no selectable style with that name, the
  message has no style sentence, a brief note beside it says why, and the saved
  choice stays. The sentence returns at the next handoff to a role that has the
  style.
- `AC-010`: When the next role has its own style, or Developer's style is locked
  (including locked as `NONE`), the message has no style sentence, that role's
  style is unchanged, and a brief note says which style the role keeps.
- `AC-011`: An unlocked `NONE` in the next role's record does not count as an
  own style, so the style sentence is added.
- `AC-012`: When the next role's styles or its own style cannot be established,
  for example because its record is damaged, the message has no style sentence
  and a brief note says that the style could not be verified. A record that does
  not exist because the role has not started yet is not such a case.
- `AC-013`: The same rules apply to every handoff that gives the user a message
  for the next role: forward, failure, recovery, rework, checkpoint, promotion,
  and completion-policy change, in standard, expedited, and documentation
  cycles.
- `AC-014`: The style sentence is the only change to the copyable message. The
  client syntax, recovery wording, separate-chat instruction, and review kind
  stay the same, and the other options still appear beside the message.
- `AC-015`: With no saved choice, the message and the options beside it are the
  same as before this change.

**Depends on:** Work item 1.

### 3. Honor the choice in the next role

**Intent:** The sentence must have the same effect as one that the user typed,
and deleting it must have an effect too.

**Done when:**

- `AC-016`: The next role treats the style sentence as the user's explicit
  selection for that role, whoever sends the message, and applies and records it
  under the existing rules for that role.
- `AC-017`: When the user deletes the style sentence, the next role does not
  take a style from the saved choice, and the saved choice stays for later
  handoffs.
- `AC-018`: When the user changes the name in the style sentence, the new name
  is the next role's selection and becomes the saved choice.
- `AC-019`: When one user instruction invokes two roles, so that no message is
  given between them, the second role uses the style that the message would have
  carried and does not use one that the message would have left out.

**Depends on:** Work items 1 and 2.

### 4. Make the instructions and documentation agree

**Intent:** Agents follow the written rules, and several files state the current
ban. A rule left behind in one of them would undo the change.

**Done when:**

- `AC-020`: The protocol, its chapters, the role skills, the record templates,
  and the runtime reference in the framework source state the new rules, and
  none still forbids carrying the saved choice or says that the user must name
  it again for each role.
- `AC-021`: The role evals include cases for the three outcomes in the request:
  a style selected in Scoper appears for Architect, is skipped for a role
  without it, and returns for a later role; a locked Developer style is kept;
  and no selection leaves the message unchanged. No existing case contradicts
  the new rules.
- `AC-022`: The user documentation, including `README.md`, explains when the
  style is carried, when it is left out, how to change, remove, or clear it, and
  when it is cleared automatically. No page still describes the old behavior.
- `AC-023`: The change does not edit this branch's installed framework files in
  `.standards/`, `.claude/skills/`, and `.agents/skills/`. Workflow state,
  project context, and cycle records are not part of this limit.

**Depends on:** Work items 1 to 3.

## Retired Acceptance Identifiers

- `AC-007`: Retired because it covered only projects upgraded in the middle of a
  cycle. Replaced by `AC-024`.

## Assumptions

- The saved choice follows the user's latest explicit request even when
  Developer's lock stops Developer from using it. Developer keeps its locked
  style and says so, and later roles get the new choice.
- When the user names a style that the current role does not have, the role
  stops and asks, as it does today. The name becomes the saved choice only if
  the user's answer keeps it for the cycle.
- The wording of a handoff message is agent behavior, and no automated test
  covers it. Evidence for work items 2 and 3 therefore comes from the written
  rules, the output that agents base the message on, and sample handoffs, not
  only from automated tests.
