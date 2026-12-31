<!-- STANDARDS
Artifact: REVIEW
Cycle: add-project-memory-and-raise-the-20261230T212409Z-217aec9f
ReviewKind: IMPLEMENTATION
-->

# Review Report

`Cycle`: `add-project-memory-and-raise-the-20261230T212409Z-217aec9f`
`ReviewKind`: `IMPLEMENTATION`
`Status`: `BLOCKED` `User Style`: `tony`

## Assessed Inputs and Scope

- STANDARD, FULL_DELIVERABLE. The request in `.standards/STATE.md` includes
  the user's latest decision on matching draft facts. The ignored local brief
  named there has SHA-256 prefix `22afc45675ac`. No memory for this checkout.
- Compared `ede3490fb51a376d018dae8cf33c5ae23cb71ebb`, the installation
  immediately before the audit, through
  `f75383737a7ac4fb2a3745ca77fe7157319e146d` on `tz6/feature-adds`.
  This range includes all 37 changed paths. The index and worktree were clean
  including untracked files, with no deletions or conflicts.
- Paths below use that end revision unless specified. Read `AGENTS.md`,
  installed protocol, mode, state and `.standards/CONTEXT.md`. Under
  `.standards/docs/`, use this cycle's ID above plus `.md` in `scope/`,
  `specs/`, `development/` and `verification/`. At entry, no prior review,
  active recovery, pending cadence, obligations or user blocker.
- Inspected shipped `PROTOCOL.md`, `protocol/`, `templates/common/`, `skills/`,
  `runtime/`, `lib/` and `test/`, including unchanged callers, packaging,
  guides, dependency lock and lint settings. Keep discovery separate from
  memory. Project references loaded were NONE.
- No authoring conversation is visible here. I cannot certify other sessions
  or identify their models. I recommended an independent model of equal or
  higher capability where known. The assessment uses saved work and direct
  checks.

## Contract and Evidence Assessment

The scope, technical design and Tester's evidence rows agree on 48 current
conditions. AC-002 is retired. The Auditor described the pre-change behavior
at `ede3490f`. The shipped changes account for the differences from that
baseline. I found no conflicting upstream decision or new compatibility
layer. Neither the plan nor the verification report lists a project reference.

The plan changed from PROPOSED at `1b212310` to locked STEPWISE at
`d8d00696`. It records approval of the two extra steps. All eleven steps
report DONE, AFTER_IMPLEMENTATION with no increment. Tester resumed six
suspended assignments and returned FULL with no target. I compared DEV-001
through DEV-011 and the final evidence tables with the files. The last
change after `4a562b1a` covered state, the verification report and the
installer test. The latter matches the recorded `480001983d76`. It replaces
the obsolete copy-on-import assertions that failed in DEV-009.

The three findings below prevent reliance on the completion claims. The tests
observe narrower cases. I found no separate error in their reported
results. The earlier draft retention proposals are history. I used
DEV-011 **Fourth Correction**, the revised design and Tester's **Draft
import decision checks** for the user's latest decision.

### Project memory

| Conditions and design area | Evidence and assessment |
| --- | --- |
| AC-001, AC-004 — Folder ownership and contents | Supported on first use and refusal. `prepareFolder`, the marked guide, the installed root test and the misplaced-marker test cover creation, manual directions and the consent boundary. `writeNew` uses exclusive creation. |
| AC-003, AC-041 — Creating an entry and shared Markdown | The guide, allocator and tests agree on dates, repeated titles, suffixes, fixed cycle paths, links, section labels and reasons. F-001 and F-002 block reliable allocation and reuse. |
| AC-005 — Privacy | Entry Format and the guide cover title, path, ID, source and links. The last mixed-file trial omitted the synthetic password and disclosed the omission. The agent screens content before calling the tool. |
| AC-006, AC-009 — Last role and permissions | Supported by the route table, Reviewer and Synchronizer handoffs, general and documentation permissions, both installed instruction checks and the expedited trial. Only the named memory writes are authorized. |
| AC-007, AC-008 — Draft and ending | The delimiters separate proposed text from additions. Inspected correction, acceptance, skip, default retention, rework, direct recovery, cancellation and post-success ending rules in the protocol and both decision and installation chapters. The scan below retained the later fact. Check F-002 before trusting an existing entry. |
| AC-010 — Freshness | Reviewer and Synchronizer exclude memory, including untracked entries. The freshness and state rules agree. Live additions left coordination unchanged. The normal guide marker and title do not claim workflow provenance. |
| AC-011, AC-014 — Direct and historical requests | Valid active, terminal and historical cases work. A retained ID alone selects no past entry. The live additions reached the intended locations. F-001 and F-002 affect unsafe states and collisions. |
| AC-012, AC-013 — Intent and Navigator | Managed instructions, Navigator boundary, skill, ASSESS and evals 66 and 80 agree. The unclear trial asked without writing. Navigator appended outside the draft and kept previous bytes. Replacement requires confirmation. |
| AC-015, AC-016 — Entry checks | The managed instructions reach both clients. Auditor requires relevant lines with paths, conflicts and answers. Expedited Developer checks on entry and resume. Both client installations and the no-role trial support these routes. |
| AC-017, AC-018, AC-019, AC-020 — Checking Memory | The corrected live conflict named the ignored entry and asked first. The scan below handles absence, hidden files, wrapping and adjacent items. The instructions distinguish an exception from a change, require the successor first and retire only the marked item, including any draft copy. |
| AC-021, AC-022 — CATCH_UP | Both packaged catalogs expose the mode and retain EXPLAIN. The live answer cited three paths, explained reasons and replacement, disclosed the printer gap and made no edits. The mode also covers empty memory, Done-only entries and the limits of note dates. |
| AC-023 — Preservation | The packed test compares the unmarked note, its inode, timestamp and directory listings through install, reinstall, reset, upgrade and removal. No CLI operation targets memory. |
| AC-024 — Mode inference | Memory-only directories correctly preserve GREENFIELD. The type of the root entry matters for ordinary programs. See F-003. |
| AC-025 — Offer | Inspection of both chapters confirms one optional offer, same-turn retained cancellation and later historical save. The greenfield preview carries its offer across approval. Separate permissions for destructive commands remain. |
| AC-026, AC-027 — CLI output | `records` controls the loss warning. Interactive previews warn once and confirm once. Dry-run and confirmed reset tests check output. Uninstall independently checks directory presence, prints the agreed text for both clients and restores user instructions with zero records. |
| AC-028 — Delivery | The runtime, installer, CLI, reset, uninstall, invocation and packed tests exercise real installations. Instruction assertions verify delivery. They do not simulate user decisions. The new failures are outside the tested examples. |
| AC-029, AC-030 — Live evidence | Tester's four reruns cover draft, later conflict and both additions. Retain the initial clarification and history cases. Their inputs had no import or overlapping fact. The same rules apply. The record identifies the client, model, counts, results and limits. |
| AC-041, AC-044 — Named-file routing | `--note` creates a fresh note beside the draft, rejects conflicting selectors and a linked directory. The shared procedure applies across roles and modes. F-001 affects state validation before creation. |
| AC-042, AC-045, AC-046 — Mixed sources | Tester's **Live import after the decision** saved two distinct Source paragraphs, reasons for vinyl and rejected magnets, and an explicit missing reason for the line limit. It excluded the obsolete policy. The ordinary reader finds these items. |
| AC-003, AC-007, AC-011, AC-013, AC-044, AC-047 — Matching a draft | The six-label comparison includes draft facts in every chat. The guide, shared procedure and corrected tests agree. The trial left the accepted draft unchanged. The reader replay and inspection support the same result without acceptance history. Skipping discards a match and keeps independent additions. |
| AC-047, AC-048, AC-049 — Conflicts, reports and inputs | The procedure compares all files before allocating, holds disputed groups for a decision, skips duplicates and empty groups, continues independent saves and protects aliases. The trial reported the paths, decisions, omissions and correction option. Source hashes and metadata stayed unchanged. |

### Discovery read limit

| Conditions and design area | Evidence and assessment |
| --- | --- |
| AC-033, AC-036 — Inclusive size | `test/invocation.test.js` measures disk bytes with multibyte text and CRLF. Checker-valid 3 MiB and 4 MiB plans returned STEPWISE, concise and locked. A contained linked mode put its metadata at the end. All passed. |
| AC-034 — Oversize behavior | At 4,194,305 bytes, a readable plan header yielded unknown settings and incomplete discovery. A mode disabled the catalog. Both reported the path and 4 MiB. Tester's old-reader controls failed as expected. |
| AC-035, AC-037 — Shared reader and specification | `runtime/lib/invocation.mjs:39-55` checks strict greater-than against `MAX_WORKFLOW_BYTES` before decoding. The schema guide agrees. Containment, ordinary directories, file checks, style access and other limits are intact. Moving state validation into `runtime/lib/state.mjs` leaves that byte check independent. |

### Both changes

| Conditions and design area | Evidence and assessment |
| --- | --- |
| AC-039 — Source boundary | Only current records, context and state changed in the installation. The private brief is ignored. Only the saved request names it in plain text. Issue 88 remains a reference. |
| AC-040 — Regression checks | The full suite passed independently. Tester recorded passing JS, Markdown, tracked formatting and offline workflow lint on matching inputs. Dependencies, lockfile, scripts, CI and lint configuration are unchanged. |

## Checks and Results

Reviewer diagnostics ran from the repository root at the revision above
on 2026-12-31 UTC, macOS arm64, Node 23.10.0 with the installed workspace
dependencies. Temporary installations below use the shipped source.
The workflow checks in this checkout use its installed runtime.

- `node .standards/bin/check.mjs` passed at entry and during review.
  `git diff --check ede3490f..HEAD`, `git diff --quiet HEAD` and
  `git diff --cached --quiet` exited 0 before the handoff.
  `git status --short --untracked-files=all` showed only this new report.
  `git ls-files -u -- .standards` was empty. The repeated checks outside
  the read-only sandbox cleared the macOS Git cache warnings.
- `node --test --test-reporter=spec "test/*.test.js"` passed all 423
  tests in 233 seconds, exit 0. No skips, cancellations or todos. Includes
  the packaged install, eleven memory cases and five byte regressions.
- `node_modules/.bin/eslint .` and `node_modules/.bin/markdownlint-cli2`
  with this report's relative path passed, exit 0. The Markdown config
  included 381 files. These checks supplement Tester's full run.

### Unresolved merge diagnostic

In a disposable install the checker initially passed. Both versions of
the state remained unmerged in Git throughout the three saves. With each
version visible in turn, the checker exited 1 for the conflict. The writer
exited 0 on every call and created a cycle file and two notes. The wrapper
exited 0. No entry was created in this checkout.

```sh
node --input-type=module <<'JS'
import {installProject} from './lib/install.js'
import {mkdtempSync,readFileSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {spawnSync} from 'node:child_process'
const d = mkdtempSync(tmpdir()+'/review-memory-')
try {
  await installProject({projectRoot:d,mode:'BROWNFIELD'})
  process.chdir(d)
  const run = (cmd,args,input) => {
    const r = spawnSync(cmd,args,{input,encoding:'utf8'})
    console.log(cmd,args[0],r.status,(r.stdout+r.stderr).trim())
    return r.stdout.trim()
  }
  const p = '.standards/STATE.md'
  const a = readFileSync(p,'utf8')
  const b = a.replace('`Id`: `UNSET`',
    '`Id`: `labels-20261201T000000Z-12345678`')
    .replace('`Request`: `UNSET`','`Request`: `Labels`')
    .replace('`CycleMode`: `UNSET`','`CycleMode`: `STANDARD`')
    .replace('`CompletionPolicy`: `NONE`',
      '`CompletionPolicy`: `FULL_DELIVERABLE`')
  const check = () => run('node',['.standards/bin/check.mjs'])
  const save = (...args) => run('node',
    ['.standards/bin/memory.mjs','new','--title','Labels',...args])
  writeFileSync(p,b)
  check()
  run('git',['init','-q'])
  const blob = s => run('git',['hash-object','-w','--stdin'],s)
  run('git',['update-index','--index-info'],
    '100644 '+blob(b)+' 2\t'+p+'\n100644 '+blob(a)+' 3\t'+p+'\n')
  check()
  save()
  save('--note')
  writeFileSync(p,a)
  check()
  save()
  run('git',['ls-files','-u'])
} finally {
  process.chdir(tmpdir())
  rmSync(d,{recursive:true,force:true})
}
JS
```

### File and directory diagnostic

In another disposable project the only implementation was an executable
called `standards-memory`. Install and reset preview both returned GREENFIELD.
Renaming the same file to `labels` returned BROWNFIELD. I then used a marked
memory directory for four calls with the historical selector. The exits in
order were 0, 1, 0 and 0. Each successful call printed the existing path.
The second rejected the extra header. The wrapper exited 0.

```sh
node --input-type=module <<'JS'
import {inferMode,installProject} from './lib/installer.js'
import {resetProject} from './lib/reset.js'
import {mkdtempSync,writeFileSync,rmSync,renameSync,mkdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {spawnSync} from 'node:child_process'
const d = mkdtempSync(tmpdir()+'/review-entries-')
try {
  process.chdir(d)
  const root = 'standards-memory'
  writeFileSync(root,'#!/bin/sh\necho labels\n',{mode:0o755})
  console.log('install', (await installProject({projectRoot:d})).mode)
  console.log('reset', (await resetProject({projectRoot:d,dryRun:true})).mode)
  renameSync(root,'labels')
  console.log('renamed',await inferMode(d))
  const id = 'labels-20261201T000000Z-12345678'
  const other = 'stock-20261202T000000Z-87654321'
  const tool = '.standards/bin/memory.mjs'
  const p = root+'/cycles/2026-12-01-'+id+'.md'
  mkdirSync(root+'/cycles',{recursive:true})
  writeFileSync(root+'/README.md','<!-- standards:project-memory -->\n')
  const head = '# Labels\n\nCycle: '+id+'\n\nLinks: none\n\n'
  const body = '**Done:**\n\n- Documented an example.\n\n'
  for (const s of [
    head+body+'- Cycle: 14 days.\n',
    head+'Cycle:  '+other+'\n'+body,
    head+body+'  Cycle: '+other+'\n',
    '# Examples\n\n'+body+'~~~\nCycle: '+id+'\n~~~\n',
  ]) {
    writeFileSync(p,s)
    const r = spawnSync('node',[tool,'new','--title','Add','--cycle',id],
      {encoding:'utf8'})
    console.log(r.status,(r.stdout+r.stderr).trim())
  }
} finally {
  process.chdir(tmpdir())
  rmSync(d,{recursive:true,force:true})
}
JS
```

### Section reader diagnostic

The supplied shell block and its six-label variant passed the checks
below, exit 0. I supplied the file changes. This verifies the sections
the reader returns, without simulating an agent's decision to edit them.

```sh
python3 -B - <<'PY'
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
block = Path('PROTOCOL.md').read_text().split('### Checking Memory\n')[1]
scan = block.split('```sh\n')[1].split('```')[0]
pair = 'Still applies|Rejected'
full = scan.replace(pair, 'Done|Why|'+pair+'|Learned|Left for later')
with TemporaryDirectory() as d:
    def read(command):
        return run(['/bin/sh', '-c', command], cwd=d, check=True,
                   text=True, capture_output=True).stdout
    assert read(scan) == ''
    root = Path(d, 'standards-memory')
    (root/'notes').mkdir(parents=True)
    (root/'cycles').mkdir()
    (root/'notes/.old.md').write_text(
        '# Stock\n\n**Done:**\n\n- Issued.\n')
    entry = root/'cycles/labels.md'
    extra = '**Rejected:**\n\n- Magnets.\n  Reason on next line.\n'
    draft = ('<!-- standards:memory-draft -->\n\n**Still applies:**\n\n'
             '- Paper.\n  - Replaced by vinyl.\n- Dark print.\n\n'
             '<!-- standards:memory-draft-end -->\n')
    entry.write_text(draft+extra)
    result = read(scan)
    assert 'Issued.' not in result and 'Issued.' in read(full)
    assert all(x in result for x in ['Dark print.', 'Replaced by', extra])
    entry.write_text(extra)
    assert read(scan).strip().endswith(extra.strip())
    assert 'Paper.' not in read(full)
    print('section checks passed')
PY
```

## Findings

### F-001 — Memory can go to the wrong cycle during a merge

`Severity`: `P2` `Status`: `OPEN` `Owner`: `Developer`
`FailureType`: `IMPLEMENTATION`

- `runtime/memory.mjs:73-119,198-206` at `f7538373`. AC-041, AC-011,
  AC-014 and AC-044. See design **Creating an entry** and **Memory from
  named files**.
- One branch has an active cycle and the other has none. Putting one
  version of `STATE.md` in the working tree removes the text markers
  while Git can still hold both versions. A chat can now attach a fact
  to a cycle the merge discards, or save it as a standalone note.
- The diagnostic above reproduced both destinations. The writer reuses
  `stateProblems`, but the index check is separate in
  `runtime/check.mjs:906-927`. Looking only for marker lines misses this
  case. The same path serves all selectors and reads both coordination
  files.
- Refuse an unresolved Git entry for either coordination file before
  preparing the memory folder on any route. Keep ordinary projects
  outside Git working. Verify refusal without writes, then successful
  allocation after resolution.

### F-002 — Text in the body can stand in for a cycle header

`Severity`: `P2` `Status`: `OPEN` `Owner`: `Developer`
`FailureType`: `IMPLEMENTATION`

- `runtime/memory.mjs:34-40,146-180` and `PROTOCOL.md:2277-2284` at
  `f7538373`. AC-003, AC-011, AC-014 and AC-041. See design **Creating
  an entry** and **Folder ownership and contents**.
- At the expected cycle path, put an example under Done with the matching
  `Cycle` line inside a fenced block and no cycle header. The tool returns
  `existing`. It also accepts a normal header followed by a conflicting
  standalone cycle declaration indented two spaces after the body.
- The file diagnostic shows both results. `cycleLines` pools header and
  section matches, so a body match can establish identity on its own.
  The section pattern also misses leading spaces. The caller is told to
  trust this check for the next edit. It can add a user's text to an
  unrelated file. The tool itself left the existing file in place.
- Require the identity in the actual header. Refuse ambiguous additional
  declarations. Keep ordinary facts like `- Cycle: 14 days.` valid.
  Apply the same rule to reuse, creation races and direct edits.

### F-003 — A program named standards-memory is ignored on setup

`Severity`: `P2` `Status`: `OPEN` `Owner`: `Developer`
`FailureType`: `IMPLEMENTATION`

- `lib/installer.js:147-157,224,247` and `lib/reset.js:43` at
  `f7538373`. AC-024, design **Cancellation, reset and uninstall**.
- With just an executable file called `standards-memory`, both install
  and reset preview selected GREENFIELD. The file diagnostic above got
  BROWNFIELD after renaming that same program. The previous ignore list
  had no such name.
- `inferMode` ignores the name regardless of file type. A project with
  existing code can start with Scoper before the audit and lose access
  to the expedited and documentation routes.
- Apply the new exclusion only to an actual directory at the project
  root. Check its type without following links or reading its contents.
  Preserve explicit mode choices, upgrades and the other exclusions.

## Questions, Limitations, and Later Dependencies

No blocking user question. I did not repeat the live trials. The separate
Codex trials support the specific approved examples. They do not measure
reliability across clients or exercise a real sign-off. The scope asks for
one observation per case. I inspected the remaining procedures and the
current assertions. I did not run hosted CI or the exact Node 22.12 minimum.
The full local run and Tester's focused runs on Node 22, 23 and 24 support
the local test requirement.

Documenter still owns these conditions. They do not account for the failure
of this implementation review.

- AC-031 requires site guidance for memory, privacy, lifecycle and CATCH_UP.
- AC-032 requires consistent site and root guides, a successful site build
  and link checks. In particular, `README.md:32-36,105` and
  `docs/src/content/docs/roles/navigator.md:120` still give the old boundary.
- AC-043 requires instructions for named files, note locations and use in
  existing projects.
- AC-038 requires the discovery limit on the site's runtime-files page.

## Progress and Conclusion

**Blocked.** The tool can choose a destination during an unresolved merge
or accept an example as proof of a file's identity. Setup can miss an
existing program. The discovery limit passed review independently.

All current conditions have been examined. Developer owns F-001, F-002 and
F-003. Correct the shared checks and mode inference, then assess the needed
Tester rerun under the recovery rules. On return, compare all inputs and
repeat the cases above alongside valid allocation, header reuse and mode
selection. Recheck affected verification before any documentation handoff.
