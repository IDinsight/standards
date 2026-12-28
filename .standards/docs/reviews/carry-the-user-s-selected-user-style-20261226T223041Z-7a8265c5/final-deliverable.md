<!-- STANDARDS
Artifact: REVIEW
Cycle: carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5
ReviewKind: FINAL_DELIVERABLE
-->

# Review Report

`Cycle`: `carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5`
`ReviewKind`: `FINAL_DELIVERABLE` `Status`: `BLOCKED` `User Style`: `tony`

## Assessed Inputs and Scope

Reopened the `STANDARD`, `FULL_DELIVERABLE` review at `96026622` on
`tz6/feature-adds`. The earlier pass (`e24dd2c36a23` at `b60dad80`) missed two
exceptions in the documentation and two limits of the helper. The findings
and assessment below supersede that conclusion.

- `edbfdf23..96026622` starts from the branch installation immediately before
  the audit. The index and tree were clean at entry, including untracked and
  unmerged paths. No affected file moved or was deleted. The tooling and
  publishing changes in `e8c25b5c` and `6e481a0a` are outside issue 112.
  I checked their effects on dependencies, commands and the README.
- Entry state `a20e9b3cfb95` requests a rerun after Documenter's corrections.
  Frame 1 returns to Synchronizer after final review. There are no pending
  obligations, cadence requests, baseline issues or user questions.
- Git identities below refer to this cycle under `.standards/docs/`. All
  records have the expected paths, kinds and provenance. Scope has 24 current
  conditions. `AC-007` is retired, replaced by `AC-024`.

| Input | Git object |
| --- | --- |
| `.standards/CONTEXT.md`, scope, design | `165445dbe909`, `419aaea76c2d`, `064b211e9ddc` |
| Plan, verification, implementation review | `605f676d4f80`, `e1c221d595ec`, `a7673b171e88` |
| Documentation, synchronization | `b828a13df7b9`, `a0cd022d9815` |
| Source `PROTOCOL.md`, `protocol/`, `runtime/` | `d86bbbcd5d7d`, `4fd5a9897f9d`, `55467e6be730` |
| `skills/` including evals, `templates/`, `test/` including fixtures | `c177110d1fc2`, `37a5b7aca750`, `cdda1e4ffa78` |
| `bin/`, `lib/`, `scripts/` | `a5d5a1d46f09`, `4690d04dba44`, `e08f6db6a001` |
| `package.json`, `pnpm-lock.yaml` | `cf030ebff3d4`, `aa9e9ce2141f` |
| `README.md`, `docs/`, `docs/astro.config.mjs`, `docs/scripts/` | `597839e7a34f`, `46e3e2f971ad`, `de43b55f4af9`, `53b593788e48` |

Project references loaded `NONE`. There is no Reviewer reference folder.
The other roles also recorded no project references. No authoring work is
visible in this chat. I cannot verify other sessions or the author models.
The different-model recommendation is advisory. The review uses the saved
work and the checkout.

## Contract and Evidence Assessment

All four approved steps are marked done with a locked plan, cadence
`AFTER_IMPLEMENTATION` and no current increment. Tester reassessed the
full implementation with target `NONE`. I checked the step outcomes and
assertions against the design, including the four tests added in `8729750c`
after implementation review. Their coverage supersedes its missing-test
note. The full submissions exist. Their passing conclusions do not
account for the failures below. No checkpoint or scoped return was used.

E1–E9 refer to
[Tester's report](../../verification/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md).
R1 is in the [implementation review](implementation.md). F1–F7 refer to
the earlier checks preserved below. The new probe is Reviewer evidence.

| Obligation and design criterion | Evidence and disposition |
| --- | --- |
| `AC-001` open selections | **Saved Style Choice**, cycle start and E6 support ordinary replacement. F-001 breaks the identity of the saved choice. |
| `AC-002` clear under lock | Supported by Developer's lock rules and E6. Clearing the cycle left the plan locked as `alice`. |
| `AC-003` no inference or writes by discovery | Supported by the help and Navigator rules, E3 snapshots, E6 deletion, the fixture snapshots and the two-client state comparison. |
| `AC-004` limited choices | Supported by standalone entry, Scoper 24 and E6. A bare selection on resume has a different effect, addressed in F-003. |
| `AC-005` lifecycle | Supported by start, sign-off, cancellation, promotion, policy and recovery rules, E2 and F2. Terminal choices are rejected. |
| `AC-006` field validation | Templates, state tests and E2 cover absent, wrapped, duplicate, malformed, inactive and ordinary values. Valid names containing structural text fail in F-001. |
| `AC-006` labels inside other values and comments | E2, R1 and inspection support ignoring incidental labels. Stripping characters inside the selected filename is a separate failure. |
| `AC-008` exact file, first record, overlapping names | Initial plan and both `tony.md` and `tony.md.md` pass. F-001 and F-002 prevent a general pass for the add decision. |
| `AC-009` skip and return | E3, E5 and the missing-file test cover ordinary misses and later offers. F-001 can change the lookup key. F-002 offers an unusable name. |
| `AC-010` own choice, lock and review kind | Supported by record path resolution, the two-report test, E3, E6 recovery and F2. A locked `NONE` is kept. |
| `AC-011` unlocked `NONE` | Supported by the proposed-plan test, E3 and E9. It permits an otherwise eligible offer. |
| `AC-012` unknown state, record, lock or inventory | Supported by damaged report and lost plan tests, E3 and R1. A never-started plan remains distinguishable. |
| `AC-013` routes and modes | All use the same decision under **Handoff Rules** and **Next-Role Invocation Options**. E3 and F2 support this. The same errors can recur across routes. |
| `AC-014` message and options | Supported by the unchanged base directions, separate-chat wording, review kind, E6 and handoff evals. |
| `AC-015` no choice | E3, R1 and the damaged-report test support `none`, unchanged other output and no extra CLI line. |
| `AC-016` receiving role | The skills and E6 support explicit use. F-002 supplies an instruction the destination cannot persist. |
| `AC-017` deletion | Supported by E6 and Documenter 14. Omission supplies no new selection. |
| `AC-018` edited name | Supported by inspection of the open selection rule for a usable new name. F-001 affects subsequent reading. |
| `AC-019` immediate continuation | E6 and the protocol apply the same checks when the next role starts at once. The helper defects also affect this path. |
| `AC-020` source consistency | Source protocol, chapters, nine skills, five templates and helper reference remove the old prohibition. F-002 concerns runtime enforcement. |
| `AC-021` eval coverage | Scoper 31–32, Architect 20, Developer 74, Tester 45 and Documenter 14 cover offer, omission, return, lock, no choice and deletion. Existing cases including Architect 17 and Tester 39 remain consistent. |
| `AC-022` user guidance | The two synchronization cases are corrected. F-003 leaves the documentation dependency open. The runtime also needs to honor the documented filename rules. |
| `AC-023` installed files | Supported by the range inspection and comparison with `v0.15.2`. |
| `AC-024` old projects | E5 and the installer distinguish upgrade from initialization. Six older fixtures lack the field and pass. An inactive upgrade and selection afterwards are covered by E5. |
| `AC-025` minor release and byte preservation | F4 and E5 support the tagged `0.15.2` to temporary `0.16.0` check. The script compares state bytes and runs the upgraded checker. The feature commits have no breaking mark. |

## Checks and Results

### Recovery review on 28 December 2026 UTC

From the repository root at `96026622` on macOS 27.2.1 arm64, Node.js
23.10.0, using the locked workspace dependencies.

- `node .standards/bin/check.mjs` passed at entry and during the review.
  `git diff --check edbfdf23 HEAD` passed. The read-only sandbox denied Git's
  optional xcrun cache writes. Git returned the revisions and comparisons.
- I compared `git status --short --branch --untracked-files=all`, the log,
  `git diff --name-status -M edbfdf23..HEAD` and `git ls-tree -r` for HEAD
  and `v0.15.2`. All 214 installed protocol, chapter, runtime and client
  skill files match. The only installation changes were the state, context
  and cycle records. All 24 final plan file identities, Tester's changed
  tests, evals and fixtures, and Documenter's 22 page identities match.
  DEV-002 superseded DEV-001's interim helper as planned.
- The four-file change in `09701560` and ten-file change in `96026622`
  overlap in the README and runtime reference. Since `b3834cac`, only the
  README, eleven pages and coordination or evidence records changed.
  Inspection included all 17 cycle documentation edits, related unchanged
  role pages, generated references and the README link target.
- `pnpm exec just docs-build` exited 0. It regenerated 12 references, built
  54 pages and checked their internal links and fragments. I checked the
  section in the generated HTML and the README link separately. This
  supersedes F5 for revised pages. I checked prose accuracy separately.
- `git diff --check` and the following report lint command exited 0.
  The configured globs included 382 files and reported no issues.

```sh
node_modules/.bin/markdownlint-cli2 \
  .standards/docs/reviews/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5/final-deliverable.md
```

The following command exited 0 with 104 passing tests. The tests exercise
the state reader, both client catalogs, decisions and record handling,
protocol references and version navigation. They do not run agents.

```sh
node --test --test-reporter=dot test/state.test.js test/invocation.test.js \
  test/protocol.test.js test/docs-versions.test.js
```

### Documentation corrections

- [Cycle start](../../synchronization/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md#D-001)
  and [the correction](../../documentation/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md#DOC-001).
  The prior pass missed the distinction between a choice for one role
  and an earlier cycle-wide choice. Under `docs/src/content/docs/`,
  `guides/starting-a-cycle.md:84-95`, `guides/updating-documentation.md:25-32`
  and `reference/runtime-files.md:266-276` now agree with
  `protocol/user-decisions.md:33-39,120-138`. An earlier Auditor choice in
  the same chat while no cycle was active counts. A pending request keeps
  the choice. Standalone `concise` belongs only to Documenter. The previous
  cycle supplies no default.
- [Independent chats](../../synchronization/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md#D-002)
  and [the correction](../../documentation/carry-the-user-s-selected-user-style-20261226T223041Z-7a8265c5.md#DOC-002).
  The first review also missed that invoking both roles together does not
  always allow immediate work. README principle 7, the starting guide and
  `reference/runtime-files.md:317-326` now agree with
  `PROTOCOL.md:835-841,946-952,993-999`. Scoper can follow Auditor at once
  if explicitly invoked. Tester cannot assess Developer's work in the chat
  where Developer wrote it. Tester and Reviewer get separate-chat directions
  and the same style decision when independent assessment requires it.
- I checked the later edits for exact versus typed names, saved choices,
  both lock cases, changing or deleting the sentence, clearing, Navigator
  and role-only choices. The earlier checks did not combine a role-only
  choice with a new chat and a different saved choice. See F-003.
  Synchronizer owns the dispositions of its two entries.

### Two-client probe

This checks whether a selectable filename survives storage and can be used
by the destination. The first attempt used `mode:"brownfield"` and exited 1
before setup. The library requires uppercase. The corrected command below
exited 0. It reports observations, so that exit does not mean the decisions
were correct. The 14 comparisons agreed across clients and state bytes
stayed unchanged. The two overlapping filenames selected their own files.
Scoper accepted both bar forms. Developer used the full name for
`<formal>.md` and declined the spaced bar. See F-001 and F-002 for the
failing decisions. The temporary project contained only synthetic styles.

<!-- markdownlint-disable MD013 -->

```sh
node --input-type=module -e '
import {installProject} from "./lib/install.js"
import {discoverInvocation as get} from "./runtime/lib/invocation.mjs"
import {runCheck} from "./runtime/check.mjs"
import {mkdtemp, realpath, readFile, writeFile, mkdir, rm} from "node:fs/promises"
import {tmpdir} from "node:os"
const root = await realpath(await mkdtemp(tmpdir()+"/style-review-"))
try {
  const clients = ["codex","claude"]
  await installProject({projectRoot:root,clients,mode:"BROWNFIELD",hooks:false})
  const path = "/.standards/STATE.md"
  const src = await readFile("test/fixtures/upgrade/saved-user-style"+path,"utf8")
  const dev = src.replace("SCOPING","DEVELOPING").replace("STANDARD`","EXPEDITED`")
    .replace("FULL_DELIVERABLE","NONE").replace("FORWARD","INITIAL")
    .replace("AUDITING","NONE")
  const names = ["tony","tony.md","tony<!--literal-->","x ## Handoff",
    "team|compact","team | compact","<formal>"]
  for (const [role,state] of [["scoper",src],["developer",dev]]) {
    const dir = root+"/.standards/user-styles/"+role
    await mkdir(dir,{recursive:true})
    for (const id of names) await writeFile(dir+"/"+id+".md","")
    for (const id of names) {
      const text = state.replace("tony.md",id+".md")
      await writeFile(root+path,text)
      const {problems} = await runCheck(root)
      const rows = []
      for (const client of clients) {
        const u = (await get(root,role,{client})).userStyles
        rows.push([u.options.find(x=>x.id===id).selector,u.handoff])
      }
      if (JSON.stringify(rows[0])!==JSON.stringify(rows[1])) throw Error("clients")
      if (text!==await readFile(root+path,"utf8")) throw Error("modified state")
      console.log(role,id,problems,rows[0])
    }
  }
} finally {await rm(root,{recursive:true,force:true})}
'
```

<!-- markdownlint-enable MD013 -->

### Earlier evidence and applicability

The previous report at `b60dad80` records these checks on `b3834cac`.
F1–F4 still support their specific cases. The source, fixtures, dependency
versions, Node version and test and release logic are unchanged. The
revised prose does not affect those assertions. The original F5–F6 cannot
establish accuracy of the revised pages.

- **F1** ran `node --test "test/*.test.js"` with registry access after the
  tooling changes. All 396 passed without skips. Tester's E1 is separate.
- **F2** exercised the handoff paths in all three modes, missing files,
  saved styles, review kinds, invalid values and reset. The probe did not
  establish that every permitted filename retains its identity.
- **F3** checked the four added tests by introducing faults in temporary
  copies. They detect an overridden unlocked choice, wrong treatment of
  unlocked `NONE`, a partial name match and a lost plan.
- **F4** ran `node scripts/check-release.mjs` in a tagged temporary clone
  at `0.16.0`. All seven upgrades passed. I inspected the comparison in
  `scripts/check-release.mjs` and `lib/installer.js:101-119,332-335`.
  The checkout remains at `0.15.2`, where that command would skip.
- **F5–F7** covered the previous site, wording, lint and installation. This
  review rechecked the changed pages and installation directly.

## Findings

### F-001 — Reading the saved filename can select a different style

`Severity`: `P2` `Status`: `OPEN` `Owner`: `DEVELOPER`
`FailureType`: `IMPLEMENTATION`

- `AC-001`, `AC-006`, `AC-008`, `AC-009`. At `96026622`,
  `runtime/lib/state.mjs:16-32,56-68,94,107,173-191` reads structure before
  isolating the text in backticks. The design's **The UserStyle field** and
  **The handoff result** require the actual filename.
- Save `tony<!--literal-->.md` when the destination has that file and
  `tony.md`. The checker reports no problem. The helper reports `tony.md`
  as saved and offers `Use user style tony.` The user selected the other file.
  The two files can give different instructions. With only the selected file,
  the lookup for the shorter name would miss it.
- The comment removal in `splitActiveWork` deletes part of the value before
  `savedUserStyle` reads it. Similarly, `stateSection` counts `## Handoff`
  inside `x ## Handoff.md` as another heading. That valid choice blocks the
  check and gives `unknown`. The two-client probe above reproduced both
  outcomes for Scoper and Developer. `test/invocation.test.js:628-636`
  protects the literal comment in a plan, but never saves it in state.
- Preserve literal field data while recognizing actual comments, headings
  and field boundaries. Check both state readers, then the resulting
  destination and sentence. Keep rejecting duplicate fields and sections
  and ignoring labels in real comments or other values.

### F-002 — Developer receives a name its record rules forbid

`Severity`: `P2` `Status`: `OPEN` `Owner`: `DEVELOPER`
`FailureType`: `IMPLEMENTATION`

- `AC-008`, `AC-009`, `AC-016`. At `96026622`, see
  `runtime/lib/invocation.mjs:447-455,479-485`,
  `runtime/lib/records.mjs:104-106`, `PROTOCOL.md:2000-2009` and
  `runtime/schemas/invocation-metadata.md:284-291,314-319`.
- Scoper can select `team|compact.md`. Save it and give Developer the
  same file with no plan yet. Both clients return `add`
  and `Use user style team|compact.` The receiving role must treat that as
  a selection but cannot save it under **User Styles**. The handoff should
  omit it with an explanation and keep the file choice for later roles.
- The existing placeholder check recognizes a bar with a space on both
  sides. The new handoff trusts any non-null selector. This explains why
  `team | compact.md` gives `unavailable` in the same probe and why
  `test/invocation.test.js:733-751` passes. The reference at
  `docs/src/content/docs/reference/runtime-files.md:236-240` accurately
  describes the rule. The error is in the offer.
- Require a name usable under the destination's record rules before
  returning `add`, including when no record exists yet. Keep conversation
  roles eligible, honor saved styles and locks first, and preserve the
  unchanged output required by `AC-015` when no choice is saved.

### F-003 — The resume guide can turn a role-only choice into a cycle choice

`Severity`: `P2` `Status`: `OPEN` `Owner`: `DOCUMENTER`
`FailureType`: `DOCUMENTATION`

- `AC-022` through `AC-001` and `AC-004`.
  `docs/src/content/docs/guides/resuming-work.md:57-61` (`4b374fafdc7d`)
  tells a user resuming in a new chat to add `Use user style <name>.` and
  says the choice for the cycle stays saved.
- Take Tester's E6 limited example. The cycle uses `tony`, the user asked
  for `alice` only for Architect in chat, and the handoff omits the sentence.
  Following the guide with `Use user style alice.` in a new Architect chat
  makes `alice.md` the saved cycle choice. The next eligible role will get
  `alice` in place of `tony`.
- The resume instruction drops the limit. Under `PROTOCOL.md:2041-2064`,
  the bare sentence is an open selection. Compare
  `docs/src/content/docs/roles/architect.md:57-64` and the table in
  `docs/src/content/docs/reference/runtime-files.md:298-307`. This follows
  directly from the written rule. E6 stopped at the handoff.
- Distinguish repeating a choice for one role from selecting a style for
  the cycle. Show `Use user style alice for Architect only.` for the first
  case. Keep the instruction to use an already correct handoff as written.

## Questions, Limitations, and Later Dependencies

- No user decision is needed. The sole earlier documentation dependency,
  `AC-022`, still needs evidence for F-003 and a check against the corrected
  implementation. There is no separate material evidence gap.
- E6 sampled each handoff once with one model. In the deletion sample the
  agent printed unselected files but did not apply the style. That sample
  supports omission only. Paid evaluations, archive fixtures and measuring
  model reliability are outside scope. I inspected the eval definitions.
- The audit's Make commands predate the move to just. Current scripts and
  dependencies were available. I used the current build and inspected its
  output. No browser, external link, archived site, registry suite or tagged
  upgrade rerun was needed to establish these failures. Reassess affected
  evidence after correction, including upgrades if state parsing changes.

## Progress and Conclusion

Final review is blocked. A saved filename can turn into another name, a
handoff can offer a style the recipient cannot save, and the resume guide
can change later handoffs unintentionally. The original two documentation
corrections hold. The earlier passing review did not establish these cases.

Route F-001 and F-002 to Developer first. Preserve frame 1 and return to
`REVIEWING_FINAL` after the nested correction and required reruns.
Documenter owns F-003. Keep it open until the guide and its evidence are
corrected and independently checked. Recheck all three examples, controls,
current full Developer and Tester evidence and affected downstream records
before returning to Synchronizer. No finding is deferred past this gate.
