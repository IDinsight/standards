<!-- STANDARDS
Artifact: SYNCHRONIZATION
Cycle: enforce-project-root-containment-across-20270101T211648Z-787defbd
-->

# Synchronization Record

`Cycle`: `enforce-project-root-containment-across-20270101T211648Z-787defbd`
`Status`: `COMPLETE` `User Style`: `NONE`

## Assessed Inputs

The saved issue 119 request has been stable since `9fb6c007`. Its parent
`ded78485` installed the framework on `tz6/feature-adds` and matches the
clean pre-cycle baseline in the audit. I compared that parent through
`8e09adcc` and the index and working tree. No staged edits, moves or
deletions. On entry the only unstaged change was the final handoff
(`.standards/STATE.md` from `bebef165` to `faf27dd6`). The untracked final
review below is part of the evidence. This record, later coordination
changes and project memory are outside the deliverable comparison.

BROWNFIELD, STANDARD, FULL_DELIVERABLE. Forward from REVIEWING_FINAL.
Recovery and outstanding obligations are inactive. Baseline reconciliation,
pending cadence and blockers are NONE. Project references loaded were NONE.

Git object prefixes below identify the working files. In the paths,
`<cycle>` denotes the ID above. All cycle records have matching provenance,
including both review kinds. The three paths in Active Work agree.

| Input | Git object |
| --- | --- |
| `.standards/CONTEXT.md` | `eb7137c9` |
| `.standards/docs/<folder>/<cycle>.md` | scope `d6135114`, specs `0f29d12a`, development `31107191`, verification `610a270d`, documentation `48ead20f` |
| `.standards/docs/reviews/<cycle>/` | implementation.md `1a78c750` (IMPLEMENTATION), final-deliverable.md `2b3605d9` (FINAL_DELIVERABLE) |
| `lib/` tree `0ca26ad8` | install-files.js `aafda67e`, installer.js `dcf5a20f`, reset.js `dab4b452`, uninstaller.js `51fc41da` |
| `test/` tree `40d9da4b` | installer.test.js `fcdc981d`, uninstaller.test.js `20afa4a4` |
| `INSTALLER.md` | `0e09b151` |
| Unchanged execution inputs | package.json `afda1996`, pnpm-lock.yaml `427116fc`, .github/workflows/ci.yml `fb939e2e`, docs/scripts/sync-reference.mjs `96b74445` |

## Completion and Evidence References

The audit describes the unchecked joins and late transaction checks at
`ded78485`. Its corrections at `68d95826` preceded scope. The scope and
design at `0b5d1cf4` still cover the same 24 conditions, none retired.
The plan approval question cleared at `3c141cb1`. DEV-001 through DEV-003
are DONE, AFTER_IMPLEMENTATION, with no increment. The plan, FULL
reverification (target NONE), both reviews and the active-change
documentation record are COMPLETE for the inputs above.

I compared the design's Technical Acceptance Criteria with Verification's
Acceptance Evidence, the implementation review table and final review's
Evidence by condition. The following checks explain why they still apply.

- **Project paths (AC-001, AC-002, AC-003, AC-007).** The shared check
  rejects rooted input and parent segments before resolving, then requires
  a strict descendant. Installer tests 245–291 and uninstaller tests
  324–363, 403–445 cover the root, traversal and alternate base spellings.
- **Components (AC-004, AC-005, AC-006, AC-009).** The direct tests and
  both reviews' platform checks exercise the same export. Its ordered
  components feed both link inspection and parent creation. POSIX literal
  backslashes survive and Windows separators expose each parent.
- **Filesystem access (AC-008, AC-010, AC-011, AC-014).** I traced the
  seven project helpers and their callers. Checks precede lookup and the
  CLI preserves the diagnostic. Listings supply individual child names.
  Counts skip links. Only the unrelated skill marker and memory probes
  inspect a linked leaf without opening it. Direct planner reads outside
  these helpers concern the root itself or package assets. The nested
  traversal test checks refusal and the outside file's contents.
- **Data and Control Flow (AC-012, AC-013, AC-014).** In
  `lib/install-files.js:209–231` the prefix and all targets pass validation
  before the link walk and `mkdtemp`. The checked single name places stages
  and backups under a direct child of the root. The trace below distinguishes
  early rejection from successful rollback.
- **Application and recovery (AC-015, AC-016, AC-017, AC-018).** The
  packed test separates consumer and project. Checked destinations and
  new parents still work with external sources. The planners retain
  ownership, preview and ordering checks. Install and upgrade queue the
  protocol last and uninstall removes the runtime last. The existing
  permission and link tests, both rollback cases and the failed restore
  check cover reinspection, reverse undo and retention of the original
  bytes and path mapping when undo fails.
- **Editing boundary (AC-019).** Only state, Auditor context and cycle
  records differ under the installation. Runtime, skills, hooks, settings,
  AGENTS.md and CLAUDE.md match baseline. The CLI, ownership allowlist,
  fixtures, package assets and test discovery also remain unchanged.
- **Regression coverage (AC-020, AC-021, AC-022, AC-023).** The two test
  diffs add 12 cases within Tester's recorded budget and preserve all
  existing assertions. First install exercises nested creation. In
  `test/uninstaller.test.js:315–363` a replacement and a nested write
  precede removal of `../proj-sibling/saved.txt`. Separate snapshots cover
  the whole project and both sibling files. Backdated times on the two
  directories and their parent detect temporary changes even after cleanup.
- **Written contract (AC-024).** Documenter's Project Containment evidence
  and final review close the only later dependency. `INSTALLER.md:39–66`
  covers all four workflows, refusal before mutation and external sources.
  An absolute `--project` still selects the root. The README, installation
  guide and managed instructions remain consistent. The generated page
  (`a53fd578`) and download match. The generator, Astro configuration and
  link checker are unchanged, so the recorded 55-page build and link
  results still apply.

### Recovery and evidence reuse

[The implementation finding](../reviews/enforce-project-root-containment-across-20270101T211648Z-787defbd/implementation.md#F-001)
affected AC-008, AC-010 and AC-012. The check in `8bcf770b` rejects NUL
before a missing parent can hide the invalid leaf. The new removal test
failed on the earlier helper and now preserves the first file. Full
reverification at `7af20238` replaced the pass on `0a6e0b6f`. Reviewer
resolved the finding at `86311272` and rechecked it in final review.
The earlier frame ended on the return from Testing.

Tester recorded 107/107 across the five required suites on Node 23.10.0
and 106/106 without packaging on 22.14.0. Both reviews recorded 439/439
in single runs with the new test. The library and test trees match
`7af20238`. Only the written contract changed outside workflow files
after that point. Final review assessed that exact edit and the assembled
work at `8e09adcc`. No finding, dependency or subsequent product change
invalidates either assessment.

### Reconciliation checks

From the repository root on macOS arm64 with Node 23.10.0 and pnpm
10.34.5, the following checks exited 0.

- `git log`, `git rev-parse`, `git status`, `git ls-files`,
  `git diff --name-status -M`, `git diff --check` and `git hash-object`
  established the comparison above. I used Command Line Tools Git after a
  wrapper cache warning. Ignored Finder files predate the cycle.
  A read-only Node comparison confirmed the paths, provenance and current
  ID sets in scope, design, verification, documentation and both reviews.
- I replayed the implementation review's **Before lookup** command.
  No filesystem calls occurred for 56 helper refusals, 72 invalid batches
  or eight bad prefixes. The valid control reached `lstat`.
- `cmp INSTALLER.md docs/public/reference/INSTALLER.md` and a Node comparison
  of the generated body after its nine header lines with the source minus
  its title matched. `pnpm exec prettier --check INSTALLER.md`,
  `pnpm exec markdownlint-cli2` and `node .standards/bin/check.mjs` passed.
- The focused rerun below passed 14/14 without skips, including the sibling,
  NUL and retained backup cases.

An earlier handoff check exited 1 because I repeated a finding ID in
the link label. I kept the qualified reference in the link destination
and removed the duplicate ID before retrying. State stayed unchanged
until the check passed.

```sh
node --test --test-name-pattern='Windows|POSIX paths|nested parent traversal|'\
'empty file target|target the project root|similarly named sibling|'\
'a NUL in a removal|transaction prefix|transaction restores|'\
'transaction rolls back|incomplete rollback' \
  test/installer.test.js test/uninstaller.test.js
```

## Discrepancies and Dispositions

`NONE`.

## Limitations and Remaining Work

No required check, owner action or blocking question remains. Windows
evidence uses Node path rules on macOS as scoped. Native Windows I/O,
concurrent link swaps and the full Linux CI matrix were outside these
checks. I relied on the matching suite and site evidence for the full runs.
The temporary author scripts and hidden session history are unavailable.
The saved tests, independent review commands and current file comparisons
support the conclusion without them.

## Resume and Synchronization Conclusion

Ready for user sign-off. The full Synchronizer gate and FULL_DELIVERABLE
requirements hold. No recovery return is due. The next state is
`AWAITING_USER_SIGNOFF` in `.standards/STATE.md`. Recheck these inputs at
sign-off and route any invalidated assessment to its owner. User acceptance
is pending.
