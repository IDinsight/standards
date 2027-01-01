<!-- STANDARDS
Artifact: REVIEW
Cycle: add-project-memory-and-raise-the-20261230T212409Z-217aec9f
ReviewKind: FINAL_DELIVERABLE
-->

# Review Report

`Cycle`: `add-project-memory-and-raise-the-20261230T212409Z-217aec9f`
`ReviewKind`: `FINAL_DELIVERABLE`
`Status`: `BLOCKED` `User Style`: `tony`

## Assessed Inputs and Scope

This is the STANDARD, FULL_DELIVERABLE cycle on `tz6/feature-adds`.
The installed protocol governs the review. The shipped framework and guides
are the deliverable. The installation immediately before the audit,
`ede3490fb51a376d018dae8cf33c5ae23cb71ebb`, is the baseline. The earlier
merge base in the documentation record includes installation itself.
Through `9067f69be353f64663ddabcd4d785a832f8bcf9c` there are 65 changed
paths, including the cycle records. At entry the index and working tree
were clean, with no untracked files, deletions or unresolved merges.

SHA-256 prefixes below identify the saved inputs. For files under
`.standards/docs/`, use this cycle ID with a Markdown extension in each
folder, or as the review directory name.

| Input | SHA-256 prefix |
| --- | --- |
| `.standards/STATE.md` at entry | `1201400ee055` |
| Local brief named in the request, ignored by Git | `22afc45675ac` |
| `.standards/CONTEXT.md` | `0035c39fcad8` |
| Scope in `scope/` | `5e97a93a5362` |
| Design in `specs/` | `c2a2e574dfc0` |
| Plan in `development/` | `a07441f507ba` |
| Tester report in `verification/` | `38526660224e` |
| [Implementation review](implementation.md) | `3c32afe804a4` |
| Documenter record in `documentation/` | `32264aa81fa7` |
| `.standards/user-styles/reviewer/tony.md` | `ae344ccc131a` |

The revision above identifies `PROTOCOL.md`, `protocol/`, `templates/`,
`skills/`, `lib/`, `runtime/`, `test/`, README, INSTALLER, the site in
`docs/`, package manifests, lockfile, build, lint and CI configuration.
Project references loaded were NONE. No authoring history is visible in
this chat. I cannot certify session separation or identify the models that
produced the artifacts. I recommended a different model of equal or higher
capability where known.

## Contract and Evidence Assessment

**Two of 48 current conditions need correction.** AC-031 and AC-032
depend on accurate guidance for Git and the memory lifecycle. The other
two documentation dependencies, AC-043 and AC-038, are satisfied. The
scope, design coverage and Tester evidence tables name the same 48 IDs.
AC-041 supersedes retired AC-002. The later user decision governs matches
in a draft, including the period before acceptance.

### Verification and prior corrections

I checked the request, local brief, Auditor's baseline and updated design
against the work and evidence. The plan shows approval and a locked
STEPWISE selection, the approved named-file revision, eleven DONE steps,
AFTER_IMPLEMENTATION and no increment. DEV-008 covers discovery separately.
DEV-010 and DEV-011 cover imports. The last DEV-009 checks apply to both
parts after correction. Earlier results against superseded assertions
are historical.

Tester completed REVERIFY with FULL scope and target NONE after nine
resumed assignments. I traced the 39 conditions on implementation steps,
the five Tester outcomes and the four documentation outcomes. The full
Developer and Tester gates still hold. At `2c77522a` the final Tester
inputs already contain the source, tests and dependency versions assessed
here. I verified eight test and evaluation file hashes and checked the
intervening diff. After implementation review at `9e05652c` the changes
are confined to the guides, site navigation and workflow records. No
project references affected this work.

I rechecked the earlier failures against current code, instructions,
regressions and the Tester reruns under **Shared cycle line checks**.

- [Implementation review](implementation.md) `implementation.md#F-001`
  stays resolved. A clean-looking worktree file can still be unmerged.
  Both state and mode pass the shared index check before any selector
  reaches folder preparation. The real merge test verifies refusal,
  unchanged index and success after resolution. The prior state replay
  covers all three selectors. A context conflict is a different case.
- `implementation.md#F-002` stays resolved. The exact ID must follow
  the title. Body examples cannot supply it. Reuse and an exclusive-create
  collision both call the same check. Direct edits, the marked guide and
  the tool agree on second declarations, indented dates, code examples,
  ordinary list facts and wrapped text. The indented second ID test
  checks the path, exit, empty stdout and unchanged contents.
- `implementation.md#F-003` stays resolved. Shared mode inference checks
  directory type without following links. Install and reset tests preserve
  BROWNFIELD for a program or link of that name. The packed test covers
  the actual directory and explicit and upgrade rules remain intact.

### Part 1 — Memory boundaries

The rows follow the design's **Interfaces and Contracts**, **Data and
Control Flow** and **Technical Acceptance Criteria**. Evidence includes
my inspection of the shipped rules and their callers, Tester's named
cases and my test run below. A rule assessed by inspection describes
the instruction that reaches the agent. Only observed cases support
claims about live behavior.

| Conditions and criterion | Evidence and disposition |
| --- | --- |
| AC-001, AC-004, AC-041 — creating an entry | Supported. The installed tool anchors writes to its own root even from another directory. First save creates the marked guide with the format and Git notice. The tool refuses an existing unmarked folder and the agent must ask. UTC cycle paths reuse one checked header. Repeated standalone titles get distinct paths. Exclusive creation, parent and link checks prevent overwrite or redirection. |
| AC-003, AC-005 — format and omissions | Supported. The guide, writer and protocol agree on the six optional labels, one item per fact, reasons, cycle identity, plain links and actual end. Privacy includes filenames, source and title. Omit and report unsafe content without repeating it. No safe content means no save. |
| AC-006, AC-009 — authority and presentation | Supported. The sign-off table, Reviewer and Synchronizer skills cover all four routes. Full and documentation use Synchronizer. Shorter and expedited use implementation Reviewer. The last role shows choices and default retention. Direct additions cover all modes within the folder only. The expedited trial showed the draft. |
| AC-007, AC-008 — changes and outcome | Supported. The file carries both delimiters. Fresh reads protect outside additions. Acceptance or silence at sign-off keeps the draft. Skip removes only the proposal and can remove an empty entry. Rework preserves corrections. An agent records the actual outcome after success. Broken delimiters stop the edit and saving never gates sign-off. |
| AC-010 — freshness | Supported. The protocol, Reviewer and Synchronizer exclude memory-only changes including untracked files. The tool writes no workflow records. The addition trials left workflow files unchanged. |
| AC-011, AC-012, AC-014 — routing | Supported. The managed block and shared procedure require clear intent. Tests cover active creation and reuse, terminal state giving a new note, and explicit historical selection. The live ordinary chat saved one note. Unclear intent prompted a question with no write. |
| AC-013 — Navigator | Supported. Skill, mode text, installed boundaries and evaluation cases 66 and 80 agree. Only explicit memory additions are allowed. Navigator asks before annotating a replacement, preserves earlier lines and never drafts. The trial preserved every earlier byte. |
| AC-015, AC-016 — entry points | Supported. Auditor carries relevant items, paths, conflicts and decisions into context. Expedited Developer checks at entry and resumption. The managed block and Claude import reach ordinary chats before planning or editing. |
| AC-017, AC-018, AC-019, AC-020 — checking memory | Supported. The guarded filesystem scan includes hidden and ignored files, selects both sections with wrapped reasons and nested annotations, and tolerates missing folders without creating them. Only relevant entries need opening. The conflict trial identified the rule and asked first. A one-time exception leaves it in place. A replacement follows its successor and retires only that item. |
| AC-021, AC-022 — history | Supported. Both installed catalogs expose CATCH_UP without a cycle and retain EXPLAIN. The mode cites entries for work, reasons, current rules and rejected ideas. It distinguishes history, missing entries and missing answers. The trial cited three sources, kept an adjacent rule and reported the printer gap without writing. |
| AC-023, AC-024 — preservation | Supported. The installer does not own memory. The packed unmarked tree survived install, reinstall, reset, upgrade and removal with contents and file identities checked. Directory-only inference and counterexamples are covered above. |
| AC-025 — offer | Supported. The outer action offers once. Brownfield cancellation proceeds in the same turn with the offer open. Greenfield carries one offer through reset approval. Silence does not grant permission to delete. The agent retains the ID and path for finishing. |
| AC-026, AC-027 — CLI output | Supported. Record count drives one loss warning and no extra prompt. Folder presence separately controls advice, including zero records. The real removal test verifies the path, both clients, exact suggested text and preservation of user instructions. See F-003 for the preview wording. |
| AC-028 — automated delivery | Supported. Runtime, CLI, installer, reset, uninstaller, invocation and packed tests exercise installed paths, file effects, choices, output and instruction delivery. The 13 writer tests cover the 14 allocated scenarios including resolution. |
| AC-029, AC-030 — approved sample | Supported. Tester's **Project memory trial reruns** records four fresh chats for the draft, ignored shelf 007 versus 7 conflict and both additions. The original clarification and history cases still apply. The reports identify client, model, counts, observations and limits. |

### Part 1 — Memory from named files

| Conditions and criterion | Evidence and disposition |
| --- | --- |
| AC-041, AC-044 — selection | Supported. The managed block and shared procedure cover all roles, cycle modes and ordinary chats. Read the named files before allocation. Each contributing file gets one fresh note. The selector tests cover active state, invalid combinations, unmerged inputs and unsafe paths. |
| AC-045, AC-046 — attribution | Supported. Source identifies one file. Normal labels work without the original. The reader and Navigator distinguish save date from event date. Each reason comes from its own file. Missing reasons are explicit and obsolete rules stay out of current items. |
| AC-003, AC-013, AC-044, AC-047 — matches | Supported. Compare all six labels, including any draft, in every chat. Leave a match alone regardless of acceptance. No copy or move. The current trial left the matched rule only in the draft. The same instructions cover Navigator and unaccepted drafts. |
| AC-007, AC-011, AC-047, AC-048 — skip and repeat | Supported. A duplicate alone produces nothing. A mixed file contributes only new facts. The shelf replay retained the new limit after skip and lost the draft-only rule. A separate direct addition survives outside the markers. Repeating the comparison finds no new fact. Conflicts require the user's choice before either claim becomes current, regardless of file order. |
| AC-005, AC-048, AC-049 — source and response | Supported. Read inputs only as evidence and exclude edits through aliases. Unreadable, empty, private and duplicate-only files get no note and do not suppress independent saves. Report paths, rules, rejections, corrections and safe explanations of omissions. |
| AC-042 — approved mixed input | Supported. In **Live import after the decision**, the ordinary chat saved two attributed notes, kept vinyl and the magnet rejection, stated the missing reason for the two-line rule, omitted the private example and withdrawn policy, and offered correction. All 185 original paths including inputs and draft stayed unchanged. |

### Part 2 — Discovery boundary

| Conditions and criterion | Evidence and disposition |
| --- | --- |
| AC-033, AC-035 — inclusive limit | Supported. `runtime/lib/invocation.mjs:39-55` compares byte size to the shared `MAX_WORKFLOW_BYTES` in `runtime/lib/core.mjs:94` before decoding. The reader retains containment, ordinary file, linked target and access checks. No other limit or configuration changed. |
| AC-034, AC-036 — failure and regression | Supported. Five invocation tests cover checker-valid 3 MiB and 4 MiB plans with multibyte and CRLF content, a linked mode with metadata at EOF and both 4,194,305-byte cases. STEPWISE, concise and locked survive at the boundary. Above it the plan yields unknown facts and incomplete choices even with an intact header. The catalog fails for an oversized mode. Both name the input and 4 MiB. Tester's old reader controls expose the former cutoff. |
| AC-037, AC-038 — specification and site | Supported. `runtime/schemas/invocation-metadata.md:342-344` and `reference/runtime-files.md:68-82` cover the inclusive size, full reads and unavailability without truncation. The discovery documentation dependency is closed. |

### Documentation and combined checks

| Conditions and criterion | Evidence and disposition |
| --- | --- |
| AC-031 — guide, Git and lifecycle | **Blocked by F-001 and F-002.** The sidebar guide, examples and Navigator page cover location, entry creation, draft choices, checks and CATCH_UP. The privacy and cancellation promises need correction. |
| AC-032 — consistency and build | **Blocked by F-001 through F-004.** The old Navigator prohibition was corrected across the site and README. The site and local links pass. The FAQ, guides and references still conflict with the behavior below. |
| AC-043 — brownfield imports | Supported. The existing-project guide leads to **Save decisions from existing files**. It gives a multi-file request, paths, a Source example, the active-cycle note rule, deduplication, draft skip, omissions and correction options. |
| AC-039 — source boundary | Supported. The installation diff contains only context, state and this cycle's records. No installed framework, private design link, local memory folder, unrelated integration, issue closure or compatibility layer was introduced. The saved request names the ignored brief in plain text. |
| AC-040 — both parts | Supported. The full suite, ESLint, tracked Markdown formatting, Markdown lint and offline workflow lint pass together. The site configuration also passes formatting. |

## Checks and Results

Reviewer diagnostics ran from the repository root on 2027-01-01 UTC,
macOS arm64, Node 23.10.0 and pnpm 10.34.5, on the revision above.
I inspected the committed range and working files, role instructions,
ordinary and corrective routes, unchanged callers, packaging, generated
reference inputs, site navigation, examples and surrounding guidance.
The installed runtime and project instructions govern the review.

| Reviewer check | Observed result |
| --- | --- |
| `node .standards/bin/check.mjs` | Exit 0 at entry and with the blocked report before handoff. Validates workflow records only. |
| `git status --short --untracked-files=all`, `git ls-files --unmerged`, `git diff --check ede3490f` | Exit 0. After entry only this new report was untracked. No unresolved entries or whitespace errors. Rechecked with access to the macOS Git cache. |
| `git diff --quiet 2c77522a HEAD -- PROTOCOL.md protocol runtime test skills lib templates package.json pnpm-lock.yaml .github .pre-commit-config.yaml` | Exit 0. I also compared the range from `9e05652c` and matched all 25 saved documentation SHA-256 prefixes against the Documenter table. |
| `EVAL_ENV_FILE=/dev/null node --test --test-reporter=spec "test/*.test.js"` | Exit 0. 427 passed in 338 seconds, including the packed install and five size regressions. No failures, skips, cancellations or todos. |
| `just docs-build` | Exit 0. Rebuilt the reference pages, built 55 pages and checked their local links and fragments. The build does not validate behavioral claims. |
| `node_modules/.bin/eslint .`, `git ls-files -z -- '*.md' \| xargs -0 node_modules/.bin/prettier --check`, `node_modules/.bin/prettier --check docs/astro.config.mjs` | All exit 0. Checked tracked Markdown under repository exclusions and the changed site configuration. |
| `env -u GH_TOKEN -u GITHUB_TOKEN pnpm exec prek run zizmor --all-files` | Exit 0, offline workflow lint passed. |
| `node_modules/.bin/markdownlint-cli2` | Exit 1 for one extra blank line in this new report. After removal the rerun exited 0 with no issues in 384 files. |

**Earlier evidence.** Tester ran 427 tests and the four linters and
reported 28 focused passes on each of Node 22.23.3, 23.10.0 and 24.2.0.
I inspected the assertions, fixtures, failing controls, scenario counts
and live observations. The approved Codex CLI 0.180.0-alpha.5.1 runs on
`gpt-6.3-astra` used fresh sample chats. The retained examples used
new paths, an ordinary valid header or read-only checks. Later fixes for
ambiguous headers, unresolved Git entries and folder type leave those
examples applicable. I used the import run after the user's decision.
Earlier attempts to copy matching draft facts no longer apply.

Documenter checked rendering, sample commands and links. Its broad
formatting check flagged ignored generated pages. Its packed test was
blocked by registry access and passed on retry. The checks above confirm
the saved sources and full suite together. A dry run alone cannot verify
what appears in the interactive prompt.

### Disposable project check

This command exited 0. It uses a fresh local index and a synthetic
context line to check which files Git stages. The Auditor obligation is
from the shipped skill. The interactive prompt uses a test double to
capture the actual CLI message and decline removal.

```sh
node --input-type=module <<'JS'
import { mkdtemp, writeFile, appendFile, readdir, rm } from 'node:fs/promises'
import { execFileSync, spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { installProject } from './lib/installer.js'
import { runCli } from './lib/cli.js'
const cwd = await mkdtemp(join(tmpdir(), 'memory-review-'))
const opts = { cwd, encoding: 'utf8' }
const git = (...args) => execFileSync('git', args, opts).trim()
function tool(name, ...args) {
  const result = spawnSync(process.execPath,
    ['.standards/bin/' + name + '.mjs', ...args], opts)
  console.log(name, result.status, (result.stdout + result.stderr).trim())
}
try {
  git('init', '-q')
  await installProject({ projectRoot: cwd, mode: 'BROWNFIELD',
    clients: ['codex'], hooks: false })
  const conflict = '<<<<<<< local\nA\n=======\nB\n>>>>>>> other\n'
  const context = join(cwd, '.standards/CONTEXT.md')
  await writeFile(context, conflict)
  tool('check')
  tool('memory', 'new', '--title', 'Labels')
  await writeFile(context, 'Keep the leading zero.\n')
  const notes = 'standards-memory/notes/'
  const old = notes + (await readdir(join(cwd, notes)))[0]
  git('add', 'standards-memory')
  const tree = git('write-tree')
  await writeFile(join(cwd, '.gitignore'), 'standards-memory/\n')
  await appendFile(join(cwd, old), 'Keep the leading zero.\n')
  tool('memory', 'new', '--title', 'Another')
  git('add', '.')
  console.log(git('show', tree + ':' + old), git('show', ':' + old))
  console.log(git('ls-files', 'standards-memory', '.standards/CONTEXT.md'))
  console.log(git('status', '--ignored', '--short', '--', notes))
  for (const extra of [[], ['--dry-run']]) {
    let view = ''
    const prompts = { intro() {}, note(t) { view += t }, cancel() {},
      isCancel: () => false, confirm: async () => false }
    const status = await runCli(['uninstall', '--project', cwd, ...extra],
      { cwd, stdin: { isTTY: true }, prompts,
        stdout: { isTTY: true, write(t) { view += t } } })
    console.log(extra, status, view.includes('.standards'),
      view.includes('standards-memory'), view.includes('Without STANDARDS'))
  }
  await appendFile(join(cwd, '.standards/MODE.md'), conflict)
  tool('memory', 'new', '--note', '--title', 'Refused')
  console.log(await readdir(join(cwd, notes)))
} finally {
  await rm(cwd, { recursive: true, force: true })
}
JS
```

The initial workflow check exited 1 on context. Both note calls exited
0. The first tree contained only the title in the first note. The index
then included the appended rule and the context file. Only the new note
showed `!!`. Both CLI calls exited 0 and showed the removal list. Only
the dry run showed the memory path and guidance. The final note call
exited 1 on mode and left exactly the two previous files. This check
performed no actual uninstall. The suite covers real removal.

## Findings

### F-001 — Ignoring the folder can leave later edits in Git

`Severity`: `P2` `Status`: `OPEN` `Owner`: `Documenter`
`FailureType`: `DOCUMENTATION`

- **Where** — AC-031 and AC-032. At `9067f69b`, `faq.md:260-269,282-287`
  and `guides/project-memory.md:215-222` promise local-only memory after
  adding the folder to `.gitignore`. Site paths here and below start at
  `docs/src/content/docs/`.
- **Case and impact** — Follow the guide's advice to share entries, then
  follow its privacy advice. A rule appended to a tracked entry still
  goes into the next `git add .`. A user expecting local notes can share
  new decisions with the team. The ignore pattern does not erase history.
- **Evidence** — In the disposable project above the first note was in the
  index before the change. Its staged contents gained the new line. Only
  the second note was ignored. Even for ignored files, Auditor must record
  relevant rules and paths in the normally shared `.standards/CONTEXT.md`
  (`skills/auditor/SKILL.md:72-76`, `roles/auditor.md:50-53`).
- **Correction** — Explain ignoring before the first add, the limits for
  tracked files and history, and the distinction between local entry files
  and facts in shared records. Qualify the related merge guidance for
  committed entries in `faq.md:308-309`, `reference/runtime-files.md:183`
  and `guides/cancelling-and-new-cycles.md:124-125`. Keep the settled
  guidance for genuinely ignored files and leave Git choices to the user.

### F-002 — The FAQ promises an unchanged entry after cancellation

`Severity`: `P2` `Status`: `OPEN` `Owner`: `Documenter`
`FailureType`: `DOCUMENTATION`

- **Where** — AC-031 and AC-032. At `9067f69b`, `faq.md:182-198`
  includes agent-led cancellation among actions that never change or
  delete memory.
- **Case and impact** — Cancel a brownfield cycle with a valid draft and
  give no answer to the save offer. The agent still finishes the entry,
  corrects stale claims, writes the canceled outcome and removes the draft
  markers. A user who expects the draft to stay pending can inadvertently
  keep it as history. An explicit skip can remove a draft-only file.
- **Evidence** — `protocol/user-decisions.md:353-395` and
  `PROTOCOL.md:2436-2459` specify these actions. Compare
  `guides/cancelling-and-new-cycles.md:54-65`. The same distinction applies
  to a successful agent-led reset or uninstall under
  `protocol/installation.md:79-90`. The CLI itself leaves the files alone.
- **Correction** — Separate the commands' guarantee from the agent's
  treatment of the current entry. Explain what silence and a skip do,
  including preservation of direct additions. Keep the one offer and the
  separate approval for destructive commands.

### F-003 — The interactive uninstall preview omits the promised advice

`Severity`: `P2` `Status`: `OPEN` `Owner`: `Documenter`
`FailureType`: `DOCUMENTATION`

- **Where** — AC-032. At `9067f69b`, `INSTALLER.md:188-191` and
  `getting-started/installation.md:307-319,355-359` promise the memory
  location in the preview. The installer reference includes the suggested
  text too. The guide calls the interactive display a preview.
- **Case and impact** — With an installed project, a memory folder and
  zero records, a user checking retention before confirming removal sees
  neither the memory path nor the follow-up instructions. Declining never
  displays them. The instructions matter when managed guidance disappears.
- **Evidence** — The same fixture showed both in `--dry-run`. In
  `lib/cli.js:317-358` the interactive prompt lists operations and deletion
  warnings. The advice is printed in the result. A positive record count
  adds a loss warning, which is independent of the location and directions.
  The decline test in `test/cli.test.js:184-205` has no memory folder.
- **Correction** — Name `--dry-run` as the way to see the advice before
  removal and distinguish the interactive preview from the successful
  result in both sources. AC-027 requires the advice on uninstall. The
  design specifies pre-confirmation timing for the loss warning only.

### F-004 — The tool reference overstates conflict checks

`Severity`: `P2` `Status`: `OPEN` `Owner`: `Documenter`
`FailureType`: `DOCUMENTATION`

- **Where** — AC-032. At `9067f69b`, `reference/runtime-files.md:57-66`
  promises no writes if workflow files are invalid or conflicted.
- **Case and impact** — With a conflict in `.standards/CONTEXT.md`,
  `check.mjs` returned 1 and named that file. Calling `memory.mjs new`
  directly still returned 0 and created a note. A user relying on the
  described safeguard can write while the workflow requires a stop.
- **Evidence** — A conflict in `MODE.md` did block `--note` and left both
  notes intact. `runtime/memory.mjs:84-135,224-232` checks coordination
  files and cycle selection. The broader scan in
  `runtime/check.mjs:899-927` belongs to a separate command.
- **Correction** — Describe the tool's state and mode checks and the
  separate workflow check. Preserve the destination safeguards and the
  agent's duty to stop. The design does not require a new tool gate.

## Questions, Limitations, and Later Dependencies

No blocking user question or outstanding obligation. No work can be
deferred to synchronization to satisfy this gate. F-001 through F-004
remain with Documenter. AC-043 and AC-038 need no further work on the
assessed content.

The scope asks for one approved example per live case. I did not repeat
those trials or exercise a real sign-off. The results establish the
observed cases only. They do not measure reliability across models and
clients. The remaining draft, skip and cancellation branches are assessed
from the rules, saved replays and tests. No hosted CI, exact Node 22.12
run or concurrent writer simulation was required for these checks.
I inspected the collision retry. Without Git, an index-only conflict
cannot be detected. The documented identity rule treats an indented
label with ordinary text and neither timestamp fragment as prose.
These limits do not leave a required case unassessed.

## Progress and Conclusion

**Final review is blocked.** All 48 current conditions were assessed.
The four documentation defects can lead users to share edits they think
are private, keep a draft they expected to stay pending, or rely on a
preview or write safeguard that is absent. The implementation corrections
hold and the discovery change passes independently.

Documenter should correct the affected sources, update the evidence
and recheck the built site and links. On return, compare current inputs
with these identities, recheck the four cases and affected pages, and
reassess the full gate. State and the recovery route are in
`.standards/STATE.md`. This review changes no product file.
