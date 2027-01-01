<!-- STANDARDS
Artifact: DEVELOPMENT
Cycle: enforce-project-root-containment-across-20270101T211648Z-787defbd
-->

# Development Plan

`Cycle`: `enforce-project-root-containment-across-20270101T211648Z-787defbd`
`Mode`: `AUTONOMOUS` `User Style`: `tony` `User Style Locked`: `false`
`Status`: `PROPOSED` `Verification Cadence`: `AFTER_IMPLEMENTATION`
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

`Status`: `PENDING` `Depends On`: `NONE` `Acceptance`: `AC-001`, `AC-002`,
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
- The error names the kind of path, shows the input as given, gives the reason
  and says what is expected.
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

**Implementation Notes**

- The message shows the input between plain quotation marks. `JSON.stringify`
  would double each backslash, so `..\x` would not appear as given.
- `./C:x` under Windows rules has no drive when it is parsed, but its path
  relative to the base is `C:x`. Observed with `path.win32` on Node.js 23.10.0.
  The check therefore examines the computed result as well as the input.

### DEV-002 — Directory checks and listings take the project root

`Status`: `PENDING` `Depends On`: `DEV-001` `Acceptance`: `AC-010`, `AC-011`,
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

### DEV-003 — Transactions check every path before the first change

`Status`: `PENDING` `Depends On`: `DEV-001` `Acceptance`: `AC-005`, `AC-010`,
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
