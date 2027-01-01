<!-- STANDARDS
Artifact: ARCHITECTURE
Cycle: enforce-project-root-containment-across-20270101T211648Z-787defbd
-->

# Technical Design

## Context

Install, upgrade, reset and uninstall plan changes before calling
`applyOperations`. Today the helpers depend on callers to supply safe paths.
The transaction creates a working directory before it examines the targets.
Some directory helpers also take absolute paths for both package assets and
project files, so they cannot tell which ones must stay inside the project.

## Decision

Give `lib/install-files.js` one path check. Use the result for both the
component walk and the final access. Keep package reads separate. Check the
whole batch before creating anything, and keep rollback for later failures.

## Acceptance Coverage

- `AC-001`, `AC-002`, `AC-003` — Check the original spelling and then require a
  strict descendant of the chosen root.
- `AC-004`, `AC-005`, `AC-006` — The selected path rules govern both parsing and
  the list of components inspected for links.
- `AC-007` — Resolve the base separately and start link checks below it.
- `AC-008` — Report the original input, cause and expected form.
- `AC-009` — Export the check with a choice of Node path rules.
- `AC-010`, `AC-011` — Route project reads, listings, inspections and changes
  through the shared helpers, including the project side of comparisons.
- `AC-012` — Prepare every target before staging, regardless of kind or order.
- `AC-013` — Check the original prefix as a single name in the root.
- `AC-014` — A refused read stops before access. A refused batch has no
  changes to undo, including in a sibling with a similar name.
- `AC-015` — Walk existing parents and create missing ones during application.
- `AC-016` — Keep package reads separate from project access.
- `AC-017` — Retain ownership checks, link refusal and reverse-order recovery.
- `AC-018` — Preserve plan contents, ordering and results. Tester assesses
  the existing suites, including CLI and package checks.
- `AC-019` — No architectural impact. The source-only editing constraint and
  the check for changes to installed copies apply throughout the cycle.
- `AC-020`, `AC-021`, `AC-022`, `AC-023` — No architectural impact. Tester owns
  the regression tests, including the sibling case and separate comparisons
  of the whole project and outside files before and after refusal.
- `AC-024` — No architectural impact. Documenter records the project boundary,
  refusal timing and package exception in `INSTALLER.md`.

## Components

- `lib/install-files.js` owns the check and all filesystem access below the
  project root. Its public project helpers take the root and original
  relative name. Only private helpers can accept a prechecked destination.
- `lib/installer.js` passes the package source, project root and relative
  destination separately to `sameDirectory`. Split `verifyNormalDirectory`
  into distinct package and project functions. `loadAssets` uses the package
  verifier. Both it and `sourceFiles` can read outside the project.
- `lib/reset.js` and `lib/uninstaller.js` use the project verifier for
  workflow data, the runtime and skills. Uninstall also uses shared helpers
  for the listings in `findOwnedSkills` and `removeEmptyCreatedDirectories`
  and for the two leaf inspections below.
- Root selection, `realpath` of the root, mode inference and the interrupted
  transaction scan keep their root access. Leave `runtime/` unchanged.

## Interfaces and Contracts

### Project paths

Export a synchronous check taking the root, original string, purpose (target
or transaction prefix) and path implementation. Use native `node:path` for
filesystem operations. The check itself requires no disk access and accepts
`path.win32` and `path.posix` on either platform. [Node path rules][paths]

1. Reject empty input and any nonempty `path.parse(input).root`, including
   absolute paths inside the project, Windows shares and drive-relative
   names such as `C:` and `D:x`. Split the original on `/` on POSIX and on
   both `/` and `\` on Windows. Reject any exact `..` component before
   normalization, even in `a/../b` or at a filesystem root.
2. For a prefix also reject `.` and any raw separator. Even `./work-` and
   `work-/` fail. Keep `.standards-install-` as the default. Reset and uninstall
   supply `.standards-reset-` and `.standards-uninstall-`. Only those three
   prefixes participate in interruption detection.
3. Resolve the root to an absolute base, then resolve the input against it.
   Compute `relative(base, destination)` with the same path implementation.
   Reject an empty result, any absolute or drive-rooted result and any
   result whose first component is `..`.
   Comparing text prefixes would mistake `/proj-sibling` for part of `/proj`.
4. Return the base, destination and ordered components of that result split
   on the selected separator. Keep the original spelling for previews,
   `expectedPlan` and `operations.json`. Allow `a//b`, `./keep.txt` and
   `..dots/a.txt`. POSIX treats `back\slash` and `C:x` as ordinary names.

Throw a plain `Error` naming the target or prefix, quoting the input as given
(including `""`), identifying the failed rule and asking for a relative path
below the project or a single directory prefix, as appropriate. Propagate
refusals through the normal CLI error path.

### Filesystem access

Start below the trusted base, which may itself be a link. `inspectPath` and
`ensureParents` append the checked components in order. Use `lstat` before
descending, require directory parents and refuse links through the final
component. A missing entry gives `null` for inspection and `readProjectFile`.
Read only regular files. `countMarkdownFiles` checks its starting path and
returns zero for a missing or non-directory location. Propagate refusals.

Check the project path before comparing, verifying or listing directories.
Within a tree, append only individual names from a checked listing. Check
each child before reading or descending. Refuse links in verified trees and
never follow them while counting.

Uninstall needs two probes that can observe a link at the final component.
Check the path and all parents as usual, then inspect the leaf with `lstat`
without opening it. Skip a missing or linked `SKILL.md` for an unrelated
skill. Only a real `standards-memory` directory triggers advice. Keep strict
checks for expected skills and all managed reads and changes.

## Data and Control Flow

1. The planners retain their marker, manifest, settings and preview checks.
   `applyOperations` returns zero for an empty list without checking the
   prefix. Keep unsupported operation handling as it is.
2. Validate the prefix and every `operation.relative` before the first
   filesystem call in the transaction. Keep the checked targets in order.
   Walk existing components without creating parents. Refuse links first.
   Stop each walk at a missing entry or a non-directory parent. An earlier
   operation may change it, so decide parent type conflicts at use.
3. Pass the checked absolute prefix to `mkdtemp`. The single name keeps the
   generated suffix on a direct child of the root. [Node `mkdtemp`][temp]
   Derive stages, backups and `operations.json` only from the returned
   directory and internal names. Copy directory contents from the package
   path `operation.source`. Preserve the backup mapping.
4. Apply in order. Check components again at use. Create and record missing
   parents only for writes. Preserve file owner, group and mode, back up
   existing targets and install staged replacements. Use the saved targets
   throughout, including for removal and rollback.
5. On failure, undo applied changes and remove newly created empty directories
   in reverse order. If recovery fails, keep backups and report their location.
   Otherwise remove the working directory.

## Technical Acceptance Criteria

- `AC-001`, `AC-002`, `AC-003`, `AC-007` — Neither normalization nor the base
  spelling can hide an absolute path, a parent step or the root itself.
- `AC-004`, `AC-005`, `AC-006`, `AC-009` — The same path implementation supplies
  the check and every component visited. A mixed Windows path visits each
  parent, and a literal POSIX backslash stays within one component.
- `AC-008`, `AC-010`, `AC-011`, `AC-014` — An invalid path produces a diagnostic
  before a lookup, read or listing can reach it. No outside data is returned.
- `AC-012`, `AC-013`, `AC-014` — Even a final invalid removal prevents the
  first write. Neither the project nor its siblings see a temporary change.
  Restoration to identical contents alone cannot establish this guarantee.
- `AC-015`, `AC-016` — External assets can populate nested destinations even
  when the installer must create the parent directories.
- `AC-017`, `AC-018` — Keep `.standards/PROTOCOL.md` last when written on
  install or upgrade and `.standards` last on uninstall. A later failure
  must trigger rollback. Incomplete recovery must identify retained backups.

## Build Plan

1. MODIFY `lib/install-files.js` to add the shared check and component walk
   and use them for inspection, reads and counts.
2. Split the directory interfaces and route listings and probes through the
   shared helpers in one change. MODIFY `lib/install-files.js`, MODIFY
   `lib/installer.js`, MODIFY `lib/reset.js` and MODIFY `lib/uninstaller.js`.
3. MODIFY `lib/install-files.js` to prepare the batch and use checked paths
   through application and recovery.

Steps 2 and 3 both need step 1 and can proceed independently. Developer
chooses local names and private helper structure.

## Risks and Follow-up

- Invalid paths now fail early. Replace the two-path `sameDirectory` call and
  the generic `verifyNormalDirectory` outright. Direct importers of those
  forms must change. The four CLI workflows keep their existing interface.
- The extra link walk costs one lookup per reachable component per target.
  It cannot prevent another process from replacing a directory mid-run.
  Windows path checks on existing CI do not establish Windows filesystem
  support.

[paths]: https://nodejs.org/api/path.html#windows-vs-posix
[temp]: https://nodejs.org/api/fs.html#fspromisesmkdtempprefix-options
