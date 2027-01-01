---
title: Runtime Files
description:
  Look up the files that store workflow rules, progress, and cycle records.
---

The installed STANDARDS files and settings are its **runtime**. Files under
`.standards/` hold the workflow rules, saved progress, and the cycle records in
`.standards/docs/`, such as plans and reports. Tests and project documentation
live elsewhere, and so does [project memory](../../guides/project-memory/), in
`standards-memory/`. The agent updates workflow records as it works; you do not
need to maintain them by hand. Editing them by hand is not supported, except to
resolve a merge conflict (see [Branches and merges](#branches-and-merges)). If
you edit them anyway, you are responsible for the result.

This page describes the required layout installed by the CLI. See
[Installation and Setup](../../getting-started/installation/).

## Files at a glance

| File                             | Purpose                                                                                            |
| -------------------------------- | -------------------------------------------------------------------------------------------------- |
| `.standards/bin/`                | Tools the agent runs; see [Runtime tools](#runtime-tools).                                         |
| `.standards/CONTEXT.md`          | Auditor's record of the existing project, created when an audit runs.                              |
| `.standards/docs/`               | Cycle records the roles create; see [Plans, reports, and Navigator](#plans-reports-and-navigator). |
| `.standards/INSTALLATION.json`   | Client settings and paths created by the installer.                                                |
| `.standards/MODE.md`             | The project's greenfield or brownfield mode.                                                       |
| `.standards/project-references/` | Optional team knowledge you add for a role; see [Project references](#project-references).         |
| `.standards/PROTOCOL.md`         | Shared workflow rules, aligned with the installed skills.                                          |
| `.standards/protocol/`           | Protocol chapters the agent reads only when a situation calls for them.                            |
| `.standards/STATE.md`            | Current workflow step, request, handoff, and recovery.                                             |
| `.standards/user-styles/`        | Optional personal styles you add for a role; see [User styles](#user-styles).                      |
| `.standards/VERSION.json`        | Installed framework version and upgrade compatibility check.                                       |

## Runtime tools

`.standards/bin/` contains small Node.js tools. Agents use them instead of doing
these steps by hand, and you can run them too:

| Command                                                   | What it does                                                                  |
| --------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `node .standards/bin/cycle.mjs new --request "<request>"` | Prints a new, unused cycle ID. It changes nothing.                            |
| `node .standards/bin/artifact.mjs init <TYPE>`            | Creates one of the active cycle's records at the right path, with its marker. |
| `node .standards/bin/id.mjs next <prefix> <file>`         | Prints the next free number in a record, such as `AC-004` or `F-002`.         |
| `node .standards/bin/check.mjs`                           | Checks the workflow files and the active cycle's records. It changes nothing. |
| `node .standards/bin/memory.mjs new --title "<title>"`    | Creates or finds the project memory file to write in, and prints its path.    |

Each role runs `check` before it starts and before it hands off. It fixes
problems in its own work and passes others to the responsible role; if no role
can fix a problem, it stops and tells you. With the
[stop hook](../../getting-started/installation/#hooks) installed, the check also
runs when the agent finishes a turn. `check` finds mechanical problems, such as
a cycle ID not in the form `cycle.mjs` generates, a broken marker, or a
requirement that no finished report accounts for. It does not judge the quality
of the work. See the [tool rules](../protocol/#runtime-tools-and-hooks).

`memory.mjs` never overwrites a file. During a cycle it prints the path of that
cycle's entry, and otherwise it creates a new note. Two options change that:

- `--cycle <cycle ID>` selects the entry of a past cycle.
- `--note` always creates a new note. Agents use it for
  [memory from existing files](../../guides/project-memory/#save-decisions-from-existing-files).

Before it writes, `memory.mjs` checks `STATE.md` and `MODE.md`, because they
show whether a cycle is active. It writes nothing in these cases, and the agent
tells you what was not saved:

- One of the two files is missing, is invalid, or has an unresolved merge
  conflict, or the two contradict each other.
- `standards-memory/` exists without the `README.md` that marks it as project
  memory.
- The cycle's entry exists, but it is not clear that it belongs to that cycle.
- A file or folder that it needs in `standards-memory/` is a link.

The tool does not check the other files in `.standards/`. For example, it still
creates a note when `CONTEXT.md` has a merge conflict. `check` reports that
conflict, and a workflow role that finds one stops and asks you to resolve it.
If you run `memory.mjs` yourself, run `check` first.

### File size limit

Keep each workflow file at or below 4 MiB. The same limit applies in three
places:

- **The check.** `check` requires a regular file for each named record. When it
  looks for other records, it skips Markdown files with no workflow marker and
  reports oversized candidate records in its notes.
- **Entry numbers.** `id next` reads a regular file inside the project and
  applies the limit to both its current and last-committed versions.
- **Role help and handoffs.** To list a role's options and your saved choices,
  an agent runs a discovery tool that reads the installed skill files,
  `STATE.md`, and the role's record. It reads a file of up to 4 MiB in full. If
  a file is larger, the tool reports it instead of reading part of it, and the
  agent tells you which choices it could not verify.

## Workflow state

`STATE.md` is saved with the project so another chat can resume from the
recorded work instead of relying on chat history.

| Field or section          | What it stores                                                                |
| ------------------------- | ----------------------------------------------------------------------------- |
| `WorkflowState`           | The current step or an ended cycle's state.                                   |
| `CycleMode`               | `STANDARD`, `EXPEDITED`, `DOCUMENTATION`, or `UNSET` when no cycle is active. |
| `PendingCycleMode`        | An explicit preference for the next cycle, or `UNSET`.                        |
| `PendingCycleRequest`     | A next-cycle request blocked by a user decision, or `UNSET`.                  |
| `PendingCycleBlockedOn`   | That unresolved decision, or `NONE`.                                          |
| `Active Work`             | The cycle ID, request, document paths, and unresolved questions.              |
| `Handoff`                 | The latest transition's kind, starting state, failure type, and reason.       |
| `Recovery`                | Corrections and return instructions, with the newest frame active.            |
| `Outstanding Obligations` | Unfinished corrections preserved when promotion changes the route.            |

`Active Work` also stores the reason for promotion, any temporary audit target,
and changes left by cancelled cycles that Auditor must check.

`Active Work.CompletionPolicy` is required. It is `NONE` before a cycle starts
and during expedited or documentation work. A standard cycle uses
`FULL_DELIVERABLE` by default or `IMPLEMENTATION_REVIEWED` when you explicitly
choose the shorter finish. Sign-off and retained cancellation keep that value as
history; a new cycle chooses it afresh. Installation and reset initialize it to
`NONE`.

The checker uses the policy to determine which completed records are required
before sign-off readiness. It still checks any existing records from omitted
phases. For the shorter policy, it also requires an `ELIGIBLE` assessment in the
implementation review report. Reviewer judges whether the evidence is sufficient
and still applies; the tool checks the saved format and required fields. See
[Finishing After Implementation Review](../../guides/finishing-after-implementation-review/).

`Handoff.Kind: COMPLETION_CHANGE` records either a return from Documenter to
implementation Reviewer to assess the shorter finish, or a withdrawal from
sign-off readiness back to Documenter. A policy change that keeps the same state
preserves the previous handoff, including checkpoints. The
[policy-change rules](../protocol/#change-completion-policy) define when these
actions are allowed.

The pending request and question are a pair: the request is `UNSET` exactly when
the question is `NONE`. A question about the next cycle belongs there, not in
the current or previous cycle's `Active Work.BlockedOn`.

`Active Work.PendingVerificationCadence` holds an explicit cadence request for
this cycle: `INCREMENTAL`, `AFTER_IMPLEMENTATION`, or `NONE`. The effective
cadence and current increment belong to the development plan. Developer applies
the request at the
[safe switching boundary](../../guides/working-with-developer/#switch-cadence-during-a-cycle);
it never carries into a new cycle.

`Active Work.UserStyle` holds the user style you chose for the cycle, as a
filename such as `tony.md`, or `NONE`. The field is optional, and a missing
field means `NONE`. It must be `NONE` when no cycle is active. See
[Name a style once per cycle](#name-a-style-once-per-cycle).

On installation, the ID and request are `UNSET`. Before workflow work begins,
the agent checks the cycle mode and generates an ID. Document paths use `NONE`
until the responsible roles create the files. In expedited work, scope and
design paths stay `NONE` unless the cycle moves to the standard workflow.

After sign-off or retained cancellation, cycle mode returns to `UNSET` and
`Active Work` keeps the last cycle's record without your style choice. A new
request starts a new cycle. See the
[full state format](../protocol/#persisted-workflow-state) and
[Starting a Cycle](../../guides/starting-a-cycle/).

## Cycle identity

Every cycle gets a new ID. When a cycle starts, the agent runs
`node .standards/bin/cycle.mjs new --request "<request>"`. The tool builds an ID
from the request, the UTC time, and eight random hex digits, such as
`add-user-search-20260927T190146Z-7bef0f04`. It checks that no existing document
path or cycle marker uses the ID and prints it without changing any file. Only
then does the agent save the ID in `Active Work` and start the cycle. The tool
refuses while another cycle is active, or when `STATE.md` is invalid or has a
merge conflict. If a later setup step fails, the agent runs the tool again for
the next attempt; an unused ID needs no cleanup.

No one writes a cycle ID by hand or reuses one. `check` reports an
`Active Work.Id` that is not in the generated form, a `BaselineReconciliation`
source that is not a cycle ID, and an active cycle that uses the ID of a cycle
the last commit ended in `SIGNED_OFF` or `CANCELLED`. A finished cycle is never
reopened; new work gets a new ID. See the [ID rules](../protocol/#cycle-ids).

## Branches and merges

Commit `.standards/` like your other project files. `STATE.md` belongs to the
branch it is committed on, and each branch can carry one active cycle, so anyone
who checks out a branch continues its workflow where it was left.

- To start over on a branch, including one created from a branch with an active
  cycle, cancel the cycle or run
  [`standards reset`](../../getting-started/installation/#reset-the-workflow).
- If your main branch has STANDARDS installed, run `standards reset` on the
  branch before merging. The main branch then keeps a fresh installation instead
  of one branch's workflow state, Auditor context, and cycle records. The reset
  also chooses the project mode from the project's contents, so `MODE.md` stays
  accurate. Files in `standards-memory/` stay, and the entries that you
  committed merge with the branch.
- If STANDARDS was installed only on the feature branch, you can
  [uninstall it](../../getting-started/installation/#uninstall-from-a-project)
  before merging into a main branch without STANDARDS. Save any records you need
  first; uninstall removes the entire `.standards/` directory.

If you merge two branches that both changed `.standards/` without a reset, git
usually reports a merge conflict in `STATE.md`. Resolving it is your job, and it
is the one time you edit that file by hand: keep exactly one cycle. STANDARDS
stops tracking the other cycle. Its records under `.standards/docs/` stay, and
what to do with them is up to you.

If an agent finds unresolved conflict markers in `.standards/`, it stops and
asks you to resolve them; it never picks a side. See the
[merge rules](../protocol/#branches-and-merges).

## Outstanding baseline reconciliation

`Active Work.BaselineReconciliation` tracks changes left by cancelled cycles
whose status Auditor still needs to establish. It is separate from
`Outstanding Obligations`, which tracks specific defects to fix.

The agent records `NONE` when no cancelled cycles need checking. Otherwise, each
entry records a cancelled cycle's exact ID and request:

```markdown
`BaselineReconciliation`:

- `SourceCycle`: `change-invoice-cache-invalidation-20260923T141500Z-5d2e8b17`
  `Request`: `Change invoice-cache invalidation behavior.`
- `SourceCycle`: `add-internal-notes-to-admin-records-20260924T093000Z-c81f4a06`
  `Request`: `Add internal notes to admin records.`
```

The agent keeps the list through handoffs, corrections, rework, and
cancellation, adding each new cycle once. Auditor sets it to `NONE` after
checking every listed cycle. A handoff summary cannot replace the list. Invalid
entries block work that depends on it.

See [when this check is needed](../../guides/cancelling-and-new-cycles/) and
[the exact format](../protocol/#baseline-reconciliation-format).

## Project context

Auditor writes `CONTEXT.md` with relevant existing behavior, tools, commands,
constraints, and evidence. The installer preserves existing context and does not
invent audit results.

Expedited work can consult earlier context, but that does not make it current
for the new cycle. After promotion, Auditor distinguishes changes made during
the cycle from the project as it existed beforehand. See
[Auditor](../../roles/auditor/#promotion-and-cancellation-audits).

## User styles

A user style is a Markdown file of your personal preferences for one role, such
as how you like docstrings or test names written. Add it at
`.standards/user-styles/<role>/<name>.md`, where `<role>` is the role's skill
name, such as `developer` or `tester`. STANDARDS ships none; see
[Writing User Styles](../../guides/writing-user-styles/) for an example for each
role.

A role uses a style only when you select it by name, for example:

```text
Codex:       $documenter Use user style tony.
Claude Code: /documenter Use user style tony.
```

Only Markdown files directly inside the role's folder are available. In the
example above, you can type `tony` or `tony.md` to select
`.standards/user-styles/documenter/tony.md` as long as the name matches just one
file. If the folder contains both `tony.md` and `tony.md.md`, typing `tony.md`
matches both files. Use `tony` for the first file and `tony.md.md` for the
second. `NONE` means no style.

[Ask the role for help](../../roles/overview/#ask-a-role-for-help) to see which
names you can use. If both the short name and the full filename are ambiguous,
rename one of the files before selecting the style. Roles that save styles in a
record also need a name they can write there. For example, they can't save a
name containing `|`.

A role never picks a style based on who you are, which files exist, or what
another role uses. If the name you give matches no file or more than one, the
role asks you to choose again or clear the selection.

A style covers discretionary choices only. The role's universal style guidance
comes first when it has one, then your style, then the role's other style files.
A style never overrides the protocol, role ownership, the agreed requirements
and design, the required shape of a record, project instructions,
repository-enforced tooling, or correctness.

Developer, Tester, Reviewer, Documenter, and Synchronizer save your choice as
`User Style` in their record and reload it when they resume. Scoper, Architect,
Auditor, and Navigator have no record for it, so the choice lasts for the
current chat. You can change or clear a choice at any time, except that
Developer locks its choice when you first approve its plan.

### Name a style once per cycle

To choose a style for the cycle, tell a workflow role which style to use.

```text
Use user style tony.
```

When a cycle starts, the agent saves your latest choice for that cycle in
`STATE.md`. You can make that choice in the starting request, in a saved pending
request, or earlier in the same chat with a workflow role while no cycle was
active. Without a choice, the cycle starts with `NONE`. The previous cycle's
style never carries over.

A style you limit to one role leaves your choice for the cycle unchanged. A
style in a
[standalone documentation request](../../guides/updating-documentation/) applies
only to Documenter. Asking for help or choosing a style in Navigator never
changes your choice for the cycle.

The agent looks for the saved filename in the next role's folder. For example,
if `STATE.md` lists `tony.md`, a folder containing only `tony.md.md` has no
match. If the next role can use the file, the handoff message ends with
`Use user style <name>.` The name identifies just that file in the next role's
folder.

When the agent omits the sentence, it gives one of the following reasons.

- The file is missing or the next role can't select it.
- The next role already has a style in its record, or you chose a style
  specifically for that role.
- The next role is Developer and its choice is locked, even if you approved the
  plan with no style.
- The agent can't verify the next role's styles or record.

Your choice stays saved for later handoffs. A role with an unlocked `NONE` can
still receive the style you chose for the cycle.

You can change what happens at any point in the cycle:

| To                             | Do this                                                                                                                                              |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Use another style from now on  | Change the name in the message before you send it, or tell the current role `Use user style <name>.`                                                 |
| Skip the style for one handoff | Delete the sentence from the message. Your choice stays saved for later roles.                                                                       |
| Use a style for one role only  | Say so, for example `Use user style alice for Architect only.` Your choice for the cycle doesn't change.                                             |
| Clear the cycle's style        | Say `Use user style NONE.` This clears your choice for the cycle. It also clears the current role's own style, except Developer's once it is locked. |

If you choose a style for just one role in a starting or pending request, the
agent saves that choice with the request. If you made the choice only in the
current chat, repeat it with the same limit when you invoke the role in a new
chat, for example `Use user style alice for Architect only.`

If the current role asks you to choose again because the name matches no file or
more than one, you can tell it to keep the name for later handoffs.

A role never applies the cycle's style on its own. If you write the message
yourself, include `Use user style <name>.` to select it. The same applies when
you resume Scoper, Architect, or Auditor in a new chat and the handoff doesn't
name the style you want. Without a limit to one role, that sentence also sets
your choice for the cycle. See
[Keep a user style in a new chat](../../guides/resuming-work/#keep-a-user-style-in-a-new-chat).

If you invoke two roles in one instruction and the second starts right away in
the same chat, there's no message to copy. The second role uses your choice for
the cycle only if the message would have included it. Otherwise, it keeps its
own style, if any.

When Tester or Reviewer needs a
[separate chat](../../concepts/states-and-handoffs/#independent-assessment-chats),
you still get a handoff message with instructions for that chat. The same style
rules apply. For example, even if you invoke Developer and Tester together,
Tester can't assess the code in the chat where Developer wrote it.

If you change your choice for the cycle after Developer's style is locked,
Developer keeps its style. The agent saves your new choice for later roles.

Sign-off, cancellation, and `standards reset` clear your choice for the cycle.
Install and reset keep your style files. Uninstall deletes them with
`.standards/`, and its preview warns how many it will delete. See the
[style rules](../protocol/#user-styles).

## Project references

A project reference is a Markdown file of your team's knowledge for one role,
such as the conventions for an internal service or how your tests fake calls to
an AI model. Add it at `.standards/project-references/<role>/<name>.md`, where
`<role>` is the role's skill name, such as `developer` or `tester`, and commit
it so everyone on the project gets it. STANDARDS ships none. Create the folder
after installing STANDARDS; the installer won't set up over a `.standards/`
folder it didn't create.

Start each file with a `Read when` line that says when it applies:

```markdown
# Internal Auth Service

Read when work calls the internal auth service or handles its tokens.
```

You don't select a project reference. When a role starts or resumes work, it
reads the `Read when` line of each file directly inside its folder. It loads a
file only when the work matches that line, a style points to it, the design
names it, or you ask for it. A file without a `Read when` line is never picked
up on its own; the role tells you so you can add one.

A project reference is guidance. It never overrides the protocol, the agreed
requirements and design, your project's instructions or tooling, or correctness.
It can't add requirements, raise Tester's limit on new tests, or settle a major
choice the design left open, such as which library or service to use. When it
disagrees with the role's own style files or references, or with another project
reference, the role asks you, or the role responsible for that choice, instead
of quietly picking one. A user style you select wins over it on choices the role
makes itself.

Developer, Tester, Reviewer, Documenter, and Synchronizer list the project
references they loaded in their record, so Reviewer can check how they were used
and the role reloads them when it resumes.

Install, upgrade, and reset keep your project references. Uninstall deletes them
with `.standards/`, and its preview warns how many it will delete. See the
[project reference rules](../protocol/#project-references).

### Which to use

| You want                                                | Use                                                                               |
| ------------------------------------------------------- | --------------------------------------------------------------------------------- |
| A rule every agent follows in every task                | Project instructions in `AGENTS.md` or `CLAUDE.md`, outside the STANDARDS section |
| Team knowledge a role loads only when the work needs it | A project reference                                                               |
| Your own preferences for choices a role makes itself    | A [user style](#user-styles), selected by name                                    |

Project instructions rank above both. Don't add your own files to the installed
skill folders: no role loads them, each client keeps its own copy, and uninstall
removes them.

## Installation and client integration

`AGENTS.md` contains the framework's marked section alongside project
instructions. `CLAUDE.md` lets Claude Code use those instructions. The installer
preserves project-owned text and compatible existing settings.

`INSTALLATION.json` records only client-setting changes and client paths the
installer actually created, and which files have the STANDARDS hook. Reinstall,
upgrade, and removal use it to avoid claiming or undoing your own settings or
paths. A compatible setting that already existed remains yours. If the record is
missing, the installer does not guess what it once changed.

With the hook on, the Claude Code stop hook is in `.claude/settings.json` and
the Codex stop hook in `.codex/hooks.json`. The installer recognizes the exact
hook commands shipped for each client and event. A project hook that inspects
`.standards/bin/hook.mjs` or wraps the shipped command is preserved.

For clients that omit `stop_hook_active`, the hook uses
`~/.standards-hook-markers/` to remember which turns it has already sent back. A
turn can be sent back again after 24 hours. When the client also omits a turn or
prompt ID, the guard uses the session instead. The hook cleans up older markers
during later fallback checks. If it cannot use the directory safely, it lets the
turn finish.

The installer keeps project mode, workflow state, cycle records, user styles,
and project references during a reinstall. On upgrade, it updates the protocol,
skills, and tools together without resetting progress. It keeps files you added
inside installed skill folders, and it puts back settings and the hook it added
if they were changed or removed. It accepts newer minor and patch versions
within the same major version and rejects downgrades. There is no migration
between major versions: moving to one means uninstalling and installing again,
which deletes `.standards/`. If required information is missing or a setting it
never added conflicts, it reports the problem instead of guessing. See
[the installer contract](../installer/).

`standards reset` deletes `CONTEXT.md` and `.standards/docs/`, writes a fresh
`STATE.md` and `MODE.md`, and keeps everything else installed. No `standards`
command creates, changes, or deletes anything in `standards-memory/`. See
[Reset the workflow](../../getting-started/installation/#reset-the-workflow).

Uninstalling STANDARDS from a project deletes all of `.standards/`, including
context, every cycle record, user styles, and project references; the preview
warns how many of each it will delete. It preserves project work outside the
runtime and installed skills, removes only managed instruction blocks and the
STANDARDS hook, and reverses only matching recorded settings. It removes
recorded client directories when they become empty and a recorded Claude
settings file when only its generated defaults remain. Unverified files or
directories remain. See
[Uninstall from a project](../../getting-started/installation/#uninstall-from-a-project)
for the preview and approval steps.

## Plans, reports, and Navigator

The [template index](../artifact-templates/#output-locations) lists output paths
and file-preservation rules. Document contents stay in those files; state
records only the required references.

Navigator saves no report, quiz score, or workflow progress. It writes only to
project memory, when you ask. It can explain available project evidence without
an active cycle or complete runtime. Missing metadata limits what it can say
about workflow status; it does not authorize Navigator to initialize or repair
anything. See
[Navigator's boundaries](../../roles/navigator/#what-stays-unchanged).
