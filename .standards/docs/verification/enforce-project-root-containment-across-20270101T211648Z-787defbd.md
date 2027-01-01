<!-- STANDARDS
Artifact: VERIFICATION
Cycle: enforce-project-root-containment-across-20270101T211648Z-787defbd
-->

# Verification Report

`Cycle`: `enforce-project-root-containment-across-20270101T211648Z-787defbd`
`Mode`: `VERIFY` `Status`: `COMPLETE` `User Style`: `tony`
`Assessment Purpose`: `FULL` `Assessment Target`: `NONE`

## Assessed Inputs

- Initial verification of DEV-001 through DEV-003. The plan marks all three
  DONE and is COMPLETE with AFTER_IMPLEMENTATION and no current increment.
  The forward handoff has no recovery or outstanding obligations. There is
  no prior Tester report. Session metadata cannot certify chat separation.
  This assessment uses the saved contract and checkout.
- At `3c141cb1` on `tz6/feature-adds`, the checkout was clean. The records
  for this cycle under `.standards/docs/` are
  [scope](../scope/enforce-project-root-containment-across-20270101T211648Z-787defbd.md)
  (Git blob `d6135114`, AC-001 through AC-024, none retired),
  [design](../specs/enforce-project-root-containment-across-20270101T211648Z-787defbd.md)
  (`0f29d12a`) and
  [plan](../development/enforce-project-root-containment-across-20270101T211648Z-787defbd.md)
  (`73abdd0f`). The Auditor baseline in `.standards/CONTEXT.md` is
  `eb7137c9`. Project references loaded: NONE.
- The diff from `0b5d1cf4` has four product changes. The blobs for
  `lib/install-files.js` (`0a6e0b6f`), `lib/installer.js` (`dcf5a20f`),
  `lib/reset.js` (`dab4b452`) and `lib/uninstaller.js` (`51fc41da`) match
  the plan. The original test tree is `2cda74a7`. Package scripts
  (`afda1996`), lockfile (`427116fc`), CLI, ownership, runtime, templates
  and CI are unchanged. Local tools are Node.js 23.10.0, macOS arm64 and
  pnpm 10.34.5.
- At the budget pause the test blobs from `git hash-object` were
  `test/installer.test.js` (`171b9052`) and `test/uninstaller.test.js`
  (`c36dc296`). These extend imports and add cases. No existing assertion
  changed. On resume, the code, tests, records and tool versions still
  matched the initial assessment. Only the scenario allowance changed.
- Current test blobs are `fcdc981d` for `test/installer.test.js` and
  `8d427b1e` for `test/uninstaller.test.js`. The product and other tests
  remain at `3c141cb1`. The report and workflow state are the only other
  Tester edits.

## Acceptance Evidence

The path checks and outside read are in `test/installer.test.js:245–291`.
The batch, prefix and backup checks are in
`test/uninstaller.test.js:315–433`. Shared helper line numbers refer to
`lib/install-files.js`. Tests use Node's Windows path rules on macOS.
They make no claim about native Windows filesystem behavior.

| AC / technical criterion | Evidence and disposition |
| --- | --- |
| AC-001 / Absolute paths | Verified. The Windows table rejects an absolute UNC name inside the selected project. Line 27 checks absoluteness before resolving any target. |
| AC-002 / Parent segments | Verified. Refusals cover a leading parent step toward a sibling, a nested traversal to an outside file and a Windows path that would normalize back inside. Line 33 checks all original components. |
| AC-003 / Empty and root targets | Verified. An empty file target and a directory replacement at `./` failed with distinct reasons before staging. |
| AC-004 / Windows separators, shares and drives | Verified. The three negative Windows rows cover backslash traversal, a share and a same-drive relative name. Lines 27–43 reject a drive on the original or computed result independently of drive letter. |
| AC-005 / Windows parent inspection | Verified. The mixed-separator test returns every parent in order. Lines 53–70 and 158–175 inspect those same components individually. The existing linked-destination test rejects a linked parent on disk. |
| AC-006 / Lookalike names | Verified. Both positive cases retain `..dots`. POSIX keeps `back\slash` and `C:x` as single names while resolving repeated slashes and a leading dot. |
| AC-007 / Root spelling | Verified. The sibling fixture uses an absolute root. The recovery fixture reaches the real files through a relative directory link with a trailing separator. The POSIX test resolves valid descendants of `/`. Lines 36–45 resolve the base separately. |
| AC-008 / Actionable errors | Verified. Refusals show the original spelling including backslashes and `""`, cause and expected form. The Windows table checks plain Error. CLI lines 419–422 print the message. |
| AC-009 / Independent check | Verified. Both path implementations run through the synchronous export without a CLI or disk fixture. |
| AC-010 / Shared filesystem operations | Verified by inspection and execution. DEV-001 and DEV-003 below trace reads and changes, including the walk before creation and recheck at use. |
| AC-011 / Project-side callers | Verified. The DEV-002 inspection accounts for all direct filesystem calls in the planners. Install, reset, uninstall, counts, ownership and leaf-link tests passed. |
| AC-012 / Batch before staging | Verified. File, directory and removal refusals kept directory modification times fixed. A final invalid removal prevented both a replacement and new parents. Lines 208–214 check every target before lookup, independent of position or kind. |
| AC-013 / Transaction directory | Verified. An existing subdirectory cannot receive the scratch folder. Lines 26–40 reject empty, dot, parent, rooted and separated prefixes. The recovery test finds the retained folder directly below the root. |
| AC-014 / Outside mutations | Verified. Both sibling files, the full project, and the modification times of the project, sibling and common parent survived refusal unchanged. |
| AC-014 / Outside reads | Verified. `nested/../../outside.txt` failed without exposing the fixture contents. The original file remained intact. Lines 89–94 validate before inspection and read. |
| AC-015, AC-016 / Nested destinations and external assets | Verified. First install creates both client trees. Reinstall and upgrade read and replace assets. Uninstall removes nested skills. The packed test uses separate consumer and project directories and compares package contents. |
| AC-017 / Links and ownership | Verified. Installer collisions, linked destinations, permissions, reset linked records, uninstall ownership checks and unrelated linked skill cases passed. |
| AC-017 / Rollback and retained backups | Verified. Both existing rollback tests restored earlier changes. A forced failure of the restore rename left the original bytes and original `./keep.txt` mapping in the reported folder. The real parent conflict remained the error cause. |
| AC-018 / Order and compatibility | Verified. Install and upgrade queue the protocol last (`lib/installer.js:345–353`). Uninstall queues the runtime last (`lib/uninstaller.js:199–202`). All required suites passed with existing checks intact. |
| AC-019 / Installed copies | Verified. `git diff --name-status ded78485` and `git status --short --untracked-files=all` show only state, context and cycle records in installed locations. |
| AC-020 / Regression coverage | Verified. The path and transaction tests cover the required refusals. Existing first install and packed installation verify valid nested files and new folders. |
| AC-021 / Sibling prefix | Verified. The last operation targets `../proj-sibling/saved.txt` from `proj`. This fixture would pass a naive text-prefix test. |
| AC-022 / Whole project | Verified. Separate before and after snapshots cover the entire project. Backdated directory times also detect temporary creation followed by cleanup. |
| AC-023 / Outside files | Verified. A separate recursive sibling comparison covers names, types and bytes of the target and another outside file. |
| AC-024 / Written contract | Pending Documenter evidence that `INSTALLER.md` specifies the project boundary, refusal before any change and external framework assets for install, reset and uninstall. |

### Implementation checks

- DEV-001. In `lib/install-files.js:21–94,177–194` every project lookup
  checks the original string. The component walk uses `lstat` before
  descent. A missing entry gives null, reads require a file, and counts
  return zero for missing or non-directory starts. Counts recurse only into
  directories listed as such and ignore child links.
- DEV-002. Lines 97–156 separate package inputs from checked project trees.
  Tree comparison checks the project first and rejects links before descent.
  The installer retains only package reads and root selection or listing.
  Reset uses the project verifier. Both uninstall listings call the checked
  helper. Only unrelated skill markers and memory advice may inspect a
  linked leaf without opening it. The remaining direct uninstall listing
  reads packaged skills. No old two-path caller or generic verifier remains.
- DEV-003. Lines 204–295 return early on an empty list, check all paths,
  then walk existing components for links. A file blocking a parent can
  change during earlier work. At use, writes check and create parents and
  every kind checks the leaf again. Backups and stages use internal names
  below the generated folder. Plans and the backup map keep original
  spellings. Undo uses saved destinations and reverses operation and new
  parent order. Failure cleanup preserves the directory on recovery errors.

## Scenario Budget

| Source file | Reused coverage | Allocated before adding tests | User additions |
| --- | --- | --- | --- |
| `lib/install-files.js` | Nested installs, upgrades, removal, permissions, links, rollback, counts and packed assets | 11 of 11. Initial five cover a mixed batch ending in sibling traversal, nested Windows traversal, an absolute share path, a drive-relative name and a nested transaction prefix. Six more allocated below. | The user explicitly raised this file's limit from 5 to 11 for this cycle. |
| `lib/installer.js`, `lib/reset.js`, `lib/uninstaller.js` | Existing workflow, package and CLI suites | 0 of 5 each. New tests call the shared module directly. | NONE |

The six additional scenarios are an empty target, a target naming the
project root, a mixed Windows path with multiple parents, a valid POSIX
path with literal special characters at a filesystem root, a refused read
through nested traversal and a rollback that cannot restore a backup in a
project reached through a link. Each is a separate input and outcome.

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

### Current results

- Node.js 23.10.0 passed 106/106 including all 11 additions and the offline
  packed lifecycle. Node.js 22.14.0 passed 105/105 across the same four
  unpacked suites. The commands below used the respective Node binaries.
  These local runs do not reproduce the full CI matrix.

```sh
env npm_config_offline=true node --test test/installer.test.js \
  test/reset.test.js test/uninstaller.test.js test/cli.test.js \
  test/packed-install.test.js
node --test test/installer.test.js test/reset.test.js \
  test/uninstaller.test.js test/cli.test.js
```

- Before expanding from five to eleven, `env npm_config_offline=true pnpm test`
  passed 432/432 on Node.js 23.10.0. The final run above replaces the
  earlier results for the five named files. The other 332 results, including
  the compatible release and linked-root installation, still apply. Their
  isolated test files, fixtures, product, dependencies, configuration and
  platform did not change. Neither edited test file is imported by them.
- `pnpm exec eslint .`, `git diff --check` and
  `node .standards/bin/check.mjs` passed. `pnpm exec markdownlint-cli2`
  found one long command in an earlier draft (MD013, exit 1). Wrapping
  it resolved the issue. The subsequent check passed on 384 files.

### Earlier runs and test sensitivity

- `pnpm run test:installer` passed 85/85 before the increase and 91/91
  after it. `pnpm run test:cli` passed 14/14 both times. After the increase,
  `env npm_config_offline=true pnpm run test:package` passed. The Node 22
  command above passed 99/99 and then 105/105 before the root adjustment.
  The focused runs below passed 5/5 and 11/11 respectively. These overlap
  the suite counts.

```sh
node --test \
--test-name-pattern='Windows installer paths|final removal|transaction prefix' \
  test/installer.test.js test/uninstaller.test.js
node --test --test-name-pattern='Windows installer paths|mixed Windows|'\
'POSIX paths|nested parent traversal|empty file target|directory replacement|'\
'final removal|transaction prefix|incomplete rollback' \
  test/installer.test.js test/uninstaller.test.js
```

- For negative controls, temporary copies from
  `git archive 0b5d1cf4 lib templates runtime package.json` used the same
  dependencies. Both baseline commands below exited 1 as expected. The
  initial sibling and prefix tests caught two missing refusals. The
  expanded control caught all five regressions. The outside read, sibling
  removal and nested prefix succeeded on the old code. Empty and root
  targets reached a rename and returned `EINVAL`. Only the unused import
  of the unavailable `checkProjectPath` was omitted from the temporary
  installer test. Product code and assertions were unchanged.

```sh
node --test --test-name-pattern='final removal|transaction prefix' \
  test/uninstaller.test.js
node --test --test-name-pattern='nested parent traversal|empty file target|'\
'directory replacement|final removal|transaction prefix' \
  test/installer.test.js test/uninstaller.test.js
```

## Open Findings and Dependencies

All required checks for Testing passed. No defect or blocking question
remains. AC-024 awaits Documenter's change to `INSTALLER.md` and evidence
for the three statements listed above.

## Resume or Handoff

Full verification passed for AC-001 through AC-023. The next role is
Reviewer for `IMPLEMENTATION` in a separate chat. Assess the four source
blobs, both expanded tests and the evidence above against the linked
contract. AC-024 remains pending for Documenter.
