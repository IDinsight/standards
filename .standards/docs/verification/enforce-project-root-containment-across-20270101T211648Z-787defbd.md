<!-- STANDARDS
Artifact: VERIFICATION
Cycle: enforce-project-root-containment-across-20270101T211648Z-787defbd
-->

# Verification Report

`Cycle`: `enforce-project-root-containment-across-20270101T211648Z-787defbd`
`Mode`: `REVERIFY` `Status`: `COMPLETE` `User Style`: `tony`
`Assessment Purpose`: `FULL` `Assessment Target`: `NONE`

## Assessed Inputs

- Frame 1 returns to implementation review after Testing. The assignment
  is FULL because that return requires the entire current contract. The
  [review finding](../reviews/enforce-project-root-containment-across-20270101T211648Z-787defbd/implementation.md#F-001)
  describes a removal under a missing parent that committed a prior write.
  This assessment replaces the pre-correction pass (`3e5ee4d5`).
  Client metadata cannot certify chat separation. This assessment uses
  the saved records and checkout. Project references loaded were `NONE`.
- Clean entry at `8bcf770b` on `tz6/feature-adds`. The
  [scope](../scope/enforce-project-root-containment-across-20270101T211648Z-787defbd.md)
  (`d6135114`, AC-001 through AC-024, none retired),
  [design](../specs/enforce-project-root-containment-across-20270101T211648Z-787defbd.md)
  (`0f29d12a`) and Auditor baseline `.standards/CONTEXT.md` (`eb7137c9`)
  are unchanged. The
  [plan](../development/enforce-project-root-containment-across-20270101T211648Z-787defbd.md)
  changed from `73abdd0f` to `31107191`. DEV-001 through DEV-003 are DONE.
  The COMPLETE plan specifies AFTER_IMPLEMENTATION with no increment.
- Since `4f5a6af5`, only `lib/install-files.js` changed in the product,
  from `0a6e0b6f` to `aafda67e`. The other cycle changes in `lib/` remain
  `installer.js` (`dcf5a20f`), `reset.js` (`dab4b452`) and `uninstaller.js`
  (`51fc41da`). At entry the test tree (`6d70165c`) included
  `test/installer.test.js` (`fcdc981d`) and `test/uninstaller.test.js`
  (`8d427b1e`). CLI, ownership, fixtures, runtime, templates,
  package scripts (`afda1996`), lockfile (`427116fc`) and CI (`fb939e2e`)
  are unchanged. I ran Node.js 23.10.0 and 22.14.0 on macOS arm64 with
  pnpm 10.34.5.
- The only new test edit adds one case to `test/uninstaller.test.js`
  (working tree blob `20afa4a4`, lines 365–375). No existing test,
  fixture, config or product code changed during this assessment.

## Acceptance Evidence

The path checks and outside read are in `test/installer.test.js:245–291`.
The batch, prefix and backup checks are in
`test/uninstaller.test.js:315–445`. Shared helper line numbers refer to
`lib/install-files.js`. Tests use Node's Windows path rules on macOS.
They make no claim about native Windows filesystem behavior.

| AC / technical criterion | Evidence and disposition |
| --- | --- |
| AC-001 / Absolute paths | Verified. The Windows table rejects an absolute UNC name inside the selected project. The transaction trace also rejects `/proj/b` inside `/proj`. Line 29 checks absoluteness before resolving any target. |
| AC-002 / Parent segments | Verified. Refusals cover a leading parent step toward a sibling, a nested traversal to an outside file and a Windows path that would normalize back inside. Lines 37–38 check all original components. |
| AC-003 / Empty and root targets | Verified. An empty file target and a directory replacement at `./` failed with distinct reasons before staging. |
| AC-004 / Windows separators, shares and drives | Verified. The three negative Windows rows cover backslash traversal, a share and a same-drive relative name. Lines 29–47 reject a drive on the original or computed result independently of drive letter. |
| AC-005 / Windows parent inspection | Verified. The mixed-separator test returns every parent in order. Lines 58–75 and 163–180 inspect those same components individually. The existing linked-destination test rejects a linked parent on disk. |
| AC-006 / Lookalike names | Verified. Both positive cases retain `..dots`. POSIX keeps `back\slash` and `C:x` as single names while resolving repeated slashes and a leading dot. |
| AC-007 / Root spelling | Verified. The sibling fixture uses an absolute root. The recovery fixture reaches the real files through a relative directory link with a trailing separator. The POSIX test resolves valid descendants of `/`. Lines 41–50 resolve the base separately. The Windows comparison passed on all seven bases. |
| AC-008 / Actionable errors | Verified. Refusals show the original spelling including backslashes and `""`, cause and expected form. The new removal test requires a visible `\0`, NUL as the reason and a relative path below the root. The Windows table checks for a plain `Error`. `lib/cli.js:419–422` prints the message and returns 1. |
| AC-009 / Independent check | Verified. Both path implementations run through the synchronous export without a CLI or disk fixture. |
| AC-010 / Shared filesystem operations | Verified by inspection and execution. DEV-001 and DEV-003 below trace reads and changes, including the walk before creation and recheck at use. The recovery trace confirms that a NUL under a missing parent now fails before lookup. |
| AC-011 / Project-side callers | Verified. The DEV-002 inspection accounts for all direct filesystem calls in the planners. Install, reset, uninstall, counts, ownership and leaf-link tests passed. |
| AC-012 / Batch before staging | Verified. File, directory and removal refusals kept directory modification times fixed. The final sibling removal prevented both a replacement and creation of new parent folders. The new NUL case preserved `keep` and the root timestamp. Lines 209–219 check every target before lookup. The 45 instrumented combinations confirm this for each position and kind. |
| AC-013 / Transaction directory | Verified. An existing subdirectory cannot receive the scratch folder. Lines 28–49 reject empty, dot, parent, rooted and separated prefixes. The `x\0` trace also stopped before lookup or staging. The recovery test finds the retained folder directly below the root. |
| AC-014 / Outside mutations | Verified. Both sibling files, the full project, and the modification times of the project, sibling and common parent survived refusal unchanged. |
| AC-014 / Outside reads | Verified. `nested/../../outside.txt` failed without exposing the fixture contents. The original file remained intact. Lines 94–99 validate before inspection and read. |
| AC-015, AC-016 / Nested destinations and external assets | Verified. First install creates both client trees. Reinstall and upgrade read and replace assets. Uninstall removes nested skills. The packed test uses separate consumer and project directories and compares package contents. |
| AC-017 / Links and ownership | Verified. Installer collisions, linked destinations, permissions, reset linked records, uninstall ownership checks and unrelated linked skill cases passed. |
| AC-017 / Rollback and retained backups | Verified. Both existing rollback tests restored earlier changes. A forced failure of the restore rename left the original bytes and original `./keep.txt` mapping in the reported folder. The real parent conflict remained the error cause. |
| AC-018 / Order and compatibility | Verified. Install and upgrade queue the protocol last (`lib/installer.js:345–353`). Uninstall queues the runtime last (`lib/uninstaller.js:199–202`). All required suites passed with existing checks intact. |
| AC-019 / Installed copies | Verified. `git diff --name-status ded78485` and `git status --short --untracked-files=all` show only state, context and cycle records in installed locations. |
| AC-020 / Regression coverage | Verified. The path and transaction tests cover the required refusals. Existing first install and packed installation verify valid nested files and new folders. |
| AC-021 / Sibling prefix | Verified. The last operation targets `../proj-sibling/saved.txt` from `proj`. The sibling's absolute path begins with the full project path, yet the transaction correctly refuses it. |
| AC-022 / Whole project | Verified. Separate before and after snapshots cover the entire project. Backdated directory times also detect temporary creation followed by cleanup. |
| AC-023 / Outside files | Verified. A separate recursive sibling comparison covers names, types and bytes of the target and another outside file. |
| AC-024 / Written contract | Pending Documenter evidence that `INSTALLER.md` specifies the project boundary, refusal before any change and external framework assets for install, reset and uninstall. |

### Implementation checks

- DEV-001. In `lib/install-files.js:21–99,182–199` every project lookup
  checks the original string. The component walk uses `lstat` before
  descent. A missing entry gives null, reads require a file, and counts
  return zero for missing or non-directory starts. Counts recurse only into
  directories listed as such and ignore child links.
- DEV-002. Lines 102–161 separate package inputs from checked project trees.
  Tree comparison checks the project first and rejects links before descent.
  The installer retains only package reads and root selection or listing.
  Reset uses the project verifier. Both uninstall listings call the checked
  helper. Only unrelated skill markers and memory advice may inspect a
  linked leaf without opening it. The remaining direct uninstall listing
  reads packaged skills. No old two-path caller or generic verifier remains.
- DEV-003. Lines 209–300 return early on an empty list, check all paths,
  then walk existing components for links. A file blocking a parent can
  change during earlier work. At use, writes check and create parents and
  every kind checks the leaf again. Backups and stages use internal names
  below the generated folder. Plans and the backup map keep original
  spellings. Undo uses saved destinations and reverses operation and new
  parent order. Failure cleanup preserves the directory on recovery errors.

### Why the correction works

A missing component or a non-directory parent ends the walk before it
can inspect the leaf. Relying on that lookup for syntax checking allowed
a malformed removal to count as complete. The shared check now tests
the original string for NUL at line 35 before normalization or any walk.
Lines 25–26 make every NUL visible without escaping ordinary backslashes.
The same condition covers both path implementations, all seven project
helpers and both kinds of input to the transaction. A valid missing path
still uses the existing absence rules. The empty batch still returns zero.

The checks establish lexical containment and the specified link behavior.
They do not predict filesystem-specific length limits or cover a different
process changing links during a transaction.

## Scenario Budget

| Source file | Reused coverage | Allocated before adding tests | User additions |
| --- | --- | --- | --- |
| `lib/install-files.js` | Nested installs, upgrades, removal, permissions, links, rollback, counts and packed assets | 12 of 12. Initial five cover a mixed batch ending in sibling traversal, nested Windows traversal, an absolute share path, a drive-relative name and a nested transaction prefix. The six additions and one recovery case are detailed below. | The user raised this limit from 5 to 11, then to 12 specifically for the NUL removal regression. |
| `lib/installer.js`, `lib/reset.js`, `lib/uninstaller.js` | Existing workflow, package and CLI suites | 0 of 5 each. New tests call the shared module directly. | NONE |

The six additional scenarios are an empty target, a target naming the
project root, a mixed Windows path with multiple parents, a valid POSIX
path with literal special characters at a filesystem root, a refused read
through nested traversal and a rollback that cannot restore a backup in a
project reached through a link. Each is a separate input and outcome.

During recovery the user approved one more automated scenario for
`lib/install-files.js`. It covers a valid replacement followed by a
removal with NUL below a missing parent. The diagnostic, absence of
staging and unchanged project are one outcome. The review commands
rerun their existing inputs. Replays and controls use no new allocations.

The linked rollback test first passed with an absolute link (`8607046c`).
The invalid prefix fails before root resolution, so that fixture alone
could not show what happens through a relative root. The final rollback
fixture uses the same link, operations and assertions with a relative root
and trailing separator. It replaces the earlier setup within the same
allocation. Only the restore rename throws a simulated error. The test
restores the filesystem method and its imported binding in `finally`.

## Execution Evidence

Repository root, 2027-01-01 UTC. All reported passes exited 0 without
failures or skips. Developer self-checks serve only as context.

### Recovery evidence at `8bcf770b`

I ran the four commands in the
[review checks](../reviews/enforce-project-root-containment-across-20270101T211648Z-787defbd/implementation.md#checks-and-results)
(blob `ecdd6175`) with Node.js 23.10.0. The first three commands ran as
written. In the last `node --input-type=module` command I enclosed the
malformed read and the mixed batch logs separately in
`try { … } catch (e) { console.log(e.code, e.message); }` so each refusal
could be observed and the next call would run. All inputs stayed the same.

- The first command recorded no calls to `lstat`, `mkdtemp`, `readdir`
  or `readFile` for seven helpers, 45 target, kind and position combinations
  and seven invalid prefixes. Both purposes rejected all six Windows
  spellings. For each of seven Windows bases in the second command,
  both valid paths reconstructed the destination and `./C:x` failed.
- The third command traced real writes. Both `bad\0name` and
  `new/bad\0name` failed in the direct check and after a valid file
  operation in the batch. As with `new/../x`, no `mkdtemp`, `mkdir`,
  `rename` or `writeFile` call occurred. Only the original `keep` remained.
- The last command rejected the read of `missing/bad\0name`, the batch
  ending in its removal and the `x\0` prefix. Each message displayed
  `\0`, identified NUL and specified the expected path or prefix. A second
  run traced those calls with the real filesystem. All three traces were
  empty. The control read of `keep` recorded `lstat` and `readFile` and
  returned `before`. I used this command to trace the calls.

```sh
node --input-type=module <<'JS'
import fs from 'node:fs/promises';
import { syncBuiltinESMExports } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import * as api from './lib/install-files.js';
const root = await fs.mkdtemp(join(tmpdir(), 'review-'));
const relative = 'missing/bad\0name';
const write = {kind: 'file', relative: 'keep', contents: 'after'};
try {
  await fs.writeFile(join(root, 'keep'), 'before');
  const calls = [];
  for (const k of ['lstat','readFile','mkdtemp','mkdir','writeFile','rename']) {
    const original = fs[k];
    fs[k] = (...args) => { calls.push(k); return original(...args); };
  }
  syncBuiltinESMExports();
  try { console.log(await api.readProjectFile(root, relative)); }
  catch (e) { console.log(e.message, calls.splice(0)); }
  const remove = {kind: 'remove', relative};
  try { console.log(await api.applyOperations(root, [write, remove])); }
  catch (e) { console.log(e.message, calls.splice(0)); }
  console.log(await api.readProjectFile(root, 'keep'), calls.splice(0));
  try { await api.applyOperations(root, [write], {scratchPrefix: 'x\0'}); }
  catch (e) { console.log(e.message, calls.splice(0)); }
} finally {
  await fs.rm(root, {recursive: true, force: true});
}
JS
```

For a negative control I ran the third and fourth commands again with
`node --input-type=module` in a temporary tree containing
`git show c3881605:lib/install-files.js` and
`git show c3881605:package.json` at their original paths. They exited 0
as observation scripts. The read returned null, the batch returned 2 and
`keep` held `after`. The nested write staged files, renamed twice and
created a parent before rollback. The prefix reached Node's argument
error. The traversal control stopped early on both revisions. This
distinguishes the correction from cleanup after a late refusal.

### Regression and sensitivity

```sh
node --test --test-name-pattern='a NUL in a removal path' \
  test/uninstaller.test.js
```

The new case ran once and passed on Node.js 23.10.0. The identical command
and test file failed once as expected against the old helper. I used
`git archive c3881605 lib templates runtime package.json` in a temporary
directory with the same dependencies. The assertion reported
`Missing expected rejection` (exit 1). A rerun with the final file in
the five required suites passed 107/107, including the packed lifecycle.

```sh
env npm_config_offline=true node --test test/installer.test.js \
  test/reset.test.js test/uninstaller.test.js test/cli.test.js \
  test/packed-install.test.js
~/.nvm/versions/node/v22.14.0/bin/node --test test/installer.test.js \
  test/reset.test.js test/uninstaller.test.js test/cli.test.js
```

The second command passed 105/105 before the new test and 106/106 with
it on Node.js 22.14.0. The two versions both ran the new test. No tests
were skipped. These local runs do not reproduce the full CI matrix.

`env npm_config_offline=true pnpm test` ran on Node.js 23.10.0 with
the corrected source and the original 11 additions. All 438 passed. The
run began before the new test was added. I compared the names with the
107 passing results from the five final suites. They share 106 cases.
The sole addition is the NUL removal. The other 332 cases still apply
because their isolated test files, fixtures, product and environment
were unchanged and none imports the edited test. Together these runs
cover 439 distinct cases.

`pnpm exec eslint .`, `pnpm exec markdownlint-cli2` (385 files),
`git diff --check ded78485` and `node .standards/bin/check.mjs` passed.
The final hashes of the four source files match the plan. The comparison
with `ded78485` shows only those files, the two extended tests and the
cycle's state, context and records. There are no deletions.

### Superseded results

The earlier report at `4f5a6af5` records the commands and results for
`0a6e0b6f`, including 106/106 on Node.js 23 and 105/105 on Node.js 22.
Those runs predate the shared check for NUL. Fresh execution replaces
them. The original negative controls against `0b5d1cf4` still establish
that the outside read, sibling removal, nested prefix, empty and root
cases detect regressions. Their fixtures and assertions are unchanged.

## Open Findings and Dependencies

The reported failure no longer occurs. Reviewer owns reassessment of the
[open finding](../reviews/enforce-project-root-containment-across-20270101T211648Z-787defbd/implementation.md#F-001).
No implementation or verification issue, missing check or blocking
question remains in Testing. AC-024 awaits Documenter's change to
`INSTALLER.md` and evidence for all three statements in the table.

## Resume or Handoff

Full reverification passed for AC-001 through AC-023. Frame 1 reached
its Testing boundary. Resume Reviewer for `IMPLEMENTATION` in a separate
chat. Compare `aafda67e` and `20afa4a4` with the original finding and the
recovery results above. AC-024 stays pending for Documenter.
