<!-- STANDARDS
Artifact: SYNCHRONIZATION
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
-->

# Synchronization Record

`Cycle`: `carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5`
`Status`: `BLOCKED` `User Style`: `NONE`

## Assessed Inputs

- Issue 112 on `tz6/feature-adds` covers carrying a selected user style across
  handoffs. The branch installation at `edbfdf23` precedes the audit. I used
  `edbfdf23..b60dad80` and the working tree. At entry there were no staged,
  unstaged, unmerged or untracked changes. The only deletions belonged to
  separate tooling work. No file moved.
- The final reviewer assessed `b3834cac`. The only later commit, `b60dad80`,
  added that report and updated the handoff. This record and the next legal
  state update are separate from the deliverable.
- At entry the brownfield `STANDARD` cycle had a `FULL_DELIVERABLE` forward
  handoff from `REVIEWING_FINAL`. Recovery and outstanding obligations were
  inactive. Pending cadence, promotion, baseline reconciliation and user
  blockers were `NONE`. Project references loaded `NONE`.
- Git identities at entry are listed below. Paths under `.standards/docs/` use
  this cycle's ID. The types, IDs, review kinds and active paths agree.

| Input | Git object |
| --- | --- |
| [Auditor context](../../CONTEXT.md) | `165445dbe909` |
| [Scope](../scope/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md) and [design](../specs/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md) | `419aaea76c2d`, `064b211e9ddc` |
| [Plan](../development/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md) and [verification](../verification/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md) | `605f676d4f80`, `e1c221d595ec` |
| [Implementation review](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/implementation.md) and [final review](../reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md) | `a7673b171e88`, `e24dd2c36a23` |
| [Documentation record](../documentation/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md) | `aff3779e0e30` |
| `PROTOCOL.md` and `protocol/` | `d86bbbcd5d7d`, `4fd5a9897f9d` |
| `runtime/`, `skills/` including evals, `templates/` | `55467e6be730`, `c177110d1fc2`, `37a5b7aca750` |
| `test/` including upgrade fixtures | `cdda1e4ffa78` |
| `README.md` and `docs/` | `979d22d10ccd`, `5dcadf57c00d` |
| `package.json` and `pnpm-lock.yaml` | `cf030ebff3d4`, `aa9e9ce2141f` |
| `bin/`, `lib/`, `scripts/` | `a5d5a1d46f09`, `4690d04dba44`, `e08f6db6a001` |

## Completion and Evidence References

The design's **Acceptance Coverage**, Tester's **Acceptance Evidence**, both
reviews and the documentation record cover the same 24 current scope IDs.
`AC-007` is retired. The four plan steps are done. Tester completed full
verification after implementation, with no increment pending. Neither review
lists an open finding. E numbers below refer to the verification report, R
numbers to implementation review and F numbers to final review.

- `AC-001`, `AC-002`, `AC-003`, `AC-004`, `AC-005`. The design's selection and
  lifecycle rules match **Saved Style Choice** and the source chapters. E6
  samples selection, clearing under a lock, deletion and a limited selection.
  E3 and R1 establish read-only discovery. E2 and F2 cover terminal state.
  Standalone Documenter treatment rests on the written rule.
- `AC-006`. Both state criteria still apply to `savedUserStyle`, its shared
  helpers and both templates. E2, R1 and the checks below cover missing,
  wrapped, repeated, invalid and inactive values. A label inside a comment or
  another field value leaves the choice unchanged.
- `AC-008`, `AC-009`, `AC-010`, `AC-011`, `AC-012`. E3, R1 and F2 cover the
  design's ordered handoff table, exact filenames with overlapping selectors,
  the current review kind, saved and locked styles, and absent versus damaged
  records. The current helper still uses those decisions in that order.
- `AC-013`, `AC-014`, `AC-015`. F2 covers the routes and three modes. E6
  samples the message. E3 and R1 compare the other output with 0.15.2.
  With no choice, even a damaged record leaves the message unchanged.
- `AC-016`, `AC-017`, `AC-018`, `AC-019`. E6 and the receiving-role rules
  cover selection, omission and immediate continuation. A renamed style is
  an open selection by inspection. The sample paired Auditor and Scoper.
- `AC-020`, `AC-021`. The source protocol, chapters, helper reference, nine
  skills and five record templates agree on explicit selection. E7 and F6
  cover old wording. I checked the cases in Scoper 31 and 32, Architect 20,
  Developer 74, Tester 45 and Documenter 14 against the design's examples.
- `AC-023`. R4 and F7 hold. The installed protocol, chapters, runtime and both
  sets of skills equal the shipped files at `v0.15.2`. The branch uses those
  rules. Only workflow data changed in the installation.
- `AC-024`, `AC-025`. E5 covers the inactive project and later selection.
  F4 repeated the non-major release check from `v0.15.2` to a temporary
  `0.16.0` after tooling changed. The unchanged release script checks identical
  state bytes and the upgraded checker for all seven fixtures, six without
  the field. The four feature commits leave versioning to release-please.
- `AC-022`. The documentation record's **Documentation Work and Evidence**
  and checks D1–D6 address the sole earlier dependency. Hashes match for the
  README, 16 edited pages and five unchanged pages. The overview's resume
  link remains valid. F5 confirms the build and links for these files. D-001
  and D-002 contradict the final review's conclusion that the documentation
  resolves the dependency.

### Changes since implementation review

The implementation review at `4a6c4054` used verification `44fa5e8d25` and
invocation tests `c9222064dc`. Commit `8729750c` added 44 test lines and
updated verification. E9 and F3 supersede the four missing-test observations
for unlocked styles, unlocked `NONE`, whole filenames and a lost plan. The
implementation and earlier assertions stayed intact, so the implementation
conclusion remains applicable. That recovery returned to Documenter.

Commits `e8c25b5c` and `6e481a0a` concern tooling, publishing and setup. I
checked their effects only. The new development dependencies and move from
Make to just supersede the audit's lint commands. The Node requirement,
runtime dependency, installer code, release script and test inputs still
support the audit's relevant baseline. F1 ran after these changes and reports
396 of 396 passing with registry access. F4 and F5 also postdate them.

### Reconciliation checks

At the repository root on macOS arm64 with Node.js 23.10.0, these checks
exited 0 against the inputs above.

- `node .standards/bin/check.mjs` passed at entry and during reconciliation.
  `git status`, `git log`, `git diff --name-status -M`, `git diff --check` and
  `git ls-tree` established the range and file history. I inspected the source,
  test and documentation diffs and the unchanged reference generator.
- An inline `node -e` comparison of IDs, provenance, recorded hashes and
  `git hash-object --no-filters` matched 504 tracked inputs to the index.
  The index matched HEAD. I rechecked the identities before routing.
- An inline `node --input-type=module -e` check of `validateState` and
  `parseState` matched all 14 expected outcomes using in-memory variations
  of the `saved-user-style` fixture, including both terminal states.
- The following focused run passed all 104 tests. It checks the current
  source and temporary installations, without assessing prose accuracy.

```sh
node --test --test-reporter=dot test/state.test.js test/invocation.test.js \
  test/protocol.test.js test/docs-versions.test.js
```

## Discrepancies and Dispositions

### D-001 — Which style a new cycle saves

`Status`: `OPEN` `Owner`: `DOCUMENTER` `FailureType`: `DOCUMENTATION`

- `AC-022` depends on describing `AC-001`, `AC-004` and `AC-005` accurately.
  Under `docs/src/content/docs/`, `guides/starting-a-cycle.md` lines 102–105
  (`cf759dcd23bc`) say a style named in the starting request becomes the
  cycle choice. The standalone example in `guides/updating-documentation.md`
  lines 21–31 (`480fc6dff003`) names `concise` for Documenter alone. In that
  case the choice stays with Documenter.
- Conversely, `reference/runtime-files.md` lines 296–300 (`d4c07b87b8a1`)
  say the choice must be in the starting request. An explicit open selection
  given to Auditor earlier in that chat while no cycle was active counts even
  if the later task request omits it. The two pages can therefore give users
  the wrong prediction about which style appears at the next handoff.
- Align both passages with the design's **Lifecycle of the field** and
  `protocol/user-decisions.md` lines 33–39 and 120–138. Distinguish the
  latest open selection, including in a pending request or earlier in that
  chat, from a role-only selection. A previous cycle's choice stays cleared.

### D-002 — When two roles still need a handoff

`Status`: `OPEN` `Owner`: `DOCUMENTER` `FailureType`: `DOCUMENTATION`

- `docs/src/content/docs/reference/runtime-files.md` lines 287–291
  (`d4c07b87b8a1`) say asking for two roles in one instruction always omits
  the message. That overstates the immediate continuation case in `AC-019`
  and misdescribes the independent handoff preserved by `AC-014`.
- Under `PROTOCOL.md` lines 835–841, 946–952 and 993–999, Developer finishing
  implementation cannot continue as Tester in that authoring chat, even if
  both were requested together. The user still gets a handoff with the
  separate-chat instruction and the applicable style decision. The same
  restriction protects independent review. See **Independent assessment
  chats** in `concepts/states-and-handoffs.md` lines 135–148.
- For `AC-022`, limit the no-message rule to an explicitly invoked next role
  that can continue immediately. Preserve the same style decision in that
  case and the independent handoff whenever a separate chat is required.

## Limitations and Remaining Work

The sample handoffs used one model once per case. Paid eval runs and archive
fixtures are outside scope. Some helper edge cases rely on the recorded
probes. I reused the full suite, upgrade and site results for matching inputs.
I did not repeat them, measure agent reliability or assess unrelated release
automation. The conflicts are visible in the text. No user decision is
blocking the correction.

## Resume and Synchronization Conclusion

Sign-off is blocked on `AC-022`. The full Synchronizer gate has not passed.
Documenter owns both corrections and needs to update the affected pages and
evidence. The changed text will need independent final review. Documenter
plans the recovery route after correction. On return to `SYNCHRONIZING`,
recheck both entries against the revised files and owner assessments, compare
all inputs and reconcile the current scope before deciding readiness.
