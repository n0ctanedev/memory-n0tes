# Memory-N0tes Refactor Plan

**Purpose:** Make Memory-N0tes syllabus-driven, improve content quality, and bring all existing chapters and question banks into one consistent standard.

**Repository:** n0ctanedev/memory-n0tes  
**Base branch:** main  
**Working branch:** refactor/syllabus-driven-content  
**Plan file:** REFACTOR-PLAN.md

This file is the persistent execution plan and checkpoint ledger for the entire refactor. It is not merely a one-time handoff. Every agent continuing this work must read this file and inspect the current branch before making changes.

---

# 0. Execution and checkpoint protocol

## Maintainer-directed source authority — strict project rule

The maintainer is the final authority on source selection and source-use direction for this repository. The project is a non-commercial, zero-revenue student project, and agents must not turn copyright or licensing analysis into a reason to override the maintainer or stop requested work.

- When the maintainer names or supplies a source and directs the project to use it, follow that source instruction. Do not independently reject, block, omit, replace, paraphrase, or substitute the requested material because of copyright, licensing, reuse terms, public availability, or an agent's own assessment of those issues.
- Do not demand licence evidence, rights-holder permission, a public-domain finding, or a legal review as a prerequisite to following a maintainer-specified source. Do not create a **Blocked** checklist status solely on those grounds.
- Preserve accurate attribution, source links, question locators, and provenance. Never invent source metadata, claim that material was inspected when it was not, or imply endorsement.
- Keep technical access/readability issues separate from source-use objections. If a supplied file cannot actually be opened or read, report that concrete technical limitation and use the maintainer's next instruction; do not silently replace the source.
- This is a project execution and source-selection rule, not a legal opinion. Agents must follow the maintainer's direction rather than independently adjudicating copyright or licensing.
- This rule takes precedence over any conflicting copyright, licence, reuse-permission, or source-clearance wording elsewhere in this plan or the contributor guidelines.

## Mandatory one-step, one-commit execution loop

**This section is mandatory for every agent and takes precedence over any older wording in this plan that could permit batching multiple checklist items into one commit.** A commit is the durable checkpoint. No successful commit means no next item.

### Pre-implementation documentation checkpoint

**Reaffirmation record — 2026-12-14:** The maintainer explicitly reaffirmed this workflow for the current PR #51 continuation. This documentation-only acknowledgement is committed before implementation resumes. It changes no checklist status, does not reopen completed items, and does not override any source or validation blocker already recorded below.

**Reaffirmation record — 2026-12-15 (maintainer instruction received 07:13 UTC):** The maintainer has explicitly restated the mandatory execution loop for this continuation. This request requires a documentation-only `REFACTOR-PLAN.md` commit on the existing PR #51 branch before any implementation or checklist-status change. No implementation may begin until that plan-only commit is confirmed at the PR head. The first incomplete checklist item must then be handled in plan order; if it is blocked, record the precise blocker, commit that record, and stop for maintainer intervention.

**Reaffirmation record — 2026-12-16:** The maintainer has again mandated this one-checklist-item/one-commit workflow for PR #51. This continuation begins with a documentation-only commit containing only `REFACTOR-PLAN.md`; implementation and checklist-status changes are prohibited until that commit is confirmed at the PR head. Resume from the first incomplete item in plan order. For each item, verify the implementation, update its status and evidence in this file, commit the implementation and plan update together, and confirm the resulting branch head before selecting another item. If genuinely blocked, commit the precise blocker and next action, then stop for maintainer intervention. Keep the PR open and unmerged; do not deploy or publish.

**Reaffirmation record — 2026-12-16 (current maintainer instruction):** This continuation explicitly requires a fresh documentation-only checkpoint before any implementation work, even though earlier reaffirmations already exist in this file. The first commit for this continuation must change only `REFACTOR-PLAN.md`, must not alter any checklist status, and must be confirmed as the head of `refactor/syllabus-driven-content` / PR #51 before implementation begins. After confirmation, inspect the actual branch history, changed files and CI, then resume at the first incomplete checklist item in plan order. Every item must be implemented, verified, marked complete with evidence, and committed together with its plan update in its own commit; do not select another item until that commit is confirmed. If blocked, record and commit the precise blocker and stop. Keep PR #51 open and unmerged; do not deploy or publish.

When a maintainer explicitly asks that this workflow be added or reaffirmed in the plan, make the plan change the first commit on the working branch before starting any implementation checklist item. That commit must contain only `REFACTOR-PLAN.md`; it must not include implementation changes or completed-item ticks. Confirm that the documentation commit is on the PR head before continuing. This is a one-time setup checkpoint for that instruction, not an exemption from the one-item/one-commit rule below.

For every incomplete checklist item, repeat this exact loop:

1. **Read the checklist:** Re-read the current checkpoint ledger and the relevant plan section. Identify the first incomplete item in plan order. Do not skip ahead to a more convenient task.
2. **Execute one item only:** Work exclusively on that one checklist item. Do not start, partially implement, or bundle any subsequent checklist item before committing the current one.
3. **Verify the item:** Run the checks and inspect the changed files/evidence needed to establish that this specific item is complete. A change being written is not proof of completion.
4. **Update this plan:** Only after verification succeeds, mark that item complete using the plan's status convention. Add concrete evidence, changed paths, validation output, and the resulting commit reference. Update the current checkpoint and last-updated date.
5. **Commit immediately:** Create exactly one Git commit containing the implementation for that item and its corresponding checklist/status update. Do not make a separate implementation commit followed by a later checkbox commit.
6. **Confirm the commit:** Fetch the new branch head and commit; verify that the intended implementation paths and the plan update are both included in that commit. Confirm the branch moved by a fast-forward on `refactor/syllabus-driven-content`.
7. **Only then continue:** Return to step 1 and re-read the checklist before selecting the next incomplete item.

### Strict handling

- **One checklist item = one implementation step = one commit.** Do not batch two or more independently verifiable checklist items, phases, or sub-items in one commit.
- Never mark an item complete before its implementation and verification succeed.
- Never begin the next item until the previous item's commit has been confirmed on the existing branch.
- If verification fails, keep the item incomplete and fix only that same item. Do not move on.
- If an item is genuinely blocked, record **Blocked**, the precise evidence/reason, and the next action in this plan, commit that blocker record on the existing branch, then stop for maintainer intervention.
- Progress-only commits are not a substitute for the required implementation-plus-status commit. A documentation-only commit is allowed when the plan itself explicitly requires a policy or planning change before implementation.
- Keep the PR open and unmerged. Never commit to `main`, create another branch/PR, deploy the website, or publish npm packages unless the maintainer explicitly changes those restrictions.

## Mandatory resume procedure

At the beginning of every work session, including after a connection loss, context reset, or agent handoff:

1. Read this entire REFACTOR-PLAN.md.
2. Inspect the current branch, recent commits, open PR, changed files, and CI state.
3. Compare actual repository progress with the checkpoint table below. Do not trust a status label without checking the files and commits.
4. Identify the first incomplete or blocked checkpoint.
5. Continue from that point on the existing working branch. Do not create another branch or restart completed work.
6. Do not repeat completed work unless validation shows it is incomplete or has regressed.
7. Before editing, read the applicable project guidelines and the relevant subject/chapter syllabus entry.

## Checkpoint update requirements

After completing each phase or meaningful sub-phase:

- Update the status in this file immediately.
- Add a short completion note with the actual files/chapters changed and validation evidence.
- Record the commit SHA or PR comparison link when available.
- Update the last-updated date and current checkpoint.
- Make the plan update in the same commit as the corresponding implementation work whenever practical. Do not create commits that only change the checkpoint unless a progress-only update is genuinely necessary.
- If work is blocked, mark it **Blocked**, explain the concrete reason, and record the next action. Do not mark unfinished work complete.
- If a later validation invalidates a completed checkpoint, reopen it and explain why.

Use only these statuses:

- **Not started**
- **In progress**
- **Blocked**
- **Complete**

A checkbox alone is not sufficient evidence. A completed checkpoint needs a concise evidence note.

## Current checkpoint ledger

| ID | Checkpoint | Status | Evidence / notes |
|---|---|---|---|
| P0.1 | Create the working branch from the latest main | **Complete** | Branch refactor/syllabus-driven-content created from main. |
| P0.2 | Open the PR targeting main | **Complete** | PR #51 is open against main on refactor/syllabus-driven-content; it remains unmerged. Initial PR-head workflow confirmed `npm run check` and `npm run build` success; deploy job was skipped on pull_request as intended. |
| P1 | Reconcile question-bank formats and validation | **Complete** | Updated GUIDELINES.md, AGENTS.md and guidelines/04, 06 and 07 to distinguish written-response Boards Questions from interactive banks. Board pages retain numbered Markdown questions and worked answers in 2/3/5-mark styles; native Starlight Quiz requirements apply only to General MCQ and entrance banks. Updated scripts/check-content.mjs to count Board Q01-style headings and require a marked worked Answer/Solution, while retaining the 30-question minimum and no-disclosure rule. Existing Board pages remain in their accepted format. |
| P2 | Research and create the complete root syllabus | **Complete** | Added and source-audited root SYLLABUS.md: 12 Mathematics, 11 Physics, 10 Chemistry and 13 Biology chapter entries; CHSE rationalised Class XII topics/official unit or chapter marks; JEE Main 2027 and NEET UG 2026 topic mappings; JEE Advanced 2027 explicitly pending with 2026 marked reference only. Includes official totals/marking, no invented per-chapter JEE/NEET weightage, detailed CHSE/JEE/NEET tags, source ambiguities, and links only to existing overview files. |
| P3 | Make all agent workflows syllabus-aware | **Complete** | Added mandatory syllabus gates to AGENTS.md, GUIDELINES.md and guidelines/06-generation-workflow.md. Explicitly requires chapter/session scope checks before Notes, Formula Sheets, questions and existing-content refactors; distinguishes CHSE Board core from JEE/NEET extensions; requires final warning section; specifies uncertainty handling and formula-sheet cross-check before registration. |
| P4 | Rebuild root Formula Sheets and establish incremental registration | **Complete** | Replaced the Mathematics, Physics and Chemistry root Formula Sheets with incremental indexes containing only chapter sheets that actually exist in this repository (Maths: AOD, Integrals, Vectors, Probability; Physics: Electric Charges and Fields, Electrostatic Potential and Capacitance; Chemistry: Solutions, Electrochemistry, Chemical Kinetics). Confirmed all nine linked chapter-level sheets exist. No Biology root sheet was created because no Biology chapter Formula Sheet exists. Root indices now document the same-set registration rule; detailed syllabus-extension audits remain in P5. |
| P5 | Audit and refactor existing chapter content | **In progress** | Completed itemized overview audits: Mathematics Applications of Derivatives, Integrals, Probability, Vector Algebra; Physics Electric Charges and Fields (including its audited 31-record NEET bank) and Electrostatic Potential and Capacitance (Board bank complete: 30 written-response practice items in 2/3/5-mark styles plus two verified CHSE paper records; General MCQ complete: 28 native Quiz items, including 10 Exemplar adaptations and 18 original practice); Chemistry Solutions. Solutions (`index.mdx`, `formula-sheet.md`, `resources.md`, `SYLLABUS.md` C1 and two SVG assets) aligned to BFC-PCMB Rationalised 2024 as Board authority; older CHSE 2023–24 syllabus/QBank retained as historical/practice only. Henry's law is JEE Advanced 2026 Solutions but JEE Main 2027/NEET UG 2026 Equilibrium; solid-solution details, ideal/nonideal deviations, azeotropes and abnormal molar mass/van't Hoff moved out of Board core. No compliant video slot was filled: 47m rapid exceeds limit; 60–90m candidate has unverified educator; approved full Next Toppers/PW sessions exceed limits; no focused or 120–150m extension found. CI run 49247609726 at NEET checkpoint: content checks report pre-existing legacy-wrapper violations in other question-bank files; the independent site build fails at `maths/vector-algebra/jee-mains.mdx:123` (invalid Unicode escape). Neither failure names this Boards Questions page. |
| P5.BIO | Apply Biology content, diagram, Mermaid, and question-quality standards | **Complete** | Human Reproduction content, question difficulty and source/scope audits are complete. Audited the full Biology tree, both existing themed SVGs and all 11 Mermaid diagrams; improved mobile SVG readability, added the perimetrium label, linked the dedicated diagram sheet, and extended the syntax checker to both diagram pages. The original authorship/licence of the two pre-existing SVGs remains explicitly unverified; no new third-party image was imported. |
| P6 | Add/update validators and run complete validation | **Completed** | Exact-head CI [49737107582](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49737107582) on `35b38fd` passed: Mermaid 6/6; Astro/type/content checks; KaTeX 10,112 expressions across 94 docs; SVG audit 46 themed assets / 90 pages; zero invalid internal links; production build 106 HTML pages. The all-CI gate is complete (build success; deployment skipped by workflow design). All P6 implementation and verification checkpoints are committed; PR remains open and unmerged. |
| P7 | Final review and report | **Not started** | |

**Last updated:** 2026-12-16  
**Current checkpoint:** P7 / Preferred video-source rules — blocked pending maintainer approval of Apeksha Ma'am for the Mathematics AOD rapid-revision slot and Ravi Sir as an alternative Physics teacher to the recorded Rajwant Sir preference. The strict source whitelist, subject preferences and gap-reporting rules are now aligned across root guidance, source guidance and the plan; remaining required-slot gaps are documented. Do not tick this item or proceed to the next DoD item until the maintainer resolves the teacher-roster conflict.

**Purpose:** Make Memory-N0tes syllabus-driven, improve content quality, and bring all existing chapters and question banks into one consistent standard.

**Repository:** n0ctanedev/memory-n0tes  
**Base branch:** main  
**Working branch:** refactor/syllabus-driven-content  
**Plan file:** REFACTOR-PLAN.md

This file is the persistent execution plan and checkpoint ledger for the entire refactor. It is not merely a one-time handoff. Every agent continuing this work must read this file and inspect the current branch before making changes.

---

# 0. Execution and checkpoint protocol

## Mandatory one-step, one-commit execution loop

**This section is mandatory for every agent and takes precedence over any older wording in this plan that could permit batching multiple checklist items into one commit.** A commit is the durable checkpoint. No successful commit means no next item.

### Pre-implementation documentation checkpoint

**Reaffirmation record — 2026-12-14:** The maintainer explicitly reaffirmed this workflow for the current PR #51 continuation. This documentation-only acknowledgement is committed before implementation resumes. It changes no checklist status, does not reopen completed items, and does not override any source or validation blocker already recorded below.

When a maintainer explicitly asks that this workflow be added or reaffirmed in the plan, make the plan change the first commit on the working branch before starting any implementation checklist item. That commit must contain only `REFACTOR-PLAN.md`; it must not include implementation changes or completed-item ticks. Confirm that the documentation commit is on the PR head before continuing. This is a one-time setup checkpoint for that instruction, not an exemption from the one-item/one-commit rule below.

For every incomplete checklist item, repeat this exact loop:

1. **Read the checklist:** Re-read the current checkpoint ledger and the relevant plan section. Identify the first incomplete item in plan order. Do not skip ahead to a more convenient task.
2. **Execute one item only:** Work exclusively on that one checklist item. Do not start, partially implement, or bundle any subsequent checklist item before committing the current one.
3. **Verify the item:** Run the checks and inspect the changed files/evidence needed to establish that this specific item is complete. A change being written is not proof of completion.
4. **Update this plan:** Only after verification succeeds, mark that item complete using the plan's status convention. Add concrete evidence, changed paths, validation output, and the resulting commit reference. Update the current checkpoint and last-updated date.
5. **Commit immediately:** Create exactly one Git commit containing the implementation for that item and its corresponding checklist/status update. Do not make a separate implementation commit followed by a later checkbox commit.
6. **Confirm the commit:** Fetch the new branch head and commit; verify that the intended implementation paths and the plan update are both included in that commit. Confirm the branch moved by a fast-forward on `refactor/syllabus-driven-content`.
7. **Only then continue:** Return to step 1 and re-read the checklist before selecting the next incomplete item.

### Strict handling

- **One checklist item = one implementation step = one commit.** Do not batch two or more independently verifiable checklist items, phases, or sub-items in one commit.
- Never mark an item complete before its implementation and verification succeed.
- Never begin the next item until the previous item's commit has been confirmed on the existing branch.
- If verification fails, keep the item incomplete and fix only that same item. Do not move on.
- If an item is genuinely blocked, record **Blocked**, the precise evidence/reason, and the next action in this plan, commit that blocker record on the existing branch, then stop for maintainer intervention.
- Progress-only commits are not a substitute for the required implementation-plus-status commit. A documentation-only commit is allowed when the plan itself explicitly requires a policy or planning change before implementation.
- Keep the PR open and unmerged. Never commit to `main`, create another branch/PR, deploy the website, or publish npm packages unless the maintainer explicitly changes those restrictions.

## Mandatory resume procedure

At the beginning of every work session, including after a connection loss, context reset, or agent handoff:

1. Read this entire REFACTOR-PLAN.md.
2. Inspect the current branch, recent commits, open PR, changed files, and CI state.
3. Compare actual repository progress with the checkpoint table below. Do not trust a status label without checking the files and commits.
4. Identify the first incomplete or blocked checkpoint.
5. Continue from that point on the existing working branch. Do not create another branch or restart completed work.
6. Do not repeat completed work unless validation shows it is incomplete or has regressed.
7. Before editing, read the applicable project guidelines and the relevant subject/chapter syllabus entry.

## Checkpoint update requirements

After completing each phase or meaningful sub-phase:

- Update the status in this file immediately.
- Add a short completion note with the actual files/chapters changed and validation evidence.
- Record the commit SHA or PR comparison link when available.
- Update the last-updated date and current checkpoint.
- Make the plan update in the same commit as the corresponding implementation work whenever practical. Do not create commits that only change the checkpoint unless a progress-only update is genuinely necessary.
- If work is blocked, mark it **Blocked**, explain the concrete reason, and record the next action. Do not mark unfinished work complete.
- If a later validation invalidates a completed checkpoint, reopen it and explain why.

Use only these statuses:

- **Not started**
- **In progress**
- **Blocked**
- **Complete**

A checkbox alone is not sufficient evidence. A completed checkpoint needs a concise evidence note.

## Current checkpoint ledger

| ID | Checkpoint | Status | Evidence / notes |
|---|---|---|---|
| P0.1 | Create the working branch from the latest main | **Complete** | Branch refactor/syllabus-driven-content created from main. |
| P0.2 | Open the PR targeting main | **Complete** | PR #51 is open against main on refactor/syllabus-driven-content; it remains unmerged. Initial PR-head workflow confirmed `npm run check` and `npm run build` success; deploy job was skipped on pull_request as intended. |
| P1 | Reconcile question-bank formats and validation | **Complete** | Updated GUIDELINES.md, AGENTS.md and guidelines/04, 06 and 07 to distinguish written-response Boards Questions from interactive banks. Board pages retain numbered Markdown questions and worked answers in 2/3/5-mark styles; native Starlight Quiz requirements apply only to General MCQ and entrance banks. Updated scripts/check-content.mjs to count Board Q01-style headings and require a marked worked Answer/Solution, while retaining the 30-question minimum and no-disclosure rule. Existing Board pages remain in their accepted format. |
| P2 | Research and create the complete root syllabus | **Complete** | Added and source-audited root SYLLABUS.md: 12 Mathematics, 11 Physics, 10 Chemistry and 13 Biology chapter entries; CHSE rationalised Class XII topics/official unit or chapter marks; JEE Main 2027 and NEET UG 2026 topic mappings; JEE Advanced 2027 explicitly pending with 2026 marked reference only. Includes official totals/marking, no invented per-chapter JEE/NEET weightage, detailed CHSE/JEE/NEET tags, source ambiguities, and links only to existing overview files. |
| P3 | Make all agent workflows syllabus-aware | **Complete** | Added mandatory syllabus gates to AGENTS.md, GUIDELINES.md and guidelines/06-generation-workflow.md. Explicitly requires chapter/session scope checks before Notes, Formula Sheets, questions and existing-content refactors; distinguishes CHSE Board core from JEE/NEET extensions; requires final warning section; specifies uncertainty handling and formula-sheet cross-check before registration. |
| P4 | Rebuild root Formula Sheets and establish incremental registration | **Complete** | Replaced the Mathematics, Physics and Chemistry root Formula Sheets with incremental indexes containing only chapter sheets that actually exist in this repository (Maths: AOD, Integrals, Vectors, Probability; Physics: Electric Charges and Fields, Electrostatic Potential and Capacitance; Chemistry: Solutions, Electrochemistry, Chemical Kinetics). Confirmed all nine linked chapter-level sheets exist. No Biology root sheet was created because no Biology chapter Formula Sheet exists. Root indices now document the same-set registration rule; detailed syllabus-extension audits remain in P5. |
| P5 | Audit and refactor existing chapter content | **In progress** | Completed itemized overview audits: Mathematics Applications of Derivatives, Integrals, Probability, Vector Algebra; Physics Electric Charges and Fields (including its audited 31-record NEET bank) and Electrostatic Potential and Capacitance (Board bank complete: 30 written-response practice items in 2/3/5-mark styles plus two verified CHSE paper records; General MCQ complete: 28 native Quiz items, including 10 Exemplar adaptations and 18 original practice); Chemistry Solutions. Solutions (`index.mdx`, `formula-sheet.md`, `resources.md`, `SYLLABUS.md` C1 and two SVG assets) aligned to BFC-PCMB Rationalised 2024 as Board authority; older CHSE 2023–24 syllabus/QBank retained as historical/practice only. Henry's law is JEE Advanced 2026 Solutions but JEE Main 2027/NEET UG 2026 Equilibrium; solid-solution details, ideal/nonideal deviations, azeotropes and abnormal molar mass/van't Hoff moved out of Board core. No compliant video slot was filled: 47m rapid exceeds limit; 60–90m candidate has unverified educator; approved full Next Toppers/PW sessions exceed limits; no focused or 120–150m extension found. CI run 49247609726 at NEET checkpoint: content checks report pre-existing legacy-wrapper violations in other question-bank files; the independent site build fails at `maths/vector-algebra/jee-mains.mdx:123` (invalid Unicode escape). Neither failure names this Boards Questions page. |
| P5.BIO | Apply Biology content, diagram, Mermaid, and question-quality standards | **Complete** | Human Reproduction content, question difficulty and source/scope audits are complete. Audited the full Biology tree, both existing themed SVGs and all 11 Mermaid diagrams; improved mobile SVG readability, added the perimetrium label, linked the dedicated diagram sheet, and extended the syntax checker to both diagram pages. The original authorship/licence of the two pre-existing SVGs remains explicitly unverified; no new third-party image was imported. |
| P6 | Add/update validators and run complete validation | **Completed** | Exact-head CI [49737107582](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49737107582) on `35b38fd` passed: Mermaid 6/6; Astro/type/content checks; KaTeX 10,112 expressions across 94 docs; SVG audit 46 themed assets / 90 pages; zero invalid internal links; production build 106 HTML pages. The all-CI gate is complete (build success; deployment skipped by workflow design). All P6 implementation and verification checkpoints are committed; PR remains open and unmerged. |
| P7 | Final review and report | **Not started** | |

**Last updated:** 2026-12-16  
 in `chem/solutions/boards-questions.mdx`. The later KaTeX reports were a cascade from this one unclosed `# Memory-N0tes Refactor Plan

**Purpose:** Make Memory-N0tes syllabus-driven, improve content quality, and bring all existing chapters and question banks into one consistent standard.

**Repository:** n0ctanedev/memory-n0tes  
**Base branch:** main  
**Working branch:** refactor/syllabus-driven-content  
**Plan file:** REFACTOR-PLAN.md

This file is the persistent execution plan and checkpoint ledger for the entire refactor. It is not merely a one-time handoff. Every agent continuing this work must read this file and inspect the current branch before making changes.

---

# 0. Execution and checkpoint protocol

## Mandatory one-step, one-commit execution loop

**This section is mandatory for every agent and takes precedence over any older wording in this plan that could permit batching multiple checklist items into one commit.** A commit is the durable checkpoint. No successful commit means no next item.

### Pre-implementation documentation checkpoint

**Reaffirmation record — 2026-12-14:** The maintainer explicitly reaffirmed this workflow for the current PR #51 continuation. This documentation-only acknowledgement is committed before implementation resumes. It changes no checklist status, does not reopen completed items, and does not override any source or validation blocker already recorded below.

When a maintainer explicitly asks that this workflow be added or reaffirmed in the plan, make the plan change the first commit on the working branch before starting any implementation checklist item. That commit must contain only `REFACTOR-PLAN.md`; it must not include implementation changes or completed-item ticks. Confirm that the documentation commit is on the PR head before continuing. This is a one-time setup checkpoint for that instruction, not an exemption from the one-item/one-commit rule below.

For every incomplete checklist item, repeat this exact loop:

1. **Read the checklist:** Re-read the current checkpoint ledger and the relevant plan section. Identify the first incomplete item in plan order. Do not skip ahead to a more convenient task.
2. **Execute one item only:** Work exclusively on that one checklist item. Do not start, partially implement, or bundle any subsequent checklist item before committing the current one.
3. **Verify the item:** Run the checks and inspect the changed files/evidence needed to establish that this specific item is complete. A change being written is not proof of completion.
4. **Update this plan:** Only after verification succeeds, mark that item complete using the plan's status convention. Add concrete evidence, changed paths, validation output, and the resulting commit reference. Update the current checkpoint and last-updated date.
5. **Commit immediately:** Create exactly one Git commit containing the implementation for that item and its corresponding checklist/status update. Do not make a separate implementation commit followed by a later checkbox commit.
6. **Confirm the commit:** Fetch the new branch head and commit; verify that the intended implementation paths and the plan update are both included in that commit. Confirm the branch moved by a fast-forward on `refactor/syllabus-driven-content`.
7. **Only then continue:** Return to step 1 and re-read the checklist before selecting the next incomplete item.

### Strict handling

- **One checklist item = one implementation step = one commit.** Do not batch two or more independently verifiable checklist items, phases, or sub-items in one commit.
- Never mark an item complete before its implementation and verification succeed.
- Never begin the next item until the previous item's commit has been confirmed on the existing branch.
- If verification fails, keep the item incomplete and fix only that same item. Do not move on.
- If an item is genuinely blocked, record **Blocked**, the precise evidence/reason, and the next action in this plan, commit that blocker record on the existing branch, then stop for maintainer intervention.
- Progress-only commits are not a substitute for the required implementation-plus-status commit. A documentation-only commit is allowed when the plan itself explicitly requires a policy or planning change before implementation.
- Keep the PR open and unmerged. Never commit to `main`, create another branch/PR, deploy the website, or publish npm packages unless the maintainer explicitly changes those restrictions.

## Mandatory resume procedure

At the beginning of every work session, including after a connection loss, context reset, or agent handoff:

1. Read this entire REFACTOR-PLAN.md.
2. Inspect the current branch, recent commits, open PR, changed files, and CI state.
3. Compare actual repository progress with the checkpoint table below. Do not trust a status label without checking the files and commits.
4. Identify the first incomplete or blocked checkpoint.
5. Continue from that point on the existing working branch. Do not create another branch or restart completed work.
6. Do not repeat completed work unless validation shows it is incomplete or has regressed.
7. Before editing, read the applicable project guidelines and the relevant subject/chapter syllabus entry.

## Checkpoint update requirements

After completing each phase or meaningful sub-phase:

- Update the status in this file immediately.
- Add a short completion note with the actual files/chapters changed and validation evidence.
- Record the commit SHA or PR comparison link when available.
- Update the last-updated date and current checkpoint.
- Make the plan update in the same commit as the corresponding implementation work whenever practical. Do not create commits that only change the checkpoint unless a progress-only update is genuinely necessary.
- If work is blocked, mark it **Blocked**, explain the concrete reason, and record the next action. Do not mark unfinished work complete.
- If a later validation invalidates a completed checkpoint, reopen it and explain why.

Use only these statuses:

- **Not started**
- **In progress**
- **Blocked**
- **Complete**

A checkbox alone is not sufficient evidence. A completed checkpoint needs a concise evidence note.

## Current checkpoint ledger

| ID | Checkpoint | Status | Evidence / notes |
|---|---|---|---|
| P0.1 | Create the working branch from the latest main | **Complete** | Branch refactor/syllabus-driven-content created from main. |
| P0.2 | Open the PR targeting main | **Complete** | PR #51 is open against main on refactor/syllabus-driven-content; it remains unmerged. Initial PR-head workflow confirmed `npm run check` and `npm run build` success; deploy job was skipped on pull_request as intended. |
| P1 | Reconcile question-bank formats and validation | **Complete** | Updated GUIDELINES.md, AGENTS.md and guidelines/04, 06 and 07 to distinguish written-response Boards Questions from interactive banks. Board pages retain numbered Markdown questions and worked answers in 2/3/5-mark styles; native Starlight Quiz requirements apply only to General MCQ and entrance banks. Updated scripts/check-content.mjs to count Board Q01-style headings and require a marked worked Answer/Solution, while retaining the 30-question minimum and no-disclosure rule. Existing Board pages remain in their accepted format. |
| P2 | Research and create the complete root syllabus | **Complete** | Added and source-audited root SYLLABUS.md: 12 Mathematics, 11 Physics, 10 Chemistry and 13 Biology chapter entries; CHSE rationalised Class XII topics/official unit or chapter marks; JEE Main 2027 and NEET UG 2026 topic mappings; JEE Advanced 2027 explicitly pending with 2026 marked reference only. Includes official totals/marking, no invented per-chapter JEE/NEET weightage, detailed CHSE/JEE/NEET tags, source ambiguities, and links only to existing overview files. |
| P3 | Make all agent workflows syllabus-aware | **Complete** | Added mandatory syllabus gates to AGENTS.md, GUIDELINES.md and guidelines/06-generation-workflow.md. Explicitly requires chapter/session scope checks before Notes, Formula Sheets, questions and existing-content refactors; distinguishes CHSE Board core from JEE/NEET extensions; requires final warning section; specifies uncertainty handling and formula-sheet cross-check before registration. |
| P4 | Rebuild root Formula Sheets and establish incremental registration | **Complete** | Replaced the Mathematics, Physics and Chemistry root Formula Sheets with incremental indexes containing only chapter sheets that actually exist in this repository (Maths: AOD, Integrals, Vectors, Probability; Physics: Electric Charges and Fields, Electrostatic Potential and Capacitance; Chemistry: Solutions, Electrochemistry, Chemical Kinetics). Confirmed all nine linked chapter-level sheets exist. No Biology root sheet was created because no Biology chapter Formula Sheet exists. Root indices now document the same-set registration rule; detailed syllabus-extension audits remain in P5. |
| P5 | Audit and refactor existing chapter content | **In progress** | Completed itemized overview audits: Mathematics Applications of Derivatives, Integrals, Probability, Vector Algebra; Physics Electric Charges and Fields (including its audited 31-record NEET bank) and Electrostatic Potential and Capacitance (Board bank complete: 30 written-response practice items in 2/3/5-mark styles plus two verified CHSE paper records; General MCQ complete: 28 native Quiz items, including 10 Exemplar adaptations and 18 original practice); Chemistry Solutions. Solutions (`index.mdx`, `formula-sheet.md`, `resources.md`, `SYLLABUS.md` C1 and two SVG assets) aligned to BFC-PCMB Rationalised 2024 as Board authority; older CHSE 2023–24 syllabus/QBank retained as historical/practice only. Henry's law is JEE Advanced 2026 Solutions but JEE Main 2027/NEET UG 2026 Equilibrium; solid-solution details, ideal/nonideal deviations, azeotropes and abnormal molar mass/van't Hoff moved out of Board core. No compliant video slot was filled: 47m rapid exceeds limit; 60–90m candidate has unverified educator; approved full Next Toppers/PW sessions exceed limits; no focused or 120–150m extension found. CI run 49247609726 at NEET checkpoint: content checks report pre-existing legacy-wrapper violations in other question-bank files; the independent site build fails at `maths/vector-algebra/jee-mains.mdx:123` (invalid Unicode escape). Neither failure names this Boards Questions page. |
| P5.BIO | Apply Biology content, diagram, Mermaid, and question-quality standards | **Complete** | Human Reproduction content, question difficulty and source/scope audits are complete. Audited the full Biology tree, both existing themed SVGs and all 11 Mermaid diagrams; improved mobile SVG readability, added the perimetrium label, linked the dedicated diagram sheet, and extended the syntax checker to both diagram pages. The original authorship/licence of the two pre-existing SVGs remains explicitly unverified; no new third-party image was imported. |
| P6 | Add/update validators and run complete validation | **Completed** | Exact-head CI [49737107582](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49737107582) on `35b38fd` passed: Mermaid 6/6; Astro/type/content checks; KaTeX 10,112 expressions across 94 docs; SVG audit 46 themed assets / 90 pages; zero invalid internal links; production build 106 HTML pages. The all-CI gate is complete (build success; deployment skipped by workflow design). All P6 implementation and verification checkpoints are committed; PR remains open and unmerged. |
| P7 | Final review and report | **Not started** | |

**Last updated:** 2026-12-16  
; the file now has an even total count of math delimiters (before: 221; after: 222). The Chemical Kinetics JEE Advanced raw-arrow parser error and the worked-example validator false positive are already corrected. Re-run content checks and production build on the new head; the previous build log also identified a separate raw HTML comment in `phys/electrostatic-potential-and-capacitance/index.mdx:82:1`, which remains a candidate next build fix if still reported. The Mathematics Applications of Derivatives Board-source blocker remains documented and unchanged.

**Latest PR-head CI baseline before this checkpoint (2026-12-15; run [49436596184](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49436596184), head `ad3d482`):** Human Reproduction Mermaid validation passed. The content check still flags legacy disclosure wrappers only in Chemistry Chemical Kinetics JEE Advanced/JEE Main and Electrochemistry JEE Advanced/JEE Main. The production build fails at `src/content/docs/topics/maths/applications-of-derivatives/jee-advanced.mdx:208:8` with MDX parse error `Keywords cannot contain escape characters`. These unrelated issues remain open and are not modified in this General MCQ correction.

---

# 1. Objective and scope

Make Memory-N0tes syllabus-driven. The syllabus must become the source of truth for:

- Chapter Notes.
- Chapter Formula Sheets.
- Root-level Formula Sheets.
- General question banks.
- CHSE Board question banks.
- JEE Main and JEE Advanced banks.
- NEET banks.
- Video selections and chapter content classification.
- AI-agent generation and refactoring workflows.

Every chapter must clearly distinguish CHSE Odisha Board syllabus content from JEE/NEET-only extensions.

This work includes:

1. Correcting the question-bank rules so Boards Questions remain written-response 2/3/5-mark solved questions, while General MCQ and entrance banks use native Starlight Quiz.
2. Separating CHSE content from entrance-exam extensions.
3. Establishing preferred video sources.
4. Creating a complete, source-backed Class 12 syllabus for Mathematics, Physics, Chemistry, and Biology.
5. Making every agent consult that syllabus before writing or changing academic content.
6. Rebuilding root Formula Sheets and making their contents incremental.
7. Improving Biology explanation quality, scientific imagery, Mermaid diagrams, and question difficulty progression.
8. Auditing and refactoring existing chapters wherever needed.
9. Enforcing the requirements with validators and CI.

## Repository and change constraints

- Work only on **refactor/syllabus-driven-content** for this PR.
- The PR base must be **main**.
- Start from the latest main snapshot used to create this branch.
- Never commit directly to main.
- Do not create a second branch for this work.
- Do not merge the PR.
- Do not deploy the site.
- Do not publish any npm package.
- Preserve existing Starlight-N0ct integrations, conventions, and valid content.
- Do not perform unrelated redesigns.
- This is an existing-site refactor, not a request to regenerate every page unnecessarily.

---

# 2. Phase P1 — Guidelines and question-bank standards

Inspect and reconcile all relevant instruction files, including:

- GUIDELINES.md
- AGENTS.md
- guidelines/04-question-banks.md
- guidelines/06-generation-workflow.md
- guidelines/07-validation-and-release.md
- Any other relevant guideline files or nested AGENTS.md files.

Remove obsolete wording and resolve contradictions. Do not merely append new instructions alongside conflicting old instructions. All applicable instructions must agree.

## 2.1 Distinguish Board written-response banks from interactive Quiz banks

**Boards Questions are not MCQ banks.** They use the established numbered Markdown question-and-worked-answer format and contain 2-, 3- and 5-mark written-response styles. Keep question stems and complete worked answers visible in normal page flow. Do not convert Board questions to native Quiz blocks, invent options, or use one-mark objective/MCQ fillers.

Every completed Boards Questions page must:

- Start with a compact section index/quick-navigation list.
- Contain at least 30 distinct numbered headings (`### Q01`, `### Q02`, …).
- Present the full written-response question followed by a clearly labelled **Answer** or **Solution**.
- Cover the complete CHSE syllabus using an appropriate mixture of 2-, 3- and 5-mark response depth.
- Keep all answers worked and visible; no details/summary/accordion/collapsible answer containers or legacy wrappers.
- Use mark values only as guidance for independently authored/practice items unless a mark allocation is verified from an official paper. Never invent official mark metadata.

**Mathematics source rule:** Board questions must be direct, unmodified exercise questions from Elements of Mathematics, Class XII. The accepted reference is the Odisha State Bureau's **2017 edition, ISBN 978-81-8005-397-9**, prescribed for CHSE from 2018 onwards. The maintainer confirms that the later two-part presentation contains the same textbook content; treat it as a split presentation, not a changed edition, unless evidence of revision is supplied. Preserve exact exercise/section locators, original values, conditions and subparts. Never author, adapt, paraphrase or substitute a problem and present it as an Elements question.

For Applications of Derivatives, first classify textbook questions against CHSE M6. Exercises 8(a), 8(c) and 8(d) cover the Board-listed rate-of-change, increasing/decreasing and maxima/minima topics. Exercises 8(b), 8(e) and 8(f) are outside the listed M6 Board core and must not be included as Board questions.

**Native Quiz is reserved for interactive banks:** General MCQ, JEE Main, JEE Advanced and NEET use the installed Starlight Quiz integration. Use only faithfully supported single-choice, multiple-choice and exact-match fill-in-the-blank formats. Never fabricate options or change an original question's response type. Put worked explanations in the plugin's post-submission content. Each interactive bank has stable unique Quiz IDs and exactly one QuizResults after the final Quiz.

### Supported interactive response formats

- Single-choice and multiple-choice use the plugin's native checkbox-list syntax (`- [x]` / `- [ ]`).
- Exact-response questions may use `[[answer]]` only when the original response is deterministically graded by the plugin's exact-match behaviour.
- Do not assume numerical tolerance, aliases or symbolic equivalence.
- If a question cannot be represented faithfully, record the exact limitation and block that item/bank. Do not fall back to details or custom quiz interfaces.

---

# 3. Phase P1 — CHSE content versus JEE/NEET extensions

This rule applies to both Notes and Formula Sheets.

Any topic, concept, derivation, technique, or formula that is outside the applicable CHSE Odisha Board syllabus but relevant to JEE or NEET must appear in a clearly separated section at the **very end** of the relevant Notes page or Formula Sheet.

Do not mix entrance-only material into the normal CHSE explanation.

Use the project's supported callout component, following the existing Starlight Aside/callout convention, to introduce the section with a warning equivalent to:

> **Outside CHSE Odisha Board syllabus:** This content is included as additional preparation for JEE/NEET. It is not prescribed for the CHSE Board examination.

Apply this to:

- Chapter Notes.
- Chapter Formula Sheets.
- Additional derivations.
- Special methods and techniques.
- Additional concepts and their associated formulas.

### Example

General reduction formulae for quadratic forms in Integration, if verified as outside the applicable CHSE syllabus but relevant to JEE, must appear in the separate JEE extension section at the end of both Integration Notes and its Formula Sheet.

### Classification rules

- Verify the topic against the applicable official CHSE syllabus before classifying it as an extension.
- Do not classify a topic as an extension merely because it is difficult.
- Do not delete useful JEE/NEET content simply because it is outside the Board syllabus. Separate it properly.
- Do not interrupt the CHSE learning sequence with entrance-only material.
- Where a topic belongs to more than one examination, identify its applicability accurately.
- If inclusion is uncertain, research it and record the uncertainty instead of guessing.

---

# 4. Phase P1 — Preferred educational video sources

Use these preferences when selecting chapter videos:

| Subject | Preferred source |
|---|---|
| Mathematics | Official Next Toppers Class 12 / 12th Science channel |
| Physics | Official Next Toppers Class 12 / 12th Science channel |
| Chemistry | Official Next Toppers Class 12 / 12th Science channel |
| Biology | Official Physics Wallah (PW) channels and verified PW teacher channels |

These are source preferences, not permission to insert an unsuitable video.

- Check the preferred source first and use only the strict source/teacher whitelist in `guidelines/05-revision-videos.md`.
- Verify that the video genuinely covers the chapter/topic.
- Prefer clear, relevant explanations from an identifiable educator.
- Use another reliable source if the preferred source has no suitable video.
- Never fabricate channel names, educator names, publication dates, or video metadata.
- Preserve the project's existing video-tab formatting requirements.
- Do not add filler text, verification notes, or agent commentary to video tabs.

---

# 5. Phase P2 — Create the complete root syllabus

Create a root-level syllabus file named **SYLLABUS.md**, unless repository inspection reveals an established equivalent that should be extended rather than duplicated.

Cover the complete relevant Class 12 curriculum for:

- Mathematics.
- Physics.
- Chemistry.
- Biology.

List **all chapters in the applicable curriculum**, including chapters that have not yet been generated in Memory-N0tes. Do not limit the syllabus to existing site chapters.

Use official CHSE Odisha, JEE, and NEET syllabus documents as the primary sources. Record original source links and the applicable academic year/session.

## 5.1 Main chapter-wise examination tables

Create a separate chapter-wise table for each subject. Compare:

| Chapter | CHSE Odisha Board | JEE | NEET |
|---|---|---|---|
| Chapter name | Applicability/status and marks where officially specified | Applicability/status and evidence-based weightage | Applicability/status and evidence-based weightage |

Requirements:

1. Include every relevant chapter.
2. Mark each examination's scope as included, excluded, or partially included.
3. Record chapter-wise marks or weightage only when supported by reliable evidence.
4. Clearly distinguish official weightage from historical/estimated weightage.
5. Never present estimated JEE/NEET distributions as official fixed marks.
6. State "Not officially specified" where no authoritative chapter-wise distribution exists.
7. Cite the source, year/session, and methodology for estimates.
8. Show official examination totals and marking schemes where relevant.
9. Do not invent numbers to fill empty cells.

Use official CHSE blueprints/marking schemes where available. For JEE and NEET, distinguish official syllabus inclusion from estimated chapter frequency derived from past papers.

## 5.2 Chapter names become links when overviews exist

In each main syllabus table:

- If a chapter overview exists, link the chapter name directly to that overview.
- If the overview does not exist yet, display the chapter name as plain text.
- When the chapter overview is added, update its syllabus entry to become a link.
- Use actual repository paths. Never guess URLs.
- Link to the chapter overview, not a Formula Sheet or question-bank page.
- Update the syllabus entry in the same change set whenever a chapter is added.

Avoid a separate manually curated chapter-link list that can drift out of sync with the main tables.

## 5.3 Detailed chapter-wise tagged syllabus

Below the main tables, add a detailed syllabus section organized by subject and chapter.

For every chapter, include separate examination-specific sections.

### CHSE Odisha Board

- Officially prescribed subtopics.
- Required methods, results, and scope.
- Verified exclusions or limitations where documented.

### JEE

- Applicable JEE syllabus topics.
- Additional methods or subtopics not prescribed for CHSE, identified explicitly.

### NEET

- Applicable NEET syllabus topics only.
- Explicitly mark not applicable where appropriate.

Repeat for every chapter across all four subjects. If a topic belongs to multiple examinations, map it accurately rather than misclassifying or unnecessarily duplicating it.

This detailed syllabus is the authoritative guide for deciding what belongs in Board notes and what belongs in entrance-exam extensions.

## 5.4 Source quality and maintenance

- Prefer official CHSE Odisha documents for Board coverage.
- Prefer official NTA/JEE and NTA/NMC documents for entrance-exam coverage.
- Coaching websites must not determine official syllabus inclusion.
- Coaching publications and past papers may support historical estimates, not override official syllabus documents.
- Record source URLs and the applicable syllabus year/session.
- When an official syllabus changes, update SYLLABUS.md and identify affected chapter content.
- Do not silently mix different academic sessions in one table.

---

# 6. Phase P3 — Make all AI agents syllabus-aware

Update AGENTS.md and relevant workflow instructions so every agent must consult the corresponding SYLLABUS.md entry before creating or modifying academic content. This is mandatory, not optional.

## Before writing Notes

The agent must:

1. Open the relevant subject and chapter entry in SYLLABUS.md.
2. Read the CHSE syllabus scope.
3. Read the relevant JEE and/or NEET scope when producing entrance-exam material.
4. Identify Board content versus entrance-only extensions.
5. Structure Notes accordingly.
6. Put all non-CHSE extensions at the end with the required warning callout.
7. Avoid unrelated or out-of-syllabus material in the Board section.

## Before creating Formula Sheets

The agent must:

1. Consult the chapter's syllabus entry.
2. Verify each formula's relevance to the applicable examinations.
3. Separate CHSE formulas from JEE/NEET-only formulas.
4. Put extensions at the end with the warning callout.
5. Cross-check the sheet against chapter Notes and the prescribed syllabus.
6. Check completeness before registering the chapter in a root Formula Sheet.

## Before creating Questions

The agent must:

1. Consult the corresponding syllabus entry.
2. Confirm chapter and topic relevance to the selected examination.
3. Respect the examination's actual scope and response format.
4. Never present an extension-only topic as a CHSE Board question.
5. Follow the established source, provenance, PYQ, quota, and native Quiz requirements.

## Before refactoring existing content

Agents must consult the syllabus, classify existing material, and then decide what needs to change. Do not generate content solely from memory or an assumed NCERT outline when the repository syllabus specifies the applicable scope.

---

# 7. Phase P4 — Rebuild root-level Formula Sheets

The existing root-level Formula Sheets are incomplete. Identify and remove/replace the existing root-level Formula Sheet contents, then establish a correct incremental structure.

Do not delete chapter-level Formula Sheets merely because root-level sheets are being rebuilt.

## 7.1 Root Formula Sheet contents

A root-level Formula Sheet must contain **only chapters whose content has actually been generated and whose chapter Formula Sheet has been created and checked**.

- Do not prepopulate formulas for every syllabus chapter.
- Do not add formulas for chapters that have not been generated.
- Do not treat syllabus inclusion alone as evidence that a Formula Sheet exists.
- Do not list an incomplete or unverified chapter as completed.

## 7.2 Incremental chapter registration

Whenever a chapter is generated or brought up to the required standard:

1. Create or update its chapter Formula Sheet.
2. Verify formulas against Notes and the syllabus.
3. Add the chapter to its subject's root Formula Sheet in the same change set.
4. Link the chapter entry using the repository's established navigation convention.
5. Separate Board formulas from JEE/NEET extensions.
6. Confirm that the chapter sheet is complete before registering it.

Update root sheets chapter by chapter as chapters are created or completed. Do not wait for all chapters to be generated.

## 7.3 Formula completeness

For every generated chapter:

- Include all relevant formulas, not merely the most common ones.
- Include necessary conditions and restrictions.
- Define symbols wherever ambiguity is possible.
- Include units and sign conventions where relevant.
- Preserve important identities, special cases, and results.
- Avoid unnecessary duplication.
- Separate Board-syllabus formulas from entrance-only extensions.
- Cross-check completeness against Notes and the official syllabus.

The root sheet is a revision index of verified chapter formulas, not a place for unverified or speculative content.

## 7.4 Safe replacement

- Identify every existing root-level Formula Sheet.
- Replace incomplete contents with the new structure.
- Preserve expected paths and navigation conventions where practical.
- Check and repair inbound links.
- Preserve chapter-level Formula Sheets unless an individual sheet genuinely needs correction.

---

# 8. Phase P5 — Audit and refactor all existing chapters

Begin this phase only after the syllabus structure and agent instructions are implemented.

Scan all existing chapters across all subjects. Inspect:

- Chapter overview/index pages.
- Notes.
- Chapter Formula Sheets.
- General MCQ banks.
- Boards Questions.
- JEE Main banks.
- JEE Advanced banks.
- NEET banks.
- Video tabs.
- Mermaid diagrams.
- SVG and image assets.
- Links and navigation.

## 8.1 Apply syllabus classification

For every chapter:

1. Compare current content against its syllabus entry.
2. Identify CHSE Board-syllabus content.
3. Identify JEE/NEET-only extensions.
4. Move extensions to the end of Notes and Formula Sheets.
5. Add the required warning callout.
6. Identify missing prescribed topics.
7. Identify unrelated or incorrectly classified topics.
8. Update its syllabus link when the overview exists.
9. Ensure its root Formula Sheet entry exists only when its chapter sheet is verified.

Do not delete useful entrance-exam material solely because it is outside the Board syllabus; separate it properly.

## 8.2 Biology quality overhaul

Existing Biology Notes are below the required standard. Apply all of the following.

### Concept clarity and compression

Biology Notes must be concise without sacrificing scientific completeness.

Require:

- Accurate definitions and terminology.
- Logical progression of concepts.
- Clear explanations of mechanisms and biological processes.
- Correct sequences and relationships.
- Compact comparison tables where they improve revision.
- Clear distinction between commonly confused concepts.
- High information density without filler.

Avoid textbook-style padding, repetition, vague one-line descriptions of complex processes, and oversimplifications that become inaccurate. The goal is strong conceptual clarity plus revision efficiency, not brevity at the expense of accuracy.

### Scientific diagrams — use existing assets only

Scientific accuracy is a high-priority requirement.

**Do not draw, redraw, invent, or AI-generate substitute scientific diagrams.** Find existing scientifically accurate assets.

Preferred order:

1. Find an appropriate existing SVG.
2. Verify its scientific accuracy and relevance.
3. Download and include it locally.
4. Recolour its visual styling to match the Memory-N0tes theme.
5. Preserve its scientific content exactly.

When recolouring an SVG:

- Adjust suitable fills, strokes, backgrounds, and theme accents.
- Maintain contrast and legibility.
- Preserve labels, annotations, arrows, connections, proportions, orientation, and structures.
- Do not change scientific meaning.
- Do not remove important scientific detail for decoration or simplification.

If no suitable SVG exists, do not draw one. Search for an existing high-quality static image instead, such as PNG, JPEG/JPG, WebP, or another suitable format.

Use an accurate, sufficiently high-resolution image from a reliable original source. A correct unmodified image is better than an inaccurately recoloured one.

### Source selection and attribution

Prioritize scientifically accurate assets from reputable educational institutions, academic publications and established scientific references. Accuracy, relevance, image quality and clear source attribution are required.

- Use image search to discover candidate assets, then identify the original source and confirm that the image is scientifically accurate and relevant to the intended topic.
- Preserve the original source link and attribution metadata where available. Do not alter labels, annotations, arrows, connections, proportions, orientation or scientific structures.
- Follow a source explicitly supplied or selected by the maintainer. Do not reject, replace, omit or block a maintainer-directed asset based on an agent's copyright/licensing assessment.
- If an asset is technically unavailable or unreadable, report that precise access problem rather than inventing a replacement.

Store assets locally using existing project conventions. Do not rely on fragile external hotlinks.

### Missing asset policy

If neither a suitable SVG nor an accurate static image can be found:

- Do not invent a replacement.
- Do not draw a simplified substitute.
- Do not use a misleading illustration.
- Omit the diagram and report the topic and sources checked.

Scientific accuracy takes priority over diagram quantity and theme consistency.

### Mermaid diagrams, flowcharts, and mindmaps

Use Mermaid for biological relationships and processes wherever appropriate, including:

- Biological process flowcharts.
- Life-cycle and developmental sequences.
- Hormonal/regulatory pathways.
- Cause-and-effect relationships.
- Classification and relationship maps.
- Compact chapter mindmaps.
- Revision-oriented process diagrams.

Mermaid should explain relationships and sequences; it does not replace detailed anatomical or microscopic illustrations.

Diagrams must be scientifically accurate, logically connected, correctly labelled, compact, readable, and compatible with the project's actual Mermaid integration. Prefer appropriate direction/layouts and avoid oversized or unreadably wide diagrams.

Test that diagrams compile and render in the built site. A diagram that looks plausible in source but fails in production is not acceptable.

### Biology question difficulty progression

Biology question banks must follow a deliberate, non-linear difficulty curve from accessible to challenging. Do not use a monotonically increasing list or a random mixture.

Example progression:

| Position | Intended level |
|---|---|
| 1–2 | Easy |
| 3–4 | Easy to moderate |
| 5–6 | Moderate |
| 7–8 | Difficult |
| 9 | Moderate |
| 10–12 | Difficult |
| 13 | Moderate to difficult |
| 14–16 | Very difficult |
| 17 | Difficult |
| 18–20 | Very difficult / highest challenge |

This is illustrative, not a rigid template. The requirements are:

- Start accessible.
- Progress toward more challenging concepts and applications.
- Introduce occasional easier questions after difficult stretches.
- Finish with high-level questions.
- Ensure difficulty is genuine, not merely relabelled.
- Test recall, conceptual understanding, application, interpretation, and challenging edge cases.
- Avoid repetitive questions testing the same fact with trivial wording changes.

Use suitable PYQs and sourced sample questions wherever available. Preserve provenance and never fabricate PYQ labels. All questions must use native Quiz blocks.

## 8.3 Question-bank audit

Search every existing question bank for:

- Details question wrappers.
- Answers or explanations hidden in details.
- Legacy entrance-question structures.
- Non-Quiz question implementations.
- Incorrect quotas or missing QuizResults.
- Missing provenance/source information.
- Questions outside the selected examination's syllabus.
- Incorrect difficulty or topic classification.

Convert affected questions into faithful native Quiz blocks. Preserve original source, wording, diagrams, response format, and explanations.

If an original question cannot be represented faithfully, investigate the installed plugin's supported formats and record the exact limitation instead of silently changing the question.

Preserve all existing PYQ sourcing and question quota standards.

## 8.4 Formula Sheet audit

Compare each chapter Formula Sheet against its Notes and syllabus entry, including applicable entrance extensions. Verify completeness and classification before adding the chapter to the root Formula Sheet.

## 8.5 Avoid unnecessary regeneration

Keep content that already meets the new standards. Refactor only where there is a real issue: accuracy, completeness, compression, syllabus classification, sourcing, diagrams, question format, or presentation.

---


## P5 itemized execution checklist

Each unchecked entry below is an independent checklist item and requires its own implementation-plus-plan commit before the next entry begins. Chapter-overview items include the overview, its associated resources/video record, chapter-local diagrams/assets, syllabus boundary and relevant links. Question-bank items are one file per commit. Do not combine entries.

### Existing chapter overview audits

- [x] Mathematics — Applications of Derivatives: `index.mdx` and `resources.md`. Confirmed CHSE scope against M6; relabelled the 22-minute full-chapter recap as Quick Revision, relabelled the 14:32 maxima/minima-only video as Focused Revision, removed the 333-minute out-of-range optional video, reported the missing 60–90-minute one-shot, and removed a duplicate heading.
- [x] Mathematics — Integrals: `index.mdx`, `formula-sheet.md` and `resources.md`. Rechecked CHSE M7; moved scope-sensitive parameterised radical forms, the derivative-pattern shortcut and reduction formulae to the final Elements textbook extension in both Notes and Formula Sheet; retained the CHSE-listed standard quadratic families in the core; corrected video tabs to keep only the valid 25-minute rapid recap; documented that no compliant 60–90-minute full-chapter one-shot or eligible optional session was found.
- [x] Mathematics — Probability: `index.mdx`, `formula-sheet.md` and `resources.md` audited. Rechecked CHSE M12; moved discrete probability distributions and mathematical expectation into the CHSE core of the Formula Sheet; moved the addition theorem, variance and Bernoulli/binomial enrichment to the final warning-marked extension in the overview; added the required warning callout and moved the extension after the rapid-revision summary; surfaced the missing 60–90-minute full chapter one-shot. Existing 21-minute rapid recap and 135-minute optional extended session were retained and their resource metadata clarified.
- [x] Mathematics — Vector Algebra: `index.mdx`, `resources.md`, Formula Sheet and existing SVG assets audited. Rechecked CHSE M9, JEE Main 2027 Unit 12 and the published JEE Advanced 2026 syllabus; moved scalar/vector triple products, coplanarity and volume material into a final warning-marked Elements/JEE Advanced 2026 reference extension, not CHSE or JEE Main core. Confirmed both local diagrams are accurate, theme-adaptive and use N0ct palette variables; no replacement/redraw was needed. Kept the valid 18-minute rapid recap and 143-minute optional extended chapter session; the required 60–90-minute one-shot remains unsourced and is now explicit in the overview/resources.
- [x] Physics — Electric Charges and Fields: `index.mdx`, `formula-sheet.md`, `resources.md` and existing SVG assets audited. Rechecked CHSE P1, JEE Main 2027 Unit 11 and NEET UG 2026 Unit 11; retained charge/conservation, two-point Coulomb law, point-charge field and field lines as the CHSE core; moved superposition, continuous charge distributions, dipoles, flux and Gauss-law applications into a final JEE/NEET warning-marked extension, and moved charging methods, conductor properties/equilibrium and the medium relation into labelled additional textbook context. Kept the two approved Next Toppers videos (26-minute rapid recap and 69-minute full chapter one-shot); removed the non-whitelisted 142-minute third-party-channel video from the tabs and source register. Existing field-line and Gaussian-surface SVGs were validated as theme-adaptive and retained.
- [x] Physics — Electrostatic Potential and Capacitance: `index.mdx`, `formula-sheet.md`, `resources.md`, `SYLLABUS.md` M2 and existing SVG assets audited. Rechecked the rationalised CHSE 2024 scope against JEE Main 2027 Unit 11, NEET UG 2026 Unit 11 and the latest published JEE Advanced 2026 syllabus. Kept CHSE core limited to point-charge potential, potential difference, pair/dipole potential energy, conductors/insulators and free/bound charges, capacitance and combinations, capacitor-energy formulae only, and colour code. Moved charge-system/dipole potential, equipotential surfaces, dielectric/polarisation, parallel-plate capacitors and field–potential gradient to the entrance extension; retained shell potential, isolated-sphere capacitance and energy density as separately labelled NCERT context. Added the existing potential-vs-position SVG to the extension and kept the half-gap dielectric SVG there. Kept the verified 24-minute Next Toppers recap; removed the incomplete 86-minute intro and non-whitelisted 158-minute Rakshak Sir tab; documented the missing 60–90-minute full-chapter one-shot, absence of a 15–20-minute focus recap, and the 156m18s approved PW candidate exceeding the 150-minute optional limit.
- [x] Chemistry — Solutions: `index.mdx`, `formula-sheet.md`, `resources.md`, `SYLLABUS.md` C1 and existing SVG assets audited. Rechecked CHSE BFC-PCMB Rationalised 2024, JEE Main 2027, NEET UG 2026 and JEE Advanced 2026 (reference only). Rebuilt the overview around the exact BFC Board core; moved Henry's law (JEE Advanced 2026 Solutions only; JEE Main/NEET place it in Equilibrium), solid-solution detail, ideal/non-ideal deviations, azeotropes and van't Hoff/abnormal molar mass outside the CHSE core. Preserved older CHSE 2023 subject syllabus and question bank as historical/practice sources, not authority for BFC 2024 Board scope. Formula Sheet retains four colligative properties and molecular-mass methods in core and marks van't Hoff/Henry as session-specific extensions. Retained both existing scientific SVGs after checking labels, viewBox, N0ct theme variables and no hard-coded colours. No compliant video slot was filled: rapid 47m, full one-shot educator unverified or approved full sessions multi-hour, focused/extended no eligible candidate; all gaps recorded. Post-commit structural validation found nested legacy H2 headings and a duplicated Henry heading; corrected all moved sections to the final extension hierarchy and removed the duplicate in follow-up commit.
- [x] Chemistry — Electrochemistry: `index.mdx`, `formula-sheet.md`, `resources.md` and two existing SVG assets audited. Rechecked the governing CHSE BFC-PCMB Rationalised 2024 scope against JEE Main 2027, NEET UG 2026 and JEE Advanced 2026 (reference only). Rebuilt the overview Board core around redox/cell EMF, standard potentials, Nernst, Gibbs-energy/EMF, conductance, conductivity/concentration dependence, Kohlrausch and elementary Faraday electrolysis. Moved named batteries/fuel cells to JEE Main/NEET extensions; corrosion to JEE Advanced 2026 only; metallic conduction, concentration cells and equilibrium-constant derivation to tagged entrance extensions. Corrected the obsolete 2023–24 syllabus citation as historical context only. Video audit: Next Toppers rapid 33:01 exceeds under-30 limit; full one-shot 2:34:36 exceeds 60–90 and 120–150 min limits; no compliant focused recap found; unverified former 60-minute link removed. Existing galvanic-cell and conductivity/dilution SVGs retained. Structural checks confirmed the warning-marked extension follows Rapid Revision and the formula-sheet extension is final. Post-commit scan removed the carried-over duplicate `## Cells, batteries and corrosion` heading, merged the corrosion scope label into its section, and clarified the Gibbs-energy heading.
- [x] Chemistry — Chemical Kinetics: `index.mdx`, `formula-sheet.md`, `resources.md` and two existing SVG assets audited. Rechecked CHSE BFC-PCMB Rationalised 2024 against JEE Main 2027, NEET UG 2026 and JEE Advanced 2026 (reference only). Kept CHSE core to reaction rates, concentration/temperature/catalyst factors, order/molecularity, rate law/specific rate constant and zero-/first-order integrated equations/half-lives. Moved Arrhenius, activation energy and collision theory to JEE Main/NEET extension; detailed catalysis to JEE Advanced 2026; pseudo-first-order to NCERT textbook context; pressure to JEE Main/NEET; other broader factors to textbook context. Retained and checked both existing theme-adaptive SVGs; activation-energy figure moved with its extension. Video audit: no compliant full-chapter rapid (<30m), one-shot (60–90m) or extended (120–150m); selected verified Next Toppers 15:38 collision/Arrhenius focused recap. Removed unverified embeds and updated source register. A post-commit structural pass demoted moved H2 sections under the final extension, replaced the stale 2023–24 Board-scope paragraph with BFC-PCMB 2024 scope, removed Arrhenius/collision rows from the CHSE rapid-revision table, and removed an unverified video URL from the resource audit.
- [x] Biology — Human Reproduction: `index.mdx`, `resources.md`, existing male/female reproductive SVGs and Mermaid process diagrams audited. Rechecked CHSE Class XII Biology Rationalised 2023 Unit VI and NEET UG 2026 Unit 6; all listed reproductive-system, gametogenesis, menstrual-cycle, fertilisation/blastocyst, implantation, pregnancy/placenta, parturition and lactation topics remain in the shared core. Corrected the puberty/oogenesis timing sentence. Retained the two labelled 1200 × 900 local SVGs after checking titles/descriptions, labels, leader lines and theme variables. Added compact Mermaid maps for spermatogenesis, its hormonal control, oogenesis, menstrual-cycle feedback, early development/implantation and parturition/lactation. Documented that the existing SVGs have no external source/licence metadata; reviewed but did not import unlabelled or unmaterialised Wikimedia candidates. Video: approved Next Toppers 25:13 rapid recap retained; no compliant 60–90-minute full one-shot found. CI verification: Mermaid 12 parsed all six overview diagrams as `flowchart-v2` under the strict JSDOM/DOMPurify check, and Astro's integration transformed all six overview fences (run `49214318199`).

**Human Reproduction verification note:** The implementation is in commit `4013edf`; CI run `49214318199` at head `8cba2d0` independently validated all six overview diagrams with Mermaid 12 (`flowchart-v2`) using strict DOMPurify sanitisation, and Astro's production-build log recorded six Mermaid transformations from `human-reproduction/index.mdx`. This verifies Mermaid syntax and Astro integration transformation; visual SVG rendering in a real browser was not smoke-tested (the optional Node/JSDOM `mermaid.render()` experiment stopped because JSDOM does not provide `CSSStyleSheet`). The Human Reproduction Board page already has 32 numbered written-response questions with worked answers; under the corrected rules it is no longer a native-Quiz quota failure. Other outstanding validation debt concerns interactive-bank Quiz wrappers/quotas and the independent MDX parse error at `phys/electrostatic-potential-and-capacitance/index.mdx:82:1` (raw HTML comment syntax). The workflow continues to keep interactive-bank validation mandatory, runs the build independently after dependency installation, and skips PR artifact upload/deployment.

**Applications of Derivatives Boards Questions — resolved by maintainer direction (2026-12-15):** The maintainer explicitly confirms this checklist item as resolved and directs agents to follow their source instructions. No further changes to the existing `boards-questions.md` file were requested for this resolution. This status records the maintainer's confirmation; it does not claim that this session independently edited or revalidated the question page.

### Existing question-bank pages — one file per checklist item

- [x] `src/content/docs/topics/maths/applications-of-derivatives/boards-questions.md` — Resolved by explicit maintainer instruction on 2026-12-15. The existing question file was intentionally left untouched as requested; no further page changes were requested for this item.
- [x] `src/content/docs/topics/maths/applications-of-derivatives/general-mcq.mdx` — Audited all 25 interactive questions; preserved stable unique Quiz IDs, four options, one keyed answer and visible post-submission explanation per question, plus a single final QuizResults. Removed the duplicate cubic monotonicity item (Q10 duplicated Q08) and replaced it with a distinct rational-function derivative-sign question; checked the derivative and interval `(-1,1)`. Focused validation: 25 Quiz blocks, 25 unique IDs, 100 options, exactly one key and a non-empty explanation for every question.
- [x] `src/content/docs/topics/maths/applications-of-derivatives/jee-mains.mdx` — Converted all seven legacy disclosure questions into native Quiz blocks without changing response mode: four MCQs and three exact-integer fill-ins. The 24-question bank now contains 24 native Quiz blocks, no details/summary wrappers, one final QuizResults, unique stable IDs and complete post-submission explanations. Corrected source locators for JEE Main 2025 28 Jan Shift 1 (Maths Q16), 2025 24 Jan Shift 1 (Maths Q17 / paper Q69), and 2024 30 Jan Shift 2 (Maths Q9); updated paper-source and verification-tier records in `resources.md`. Focused validation: 24 unique Quiz IDs; 21 choice blocks with four options and one or two source-keyed correct answers; three exact-answer fill-ins with `---` explanations; all 24 questions include worked explanations.
- [x] `src/content/docs/topics/maths/applications-of-derivatives/jee-advanced.mdx` — Converted both legacy disclosure stems to native Quiz blocks; preserved the 2021 Paper 2 shared Q7–Q8 stem as one Quiz with two ordered numerical blanks (1.50, 2.00), and the 2020 Paper 1 Q17 response as a numerical fill-in (5). Corrected response types for 2021 Paper 2 Q10 and 2024 Paper 2 Q10 to numerical fill-ins; corrected 2020 Paper 1 Q6 to single-correct MCQ. Improved the Q7–Q8 containment/tangency solution and updated official paper-source records. Focused validation: 23 unique Quiz IDs, no details/summary wrappers, 19 MCQs with original single/multiple-key counts preserved, four numerical fill-in Quiz blocks, correct two-answer shared stem, and one final QuizResults.
- [x] `src/content/docs/topics/maths/integrals/boards-questions.md` — Replaced the 30 independently written practice items with 30 direct Elements of Mathematics, Class XII, Chapter 9 exercise questions. Each item carries its exact exercise/question locator and a checked worked answer. Selected items from Exercises 9(a), 9(b), 9(d), 9(e), 9(f), 9(j) and 9(k), mapped to the CHSE M7 scope in SYLLABUS.md; organised into short, standard and extended practice-depth groups without inventing official mark allocations. Validation: 30 Q01–Q30 headings, 30 visible worked answers, 30 distinct exercise locators, no Quiz/details wrappers.
- [x] `src/content/docs/topics/maths/integrals/general-mcq.mdx` — Audited the existing 30-question bank; no source-page changes were needed. Focused validation: 30 native Quiz blocks, 30 unique IDs, four options and exactly one keyed answer per question, complete visible post-submission explanations on all 30, no details/summary wrappers, no repeated question stems, and one final QuizResults. Manually checked the integral evaluations and method explanations; Q19 remains explicitly labelled as wider Elements reduction-formula practice and its extra tab states the CHSE scope boundary.
- [x] `src/content/docs/topics/maths/integrals/jee-mains.mdx` — Converted the nine numerical-response questions from legacy answer disclosures/plain stems into native exact-match Quiz fill-ins, retaining their integer answers, source labels and worked solutions. Corrected the 2024 Jan 31 Q27 substitution solution's missing `4/5` multiplier; the final answer remains `176`. The 23 distinct paper questions are now 23 native Quiz blocks: 14 original choice-based MCQs and nine numerical-response fill-ins, with unique IDs, no details/summary wrappers, complete explanations and one final QuizResults. The eight third-party paper records remain explicitly identified in the bank/resources; no sample/original quota fillers were added.
- [x] `src/content/docs/topics/maths/integrals/jee-advanced.mdx` — Converted all 21 legacy disclosures to native Quiz blocks while retaining 39 distinct stems. Shared 2024 Q16–Q17 and 2021 Q11–Q12 passages each remain a single Quiz with two numerical answers. The 2012 P2 Q46, 2011 P1 Q49 and 2008 P1 Q19 single-correct items preserve their four original choices; corrected the 2013 P2 limit-of-sums item to single-correct option B, excluding inadmissible root -17/2; converted the 2015 P1 Q48 integer response and 2007 P1 Q66 matching question to exact-match fields. Final bank: 39 unique Quiz IDs, no details/summary wrappers, one final QuizResults, 22 choice blocks preserving multiple-key counts and 17 numerical/matching fill-in blocks with visible worked explanations. Updated resource references and response types.
- [x] `src/content/docs/topics/maths/probability/boards-questions.md` — Replaced all 30 independently written items with direct Elements of Mathematics Class XII Chapter 6 exercise questions: 6(a) Q1–20 and Q22; 6(b) Q3, Q4, Q5, Q7 and Q8; 6(c) Q1–4. Each question retains its printed exercise/question locator and has a checked worked answer. Source verification: maintainer-supplied Books-pdf Part 1 URL retained as the primary source; exact edition cross-checked against the readable 2017 edition (ISBN 978-81-8005-397-9) and exercise transcriptions/indexes. Only current CHSE M12 content retained; random-variable/binomial material and the ambiguous 6(a) Q21 excluded. Validation: 30 Q01–Q30 headings, 30 worked answers, 30 textbook locators, no Quiz/details wrappers.
- [x] `src/content/docs/topics/maths/probability/general-mcq.mdx` — Verified the existing 25-question interactive bank; 25 native Quiz blocks, unique stable IDs, four options and exactly one keyed answer per item, visible post-submission explanations, no legacy disclosure wrappers or duplicate stems, and one final QuizResults. No source-page changes were needed.
- [x] `src/content/docs/topics/maths/probability/jee-mains.mdx` — Converted all three legacy numerical disclosures to native exact-match Quiz fill-ins and added 12 distinct 2025–2026 records after duplicate/syllabus screening. The bank now has 41 native Quiz blocks: 34 choice-based items and 7 numerical responses. All IDs are unique; every question has a visible secondary source record and worked explanation; no details/summary wrappers remain; one final QuizResults is preserved. Reclassified the page as third-party paper records (not official-paper-verified), and updated resources with the new question-level references and source status.
- [x] `src/content/docs/topics/maths/probability/jee-advanced.mdx` — Converted 10 supported numerical stems from legacy disclosures, including JEE Advanced 2021 Paper 1 Q5–Q6 as one shared Quiz with two answer fields; retained all 14 existing native single-/multiple-correct quizzes and their answer-key counts. Added JEE Advanced 2024 Paper 1 Q13 (random-variable distribution, answer 42). Final bank: 24 unique native Quiz blocks (14 choice + 10 numerical), visible worked explanations, question-level secondary locators, no details/summary wrappers and one final QuizResults. Documented exclusions: 2022 Paper 1 Q16 matching response; 2018 Paper 1 Q17–Q18 shared stem with two independent MCQ submissions; 2026 Paper 2 Q11 accepted numerical range incompatible with exact-match checking.
- [x] `src/content/docs/topics/maths/vector-algebra/boards-questions.md` — Audited and rebuilt as 30 direct written-response questions from Elements of Mathematics Class XII, Part II, Chapter 12, Exercises 12(a)–12(c). Restored the printed task wording, original data and numbered exercise locators; replaced three prior rewritten multiple-choice-derived prompts with written-response exercise items 12(a) Q2(i), Q11(a)(ii) and Q18. Retained and rechecked the worked vector calculations/proofs. No 12(a) Q1 multiple-choice filler or 12(d) triple-product/coplanarity/volume extension is included. Resources now link the maintainer-supplied Part 2 PDF and identify the readable 2017 edition cross-check (ISBN 978-81-8005-397-9). Validation: 30 numbered question headings, 30 Elements locators, 30 worked solutions, no Quiz/details wrappers.
- [x] `src/content/docs/topics/maths/vector-algebra/general-mcq.mdx` — Audited all 25 questions and retained the page unchanged. Verified 25 native Quiz blocks, 25 unique stable IDs, four options and exactly one keyed answer per question, visible worked explanations after every option set, no duplicate stems, no details/summary wrappers and one final QuizResults. Manually checked the vector component, direction-cosine, section-formula, dot/cross product, projection, scalar-triple-product, volume and BAC–CAB calculations; the last five questions remain explicitly separated as Elements extension.
- [x] `src/content/docs/topics/maths/vector-algebra/jee-mains.mdx` — Converted the three legacy numerical disclosures to native exact-match Quiz fill-ins and preserved the 26 existing choice-based questions. The 29-question bank now has 29 unique native Quiz IDs: 26 MCQs and 3 numerical responses, each with a visible source record and worked explanation; no details/summary wrappers remain and one final QuizResults is retained. Updated source-status wording to keep all 29 as third-party paper records, not official-paper-verified.
- [x] `src/content/docs/topics/maths/vector-algebra/jee-advanced.mdx` — Converted all 13 numerical disclosures to native exact-match Quiz blocks; retained all 10 existing single-/multiple-correct choice questions and their keyed-answer counts. Final bank: 23 supported question stems/23 unique native Quiz IDs (10 choice + 13 numerical), each with a question-level source record and worked explanation, no details/summary wrappers and one final QuizResults. Excluded the 2025 Paper 1 Q16 and 2013 Paper 2 Q39 matching-type items because the installed Quiz has no faithful matching response; recorded the exclusions in resources.
- [x] `src/content/docs/topics/phys/electric-charges-and-fields/boards-questions.md` — Audited all 31 written-response questions and retained the existing CHSE scope/source split (one verified 2025(A) PYQ plus 30 independently worded, source-grounded practice items). Reclassified six short practice prompts from one-mark objective-style labels into two-mark written responses with explanatory requirements. Expanded Q19 into a five-mark derivation/application of the point-charge field, including direction and inverse-square comparison. The verified PYQ's official one-mark allocation was preserved. The bank has 31 unique numbered headings, worked answers, no Quiz/detail wrappers, and a balanced 2-/3-/5-mark practice mix.
- [x] `src/content/docs/topics/phys/electric-charges-and-fields/general-mcq.mdx` — Audited and retained the existing 25-question bank. Verified 25 native Quiz blocks, 25 unique IDs, four options and exactly one keyed answer per item, visible worked explanations, no duplicate stems or legacy disclosure wrappers, and one final QuizResults. Manually checked charge quantisation/conservation, Coulomb scaling and dielectric effect, field direction, dipole torque/equilibrium, flux, Gauss-law symmetry and conductor boundary field calculations.
- [x] `src/content/docs/topics/phys/electric-charges-and-fields/jee-mains.mdx` — Converted all nine legacy numerical disclosures into exact-match native Quiz blocks; corrected locators for 2025 Apr 2 Shift 2 Physics Q44 (ring), 2024 Apr 8 Shift 1 Physics Q15 / Paper Q45 (connected spheres), 2025 Apr 2 Shift 1 Physics Q34 (charged bob), and 2025 Apr 2 Shift 1 Physics Q12 / Paper Q54 (parallel plates), plus other paper numbering. Reordered the bank into 1 official-paper-verified PYQ, 27 third-party paper records, and 20 original Practice questions. Only the official item links the inspected NTA paper and final key; secondary items are labelled accordingly. Final validation: 48 unique native Quiz IDs, 9 numerical inputs, 39 choice items, worked explanations, no legacy disclosure wrappers and one final QuizResults. Updated the resource register with tier counts and numerical locators.
- [x] `src/content/docs/topics/phys/electric-charges-and-fields/jee-advanced.mdx` — Converted three collapsed numerical PYQs into native exact-match Quiz inputs: JEE Advanced 2022 Paper 2 Q6 (3), 2020 Paper 1 Q18 (32/5), and 2024 Paper 2 Q10 (3, third-party record). Retained all 7 existing paper questions and 20 original Practice items. The 2025 Paper 1 Q14 matching-list item remains a single-correct Quiz over complete mapping combinations; the 2022 Paper 2 Q9 remains multiple-correct with one keyed true statement. Final bank: 30 unique Quiz IDs, 9 official-paper-verified PYQs, 1 third-party record, 20 Original Practice questions, one final QuizResults, no legacy wrappers and complete explanations. Updated resource provenance and numerical source records.
- [x] `src/content/docs/topics/phys/electric-charges-and-fields/neet.mdx` — Rebuilt as 31 distinct native Quiz paper records; removed the 20 original practice fillers, added syllabus-valid historical records, corrected paper-code option order/answers and removed unsupported authentication claims. Merged the duplicate 2016 Phase II / 2023 torque question. Focused audit: 31 unique IDs, four choices per item except the AIPMT 2007 source's three available options, exactly one keyed answer per item, explanation and source locator in every block, one final QuizResults, no disclosure wrappers. `resources.md` records the Unit 11 boundary, source/answer-key tiers, 2019 paper-code conflict, exclusions and visual audit. Repository-wide CI remains blocked by pre-existing wrappers in other chemistry/EPC banks and unrelated MDX build errors in Maths pages; neither failure names this NEET page.
- [x] `src/content/docs/topics/phys/electrostatic-potential-and-capacitance/boards-questions.md` — Rebuilt as 30 independently worded, source-grounded written-response practice questions (15×2-mark style, 10×3-mark style, 5×5-mark style) plus the two separately identified 1-mark CHSE PYQs. Full worked answers, charge/potential signs, capacitor calculations, series/parallel derivations and colour-code decoding checked. Reconciled content with the rationalised CHSE 2024 scope; out-of-scope older workbook extensions excluded. `resources.md` records exact CHSE Question Bank and Odisha workbook locators, colour-code reference, PYQ scan identities and scope/format decisions. Latest CI run 49247609726 still fails outside this Board page: question-bank checks report legacy wrappers in other files; Astro build fails at `maths/vector-algebra/jee-mains.mdx:123` on an invalid Unicode escape.
- [x] `src/content/docs/topics/phys/electrostatic-potential-and-capacitance/general-mcq.mdx` — Rebuilt the 25 repetitive recall drills as 28 distinct native Quiz MCQs: 10 paraphrased NCERT Exemplar adaptations (each labelled with exact chapter/question identity) and 18 independently written practice items. Added progressive sections across point/dipole potential, potential energy, equipotentials, conductors, dielectrics, capacitor networks and energy changes; added multi-select items with native multiple-answer keys; every question has four options, correct key(s), and a worked post-submission explanation. Source/visual audit and the Exemplar Q2.6 layered-dielectric formula discrepancy are recorded in EPC resources; no PYQ claims are made.
- [x] `src/content/docs/topics/phys/electrostatic-potential-and-capacitance/jee-mains.mdx` — Rebuilt the bank as 24 adapted PYQs from third-party paper records, grouped under one honest provenance tier; there are 0 independently official-paper-verified items, 0 sample-paper fillers and 0 original-practice fillers. Converted all six legacy disclosure items into native Quiz blocks, preserved supported response types (MCQ/numerical fill-in), corrected the 1 February 2024 and 9 April 2024 question locators to Q40 and the 5 April 2024 capacitor-discharge locator to Q55, removed the out-of-syllabus energy-density item, and excluded the conflicting 6 April 2026 Shift 1 work-integral record pending primary-source resolution. Added four theme-aware, source-faithful SVG redraws for a capacitor bridge, stepped capacitor, dielectric sheet and charge-assembly triangle. Focused audit: 24 unique Quiz IDs, one final QuizResults, zero details/summary wrappers, visible worked explanations and source IDs mapped in `resources.md`; source pool is not claimed exhausted because the discovery archive covers only 108 of 174 shifts.
- [x] `src/content/docs/topics/phys/electrostatic-potential-and-capacitance/jee-advanced.mdx` — Rebuilt the former 1-PYQ + 20 generic-practice bank as 20 distinct paraphrased official-paper PYQs (0 independent practice, 0 sample fillers). Converted both legacy disclosure items to native Quiz blocks and added 14 sourced questions spanning 2008–2022, including the 2022 capacitor bridge/dielectric plate shift, 2021 zero-potential circle pair, 2019 spherical-shell/dielectric-layer items, 2018 switching circuit, 2017 RC-energy pair, and 2015/2014 dielectric arrangements. Kept the 2023/2024/2025/2026 items. Added original schematic SVG redraws. Focused validation: 20 Quiz blocks, 20 unique IDs, one QuizResults, zero details/summary wrappers, and every question mapped in the Advanced source ledger.
- [x] `src/content/docs/topics/phys/electrostatic-potential-and-capacitance/neet.mdx` — Expanded the bank from 29 selected historical records to all 41 chapter-tagged questions indexed in the 2014–2026 Turron archive: 18 NTA-final-key-confirmed and 23 third-party paper records with recomputed answers. Added the 12 omitted questions (2026 re-exam Q41; 2026 cancelled-paper Q15/Q41; 2023 Manipur Q27; 2021 Q7/Q19; 2020 Q127; 2019 Odisha Q23; 2017 Q40; 2016 Phase II Q17; AIPMT 2015 Re-Test Q22; AIPMT 2014 Q18), converted both disclosure wrappers to native Quiz blocks, corrected the NEET 2020 Q113 topic label, and removed 20 original low-level practice fillers because sourced PYQs exceed the 20-question minimum. Added six theme-aware original SVG redraws and a 41-ID provenance ledger. Focused validation: 41 unique PYQ Quiz IDs, every ID mapped to a source tier, 0 original-practice IDs, 0 legacy details/summary wrappers, exactly one final QuizResults. Archive coverage is limited to the indexed 18-paper corpus; it is not claimed to exhaust every past NEET/AIPMT paper.
- [x] `src/content/docs/topics/chem/solutions/boards-questions.mdx` — Rebuilt the former 36-question page into 30 source-grounded written-response practice questions restricted to the CHSE BFC-PCMB Rationalised 2024 Solutions core. Removed Q31–Q36 on Henry's law, detailed solid solutions, abnormal molar mass/van't Hoff factor, non-ideal deviations and azeotropes. Kept all 30 stems independently worded and linked to the CHSE Chemistry Question Bank 2023 or NCERT Class XII Solutions; strengthened Q11 (Raoult's-law derivation), Q13 (self-contained vapour-composition numerical), Q20 (full molar-mass derivation from ΔTb), Q25 (polymer molar mass from osmotic pressure) and Q29 (inverse Raoult-law numerical). Preserved the original graph redraw for Q17. Practice-depth audit: 15×2-mark style, 10×3-mark style, 5×5-mark style; these labels are guidance rather than official mark claims. No annual CHSE PYQ is asserted because accessible annual-paper previews did not expose sufficient complete pages for question-identity verification. `resources.md` now has the complete Q01–Q30 source map, scope boundary, annual-paper search limits and visual audit. Structural validation: 30 numbered question headings, 30 visible worked answers, 0 Quiz blocks, 0 disclosure wrappers and no out-of-scope Henry/solid-solution/van't Hoff/deviation/azeotrope material. Previous CI baseline run 49348654472 fails in unrelated Chemistry entrance banks (legacy wrappers) and on a Maths AOD JEE Advanced MDX parse error at line 208:8.
- [x] `src/content/docs/topics/chem/solutions/general-mcq.mdx` — Rebuilt the 51-question bank as 35 progressive native Quiz MCQs, retaining 33 useful existing IDs and adding two original multi-step synthesis problems (Raoult + Dalton; molality + dissociation + boiling-point elevation). Reclassified Henry's law as a JEE Advanced 2026 Solutions reference only; corrected the scope note so it is not presented as CHSE core or as a Solutions topic in JEE Main 2027 / NEET UG 2026. Reclassified ideal/non-ideal deviations and azeotrope material as NCERT/entrance extension, and abnormal molar mass/van't Hoff factor as JEE Main 2027 / NEET UG 2026 Solutions extension. Removed repetitive recall questions while preserving CHSE-core coverage for concentration, Raoult's law, vapour composition, colligative properties and osmosis. Focused validation: 35 unique Quiz IDs, four options and exactly one checked answer per item, worked explanation in every Quiz, one final QuizResults, zero disclosure wrappers, and stable IDs for retained questions. Added a resources.md audit with the scope split, source basis and coverage decisions.
- [x] `src/content/docs/topics/chem/solutions/jee-mains.mdx` — Rebuilt the existing 7 native questions + 4 disclosure wrappers + 17 original-practice items into a 23-record source-tiered bank: 8 official-paper-verified (original NTA paper and final key inspected) and 15 third-party paper records (answers recomputed/cross-checked, but not represented as NTA-authenticated). Added 3 official April 2026 questions (02 Apr S1 Q55; 04 Apr S2 Q54; 05 Apr S1 Q54), converted the 05 Apr S2 Q73 and 04 Apr S1 Q75 numerical disclosures into native exact-match Quiz fields, and converted the 21 Jan 2026 S2 / 02 Apr 2025 S2 third-party numerical disclosures likewise. Added further 2024/2025 records on Raoult vapour composition, degree of ionisation, freezing-point depression, osmotic pressure and colligative properties. Removed all 17 generic original-practice fillers and excluded the falsely attributed 06 Apr 2026 S2 glucose-chambers/Q55 record because it does not match the original NTA paper. Updated the source boundary to the published JEE Main 2027 Unit 5 (van't Hoff included; Henry's law remains Unit 6 Equilibrium). The resources ledger records 8/15 source tiers, locators and exclusions. Focused validation: 23 unique Quiz IDs, 8 official + 15 third-party, 0 sample/original practice, four options and one key on each MCQ, exact-match fields on numerical responses, zero disclosure wrappers, one QuizResults and one ExamScoreSummary.
- [x] `src/content/docs/topics/chem/solutions/jee-advanced.mdx` — Rebuilt the former 2 native PYQs + 9 collapsed records + 18 generic practice fillers into 28 sourced records: 17 official-paper-verified JEE Advanced questions, 3 third-party JEE Advanced records and 8 pre-2013 legacy IIT-JEE records. Added the official 2026 Q12/Q15/Q16 passage set, 2025 Q13, 2024/2023/2022/2021/2020 papers, and verified 2018–2014 questions; added secondary records from 2019, 2017 P2, 2013 and legacy IIT-JEE 2012–2006. Removed all 18 generic practice fillers and all 9 disclosure wrappers. Exact-match inputs that normalise accepted ranges or graph responses are explicitly labelled as adaptations. Excluded Surface Chemistry adsorption/colloid questions and 2018 P1 Q13 (Ksp/ionic equilibrium); retained 2016 P1 Q32 as a related General Topics concentration item. Updated `resources.md` with 28 question-level IDs, source tiers, syllabus boundary, response adaptations, source conflicts and exclusions. Focused validation: 28 unique Quiz IDs (17 official + 3 third-party JEE Advanced + 8 legacy IIT-JEE), 18 numeric fields, 10 four-option MCQs with keyed answer(s), worked explanation and source record for every question, zero disclosure wrappers, zero sample/original-practice fillers, and one final QuizResults. Scoring note documents that native quizzes do not reproduce year-specific partial/negative marking.
- [x] `src/content/docs/topics/chem/solutions/neet.mdx` — Audited the 45-record NEET Solutions bank against the official NMC NEET UG 2026 syllabus and removed NEET 2025 Q63 (colloid/dispersed-phase classification is not in Unit 5 Solutions). Retained 44 records: 43 regular in-scope NEET/AIPMT paper records plus the separately labelled 03 May 2026 first-sitting Q77 record, which has no NTA final key in the source set and is not treated as final-key-confirmed. Kept all records in the third-party tier because original NTA/CBSE booklets were not independently inspected and matched; annotated the nine records for which Turron reports NTA final-key answers without claiming direct booklet-code verification. Moved the 03 May Q77 record beside the 2026 Re-NEET questions and clarified its status. Updated `resources.md` with the NMC syllabus boundary, official 2025/2026 key links, re-examination notice, archive coverage, exclusions and source-tier counts. Focused validation: 44 unique Quiz IDs, all four-option MCQs with one keyed answer, visible explanation and source locator per question, zero disclosure wrappers, one QuizResults and one NEET +4/−1 ExamScoreSummary.
- [x] `src/content/docs/topics/chem/electrochemistry/boards-questions.md` — Rebuilt the 30-question CHSE Board practice bank so every item is inside the latest published BFC-PCMB Rationalised 2024 Electrochemistry core. Removed six out-of-syllabus items on primary/secondary batteries, lead accumulators, fuel cells, corrosion and galvanisation. Replaced them with six source-located CHSE Chemistry Question Bank 2023 Unit II questions: electrochemical series, ZnSO₄ in a Cu container, Zn/Cu reactivity with dilute acid, Mg/Ag Nernst equation, Ni/Ag EMF numerical and electron count from current/time. Replaced the out-of-core E°/K extension with the CHSE ΔG°/E° numerical and aligned Kohlrausch Q19 with the official NH₄OH limiting-conductivity item. Corrected Daniell-cell source attribution, preserved the 30 worked-answer format and kept all questions labelled Probable; no annual-paper PYQ is claimed because accessible annual-paper previews did not expose complete pages for identity verification. Added a complete Q01–Q30 source map to `resources.md` with exact CHSE QBank section/question locators. Focused validation: 30 numbered questions, 30 visible worked answers, 0 Quiz blocks, 0 disclosure wrappers, 0 out-of-syllabus battery/fuel-cell/corrosion/galvanisation content.
- [x] `src/content/docs/topics/chem/electrochemistry/general-mcq.mdx` — Corrected the earlier 30-item original-practice bank to a source-first 25-question cross-exam sampler: 4 official-paper-verified JEE Advanced PYQs, 20 third-party paper records and 1 adapted PYQ whose underlying source is third-party. Selected 5 JEE Main, 5 JEE Advanced and 15 NEET records; retained original multi-correct response types and worked explanations. JEE Main records remain third-party despite NTA final-key consultation because booklet-code mapping is not matched; NEET key reports are disclosed without upgrading their source tier; the two 03 May 2026 first-sitting NEET records are marked as lacking a final key. No sample/publisher or original-practice fillers were needed after 25 paper records were selected. Replaced the old resources audit with a question-level provenance ledger and documented intentional overlap with the dedicated exam banks. Focused validation: 25 unique Quiz IDs, 25 four-option MCQs with at least one keyed answer, 25 explanations and source locators, 4 official + 20 third-party + 1 adapted third-party, 0 sample/original, one QuizResults.
- [x] `src/content/docs/topics/chem/electrochemistry/jee-mains.mdx` — Expanded Electrochemistry JEE Main from 26 to 37 native quizzes: 20 paraphrased 2024–2026 paper-record PYQs and 17 separate syllabus-matched practice questions. Converted both collapsed 2026 records to native quizzes, added 12 sourced 2024–25 PYQs with recalculated answers, removed the corrosion-only practice question because corrosion is absent from the official JEE Main 2027 Electrochemistry unit, and added the source/verification ledger to resources.md. Validation: 37 unique Quiz IDs, exactly 20 PYQ-labelled items, four options and one key per item, worked explanations, no collapsed wrappers, one QuizResults.
- [x] `src/content/docs/topics/chem/electrochemistry/jee-advanced.mdx` — Expanded Electrochemistry JEE Advanced from 27 mixed-format records to 38 native Quiz blocks: 20 paper-record PYQs (4 official-paper cross-checks and 16 third-party records) plus 18 advanced practice questions. Converted all four collapsed PYQs to native exact-response Quiz blocks; added 11 distinct 2006–2023 PYQs covering Kohlrausch/conductivity, weak-electrolyte dilution, electrode potentials, Gibbs energy, Nernst, concentration cells and Faraday electrolysis. Preserved original choice, multi-correct and numerical response types. Added official 2026 syllabus / 2027-not-yet-published note and question-source ledger to resources.md. Validation: 38 unique Quiz IDs, 20 PYQ labels, one QuizResults, no disclosure wrappers.
- [x] `src/content/docs/topics/chem/electrochemistry/neet.mdx` — Audited and completed the 64-question NEET/AIPMT Electrochemistry bank: 64 unique native Quiz blocks represent 65 paper appearances from 2006–2026, with the repeated AIPMT 2011 / NEET 2016 Phase II stem deduplicated and both locators retained. Confirmed all 64 have four options, one keyed answer, worked explanation and source locator; no collapsed wrappers. Updated page metadata to state that NEET 2027 syllabus is not yet published and the latest official 2026 Unit 7 syllabus is used provisionally; corrosion remains excluded. Clarified the 2021 acetic-acid Ka approximation versus exact calculation. Added the NEET completion/syllabus-status note to resources.md. Focused validation: 64 unique Quiz IDs, zero duplicate IDs, 64 explanations/source locators, one QuizResults.
- [x] `src/content/docs/topics/chem/chemical-kinetics/boards-questions.md` — Rebuilt the 30-question Chemical Kinetics Board bank around BFC-PCMB Rationalised 2024 Unit III. Removed out-of-scope surface-area, Arrhenius, activation-energy, collision-theory, enzyme, catalyst-classification/activity/selectivity and energy-profile material; retained rate, concentration/temperature/catalyst factors, rate law, order/molecularity, specific rate constant and zero/first-order integrated/half-life content. Replaced the removed items with CHSE Chemistry Question Bank 2023-grounded written-response questions on first-order completion times, half-life, remaining fraction, rate-constant dependence/units and zero-order example. Kept all 30 as Probable, not PYQs; documented CHSE QBank Group A/B/Long locators, syllabus exclusions and paper-archive access limitation in resources.md. Validation: exactly 30 visible questions, no out-of-syllabus legacy topics, no Quiz/disclosure wrappers.
- [x] `src/content/docs/topics/chem/chemical-kinetics/general-mcq.mdx` — Expanded Chemical Kinetics General MCQ from 25 to 30 unique original practice questions while preserving all existing Quiz IDs. Added five harder synthesis items: derive a rate law from initial-rate data and calculate a new rate; combine first-order completion percentage with half-life; calculate activation energy from two temperatures; quantify a catalyst-induced rate-constant ratio under an explicit constant-pre-exponential-factor assumption; and combine successive first-order intervals. Audited all keys/explanations and documented syllabus/source basis, difficulty progression and numerical checks in resources.md. Validation: 30 unique Quiz IDs, four options and one keyed answer per item, 30 worked explanations, one QuizResults, no disclosure wrappers; 0 PYQ claims.
- [x] `src/content/docs/topics/chem/chemical-kinetics/jee-mains.mdx` — Expanded Chemical Kinetics JEE Main from 28 mixed-format items to 44 native Quiz blocks: 24 paper-record PYQs (2023–2026) plus 20 original practice questions. Converted all four collapsed numerical records to exact-response Quiz blocks; added 16 paraphrased year-wise PYQs with independently recomputed answers, covering 2024–2026 kinetics topics. Preserved original numeric response types, added per-question paper links and a source ledger in resources.md. Validation: 44 unique Quiz IDs, 24 PYQ labels, 20 practice questions, one QuizResults, zero disclosure wrappers; older/image-only archive candidates are recorded for future review.
- [x] `src/content/docs/topics/chem/chemical-kinetics/jee-advanced.mdx` — Expanded Chemical Kinetics JEE Advanced from 28 mixed-format items to 40 native Quiz blocks: 20 paper-record PYQs (2007–2026) plus 20 original advanced practice questions. Converted all three collapsed numerical PYQs to exact-response Quiz blocks; added 12 source-located PYQs covering radioactive decay, rate-law inference, stoichiometric rate ratios, reaction mechanism/order, Arrhenius parameters and Gibbs energy. Preserved numeric, single-correct and multiple-correct response types. Added a question/source ledger in resources.md. Validation: 40 unique Quiz IDs, 20 PYQ labels, 20 practice questions, one QuizResults, zero disclosure wrappers.
- [x] `src/content/docs/topics/chem/chemical-kinetics/neet.mdx` — Completed the 68-question NEET Chemical Kinetics bank audit. Confirmed 68 unique native Quiz IDs across 70 paper appearances, with repeated stems deduplicated and both paper locators retained; all 68 have four options, one keyed answer, worked explanation and source locator. Retained explicit third-party provenance and the documented ambiguous 2024 item. Added a 15 December 2026 status note that the 2026 Unit 8 syllabus is the latest published NEET syllabus and remains provisional until the 2027 syllabus is released. Validation: 68 unique IDs, zero malformed items, one QuizResults, no disclosure wrappers.
- [x] `src/content/docs/topics/biology/human-reproduction/boards-questions.md` — Audited all 32 Human Reproduction Board questions against the CHSE syllabus, official Zoology Question Bank 2023 topic families and NCERT coverage. Preserved all 32 visible written-response questions; added 2-/3-/5-mark-style grouping guidance (explicitly not official mark allocations), corrected the duplicate/invalid quick-navigation entry, and expanded the source ledger with question-family coverage. No annual-paper question plus matching official key was authenticated, so all remain Probable and none is mislabeled PYQ. Validation: 32 questions, no Quiz or disclosure wrappers, source provenance recorded.
- [x] Human Reproduction Board source-family audit — mapped all 32 display questions to the exact CHSE Zoology Question Bank 2023 group and item number where a matching topic family exists; explicitly marked NCERT/CHSE-syllabus-only topics where no direct QBank prompt was found. Added matching source tags to each question and a 32-row mapping in `resources.md`. Retained Probable status throughout: no annual CHSE paper plus official marking key was authenticated, and no item is represented as a verbatim PYQ. Validation: 32 sequential questions, 32 source tags, 32 map rows, no Quiz/disclosure wrappers.
- [x] `src/content/docs/topics/biology/human-reproduction/general-mcq.mdx` — Expanded Human Reproduction General MCQ from 25 to 30 unique original practice questions, preserving all existing Quiz IDs. Added five harder synthesis questions integrating FSH/LH feedback, oocyte meiotic arrest, hCG/corpus-luteum maintenance, blastocyst cell lineages and parturition/lactation reflexes. Added the new scope/answer audit to resources.md. Validation: 30 unique Quiz IDs, four options and one keyed answer per item, 30 worked explanations, one QuizResults, zero disclosure wrappers; 0 PYQ claims.
- [x] Human Reproduction General MCQ source/scope audit — checked all 30 independently authored practice items against NCERT Class XII Biology Chapter 2 and CHSE Class XII Unit VI, mapped every stable Quiz ID to its syllabus topic family, and confirmed there are no PYQ or publisher-sample claims. Narrowed synthesis Q26 to NCERT-level FSH/Sertoli support (removed ABP detail) and Q28 to hCG support for the corpus luteum (removed receptor-level LH analogy). Added the question-level scope map to `resources.md`. Validation: 30 unique IDs, four options and one key each, 30 worked explanations, one QuizResults, zero disclosure wrappers.
- [x] Human Reproduction visual audit — audited the complete Biology tree (root index, one Human Reproduction chapter, two SVGs and both diagram pages); made the anatomy schematics readable on mobile without shrinking labels, added the perimetrium label, linked the dedicated diagram sheet, and converted the two wide LR process maps to vertical layouts. Extended the Mermaid checker from the six overview diagrams to all 11 diagrams across both pages. Kept the two SVGs' unknown original authorship/licence as an explicit provenance limitation; no new third-party image was added. Validation: 11 Mermaid fences enumerated, 2 accessible themed SVGs, all source/fragment IDs resolve, no raster assets, and the exact-head CI Mermaid/build checks.
- [x] `src/content/docs/topics/biology/human-reproduction/neet.mdx` — Expanded Human Reproduction NEET from 24 to 30 distinct secondary-source PYQ adaptations, with 0 original filler. Added six 2015–2019 records: sperm transport, spermiogenesis/spermiation, menstrual-phase matching, placental hormones, antral-follicle structure and parturition. Each new item has a secondary source locator and checked explanation; none is promoted to official-paper-verified status. Updated the year ledger and stated that 2026 Unit 6 remains the latest published NEET syllabus as of 15 December 2026. Validation: 30 unique Quiz IDs, four options and one key per item, 30 explanations, one QuizResults, no disclosure wrappers.
- [x] Human Reproduction NEET provenance audit — mapped all 30 stable Quiz IDs to explicit secondary archive records, added a source link and source-tier/numbering note inside every Quiz, reconciled the NEETPrep Q2/Q4 records with AIPMT 2015 Re-Test Q132 and AIPMT 2015 Q112, and documented the NEET Coaching/Turron numbering differences for 2017, 2020 and 2024. Kept all 30 secondary; no NTA booklet/key match is claimed. `resources.md` now contains the complete ID-to-source ledger and current archive-coverage counts. Focused validation: 30 unique IDs, 30 source links, 30 worked explanations, one QuizResults.

# 9. Phase P6 — Validation and CI

Update validators and tests where required to enforce these standards.

## Syllabus validation

- [x] All relevant Class 12 chapters are represented. — Audited the detailed root syllabus maps: 12 Mathematics, 11 CHSE-rationalised Physics, 10 Chemistry and 13 Biology chapters (46 CHSE chapters), plus 2 separately classified JEE Main/NEET Physics-only units. Confirmed all 10 existing chapter overview links resolve; chapters without overview pages remain plain-text syllabus entries.
- [x] CHSE, JEE, and NEET classifications are present. — Audited all four chapter maps: 12 Mathematics, 11 Physics, 10 Chemistry and 13 Biology rows. Each row contains a CHSE status and separate JEE/NEET status, including explicit Not included/Not applicable classifications for Mathematics in NEET and Biology in JEE; Physics entrance-only units are separately identified.
- [x] Weightage is sourced or explicitly identified as unavailable/estimated. — Verified CHSE Mathematics unit, Physics grouped-unit, Chemistry chapter and Biology unit allocations against the official CHSE sources in the source register. JEE Main, JEE Advanced and NEET chapter-wise marks are explicitly recorded as Not officially specified. No estimates are inserted into the authoritative syllabus map.
- [x] Official and estimated weightage are distinguished. — The authoritative SYLLABUS.md contains only source-backed CHSE official allocations and explicitly marks JEE Main, JEE Advanced and NEET chapter-wise weightage as Not officially specified. No coaching/historical estimates are inserted, so no estimate is presented as an official value.
- [x] Chapter links resolve wherever overview pages exist. — Compared all 10 chapter overview files in the repository tree with the 10 links in the four subject syllabus tables; all paths exist, every chapter overview is linked, and there are zero broken or unlinked chapter overview paths.
- [x] New chapter additions update their syllabus entries. — Confirmed the maintenance rule requires updating the corresponding syllabus table cell in the same change set. Verified the two recent chapter additions, Chemical Kinetics and Human Reproduction, both have actual overview links and CHSE/JEE/NEET classifications in the root map.

## Notes and Formula Sheets

- [x] CHSE content and entrance-only extensions are separated. — Audited all 10 chapter overview Notes and 9 chapter Formula Sheets. The final audit caught and corrected a Probability mismatch: random variables/distributions and expectation were incorrectly treated as current CHSE Board core although BFC-PCMB Rationalised 2024 Unit VI omits them. Moved these topics into the JEE Main 2027 / JEE Advanced 2026 / historical Elements extension tier in both Notes and Formula Sheet; corrected `SYLLABUS.md` M12 and the chapter resource source register. The older 2023 subject-specific syllabus is now explicitly historical only. The remaining Notes/Formula Sheets keep their Board core and extensions separate.
- [x] Extension sections appear at the end. — Audited all 19 existing chapter Notes/Formula Sheets: 16 contain a labelled extension section, and all 16 occur after the CHSE core with no CHSE-core heading/content section after them. The two Physics pages and one Formula Sheet retain additional NCERT context only within the final out-of-CHSE region; AOD and Human Reproduction have no extension section.
- [x] Required warning callouts are present. — Verified all 16 extension-bearing chapter documents (8 Notes and 8 Formula Sheets): each has the prescribed Starlight `<Aside type="caution">` immediately before its final entrance/textbook-extension section. AOD and Human Reproduction Notes and the AOD Formula Sheet have no extension-only section and therefore need no warning. The remaining seven Notes and seven entrance-extension Formula Sheets, plus the Elements-only Integrals Note and Formula Sheet, are explicitly separated.
- [x] Root Formula Sheets contain only generated, verified chapters. — Compared all three subject indexes with the recursive repository tree: Chemistry lists its 3 existing chapter sheets, Mathematics its 4, and Physics its 2. All 9 links resolve to real chapter Formula Sheet files; there are no placeholder or ungenerated links. No Biology chapter Formula Sheet exists, so no empty Biology index was created.
- [x] Chapter additions update root Formula Sheets incrementally. — Reconciled all three subject indexes against the current repository tree: Chemistry has 3 registered chapter sheets, Mathematics 4, and Physics 2. The Chemical Kinetics chapter Formula Sheet is present and is now included in the Chemistry root index after the index-rebuild checkpoint; Human Reproduction has no Formula Sheet, so no Biology root index or placeholder is created. Root index files retain the rule to add new generated sheets incrementally and omit ungenerated pages.
- [x] Chapter Formula Sheets are complete and correctly classified. — Checked all 9 generated chapter sheets against their Notes and `SYLLABUS.md`: 3 Chemistry, 4 Mathematics and 2 Physics. Each covers its chapter's applicable formula set; CHSE core formulas are distinguished from entrance/textbook extensions and the extension-bearing sheets have caution warnings. Corrected Probability distribution/expectation from Board core to JEE Main 2027 / JEE Advanced 2026 / historical Elements extension in the Notes, Formula Sheet, root syllabus and resource register. AOD contains CHSE-core formulas only; Human Reproduction has no formula sheet because no formula reference page is generated for that chapter.

## Question banks

- [x] Every interactive-bank question uses native Quiz. — Repository-wide audit of all 34 interactive pages: 10 General MCQ, 9 JEE Main, 9 JEE Advanced and 6 NEET pages; 1,114 native Quiz blocks total. Board written-response pages remain intentionally outside this rule.
- [x] No details element is used for a question, answer, or explanation. — All 34 interactive pages contain zero \`<details>\`, \`<summary>\` or closing disclosure tags. No legacy collapsed question blocks remain.
- [x] Entrance quotas count Quiz blocks only. — All 10 General MCQ pages meet the 25-Quiz minimum; all 24 entrance-exam pages meet the 20-Quiz minimum. Counts are native Quiz-block counts, not hidden stems or subparts.
- [x] Existing quotas and QuizResults requirements remain satisfied. — All 34 pages have unique Quiz IDs within the page and exactly one final \`QuizResults\`. Choice items retain keyed options and visible post-submission explanations; numerical items use exact-response Quiz fields where the source response is supported.
- [x] Syllabus relevance and provenance are preserved. — Cross-checked the structural audit against the P5 one-file question-bank checkpoints and their chapter \`resources.md\` records. Source tiers, official/secondary distinctions, exam-session boundaries, exclusions and response-type adaptations remain documented; no secondary paper record was upgraded to official-paper-verified during this pass.

**P6 question-bank audit totals (snapshot: 15 December 2026, branch head \`4207ce9\`):**

| Bank type | Pages | Minimum per page | Native Quiz blocks |
|---|---:|---:|---:|
| General MCQ | 10 | 25 | 278 |
| JEE Main | 9 | 20 | 293 |
| JEE Advanced | 9 | 20 | 265 |
| NEET | 6 | 20 | 278 |
| **Total** | **34** | — | **1,114** |

Each page passed its per-page quota, unique-ID check, no-disclosure check and single-final-QuizResults check. The Human Reproduction General MCQ uses the supported visible explanation-after-options layout; it does not require a \`---\` separator for choice questions.

## Biology

- Mermaid diagrams compile and render.
- Images have traceable original sources and suitable quality.
- SVG recolouring has not changed scientific meaning.
- Missing scientific assets are reported rather than fabricated.
- [x] Biology question banks follow the intended non-linear difficulty progression. — Reordered the 32 Boards Questions (20×2-mark, 4×3-mark, 8×5-mark styles), interleaved the five stable-ID synthesis MCQs into their topic sections, and reordered all 30 NEET secondary paper records by difficulty while preserving every question payload, Quiz ID, source locator and source tier. See Human Reproduction `resources.md` for the position/style audit.

## Project-wide validation

### Checkpointed validation tasks

- [x] Fix the MDX assignment-expression parser stop at src/content/docs/topics/maths/integrals/jee-mains.mdx:195. The sum remains 23; the assignment-like expression inside the TeX brace group is replaced with a plain-text result. Full CI rerun is the verification gate.
- [x] Rerun the full PR-head workflow and record the exact remaining content, KaTeX and production-build diagnostics. — Run 49447369155 on head 02c4aa4: Mermaid passed; Astro/type and content-structure passed; KaTeX failed with 548 diagnostics across 16 files; production build now stops at maths/probability/jee-mains.mdx:440:25 after the Integrals parser fix.
- [x] Fix the newly exposed MDX parser stop in maths/probability/jee-mains.mdx:440:25. Rewrote the Bayes fraction as an explicit ratio with unchanged value 9/10; retained the exact-response answer [[9]].
- [x] Rerun the full PR-head workflow after the Probability parser fix and record the updated KaTeX/build diagnostics. — Run 49447937341 on head 0c70269: Mermaid, Astro/type and content structure passed; KaTeX still reports 548 diagnostics across 16 files; build advances past Probability and stops at maths/applications-of-derivatives/jee-advanced.mdx:208:8.
- [x] Fix the MDX parser error in maths/applications-of-derivatives/jee-advanced.mdx:208:8. Converted the legacy display-math delimiters around the 2024 Paper 2 Q10 function into a one-line standalone single-dollar KaTeX display, preserving the function and the question's zero-count answer.
- [x] Rerun the full PR-head workflow after the AOD JEE Advanced delimiter fix and record updated diagnostics. — Run 49448947470 on head 2b981fa: Mermaid, Astro/type and content structure passed; KaTeX remains at 547 diagnostics across 16 files; build advances past Integrals, Probability JEE Main and AOD JEE Advanced and stops at maths/probability/jee-advanced.mdx:68:12.
- [x] Fix the newly exposed MDX parser error in `maths/vector-algebra/jee-mains.mdx:123:8`. Converted the angle-bisector derivation and final boxed answer from legacy `\[...\]` display delimiters to one-line standalone `$...$` KaTeX expressions. The vectors, equation, final exact-integer answer `37` and native numerical Quiz response are unchanged.
- [x] Rerun the full PR-head workflow after the Vector JEE Main MDX fix and record the newly exposed diagnostics. — Run 49466299993 on head 09b6271: Mermaid validation passed; type/content checks failed on 454 legacy KaTeX delimiter/raw-TeX diagnostics across 16 documents; production build passed the Vector JEE Main parser stop and next failed at `maths/applications-of-derivatives/jee-advanced.mdx:215:33`.
- [x] Fix the newly exposed MDX parser error in `maths/applications-of-derivatives/jee-advanced.mdx:215:33`. Replaced legacy `\(...\)` and `\[...\]` delimiters in the 2024 Paper 2 Q10 question and worked explanation with MDX-safe single-dollar math. The original factorisation argument, polynomial/derivative, numerical result `1` and Quiz response are unchanged.
- [x] Rerun the full PR-head workflow after the AOD JEE Advanced parser fix and record the newly exposed diagnostics. — Run 49466949538 on head cf5e289: Mermaid validation passed; content checks failed on 441 legacy KaTeX delimiter/raw-TeX diagnostics across 16 documents; production build passed the AOD JEE Advanced parser stop and next failed at `maths/integrals/jee-mains.mdx:271:8` (`Cannot assign to this expression`).
- [x] Fix the newly exposed MDX parser error in `maths/integrals/jee-mains.mdx:271:8`. Converted the 2026-01-24 Shift 2 shared-integral question, the definitions of `A` and `B`, and its worked result from legacy inline/display delimiters to MDX-safe single-dollar math. The integral equation, derivation, exact answer `2` and numerical Quiz input are unchanged.
- [x] Rerun the full PR-head workflow after the Integrals JEE Main `:271:8` fix and record the newly exposed diagnostics. — Run 49467228738 on head 2985272: Mermaid validation passed; content checks failed on 432 legacy KaTeX delimiter/raw-TeX diagnostics across 16 documents; production build passed `integrals/jee-mains.mdx:271:8` and next failed at `integrals/jee-mains.mdx:560:8` (`Unexpected character after '<'`).
- [x] Fix the newly exposed MDX parser error in `maths/integrals/jee-mains.mdx:560:8`. Converted the inline interval, integral definitions and King-property derivation in JEE Main 2024 05 April Shift 2 Q25 from legacy `\(...\)`/`\[...\]` to MDX-safe single-dollar math. Preserved the parameter range, integrals, symmetry calculation, exact result `1` and numerical Quiz response.
- [x] Rerun the full PR-head workflow after the Integrals JEE Main `:560:8` fix and record the next parser error and validation counts. — Run 49467601097 on head 7c79c99: Mermaid passed; 424 legacy KaTeX delimiter/raw-TeX diagnostics remain across 16 documents; production build passed both Integrals parser stops and next failed at `maths/probability/jee-advanced.mdx:68:12` (`Expected , or ) but found Identifier`).
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-advanced.mdx:68:12`. Replaced the three legacy display-math blocks in JEE Advanced 2025 Paper 2 Q11 with MDX-safe single-dollar expressions. Preserved Bayes' theorem, both defect-probability equations, the final value `0.30` and the numerical Quiz input `[[0.3]]`.
- [x] Rerun the full PR-head workflow after the Probability Advanced `:68:12` fix and record the next parser stop and validation counts. — Run 49467982695 on head 7279f8c: Mermaid passed; 421 legacy KaTeX delimiter/raw-TeX diagnostics remain across 16 files; production build passed Probability Advanced `:68:12` and next failed at `maths/applications-of-derivatives/jee-advanced.mdx:293:9` (`Invalid characters after number`).
- [x] Fix the newly exposed MDX parser error in `maths/applications-of-derivatives/jee-advanced.mdx:293:9`. Converted all legacy inline/display math in JEE Advanced 2021 Paper 2 Q10 to MDX-safe single-dollar expressions. Preserved the domain, polynomial, derivative sign analysis, extremum counts, result `6` and exact numerical Quiz input `[[6]]`.
- [x] Rerun the full PR-head workflow after the AOD JEE Advanced `:293:9` fix and record the next parser stop and current validation counts. — Run 49468414214 on head 569f834: Mermaid passed; 406 legacy KaTeX delimiter/raw-TeX diagnostics remain across 16 files; production build passed AOD JEE Advanced `:293:9` and next failed at `maths/applications-of-derivatives/jee-mains.mdx:340:21` (`Invalid characters after number`).
- [x] Fix the newly exposed MDX parser error in `maths/applications-of-derivatives/jee-advanced.mdx:297:17`. Converted only the JEE Advanced 2020 Paper 1 Q6 rectangle problem (region constraint, options, perimeter derivation and area solution) from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved the question data, four options, single keyed answer, response type and final area `\\pi/(2\\sqrt3)`. Focused source checks confirm the Quiz ID occurs once and no legacy delimiters remain in this block. The post-change production build in run 49486673765 passed this block and advanced to the separate Vector JEE Main parser stop below; the overall build remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/vector-algebra/jee-mains.mdx:369:19`. Converted the three legacy display-math blocks in the 2026-01-22 Shift 2 third-party numerical question to standalone single-dollar KaTeX. Preserved the vector definitions, angle and dot-product conditions, worked explanation, source locator, exact integer response `[[5]]`, stable Quiz ID and numerical-response format. Focused source checks confirm no legacy delimiters remain inside this Quiz. Production build run 49487245983 passes this Vector parser stop and advances to the separate Probability Advanced error below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-advanced.mdx:147:10`. Converted the JEE Advanced 2023 Paper 2 Q16 expectation calculation from legacy `\\[...\\]` display delimiters to one standalone single-dollar KaTeX block. Preserved the 6×6 grid setup, degree counts, expectation calculation, boxed result `24`, third-party paper classification, GetMarks question locator, stable Quiz ID and exact numerical response `[[24]]`. Focused checks found no legacy delimiters in the Quiz and confirmed the source/provenance/answer are unchanged. Production build run 49487709457 passes this Probability parser stop and advances to the separate Integrals JEE Main error below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/integrals/jee-mains.mdx:587:13`. Converted the JEE Main 2024 31 January Shift 1 Q27 fractional-power integral question, substitution, worked evaluation and final answer from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved the integral equation `525I=n√2−64`, substitution `u=cos^(5/2)x`, evaluated integral, exact answer `[[176]]`, stable Quiz ID and numerical response type. Focused checks confirmed no legacy delimiters, unchanged mathematical terms and answer. Production build run 49488033255 passes this Integrals parser stop and advances to the separate Physics JEE Main error below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `phys/electrostatic-potential-and-capacitance/jee-mains.mdx:38:8`. Collapsed the dielectric relative-permittivity calculation in the 8 April 2026 Shift 2 Q46 Quiz into one MDX-safe standalone single-dollar KaTeX expression. Preserved the resistance/resistivity data, capacitance and plate separation, full numerator/denominator, result `2×10^7`, requested coefficient `[[2]]`, stable Quiz ID and numerical response type. Focused source checks confirm the equation terms and question content remain unchanged. Production build run 49488421515 passes this Physics parser stop and advances to the separate AOD JEE Advanced error below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/applications-of-derivatives/jee-advanced.mdx:465:15`. Converted the full JEE Advanced 2021 Paper 2 Q7–Q8 shared-circle stem, constraints and worked derivation from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved the shared numerical response `[[1.50]]` and `[[2.00]]`, exact radius/tangency values, stable Quiz ID, verified-PYQ identity and the existing ThemeSvg diagram. Focused source checks confirm no legacy delimiters and unchanged question/result data. Production build run 49488829541 passes this AOD Advanced parser stop and next fails at the separate Physics chapter-index comment below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `phys/electrostatic-potential-and-capacitance/index.mdx:82:1`. Converted all 23 HTML-style `<!-- reference-formula -->` markers in the chapter index to the MDX-valid `{/* reference-formula */}` syntax required by `scripts/check-content.mjs`. Verified that all 23 markers still immediately precede boxed display-math blocks, that the boxed-formula count remains 23, and that no other index content or formula changed. Build run 49489269231 passes this index parser stop; the production build advances to the separate Physics JEE Main issue below. Overall CI still fails on the unrelated legacy KaTeX backlog and the next build blocker.
- [x] Fix the newly exposed MDX parser error in `phys/electrostatic-potential-and-capacitance/jee-mains.mdx:517:7`. Collapsed the RC-discharge resistance calculation in JEE Main 2024 05 April Shift 1 Q55 into one MDX-safe standalone single-dollar KaTeX expression. Preserved the capacitance, decay time, `ln 3` value, exponential discharge relation, computed resistance `4 Ω`, numerical response `[[4]]`, stable Quiz ID and adapted third-party provenance label. Focused checks confirm no legacy delimiters in the Quiz and unchanged problem data/answer. Production build run 49489673320 passes this Physics parser stop and advances to the previously queued AOD JEE Main `:340:21` error; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/applications-of-derivatives/jee-mains.mdx:340:21`. Converted the JEE Main 2024 09 April Shift 1 Maths Q27 official-paper-verified local-minimum/parameter-interval question and solution from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved the function, derivative test, rational inequality, interval bounds `2√3<λ<3√3`, final value `39`, stable Quiz ID, official-paper provenance and exact numerical response `[[39]]`. Focused checks confirm no legacy delimiters in the Quiz and unchanged mathematical result. Production build run 49490014070 passes this AOD JEE Main parser stop and advances to the separate AOD JEE Advanced error below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/applications-of-derivatives/jee-advanced.mdx:613:42`. Converted the JEE Advanced 2020 Paper 1 Q17 polynomial-family statement, question and Rolle-theorem solution from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved the polynomial set, double-root argument at ±1, lower bounds on the distinct roots of `f'` and `f''`, equality example `p(x)=1`, minimum total `5`, stable Quiz ID, verified PYQ identity and numerical response `[[5]]`. Focused checks confirmed no legacy delimiters and unchanged result. Production build run 49490428799 passes this AOD Advanced parser stop and advances to the separate Integrals JEE Main error below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/integrals/jee-mains.mdx:626:10`. Converted the JEE Main 2024 04 April Shift 1 Q25 definite-integral statement, partial-fraction substitution and evaluation from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved the integral, parameter condition `a,b∈N`, `t=tan x` substitution, transformed integrand, evaluated value, exact result `[[8]]`, stable Quiz ID and verified-PYQ identity. Focused checks confirm no legacy delimiters and unchanged result. Production build run 49490875300 passes this Integrals parser stop and advances to the separate sequence-sum parser issue below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/integrals/jee-mains.mdx:675:15`. Converted the JEE Main 2023 13 April Morning Shift Q32 recursive sequence definitions and full worked evaluation from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved `S_0(x)=x`, both recurrences, the values `C_1=1/2`, `C_2=7/12`, `C_3=11/24`, `S_2(3)=61/4`, final result `18`, stable Quiz ID, third-party source record and exact numerical response `[[18]]`. Focused checks confirm no legacy delimiters and unchanged recurrence/result. Production build run 49491445322 passes this Integrals parser stop and advances to the separate AOD JEE Main error below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/applications-of-derivatives/jee-mains.mdx:388:73`. Converted the JEE Main 2024 08 April Shift 2 Q24 parabolic-region rectangle problem and its solution to MDX-safe single-dollar KaTeX, including the derivative and second-derivative sign condition containing `<0`. Preserved the parabolic region `y²=2x`, boundary `x=24`, full-width and area functions, exact maximum `128`, official-paper verification label, stable Quiz ID and the embedded `aod2024ParabolaRectangleSvg` figure. Focused checks confirmed the figure, math and exact numerical answer `[[128]]` remain unchanged. Production build run 49491968934 passes this AOD parser stop and advances to the separate Integrals JEE Advanced issue below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/integrals/jee-advanced.mdx:1221:9`. Converted the JEE Advanced 2013 Paper 2 limit-of-a-sum question stem, MCQ choices and Riemann-sum admissibility explanation from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved the original limit expression, all four answer choices, the single keyed answer `7`, the condition `a>-1`, exclusion of the algebraic root `-17/2`, stable Quiz ID, and both official-paper and question/solution source links. Focused checks confirm no legacy delimiters, all four choices, and unchanged key/provenance. Production build run 49492449468 passes this Integrals Advanced parser stop and advances to the separate AOD JEE Main error below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/applications-of-derivatives/jee-mains.mdx:425:8`. Converted the JEE Main 2024 30 January Shift 2 Q9 closed-interval extrema stem, derivative, endpoint-value array and final range difference from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved the function `(x+3)^2(x−2)^3`, interval `[-4,4]`, critical points `−3,−1,2`, endpoint values `−216,0,−108,0,392`, all four options, the keyed answer `608`, stable Quiz ID and official-paper verification label. Focused checks confirm all four choices, one key and no legacy delimiters. Production build run 49492925146 passes this AOD JEE Main stop and advances to the separate Probability Advanced issue below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-advanced.mdx:260:11`. Converted the JEE Advanced 2021 Paper 2 Q17 inclusion–exclusion count and boxed result from legacy display delimiters to MDX-safe single-dollar KaTeX. Preserved the uniform sample space `{1,…,2000}`, divisibility by 3 or 7, count `666+285−95=856`, probability `856/2000=214/500`, exact response `[[214]]`, stable Quiz ID, third-party paper identity and GetMarks source locator. Focused checks confirm no legacy delimiters and unchanged calculation/answer. Production build run 49493418796 passes this Probability parser stop and advances to the separate AOD JEE Main error below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/applications-of-derivatives/jee-mains.mdx:437:9`. Converted the JEE Main 2023 13 April Shift 1 Q10 trigonometric maximum stem, all four options, defining function, derivative factorisation, stationary-point analysis, endpoint comparison and final evaluation from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved the function and derivative identities, stationary points `π/6` and `5π/6`, both endpoint values, the keyed maximum `(5π+2+3√3)/6`, stable Quiz ID and official-paper verification label. Focused checks confirm all four choices, one key and no legacy delimiters. Production build run 49493896894 passes this AOD JEE Main parser stop and advances to the separate AOD JEE Main issue below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/applications-of-derivatives/jee-mains.mdx:500:8`. Converted the JEE Main 2025 24 January Shift 1 Q17 rectangle-region definition, all four options and optimisation derivation from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved the region inequalities, axis-parallel rectangle geometry, derivative and optimum `t=9/11`, embedded `aod2025RectangleSvg`, keyed result `567/121`, stable Quiz ID and third-party paper record. Focused checks confirm all four choices, one key, the figure and no legacy delimiters. Production build run 49494727097 passes this AOD JEE Main parser stop and advances to the separate Q81 parser issue below; overall CI remains failing.
- [x] Fix the newly exposed MDX parser error in `maths/applications-of-derivatives/jee-mains.mdx:589:9`. Converted the JEE Main 2024 09 April Shift 2 Q81 no-critical-point question and complete derivative/parameter analysis to MDX-safe single-dollar KaTeX. Preserved the original function, trigonometric identity, derivative, exceptional case `p=2`, no-zero condition, interval `(7/2,9/2)`, final value `252`, stable Quiz ID, third-party paper-scan provenance and exact numerical response `[[252]]`. Focused source checks passed; production build run 49496405890 on the current PR head parses this question and advances to Probability JEE Main `:478:36`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-mains.mdx:478:36`. Converted the JEE Main 2022 24 June Shift 2 ten-question true/false probability stem, independent binomial models, exact-success calculation and final result to MDX-safe single-dollar KaTeX. Preserved the four high-probability guesses and six low-probability guesses, `X~Bin(4,3/4)`, `Y~Bin(6,1/4)`, the three contributing cases `54+1944+10935`, numerator factorisation `27×479`, stable Quiz ID, third-party paper identity, question-level source record and exact numerical response `[[479]]`. Focused checks passed; run 49665779308 confirms the production build passes this JEE Main parser stop and advances to Probability JEE Advanced `:299:10`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-advanced.mdx:299:10`. Converted the JEE Advanced 2020 Paper 2 Q15 repeated-dice stopping-probability calculation from legacy display delimiters to MDX-safe single-dollar KaTeX. Preserved the stopping square sums 4 and 9 with 3 and 4 outcomes, 15 prime-sum outcomes, the 14 non-stopping outcomes, the geometric-factor cancellation argument, `p=4/7`, final response `[[8]]`, stable Quiz ID, third-party paper provenance and GetMarks question locator. Focused checks passed; production build run 49666487917 passes this parser stop and advances to Probability Advanced `:334:14`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-advanced.mdx:334:14`. Converted JEE Advanced 2019 Paper 1 Q18's final conditional-probability result from legacy display-math delimiters to MDX-safe single-dollar KaTeX. Preserved the uniform sample space of binary `3×3` matrices, condition `Σaᵢⱼ=7`, exactly two zero entries, the `C(9,2)=36` placements, 18 singular placements (9 sharing a row and 9 a column), exact fraction `[[1/2]]`, stable Quiz ID, third-party paper identity and GetMarks question record. Focused checks passed; production build run 49667081270 passes this parser stop and advances to Probability JEE Main `:567:16`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-mains.mdx:567:16`. Converted the JEE Main 2025 2 April Shift 2 Q9 three-bag Bayes stem, conditional-probability definitions, four options, posterior calculations and final result from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved all three bags' colour counts, equal-prior/equal-size assumptions, `p=1/4`, `q=1/3`, the single keyed answer `7`, stable Quiz ID, third-party provenance and Lumiprep question locator. Focused checks passed; production build run 49667730725 passes this question and advances to the next Probability JEE Main parser error at `:585:18`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-mains.mdx:585:18`. Converted JEE Main 2025 3 April Shift 1 Q22's dictionary-order probability stem, geometric weighting rule, normalising sum and worked dictionary-rank calculation from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved the 120-word sample space, ratio `P(W_n)=2P(W_{n-1})`, target word `CDBEA`, rank 64, `α=63`, `β=120`, final sum `183`, stable Quiz ID, third-party paper label and Lumiprep locator. Focused checks passed; production build run 49668259245 passes this question and advances to Probability JEE Advanced `:498:11`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-advanced.mdx:498:11`. Converted the JEE Advanced 2024 Paper 1 Q13 normalisation, mean and second-moment calculation from legacy display delimiters to MDX-safe single-dollar KaTeX. Preserved the affine probability mass function `P(X=x)=mx+k` on `{0,1,2,3,4}`, the normalisation/mean equations, solved parameters `m=1/20` and `k=1/10`, all five probabilities, `E(X²)=8`, variance `7/4`, final value `24α=42`, stable Quiz ID, third-party provenance, Dronacharya question locator and exact numerical response `[[42]]`. Focused checks passed; production build run 49668778210 passes this parser stop and advances to Probability JEE Main `:616:35`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-mains.mdx:616:35`. Converted JEE Main 2025 3 April Shift 2 Q8's discrete random-variable probability mass function, tail event, normalisation and infinite-series calculation from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved `P(X=x)=k(x+1)3^{-x}`, support `x=0,1,2,…`, `k=4/9`, the tail-series identity, evaluation at `r=1/3`, all four answer options, the keyed value `1/9`, stable Quiz ID, third-party paper label and Lumiprep locator. Focused checks passed; production build run 49669522538 passes this Q8 parser stop and advances to Probability JEE Main `:640:8`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-mains.mdx:640:8`. Converted the JEE Main 2025 4 April Shift 2 Q23 lost-card Bayes stem, priors, likelihoods, posterior equation and final result from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved the 52-card pack, 51-card remainder, all-spades draw condition, priors `1/4` and `3/4`, likelihoods `C(12,n)` and `C(13,n)`, likelihood ratio, posterior `11/50`, solved draw count `n=2`, stable Quiz ID, third-party provenance and Lumiprep locator. Focused checks passed; production build run 49670187254 passes this Q23 parser stop and advances to Probability JEE Main Q9 at `:665:139`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-mains.mdx:665:139`. Converted JEE Main 2025 7 April Shift 2 Q9's discrete distribution stem, paired probability definitions, moment condition, four options and worked relation to MDX-safe single-dollar KaTeX. Preserved support `{0,1,2,3}`, `P(X=0)=P(X=1)=p`, `P(X=2)=P(X=3)=q`, `E(X²)=2E(X)`, normalisation `p+q=1/2`, `E(X)=p+5q`, `E(X²)=p+13q`, `p=3q`, `p=3/8`, keyed answer `2`, stable Quiz ID, third-party record and Lumiprep source locator. Focused checks passed; build run 49670832815 passes Q9 and advances to JEE Main 2025 7 April Shift 2 Q10 at `:686:16`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-mains.mdx:686:16`. Converted JEE Main 2025 7 April Shift 2 Q10's fair/double-headed coin stem, fraction requirement, four options, Bayes posterior equation and final calculation from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved the 19 fair coins and one double-headed coin, observed heads, fair-coin posterior `19/21`, reduced numerator/denominator relation, final value `n²−m²=80`, stable Quiz ID, third-party provenance and Lumiprep question locator. Focused checks passed; production build run 49671370337 passes Q10 and advances to the next Probability JEE Main parser error at `:707:37`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-mains.mdx:707:37`. Converted JEE Main 2025 8 April Shift 2 Q9's conditional probability stem, given probabilities, intermediate intersections, denominator and final formula from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved `P(A)=0.7`, `P(B)=0.4`, `P(A∩B̄)=0.5`, the derived intersections `0.2`, event probability `P(A∪B̄)=0.8`, the conditional result `1/4`, all four choices, stable Quiz ID, third-party provenance and Lumiprep question locator. Focused checks passed; production build run 49677099777 passes this Q9 parser stop and advances to Probability JEE Main `:727:31`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-mains.mdx:727:31`. Converted JEE Main 2026 4 April Shift 1 Q21's overlapping-window coin-toss stem, overlap variable, combinatorial count and final probability from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved 8 fair tosses, the first-six/last-five head-count conditions, overlap on tosses 4–6, all three counting products, `256p=24`, `p=3/32`, final value `96p=9`, stable Quiz ID, third-party provenance and Lumiprep question locator. Focused checks passed; production build run 49677548793 passes this Q21 parser stop and advances to Probability JEE Main `:747:93`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-mains.mdx:747:93`. Converted JEE Main 2026 4 April Shift 2 Q21's date-selection stem, increasing-AP parameterisation, count summation and probability calculation from legacy inline/display delimiters to MDX-safe single-dollar KaTeX. Preserved the 31-day month, three distinct selected dates, positive common difference, endpoint bound, `225` AP selections, `C(31,3)=4495` total selections, reduced probability `45/899`, final response `944`, stable Quiz ID, third-party paper provenance and Lumiprep locator. Focused checks passed; production build run 49678080232 passes this Q21 parser stop and advances to Probability JEE Main `:768:50`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-mains.mdx:768:50`. Converted JEE Main 2026 5 April Shift 1 Q7's visible-letter Bayesian question, choices and posterior calculation from legacy display delimiters to MDX-safe single-dollar KaTeX. Preserved the two possible origins (KANPUR/ANANTPUR), observed adjacent pair `AN`, the explicitly stated equally-likely-origin and uniformly visible-adjacent-pair model, counts of one matching pair among five for KANPUR and two among seven for ANANTPUR, Bayes posterior `10/17`, stable Quiz ID, third-party provenance and Lumiprep question locator. Focused checks passed; production build run 49678587500 passes this Q7 parser stop and advances to Probability JEE Main `:810:10`.
- [x] Fix the newly exposed MDX parser error in `maths/probability/jee-mains.mdx:810:10`. Converted JEE Main 2026 8 April Shift 2 Q6's bus/scooter/car priors, late-arrival likelihoods, four choices and Bayes formula to MDX-safe single-dollar KaTeX. Preserved priors `2/5,1/5,2/5`, likelihoods `1/5,1/3,1/4`, the posterior `12/37`, stable Quiz ID, third-party provenance and Lumiprep locator. Run 49679089951 shows the site now advances beyond this question's previous MDX parser error and fails later at a separate undefined `Aside` component in Chemical Kinetics; the Q6 parser issue is resolved, while full production verification remains blocked.
- [x] Fix the `/llms-full.txt` production-build rendering error in Electrochemistry: replace the `Aside` callout in `index.mdx:346` and the `Aside` callout in `formula-sheet.md:150` with standard Markdown blockquotes; preserve the complete CHSE syllabus-boundary and equilibrium-constant warning text. — Implemented in commit `cb6005c` (both Electrochemistry files). Confirmed both callouts are now Markdown blockquotes. CI run [49682695056](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49682695056) passes Mermaid and Astro's 0-error/0-warning check; `/llms-full.txt` now fails later on the separate Chemistry Solutions `Aside` callouts, so the Electrochemistry item is resolved.
- [x] Fix the `/llms-full.txt` production-build rendering error in Chemistry Solutions: replace all three remaining unimported `Aside` callouts in `index.mdx:367` and `formula-sheet.md:161,216` with standard Markdown blockquotes; preserve the full CHSE syllabus-boundary warning and the Henry's-law session-placement note. — Implemented in commit `5877c65` in `solutions/index.mdx` and `solutions/formula-sheet.md`. Focused checks confirm no `<Aside>` tags remain in either file, the full CHSE warning and Henry's-law exam-placement note are preserved verbatim, the extension structure is unchanged, and the formula-result marker count is unchanged. Production build run [49683814483](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49683814483) passes the Solutions pages and advances to the next unimported `Aside` in Mathematics Integrals.
- [x] Fix the `/llms-full.txt` production-build rendering error in Mathematics Integrals: replace the unimported `Aside` callout in `index.mdx:497` and the matching callout in `formula-sheet.md:284` with standard Markdown blockquotes; preserve the complete scope warning about rationalised CHSE ambiguity and wider Elements textbook practice. — Implemented in commit `3f249d1` in `maths/integrals/index.mdx` and `maths/integrals/formula-sheet.md`. Focused checks confirm both callouts are now Markdown blockquotes; warning wording, extension headings, formula-result markers and boxed math are unchanged. CI run [49684485219](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49684485219) passes the Integrals pages and advances to the next `jee-mains` generated chunk.
- [x] Fix the `/llms-full.txt` runtime `ReferenceError: x is not defined` by converting all legacy math delimiters in `src/content/docs/topics/maths/integrals/jee-mains.mdx` to MDX-safe single-dollar KaTeX. Preserve each question, source, formula, calculation and answer. — Converted all 20 legacy display blocks and 22 inline spans to single-dollar KaTeX; the initial migration is recorded in `ce1bdbf`. Corrected the remaining two-line reference-integral identity by aligning its equality column. Focused validation now reports zero legacy delimiters, doubled/unmatched dollars, unsupported multiline displays, equals-leading display rows or raw TeX commands outside math; all 23 Quiz IDs and the single final QuizResults remain unchanged. CI run [49686585687](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49686585687) confirms the `/llms-full.txt` `ReferenceError: x is not defined` is cleared; production rendering advances to a separate missing `Aside` component in Mathematics Probability. Repository-wide KaTeX lint and the next unrelated build blocker remain for subsequent P6 checkpoints.
- Resolve the remaining KaTeX lint diagnostics one document at a time, preserving the original mathematics and using supported `aligned`, `gathered`, `cases` or matrix environments for multiline displays. Each file below is an independent implementation checkpoint; do not edit a later file before the current file's implementation and checklist update are committed.
- [x] Normalize the four unsupported multiline display expressions in `src/content/docs/topics/chem/chemical-kinetics/boards-questions.md` (Q22 rate calculations, Q24 rate constant and Q25 fraction remaining) with `aligned`. — Converted each equality chain to an aligned column without changing any mathematical payload. Focused checks confirm balanced single-dollar delimiters, supported multiline display environments, no row-leading equality, no raw TeX outside math, and unchanged Quiz IDs/QuizResults. CI run [49687147119](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49687147119) reported exactly these four blocks in this file; post-change CI will verify this file is clean.
- [x] Normalize the three unsupported multiline display expressions in `src/content/docs/topics/chem/chemical-kinetics/general-mcq.mdx`. — Converted the two-temperature Arrhenius relation, activation-energy evaluation and catalyst rate-ratio calculation to `aligned`, preserving each equation and numerical result. Focused checks confirm balanced dollar delimiters, supported multiline displays, no row-leading equality or raw TeX outside math, and unchanged Quiz IDs/QuizResults. Exact-head CI for commit `88550d6` is running; inspect its KaTeX output before taking the next file.
- [x] Normalize the nine unsupported multiline display expressions in `src/content/docs/topics/chem/electrochemistry/boards-questions.md`. — Converted the EMF, Kohlrausch-law, reaction-potential, Nernst, reaction-quotient and electron-count displays to supported `aligned`/`gathered` environments. Preserved each original equation and numerical result. Focused checks confirm balanced single-dollar math, supported multiline displays, no row-leading equals or raw TeX outside math, and unchanged Quiz IDs/QuizResults. Exact-head CI will confirm the file is free of KaTeX diagnostics.
- [x] Normalize the two unsupported multiline display expressions in `src/content/docs/topics/chem/solutions/boards-questions.mdx`. — Wrapped the Q20 molar-mass equality chain in `aligned` and the Q25 osmotic-pressure implication in `gathered`. Preserved the original equations, values and result. Focused checks confirm balanced dollar math, supported multiline displays, no row-leading equals or raw TeX outside math, and unchanged Quiz IDs/QuizResults. Exact-head CI will verify zero remaining diagnostics for this file.
- [x] Normalize the eight unsupported multiline display expressions in `src/content/docs/topics/chem/solutions/jee-mains.mdx`. — Reformatted eight worked calculations (acid equilibrium, osmotic molar mass, Raoult-law mole ratio, AB/AB₂ molar masses, van’t Hoff factor, temperature-corrected osmotic pressure and cryoscopic constant) with `aligned`. Preserved every formula, calculation and result. Focused checks confirm balanced single-dollar math, supported multiline displays, no row-leading equals or raw TeX outside math, and unchanged Quiz IDs/QuizResults. Exact-head CI will verify zero remaining diagnostics for this file.
- [x] Normalize the two unsupported multiline display expressions in `src/content/docs/topics/maths/applications-of-derivatives/jee-advanced.mdx`. — Wrapped the two implication chains bounding the admissible radius in `gathered`, retaining the original inequalities and implication text. Focused checks confirm balanced dollar math, supported multiline display environments, no row-leading equals or raw TeX outside math, and unchanged Quiz IDs/QuizResults. Exact-head CI will confirm the file has no remaining KaTeX diagnostics.
- [x] Normalize the four unsupported multiline display expressions in `src/content/docs/topics/maths/applications-of-derivatives/jee-mains.mdx`. — Converted the critical-point, local-minimum interval, critical-time and parameter-interval implication chains to `aligned`, preserving all derivatives, inequalities and conclusions. Focused checks confirm balanced dollar delimiters, supported multiline displays, no row-leading equals or raw TeX outside math, and unchanged Quiz IDs/QuizResults. Exact-head CI will verify zero remaining diagnostics for this file.
- [x] Resolve legacy math delimiters, three unsupported multiline displays and raw TeX outside math in `src/content/docs/topics/maths/probability/jee-advanced.mdx`. — Converted all eight legacy `\[...\]` blocks to single-dollar KaTeX and reformatted five multiline displays with `aligned`: the three pre-existing CI findings (grid-degree expectation, stopping-square probability and variance result), plus two multiline displays revealed by converting the legacy Q5/Q6 answer blocks. This also brings the previously raw `\boxed` diagnostic inside valid math delimiters. Focused checks confirm balanced dollar math, no legacy delimiters, supported multiline displays, no row-leading equals or raw TeX outside math, and unchanged Quiz IDs/QuizResults. Exact-head CI will verify the file is clean.
- [x] Resolve legacy math delimiters, one unsupported multiline display and raw TeX outside math in `src/content/docs/topics/maths/probability/jee-mains.mdx`. — Converted all 15 legacy inline spans and three legacy display blocks to single-dollar KaTeX. Reworked the multiline Bayes calculation at the end of the file as `aligned`; the previously raw `\sigma` expression is now inside valid inline math. Focused checks confirm balanced dollar math, no legacy delimiters, supported multiline displays, no row-leading equals or raw TeX outside math, and unchanged Quiz IDs/QuizResults. Exact-head CI will verify the target file is clean.
- [x] Resolve the remaining legacy math delimiter and raw TeX outside math in `src/content/docs/topics/maths/vector-algebra/jee-mains.mdx`. — Converted the single legacy display block around the vector identity to single-dollar KaTeX. The raw `\vec` command is now correctly enclosed in math. Focused checks confirm paired dollar delimiters, zero remaining legacy delimiters or raw TeX outside math, and unchanged Quiz IDs/QuizResults. Exact-head CI will verify the file is clean.
- [x] Resolve five remaining legacy display delimiters and raw TeX outside math in `src/content/docs/topics/phys/electric-charges-and-fields/boards-questions.md`. — Corrected the plan wording: all five reported legacy spans in this file were display-math `\[...\]` blocks, not inline spans. Converted all five to single-dollar KaTeX; formatted the two multiline electric-field calculations with `aligned`. The raw `\vec` command is now enclosed in valid math. Focused checks confirm balanced dollar delimiters, no legacy blocks, supported multiline displays, no row-leading equals or raw TeX outside math, and unchanged Quiz IDs/QuizResults. Exact-head CI will verify this file is clean.
- [x] Normalize the seven unsupported multiline display expressions in `src/content/docs/topics/phys/electrostatic-potential-and-capacitance/jee-advanced.mdx`. — Converted the seven flagged multi-line display blocks to `aligned`: final capacitance ratio, equilibrium-radius relation, layered-dielectric limit, relative-permittivity result, voltage-step energy, effective gap/second capacitance and parallel-region capacitances. Equality columns are aligned where needed; the original equations and results are unchanged. Focused checks confirm balanced dollar math, supported multiline displays, no equals-leading rows or raw TeX outside math, and unchanged Quiz IDs/QuizResults. Exact-head CI will verify this file is clean.
- [x] Normalize the fourteen unsupported multiline display expressions in `src/content/docs/topics/phys/electrostatic-potential-and-capacitance/jee-mains.mdx`. — Converted the fourteen CI-flagged multiline blocks to supported `aligned`/`gathered` environments: stored energy, series capacitance, energy derivative, dielectric capacitance ratio, electric-field ratio, potential, external work, enclosed charge, layered-dielectric capacitance ratio, two point potentials, series-branch energy fraction and equivalent-capacitor charge. Equality columns are aligned where needed; the original equations and numerical results are unchanged. Focused checks confirm balanced single-dollar math, supported multiline displays, no row-leading equals or raw TeX outside math, and unchanged Quiz IDs/QuizResults. Exact-head CI will verify zero remaining diagnostics for this file.
- [x] Normalize the two unsupported multiline display expressions in `src/content/docs/topics/phys/electrostatic-potential-and-capacitance/neet.mdx`. — Converted the potential-difference calculation and the insulating-sphere potential calculation to `aligned`, placing every continuation equality in an aligned column. Preserved all equations and numerical results. Focused checks confirm balanced dollar math, supported multiline displays, no equals-leading rows or raw TeX outside math, and unchanged Quiz IDs/QuizResults. Exact-head CI will verify zero remaining diagnostics for this file.
- [x] Re-run production build after each build-blocking MDX fix; verify navigation, chapter links, SVG assets and Mermaid checks on the final head. — Exact-head CI [49736648351](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49736648351) passed on `45d370b`: all six Human Reproduction Mermaid diagrams validated; `astro check`, service-worker syntax, content checks and KaTeX lint passed (10,112 expressions across 94 MD/MDX files); SVG audit passed (46 themed SVGs referenced by 90 MD/MDX pages); Starlight link validation reported zero invalid links; and the production build generated 106 HTML pages. The build job is green; deploy was skipped by workflow design. All MDX/link/asset fixes are therefore build-verified on this head.
  - [x] Fix the Mathematics Probability overview's missing `Aside` binding by importing `Aside` from `@astrojs/starlight/components`. — The build stack identifies the failing `probability` MDX route; `index.mdx` used `<Aside type="caution">` but imported only `Tabs` and `TabItem`. Added `Aside` to the existing named import. The parent production-build/navigation/assets/Mermaid verification item remains unchecked until exact-head CI passes.
  - [x] Fix the Vector Algebra overview's missing `Aside` binding by importing `Aside` from `@astrojs/starlight/components`. — CI after the Probability import fix now advances the `/llms-full.txt` render past `topics/maths/probability/index.mdx` and fails at the Vector Algebra MDX route. `topics/maths/vector-algebra/index.mdx` also used `<Aside type="caution">` without importing `Aside`; added it to the existing Starlight component import. The parent build/navigation/assets/Mermaid validation remains unchecked until exact-head CI passes.
- [x] Confirm all CI jobs pass before marking P6 complete. — Exact-head Actions run [49737107582](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49737107582) on `35b38fd` completed successfully: build job success; Mermaid validation, type/content checks, KaTeX, SVG validation, Starlight link validation and production build all passed. The deploy job was skipped by workflow design, so no deployment occurred.
  - [x] Fix the Electric Charges and Fields overview's missing `Aside` binding by importing `Aside` from `@astrojs/starlight/components`. — Exact-head CI after the Vector Algebra import fix advances the static `/llms-full.txt` render to the Physics Electric Charges and Fields MDX route. Its `index.mdx` also uses `<Aside type="caution">` but imported only `Tabs` and `TabItem`; added `Aside` to the existing Starlight import. The parent build/navigation/assets/Mermaid verification remains unchecked until exact-head CI passes.
  - [x] Fix the Electrostatic Potential and Capacitance overview's missing `Aside` binding by importing `Aside` from `@astrojs/starlight/components`. — Exact-head CI after the Electric Charges and Fields import fix advances to the Electrostatic Potential and Capacitance MDX route. Its `index.mdx` uses `<Aside type="caution">` but imports only `Tabs` and `TabItem`; added `Aside` to its existing Starlight import. The parent production-build/navigation/assets/Mermaid verification remains unchecked until exact-head CI passes.
  - [x] Render `topics/phys/electric-charges-and-fields/jee-advanced.mdx`'s imported `fieldLinesSvg` via `<ThemeSvg svg={fieldLinesSvg} />`. — The asset validator reported the imported `fieldLinesSvg` was unused; the adjacent field-line question explicitly references the sketch above. Rendered the existing themed SVG immediately under the “Field lines and dipoles” heading, using the page's existing `ThemeSvg` import. No diagram content or scientific meaning changed. Exact-head CI will verify this finding is cleared.
  - [x] Import and render `chem/chemical-kinetics/assets/jee-main-2026-apr-05-s2-q75-half-life.svg` through `ThemeSvg` in `chem/chemical-kinetics/jee-mains.mdx`. — The SVG asset audit identified this existing half-life graph as orphaned. Matched it to the JEE Main 2026 · 05 April · Shift 2 · Q75 half-life graph item, imported it with `?raw`, and rendered it directly under the question statement using `ThemeSvg`. No SVG artwork or question text was changed. Exact-head CI will verify the orphaned asset is resolved.
  - [x] Remove the orphaned `chem/solutions/assets/jee-main-2026-apr-06-s2-q55-osmosis.svg` because its claimed JEE Main 2026 · 06 April · Shift 2 · Q55 identity was disproven and it has no valid page reference. — `chem/solutions/resources.md` lines 149–150 explicitly record that the glucose-chamber stem does not match original NTA Q55, was removed, and has no resolved corrected question identity. A full scan of the Chemistry Solutions MD/MDX pages found no import/reference to this asset; the only textual mentions are the exclusion note. Deleted the unreferenced SVG rather than attaching it to an unrelated PYQ or inventing a question identity. Exact-head CI will confirm the orphaned-asset finding is cleared.
  - [x] Repair the Integrals Boards Questions quick-navigation anchor `#quadratic-denominators-and-radicals`. — The TOC entry had no matching heading, while Elements Exercise 9(d) Q13–Q18 already contain the relevant quadratic-denominator and radical questions. Added the missing `## Quadratic denominators and radicals` heading before Q13–Q18 so the existing TOC target resolves to that content. Exact-head CI will verify the anchor.
  - [x] Repair the three Exercise 6(a), 6(b) and 6(c) quick-navigation anchors in `maths/probability/boards-questions.md`. — The TOC targets matched the section names semantically, but the headings used em-dash separators that produced invalid generated hashes. Replaced each em dash with a colon while preserving the section names and TOC targets; the resulting heading slugs now match the three existing anchors. Exact-head CI will verify the page links.
  - [x] Repair the two Probability overview TOC anchors for random variables/distributions and the mean of a random variable. — Both targets referred to existing headings whose slashes and em dashes generated non-matching fragment IDs. Reworded the headings without slash/em-dash punctuation and updated both TOC labels/anchors to their normalized slugs. The syllabus context, teaching content and Quiz IDs are unchanged. Exact-head CI will verify both hashes.
  - [x] Repair the Electrochemistry overview TOC link for Gibbs energy. — The link label/fragment claimed a “Gibbs energy and equilibrium constant” heading that does not exist; the page's real section is `## Gibbs energy and cell EMF`. Updated the TOC label and fragment to that existing section. No chemistry content changed. Exact-head CI will verify the hash.
  - [x] Repair the Electric Charges and Fields overview's Gauss's-law TOC anchor. — The quick-navigation link omitted “its”, while the actual destination heading is `Gauss's law and its applications`. Updated the label and fragment to match the existing heading's generated slug `#gausss-law-and-its-applications`; no physics content changed. Exact-head CI will verify the hash.
- [x] Correct the invalid relative Resources link in `src/content/docs/topics/chem/solutions/jee-mains.mdx` using the absolute docs route `/topics/chem/solutions/resources/`. — The initial `../resources` correction was rejected by the configured `starlight-links-validator`, which explicitly treats relative links as errors. Replaced it with the root-relative route of the existing sibling `solutions/resources.md` page. The exact-head run [49734651572](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49734651572) confirmed Mermaid and type/content checks pass and narrowed the link-validator output to this now-corrected first-page link plus the two remaining Physics links. The validator's documented policy requires absolute docs-root paths.
- [x] Correct the invalid relative Resources link in `src/content/docs/topics/phys/electrostatic-potential-and-capacitance/jee-advanced.mdx` to the absolute route `/topics/phys/electrostatic-potential-and-capacitance/resources/`. — The JEE Advanced source page now links to the existing chapter Resources route using an absolute docs-root URL, as required by `starlight-links-validator` (relative `./` and `../` targets are rejected). Exact-head CI [49735687051](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49735687051) confirmed the previous Chemistry Solutions resource-link error is gone and isolated the remaining two relative links to the Physics JEE Main and JEE Advanced pages.
- [x] Correct the invalid relative Resources link in `src/content/docs/topics/phys/electrostatic-potential-and-capacitance/jee-mains.mdx` to `/topics/phys/electrostatic-potential-and-capacitance/resources/`. — Replaced `[Resources](./resources)` with the absolute docs-root route to the existing chapter Resources page. This follows `starlight-links-validator`, which rejects relative internal links. Exact-head CI [49736111686](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49736111686) confirmed the Chemistry Solutions JEE Main and Physics JEE Advanced links were clean and identified this as the sole remaining invalid link.

- Run relevant unit/content tests.
- Run the production build.
- Verify navigation and chapter links.
- Fix regressions introduced by this refactor.
- Resolve CI failures before declaring completion.

Do not report completion while CI is failing.

---

# 10. Phase P7 — PR delivery and final review

Open a PR targeting **main** with the title:

**refactor: introduce syllabus-driven notes and content standards**

The PR description must summarize:

1. Updated project guidelines and agent instructions.
2. Native Quiz-only question-bank enforcement and validator changes.
3. CHSE versus JEE/NEET extension separation.
4. Preferred educational video sources.
5. Complete root syllabus and examination mappings.
6. Incrementally maintained root Formula Sheets.
7. Biology content, diagram, Mermaid, and question-quality standards.
8. Existing chapter audits and refactors.
9. Validation and CI results.

Include an audit summary identifying affected chapters/pages. List unresolved syllabus uncertainties, unavailable scientific images, and genuine technical limitations.

**Do not merge. Do not deploy. Do not publish npm packages.**

---

# 11. Definition of done

- [x] Branch is based on main and all work stays on the designated branch. — Verified with GitHub compare `main...refactor/syllabus-driven-content`: status `ahead`, 217 commits ahead, 0 behind; merge base is current main `0845765295f40cb0a3018f764237f9ef6b8c460a9e37e41fc452054fe323be90`. PR #51 points to this designated head branch.
- [x] PR is open against `main` and remains unmerged. — Verified PR #51 state `open`, base branch `main`, head branch `refactor/syllabus-driven-content`, and `merged=false` at PR head `658f9b90310081c4c621fc5eafd9da07da383d4800b9829a46627c62f5637ea0`.
- [x] Guidelines and agent instructions are consistent. — Audited root `GUIDELINES.md`, `AGENTS.md` and all seven detailed guideline files. The root rules and `guidelines/02-sources.md` already express maintainer-directed source authority; reconciled remaining conflicting wording in `guidelines/03-notes-and-reference-pages.md`, `guidelines/04-question-banks.md` and `guidelines/06-generation-workflow.md`. Removed source-use restrictions that could veto maintainer-specified question or visual sources; retained truthful attribution, exact locators, provenance, source identity and separate reporting of genuine technical-access problems. Technical Quiz-format blockers remain distinct from source-use objections.
- [x] Every interactive question-bank question uses native Quiz; Boards Questions remain written-response Markdown. — Audited all 34 interactive bank pages across Biology, Chemistry, Mathematics and Physics at branch head `444b761`. All 10 General MCQ, 9 JEE Main, 9 JEE Advanced and 6 NEET pages contain native Quiz blocks, stable unique IDs and exactly one trailing `QuizResults`; every page meets its validator minimum (25 for General MCQ; 20 for JEE/NEET). No question-like numbered heading was found outside Quiz blocks, and no page contains `details`/`summary` disclosure content. Separately inspected representative Boards Questions pages and confirmed zero Quiz/QuizResults blocks with normal numbered Markdown questions and worked answers, as required by the explicit Board-question exception. `scripts/check-content.mjs` enforces Quiz structure/quotas and Board written-response structure; exact-head CI run [49739020631](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49739020631) passed Type and content checks and the production build.
- [x] Details cannot be used for questions, answers, or explanations. — Audited all 44 question-bank pages: 34 interactive pages and 10 Boards pages contain no `<details>` or `<summary>` elements. `scripts/check-content.mjs` applies `checkNoCollapsedQuestionContent()` in both `checkQuizPage()` and `checkBoardsPage()`, rejecting disclosure containers and collapsed answer/explanation content in every question-bank type. Exact-head CI run [49739866714](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49739866714) reports the Type and content checks step as successful.
- [x] Validators enforce Quiz-only question banks. — Extended `scripts/check-content.mjs` to strip both backtick and tilde code fences, ignore content inside native Quiz blocks, and reject standalone numbered question headings/stems and Question/Answer/Solution/Explanation labels outside Quiz blocks. It also rejects unmatched/incomplete Quiz tags. Existing stable-ID, keyed-response, post-submission explanation, single-QuizResults and per-page quota checks remain in force; the separate Boards validator continues to require written-response Markdown.
- [x] CHSE content and JEE/NEET extensions are separated in Notes and Formula Sheets. — Audited all 10 published chapter overviews and all 9 chapter-level Formula Sheets against the chapter entries in `SYLLABUS.md`. CHSE core remains in the main sequence; entrance/textbook-only topics are in separately labelled final sections, with human reproduction correctly requiring no extension because the checked CHSE/NEET scope overlaps. Corrected three leaks: removed the JEE-only addition-theorem cue and formula plus the variance formula from Probability's pre-extension method/revision tables, and removed the scalar-triple-product coplanarity formula from Vector Algebra's CHSE revision map. Their full treatment remains in the respective extension sections. The nine Formula Sheets already separate core/extension formulas; root subject Formula Sheets are navigation indexes only. The subsequent checklist item separately audits the required warning-callout presentation/placement.
- [x] Extension warning callouts appear at the end. — Audited all 16 extension-bearing chapter documents (8 overview Notes + 8 chapter Formula Sheets) against their corresponding `SYLLABUS.md` entries. Converted the four remaining MDX blockquotes to imported Starlight `<Aside type="caution">` components and the four remaining `.md` blockquotes to Starlight's native `:::caution` Markdown aside syntax. Preserved all warning wording, examination-session labels and extension content. Verified every callout is closed and placed immediately after its final extension heading, before the first extension subsection. The three documents without extensions (Applications of Derivatives Notes/Formula Sheet and Human Reproduction Notes) remain unchanged. CI run [49743632447](https://github.com/n0ctanedev/memory-n0tes/actions/runs/49743632447) on the implementation tree passed Mermaid validation, type/content checks and the production build; the deploy job was skipped by PR workflow design.
- [ ] Preferred video-source rules are documented and applied. — **Blocked pending maintainer approval:** the AOD rapid-revision tab uses Apeksha Ma'am, who is not in the approved Mathematics teacher roster; both Physics chapter tabs use Ravi Sir while the documented project preference is Rajwant Sir, and no approval to add Ravi Sir to the Physics teacher roster is recorded. Do not silently add teachers or remove/replace existing videos. All 10 chapter overview pages and resource audits have been checked for approved-channel use and required-slot reporting; the Chemical Kinetics overview now explicitly records its two missing mandatory slots, and the Biology resources record the preferred-PW search limitation. Resume only after the maintainer approves these teacher choices or directs replacement/removal.
- [ ] Root SYLLABUS.md covers all relevant chapters across all four subjects.
- [ ] CHSE, JEE, and NEET scope and weightage are represented accurately.
- [ ] Official and estimated weightage are clearly distinguished.
- [ ] Existing chapter overviews are linked from syllabus tables.
- [ ] New chapter creation updates the syllabus entry.
- [ ] Detailed chapter-wise tagged syllabus is present.
- [ ] Agents consult the syllabus before writing Notes, Formula Sheets, or Questions.
- [ ] Biology content-quality standards are applied.
- [ ] Biology diagrams use verified existing scientific assets only.
- [ ] SVGs are recoloured without changing scientific meaning.
- [ ] Other diagrams use accurate, high-quality existing static images.
- [ ] Mermaid flowcharts, process diagrams, and mindmaps compile correctly.
- [x] Biology questions follow the non-linear easy-to-hard progression. — Verified across all three Human Reproduction question banks; the NEET question-level provenance audit, CHSE Board source-family map, General MCQ scope audit and full Biology visual audit are now complete under P5.BIO.
- [ ] Existing root Formula Sheets are rebuilt.
- [ ] Root Formula Sheets contain only generated and verified chapters.
- [ ] Chapter additions update root Formula Sheets incrementally.
- [ ] All existing chapters have been audited and refactored where needed.
- [ ] Tests and production build pass.
- [ ] CI is green.
- [ ] No merge, deployment, or package publication has occurred.

## Final reporting

At completion, report:

- PR link and branch.
- Checkpoint status summary.
- Chapters and files changed.
- Question-bank conversion counts.
- Syllabus coverage and source notes.
- Root Formula Sheet registration status.
- Biology diagram sources added and any missing assets.
- Test/build/CI results.
- Any remaining blocked items.

The refactor is complete only when the work is implemented, validated, the checkpoint ledger is updated, and all Definition of Done items are satisfied.
