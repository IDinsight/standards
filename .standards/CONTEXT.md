# Project Context

## Project Baseline

- S.T.A.N.D.A.R.D.S. is an agent workflow framework published as the npm package
  `@idinsight/standards` (version 0.17.0). The package ships a CLI that
  installs, upgrades, resets, and uninstalls the framework in a user's project.
- This repository holds the framework sources and also has STANDARDS 0.17.0
  installed in itself. When this cycle started, the branch `tz6/feature-adds`
  had no uncommitted changes, and the installed `PROTOCOL.md` and runtime tools
  matched their sources.
- `standards-memory/` does not exist, so no recorded decision constrains this
  request.

## Stack and Tooling

- JavaScript ES modules on Node.js `>=22.12.0`, with no build step and no
  TypeScript. CI tests Node.js 22.12 and 24.
- pnpm 10.34.5 workspace (root, `docs/`, `evals/`). The only runtime dependency
  is `@clack/prompts`. Tests use the built-in `node:test` runner.
- ESLint (recommended rules), Prettier (Markdown only), and markdownlint run
  through `just` and prek git hooks.

## Structure and Boundaries

- `lib/install-files.js`: shared filesystem helpers and the transaction. The
  request names it as the home of the shared validation.
- `lib/installer.js`, `lib/reset.js`, `lib/uninstaller.js`: plan operations,
  check ownership, then call `applyOperations`. They are the only production
  importers of `lib/install-files.js`.
- `lib/ownership.js`: ownership markers, manifest validation, and hook matching.
- `lib/cli.js`: argument parsing, `resolveProject`, previews, and output.
- `runtime/`: tools copied to `.standards/bin/`. `lib/` imports from
  `runtime/lib/core.mjs` and `runtime/lib/state.mjs`. Nothing in `runtime/`
  imports `lib/`, which is not installed into projects.
- Installed copies, not sources: `.standards/`, `.agents/`, `.claude/skills/`,
  `.claude/settings.json`, `.codex/hooks.json`, `AGENTS.md`, and `CLAUDE.md`.
  The user wants these untouched, except for this cycle's state and records.
- `INSTALLER.md`: the installer's contract. `docs/scripts/sync-reference.mjs`
  generates `docs/src/content/docs/reference/installer.md` from it; the
  generated page is ignored by Git.

### `lib/install-files.js` by argument type

| Function                         | Path input                        | Effect on disk                                 |
| -------------------------------- | --------------------------------- | ---------------------------------------------- |
| `inspectPath`                    | root and relative path            | `lstat` of each component                      |
| `readProjectFile`                | root and relative path            | reads, after `inspectPath`                     |
| `countMarkdownFiles`             | root and relative path            | recursive `readdir`, without `inspectPath`     |
| `ensureParents` (private)        | root and relative path            | `lstat` and `mkdir`                            |
| `applyOperations`                | root, operations, `scratchPrefix` | every installer write, rename, and removal     |
| `assertNoInterruptedTransaction` | root only                         | `readdir` of the root                          |
| `sourceFiles`                    | one absolute directory            | reads package assets                           |
| `verifyNormalDirectory`          | one absolute directory            | reads package assets or project folders        |
| `sameDirectory`                  | two absolute directories          | compares a package asset with a project folder |

### Callers that touch project paths directly

These join a path to the root and call `node:fs` themselves, or pass the joined
path to an absolute-path helper, so a check on relative-path arguments in
`lib/install-files.js` does not see them:

- `lib/uninstaller.js:33`, `:46`, and `:133`: `readdir` and `lstat` below client
  skill folders and recorded parent directories.
- `lib/uninstaller.js:56` and `:164`, and `lib/reset.js:49`:
  `verifyNormalDirectory` on joined project paths.
- `lib/uninstaller.js:146`: `lstat` of `standards-memory`.
- `lib/installer.js:279`: `sameDirectory` with a joined project path.
- `lib/installer.js:161` and `:319`: `readdir` and `realpath` of the root.

All of these are reads. Every installer write to a project goes through
`applyOperations`.

## Nearest Analogues

- `runtime/lib/core.mjs`, `readWorkflowFile`: joins, takes `path.relative`, and
  refuses a first segment of `..` or an absolute result, with the message
  `<path> is outside the project`.
- `runtime/lib/core.mjs`, `inspectDestination`: string check that refuses a
  Windows or POSIX root, any backslash, and any `..` segment. Its message states
  what was expected:
  `expected a project-relative path without parent traversal`. It refuses
  backslashes on every platform.
- `runtime/lib/invocation.mjs`, `within`: `path.relative` containment that
  separates `..` from names that merely begin with two dots. It accepts the root
  itself, which this request must refuse for operation targets.
- `test/runtime.test.js:1198`: tests for the runtime's outside-project refusal.
- These helpers throw `UsageError` or return booleans. The installer modules
  throw plain `Error`, which `lib/cli.js` prints as `Error: <message>` with exit
  code 1.

## Commands

- `pnpm run test:installer`: installer, reset, and uninstaller tests.
- `pnpm run test:cli`: CLI tests.
- `pnpm test` or `just test`: every test, including the packed package.
- `pnpm run test:package`: packs the package, then installs, upgrades, resets,
  and removes it in a temporary project. It runs `pnpm add`, which may need
  network access.
- `pnpm exec eslint .`: lint without writing. `just lint-js` adds `--fix`.
- `pnpm exec markdownlint-cli2`: lint Markdown. `just lint-markdown` formats
  first.
- `node .standards/bin/check.mjs`: check the workflow files.

## Conventions and Constraints

- Ownership checks, symlink refusal, and rollback are contract requirements in
  `INSTALLER.md` (**Installer File Preservation**, **Project Uninstallation**).
  That includes validating all affected paths before making changes, and keeping
  backups and reporting their location when rollback fails.
- `INSTALLER.md` does not state a project-root containment rule today.
- Operation paths use forward slashes on every platform. They appear in
  previews, in `operations.json` (the map from backups to original paths), and
  in the `expectedPlan` comparison, which uses `JSON.stringify`. Changing their
  text changes all three.
- Operation order matters: install writes `.standards/PROTOCOL.md` last, and
  uninstall removes `.standards` last.
- `operation.source` for a `directory` operation is an absolute path in the
  installed package, normally outside the target project. It must stay allowed.
- Some relative paths contain names read from disk. `findOwnedSkills`
  (`lib/uninstaller.js:33-57`) builds them from skill folder names. On POSIX, a
  marked folder named `..dots` or `back\slash` is a valid name inside the
  project, and uninstall plans its removal today.
- The three scratch prefixes are `.standards-install-`, `.standards-uninstall-`,
  and `.standards-reset-`. `assertNoInterruptedTransaction` holds the same list
  separately, so a folder with any other prefix is not detected after an
  interruption.
- The CLI passes `realpath` of the chosen directory as the root and accepts any
  existing directory, including a filesystem root. Direct callers, including
  tests, can pass a root that contains symlinks: on macOS, `os.tmpdir()` is
  under the linked `/var`.
- Comments explain reasons in plain language. Tests are flat `test(...)` calls
  around a local `fixture` helper that creates and removes a temporary root.
- Prettier skips `.standards/`, but markdownlint covers it, so cycle records
  must keep to 80 columns outside tables.
- Use Conventional Commits. release-please writes `CHANGELOG.md` and the
  version; do not edit either by hand.

## Testing and Verification Baseline

- On 2027-01-01, `test/installer.test.js`, `test/reset.test.js`,
  `test/uninstaller.test.js`, and `test/cli.test.js` passed: 94 of 94, with no
  skips, on macOS with Node.js 23.10.0. ESLint on `lib` and `test` reported
  nothing. The other test files and the package test were not run.
- `applyOperations` is the only `lib/install-files.js` export that tests import.
  Its direct tests cover group and mode preservation
  (`test/installer.test.js:228`) and rollback after a later failure
  (`test/installer.test.js:245`, `test/uninstaller.test.js:314`).
- No test covers traversal, absolute paths, the root as a target, sibling
  folders with a shared name prefix, or `scratchPrefix` values.
- Symlink refusal is covered for install, reset, and uninstall.
  `test/uninstaller.test.js` and `test/reset.test.js` each have a `snapshot`
  helper that compares a whole folder, which suits "nothing changed" checks.
- CI runs on Ubuntu, and the package job also runs on macOS. No job runs on
  Windows. Node's `path.win32` and `path.posix` are available on every platform.

## Relevant Existing Behavior

Each result below was observed on macOS in a throwaway folder, using the
unchanged code. The root was an absolute path with no trailing slash, as the CLI
passes it. `applyOperations` was given a valid operation first and the listed
target second. The `file` results were the same for the other spellings of the
root that were tried: a trailing slash, `.`, `./`, `proj`, and `../proj`.

| Input                                     | Result today                                                                                                    |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `../outside.txt`, `../proj-sibling/s.txt` | `file` overwrites and `remove` deletes the outside file. `readProjectFile` returns its contents.                |
| `a/../../outside.txt`                     | `file` creates `a`, then overwrites the outside file. `remove` does nothing when `a` is absent.                 |
| `/etc/hosts`                              | Joined below the root: `file` creates `etc/hosts` inside the project.                                           |
| Empty, `.`, `./`                          | `inspectPath` returns the root. `applyOperations` fails late with a raw `EINVAL` rename error, then rolls back. |
| `a/..`                                    | `file` fails with the same `EINVAL`. `remove` does nothing when `a` is absent, and reports success.             |
| `a\b`, `..\outside.txt`                   | On POSIX, one file name inside the root.                                                                        |
| `a//b`, `./keep.txt`                      | Accepted, and treated as `a/b` and `keep.txt`.                                                                  |
| `scratchPrefix` of `../escape-`, `../`    | The transaction folder is created in the root's parent, and the operation succeeds.                             |
| `scratchPrefix` of `sub/x-`               | Fails with `ENOENT` when `sub` is absent.                                                                       |
| `scratchPrefix` of `./`, `./x-`, `/x-`    | The folder is created in the root, and the operation succeeds.                                                  |
| `scratchPrefix` that is empty, `.`, `..`  | The operation succeeds. Where the folder is created depends on how the root is written, as shown below.         |

`applyOperations` passes `path.join(root, scratchPrefix)` to `mkdtemp`, which
adds six random characters to the end of that text. If the joined path does not
end in a slash, the characters extend its last name, and the folder is created
beside that path instead of in it. In this table the project is `/a/proj`, and
`XXXXXX` stands for the random characters:

| Root as passed                            | Empty prefix              | Prefix `.`                | Prefix `..`                |
| ----------------------------------------- | ------------------------- | ------------------------- | -------------------------- |
| `/a/proj` (the form that the CLI passes)  | `/a/projXXXXXX`, outside  | `/a/projXXXXXX`, outside  | `/aXXXXXX`, outside        |
| `/a/proj/`                                | `/a/proj/XXXXXX`, inside  | `/a/projXXXXXX`, outside  | `/aXXXXXX`, outside        |
| `.`, with `/a/proj` as the current folder | `/a/proj/.XXXXXX`, inside | `/a/proj/.XXXXXX`, inside | `/a/proj/..XXXXXX`, inside |
| `/` (the CLI accepts a filesystem root)   | `/XXXXXX`, inside         | `/XXXXXX`, inside         | `/XXXXXX`, inside          |

- The `/` row comes from `path.posix.join`, not from a run. At `/`, `..` stays
  at the root, so `../escape-` and `../outside.txt` also stay inside.
- With the relative roots `proj` and `../proj`, an empty prefix and `.` put the
  folder outside. `..` puts it outside for `proj` and inside for `../proj`.
- The interruption check recognizes none of the folder names that the prefixes
  in these two tables produce.
- The CLI passes an absolute path from `realpath`, and the installer tests pass
  absolute `mkdtemp` paths. No current caller passes a relative root, and only a
  filesystem root ends in a slash.
- Validation inside the transaction is late. `applyOperations` creates the
  scratch folder and stages every file before it looks at any target. It then
  checks each target just before that target's own rename, so earlier operations
  are already applied when a later one is refused. Rollback restores them.
- `applyOperations` returns 0 for an empty operation list before it reads
  `scratchPrefix`. It refuses an unsupported `kind` only after it creates the
  scratch folder, which it then removes.
- Node's Windows rules differ from the POSIX results above. `path.win32` treats
  `\` as a separator, so `..\x` and `a\..\..\x` leave the root, and so does a
  `scratchPrefix` of `..\escape-`. It reports `C:\x`, `\x`, and
  `\\srv\share\x` as absolute. It does not report drive-relative paths as
  absolute: `C:`, `C:x`, `C:..\x`, and `D:x`.
- `path.win32.join` places all of these absolute and drive-relative forms below
  the root. `path.win32.resolve` does not. From the root `C:\proj`:

  | Path                          | `path.win32.resolve` gives     | Position        |
  | ----------------------------- | ------------------------------ | --------------- |
  | `C:\x`, `\x`, `\\srv\share\x` | That path, or `C:\x` for `\x`  | Outside         |
  | `C:x`                         | `C:\proj\x`                    | Inside          |
  | `C:..\x`                      | `C:\x`                         | Outside         |
  | `C:`                          | `C:\proj`                      | The root itself |
  | `D:x`, `D:..\x`, `D:`         | A path based on D's own folder | Outside         |

  The drive that matches the root gets the `C:` results. Every other drive gets
  the `D:` results, and a root on a network share (`\\srv\share\proj`) matches no
  drive. For a path on another drive, `path.win32.relative` returns an absolute
  path, not one that begins with `..`.
- `inspectPath` and `ensureParents` split only on `/`. On Windows, a path with
  backslashes would be checked as a single component, so a symlink in the middle
  of it would not be examined.
- `inspectPath` refuses a symlink at any component below the root, and
  `ensureParents` does the same for parents. `countMarkdownFiles` follows a
  symlink given as its folder. Its callers verify that folder first.
- No current caller builds an escaping path: targets are constants, packaged
  asset names, or folder names from `readdir`, and `createdPaths` is limited to
  a fixed list in `lib/ownership.js`. The request is defense in depth, not a fix
  for a known exploit.

## Known Unknowns

- Windows support is neither stated nor ruled out in `README.md`,
  `INSTALLER.md`, or the handwritten docs. The code and tests contain some
  Windows handling, such as `codexHookRoot` and skipped permission tests.
  Windows behavior above comes from `path.win32`, not from a Windows run. How
  Windows treats a joined name that contains a colon, such as `C:\proj\D:x`, was
  not tested.
- The package has no `exports` map, so outside code could import
  `lib/install-files.js`. No documentation presents it as a public API.

## Evidence

- `https://github.com/IDinsight/standards/issues/119`: request, acceptance
  criteria, and regression tests, saved in `Active Work.Request`.
- `lib/install-files.js`, `lib/installer.js`, `lib/uninstaller.js`,
  `lib/reset.js`, `lib/ownership.js`, `lib/cli.js`: behavior and callers.
- `test/installer.test.js`, `test/reset.test.js`, `test/uninstaller.test.js`,
  `test/cli.test.js`: coverage and baseline results.
- `runtime/lib/core.mjs`, `runtime/lib/invocation.mjs`: analogues.
- `INSTALLER.md`, `.standards/protocol/installation.md`: contract.
- `package.json`, `justfile`, `.github/workflows/ci.yml`,
  `.pre-commit-config.yaml`, `.prettierignore`, `.markdownlint-cli2.yaml`:
  commands, platforms, and checks.
