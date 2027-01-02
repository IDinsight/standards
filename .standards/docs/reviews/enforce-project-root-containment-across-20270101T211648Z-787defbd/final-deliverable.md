<!-- STANDARDS
Artifact: REVIEW
Cycle: enforce-project-root-containment-across-20270101T211648Z-787defbd
ReviewKind: FINAL_DELIVERABLE
-->

# Review Report

`Cycle`: `enforce-project-root-containment-across-20270101T211648Z-787defbd`
`ReviewKind`: `FINAL_DELIVERABLE` `Status`: `COMPLETE` `User Style`: `tony`

## Assessed Inputs and Scope

- BROWNFIELD, STANDARD, FULL_DELIVERABLE. Issue 119 as saved in
  `.standards/STATE.md` (entry blob `bebef165`). Forward from Documenter.
  No recovery, outstanding obligation, pending decision or blocker.
- Compared `ded78485..8e09adcc` on `tz6/feature-adds`. The first commit
  installed the framework immediately before the cycle. Through
  `0b5d1cf4` only records and state changed. The index and working tree
  were clean on entry, with no deletions or untracked files. Project
  memory excluded. Only the report and handoff are Reviewer edits.
- Git blob prefixes for `.standards/docs/<folder>/<cycle>.md` are
  `scope` `d6135114`, `specs` `0f29d12a`, `development` `31107191`,
  `verification` `610a270d` and `documentation` `48ead20f`. Also read
  `.standards/CONTEXT.md` `eb7137c9` and the adjacent
  [implementation review](implementation.md) `1a78c750`.
- In `lib/` (tree `0ca26ad8`), the changed files are `install-files.js`
  `aafda67e`, `installer.js` `dcf5a20f`, `reset.js` `dab4b452` and
  `uninstaller.js` `51fc41da`. The CLI and ownership logic are unchanged.
  In `test/` (tree `40d9da4b`), only `installer.test.js` `fcdc981d` and
  `uninstaller.test.js` `20afa4a4` changed.
- Since full reverification at `7af20238`, the only change outside the
  workflow records is `INSTALLER.md` (`5c18e4e6` to `0e09b151`).
  Unchanged inputs include `docs/scripts/sync-reference.mjs` `96b74445`,
  `package.json` `afda1996`, `pnpm-lock.yaml` `427116fc`, CI
  `.github/workflows/ci.yml` `fb939e2e`, package assets and fixtures.
- Project references loaded by Reviewer and listed by other roles are
  `NONE`. No authoring conversation is visible here. Hidden client
  history and the authors' models cannot be verified. A different model
  of equal or higher capability is recommended where known.

## Contract and Evidence Assessment

The saved request, scope and design agree on all 24 current conditions.
None retired. The unchecked joins and late checks in the audit match
the baseline at `ded78485`. The new rule covers project targets and
transaction prefixes. Selection and inspection of the root itself remain
separate, as do package reads. The design accounts for the source-only
constraint, regression tests and documentation without assigning them
extra implementation work.

**Developer.** I compared the proposal at `0e4b3130` with the cleared
approval question, locked style and COMPLETE plan. DEV-001 through
DEV-003 are DONE, AFTER_IMPLEMENTATION, no increment. The correction
to DEV-001 and DEV-003 kept the same contract. The 39 comparisons of
workflows and 373 checks of the correction are Developer self-checks.
I used the checked-out code and fresh diagnostics below to verify the
claims that matter to this review.

**Tester.** REVERIFY was FULL, target NONE. The 107 cases across the
five required suites passed on Node 23.10.0, including the packed
lifecycle. The four suites without packaging passed 106/106 on 22.14.0.
I checked discovery, the fixtures and the assertions. The two changed
files add 12 cases for the shared module, within the recorded approvals.
The existing checks are intact. The group and permission tests have
platform or group conditions. The rollback test substitutes only the
restore rename and restores the binding in `finally`.

The first verification of `0a6e0b6f` is superseded. The full return
at `7af20238` includes the negative control for the new removal case.
The 438-case run preceded that test. The current test and source trees,
fixtures, configured runner and dependencies match the later 107-case
run and implementation review. Documentation changed no executable
input to the installer. The packed test also checks shipped files.
The prior results therefore apply to this checkout.

**Earlier correction.** [Implementation finding](implementation.md#F-001)
concerned a missing parent. A walk can end before reaching a malformed
leaf. Checking the original string for NUL at line 35 now stops the
whole batch before the walk can mistake an invalid name for a missing
file. The same check protects reads and prefixes. I compared the fix
in `c3881605..8bcf770b`, checked the regression and retried the original
failure with both a write and a directory copy pending. The batch stopped
before any lookup. The earlier resolution holds.

**Documenter.** The record covers the active change. The single edit to
`INSTALLER.md` states the guarantee for maintainers and readers of the
reference. I checked it against all three planners, the shared helpers,
the existing preservation and removal rules, and the installation guide.
An absolute `--project` selects the root. The relative-path requirement
governs the targets below it. The installation examples remain correct.
The new helper signatures replace the old ones without aliases.

### Evidence by condition

Each row uses the design's Project paths, Filesystem access, Data and
Control Flow or Technical Acceptance Criteria. Bare line numbers refer
to `lib/install-files.js`. Test names such as installer and uninstaller
refer to `test/<name>.test.js` at `8e09adcc`.

| Condition and criterion | Evidence checked | Result |
| --- | --- | --- |
| AC-001, AC-002, AC-003 · Original spelling and strict descent | Lines 28–50 check roots and exact parent segments before resolving, then reject an empty or outside relative result. Installer 245–291 covers a share path inside the root, traversal back inside and a nested outside read. Uninstaller 324–363 covers empty, root and sibling targets. | Supported |
| AC-004, AC-005 · Windows parsing and link walk | Installer 245–268 and the path check below exercise drives, shares, mixed separators and ordered parents. Lines 58–75 and 163–180 visit those same components individually. Installer 304–314 exercises refusal of a linked parent on disk. | Supported under the specified Windows path rules |
| AC-006, AC-009 · Valid names and direct tests | The synchronous export at 21–51 accepts either path implementation. Installer 261–277 preserves `..dots`, POSIX backslashes and colons. No filesystem is needed for these cases. | Supported |
| AC-007 · Root spelling | Lines 41–50 resolve the base separately. Installer 270–277 and the checks below cover filesystem roots. Uninstaller 403–445 and the trace use a relative linked root with a trailing slash. Ordinary installs use absolute roots. | Supported |
| AC-008 · Diagnostic | Lines 5–39 and 45–49 name the purpose, original string, cause and expected form. Installer 245–259 and uninstaller 324–387 check empty quotes, separators and visible NUL. CLI 419–422 in `lib/cli.js` prints the error and returns 1. | Supported |
| AC-010 · Check each project access | Lines 78–99, 134–153 and 195–199 validate before access. Tree entries are single names from checked listings. Lines 102–119 refuse nested links and 182–189 skip them when counting. Missing or non-directory counts return zero. Writes use the checked parents and leaf. | Supported |
| AC-011 · Callers | `lib/installer.js` 75–102 and 274–299 separate package reads from project checks. `lib/reset.js` 19–60 checks workflow data. `lib/uninstaller.js` 23–57 and 120–199 checks both listings and managed trees. Only unrelated skill markers and memory advice inspect a linked leaf without following it. Direct calls elsewhere concern package assets or the root. | Supported |
| AC-012 · All targets before staging | Lines 209–219 validate the whole list, then walk existing components before creating a folder. Tester traced all three kinds and positions. The trace below separates zero calls, inspection only and a real copy. An empty list still returns zero. | Supported |
| AC-013 · Prefix and scratch location | Lines 28–50 and 213–231 require one name and pass its absolute destination to `mkdtemp`. Stages, backups and the map use internal names there. Uninstaller 377–387 rejects a nested prefix, and 403–445 locates retained backups under the linked root. | Supported |
| AC-014 · No outside read or mutation | Installer 279–291 rejects the read without returning the sentinel. Uninstaller 344–363 checks the outside tree. The linked-root trace also refuses the sibling and the bad prefix before lookup. | Supported |
| AC-015, AC-016 · Nested destinations and external assets | Lines 163–180 and 225–268 create missing parents for writes and use the checked destination. Installer 23–46 and 120–141 verify new and updated skills. The trace copies, compares, reads and removes a nested tree while preserving its source. Packed installation uses distinct package and project folders. | Supported |
| AC-017 · Links, ownership and permissions | Installer 143–163, 210–243 and 304–314, reset 123–139 and uninstaller 225–265 and 489–497 cover collisions, mode, group, linked records, unrelated markers and manifest restrictions. The allowlist in `lib/ownership.js` is unchanged. Each target is inspected again at use. | Supported |
| AC-017 · Recovery | Lines 238–300 keep original path spellings, reverse applied operations and clean up new parents. Installer 293–302 and uninstaller 389–445 check ordinary rollback and a failed restore, including the error cause, reported directory, backup bytes and map. | Supported |
| AC-018 · Order and existing workflows | `lib/installer.js` 345–375 queues the protocol last and `lib/uninstaller.js` 197–214 removes the runtime last. CLI tests 151–230 and 246–272 cover confirmation and changed previews. Reset 53–77 checks preserved files. The packed test verifies installation, reinstall, reset, upgrade and removal. | Supported |
| AC-019 · Installed copies | The comparison with `ded78485` shows only state, context and cycle records in installed locations. The new report is the sole untracked file during assessment. | Supported |
| AC-020 · Regression coverage | Installer 23–46 and 245–291 and uninstaller 324–387 cover direct and nested traversal, absolute paths, platform rules, root, empty and invalid prefixes, plus real nested creation. | Supported |
| AC-021 · Similar sibling name | Uninstaller 344–363 creates both `proj` and `proj-sibling`. The latter has the full absolute project name as a text prefix and is correctly refused. | Supported |
| AC-022 · Mixed transaction | The same test plans an overwrite and nested creation before an invalid removal. It compares the entire project and backdates the parent, root and sibling. Even temporary staging changes the directory time. Lines 365–375 separately check the former missing-parent failure. | Supported |
| AC-023 · Outside comparison | Uninstaller 21–32 and 344–363 compare recursive names, types and bytes independently for the sibling, including both the targeted and untouched files. | Supported |
| AC-024 · Written contract | `INSTALLER.md` 39–66 names all four workflows, limits targets to the project, requires refusal before the first change and allows outside package sources. The prefix example is the actual default. The saved page and rendered copy agree with the implementation and documentation record. | Supported. Earlier dependency closed |

## Checks and Results

Reviewer diagnostics ran from the repository root at `8e09adcc` on
2027-01-01 to 2027-01-02 UTC, macOS arm64, Node.js 23.10.0, pnpm
10.34.5. They supplement Tester's results. Commands are wrapped for print.

- `node .standards/bin/check.mjs` exited 0 on entry and during review.
  The initial Git wrapper could not write its temporary cache but
  returned the history. I checked the file hashes and status directly
  with the Command Line Tools Git binary.
- `git diff --check ded78485..HEAD -- . ':(exclude)standards-memory'`,
  `pnpm exec prettier --check INSTALLER.md` and `pnpm exec eslint lib test`
  each exited 0.
- `cmp INSTALLER.md docs/public/reference/INSTALLER.md` exited 0. The
  page body comparison below first exited 2 because the sandbox denied
  access to a shell stream. The same comparison with access exited 0.
  These ignored outputs match the source and the header handling in
  `docs/scripts/sync-reference.mjs`. The page blob is `a53fd578`.
- `env npm_config_offline=true pnpm test` exited 0. All 439 cases passed
  in one run, including the packed lifecycle and the new removal test.
  No failures, skips, cancellations or pending cases.
- `pnpm exec markdownlint-cli2` exited 0 with no issues in 387 files.
- After execution I compared the input hashes, branch, index, worktree
  and untracked paths again. Only this report differed from `8e09adcc`.
  The workflow check passed again before completion.

```sh
diff -u <(tail -n +3 INSTALLER.md) \
  <(tail -n +10 docs/src/content/docs/reference/installer.md)
```

### Early refusal and valid operations

The trace exited 0. The original NUL case and the sibling traversal
made zero calls, even with a valid outside source waiting to be copied.
A linked parent caused only link inspections. The valid batch reached
both scratch creation and copying through the same instrumented methods.

```sh
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { syncBuiltinESMExports } from 'node:module';
import path from 'node:path';
import { tmpdir } from 'node:os';
import * as api from './lib/install-files.js';
const dir = await fs.mkdtemp(path.join(tmpdir(), 'containment-final-'));
const project = path.join(dir, 'proj');
const source = project + '-sibling';
const root = path.relative(process.cwd(), path.join(dir, 'alias')) + '/';
const write = { kind: 'file', relative: 'keep', contents: 'after' };
const copy = { kind: 'directory', relative: './new//docs', source };
const apply = ops => api.applyOperations(root, ops);
const calls = [];
try {
  await fs.mkdir(project);
  await fs.mkdir(source);
  await fs.writeFile(path.join(project, 'keep'), 'before');
  await fs.writeFile(path.join(source, 'saved.md'), 'asset');
  await fs.symlink(project, path.join(dir, 'alias'));
  await fs.symlink(source, path.join(project, 'ref'));
  for (const k of ['lstat', 'readFile', 'readdir', 'mkdir', 'mkdtemp',
    'cp', 'rename', 'rm', 'rmdir', 'writeFile', 'chmod', 'chown']) {
    const fn = fs[k];
    fs[k] = (...args) => { calls.push(k); return fn(...args); };
  }
  syncBuiltinESMExports();
  for (const relative of ['../proj-sibling/saved.md', 'missing/bad\0name']) {
    const expected = relative.includes('\0') ? /\\0.*NUL/ : /"\.\." segment/;
    await assert.rejects(api.readProjectFile(root, relative), expected);
    await assert.rejects(api.sameDirectory(source, root, relative), expected);
    await assert.rejects(apply([write, copy, {kind:'remove', relative}]),
      expected);
  }
  await assert.rejects(api.applyOperations(root, [write],
    { scratchPrefix: 'ref/work-' }), /separator.*single name/);
  assert.deepEqual(calls, []);
  await assert.rejects(apply([write, copy, {kind:'remove',
    relative:'./ref//saved.md'}]), /symbolic link/);
  assert.ok(calls.length && calls.every(k => k === 'lstat'));
  assert.equal(await api.readProjectFile(root, 'keep'), 'before');
  assert.equal(await apply([write, copy]), 2);
  assert.ok(calls.includes('mkdtemp') && calls.includes('cp'));
  assert.equal(await api.sameDirectory(source, root, 'new/docs'), true);
  assert.equal(await api.countMarkdownFiles(root, 'new'), 1);
  assert.equal(await api.readProjectFile(root, 'new/docs/saved.md'), 'asset');
  assert.equal(await apply([{kind:'remove', relative:'new'}]), 1);
  assert.equal(await api.readProjectFile(root, 'keep'), 'after');
  assert.equal(await fs.readFile(path.join(source, 'saved.md'),'utf8'),'asset');
  assert.deepEqual((await fs.readdir(project)).sort(), ['keep','ref']);
  console.log('Early refusal, linked root and external copy passed.');
} finally {
  await fs.rm(dir, { recursive: true, force: true });
}
JS
```

### Platform rules

The following command exited 0. It exercised both targets and prefixes
at Windows drive and share roots and checked literal POSIX names.

```sh
node --input-type=module -e '
import assert from "node:assert/strict";
import { win32 as w, posix } from "node:path";
import { checkProjectPath as check } from "./lib/install-files.js";
for (const root of ["C:\\", "C:\\proj", "\\\\server\\share\\"]) {
  for (const purpose of ["target", "prefix"]) {
    const run = name => check(root, name, { pathRules: w, purpose });
    for (const name of ["", ".", "..", "C:", "D:x", "..\\x", "/x",
      "a/..\\b", "\\\\server\\share\\x", ".\\C:x", "x\0y"])
      assert.throws(() => run(name), /Refusing .*expected/);
    if (purpose === "prefix") {
      assert.throws(() => run("sub\\work-"), /separator.*single name/);
      assert.equal(w.dirname(run(".standards-reset-").destination),
        w.resolve(root));
    } else {
      const result = run("./..dots//next\\leaf");
      assert.deepEqual(result.components, ["..dots","next","leaf"]);
      assert.equal(w.join(result.base,...result.components),
        result.destination);
    }
  }
}
assert.deepEqual(check("/", "back\\slash/C:x", {pathRules:posix}).components,
  ["back\\slash","C:x"]);
console.log(process.version, "passed");
'
```

### Documentation build

The build, repository link checker and content comparison below exited 0.
Astro 7.5.2 built 55 pages. All local links and fragments passed. Both
paragraphs, all seven bullets, the heading anchor, contents link and
download matched. The check used `docs/astro.config.mjs` `afe447cc` and
a copy of `docs/scripts/check-links.mjs` `fe33ce87` beside temporary
output because the checker locates `dist` relative to its own file.

```sh
python3 - <<'PY'
from pathlib import Path
import html, os, re, shutil, subprocess, tempfile
env = dict(os.environ, ASTRO_TELEMETRY_DISABLED='1', npm_config_offline='true')
with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    out = root / 'dist'
    subprocess.run(['node_modules/.bin/astro', 'build', '--outDir', str(out)],
                   cwd='docs', env=env, check=True)
    (root / 'scripts').mkdir()
    (root / 'astro.config.mjs').symlink_to(
        Path('docs/astro.config.mjs').resolve())
    check = shutil.copy('docs/scripts/check-links.mjs', root / 'scripts')
    subprocess.run(['node', check], check=True, env=env)
    source = Path('INSTALLER.md').read_text()
    assert (out / 'reference/INSTALLER.md').read_text() == source
    page = (out / 'reference/installer/index.html').read_text()
    assert 'id="project-containment"' in page
    assert 'href="#project-containment"' in page
    body = ' '.join(html.unescape(re.sub('<[^>]+>', '', page)).split())
    block = source.split('## Project Containment\n')[1].split('\n## ')[0]
    parts = re.split(r'\n\n+|\n- ', block.strip())
    for part in parts:
        wanted = ' '.join(part.lstrip('- ').replace(chr(96),'').split())
        assert wanted in body, wanted
    print('Installer page and download matched, sections checked', len(parts))
PY
```

## Findings

**No material findings.** The earlier implementation finding remains
resolved. No change to the other report is needed.

## Questions, Limitations, and Later Dependencies

- Questions, material gaps and later dependencies are `NONE`. The
  documentation record and the checks above close AC-024.
- Windows evidence uses Node's path rules on macOS, as specified in
  scope. Native Windows filesystem behavior and concurrent link swaps
  are outside the agreed checks. Local execution does not reproduce
  the Linux CI matrix. The contract requires the existing suites to pass
  and does not require a new platform job.
- The temporary Developer and Documenter scripts were unavailable.
  I checked the saved source, assertions, generated content and behavior
  directly. This review covers the built HTML and local links, without
  a live deployment or a browser layout check. No visual change or
  publication is required by AC-024.

## Progress and Conclusion

**Final review passed.** The installer rejects the entire batch before
any change when a target is invalid. The earlier file and the files in
the similarly named sibling stay intact. Valid installs can still copy
assets from outside the project. The written contract matches these
results.

All 24 conditions and their technical criteria have current evidence.
No open finding, dependency, question or review work remains. Hand off
to Synchronizer to check that the records still match the deliverable
before offering it for user sign-off.
