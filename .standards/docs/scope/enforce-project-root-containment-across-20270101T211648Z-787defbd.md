<!-- STANDARDS
Artifact: SCOPE
Cycle: enforce-project-root-containment-across-20270101T211648Z-787defbd
-->

# Project-Root Containment for Installer Filesystem Operations

## Goal

Install, upgrade, reset, and uninstall must never read, create, replace, or
remove anything outside the target project because of an invalid path. Today
that holds only because every caller happens to build a valid path. Given a path
such as `../outside.txt`, the shared functions overwrite, delete, or return the
contents of the outside file.

No current caller builds such a path. This work is defense in depth: a future
mistake in a caller must fail with a clear error, before anything changes on
disk. One shared rule, which can be tested by itself, gives that guarantee.

Source: [issue 119](https://github.com/IDinsight/standards/issues/119).

## Constraints

- The shared path validation lives in `lib/install-files.js`, as the request
  says.
- Product changes go in the source files. The installed copies in this
  repository stay as they are: `.standards/`, `.agents/`, `.claude/skills/`,
  `.claude/settings.json`, `.codex/hooks.json`, `AGENTS.md`, and `CLAUDE.md`.
  This cycle's workflow state and records are the only exception.
- No backwards compatibility is kept, except that the install, upgrade, reset,
  and uninstall workflows must keep working, which the request asks for.
  Function signatures and error texts may change, and calls that pass a path
  that is now refused may fail.
- CI has no Windows job. Evidence for the Windows conditions comes from tests
  that apply Windows path rules on the existing CI platforms.

## Non-goals

- Changes to the path checks in `runtime/`, which is a separate set of tools
  that the installer copies into projects.
- Protection against another process that swaps a file or folder for a link
  while the installer runs.
- Refusing or rewriting harmless spellings that stay inside the project, such as
  `a//b` or `./keep.txt`, when they are used as operation targets or read paths.
- New checks for unsupported operation kinds, or for the prefix when the list of
  operations is empty. Nothing is written in the second case.
- Detecting an interrupted transaction whose folder has a prefix other than the
  three in use today.
- A statement of Windows support, or a Windows CI job.
- Checks on operations that act on the project root by design: listing it to
  choose the project mode or find an interrupted transaction, and resolving its
  real path.

## Work

### 1. One rule for valid project paths

**Intent:** Every installer operation needs the same answer to the question "is
this path inside the project?", and the answer must be testable without running
an installer workflow.

**Done when:**

- `AC-001`: An absolute path is refused, including one that points inside the
  project.
- `AC-002`: A path that contains a `..` segment is refused, whether the segment
  comes first (`../outside.txt`) or later (`a/../../outside.txt`). This includes
  a path to a sibling folder whose name starts with the project folder's name
  (`../proj-sibling/s.txt`), and a path that would come back inside the project
  (`a/../b.txt`).
- `AC-003`: An empty path is refused, and so is any path that names the project
  root itself, such as `.` or `./`.
- `AC-004`: Under Windows path rules, `\` counts as a separator, so `..\x` and
  `a\..\..\x` are refused. A path that starts with a drive or a network share is
  also refused. This includes forms that Windows does not call absolute, such as
  `C:`, `C:x`, and `D:x`, because their meaning depends on the current folder of
  that drive.
- `AC-005`: Under Windows path rules, a path written with `\` cannot be used to
  avoid the symbolic link check on one of its parent folders.
- `AC-006`: A valid name that only looks like traversal is accepted. On every
  platform this includes `..dots/a.txt`. On macOS and Linux it also includes
  `back\slash` and `C:x`, which are ordinary file names there.
- `AC-007`: The answer for a path is the same however the project root is
  written: absolute, relative, with a trailing slash, or through a symbolic
  link. Valid paths are also accepted when the project root is a filesystem root
  such as `/`.
- `AC-008`: The error for a refused path shows the path as it was given, says
  why it was refused, and says what kind of path is expected. The message is
  still clear when the path is empty.
- `AC-009`: The rule can be tested directly, without running an installer
  workflow. Its Windows behavior can be tested on macOS and Linux.

**Depends on:** None.

### 2. The same rule everywhere the installer touches a project path

**Intent:** A rule that covers only some operations would still leave the others
relying on their callers, which the issue rejects.

**Done when:**

- `AC-010`: Every function in `lib/install-files.js` that takes a path relative
  to the project applies the rule before it reads or changes anything on disk.
  This covers inspecting, reading, and counting files, creating folders, and
  replacing and removing files and folders.
- `AC-011`: Every other place where install, reset, or uninstall reads, lists,
  or inspects a path below the project root applies the same rule first. This
  includes the direct `node:fs` calls in `lib/uninstaller.js`, and the project
  folders that `lib/installer.js`, `lib/reset.js`, and `lib/uninstaller.js` pass
  as absolute paths to the shared directory helpers.

**Depends on:** 1.

### 3. Transactions that refuse before they change anything

**Intent:** Today a transaction checks each target just before it changes that
target, after earlier changes are already made, and then depends on rollback. An
invalid path must stop the whole transaction while the project is untouched.

**Done when:**

- `AC-012`: When any operation in a transaction has an invalid target, the whole
  transaction is refused before its first change on disk. This holds for every
  position of the invalid operation in the list and for every kind of operation.
  No project file changes, and no transaction folder or parent folder is
  created, even for a moment.
- `AC-013`: The transaction folder is always created directly in the project
  root. A prefix that could put it anywhere else is refused before the first
  change on disk, however the root is written. This covers a prefix that is
  empty, `.`, or `..`, and any prefix that contains a path separator or, under
  Windows path rules, a drive.
- `AC-014`: After a path or prefix is refused, every file and folder outside the
  project is unchanged, including those in a sibling folder whose name starts
  with the project folder's name. A refused read returns none of the outside
  file's contents.

**Depends on:** 1.

### 4. Installer behavior that must still hold

**Intent:** The new checks must stop only invalid paths. The protections and
workflows that the installer already has must work as they do today.

**Done when:**

- `AC-015`: Valid nested paths still work for reading, writing, replacing, and
  removing, including when the operation has to create new parent folders.
- `AC-016`: Installing from framework assets that are located outside the target
  project still works.
- `AC-017`: The installer still refuses symbolic links, checks ownership before
  it changes or removes anything, and restores the earlier files when a later
  operation fails. If that recovery fails, it still keeps the backups and says
  where they are.
- `AC-018`: Install, upgrade, reset, and uninstall still complete on a valid
  project with the same results. All existing installer, reset, uninstaller,
  CLI, and package tests pass, and no existing check was removed or weakened to
  make them pass.
- `AC-019`: The installed copies listed under Constraints have no changes from
  this cycle, except for its workflow state and records.

**Depends on:** 1, 2, and 3.

### 5. Regression tests

**Intent:** The guarantee must survive later changes to the installer, so the
repository's own tests have to fail when it is broken.

**Done when:**

- `AC-020`: The repository's tests cover direct and nested parent traversal,
  absolute paths, Windows separators and drives, empty paths, the project root
  as a target, invalid prefixes, valid nested paths, and newly created folders.
- `AC-021`: The repository's tests cover a sibling folder whose name starts with
  the project folder's name.
- `AC-022`: The repository's tests run a transaction that mixes valid and
  invalid operations, and compare the whole project before and after to show
  that nothing changed.
- `AC-023`: The repository's tests compare files outside the project before and
  after a refused operation to show that nothing changed.

**Depends on:** 1, 2, and 3.

### 6. The installer's written contract

**Intent:** `INSTALLER.md` already states the rules for symbolic links,
ownership, and rollback. Containment belongs with them, so that later changes
are held to it.

**Done when:**

- `AC-024`: `INSTALLER.md` states that install, reset, and uninstall act only on
  paths inside the project, that an invalid path is refused before any change,
  and that framework assets may come from outside the project.

**Depends on:** 1, 2, and 3.

## Assumptions

- The issue does not say what to do with a path such as `a/../b.txt`, which
  contains `..` and still ends inside the project. This scope refuses it,
  because the issue asks to reject parent-directory traversal and no installer
  path needs it.
- The issue does not say where inside the project a transaction folder may be.
  This scope allows only the root itself. A prefix such as `link/x-` was
  observed to put the folder outside the project when `link` is a symbolic link,
  and the check for interrupted transactions looks only in the root. All three
  current prefixes are single names.
