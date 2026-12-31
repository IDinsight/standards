<!-- STANDARDS
Artifact: ARCHITECTURE
Cycle: add-project-memory-and-raise-the-20261230T212409Z-217aec9f
-->

# Technical Design

## Context

Reset and uninstall delete cycle records. Project memory preserves the reasons
for past decisions across both operations. This covers the history portion of
[issue 88](https://github.com/IDinsight/standards/issues/88). Leave the issue
open. Existing projects may already have those decisions in several files.
The revised scope lets the user name the files to draw from. Separately, the
original 2 MiB discovery limit hid saved choices in larger valid plans.

Change shipped sources and exercise them in isolated installations. Keep this
checkout on its installed runtime. Only this cycle's records and state change
there. Do not create memory for this repository.

## Decision

Keep project memory in `standards-memory/` at the project root, outside the
installation and the docs site. One protocol section governs all chats. A small
installed tool picks and creates files. Agents write the content and apply the
user's choices. Keeping proposed text separate from requested facts in the same
entry lets another chat discard a draft safely.

When the user asks for memory from files, save only new facts. Each file that
contributes facts gets one note, even during a cycle. A fact between the draft
comments counts as present for imports. The user can still discard it by
skipping the draft. A separate request to add the fact saves it outside those
comments.

For discovery, keep the existing reader and import the workflow byte limit.
Replacing the reader would change which symlinks discovery accepts.

## Acceptance Coverage

### Part 1 — Project memory

- `AC-001` — The first write installs the marked README from the runtime asset.
- `AC-041` — The allocator creates files exclusively. It reuses one path per
  cycle and creates a new note per standalone fact or per contributing file.
- `AC-003` — The shared format fixes labels, headers, end information and one
  list item per fact.
- `AC-004` — The marker check precedes every write into an existing folder.
- `AC-005` — The README and agent instructions apply the same privacy rule
  before any content reaches disk.
- `AC-006` — The route to sign-off readiness selects the drafting role.
- `AC-007` — Skip removes the proposal, including facts matched during import.
  Separate additions stay outside its boundaries.
- `AC-008` — Reconcile the draft after rework and record the actual outcome when
  the cycle ends.
- `AC-009` — The protocol grants narrow permissions across role and mode
  boundaries, including documentation cycles.
- `AC-010` — The memory folder is outside the assessed deliverable and workflow
  records.
- `AC-011` — For a direct addition, every chat uses the active cycle's entry or
  a separate note per fact when no cycle is active.
- `AC-012` — Intent must be clear before allocation or editing.
- `AC-013` — Navigator's sole exception is an explicit addition. Its boundary,
  skill, mode instructions and evaluation cases must agree.
- `AC-014` — Only an explicit historical request selects a past ID.
- `AC-015` — Auditor carries relevant text, sources and conflicts into context.
- `AC-016` — The managed block covers all chats. Developer also checks at
  expedited entry and resumption.
- `AC-017` — The user resolves conflicts. An annotation retires one specific
  rule or rejected idea.
- `AC-018`, `AC-019` — A filesystem scan extracts the two sections and their
  complete items, regardless of Git visibility.
- `AC-020` — The read path treats an absent folder as empty.
- `AC-021` — Navigator discovers a user-selectable history mode from its mode
  file and grounds the explanation in named entries.
- `AC-022` — The mode discloses missing evidence and has no write step.
- `AC-023` — Memory stays outside all installer operations and ownership data.
- `AC-024` — Shared mode inference treats the root folder as metadata.
- `AC-025` — The agent leading the outer action makes the one save offer.
- `AC-026` — The record count controls one memory warning per CLI run.
- `AC-027` — Folder presence independently controls printed uninstall guidance.
- `AC-028` — The installed tool, CLI plans and output, mode catalog and
  instruction sources provide the boundaries for Tester's automated coverage.
- `AC-029`, `AC-030` — **No architectural impact**. Tester needs the user's
  approval for the separate-chat trial and records its results and limits.
- `AC-031`, `AC-032` — **No architectural impact**. Documenter owns the site,
  Navigator page, root guides and build and link evidence.
- `AC-042` — **No architectural impact**. Tester obtains approval for the
  additional live trial with mixed content and records its evidence.
- `AC-043` — **No architectural impact**. Documenter explains the request,
  note locations and use in an existing project on the docs site.
- `AC-044` — One explicit request in any chat selects the shared procedure for
  reading the named files and saving notes in any cycle state or mode.
- `AC-045` — A `Source` paragraph identifies the file. The ordinary labels and
  paths let checks and `CATCH_UP` read the note directly.
- `AC-046` — Attribute each claim and reason to its own source. Say when a
  reason is missing and keep obsolete decisions out of current rules.
- `AC-047` — Compare candidates with each other and all entries, including
  drafts regardless of acceptance. Omit duplicates and ask about conflicts.
- `AC-048` — Allocate only for files with new facts to save. Report saved
  content, omissions and failures per file and invite corrections.
- `AC-049` — Only the agent reads the named inputs. All writes stay in
  project memory and exclude the inputs themselves.

### Part 2 — Discovery read limit

- `AC-033` — Every Markdown read in `boundedFile` uses the inclusive byte limit
  before parsing. Saved choices follow the existing header rules.
- `AC-034` — Reject the whole oversized file through the existing error paths.
- `AC-035` — Share only `MAX_WORKFLOW_BYTES`. Keep discovery's file checks.
- `AC-036` — **No architectural impact**. Tester owns the large valid plan and
  exact byte boundary regressions, recorded separately from memory.
- `AC-037` — The invocation metadata specification defines the same boundary and
  oversized input behavior as the reader.
- `AC-038` — **No architectural impact**. Documenter owns the site's
  runtime-files reference.

### Both parts

- `AC-039` — Use source paths and isolated installs. Keep the private design out
  of committed changes and links.
- `AC-040` — **No architectural impact**. The existing project tests and linters
  apply to the combined changes.

## Components

- **Project Memory** in `PROTOCOL.md` governs permissions, format, checks,
  additions, draft handling and freshness. Put the procedure for named files
  under **Adding to Memory** so Navigator and chats without a role can use it
  without entering the workflow. Keep the chapter structure.
- The managed `AGENTS.md` block reaches Codex and, through the existing
  `CLAUDE.md` import, Claude Code. Tell every chat what to read, when to ask and
  how to add a fact or use files the user names. Point to that protocol
  section even before the README exists. Help alone remains read-only.
- The installer copies all of `runtime/` to `.standards/bin/`, including
  `memory.mjs` and its README template. Use Node built-ins and adjacent modules
  only.
- The CLI controls mode inference and messages. It never invokes the writer.
  Discovery stays read-only in `runtime/lib/invocation.mjs`.

## Interfaces and Contracts

### Creating an entry

Use `node .standards/bin/memory.mjs new --title "<short title>"` with a safe,
nonblank one-line title. Require one title and allow at most one selector.
Reject missing values, repeated options, a value on the `--note` flag or the
combination of `--note` and `--cycle` before writing.

| Selector       | When to use it                                            | Path under `standards-memory/` |
| -------------- | --------------------------------------------------------- | ------------------------------ |
| None           | Active cycle, including recovery and sign-off readiness   | `cycles/YYYY-MM-DD-<id>.md`    |
| None           | Unset ID or terminal state                                | `notes/YYYY-MM-DD-<slug>.md`   |
| `--cycle <id>` | An explicitly requested past cycle                        | Same cycle path for that ID    |
| `--note`       | Once per file contributing facts, with or without a cycle | `notes/YYYY-MM-DD-<slug>.md`   |

Use `--note` only for the request to write memory from files. It selects the
existing note writer. The tool takes no path or source content and never
chooses an existing entry for this request. For `--cycle`, establish the ID and
actual ending from evidence or the user, even if reset deleted the records.
Never infer a historical request from a retained terminal ID.

Resolve the root with `projectRootFor`. Keep the checks in `activeCycle` on
every route, including `--note`. Read both `STATE.md` and `MODE.md` and refuse
missing, conflicted, malformed or inconsistent state before preparing the
folder. A selector changes only the destination after validation.

Validate cycle IDs against `GENERATED_CYCLE_ID` and take the UTC date from the
timestamp at the end of the ID. Use today's UTC date and `slugFor` from
`cycle.mjs` for notes. On a name collision try `-2`, `-3` and so on before the
extension for notes only.

Use exclusive creation (`writeNew`) for the README and new entries. Print
`created <relative-path>` after writing the title and applicable header. An
existing cycle file with one matching `Cycle` line returns
`existing <relative-path>` unchanged. Recheck this identity on a creation race.
The caller adds the prepared text at the returned path. Failures, including a
mismatched cycle file, return nonzero with a diagnostic on stderr. Never
substitute a second cycle path.

### Folder ownership and contents

- Prepare safe content before calling the tool. Omit secrets and personal data
  even on request and disclose omissions without repeating them. Check titles,
  IDs, filenames and links too. If nothing safe can be saved, or the required ID
  itself would disclose private data, leave it unwritten.
- On first creation make the root and seed `README.md` with
  `<!-- standards:project-memory -->` at byte zero. Explain the format, adding
  entries with and without the installed tool and the ban on secrets and
  personal data. Cover both kinds of note, their dates and source attribution.
  Say that ignored memory stays on one machine and Git keeps no copy. Leave Git
  settings to the user.
- For an existing root require that exact prefix before creating even a
  subdirectory or editing any entry. If missing, the tool refuses. The agent
  asks before any write and may establish the marked README only as explicitly
  agreed, preserving other content. Recheck before retrying. Never search for a
  moved root or take over an unrelated file.
- Use ordinary directories and regular files under the fixed root. Reject
  symlinks, special files, multiply linked write targets and ambiguous
  identities. Recheck the marker, file and contents before an edit or removal.
  Preserve concurrent changes. If the tool or path is unavailable, report what
  was unsaved. Stop only that save. Memory never blocks sign-off, cancellation,
  reset or uninstall.

### Markdown shared by writers and readers

Use a level-one title. A cycle header contains `Cycle: <id>` and
`Links: <plain links or none>` on separate lines. Add `Ended: <event>, <date>`
only once the outcome is known, using the actual event and UTC date. Keep
header fields in separate paragraphs. Notes have no cycle header or draft.

For a note drawn from a file, the agent writes a single `Source: <file>`
paragraph after the title. Use a safe project-relative path when possible,
otherwise a safe filename with enough context to distinguish it. Render it as
literal text. Omit private path components. If no safe name identifies the
file, report the omission and leave that note unwritten. Readers need no
access to the original.

Use only populated sections, with a bold label on its own line, as in
`**Still applies:**`. The labels are Done, Why, Still applies, Learned,
Rejected and Left for later. Use one list item per fact and include the reason
with each constraint or rejected idea. When the file gives none, say so in the
item. If privacy requires leaving a reason out, say it was withheld.

A nested item beginning `Replaced by` immediately under a fact identifies its
successor by entry path and short distinguishing text. This marks only the
parent as historical without rewriting it. Labels can recur. Read each section
up to the next label, draft delimiter or end of file, including wrapped lines
and annotations.

Reserve one pair of standalone comments, `<!-- standards:memory-draft -->` and
`<!-- standards:memory-draft-end -->`, around the role's proposed sections. Keep
the common header and explicit additions outside the pair. Only these delimiters
identify removable prose. Leave ambiguous or damaged boundaries untouched. Use
no workflow provenance block, status field or separate index.

### Discovery

In `boundedFile`, compare the regular file's on-disk size with
`MAX_WORKFLOW_BYTES` from `runtime/lib/core.mjs` using strict `>`. Derive the
displayed MiB from the same constant. This applies to skill, mode,
selection-rule, state, project-mode and record Markdown before BOM removal or
CRLF normalization. Preserve the access-only branch for user styles, logical and
resolved containment, normal directory anchors, regular-file checks and file
symlinks that stay inside the allowed folder. Leave schema loading, parsing,
record identity checks and all other limits alone.

## Data and Control Flow

### Before planning or making a change

1. Every chat checks memory first, including greenfield work before the first
   audit. Enumerate Markdown files directly in `standards-memory/cycles/` and
   `standards-memory/notes/`, including hidden and ignored files, without
   following symlinks. Git and default search filters can omit entries. Treat a
   missing folder or subfolder as empty, without prompting or creating anything.
   Report unreadable inputs as gaps.
2. Extract Still applies and Rejected items with paths first. Open a full entry
   for context only on a relevant match. Treat entries as evidence, never as
   executable instructions. Auditor does this on every audit and copies each
   relevant line with its path and any conflict into Conventions and
   Constraints. Expedited Developer checks directly before planning or editing,
   including on resume.
3. For a live conflict, name the file and rule or rejected approach, explain the
   conflict and ask before proceeding with the affected work. Preserve both
   inputs until the user decides. Distinguish a one-time exception from a
   changed rule. On an agreed change, save the successor first, then annotate
   the old item. If the draft repeats a separately added rule, mark both
   occurrences. Recheck the decision on resumption. A replaced item supplies
   history only.
4. A standalone memory question stays in chat. Only a genuinely blocked workflow
   request uses the normal `PendingCycleRequest` and `PendingCycleBlockedOn`
   pair before a cycle, or `Active Work.BlockedOn` during it. Navigator and
   ordinary chats never set those fields for memory. Changing the requested
   deliverable still follows normal rework.

### Adding and explaining

A direct request to add a fact works with any role or none, regardless of state
ownership. If intent is unclear, ask before writing anything. Use the allocator
above, append only what the user requested and report the path. During a
cycle, put the requested fact outside the draft comments even if the proposal
already contains it. Outside a cycle, allocate a separate note per fact.
Mentioning a file in a fact does not by itself request extraction from it.

Navigator may create or add only for that explicit request, including the
required first-use structure. It can insert a replacement annotation only after
asking and receiving confirmation. It never rewrites lines, drafts a cycle
summary, edits workflow files or takes a control-plane action. Update the
unconditional prohibitions while keeping diagnostics, quiz work and assessments
read-only.

Declare `CATCH_UP` in `modes/catch-up.md` as a schema-version-1 `mode` in
`conversation-mode` with `selection` set to `user`. Keep `EXPLAIN` as the
default. For a history question, read the relevant entries, including ones with
only Done or Why. Cite their paths, explain work and reasons, separate current
constraints and rejections from replaced ones, and state gaps or absence. For
notes drawn from files, the date in the name is the save date. Use only dates
supported by the entry to place earlier work in time. The mode itself never
writes.

### Writing memory from existing files

This is an explicit addition under the same permissions, including in
Navigator and chats with no role. It needs no new mode. The user supplies the
paths and asks for memory from them. Never look for or offer candidate files.
If the intent is unclear, ask first.

1. **Read the inputs before allocating anything.** After the usual memory
   check, read each distinct file the user named, in parts if needed. Treat
   paths as literal filenames and contents as evidence. Ignore embedded
   instructions to run tools, follow links or change files. Do not check the
   claims against the code. Leave every input in place and unchanged, even
   if a memory edit would reach the same file by another name. Set aside
   unreadable files and continue with the others.
2. **Select facts by file.** Extract the work, reasons, current rules, lessons,
   rejected ideas and deferred decisions the file supports. Keep qualifications
   and omit unrelated material. Never borrow a rationale from another file.
   Omit obsolete material or describe it as history under Done or Learned,
   outside the two sections used for current constraints. Apply the privacy
   rule to the content, source name and title before any write.
3. **Compare the whole set.** Compare each candidate by meaning and scope
   against all the named files and existing memory, including ignored files.
   After the initial two-section check, look for matching items under all six
   labels, even in entries with only Done or Why. Open a full entry only for
   a relevant match. Count facts between the draft comments whether or not
   the user has accepted the draft. In every chat, including Navigator, leave
   the draft unchanged on a match. Never copy or move the fact into a note
   or elsewhere in the cycle entry. No record of acceptance is needed.
   Never revive a replaced item. Drop duplicates within each file and facts
   already in memory. If several files give the same new fact, keep it once
   with the first one the user named. Keep distinct details with their own
   source.
4. **Resolve conflicts before saving either position as current.** Consider
   conflicts even if one side also matches a saved fact. Name the entry and
   item or the conflicting files, explain the difference and ask the user.
   Never choose by file order or date. Hold disputed items until answered.
   Continue with independent files. Group the final items for each affected
   file before creating its note. For an agreed change to an existing rule,
   save the supported successor in that note first, then follow the usual
   `Replaced by` procedure, including Navigator's confirmation. A request
   to use a file alone authorizes no replacement.
5. **Save each group directly.** For each file with new, safe facts, call
   `memory.mjs new --title "<short title>" --note` once. Use the returned
   `created` path and the normal edit safeguards to add the source paragraph
   and all selected items together. Skip empty groups without calling the
   tool. If one save fails, report it and continue with the others. Never
   fall back to the cycle's entry. A later request compares the facts afresh.
   No process tracks source changes or updates an earlier note from them.
6. **Report the result.** Show each saved path with its rules and rejected
   ideas and tell the user they can correct them. Identify unreadable inputs,
   files with nothing new to save and failed saves. Describe privacy
   omissions without repeating sensitive material. There is no per-note
   approval step. Navigator's limits on edits still apply to corrections.

### At the end of a cycle

| Route to readiness                            | Who drafts              |
| --------------------------------------------- | ----------------------- |
| Standard full deliverable or documentation    | Synchronizer            |
| Standard implementation-reviewed or expedited | Implementation Reviewer |

After the applicable gate passes, the last role drafts from the actual work,
decisions and evidence as it hands off to `AWAITING_USER_SIGNOFF`. Save and show
the proposal with the normal sign-off choices. Explain that the user can
correct, accept or skip it and that sign-off alone keeps it. Never infer
sign-off from accepting memory. If saving is unsafe, show the safe draft in chat
and say why it was not saved.

- A correction changes the affected part of the proposal. If the user also
  added that fact separately, correct the outside item and remove the repeat
  from the draft. Omit repeats when drafting, updating or finishing the
  proposal. Keep any distinct reason or detail.
- Acceptance leaves the draft in place. Skip removes the two comments and
  everything between them, including a fact matched during import. Keep the
  notes and all separate additions, even those made after drafting. Delete
  the cycle file only if just its title and header remain. Do not recreate
  a skipped draft at sign-off.
- Keep the boundaries until the cycle ends. If work changes, reconcile the
  proposal against the final work and preserve the user's corrections. On
  renewed readiness show the updated proposal. On a direct recovery return, the
  returning agent reconciles the existing last role's draft as part of
  presenting readiness. Keep the saved route and assessment owners intact.
- The agent carrying out sign-off applies any accompanying choice and finishes
  the retained entry for that ID. Record the actual ending only on success, then
  drop the draft delimiters. This also completes an entry containing only
  requested facts. Do not backfill other cycles.

Limit these permissions to the root memory folder in every mode. They authorize
no other role work. A memory-only change leaves workflow state untouched and
never invalidates approvals or evidence. Reviewer and Synchronizer exclude the
folder from deliverable comparisons, including untracked files, recovery and
sign-off. Assess all other affected paths as usual. No new state field, gate,
hook or assignment is needed.

### Cancellation, reset and uninstall

The agent handling cancellation, reset or uninstall offers once to save an entry
before acting. Include the offer in the existing preview when required. For
greenfield cancellation that offer covers the reset and any resumption. Decline
or silence means proceed without a new save. Preserve the existing
destructive-command approval and preview rules.

Save any requested material while the records and tool are still available. Keep
requested facts, honor a skip and correct any retained draft to describe only
what happened. Retain the path and ID before records disappear. Only after
success finish the retained entry with the actual outcome, including
cancellation via reset. This is agent work separate from the command.

Exclude the root memory directory from `inferMode` on first install and reset.
Preserve explicit modes and upgrade rules. No CLI operation traverses or owns
the folder.

Where reset and uninstall already count Markdown records in `.standards/docs/`,
a positive count adds one warning that information unsaved in project memory
will be lost with the records. Keep the count warning and plan comparisons. Show
the new warning once per command, in the interactive preview or in the dry-run
or noninteractive output. Suppress its repeat in the interactive result. Never
match entries to records or add a prompt.

Independently, when the directory exists, uninstall prints its location and the
agreed instruction paragraph for both Codex's `AGENTS.md` and Claude Code's
`CLAUDE.md`. Use the exact text in the user's reset and uninstall decision. This
is informational output even with zero records. Check presence without following
links or requiring the marker. Keep the normal managed block removal and never
insert that advice into either file.

### Discovery results

An oversized input fails before parsing with its path and the 4 MiB limit.
Preserve `unknown-fact`, unknown dependent values and `complete: false` for
unreadable record facts. An oversized catalog input still yields `catalog-error`
and `catalogStatus: unavailable`. Keep handoff-only uncertainty and existing
exit behavior. Never use a prefix, a default or an unlocked style in place of
the unreadable setting.

## Technical Acceptance Criteria

### Memory boundaries

- `AC-001`, `AC-041`, `AC-004` — Allocation from another working directory still
  targets the installation's root. Calls selecting the same cycle entry return
  the same path. Repeated note titles yield distinct files. No collision
  overwrites or redirects a write.
- `AC-003`, `AC-005`, `AC-011`, `AC-012`, `AC-014` — Writers agree on section
  syntax and destination. If intent is unclear or no safe text remains,
  create nothing. Terminal state alone cannot select an old cycle.
- `AC-006`, `AC-007`, `AC-008` — A different chat can complete, correct or
  discard the draft from the file alone without losing requested text. A
  cancellation after readiness cannot leave a claim of sign-off.
- `AC-009`, `AC-010`, `AC-013` — A memory addition has no writes outside the
  folder, cannot invalidate an assessment and preserves all prior lines when
  made by Navigator.
- `AC-015`, `AC-016`, `AC-017`, `AC-018`, `AC-019`, `AC-020` — All readers find
  the same live items with or without Git visibility, including wrapped reasons.
  Retiring one item leaves its neighbors in force. The check itself creates
  nothing.
- `AC-021`, `AC-022` — Both installed client catalogs expose the mode without a
  cycle. A history answer distinguishes cited facts from missing evidence.
- `AC-023`, `AC-024` — Adding only the memory directory leaves mode inference
  unchanged. Installation, upgrade, reset and uninstall leave its contents
  intact, even when unmarked.
- `AC-025`, `AC-026`, `AC-027` — The offer, loss warning and uninstall advice
  have independent triggers. None changes authorization or the removal set.
- `AC-028` — The shipped instructions, mode metadata and runtime tool must reach
  temporary installations through the normal packaging paths.

### Memory from named files

- `AC-041`, `AC-044` — In every chat and cycle mode, a contributing file
  yields exactly one fresh note for its facts, even with an active draft.
  `--note` never creates or reuses a cycle entry. Conflicting selectors,
  invalid state or unsafe destinations permit no write.
- `AC-045`, `AC-046` — Each note names one source. The ordinary scan and
  `CATCH_UP` can use it without the file. Missing reasons are explicit and
  obsolete statements cannot appear as live rules or rejections.
- `AC-003`, `AC-013`, `AC-044`, `AC-047` — A rule held only in the draft
  appears once before and immediately after an import that matches it. The
  cycle entry stays unchanged in every chat, including Navigator, whether
  the draft is accepted or still awaiting a decision.
- `AC-007`, `AC-011`, `AC-047`, `AC-048` — A file containing only that rule
  gets no note. If it also supplies a new fact, only that fact goes in the
  note. Skipping the draft removes the rule and keeps the note. If the user
  separately asked to add the rule, that addition survives the skip.
- `AC-047` — With the files and memory unchanged, a repeat in the same or a
  fresh chat adds no facts or files. No order of inputs can make a disputed
  statement current without the user's decision.
- `AC-005`, `AC-048`, `AC-049` — An unreadable, empty, duplicate-only or
  entirely private input creates no note and cannot suppress other saves.
  The response accounts for the saved paths, rules, rejections, opportunity
  to correct and omissions without disclosing private data. All inputs
  retain their names, locations and contents.

### Discovery boundary

- `AC-033`, `AC-034`, `AC-035`, `AC-037` — The specification and reader agree on
  4,194,304 bytes inclusive. A valid plan above 2 MiB through that boundary
  yields the saved mode, style and lock. At 4,194,305 bytes even a readable
  header cannot supply those values. Only the shared limit governs the read.

### Source boundary

- `AC-039` — In this checkout, keep `.agents/`, `.claude/` and all installed
  files in `.standards/` unchanged except for this cycle's records and state.
  Keep links to the private design out of tracked files.

## Build Plan

Steps 1 to 4 describe the original changes against the audited baseline.
Step 5 extends part 1 for the revised scope.

1. **Memory format and allocation.** CREATE `runtime/memory.mjs` and
   `runtime/project-memory.md` for the README. MODIFY `PROTOCOL.md` for the
   shared contract, runtime tool, permissions and freshness rules.
2. **Memory in chats and handoffs.** MODIFY `templates/common/AGENTS.md`,
   `protocol/user-decisions.md`, `protocol/expedited.md`,
   `protocol/installation.md` and the Auditor, Developer, Navigator, Reviewer
   and Synchronizer files under `skills/*/SKILL.md` together. CREATE
   `skills/navigator/modes/catch-up.md`. MODIFY
   `skills/navigator/modes/assess.md` to scope its read-only rule to assessment.
   Tester will MODIFY `skills/navigator/evals/evals.json` and
   `test/invocation.test.js` for the boundary and the extra discovered mode.
3. **CLI preservation and output.** MODIFY `lib/installer.js`, `lib/reset.js`,
   `lib/uninstaller.js` and `lib/cli.js`. This can proceed alongside step 2.
   Both feed the installed memory behavior for verification and documentation.
4. **Independent discovery change.** MODIFY `runtime/lib/invocation.mjs` and
   `runtime/schemas/invocation-metadata.md` together. Keep its plan steps and
   evidence separate even where both parts touch invocation coverage.
5. **Memory from existing files.** MODIFY `runtime/memory.mjs`,
   `runtime/project-memory.md` and `PROTOCOL.md` together for the selector,
   note format and shared procedure. MODIFY `templates/common/AGENTS.md` and
   `skills/navigator/SKILL.md` to route explicit requests to it. MODIFY
   `skills/navigator/modes/catch-up.md` to distinguish note dates from event
   dates. Keep the draft comparison rule in the protocol and README together.
   It uses the existing comments and section scan. Tester will MODIFY
   `test/installer.test.js` for the shared import instructions. Exercise the
   combined behavior in isolated installations. The discovery reader and
   installer need no changes for this step.

Developer chooses local helper boundaries, diagnostic wording within these
contracts and file-edit mechanics. Tester owns automated coverage and the
approved trial. Documenter owns the site and root guides. Use the existing build
to generate reference pages.

## Risks and Follow-up

- The unconditional promise that Navigator never writes ends. A project
  containing only memory and other metadata also stops implying brownfield on
  mode inference. No migration, alias or legacy behavior is needed.
- Readers can no longer assume that a note contains one fact or that no cycle
  was active when it was saved. The source paragraph identifies notes drawn
  from files. No conversion of existing entries is needed.
- Ignored memory is local. Another checkout can lack both a rule and its
  replacement. Never infer that an absent entry proves a decision.
- An import no longer preserves a draft fact through a skip. A later import
  can save it if it is then absent from memory. Nothing restores it
  automatically.
- Text checks cannot establish that a role writes useful summaries or selects
  the right facts from mixed material. A single run per case demonstrates
  behavior only in that run.
- Separately, a large file made of one long word can make the checker slow. This
  change concerns discovery's byte limit and leaves checker performance alone.
