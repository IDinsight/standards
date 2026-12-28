<!-- STANDARDS
Artifact: REVIEW
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
ReviewKind: IMPLEMENTATION
-->

# Review Report

`Cycle`: `carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5`
`ReviewKind`: `IMPLEMENTATION` `Status`: `BLOCKED` `User Style`: `tony`

**Blocked.** Both original failures now pass. In F-001 a valid
style name can stop a handoff or hide a missing acceptance reference.
Developer needs to separate the saved name from record evidence.

## Assessed Inputs and Scope

Reopened on 28 December 2026 UTC. The earlier assessment at `4a6c4054`
(report `a7673b171e88`) predates the runtime corrections, the additional
tests and the current evidence. Its pass and its test limitation are
superseded. The review covers the same 24 conditions in a `STANDARD`
cycle with `FULL_DELIVERABLE`. AC-007 remains retired.

- `edbfdf23..0ddf00b4` on `tz6/feature-adds` starts at the installation
  before the audit. Clean index and worktree at entry, including untracked
  paths. The tooling and publishing changes in `e8c25b5c` and `6e481a0a`
  affect the commands available. They are separate from the feature.
- Entry state `c4ad6655fdf4` assigns an implementation rerun under frame 2.
  Developer owns that frame. Its reruns end at Documenter before final
  review resumes. Frame 1 returns to Synchronizer after final review.
  No pending question, obligation, cadence change or baseline reconciliation.
- Project references loaded `NONE`. No Reviewer reference directory exists.
  Reloaded the report's saved style. No authoring conversation is visible
  here. Client history and author models cannot be certified. A different
  model of equal or higher capability is recommended when available.

Git object prefixes below identify this cycle's records under
`.standards/docs/` and the source paths at entry.

| Input | Git object |
| --- | --- |
| `.standards/CONTEXT.md`, scope, specs | `165445dbe909`, `419aaea76c2d`, `064b211e9ddc` |
| Development, verification, final review | `74afae5640bd`, `1383e8c1c208`, `0b5ed4ce31e5` |
| Documentation, synchronization | `b828a13df7b9`, `a0cd022d9815` |
| `PROTOCOL.md`, `protocol/`, `runtime/` | `d86bbbcd5d7d`, `4fd5a9897f9d`, `47765fd4d1c3` |
| `skills/` including evals, `templates/`, `test/` including fixtures | `c177110d1fc2`, `37a5b7aca750`, `5fda400b069c` |
| `lib/`, `scripts/`, `INSTALLER.md` | `4690d04dba44`, `e08f6db6a001`, `2783b0f5680f` |
| `package.json`, `pnpm-lock.yaml`, `justfile` | `cf030ebff3d4`, `aa9e9ce2141f`, `57aa4975de40` |
| `README.md`, `docs/` | `597839e7a34f`, `46e3e2f971ad` |

## Contract and Evidence Assessment

The saved request,
[scope](../../scope/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md),
and
[design](../../specs/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
agree on explicit selection, exact filenames, role precedence and the
minor upgrade. No change to acceptance, design or project context is
needed. I found no reliance on a project reference as evidence.

- The
  [plan](../../development/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
  went from proposed at `5ba87566` to locked at `0eb6ef1d`. It records
  all four steps done, `AFTER_IMPLEMENTATION`, no increment, and full
  completion. Its last self-check identities match all 25 source files.
  DEV-001 and DEV-002 replace the earlier parser and selector results.
  The walkthroughs for DEV-003 and DEV-004 describe the written rules.
- The
  [Tester report](../../verification/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md)
  records the restored second assignment and completed `REVERIFY`
  with purpose `FULL` and target `NONE`. Only state and verification
  changed from the tested `ce263985` to `0ddf00b4`. Both full submissions
  are present. Neither is a checkpoint or scoped return. Their general
  claim that every offered name works fails in F-001.
- E numbers below name Tester's evidence. E26–E32 supersede the earlier
  wrap failures. E23 remains applicable to the decision table because
  its inputs have no affected whitespace. Only the style value reader
  uses the revised folding function. E6 still samples unchanged prompts
  and ordinary names. The code, settings and dependencies for those
  decisions still match. The checks below are independent diagnostics.

| Requirement and design area | Evidence and current disposition |
| --- | --- |
| AC-001, AC-018, open and edited selections | **Saved Style Choice**, **Start a cycle**, E6 and E26–E27 support saving the resolved filename and replacing it on a new open choice. Editing is assessed from the rule. |
| AC-002, clearing | Developer's lock rule, E6 and E31 support clearing the cycle while the approved plan keeps its style. |
| AC-003, no inference or writes | Help, Navigator and receiving rules, E6, E27, E30 and the read-only checks below support this. A record alone never sets the cycle choice. |
| AC-004, limited selections | Standalone entry, E6 limited, Scoper 24 and Documenter 75 preserve the role-specific choice. |
| AC-005, lifecycle | Start, pending request, promotion, policy, recovery, cancellation and sign-off rules agree with both templates and E29. No previous-cycle default. |
| AC-006, validation | Both state readers and E26–E29 support absence, `NONE`, valid names and rejection of duplicates, unreadable, empty, invalid, path-shaped and inactive choices. |
| AC-006, incidental syntax | Real comments and labels in other values are isolated. The literal filename, wrapped padding and adjacent spaces pass the probes below. Blank paragraphs remain invalid. |
| AC-008, exact file and first record | E23, E27, E30 and discovery tests support the initial plan and separate `tony.md` and `tony.md.md`. F-001 blocks the guarantee of a usable offer. |
| AC-009, skip and return | E28, E30 and the probe support omission for missing files, ambiguity and barred selectors. The choice survives for later roles. F-001 concerns a permitted selector misread after saving. |
| AC-010, own style, lock and review kind | E6, E23 and the two-report and lock tests support retaining the matching report's style, an existing choice even if its file is gone, and a locked `NONE`. |
| AC-011, unlocked `NONE` | The proposed plan test and installed record check both allow an offer. |
| AC-012, uncertainty | E23 and discovery tests distinguish damaged records, unreadable locks or inventories, unknown kind and a missing referenced plan from a first record. |
| AC-013, all routes and modes | **Handoff Rules** and **Next-Role Invocation Options** share the decision across every message route. E23 and E31 support this. F-001 can affect any route into a record role. |
| AC-014, invocation and options | The base text, client syntax, independent chat directions and review kind are preserved. E6 and handoff evals keep options beside the message. |
| AC-015, no choice | E23, damaged-report and CLI tests and 18 local comparisons support `none`, unchanged other fields and no extra output line. |
| AC-016, receiving role | The sentence is explicit and the recipient saves its own selector. F-001 shows the resulting record can fail a mandatory check. |
| AC-017, deletion | E6 and Documenter 14 support omission of a new selection while the cycle keeps its choice. |
| AC-019, immediate continuation | E6 and the source protocol use the same checks when both roles can run together. The same storage risk applies. Independent assessments still require separate chats. |
| AC-020, source agreement | Checked the protocol, both changed chapters, nine skills, five record templates, two state templates and runtime output reference. No general ban remains. Navigator persists nothing. |
| AC-021, eval definitions | Scoper 31–32, Architect 20, Developer 74, Tester 45 and Documenter 14 cover offer, omission, return, lock, no choice and deletion. Architect 17 and Tester 39 retain the separate rules for locks and review kinds. |
| AC-022, user guidance | Permitted later dependency on Documenter. See below. |
| AC-023, installation | Only workflow coordination, context and records changed. All 214 installed framework files match the release. |
| AC-024, old projects | E28–E29, installer inspection and the release test support byte preservation, a missing field reading as `NONE` and subsequent selection. E28 separately covers an inactive installation. |
| AC-025, minor release | The tagged check below passed. Six previous fixtures still omit the field. One exercises a saved style. Feature commits have no breaking mark. The working version stays at 0.15.2. |

## Checks and Results

From the repository root on 28 December 2026 UTC, macOS arm64, Node.js
23.10.0, with the workspace dependencies. Commands here exited 0 except
where noted. The local Git launcher warned about its optional temporary
cache in the read-only sandbox. Comparisons succeeded.

- `node .standards/bin/check.mjs` passed at entry and with the reopened
  report. `git status --short --branch --untracked-files=all`, the commit
  history, `git diff --stat edbfdf23 HEAD`,
  `git diff --name-status ce263985..HEAD` and
  `git diff --check edbfdf23 HEAD` establish the reviewed range.
  Only this report changed during inspection. No feature path was
  deleted or moved. I compared the plan's last hashes with
  `git ls-tree -r HEAD` and mapped installed paths to source paths in
  `git ls-tree -r v0.15.2`. I checked the scope inventory against the
  design, plan and verification. All 24 IDs are present in each.
- `git diff --check` passed. The command below also passed during the
  review, with no issues in the 382 files that the project config included.

  ```sh
  node_modules/.bin/markdownlint-cli2 \
    .standards/docs/reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/implementation.md
  ```

- The command below ran 303 tests. All passed, no skips or cancellations.
  The tests added at `8729750c` now assert retention of an unlocked
  choice, unlocked `NONE`, exact file lookup and a lost plan. This
  supersedes the previous report's missing-test note. The later tests in
  `test/runtime.test.js` check the field and record functions directly.
  Its selector round trips at lines 2126-2220 do exercise a checker, but
  none of the names looks like a workflow reference. Tester's separate
  E31 covers all 402 tests, including packed installation. I did not
  repeat registry or alternate-platform runs.

```sh
node --test --test-reporter=spec test/state.test.js test/protocol.test.js \
  test/invocation.test.js test/runtime.test.js test/review.test.js \
  test/completion.test.js
```

### Recovery cases

- Reran the exact [two-client probe](final-deliverable.md#two-client-probe).
  All 14 states passed the checker, the 28 decisions agreed with the
  expected outcomes, and state bytes stayed unchanged. Real structure
  is now found outside values. Scoper and Developer both received
  `tony<!--literal-->.md` and `x ## Handoff.md` intact. Developer got
  the full `<formal>.md` selector. Neither bar form produced a Developer
  sentence. Both worked for Scoper. Discovery still exposes the existing
  unspaced-bar selector, as required for unchanged output. A new offer
  checks the stricter record rule after the lock and own choice.
- Reran the exact `node --input-type=module -e` commands for E16 and E19
  from the verification report at `244c01d3` and `c8980bcc`. All five
  forms passed validation, parsing and the paired Prettier comparisons.
  Folding a break before removing padding keeps both spaces in the
  two-space name. E27 confirms both installed clients select that file.
- The fixes address [the original state defect](final-deliverable.md#F-001)
  and [the unusable bar offer](final-deliverable.md#F-002) in these
  reproductions. Their dispositions belong to the resumed final review.

### Existing projects

I compared the candidate helper with the branch installation using
the current recovery state without the new field. All 18 comparisons
matched, and the state bytes were unchanged. The release check in a
temporary tagged clone then reported unchanged roles and a successful
minor upgrade for all seven fixtures. I inspected the byte comparison
and upgraded checker in `scripts/check-release.mjs` and the validation
and initial-install guard at `lib/installer.js:101-119,332-335`.

<!-- markdownlint-disable MD013 -->

```sh
node --input-type=module -e '
import {discoverInvocation as old} from "./.standards/bin/lib/invocation.mjs"
import {discoverInvocation as now} from "./runtime/lib/invocation.mjs"
import {readdirSync,readFileSync} from "node:fs"
import assert from "node:assert/strict"
const state=()=>readFileSync(".standards/STATE.md")
const before=state()
let n=0
for(const client of ["codex","claude"])
  for(const role of readdirSync("skills").filter(f=>!f.startsWith("."))) {
    const a=await now(".",role,{client}), b=await old(".",role,{client})
    assert.deepEqual(a.userStyles.handoff,
      {status:"none",saved:null,sentence:null,reason:null})
    delete a.userStyles.handoff
    assert.deepEqual(a,b)
    ++n
  }
assert.deepEqual(state(),before)
console.log(n)
'

node --input-type=module -e '
import {execFileSync as run} from "node:child_process"
import {mkdtempSync,readFileSync,rmSync,symlinkSync,writeFileSync} from "node:fs"
import {tmpdir} from "node:os"
const root=mkdtempSync(tmpdir()+"/handoff-release-")
try {
  run("git",["clone","-q","--local","--no-hardlinks",".",root])
  symlinkSync(process.cwd()+"/node_modules",root+"/node_modules","dir")
  const file=root+"/package.json"
  writeFileSync(file,readFileSync(file,"utf8").replace(
    "\"version\": \"0.15.2\"","\"version\": \"0.16.0\""))
  run(process.execPath,["scripts/check-release.mjs"],{cwd:root,stdio:"inherit"})
} finally {rmSync(root,{recursive:true,force:true})}
'
```

<!-- markdownlint-enable MD013 -->

### Installed record check

I ran the following from the repository root. Exit 0 from the observation
script means it ran to completion. It prints the individual checker exits
reported in the finding. Each client used its installed helper. No real
style contents were involved.

<!-- markdownlint-disable MD013 -->

```sh
node --input-type=module -e '
import {cpSync,mkdirSync,mkdtempSync,readFileSync as read,realpathSync,
  rmSync,writeFileSync as write} from "node:fs"
import {tmpdir} from "node:os"
import {spawnSync} from "node:child_process"
import {installProject} from "./lib/install.js"
const root=realpathSync(mkdtempSync(tmpdir()+"/handoff-"))
const base=root+"/.standards/", clients=["codex","claude"]
function tool(name,...args) {
  const r=spawnSync(process.execPath,[base+"bin/"+name+".mjs",...args,"--json"],
    {cwd:root,encoding:"utf8"})
  return [r.status,JSON.parse(r.stdout)]
}
try {
  await installProject({projectRoot:root,clients,mode:"BROWNFIELD",hooks:false})
  cpSync("test/fixtures/upgrade/standard-documenting",root,{recursive:true})
  const record=base+"docs/documentation/export-csv-20260905T090000Z-4d5e6f7a.md"
  const state=base+"STATE.md", src=read(state,"utf8"), doc=read(record,"utf8")
  const dir=base+"user-styles/documenter/"
  mkdirSync(dir,{recursive:true})
  function check(name,text=doc) {
    write(record,text.replace("`User Style`: `NONE`","`User Style`: `"+name+"`"))
    const [exit,result]=tool("check")
    return [exit,...result.problems.map(p=>p.message)]
  }
  const partial=doc.split("## Documentation Work")[0]
    .replace("IN_PROGRESS","COMPLETE")+"## Documentation Work\n\nAC-001\n"
  for(const id of ["tony","D-"+"100","AC-002"]) {
    write(dir+id+".md","")
    write(state,src.replace("`BaselineReconciliation`:",
      "`UserStyle`: `"+id+".md`\n\n`BaselineReconciliation`:"))
    const before=check("NONE")
    const offers=clients.map(c=>tool("invocation","documenter","--client",c)
      [1].userStyles.handoff.sentence)
    console.log({id,before,offers,stem:check(id),full:check(id+".md"),
      incomplete:check(id,partial)})
  }
} finally {rmSync(root,{recursive:true,force:true})}
'
```

<!-- markdownlint-enable MD013 -->

## Findings

### F-001 — The checker treats a carried style name as workflow evidence

`Severity`: `P2` `Status`: `OPEN` `Owner`: `DEVELOPER`
`FailureType`: `IMPLEMENTATION`

- **Where it fails.** AC-008 and AC-016, **The handoff result** and
  **What the receiving role does**. At `0ddf00b4`, the offer at
  `runtime/lib/invocation.mjs:479-487` checks the selector and
  `runtime/lib/records.mjs:108-113` checks the header syntax. Both permit
  the names below. After persistence, `runtime/check.mjs:537-564,714`
  searches the whole record for references. Lines 443-450, 461-464,
  518-521 and 855-858 also inspect style text for acceptance IDs.
- **Blocked handoff.** Start with the `standard-documenting` fixture and
  save the filename of `.standards/user-styles/documenter/D-100.md`.
  The record has unlocked `NONE`. With this file present, both clients
  give the style sentence. Before accepting it, `check` exits 0.
  Saving either the offered stem or the full filename in the existing
  record changes the exit to 1. The checker demands a synchronization
  reference. The style is legal and the evidence body did not change.
  The recipient cannot keep that selection and pass the required check.
- **Missed omission.** In the same fixture give a complete record only
  AC-001 in its body. With `tony` the checker correctly reports missing
  AC-002. With the offered style from `AC-002.md` it exits 0. The style
  supplies the sole mention. This hides a missing reference from the
  mechanical check. It does not satisfy the actual acceptance condition.
- **Cause and extent.** The scan predates this feature. The new handoff
  offer now feeds it valid filenames through the receiving role's header.
  This is separate from the corrected bar rule. The reader can store and
  recover the selector, but the identifier scans also interpret it as
  evidence. The same scans cover other record owners and both bare and
  file-qualified references. Tester coverage uses its evidence section,
  so that particular missing-coverage example does not extend to Tester.
  The checks for bad references still do.
- **Smallest correction.** Treat the actual `User Style` header value as
  data throughout reference and acceptance checks, including expedited
  checks. Keep legitimate selections usable and keep checking real body
  references, missing coverage, placeholders and locks. Verify both
  directions with the installed probe above. No new filename restriction
  or change to the user's choice is needed.

## Questions, Limitations, and Later Dependencies

- No user decision or separate verification defect is pending. The
  checker failure needs a product correction. Tester should reassess the
  affected behavior and full verification against the corrected files.
- AC-022 remains with Documenter. The cycle-start and separate-chat
  guidance now distinguishes the cases in the
  [first](../../synchronization/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md#D-001)
  and
  [second](../../synchronization/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md#D-002)
  synchronization entries. Synchronizer retains their disposition.
  The [resume guide finding](final-deliverable.md#F-003) still applies
  at `docs/src/content/docs/guides/resuming-work.md:57-61`. Documenter
  needs to distinguish a role-only repeat from a new cycle choice and
  refresh the README, runtime reference and site evidence after the fix.
  The older completion record predates these findings.
- E6 sampled one model once per case. The deletion sample printed
  unselected files, so it supports only the observed non-application.
  Paid evals are outside scope. The contract accepts inspection, actual
  helper results and samples for agent wording. No claim of model
  reliability or full site review is made here.
- An initial eval listing tried to read a macOS metadata file and exited
  1. Restricting the read to `skills/*/evals/evals.json` covered all nine
  roles. A first scratch probe tried replacing a placeholder in an
  already filled fixture. It exited 0 with `NONE` still selected. I
  discarded that result. After I corrected the substitution, the
  library also reproduced false reference errors for unknown acceptance
  and development identifiers and a filename resembling a file-qualified
  finding. The installed command above isolates the failure against the
  original record.

## Progress and Conclusion

**Blocked on F-001.** The original examples pass and the implementation
assessment covers all current conditions. A valid style can still stop
a recipient from handing off or hide missing coverage. Developer owns
the correction. Source, tests and other reports are unchanged.

Preserve frames 1 and 2. The new implementation failure returns to this
review after Developer's correction and any required reruns. On return,
compare the inputs again, require full current Developer and Tester
evidence, and verify that saved names leave the reference checks
unchanged while genuine missing evidence is still reported. Frame 2
still runs through Documenter before final review resumes.
