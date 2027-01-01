<!-- STANDARDS
Artifact: REVIEW
Cycle: enforce-project-root-containment-across-20270101T211648Z-787defbd
ReviewKind: IMPLEMENTATION
-->

# Review Report

`Cycle`: `enforce-project-root-containment-across-20270101T211648Z-787defbd`
`ReviewKind`: `IMPLEMENTATION` `Status`: `BLOCKED` `User Style`: `tony`

## Assessed Inputs and Scope

- STANDARD, BROWNFIELD, FULL_DELIVERABLE. Issue 119 as saved in
  `.standards/STATE.md` (entry blob `373502cf`). Forward from TESTING.
  No recovery, obligations, blockers or baseline reconciliation at entry.
- On `tz6/feature-adds`, `ded78485` installed the framework immediately
  before the cycle. Through `0b5d1cf4` only coordination and records
  changed. Compared that product baseline through `3c141cb1` (code) and
  `4f5a6af5` (tests). The checkout was clean at entry, including the index,
  deletions and untracked files. No earlier review. Project memory excluded.
- Git blobs in the cycle's `.standards/docs/<folder>/<cycle>.md` files are
  `scope` `d6135114`, `specs` `0f29d12a`, `development` `73abdd0f` and
  `verification` `3e5ee4d5`. Auditor baseline `.standards/CONTEXT.md`
  `eb7137c9`. Project references loaded by Reviewer, Developer or Tester
  are NONE.
- Under `lib/`, `install-files.js` `0a6e0b6f`, `installer.js` `dcf5a20f`,
  `reset.js` `dab4b452` and `uninstaller.js` `51fc41da` match the plan.
  Test tree `2cda74a7` became `6d70165c` with `test/installer.test.js`
  `fcdc981d` and `test/uninstaller.test.js` `8d427b1e`. These match Tester's
  final inputs. Unchanged callers, fixtures, `INSTALLER.md` `5c18e4e6`,
  `package.json` `afda1996`, `pnpm-lock.yaml` `427116fc`, CI, runtime and
  packaged assets are at `4f5a6af5`.
- No authoring conversation is visible here. Client history and author
  model comparisons cannot be certified. The different-model recommendation
  is advisory. This assessment uses persisted evidence and this checkout.

## Contract and Evidence Assessment

AC-001 through AC-024 are current. None retired. The design maps all 24.
The Auditor describes the pre-change callers and the hazards of joining
unchecked targets and prefixes. The baseline source and branch history
confirm those boundaries. The CLI interface is unchanged. The old directory
helper signatures are gone without aliases.

The proposal in `0e4b3130` matches DEV-001 through DEV-003 as delivered.
The approval question cleared, the style locked and all three steps are
DONE, with COMPLETE, AFTER_IMPLEMENTATION and no current increment. The
self-checks describe valid and invalid paths, workflow comparisons and
rollback. The temporary scripts are unavailable for replay. I relied on
the source, checked-in tests and direct observations below.

Tester recorded COMPLETE, FULL, target NONE. The 11 additions directly
exercise the shared module within the recorded increase to 11. I checked
the final test blobs, fixture setup, assertions, conditions for skipping,
test discovery and mock restoration. The reported 106/106 on Node 23
includes the packed lifecycle. The 105/105 on Node 22.14 excludes it. The
earlier 432 total predates six new cases. Tester's negative controls show
that the baseline failed the outside read, mixed batch, prefix, empty and
root tests. Those tests remain useful. Neither full completion claim covers
the malformed input in F-001, which prevents a passing handoff.

The evidence below refers to the design sections Project paths, Filesystem
access and Data and Control Flow. Line numbers without a filename refer
to `lib/install-files.js`. The test names in the table are short references
to the corresponding files under `test/`.

| Obligation and technical criterion | Evidence assessed | Disposition |
| --- | --- | --- |
| AC-001, AC-002, AC-003 · Check original spelling and strict descent | Lines 26–45 reject rooted inputs, exact parent components and an empty result. Installer 245–291 covers a rooted share inside the project and nested traversal. Uninstaller 324–363 covers empty, root and sibling. The call trace below includes a POSIX absolute path inside the root. | Supported |
| AC-004, AC-005 · Windows drives, shares, separators and parent links | Lines 27–44 split both separators and check drives twice. Installer 245–268 and the root comparison below establish the ordered components. Lines 53–70 and 158–175 inspect each parent with native joins and lstat. Installer 304–314 refuses a linked parent. | Supported under the specified Windows path rules |
| AC-006 · Valid names | Installer 261–277 retains `..dots`, literal POSIX backslashes and `C:x`. Dot and repeated separators normalize. No blanket ban on dots or colons. | Supported |
| AC-007, AC-009 · Independent check and base spelling | Synchronous export at 21–46. Installer 270–277 uses POSIX root. Uninstaller 391–433 reaches the real file through a relative linked root with a trailing slash. Drive and share roots also worked in the comparison below. | Supported |
| AC-008 · Explain refusal | Installer 245–291 and uninstaller 324–375 check the original spelling, empty quotes, cause and expected form. `lib/cli.js` 419–422 forwards the message. NUL may bypass refusal entirely. | F-001 |
| AC-010 · Check reads, counts and mutations | Lines 73–94, 129–147 and 177–194 check before access. Tree traversal uses child types from the checked listing. Counts skip links and return zero for a missing or non-directory start. Lines 208–246 reuse checked destinations. A malformed leaf can still look absent. | F-001 |
| AC-011 · Cover other callers | `lib/installer.js` 75–102, 279–298 separates package reads from project comparison. `lib/reset.js` 44–60 verifies removals and reads fresh templates. `lib/uninstaller.js` 23–57, 120–159, 181–202 checks both listings and all managed trees. Only unrelated skill markers and memory advice allow a linked leaf without following it. Remaining direct reads are package or root operations. | Supported for callers. The shared defect is under AC-010. |
| AC-012 · Reject before staging | Lines 208–214 check the prefix, map targets and walk existing components before creating a working folder. The instrumented checks below cover three positions and kinds. A malformed final operation can commit earlier work. | F-001 |
| AC-013 · Direct child of the root | Lines 26–45, 204–214 reject separators and root spellings and pass a single absolute prefix to mkdtemp. Uninstaller 365–375 and 391–433 check a refused nested prefix and retained scratch location. An empty list returns early. | Placement supported. F-001 affects the error for a malformed prefix. |
| AC-014 · No outside access or changes | Installer 279–291 refuses the outside read and checks the sentinel. Uninstaller 344–363 compares both sibling files, project tree and directory times. The trace below confirms refusal before lookup. | Supported |
| AC-015, AC-016 · Nested work and external assets | Installer 23–46, 120–141, reset 53–77 and uninstaller 34–69 exercise creation, reads, replacement and removal. Packed install uses separate consumer and project trees and compares the shipped assets. Lines 219–246 stage external sources and create missing parents only for writes. | Supported |
| AC-017 · Links, ownership and permissions | Project trees refuse links at 97–115. Components are checked again at use. Installer 143–163, 210–243 and 304–314, reset 123–139 and uninstaller 225–265, 477–485 exercise collisions, mode and group, links, ownership and the unrelated marker exception. Manifest allowlist in `lib/ownership.js` is unchanged. | Supported |
| AC-017 · Rollback and retained backups | Lines 233–295 preserve the spelling, restore targets and remove created parents in reverse order. Installer 293–302 and uninstaller 377–433 check ordinary restoration and a failed restore. The mock intercepts only the restore rename and restores the binding in finally. The test reads the retained bytes and map. | Supported |
| AC-018 · Order and compatibility | `lib/installer.js` 345–375 queues the protocol last. `lib/uninstaller.js` 197–214 removes the runtime last. Preview comparisons are intact. Existing assertions are unchanged, including CLI confirmation and the packed install, reinstall, reset, upgrade and removal. | Supported by Tester's current suites |
| AC-019 · Source-only boundary | From `ded78485` only state, context and cycle records changed inside the installation. No runtime or adapter changes. | Supported |
| AC-020 · Required regression cases | Installer 23–46 and 245–291 plus uninstaller 324–375 cover the listed valid, invalid and platform cases, including creation from an empty tree. | Supported |
| AC-021 · Similar sibling name | Uninstaller 344–363 targets `../proj-sibling/saved.txt` from `proj`. Both directories exist. | Supported |
| AC-022 · Mixed batch | The same test queues an overwrite and a new nested file before the removal. It compares recursive snapshots and backdated directory times to detect temporary staging. | Supported for the required regression. F-001 identifies a separate input. |
| AC-023 · Outside files | Independent sibling snapshots include the target and a second file. The snapshot helper at uninstaller 21–32 records names, directories, links and file bytes. | Supported |
| AC-024 · Installer contract | The current `INSTALLER.md` covers ownership and recovery. The three containment statements remain with Documenter. | Permitted later dependency |

## Checks and Results

From the repository root on 2027-01-01 UTC, macOS arm64, Node.js 23.10.0,
pnpm 10.34.5. `node .standards/bin/check.mjs` passed on entry (exit 0).
Inspected history, the change list, blobs, index and working tree.
`git diff --check ded78485..HEAD` passed (exit 0).
`pnpm exec eslint .` passed (exit 0). `env npm_config_offline=true pnpm test`
passed 438/438 including the packed lifecycle, with no failures, skips,
cancellations or pending tests (exit 0). `pnpm exec markdownlint-cli2`
passed on 385 files (exit 0). I rechecked the blobs and working tree
after the suite. Only this report was new. The tests exercise the saved
cases successfully. The diagnostics below check additional inputs.

The following check exited 0. All seven project helpers refused the sibling
path. All 45 combinations of target, kind and position and seven malformed
prefixes stopped before a lookup or staging. The counter remained zero.
The Windows assertions cover drive and separator cases for both purposes.

```sh
node --input-type=module -e '
import * as a from "./lib/install-files.js";
import assert from "node:assert/strict";
import {win32 as w} from "node:path";
import fs from "node:fs/promises";
import {syncBuiltinESMExports} from "node:module";
let calls = 0;
for (const k of ["lstat","mkdtemp","readdir","readFile"]) {
  fs[k] = () => { calls++; throw Error("unexpected " + k); };
}
syncBuiltinESMExports();
const root = "/proj";
const bad = "../proj-sibling/file";
for (const fn of [a.inspectPath, a.inspectProjectLeaf, a.readProjectFile,
                  a.listProjectDirectory, a.verifyProjectDirectory,
                  a.countMarkdownFiles, a.sameDirectory.bind(null,"/assets")])
  await assert.rejects(fn(root, bad), /relative path below/);
const good = {kind:"file", relative:"a/b", contents:"ok"};
for (const kind of ["file","directory","remove"]) {
  for (const relative of [bad, "a/../../b", "/proj/b", "./", ""]) {
    for (const i of [0,1,2]) {
      const ops = [good,good];
      ops.splice(i,0,{kind,relative});
      await assert.rejects(a.applyOperations(root,ops), /relative path below/);
    }
  }
}
for (const scratchPrefix of ["",".","..","p/","./p","../p","/p"])
  await assert.rejects(a.applyOperations(root,[good],{scratchPrefix}),
    /single name/);
for (const p of ["C:","D:x","\\x","..\\x","a\\b/../x","C:\\proj\\x"]) {
  for (const purpose of ["target","prefix"])
    assert.throws(() => a.checkProjectPath("C:\\proj", p,
      {purpose,pathRules:w}), /Refusing/);
}
assert.equal(calls,0);
console.log("No filesystem calls");
'
```

The Windows path comparison below exited 0. All seven bases preserved each
valid component and rejected the drive spelling after normalization. The
shell first failed to create its input in the read-only sandbox (exit 1).
The retry ran unchanged with temporary input allowed.

```sh
node --input-type=module <<'JS'
import { win32 as w } from 'node:path';
import { checkProjectPath as check } from './lib/install-files.js';
for (const root of ['C:\\proj','C:\\','\\\\host\\share\\','\\','.',
                    '\\\\?\\C:\\work','C:\\İ\\project']) {
  for (const name of ['.standards-install-','x/y\\z','./C:x']) {
    try { const {base,destination,components} =
      check(root, name, {pathRules:w});
      console.log(root, name, base, destination, components,
        w.join(base,...components) === destination);
    } catch(e) { console.log(root, name, e.message); }
  }
}
JS
```

The next two diagnostics used disposable projects. Both scripts exited 0.
They report what happened, including the missed refusal in F-001. The
first wraps real filesystem methods to distinguish rollback from an early
stop. The second checks the effect of a missing parent on removal and reads.

```sh
node --input-type=module <<'JS'
import fs from 'node:fs/promises';
import { syncBuiltinESMExports } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import * as api from './lib/install-files.js';
const root = await fs.mkdtemp(join(tmpdir(), 'review-'));
const saved = { ...fs };
try {
  await fs.writeFile(join(root, 'keep'), 'original');
  const calls = [];
  for (const k of ['mkdtemp', 'mkdir', 'rename', 'writeFile']) {
    fs[k] = (...args) => { calls.push(k); return saved[k](...args); };
  }
  syncBuiltinESMExports();
  for (const relative of ['new/../x', 'bad\0name', 'new/bad\0name']) {
    calls.length = 0;
    try {
      api.checkProjectPath(root, relative);
      console.log('check accepted', JSON.stringify(relative));
    } catch (e) { console.log(e.message); }
    try {
      await api.applyOperations(root, [
        {kind: 'file', relative: 'keep', contents: 'changed'},
        {kind: 'file', relative, contents: 'x'},
      ]);
    } catch (e) { console.log(e.code ?? e.message, calls); }
    console.log(await fs.readdir(root),
      await api.readProjectFile(root, 'keep'));
  }
} finally {
  await saved.rm(root, {recursive: true, force: true});
}
JS

node --input-type=module <<'JS'
import * as fs from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import * as api from './lib/install-files.js';
const root = await fs.mkdtemp(join(tmpdir(), 'review-'));
const relative = 'missing/bad\0name';
const write = {kind: 'file', relative: 'keep', contents: 'after'};
try {
  await fs.writeFile(join(root, 'keep'), 'before');
  console.log(await api.readProjectFile(root, relative));
  const remove = {kind: 'remove', relative};
  console.log(await api.applyOperations(root, [write, remove]));
  console.log(await api.readProjectFile(root, 'keep'));
  try { await api.applyOperations(root, [write], {scratchPrefix: 'x\0'}); }
  catch (e) { console.log(e.code, e.message); }
} finally {
  await fs.rm(root, {recursive: true, force: true});
}
JS
```

## Findings

### F-001 — A missing parent hides an invalid file name

`Severity`: `P2` `Status`: `OPEN` `Owner`: `Developer`
`FailureType`: `IMPLEMENTATION`

- **Reference** — `lib/install-files.js` (`0a6e0b6f`), lines 21–45, 53–64,
  89–94, 208–214 and 238–265. AC-008, AC-010 and AC-012, Project paths
  and Data and Control Flow steps 2–4.
- **Failure case** — Replace `keep`, then remove `missing/bad\0name`, where
  `\0` denotes one NUL character and the parent is absent. The batch
  returns 2 and `keep` contains the replacement. The invalid removal passes
  as a missing file. A direct read likewise returns null.
- **Cause and impact** — The shared check accepts a string that Node cannot
  use as a path, independently of disk contents. AC-012 covers any invalid
  target. I include NUL because Node rejects the string itself, even on a
  writable filesystem. The walk stops at the first absent component.
  No filesystem call sees the malformed leaf on removal. A caller can
  therefore commit other changes in an invalid batch.
  Existing planners do not need such names. No outside write was observed.
- **Evidence** — With a file write as the last operation, the trace showed
  scratch creation, staging, two renames and parent creation before Node
  raised `ERR_INVALID_ARG_VALUE`. Rollback restored `keep`. A bad first
  component reached Node's error before mutation. The traversal control
  failed at the shared check with no writes. A NUL in the prefix reached
  `mkdtemp` and got Node's argument error.
- **Smallest correction** — Reject an embedded NUL in the original string
  in `checkProjectPath` for targets and prefixes, using the existing
  diagnostic with a visible rendering of the character. Keep literal
  backslashes valid on POSIX. Retain the missing-parent behavior for valid
  paths and the empty-batch exception.
- **Reassessment** — Pending. Recheck refusal before staging for the mixed
  removal and write, missing-path reads and prefix errors, then recheck
  valid nested work and rollback against current verification.

## Questions, Limitations, and Later Dependencies

No blocking user question. No native Windows run. Scope explicitly uses
Node's path rules on existing CI platforms for the Windows criteria.
A concurrent process swapping links is outside scope. Neither limit
affects the local reproduction.

AC-024 awaits Documenter's edit and checks of `INSTALLER.md` for install,
reset and uninstall. Cover containment, refusal before the first change
and the exception for external framework assets.

## Progress and Conclusion

**Blocked by F-001.** A bad file name under a missing folder can let a batch
finish and keep an earlier change. The sibling and outside-file checks
passed. All 24 conditions have a disposition. I found no other material
defect within this review's scope.

Developer owns the correction in the shared path check. On return, compare
the changed inputs with the identities above, verify full Developer and
Tester completion, repeat the failed cases and check affected callers and
valid paths. Reassess all current conditions before advancing to Documenter.
