<!-- STANDARDS
Artifact: DOCUMENTATION
Cycle: add-project-memory-and-raise-the-20261230T212409Z-217aec9f
-->

# Documentation Record

`Cycle`: `add-project-memory-and-raise-the-20261230T212409Z-217aec9f` `Status`:
`COMPLETE` `Collaboration`: `AUTONOMOUS` `Target`: `ACTIVE_CHANGE`
`Target Detail`: `active cycle` `User Style`: `tony`

## Assessed Inputs and Boundary

The comparison range is `f9ca74e2..9e05652c` on `tz6/feature-adds`. `f9ca74e2`
is the merge base with `main`, and `9e05652c` is the implementation that passed
review. No source, skill, protocol, template or test file has an uncommitted
change. The only uncommitted files are this record, the documentation listed
below and, at handoff, `.standards/STATE.md`.

| Input                                                                         | SHA-256 prefix |
| ----------------------------------------------------------------------------- | -------------- |
| Scope, `.standards/docs/scope/<cycle ID>.md`                                  | `5e97a93a5362` |
| Design, `.standards/docs/specs/<cycle ID>.md`                                 | `c2a2e574dfc0` |
| Development plan, `.standards/docs/development/<cycle ID>.md`                 | `a07441f507ba` |
| Verification report, `.standards/docs/verification/<cycle ID>.md`             | `38526660224e` |
| Implementation review, `.standards/docs/reviews/<cycle ID>/implementation.md` | `3c32afe804a4` |
| Project context, `.standards/CONTEXT.md`                                      | `0035c39fcad8` |
| User style, `.standards/user-styles/documenter/tony.md`                       | `e93537bf4a93` |

- **Behavior read at `9e05652c`:** `PROTOCOL.md`, `protocol/installation.md`,
  `protocol/user-decisions.md`, `runtime/memory.mjs`,
  `runtime/project-memory.md`, `runtime/lib/invocation.mjs`, `lib/cli.js`,
  `lib/installer.js`, `lib/uninstaller.js`, and the Navigator, Auditor,
  Developer, Reviewer and Synchronizer skills.
- **Generated pages:** `docs/scripts/sync-reference.mjs` builds the protocol,
  installer, template and report pages from their sources. Git ignores them, and
  they were not edited by hand.
- **Editing boundary:** handwritten documentation only. `CHANGELOG.md` belongs
  to release-please. The two eval reports are dated results of earlier versions.
  The installed copies in `.claude/` and `.agents/`, and everything in
  `.standards/` except this cycle's state and records, stay as they are.
- **Styles:** `styles/universal.md` and the user style `tony`, which the user
  selected in the invocation.
- **Project references:** `NONE`.

## Documentation Work and Evidence

### Part 1 — Project memory

| Audience and need                                        | Saved outcome                                                                                                                                                                 | AC references      |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| Users who want to know what project memory is and use it | New guide `guides/project-memory.md`, in the sidebar: storage, format, adding, the draft, how agents check entries, Git, cancellation, reset and uninstall                    | `AC-031`           |
| Users with decisions in existing files                   | Section **Save decisions from existing files** in the guide, and a step in `guides/existing-project.md`                                                                       | `AC-043`           |
| Navigator users                                          | `roles/navigator.md` has `CATCH_UP` and the new write boundary                                                                                                                | `AC-031`, `AC-032` |
| Readers of pages that said Navigator never writes        | Corrected in `README.md`, `faq.md`, `index.md`, `getting-started/introduction.md`, `roles/overview.md`, `concepts/ownership.md` and `concepts/human-decisions.md`             | `AC-032`           |
| Users who cancel, reset, upgrade or uninstall            | `README.md`, `INSTALLER.md`, `getting-started/installation.md`, `guides/cancelling-and-new-cycles.md`, `guides/overview.md`, `faq.md` and `reference/runtime-files.md`        | `AC-031`, `AC-032` |
| Users who decide at sign-off                             | The draft is in `concepts/human-decisions.md`, `getting-started/first-workflow.md`, `guides/finishing-after-implementation-review.md` and the Reviewer and Synchronizer pages | `AC-031`, `AC-032` |
| Users of Auditor and Developer                           | `roles/auditor.md` and `roles/developer.md` describe the check of the entries                                                                                                 | `AC-031`           |
| Readers who look up a term, a tool or a file             | `reference/glossary.md`, `reference/runtime-files.md`, `reference/artifact-templates.md` and `contributing/repository-structure.md`                                           | `AC-031`, `AC-032` |

The behavior behind these pages has passing evidence in the verification report
and the implementation review. The guide describes it for these conditions, and
their owners hold the evidence:

- storage and format: `AC-001`, `AC-003`, `AC-004`, `AC-005` and `AC-041`;
- the draft and the finished entry: `AC-006`, `AC-007`, `AC-008`, `AC-009` and
  `AC-010`;
- adding on request: `AC-011`, `AC-012`, `AC-013` and `AC-014`;
- checking entries: `AC-015`, `AC-016`, `AC-017`, `AC-018`, `AC-019` and
  `AC-020`;
- `CATCH_UP`: `AC-021` and `AC-022`;
- installation, cancellation, reset and uninstall: `AC-023`, `AC-024`, `AC-025`,
  `AC-026` and `AC-027`;
- memory from existing files: `AC-044`, `AC-045`, `AC-046`, `AC-047`, `AC-048`
  and `AC-049`.

`AC-028`, `AC-029`, `AC-030` and `AC-042` cover tests and the live trial.
They need no documentation on the site. `AC-002` is retired.

### Part 2 — Discovery read limit

`reference/runtime-files.md` has a **File size limit** section. It says that the
4 MiB limit applies to the check, to `id next`, and to the discovery tool, and
what happens with a larger file. This covers `AC-038`.

`AC-033`, `AC-034`, `AC-035`, `AC-036` and `AC-037` need no other page.
`runtime/schemas/invocation-metadata.md` already states the limit for `AC-037`,
and that file belongs to Developer. A search of the protocol, skills, runtime,
templates and handwritten pages found no remaining statement of a 2 MiB limit.

### Both parts

`AC-039` holds for this work, because no installed copy was edited. For
`AC-040`, the checks below cover the documentation changes. The technical
criteria in the design's **Technical Acceptance Criteria** section describe
code, skill text and tests. They add no documentation need beyond the conditions
above.

### Pages assessed without a change

These pages do not contradict the new behavior: `guides/new-project.md`,
`guides/starting-a-cycle.md`, `guides/updating-documentation.md`,
`guides/resuming-work.md`, `guides/working-with-developer.md`,
`guides/writing-user-styles.md`, `guides/revising-scope-or-design.md`,
`guides/review-findings.md`, `concepts/project-modes.md`,
`concepts/states-and-handoffs.md`, `concepts/recovery.md`,
`concepts/acceptance-traceability.md`, the Scoper, Architect, Tester and
Documenter pages, `contributing/documentation.md`,
`contributing/local-development.md`, `roadmap.md`, `need-help.md` and
`SECURITY.md`.

### Saved content

Paths without a prefix are in `docs/src/content/docs/`.

| File                                              | SHA-256 prefix |
| ------------------------------------------------- | -------------- |
| `INSTALLER.md`                                    | `064c745f592d` |
| `README.md`                                       | `7f1907960480` |
| `docs/astro.config.mjs`                           | `3e54bce6c016` |
| `concepts/human-decisions.md`                     | `f585a541ba08` |
| `concepts/ownership.md`                           | `8b215f322cd7` |
| `contributing/repository-structure.md`            | `6eb520c89a76` |
| `faq.md`                                          | `de9d386d3c80` |
| `getting-started/first-workflow.md`               | `bcad810860d7` |
| `getting-started/installation.md`                 | `43e9833b5b77` |
| `getting-started/introduction.md`                 | `1f5d4e2ecbc8` |
| `guides/cancelling-and-new-cycles.md`             | `4514c2c70968` |
| `guides/existing-project.md`                      | `35a2946e6b78` |
| `guides/finishing-after-implementation-review.md` | `74796578f7ca` |
| `guides/overview.md`                              | `6022dc17e030` |
| `guides/project-memory.md`                        | `464cc58316e8` |
| `index.md`                                        | `48f3c8623998` |
| `reference/artifact-templates.md`                 | `13483b152a60` |
| `reference/glossary.md`                           | `b318f01ef2a2` |
| `reference/runtime-files.md`                      | `9bd4cdaa80e5` |
| `roles/auditor.md`                                | `6098544a1822` |
| `roles/developer.md`                              | `5edd1e186e2c` |
| `roles/navigator.md`                              | `916ae5d946ba` |
| `roles/overview.md`                               | `71277bcc7302` |
| `roles/reviewer.md`                               | `2afc00f5cd3b` |
| `roles/synchronizer.md`                           | `e635fb3cc984` |

## Checks and Applicability

All commands ran in the repository root on macOS with Node.js 23.10.0, against
the saved content above, unless a line says otherwise.

| Check                                                                                 | Result                                                                                                       |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `pnpm run docs:build`                                                                 | Exit 0, 55 pages                                                                                             |
| `pnpm run docs:check-links`                                                           | Exit 0, local links and fragments in 55 pages                                                                |
| `prettier --check "**/*.md" docs/astro.config.mjs`                                    | Exit 1, only for the generated, Git-ignored reference pages. The saved files above pass                      |
| `markdownlint-cli2`                                                                   | Exit 0                                                                                                       |
| `pnpm exec eslint .`                                                                  | Exit 0                                                                                                       |
| `EVAL_ENV_FILE=/dev/null pnpm test`                                                   | Exit 1: 426 of 427 passed. `test/packed-install.test.js` failed because the sandbox blocked the npm registry |
| `EVAL_ENV_FILE=/dev/null node test/packed-install.test.js`, with the registry allowed | Exit 0                                                                                                       |

Trials in temporary projects installed from this source, outside the repository:

- **Memory tool:** `memory.mjs new` with no active cycle created two notes with
  the same title, the second with `-2`. `--note` created a third. The first run
  also created `standards-memory/README.md`.
- **Reset and uninstall:** with one file in `.standards/docs/`, both previews
  printed the warning about unsaved memory once. Uninstall printed the folder's
  location and the text for `AGENTS.md` and `CLAUDE.md`. It kept all four files
  in `standards-memory/`. With nothing to reset, reset printed no warning.
- **Project mode:** a project with only a `standards-memory/` directory
  installed as `GREENFIELD`. One with a file of that name installed as
  `BROWNFIELD`.
- **Discovery limit:** with `STATE.md` at 4,194,304 bytes, discovery read it. At
  4,194,305 bytes it reported
  `.standards/STATE.md exceeds the 4 MiB discovery limit`.

Inspection of the built site in the browser:

- The guide, `CATCH_UP` and **File size limit** rendered correctly at desktop
  width, and the guide is in the sidebar.
- At 375 pixels, 13 changed or related pages had no horizontal overflow. The
  draft table was also inspected at that width.

A repeated search for statements that Navigator never writes, and for lists of
what reset and uninstall keep, found no remaining contradiction on the
handwritten pages, `README.md` or `INSTALLER.md`.

**Limits:** these checks do not show that agents follow the described behavior.
That evidence is in the verification report. The trials of the draft, the check
of entries and memory from files were not repeated here. The versioned site
build (`just docs-versions`) was not run, because this work does not change the
version menu or the pages of a released version.

## Discrepancies, Dependencies, and Remaining Work

`NONE`.

## Resume and Conclusion

- **Next action:** final Reviewer assesses the deliverable in a separate chat.
  If any input above changes, compare it with the recorded identities first.
- **Blocking question:** `NONE`.
- **Conclusion:** the `ACTIVE_CHANGE` target and the full Documenter gate are
  complete. `AC-031`, `AC-032`, `AC-038` and `AC-043` have checked documentation
  evidence. This does not complete the cycle or replace final review.
