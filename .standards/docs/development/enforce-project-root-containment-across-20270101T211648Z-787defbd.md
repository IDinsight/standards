<!-- STANDARDS
Artifact: DEVELOPMENT
Cycle: enforce-project-root-containment-across-20270101T211648Z-787defbd
-->

# Development Plan

`Cycle`: `enforce-project-root-containment-across-20270101T211648Z-787defbd`
`Mode`: `AUTONOMOUS` `User Style`: `tony` `User Style Locked`: `true`
`Status`: `COMPLETE` `Verification Cadence`: `AFTER_IMPLEMENTATION`
`Current Increment`: `NONE`

## Implementation Contract

- `Scope`:
  `.standards/docs/scope/enforce-project-root-containment-across-20270101T211648Z-787defbd.md`
- `Architecture`:
  `.standards/docs/specs/enforce-project-root-containment-across-20270101T211648Z-787defbd.md`
- `Request`: Refuse any installer path outside the target project through one
  shared check in `lib/install-files.js`, before anything changes on disk
  (issue 119).

## Build Steps

### DEV-001 — One path check, used by inspection, reads and counts

`Status`: `DONE` `Depends On`: `NONE` `Acceptance`: `AC-001`, `AC-002`,
`AC-003`, `AC-004`, `AC-005`, `AC-006`, `AC-007`, `AC-008`, `AC-009`, `AC-010`,
`AC-014`, `AC-015`

**Goal**

Give every project path one answer to "is this inside the project?", and make
the functions that inspect, read and count files ask it first.

**Affected Area**

`lib/install-files.js`: a new exported check, one private walk over the checked
components, and `inspectPath`, `readProjectFile` and `countMarkdownFiles`.

**Expected Outcome**

- `checkProjectPath(root, input, { purpose, pathRules })` needs no disk access.
  It returns the absolute base, the destination and the components between them,
  or throws a plain `Error`. `pathRules` defaults to `node:path` and accepts
  `path.win32` and `path.posix` on any platform.
- It refuses the empty path, absolute paths, drive and share forms, any `..`
  segment and the root itself. Names such as `..dots/a.txt` pass, and so do
  `back\slash` and `C:x` under POSIX rules.
- It also refuses a target or prefix that contains a NUL character, whatever is
  on disk.
- The error names the kind of path, shows the input as given, gives the reason
  and says what is expected. A NUL character is shown as `\0`, because it would
  be invisible.
- The three functions call the check before any disk access, and the walk
  inspects the same components that the check returned.
- `countMarkdownFiles` refuses a link at or above its starting folder, does not
  follow links below it, and still returns 0 for a missing folder or a file.

**Self-Check**

- A Node command that prints the result of the check for a table of inputs under
  both sets of path rules and for several spellings of the root.
- In a temporary folder, `readProjectFile` refuses `../outside.txt` and a
  sibling folder's file, and still reads a valid nested file.
- `pnpm run test:installer` and `pnpm exec eslint lib`.
- Result on 2027-01-01, from the repository root, with uncommitted changes to
  `lib/install-files.js` on top of `0b5d1cf4`: a temporary Node script printed
  the table for 18 inputs under POSIX rules, 29 under Windows rules and 15
  prefixes, and each answer was the expected one. It also passed for 8 POSIX and
  5 Windows spellings of the root, and for a real root given as an absolute
  path, with a trailing slash, as a relative path and through a link. Refused
  reads gave no outside contents. `test/installer.test.js` passed 35 of 35,
  `test/reset.test.js` 7 of 7 and `test/uninstaller.test.js` 38 of 38. ESLint
  reported nothing.
- The NUL correction was checked separately. See **NUL Character
  Correction** under Plan Notes.

**Implementation Notes**

- The message shows the input between plain quotation marks. `JSON.stringify`
  would double each backslash, so `..\x` would not appear as given.
- `./C:x` under Windows rules has no drive when it is parsed, but its path
  relative to the base is `C:x`. Observed with `path.win32` on Node.js 23.10.0.
  The check therefore examines the computed result as well as the input.

### DEV-002 — Directory checks and listings take the project root

`Status`: `DONE` `Depends On`: `DEV-001` `Acceptance`: `AC-010`, `AC-011`,
`AC-014`, `AC-016`, `AC-017`, `AC-018`

**Goal**

Remove the remaining places where install, reset and uninstall join a project
path themselves, and keep reads of package assets separate.

**Affected Area**

`lib/install-files.js`, `lib/installer.js`, `lib/reset.js` and
`lib/uninstaller.js`.

**Expected Outcome**

- `verifyNormalDirectory` is replaced by `verifySourceDirectory(directory)` for
  package assets and `verifyProjectDirectory(root, relative)` for project
  folders. `sameDirectory` becomes `sameDirectory(source, root, relative)`. The
  old forms are gone, without aliases.
- `listProjectDirectory(root, relative)` supplies both uninstall listings.
- `inspectProjectLeaf(root, relative)` checks the path and its parents, then
  reports the last component without following or refusing a link there.
  Uninstall uses it only for an unrelated skill's `SKILL.md` and for
  `standards-memory`.
- `lib/reset.js` and `lib/uninstaller.js` no longer call `node:fs` on a project
  path. In `lib/installer.js`, only the listing and the real path of the root
  itself remain.
- Plans, previews, warnings and results are the same as before for a valid
  project.

**Self-Check**

- Search `lib/` for `node:fs` calls and for joins with the project root, and
  account for each one that is left.
- Before and after the change, run the install, upgrade, reset and uninstall
  previews on the same temporary project and compare the output.
- `pnpm run test:installer`, `pnpm run test:cli` and `pnpm exec eslint lib`.
- Result on 2027-01-01, from the repository root, with uncommitted changes to
  the four `lib/` files on top of `0b5d1cf4`:
  - In the three callers, the only `node:fs` calls left read package assets,
    list the root (`inferMode`) or resolve its real path. `lib/cli.js` only
    selects the root and prints one joined path.
  - A temporary Node script ran install, reinstall, upgrade, reset and uninstall
    with the old and the new `lib/` on the same project folders and the same
    package assets. All 39 plans, results, errors and final folder contents were
    identical. The projects included linked skills, a linked `standards-memory`,
    marked skill folders named `..dots`, `back\slash` and `C:x`, and links
    inside managed folders.
  - A second script confirmed that the four root-based helpers refuse paths
    outside the root, a sibling folder, the root itself and linked parents.
  - Tests passed: installer 35 of 35, reset 7 of 7, uninstaller 38 of 38 and CLI
    14 of 14. ESLint reported nothing.

### DEV-003 — Transactions check every path before the first change

`Status`: `DONE` `Depends On`: `DEV-001` `Acceptance`: `AC-005`, `AC-010`,
`AC-012`, `AC-013`, `AC-014`, `AC-015`, `AC-016`, `AC-017`, `AC-018`

**Goal**

Refuse a whole transaction while the project is still untouched when any target
or the folder prefix is invalid.

**Affected Area**

`lib/install-files.js`: `applyOperations` and the private `ensureParents`.

**Expected Outcome**

- After the early return for an empty list, `applyOperations` checks the prefix
  and every target before any disk access. It then walks the existing parts of
  each target and refuses links, still before it creates the transaction folder.
- The prefix must be a single name. The transaction folder is always a direct
  child of the root.
- Writing, replacing, removing and rolling back use the saved destinations. The
  components are checked again just before each change.
- A file where a parent folder is needed is still found when the operation runs,
  because an earlier operation may replace that file. Rollback then restores the
  earlier changes, as it does today.
- `operations.json`, operation order, file owner, group and mode, unsupported
  operation handling and the message about kept backups do not change.

**Self-Check**

- In a temporary folder, run valid and invalid operations together, with the
  invalid one first, in the middle and last, for each kind of operation and for
  invalid prefixes. Compare the project, its sibling and the outside files. Also
  compare the modification and change times of the root and its parent folder,
  which would differ if a transaction folder had existed for a moment.
- Run valid nested writes, replacements and removals, including new parent
  folders and a source folder outside the project.
- `pnpm run test:installer`, `pnpm run test:cli`, `pnpm run test:package`,
  `pnpm test` and `pnpm exec eslint .`.
- `git status` shows changes only in the four `lib/` files and this cycle's
  records, for `AC-019`.
- Result on 2027-01-01, from the repository root, for the final content listed
  under Plan Notes:
  - A temporary Node script made 339 checks and all passed. It covered 11
    invalid targets and 2 linked ones for each operation kind, 12 invalid
    prefixes for 3 spellings of the root, valid work through 4 spellings, late
    failure, and rollback that could not finish. For each refusal it compared
    names, contents, modes, inode numbers, and modification and change times of
    the project, its sibling, the outside file and their parent folder.
  - The same script against the unchanged code reported 273 failures, so it
    detects the problem.
  - The 39 workflow comparisons from DEV-002 were again identical.
  - Every file that `pnpm test` runs passed, each in its own process: 427 tests,
    no failures and no skips. That includes the packed package test. After a
    later change to two comments in `lib/install-files.js`, the installer,
    reset, uninstaller, CLI and packed package tests passed again (95 tests).
    The other files do not load `lib/install-files.js` directly and were not
    repeated.
  - `pnpm exec eslint .` reported nothing. `git status` listed the four `lib/`
    files, this plan and `STATE.md`.
- Limits: the runs used macOS and Node.js 23.10.0. Windows rules were checked
  through `path.win32` only, without a Windows file system. Network access to
  the npm registry was blocked, and the packed package test passed without it.
- These results are from before the NUL correction. See **NUL Character
  Correction** under Plan Notes for the current ones.

## Plan Notes

- Project references loaded: `NONE`. No shipped technology style covers plain
  JavaScript, so the universal style, the user style and the conventions of the
  existing modules apply.
- `standards-memory/` does not exist, so no recorded decision applies.
- DEV-002 and DEV-003 both need DEV-001 and do not need each other.
- Other roles own the rest of the acceptance conditions: Tester owns `AC-020`
  to `AC-023`, and Documenter owns `AC-024`. `AC-019` is a limit on every step.
- Baseline before any change, at commit `0b5d1cf4` on macOS with Node.js
  23.10.0: `pnpm run test:installer` passed 80 of 80, `pnpm run test:cli` passed
  14 of 14, and `pnpm exec eslint lib test` reported nothing.
- Two existing rollback tests expect `parent is not a normal directory` after an
  earlier operation ran (`test/installer.test.js:245`,
  `test/uninstaller.test.js:314`). DEV-003 keeps that timing and message.
- Current content, as `git hash-object` values. `lib/install-files.js` is
  uncommitted on top of `c3881605`, and the other three are unchanged since
  `3c141cb1`:
  - `lib/install-files.js`: `aafda67e3e23d9be3fdc2d56412215b01f98196f` (before
    the NUL correction: `0a6e0b6fe3f2ab07e3d90e61f1f862986d197626`)
  - `lib/installer.js`: `dcf5a20fa737c5a904b0da3c1b018dbdd8513821`
  - `lib/reset.js`: `dab4b45284b104dda237999842fa5dbbaf0671a4`
  - `lib/uninstaller.js`: `51fc41da207853ff92431b773dcc23471f0a6539`
- For the tests: `checkProjectPath` is exported and takes `pathRules`, so the
  Windows cases run on any platform. Comparing the change times of the root and
  its parent folder shows whether a transaction folder existed for a moment.
- The temporary scripts are not in the repository. No test file was changed.

### NUL Character Correction

`.standards/docs/reviews/enforce-project-root-containment-across-20270101T211648Z-787defbd/implementation.md#F-001`
reopened DEV-001 and DEV-003. The approved intent is unchanged, so the plan
needed no new approval.

- **Cause:** the check accepted a string that Node.js never accepts as a path,
  and left the refusal to the first lookup of that name. The walk stops at a
  missing parent or at a file in its place, so no lookup happened. A removal
  then counted as done, and a read returned null.
- **Correction:** `checkProjectPath` refuses a NUL character in the original
  input, for targets and prefixes and under both sets of path rules. Every
  project path and prefix passes through this check, so no caller changed. In
  messages the character appears as `\0`.
- **Other inputs of this kind:** a temporary script put each of the 65,536
  UTF-16 code units in a file name and called `lstat` on each name that the
  check accepted. Before the correction only NUL gave an error other than
  `ENOENT`. After it, none did. Values that are not strings already fail in the
  check, before any disk access.
- **Left as it is:** a name that is too long for the file system. The limit
  depends on the file system, so a check without disk access cannot know it.
  Removing such a name below a missing folder changes nothing, and a write that
  fails is rolled back.
- **Evidence on 2027-01-01**, from the repository root, on macOS with Node.js
  23.10.0, for the content listed above:
  - A temporary Node script made 373 checks and all passed. It used 12 names
    with a NUL character (first component, last component, parent, below a
    missing folder, below a file, and combined with other faults), for each
    operation kind and three positions in the batch, for the seven project
    helpers, and for 3 prefixes. Each refusal came before any file system call,
    and names, contents, modes, inode numbers and times stayed the same. It also
    covered valid nested writes and removals, a literal `a\0b` with a backslash,
    assets outside the project, missing paths, an empty batch and rollback.
  - The same script reported 315 failures for the code before the correction.
  - The failing read, batch and prefix from the finding are now refused, and
    `keep` holds its original contents.
  - `env npm_config_offline=true pnpm test` passed 438 of 438 with no skips,
    including the packed package test. `pnpm exec eslint .` and
    `git diff --check` reported nothing.
- **Limits:** no run on Windows. The 39 workflow comparisons from DEV-002 were
  not repeated. The correction only adds a refusal for names that no file can
  have, and the existing workflow tests passed.
- **For the tests:** no test covers a NUL character yet. The batch that shows
  the defect replaces `keep` and then removes `missing/bad\0name`, where `\0` is
  the NUL character and `missing` does not exist.
- **Reruns:** Tester's evidence names the earlier content of
  `lib/install-files.js`, so Testing must run again before the review resumes.
