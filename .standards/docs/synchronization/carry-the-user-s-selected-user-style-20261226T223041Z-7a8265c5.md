<!-- STANDARDS
Artifact: SYNCHRONIZATION
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
-->

# Synchronization Record

`Cycle`: `carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5`
`Status`: `COMPLETE` `User Style`: `NONE`

## Assessed Inputs

- Issue 112 on `tz6/feature-adds` covers carrying an explicitly selected
  user style across handoffs. I compared `edbfdf23..f99ae924` and the
  working tree. The installation at `edbfdf23` immediately precedes the
  audit. On resumption the index and working tree were clean, including
  untracked and unmerged paths. Only separate tooling work deleted files.
  No feature path moved.
- The earlier assessment at `b60dad80` is preserved in record
  `a0cd022d9815`. Recovery changed the reader, discovery, record checks,
  tests, README, site and owner reports. The final reviewer assessed
  `c290d06f`. Only that report and the handoff changed in `f99ae924`.
  This record and legal state updates are separate from the deliverable.
- The brownfield `STANDARD` cycle uses `FULL_DELIVERABLE`. The handoff
  is `RESUME` from `REVIEWING_FINAL`. The stack is empty and obligations
  inactive. Pending cadence, baseline reconciliation, promotion and user
  blockers are `NONE`. Project references loaded `NONE`.
- Current Git objects follow. The cycle IDs, types, review kinds and
  active paths agree.

| Input | Git object |
| --- | --- |
| [Auditor context](../../CONTEXT.md) | `165445dbe909` |
| [Scope](../scope/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md) and [design](../specs/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md) | `419aaea76c2d`, `064b211e9ddc` |
| [Plan](../development/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md) and [verification](../verification/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md) | `d179bcd0fcc8`, `5c8e72014cd5` |
| [Implementation review](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/implementation.md) and [final review](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md) | `13fa02efbce1`, `c1a8694e5596` |
| [Documentation record](../documentation/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md) | `8d06c5ba4767` |
| `PROTOCOL.md` and `protocol/` | `d86bbbcd5d7d`, `4fd5a9897f9d` |
| `runtime/`, `skills/` including evals, `templates/` | `fd47d2592985`, `c177110d1fc2`, `37a5b7aca750` |
| `test/` including upgrade fixtures | `b21d9d5bc292` |
| `README.md` and `docs/` | `597839e7a34f`, `241b47a99395` |
| `package.json` and `pnpm-lock.yaml` | `cf030ebff3d4`, `aa9e9ce2141f` |
| `bin/`, `lib/`, `scripts/` | `a5d5a1d46f09`, `4690d04dba44`, `e08f6db6a001` |
| `INSTALLER.md` and `justfile` | `2783b0f5680f`, `57aa4975de40` |
| `docs/package.json`, `docs/astro.config.mjs`, `docs/scripts/` | `21e11b7e1e57`, `de43b55f4af9`, `53b593788e48` |

## Completion and Evidence References

All 24 current conditions match the design's **Acceptance Coverage**,
the plan, Tester's **Acceptance Evidence**, both reviews and Documenter's
**Documentation Work and Evidence**. `AC-007` is retired. E numbers refer
to the verification report linked above.

### Which assessments apply

- The request, scope, design and Auditor baseline still agree. The
  tooling and publishing changes in `e8c25b5c` and `6e481a0a` replaced
  Make with just and changed development dependencies. The newer checks
  used that setup. Node.js ≥22.12, the installer, its runtime dependency
  `@clack/prompts` 1.9.0 and the release script still support the audit's
  relevant conclusions. Separate publishing work is outside issue 112.
- DEV-001 through DEV-004 are done under the approved plan. Tester
  completed full `REVERIFY` with `AFTER_IMPLEMENTATION` cadence and no
  increment. E33–E39 replace the affected results from my first pass.
  E38 passed all 404 tests on `f13ed5e4` with the exact test edit committed
  at `6d94351a` (`test/runtime.test.js` at `96af7404b9fb`). Both
  suspended checks on wrapping now pass.
- Implementation review at `6d94351a` assessed that runtime and test tree.
  Only workflow records, state and six handwritten site pages changed
  afterward. Documenter rechecked the changed runtime and the final
  reviewer covered the assembled files at `c290d06f`, including those
  pages. Neither review has an open finding. The sole later dependency
  in verification and implementation review was `AC-022`, addressed below.

### Evidence retained for the current contract

- `AC-001`, `AC-002`, `AC-003`, `AC-004`, `AC-005`. The design's selection
  and lifecycle rules agree with **Saved Style Choice**, the two changed
  chapters and Developer's lock rule. E6 used the same names and instructions
  that still apply today. E29 covers terminal states. E35, E37 and
  my comparisons support read-only discovery. Help and Navigator leave
  the field alone. D-001 covers limited and pending choices.
- `AC-006`. E27, E29 and E37–E38 cover both field criteria. The readers
  separate comments and headings from actual values, preserve adjacent
  spaces when folding line breaks and reject malformed or repeated choices.
  I checked the
  [literal filename correction](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-001)
  against `withoutComments`, `blankFieldValues`, `wrappedValue` and
  `savedUserStyle`. The later header filter leaves state calls unchanged.
- `AC-008`, `AC-009`, `AC-010`, `AC-011`, `AC-012`. E23 still applies to
  the ordered decision table, both review kinds and absent versus damaged
  records. E35–E38 and the final review's two-client probe cover exact
  filenames, later offers, retained styles, locked and unlocked `NONE` and the
  [record restriction](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-002).
  `styleHandoff` checks the destination's record rules after existing
  choices and locks. A bar in the name can prevent a new offer even if
  the inventory still shows a selector. Conversation roles can use it.
- `AC-013`, `AC-014`, `AC-015`. All routes and modes use **Next-Role
  Invocation Options**. E6, E23 and E39 support the unchanged client,
  recovery, independent chat, review kind and option text. The damaged
  report test and my comparison confirm the no-choice behavior.
- `AC-016`, `AC-017`, `AC-018`, `AC-019`. The recipient rules, E6,
  E27 and E37 distinguish an explicit or edited sentence, its deletion
  and immediate continuation. E33–E35 and the
  [implementation finding](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/implementation.md#F-001)
  confirm the checker and ID tool ignore a saved name as evidence or an
  entry number. The real body references still count. D-002 covers the
  independent assessment exception.
- `AC-020`, `AC-021`. I compared the protocol, chapters, helper reference,
  nine skills, five record templates and two state templates. The old
  general ban is gone. E39 and my inspection of the evals confirm that Scoper
  31–32, Architect 20, Developer 74, Tester 45 and Documenter 14 cover
  offering, skipping, returning, locks, no choice and deletion.
- `AC-022`. The design assigns guidance to Documenter. Its latest checks
  and final review's **Documentation corrections** cover the current
  README, 16 edited pages and five unchanged pages. D-001 and D-002
  close below. I checked both the
  [resume guide correction](../documentation/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md#DOC-003)
  and the
  [final reassessment](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md#F-003).
  The examples in `guides/resuming-work.md` (`ce44577e9f`) explicitly
  preserve `tony` when repeating `alice` for Architect only. An unrestricted
  choice replaces it. The FAQ, reference and three role pages agree.
  The build and local link results for 54 pages apply to these sources.
- `AC-023`. The branch's installed protocol, chapters, runtime and skills
  still match `v0.15.2`. Only coordination, context and records changed in
  the installation. This cycle follows those installed rules.
- `AC-024`, `AC-025`. E36 and implementation review's **Existing projects**
  used `v0.15.2` and temporary `0.16.0` with the current upgrade inputs.
  The installer writes state only on first install. The release script
  compares state bytes and checks all seven upgraded fixtures. The six
  older fixtures still omit the field. E36 also covers an inactive
  installation and later selection. The four feature commits leave the
  version change to release-please.

### Reconciliation checks

From the repository root on macOS arm64 with Node.js 23.10.0 at
`f99ae924`. These checks exited 0 except for the initial comparison
described below.

- `git status --porcelain=v1 -uall`, `git log`, `git diff --name-status -M`,
  `git diff --check` and `git ls-tree` established the range and later
  changes. I used Command Line Tools Git after the system wrapper warned
  about its optional cache. `node .standards/bin/check.mjs` passed.
- Inline `node --input-type=module -e` comparisons checked provenance,
  inventory, all 26 plan identities, 22 page hashes and nine eval files.
  `git hash-object --no-filters` matched 519 tracked files to HEAD,
  including 214 installed files compared with the tag. I excluded user
  styles, project references, this record and state from that count.
  The index matched HEAD. I repeated the comparison before completion.
- My first history comparison exited 1 because it expected today's
  `BlockedOn` throughout recovery. I checked the temporary DEV-002
  question at `04aaaf04` and its clearance at `9077f43e` separately.
  The remaining active inputs matched across all 17 recovery revisions.
  The final review returned to Synchronizer with an empty stack.
- Inline Node checks replayed 10 valid and 18 invalid recovery fixture
  variations with LF and BOM plus CRLF. A temporary installation returned
  all 46 expected decisions for Codex and Claude across 23 cases, including
  literal names, overlapping files, spaces, barred names and locks.
  Discovery preserved state. With no selection, all 18 role and client
  outputs matched the installed version after removing only `handoff`.
  The source checker also found no problems in normal or stop-hook mode.
- I checked the built HTML for the corrected examples, the README target,
  five links to the new section and ten generated downloads against their
  sources. The two runs below passed 281 and 27 tests respectively.

```sh
node --test --test-reporter=dot test/state.test.js test/invocation.test.js \
  test/runtime.test.js test/protocol.test.js test/docs-versions.test.js
node --test --test-reporter=spec test/review.test.js test/completion.test.js
```

## Discrepancies and Dispositions

### D-001 — Which style a new cycle saves

`Status`: `RESOLVED` `Owner`: `DOCUMENTER` `FailureType`: `DOCUMENTATION`

- `AC-022` depends on `AC-001`, `AC-004` and `AC-005`. Under
  `docs/src/content/docs/`, `guides/starting-a-cycle.md` (`cf759dcd23bc`)
  originally included even a style limited to one role. Conversely,
  `reference/runtime-files.md` (`d4c07b87b8a1`) excluded a choice made
  earlier in the same chat. Both could predict the wrong next offer.
- I checked
  [Documenter's correction](../documentation/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md#DOC-001)
  and final review against the revised starting guide (`61c47f5549`),
  cancellation guide (`141ca99b7c`), runtime reference (`6bd42cbd26`)
  and `guides/updating-documentation.md` (`480fc6dff0`). They now match
  **Lifecycle of the field** and `protocol/user-decisions.md` lines
  33–39 and 120–138. The latest open choice counts, including a pending
  request or an earlier choice in that chat while no cycle was active.
  The standalone `concise` example stays with Documenter. The previous
  cycle supplies no default.

### D-002 — When two roles still need a handoff

`Status`: `RESOLVED` `Owner`: `DOCUMENTER` `FailureType`: `DOCUMENTATION`

- For `AC-022`, the runtime reference (`d4c07b87b8a1`, lines 287–291)
  said invoking two roles together always omitted the message. That
  overstated `AC-019` and omitted independent chat directions under
  `AC-014`.
- I checked
  [Documenter's correction](../documentation/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md#DOC-002)
  and final review against README principle 7 (`597839e7a3`), the starting
  guide and the runtime reference lines 320–329. They agree with
  `PROTOCOL.md` lines 835–841, 946–952 and 993–999. A joint request omits
  the message only when the second role can start immediately, as in
  the Auditor and Scoper sample. Tester cannot assess Developer's work in
  the implementation chat. Required independent assessments still get
  separate chat directions and the usual style decision.

## Limitations and Remaining Work

No open discrepancy, acceptance dependency or user blocker remains.
I reused Tester's full suite and tagged upgrade and Documenter's build
and layout checks on matching inputs. I did not rerun the registry case.
External links and archived versions were unchanged and untested here.

E6 sampled one model once per case. In the deletion case the model printed
unselected files, so that sample supports only that it did not apply the
style. The current contract requires rules, helper results, examples and
eval definitions. It excludes paid evals and does not measure how reliably
agents follow the instructions. Some edge cases rely on recorded probes.

## Resume and Synchronization Conclusion

Ready for user sign-off. Both discrepancies are resolved and all applicable
full gates pass for the current files. Recovery requires no further return.
Move to `AWAITING_USER_SIGNOFF` and preserve the active cycle. The user can
sign off, request rework or cancel. Recheck freshness before acceptance.
