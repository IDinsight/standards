<!-- STANDARDS
Artifact: DOCUMENTATION
Cycle: enforce-project-root-containment-across-20270101T211648Z-787defbd
-->

# Documentation Record

`Cycle`: `enforce-project-root-containment-across-20270101T211648Z-787defbd`
`Status`: `COMPLETE` `Collaboration`: `AUTONOMOUS` `Target`: `ACTIVE_CHANGE`
`Target Detail`:
`enforce-project-root-containment-across-20270101T211648Z-787defbd`
`User Style`: `tony`

## Assessed Inputs and Boundary

- STANDARD, BROWNFIELD, FULL_DELIVERABLE. Entry was a FORWARD handoff from
  implementation review, with no recovery frame, obligation or blocking
  question. The checkout was `86311272` on `tz6/feature-adds` with no
  uncommitted changes.
- Comparison range: `ded78485`, which installed the framework just before the
  cycle, through `86311272`. Outside `.standards/`, the cycle changed only the
  four `lib/` files and two test files listed below.
- Records, as the first eight characters of `git hash-object`. In
  `.standards/docs/<folder>/<cycle>.md`: `scope` `d6135114`, `specs`
  `0f29d12a`, `development` `31107191` and `verification` `610a270d`.
  `reviews/<cycle>/implementation.md` is `1a78c750`. `.standards/CONTEXT.md` is
  `eb7137c9`.
- Behavior: `lib/install-files.js` `aafda67e`, `lib/installer.js` `dcf5a20f`,
  `lib/reset.js` `dab4b452`, `lib/uninstaller.js` `51fc41da`, `lib/cli.js`
  `62c12252`, `test/installer.test.js` `fcdc981d` and
  `test/uninstaller.test.js` `20afa4a4`. These match the content that Tester and
  Reviewer assessed.
- Editing boundary: source documentation only. The installed copies stay
  unchanged, except for this cycle's state and records.
- Styles loaded: `styles/universal.md` `19cc923e` and the user style `tony`
  `fe0837c6`. No technology style applies. Project references loaded: `NONE`.
- `standards-memory/` does not exist, so no recorded decision applies.

## Documentation Work and Evidence

### `INSTALLER.md`, section Project Containment

- **Audience and need:** people and agents who change the installer, and readers
  of the published Installer Contract page. The file had rules for symlinks,
  ownership and recovery, but none for paths outside the project.
- **Saved outcome:** new section before **Installer File Preservation**. The
  file changed from `5c18e4e6` to `0e09b151`. Nothing else in it changed.
- **AC-024:** the three required statements are in the section.
  - Install, upgrade, reset and uninstall act only inside the project directory:
    opening paragraph.
  - An invalid path is refused before any change: the bullets that begin "Check
    a path before reading" and "Before the first change".
  - Framework assets may come from outside the project: closing paragraph.

The section also states rules from the other conditions, so that later changes
to the installer are held to them. Each was compared with the code and then
observed in the contract check below.

| Conditions | Statement in the section | Behavior it describes |
| --- | --- | --- |
| AC-001, AC-002, AC-003 | Accepted and refused paths, including refusal of an absolute path or `..` that would end inside | `lib/install-files.js:28–50` |
| AC-004, AC-006, AC-009 | Path rules of the platform, and the additions under Windows rules | `lib/install-files.js:29–38`, `:47` |
| AC-005, AC-007, AC-017 | Symlinks below the root, and a root that is a symlink | `lib/install-files.js:58–81`, `:163–180` |
| AC-008 | Contents of the error | `lib/install-files.js:5–14`, `:25–26` |
| AC-010, AC-011 | Shared functions, and no direct `node:fs` call on a joined project path | `lib/install-files.js:83–199`. A search of `lib/` found direct calls only for package assets, the root itself and its selection. |
| AC-012, AC-014 | Every path checked before the first change | `lib/install-files.js:209–219` |
| AC-013 | Transaction folder and its prefix | `lib/install-files.js:39`, `:213`, `:219` |
| AC-015, AC-016 | External assets, with a checked destination | `lib/installer.js:16–19`, `:279–299` |

No documentation is needed for AC-018 (existing commands still work), AC-019
(installed copies unchanged) or AC-020, AC-021, AC-022 and AC-023 (regression
tests). Tester and implementation Reviewer hold their evidence.

### Documents left unchanged

| Document | Reason |
| --- | --- |
| `docs/src/content/docs/reference/installer.md` | Generated from `INSTALLER.md` and ignored by Git. Regenerated locally. |
| `protocol/installation.md` `cefd1515` | Names `INSTALLER.md` as the full contract. Its reset rules on symlinks and backups are still correct. |
| `docs/src/content/docs/getting-started/installation.md` `30cf63aa`, `docs/src/content/docs/reference/runtime-files.md` `54275f86`, `docs/src/content/docs/faq.md` `818794fd`, `README.md` `3a09aa28` | Commands, options, previews and results did not change. No user input can supply one of the refused paths, and the pages that state installer rules link to the contract. |
| `docs/src/content/docs/contributing/repository-structure.md` `3f971104`, `docs/src/content/docs/contributing/local-development.md` `37c4bf58` | File locations and test commands did not change. Their descriptions of `INSTALLER.md` and the installer tests are still correct. |
| `SECURITY.md` `548f13c7` | Covers how to report a vulnerability only. |
| `CHANGELOG.md` | Written by release-please. |
| Comments in the four `lib/` files | Read against the code. They are accurate. |

## Checks and Applicability

All ran from the repository root on 2027-01-01 UTC, on macOS arm64 with Node.js
23.10.0, for `INSTALLER.md` at `0e09b151`.

- **Contract check**, exit 0. A temporary Node script, not kept in the
  repository, imported the real modules and worked in a new temporary folder:
  - Eight refused paths (empty, two absolute, `.`, `./`, two with `..`, one with
    NUL) went through the seven project helpers, and through batches of each
    operation kind before and after a valid write. Every error showed the path,
    the reason and the expected kind of path.
  - Writes and removals at or through a symlink were refused, and so were seven
    invalid prefixes. After all refusals, no transaction folder had been
    created, and names, contents and modification times were the same in the
    project and in a sibling folder whose name starts with the project's name.
  - Six Windows spellings were refused under `path.win32`.
  - A change through a symlinked root succeeded, and its transaction folder was
    directly in that root.
  - `bin/standards.js` installed, reinstalled, reset and uninstalled a project
    in the temporary folder, with the package assets in this repository. The
    sibling folder did not change.
- **Formatting and lint:** `pnpm exec prettier --check INSTALLER.md` and
  `git diff --check` passed. `pnpm exec markdownlint-cli2` reported 0 issues in
  386 files, including this record.
- **Site:** `pnpm run docs:sync-reference`, then `astro build` from `docs/` with
  `--outDir` set to a temporary folder, exit 0 with 55 pages. The link checker
  ran from a copy next to that output, because it reads `../dist`. It checked
  links and fragments in 55 pages, exit 0. The built Installer Contract page has
  the new heading, its table of contents entry and the full text. An earlier
  attempt to build a copy of the repository failed because its `node_modules`
  was a symlink. That was a fault of the setup, not of the content.
- **Tests:** `test/release.test.js` and `test/packed-install.test.js` passed, 7
  of 7. No product or test file changed, so the full suite results in the
  verification report and the implementation review still apply.
- **Limits:** no run on Windows. The section describes Windows path rules and
  does not claim Windows support. The site was checked as built HTML, not in a
  browser.
- **Workflow check:** `node .standards/bin/check.mjs` passed on entry and after
  this record was saved.

## Discrepancies, Dependencies, and Remaining Work

`NONE`. No difference was found between the documented rules and the observed
behavior. The pending dependency on AC-024 in the verification report and the
implementation review is met by the section above. Those owners' records are
unchanged.

## Resume and Conclusion

- Blocking question: `NONE`. Pending edit: `NONE`.
- The target and the full Documenter gate are complete. AC-024 has checked
  evidence, and every other current condition has a disposition above.
- Next: final review (`FINAL_DELIVERABLE`) in a separate chat, then
  synchronization. Neither has started.
- On resumption, compare `INSTALLER.md` with `0e09b151` and the `lib/` files
  with the hashes above. A change to either requires the contract check again.
