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

**Reaffirmation record — 2026-12-15:** The maintainer has explicitly restated the mandatory execution loop for this continuation. This workflow-only checkpoint is committed on the existing PR branch before any implementation or checklist-status change. The first incomplete checklist item must be handled in plan order; if it is blocked, record the precise blocker, commit that record, and stop for maintainer intervention.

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
| P5.BIO | Apply Biology content, diagram, Mermaid, and question-quality standards | **In progress** | Human Reproduction overview, existing SVG anatomy assets and all six Mermaid syntax checks are complete; full Biology question-bank difficulty/provenance and project-wide visual audit remain outstanding. |
| P6 | Add/update validators and run complete validation | **In progress** | Latest CI run 49448947470 at head 2b981fa: Mermaid validation passed; Astro/type and content-structure checks passed (90 content/reference pages). KaTeX lint remains at 547 display/alignment diagnostics across 16 documents. Production build passes the Integrals, Probability JEE Main and AOD JEE Advanced parser stops, then fails at maths/probability/jee-advanced.mdx:68:12. Fixing that next; KaTeX remediation remains open. |
| P7 | Final review and report | **Not started** | |

**Last updated:** 2026-12-15  
**Current checkpoint:** P6 — Fix the first currently exposed MDX build stop in `maths/vector-algebra/jee-mains.mdx:123:8` (now corrected in the latest checkpoint commit); next parser stop is `maths/probability/jee-advanced.mdx:68:12`. Continue with one parser fix, verification, plan tick and commit at a time.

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
| P5.BIO | Apply Biology content, diagram, Mermaid, and question-quality standards | **In progress** | Human Reproduction overview, existing SVG anatomy assets and all six Mermaid syntax checks are complete; full Biology question-bank difficulty/provenance and project-wide visual audit remain outstanding. |
| P6 | Add/update validators and run complete validation | **In progress** | Latest CI run 49448947470 at head 2b981fa: Mermaid validation passed; Astro/type and content-structure checks passed (90 content/reference pages). KaTeX lint remains at 547 display/alignment diagnostics across 16 documents. Production build passes the Integrals, Probability JEE Main and AOD JEE Advanced parser stops, then fails at maths/probability/jee-advanced.mdx:68:12. Fixing that next; KaTeX remediation remains open. |
| P7 | Final review and report | **Not started** | |

**Last updated:** 2026-12-15  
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
| P5.BIO | Apply Biology content, diagram, Mermaid, and question-quality standards | **In progress** | Human Reproduction overview, existing SVG anatomy assets and all six Mermaid syntax checks are complete; full Biology question-bank difficulty/provenance and project-wide visual audit remain outstanding. |
| P6 | Add/update validators and run complete validation | **In progress** | Latest CI run 49448947470 at head 2b981fa: Mermaid validation passed; Astro/type and content-structure checks passed (90 content/reference pages). KaTeX lint remains at 547 display/alignment diagnostics across 16 documents. Production build passes the Integrals, Probability JEE Main and AOD JEE Advanced parser stops, then fails at maths/probability/jee-advanced.mdx:68:12. Fixing that next; KaTeX remediation remains open. |
| P7 | Final review and report | **Not started** | |

**Last updated:** 2026-12-15  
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
| Mathematics | NextToppers |
| Physics | NextToppers |
| Chemistry | NextToppers |
| Biology | Physics Wallah (PW) |

These are source preferences, not permission to insert an unsuitable video.

- Check the preferred source first.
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
- [x] `src/content/docs/topics/biology/human-reproduction/general-mcq.mdx` — Expanded Human Reproduction General MCQ from 25 to 30 unique original practice questions, preserving all existing Quiz IDs. Added five harder synthesis questions integrating FSH/LH feedback, oocyte meiotic arrest, hCG/corpus-luteum maintenance, blastocyst cell lineages and parturition/lactation reflexes. Added the new scope/answer audit to resources.md. Validation: 30 unique Quiz IDs, four options and one keyed answer per item, 30 worked explanations, one QuizResults, zero disclosure wrappers; 0 PYQ claims.
- [x] `src/content/docs/topics/biology/human-reproduction/neet.mdx` — Expanded Human Reproduction NEET from 24 to 30 distinct secondary-source PYQ adaptations, with 0 original filler. Added six 2015–2019 records: sperm transport, spermiogenesis/spermiation, menstrual-phase matching, placental hormones, antral-follicle structure and parturition. Each new item has a secondary source locator and checked explanation; none is promoted to official-paper-verified status. Updated the year ledger and stated that 2026 Unit 6 remains the latest published NEET syllabus as of 15 December 2026. Validation: 30 unique Quiz IDs, four options and one key per item, 30 explanations, one QuizResults, no disclosure wrappers.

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
- Biology question banks follow the intended non-linear difficulty progression.

## Project-wide validation

### Checkpointed validation tasks

- [x] Fix the MDX assignment-expression parser stop at src/content/docs/topics/maths/integrals/jee-mains.mdx:195. The sum remains 23; the assignment-like expression inside the TeX brace group is replaced with a plain-text result. Full CI rerun is the verification gate.
- [x] Rerun the full PR-head workflow and record the exact remaining content, KaTeX and production-build diagnostics. — Run 49447369155 on head 02c4aa4: Mermaid passed; Astro/type and content-structure passed; KaTeX failed with 548 diagnostics across 16 files; production build now stops at maths/probability/jee-mains.mdx:440:25 after the Integrals parser fix.
- [x] Fix the newly exposed MDX parser stop in maths/probability/jee-mains.mdx:440:25. Rewrote the Bayes fraction as an explicit ratio with unchanged value 9/10; retained the exact-response answer [[9]].
- [x] Rerun the full PR-head workflow after the Probability parser fix and record the updated KaTeX/build diagnostics. — Run 49447937341 on head 0c70269: Mermaid, Astro/type and content structure passed; KaTeX still reports 548 diagnostics across 16 files; build advances past Probability and stops at maths/applications-of-derivatives/jee-advanced.mdx:208:8.
- [x] Fix the MDX parser error in maths/applications-of-derivatives/jee-advanced.mdx:208:8. Converted the legacy display-math delimiters around the 2024 Paper 2 Q10 function into a one-line standalone single-dollar KaTeX display, preserving the function and the question's zero-count answer.
- [x] Rerun the full PR-head workflow after the AOD JEE Advanced delimiter fix and record updated diagnostics. — Run 49448947470 on head 2b981fa: Mermaid, Astro/type and content structure passed; KaTeX remains at 547 diagnostics across 16 files; build advances past Integrals, Probability JEE Main and AOD JEE Advanced and stops at maths/probability/jee-advanced.mdx:68:12.
- [x] Fix the newly exposed MDX parser error in `maths/vector-algebra/jee-mains.mdx:123:8`. Converted the angle-bisector derivation and final boxed answer from legacy `\[...\]` display delimiters to one-line standalone `$...# Memory-N0tes Refactor Plan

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

**Reaffirmation record — 2026-12-15:** The maintainer has explicitly restated the mandatory execution loop for this continuation. This workflow-only checkpoint is committed on the existing PR branch before any implementation or checklist-status change. The first incomplete checklist item must be handled in plan order; if it is blocked, record the precise blocker, commit that record, and stop for maintainer intervention.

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
| P5.BIO | Apply Biology content, diagram, Mermaid, and question-quality standards | **In progress** | Human Reproduction overview, existing SVG anatomy assets and all six Mermaid syntax checks are complete; full Biology question-bank difficulty/provenance and project-wide visual audit remain outstanding. |
| P6 | Add/update validators and run complete validation | **In progress** | Latest CI run 49448947470 at head 2b981fa: Mermaid validation passed; Astro/type and content-structure checks passed (90 content/reference pages). KaTeX lint remains at 547 display/alignment diagnostics across 16 documents. Production build passes the Integrals, Probability JEE Main and AOD JEE Advanced parser stops, then fails at maths/probability/jee-advanced.mdx:68:12. Fixing that next; KaTeX remediation remains open. |
| P7 | Final review and report | **Not started** | |

**Last updated:** 2026-12-15  
**Current checkpoint:** P5.BIO — Continue with the next unchecked Biology audit item, applying the documented Biology content-quality standards. Preserve the one-item → evidence → tick → commit loop and stop only for a genuine intervention blocker.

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
| P5.BIO | Apply Biology content, diagram, Mermaid, and question-quality standards | **In progress** | Human Reproduction overview, existing SVG anatomy assets and all six Mermaid syntax checks are complete; full Biology question-bank difficulty/provenance and project-wide visual audit remain outstanding. |
| P6 | Add/update validators and run complete validation | **In progress** | Latest CI run 49448947470 at head 2b981fa: Mermaid validation passed; Astro/type and content-structure checks passed (90 content/reference pages). KaTeX lint remains at 547 display/alignment diagnostics across 16 documents. Production build passes the Integrals, Probability JEE Main and AOD JEE Advanced parser stops, then fails at maths/probability/jee-advanced.mdx:68:12. Fixing that next; KaTeX remediation remains open. |
| P7 | Final review and report | **Not started** | |

**Last updated:** 2026-12-15  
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
| P5.BIO | Apply Biology content, diagram, Mermaid, and question-quality standards | **In progress** | Human Reproduction overview, existing SVG anatomy assets and all six Mermaid syntax checks are complete; full Biology question-bank difficulty/provenance and project-wide visual audit remain outstanding. |
| P6 | Add/update validators and run complete validation | **In progress** | Latest CI run 49448947470 at head 2b981fa: Mermaid validation passed; Astro/type and content-structure checks passed (90 content/reference pages). KaTeX lint remains at 547 display/alignment diagnostics across 16 documents. Production build passes the Integrals, Probability JEE Main and AOD JEE Advanced parser stops, then fails at maths/probability/jee-advanced.mdx:68:12. Fixing that next; KaTeX remediation remains open. |
| P7 | Final review and report | **Not started** | |

**Last updated:** 2026-12-15  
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
| Mathematics | NextToppers |
| Physics | NextToppers |
| Chemistry | NextToppers |
| Biology | Physics Wallah (PW) |

These are source preferences, not permission to insert an unsuitable video.

- Check the preferred source first.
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
- [x] `src/content/docs/topics/biology/human-reproduction/general-mcq.mdx` — Expanded Human Reproduction General MCQ from 25 to 30 unique original practice questions, preserving all existing Quiz IDs. Added five harder synthesis questions integrating FSH/LH feedback, oocyte meiotic arrest, hCG/corpus-luteum maintenance, blastocyst cell lineages and parturition/lactation reflexes. Added the new scope/answer audit to resources.md. Validation: 30 unique Quiz IDs, four options and one keyed answer per item, 30 worked explanations, one QuizResults, zero disclosure wrappers; 0 PYQ claims.
- [x] `src/content/docs/topics/biology/human-reproduction/neet.mdx` — Expanded Human Reproduction NEET from 24 to 30 distinct secondary-source PYQ adaptations, with 0 original filler. Added six 2015–2019 records: sperm transport, spermiogenesis/spermiation, menstrual-phase matching, placental hormones, antral-follicle structure and parturition. Each new item has a secondary source locator and checked explanation; none is promoted to official-paper-verified status. Updated the year ledger and stated that 2026 Unit 6 remains the latest published NEET syllabus as of 15 December 2026. Validation: 30 unique Quiz IDs, four options and one key per item, 30 explanations, one QuizResults, no disclosure wrappers.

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
- Biology question banks follow the intended non-linear difficulty progression.

## Project-wide validation

### Checkpointed validation tasks

- [x] Fix the MDX assignment-expression parser stop at src/content/docs/topics/maths/integrals/jee-mains.mdx:195. The sum remains 23; the assignment-like expression inside the TeX brace group is replaced with a plain-text result. Full CI rerun is the verification gate.
- [x] Rerun the full PR-head workflow and record the exact remaining content, KaTeX and production-build diagnostics. — Run 49447369155 on head 02c4aa4: Mermaid passed; Astro/type and content-structure passed; KaTeX failed with 548 diagnostics across 16 files; production build now stops at maths/probability/jee-mains.mdx:440:25 after the Integrals parser fix.
- [x] Fix the newly exposed MDX parser stop in maths/probability/jee-mains.mdx:440:25. Rewrote the Bayes fraction as an explicit ratio with unchanged value 9/10; retained the exact-response answer [[9]].
- [x] Rerun the full PR-head workflow after the Probability parser fix and record the updated KaTeX/build diagnostics. — Run 49447937341 on head 0c70269: Mermaid, Astro/type and content structure passed; KaTeX still reports 548 diagnostics across 16 files; build advances past Probability and stops at maths/applications-of-derivatives/jee-advanced.mdx:208:8.
- [x] Fix the MDX parser error in maths/applications-of-derivatives/jee-advanced.mdx:208:8. Converted the legacy display-math delimiters around the 2024 Paper 2 Q10 function into a one-line standalone single-dollar KaTeX display, preserving the function and the question's zero-count answer.
- [x] Rerun the full PR-head workflow after the AOD JEE Advanced delimiter fix and record updated diagnostics. — Run 49448947470 on head 2b981fa: Mermaid, Astro/type and content structure passed; KaTeX remains at 547 diagnostics across 16 files; build advances past Integrals, Probability JEE Main and AOD JEE Advanced and stops at maths/probability/jee-advanced.mdx:68:12.
 KaTeX expressions. The vectors, equation, final exact-integer answer `37` and native numerical Quiz response are unchanged.
- [ ] Fix the next exposed MDX parser error in `maths/probability/jee-advanced.mdx:68:12`, preserving the original equation, question and response type.
- [ ] Resolve remaining KaTeX lint diagnostics one document at a time, retaining each formula's mathematics and formatting it with supported aligned/gathered/cases/matrix environments.
- [ ] Re-run production build after each build-blocking MDX fix; verify navigation, chapter links, SVG assets and Mermaid checks on the final head.
- [ ] Confirm all CI jobs pass before marking P6 complete.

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

- [ ] Branch is based on main and all work stays on the designated branch.
- [ ] PR is open against main and remains unmerged.
- [ ] Guidelines and agent instructions are consistent.
- [ ] Every question-bank question uses native Quiz.
- [ ] Details cannot be used for questions, answers, or explanations.
- [ ] Validators enforce Quiz-only question banks.
- [ ] CHSE content and JEE/NEET extensions are separated in Notes and Formula Sheets.
- [ ] Extension warning callouts appear at the end.
- [ ] Preferred video-source rules are documented and applied.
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
- [ ] Biology questions follow the non-linear easy-to-hard progression.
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
