<!-- STANDARDS
Artifact: REVIEW
Cycle: enforce-project-root-containment-across-20270101T211648Z-787defbd
ReviewKind: IMPLEMENTATION
-->

# Review Report

`Cycle`: `enforce-project-root-containment-across-20270101T211648Z-787defbd`
`ReviewKind`: `IMPLEMENTATION` `Status`: `COMPLETE` `User Style`: `tony`

## Assessed Inputs and Scope

- STANDARD, BROWNFIELD, FULL_DELIVERABLE. Reviewed issue 119 as saved in
  `.standards/STATE.md`. The request and policy are unchanged. Initial
  entry from Testing was `373502cf`. On return at `7af20238`, state
  `579f186f` records RESUME. Frame 1 from `c3881605` reached the Testing
  boundary set in `8bcf770b`. No remaining frame, obligation, pending
  decision or baseline reconciliation.
- On `tz6/feature-adds`, `ded78485` installed the framework immediately
  before the cycle. Through `0b5d1cf4` only coordination and records
  changed. Compared that baseline through `3c141cb1` and `4f5a6af5`,
  then the first review (`ecdd6175`), fix and regression. The checkout
  was clean on both entries, including the index, deletions and untracked
  files. Project memory excluded.
- In `.standards/docs/<folder>/<cycle>.md`, the `scope` and `specs`
  blobs remain `d6135114` and `0f29d12a`. The `development` plan changed
  from `73abdd0f` to `31107191` and `verification` from `3e5ee4d5` to
  `610a270d`. Auditor baseline `.standards/CONTEXT.md` remains `eb7137c9`.
  Project references loaded by Reviewer, Developer and Tester are NONE.
- Compared working file hashes with Git and the owners' evidence.
  In `lib` (tree `0ca26ad8`), only `install-files.js` changed on return
  (`0a6e0b6f` to `aafda67e`). The other cycle changes are `installer.js`
  `dcf5a20f`, `reset.js` `dab4b452` and `uninstaller.js` `51fc41da`.
  Test tree `2cda74a7` became `6d70165c` then `40d9da4b`. The changes
  are `test/installer.test.js` `fcdc981d` and `test/uninstaller.test.js`
  `8d427b1e`, now `20afa4a4`.
- Unchanged from the baseline through `7af20238` are `lib/cli.js`,
  `lib/ownership.js`, the other tests and fixtures, packaged assets,
  `README.md`, `INSTALLER.md` `5c18e4e6`, `package.json` `afda1996`,
  `pnpm-lock.yaml` `427116fc` and CI `fb939e2e`. The installer uses
  Node built-ins for filesystem access. Clack handles CLI prompts.
- Also checked `.standards/protocol/installation.md` (`cefd1515`),
  `docs/src/content/docs/getting-started/installation.md` (`30cf63aa`)
  and `docs/scripts/sync-reference.mjs` (`96b74445`). The guide refers
  readers to the installer contract. Its published reference comes
  from `INSTALLER.md`.
- No artifact authoring history visible here. I cannot certify hidden
  client history or compare author models. The recommendation to use
  a different model of equal or greater capability is advisory.

## Contract and Evidence Assessment

AC-001 through AC-024 are current. None retired. The design covers all
24 and accounts for the issue's regressions. Auditor describes the
pre-change callers and unchecked joins. Those facts match the baseline.
The implementation replaces the old helper interfaces without aliases.

**Developer.** Compared the proposal at `0e4b3130`, plan and source.
The approval question cleared, the style stayed locked and DEV-001
through DEV-003 are DONE. The plan is COMPLETE, AFTER_IMPLEMENTATION,
with no increment. The correction to DEV-001 and DEV-003 enforces the
existing refusal timing. The plan records 373 checks of the correction
and 438 passing tests before the new regression. I cannot rerun the
temporary scripts. I checked the changed behavior directly below.

**Tester.** REVERIFY is COMPLETE, FULL, target NONE. I counted 12 added
cases for the shared module, within the recorded increases to 11 then
12. No other source file gained a direct scenario. The sole addition on
return tests the missing-parent removal. It failed against the previous
helper in Tester's control run. The earlier negative controls for the
sibling, nested read, prefix, empty and root cases still apply because
those inputs and assertions are unchanged. No existing assertion was
weakened. The test command discovers both edited files. I checked the
fixtures, skip conditions and restoration of the rename mock.

The original verification results for `0a6e0b6f` are superseded. The
current report gives 107/107 on Node 23 including the packed lifecycle
and 106/106 on Node 22.14 without it. Its separate 438-test run used the
fixed source before the last test. The 332 tests outside those five
suites run in isolated files with unchanged dependencies and fixtures.
The new test changes none of them. AC-024 is the only later dependency.

The table uses the design's Project paths, Filesystem access, Data and
Control Flow and Technical Acceptance Criteria. Bare line numbers refer
to `lib/install-files.js` at `aafda67e`. Test names refer to the matching
files in `test/` at `7af20238`.

| Obligation and technical criterion | Evidence assessed | Disposition |
| --- | --- | --- |
| AC-001, AC-002, AC-003 · Check original spelling and strict descent | Lines 28–50 reject rooted inputs, exact parent components and an empty result. Installer 245–291 covers a rooted share inside the project and nested traversal. Uninstaller 324–363 covers empty, root and sibling. The call trace below includes a POSIX absolute path inside the root. | Supported |
| AC-004, AC-005 · Windows drives, shares, separators and parent links | Lines 29–48 split both separators and check drives twice. Installer 245–268 and the root comparison below establish the ordered components. Lines 58–75 and 163–180 inspect each parent with native joins and lstat. Installer 304–314 refuses a linked parent. | Supported under the specified Windows path rules |
| AC-006 · Valid names | Installer 261–277 retains `..dots`, literal POSIX backslashes and `C:x`. Dot and repeated separators normalize. No blanket ban on dots or colons. | Supported |
| AC-007, AC-009 · Independent check and base spelling | Synchronous export at 21–51. Installer 270–277 uses POSIX root. Uninstaller 403–445 reaches the real file through a relative linked root with a trailing slash. Drive and share roots also worked in the comparison below. | Supported |
| AC-008 · Explain refusal | Installer 245–291 and uninstaller 324–387 check the original spelling, empty quotes, cause and expected form. `lib/cli.js` 419–422 forwards the message. Lines 25–35 render each NUL visibly and reject the input before walking. | Supported. F-001 resolved |
| AC-010 · Check reads, counts and mutations | Lines 78–99, 134–153 and 182–199 check before access. Tree traversal uses child types from the checked listing. Counts skip links and return zero for a missing or non-directory start. Lines 209–268 reuse checked destinations. The trace covers all seven helpers with invalid names below potential missing or obstructed parents. | Supported. F-001 resolved |
| AC-011 · Cover other callers | `lib/installer.js` 75–102, 279–298 separates package reads from project comparison. `lib/reset.js` 44–60 verifies removals and reads fresh templates. `lib/uninstaller.js` 23–57, 120–159, 181–202 checks both listings and all managed trees. Only unrelated skill markers and memory advice allow a linked leaf without following it. Remaining direct reads are package or root operations. | Supported |
| AC-012 · Reject before staging | Lines 209–219 check the prefix, map targets and walk existing components before creating a working folder. All 72 traced combinations stopped before lookup. Uninstaller 365–375 checks the original failure, including the root timestamp. | Supported. F-001 resolved |
| AC-013 · Direct child of the root | Lines 28–50, 209–219 reject separators and root spellings and pass a single absolute prefix to mkdtemp. Uninstaller 377–387 and 403–445 check a refused nested prefix and retained scratch location. An empty list returns early. | Supported, including the NUL diagnostic |
| AC-014 · No outside access or changes | Installer 279–291 refuses the outside read and checks the sentinel. Uninstaller 344–363 compares both sibling files, project tree and directory times. The trace below confirms refusal before lookup. | Supported |
| AC-015, AC-016 · Nested work and external assets | Installer 23–46, 120–141, reset 53–77 and uninstaller 34–69 exercise creation, reads, replacement and removal. Packed install uses separate consumer and project trees and compares the shipped assets. Lines 219–251 stage external sources and create missing parents only for writes. | Supported |
| AC-017 · Links, ownership and permissions | Project trees refuse links at 102–119. Components are checked again at use. Installer 143–163, 210–243 and 304–314, reset 123–139 and uninstaller 225–265, 489–497 exercise collisions, mode and group, links, ownership and the unrelated marker exception. Manifest allowlist in `lib/ownership.js` is unchanged. | Supported |
| AC-017 · Rollback and retained backups | Lines 238–300 preserve the spelling, restore targets and remove created parents in reverse order. Installer 293–302 and uninstaller 389–445 check ordinary restoration and a failed restore. The mock intercepts only the restore rename and restores the binding in finally. The test reads the retained bytes and map. | Supported |
| AC-018 · Order and compatibility | `lib/installer.js` 345–375 queues the protocol last. `lib/uninstaller.js` 197–214 removes the runtime last. Preview comparisons are intact. CLI 151–230 and 246–272 exercise confirmation, declined plans and a changed preview. The packed test runs install, reinstall, reset, compatible upgrade and removal. | Supported by Tester's current suites |
| AC-019 · Source-only boundary | From `ded78485` only state, context and cycle records changed inside the installation. No runtime or adapter changes. | Supported |
| AC-020 · Required regression cases | Installer 23–46 and 245–291 plus uninstaller 324–387 cover the listed valid, invalid and platform cases, including creation from an empty tree. | Supported |
| AC-021 · Similar sibling name | Uninstaller 344–363 targets `../proj-sibling/saved.txt` from `proj`. Both directories exist. | Supported |
| AC-022 · Mixed batch | The same test queues an overwrite and a new nested file before the removal. It compares recursive snapshots and backdated directory times to detect temporary staging. | Supported. The NUL regression separately checks the earlier overwrite. |
| AC-023 · Outside files | Independent sibling snapshots include the target and a second file. The snapshot helper at uninstaller 21–32 records names, directories, links and file bytes. | Supported |
| AC-024 · Installer contract | The current `INSTALLER.md` covers ownership and recovery. The three containment statements remain with Documenter. | Permitted later dependency |

## Checks and Results

### Reassessment at `7af20238`

All checks ran from the repository root on 2027-01-01 UTC, macOS arm64,
Node.js 23.10.0, pnpm 10.34.5 unless otherwise stated. Reviewer checks
supplement Tester's execution evidence.

- `node .standards/bin/check.mjs` passed on entry and on resumption.
  `git diff --check ded78485..HEAD -- . ':(exclude)standards-memory'`
  and `pnpm exec eslint .` passed. All exited 0. Read-only Git commands
  reported a temporary cache warning but returned the requested data.
- `env npm_config_offline=true pnpm test` passed 439/439 on the final
  files in one run, including the packed package and the new NUL case.
  No failure, skip, cancellation or pending test. Exit 0.
  `pnpm exec markdownlint-cli2` passed on 385 files (exit 0).
- After the tests, I compared the working file hashes, index, untracked
  paths and diff against `7af20238`. Only this report had changed.
  `node .standards/bin/check.mjs` again passed (exit 0).
- The original review at `c3881605` (this path, blob `ecdd6175`, Checks
  and Results) preserves the four exact pre-fix commands. Those results,
  including 438/438 on the previous implementation, are historical.
  The original read and batch showed why passing tests could miss F-001.
  The current diagnostics cover the same failure and distinguish an
  early refusal from rollback. The original unchanged sibling fixture
  and checks of the three planners still apply. Their inputs, call sites,
  dependencies and environment are unchanged, and I inspected them again.

**Before lookup.** The following command exited 0. I traced every imported
filesystem method. Eight bad names across seven helpers and 72 combinations
of target, kind and position made zero calls, as did eight bad prefixes.
The empty batch returned zero. The valid read reached the instrumented
`lstat`, confirming that the method binding was active.

```sh
node --input-type=module -e '
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { syncBuiltinESMExports } from "node:module";
import { win32, posix } from "node:path";
import * as a from "./lib/install-files.js";
const calls = [];
for (const key of ["lstat", "readFile", "readdir", "mkdir", "mkdtemp",
    "rename", "writeFile", "cp", "chmod", "chown", "rm", "rmdir"]) {
  fs[key] = () => { calls.push(key); throw Error(key); };
}
syncBuiltinESMExports();
const root = "/proj";
const good = { kind: "file", relative: "keep", contents: "after" };
const nested = { ...good, relative: "new/nested/item" };
const bad = "missing/bad\0name";
for (const relative of [bad, "keep/bad\0name", "bad\0name", "../proj-s/file",
    "a/../../x", "/proj/b", "./", ""]) {
  const expected = relative.includes("\0") ? /\\0.*NUL.*relative path/
    : /relative path below/;
  for (const fn of [a.inspectPath, a.inspectProjectLeaf, a.readProjectFile,
      a.listProjectDirectory, a.verifyProjectDirectory, a.countMarkdownFiles,
      a.sameDirectory.bind(null, "/assets")])
    await assert.rejects(fn(root, relative), expected);
  for (const kind of ["file", "directory", "remove"]) {
    for (const i of [0, 1, 2]) {
      const batch = [good, nested];
      batch.splice(i, 0, { kind, relative });
      await assert.rejects(a.applyOperations(root, batch), expected);
    }
  }
}
for (const scratchPrefix of ["x\0", "", ".", "..", "w/", "./w", "../w", "/w"])
  await assert.rejects(a.applyOperations(root, [good], { scratchPrefix }),
    scratchPrefix.includes("\0") ? /\\0.*NUL.*single name/ : /single name/);
assert.equal(await a.applyOperations(root, [], { scratchPrefix: bad }), 0);
for (const pathRules of [win32, posix]) {
  for (const purpose of ["target", "prefix"])
    assert.throws(() => a.checkProjectPath(root, "x\0y\0",
      { purpose, pathRules }), /x\\0y\\0.*NUL/);
}
assert.deepEqual(calls, []);
await assert.rejects(a.readProjectFile(root, "keep"), /lstat/);
assert.deepEqual(calls, ["lstat"]);
console.log("Refusals made no calls. Valid control reached lstat.");
'
```

**On disk.** This command exited 0. The original read, batch and prefix
were refused. The project, sibling and parent directory times stayed
fixed. A linked parent also stopped the batch. A later type conflict
restored the original and removed the new tree. The control exercised
external assets, nested writes, replacement, counting, removal and a
literal backslash followed by zero.

```sh
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import * as a from './lib/install-files.js';
const parent = await fs.mkdtemp(join(tmpdir(), 'review-'));
const root = join(parent, 'proj');
const assets = join(parent, 'proj-sibling');
const write = { kind: 'file', relative: 'keep', contents: 'after' };
const apply = (...ops) => a.applyOperations(root, ops);
const read = name => a.readProjectFile(root, name);
const relative = 'missing/bad\0name';
const copy = { kind: 'directory', source: assets, relative: 'new/dir' };
const literal = 'new/dir/a\\0b.md';
try {
  await fs.mkdir(root);
  await fs.mkdir(assets);
  await fs.writeFile(join(assets, 'a\\0b.md'), 'asset');
  await fs.writeFile(join(root, 'keep'), 'before');
  await fs.symlink(assets, join(root, 'linked'));
  const times = () => Promise.all([parent, root, assets].map(async path =>
    (await fs.stat(path, { bigint: true })).mtimeNs));
  const initial = await times();
  await assert.rejects(read(relative), /NUL/);
  for (const kind of ['remove', 'file', 'directory'])
    await assert.rejects(apply(write, { ...copy, kind, relative }), /NUL/);
  await assert.rejects(a.applyOperations(root, [write],
    { scratchPrefix: 'x\0' }), /NUL.*single name/);
  await assert.rejects(apply(write, copy, { kind: 'remove',
    relative: '../proj-sibling/a\\0b.md' }), /"\.\." segment/);
  await assert.rejects(apply(write, copy, { kind: 'remove',
    relative: 'linked/a\\0b.md' }), /symbolic link/);
  assert.deepEqual(await times(), initial);
  assert.equal(await read('keep'), 'before');
  assert.equal(await read('missing/valid'), null);
  assert.equal(await apply({ kind: 'remove', relative: 'missing/valid' }), 1);
  await assert.rejects(apply(write, copy, { ...write, relative: 'keep/x' }),
    /parent is not a normal directory/);
  assert.equal(await read('keep'), 'before');
  assert.deepEqual((await fs.readdir(root)).sort(), ['keep', 'linked']);
  assert.equal(await apply(copy), 1);
  assert.equal(await read(literal), 'asset');
  assert.equal(await a.sameDirectory(assets, root, 'new/dir'), true);
  assert.equal(await a.countMarkdownFiles(root, 'new'), 1);
  assert.equal(await apply({ ...write, relative: literal }), 1);
  assert.equal(await read(literal), 'after');
  assert.equal(await apply({ kind: 'remove', relative: literal }), 1);
  assert.equal(await read(literal), null);
  assert.equal(await fs.readFile(join(assets, 'a\\0b.md'), 'utf8'), 'asset');
  console.log('Refusals, rollback and valid controls passed');
} finally {
  await fs.rm(parent, { recursive: true, force: true });
}
JS
```

**Windows path rules.** The command exited 0. All three versions printed
`passed` (23.10.0, 22.14.0 and 22.23.3). Across seven bases, each valid
component list rebuilt its destination. Each invalid name failed for
both purposes.

```sh
for nodebin in node ~/.nvm/versions/node/v22.{14.0,23.3}/bin/node; do
"$nodebin" --input-type=module -e '
import { checkProjectPath as check } from "./lib/install-files.js";
import assert from "node:assert/strict";
import { win32 as w } from "node:path";
for (const root of ["C:\\proj", "C:\\", "\\\\host\\share\\", "\\", ".",
    "\\\\?\\C:\\work", "C:\\İ\\project"]) {
  for (const name of ["..dots/x\\z", "./p//q", ".standards-install-"]) {
    const { base, destination, components } = check(root, name,
      { pathRules: w });
    assert.deepEqual(components, name.split(/[\\/]/).filter(c => c && c!=="."));
    assert.equal(w.join(base, ...components), destination);
  }
  for (const name of ["C:", "D:x", ".\\C:x", "\\x", "..\\x", "a\\b/../x",
      "C:\\proj\\x", "bad\0name", "\\\\host\\share\\file"]) {
    for (const purpose of ["target", "prefix"])
      assert.throws(() => check(root, name, { pathRules: w, purpose }),
        /Refusing/);
  }
}
console.log(process.version, "passed");
' || break
done
```

## Findings

### F-001 — A missing parent hides an invalid file name

`Severity`: `P2` `Status`: `RESOLVED` `Owner`: `Developer`
`FailureType`: `IMPLEMENTATION`

- **Reference** — `lib/install-files.js` (`0a6e0b6f`), lines 21–45, 53–64,
  89–94, 208–214 and 238–265. AC-008, AC-010 and AC-012, Project paths
  and Data and Control Flow steps 2–4.
- **Original failure** — Replace `keep`, then remove `missing/bad\0name`, where
  `\0` denotes one NUL character and the parent is absent. The batch
  returned 2 and `keep` held the replacement. The removal counted as
  a missing file. A direct read likewise returned null.
- **Cause and impact** — The old check accepted a string that Node cannot
  use as a path, independently of disk contents. AC-012 covers any invalid
  target. I include NUL because Node rejects the string itself, even on a
  writable filesystem. The walk stops at the first absent component.
  No lookup reached the malformed leaf on removal, so the old code
  could commit other changes in an invalid batch.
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
- **Reassessment** — Resolved in `aafda67e`, lines 25–35, 94–99 and
  209–219. The check rejects NUL in the input even when the walk would
  end before the invalid component. The trace recorded no lookup or
  staging. The batch failed and `keep` still held `before`. A valid
  missing path still reports absence. The new regression in
  `test/uninstaller.test.js` (`20afa4a4`, 365–375) checks the diagnostic,
  whole project and staging timestamp. See Tester's Regression and
  sensitivity section for its failure with the old helper.

## Questions, Limitations, and Later Dependencies

No blocking user question. No native Windows run. Scope explicitly uses
Node's path rules on existing CI platforms for the Windows criteria.
The local runs do not reproduce CI on Linux or the exact Node 22.12 and
24 matrix. The contract requires the existing suites and simulated
Windows parsing. Native Windows filesystem behavior and concurrent link
swaps are outside this gate. Filesystem-specific length limits remain
ordinary I/O failures. They are distinct from an invalid path string
that Node cannot accept on any filesystem.

AC-024 awaits Documenter's edit and checks of `INSTALLER.md` for install,
reset and uninstall. Cover containment, refusal before the first change
and the exception for external framework assets.

## Progress and Conclusion

**Implementation review passed. No material findings remain.** F-001
is resolved. An invalid removal under a missing folder now stops the
whole batch before the first file lookup. The earlier file stays intact.
The tests also confirm that the similarly named sibling is untouched
and that valid installs and recovery still work.

I rechecked full Developer and Tester completion and all 24 conditions.
AC-001 through AC-023 have sufficient current evidence. No review gap,
question or corrective work remains. Documenter owns AC-024, the change
to `INSTALLER.md` and evidence for the three statements above. Final
review and synchronization still follow before user sign-off.
