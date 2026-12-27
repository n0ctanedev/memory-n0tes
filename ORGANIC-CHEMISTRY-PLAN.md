# Memory N0tes — Organic Chemistry Long-Term Plan

> **Status:** Maintainer-approved working plan  
> **Last updated:** 20 December 2026  
> **Scope:** One compact Class XI prerequisite note plus five Class XII Chemistry chapters  
> **Companion rules:** \`guidelines/08-organic-chemistry.md\`  
> **Source of truth:** This document governs the Organic Chemistry workstream. Update it whenever the maintainer changes the scope or an official Class XII syllabus changes.

---

## 1. Purpose

Organic Chemistry in Memory N0tes should feel like one connected subject. The Class XI concepts are included only to give students the foundations needed to understand the prescribed Class XII chapters. The project is **not** trying to reproduce the full Class XI Organic Chemistry course.

The workstream has three responsibilities:

1. **Prepare:** one compact Class XI prerequisite note, limited to the foundations genuinely needed for C6–C10.
2. **Teach and practise:** five complete Class XII chapters with CHSE-centred notes and their applicable Board/JEE/NEET question banks.
3. **Connect and revise:** chapter-local Rule Sheets where useful, plus two Chemistry-root references: a lossless Named Reactions Sheet and a cumulative Organic Cheatsheet arranged by concept rather than chapter.

## 2. Approved structure and scope

### 2.1 One combined Class XI prerequisite module

All Class XI Organic Chemistry foundations must live in **one folder and one notes page**:

\`src/content/docs/topics/chem/organic-basics/index.mdx\`

It combines, at a shallow level:
- Essential GOC: carbon bonding/hybridisation, structures, functional groups, basic nomenclature, simple isomerism, bond polarity/fission, nucleophiles/electrophiles, common intermediates and the electronic effects needed to understand Class XII reactivity.
- Essential Hydrocarbons: the basic distinction between alkanes, alkenes, alkynes and aromatic hydrocarbons; only the elementary reaction behaviour and benzene/aromatic-ring ideas needed to follow the later chapters.
- A short bridge explaining how these ideas appear in C6–C10.

**Depth limit:** include only what a student needs as prior knowledge to understand Class XII. Prefer short definitions, comparison tables and a few simple illustrative equations. Do not reproduce the full NCERT Class XI chapters, detailed reaction catalogues, lengthy mechanisms, exhaustive nomenclature rules, purification/elemental-analysis techniques, quantitative analysis, or entrance-level extensions.

This module is a prerequisite refresher, not a standalone replacement for the complete Class XI Chemistry syllabus. It is not a CHSE Class XII chapter and has no Class XII chapter marks.

### 2.2 Explicit exclusions for the Class XI prerequisite note

The combined prerequisite note must not contain:
- Hindi revision-video tabs or embedded revision videos.
- JEE Main, JEE Advanced or NEET syllabus mapping, exam-specific extension sections, PYQs or entrance question banks.
- Board Questions or General MCQ banks.
- Separate Rule Sheet, formula sheet, derivations page or resources page.
- Deep treatment of purification methods, Lassaigne's test, Dumas/Kjeldahl/Carius analysis, quantitative elemental estimation or empirical/molecular-formula calculations, unless a later Class XII chapter's actual prerequisite makes a specific item necessary.

A N0ctane Callout immediately below the page title must state that this is a shallow Class XII prerequisite refresher, does not include revision videos, and does not provide JEE/NEET coverage or practice.

### 2.3 Class XII chapter sequence

| ID | Chapter | CHSE theory marks | Periods |
|---|---|---:|---:|
| C6 | Haloalkanes and Haloarenes | 6 | 10 |
| C7 | Alcohols, Phenols and Ethers | 6 | 10 |
| C8 | Aldehydes, Ketones and Carboxylic Acids | 8 | 10 |
| C9 | Amines | 6 | 10 |
| C10 | Biomolecules | 7 | 12 |

C6–C9 account for 26/70 CHSE Chemistry theory marks. Including Biomolecules, the five Class XII chapters in this workstream account for 33/70 marks. These are the official allocations in the current project source register, not estimates.

### 2.4 Chemistry-root Organic reference sheets

The Chemistry subject root maintains two shared, incrementally updated revision pages:

- `src/content/docs/topics/chem/organic-cheatsheet.mdx` — a cumulative cross-chapter cheatsheet organised by concept (reagents, transformations, mechanisms, orders/selectivity, tests and conversion maps), never by chapter. It receives researched contributions from C6–C9 as each chapter is completed. A Grignard reagent is recorded here as a reagent/conversion tool, not as a named reaction.
- `src/content/docs/topics/chem/named-reactions.mdx` — the source-checked named organic transformation catalogue, using the fields Name, Reaction skeleton/example and Word definition. It is grouped by source module and updated without losing earlier entries.

Both pages are linked from the Chemistry sidebar, subject overview and subject syllabus. They are reference aids, not additional CHSE chapters or extra syllabus scope. Update them in the same PR as the chapter that contributes the new material; do not pre-fill future chapters.

Class XI foundations are not additional chapters in this table and must never be assigned Class XII marks.

## 3. Class XII examination boundaries

The Class XI prerequisite note is deliberately exam-neutral. Examination mapping and practice belong to the applicable Class XII chapters.

| Examination | Current reference | Rule |
|---|---|---|
| CHSE Odisha +2 Science Class XII | Regular subject-specific Chemistry syllabus 2023–24, plus later applicable CHSE notices | Governs C6–C10 Board scope and chapter marks. Do not substitute the vocational BFC PCMB syllabus. |
| JEE Main | Official Paper 1 syllabus 2027 | Map each Class XII chapter independently against the exact 2027 syllabus. |
| NEET UG | Official syllabus 2026 | Map each Class XII chapter independently against the exact 2026 syllabus; do not call it the 2027 syllabus. |
| JEE Advanced | Official 2026 Information Brochure/syllabus | Provisional reference only until official 2027 syllabus publication. Never label the 2026 map as confirmed 2027 coverage. |

Official references:
- [CHSE Odisha syllabus portal](https://chseodisha.nic.in/syllabus/)
- [Regular CHSE Class XI–XII Chemistry syllabus 2023–24](https://chseodisha.nic.in/sites/default/files/SYllabus/Chemistry%20CHSE%202023.pdf)
- [JEE Main 2027 Paper 1 syllabus](https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/20261024683680768.pdf)
- [JEE Main official documents](https://jeemain.nta.nic.in/documents/)
- [NEET UG 2026 syllabus](https://neet.nta.nic.in/document/syllabus-for-neet-ug-2026-examination/)
- [NEET UG official documents](https://neet.nta.nic.in/documents/)
- [JEE Advanced 2026 Information Brochure](https://jeeadv.ac.in/documents/IBEnglish_2026.pdf)
- [JEE Advanced syllabus status](https://jeeadv.ac.in/syllabus.html)

Recheck the applicable official syllabus at the start of every new Class XII chapter. Keep Board, JEE Main, NEET and JEE Advanced boundaries independent. The 2026 JEE Advanced syllabus remains provisional until the 2027 syllabus is officially released.

## 4. Source and academic policy

The maintainer's explicit source direction is authoritative for this repository. Follow sources the maintainer names or supplies, preserve accurate attribution and locators, and report genuine technical access/readability issues separately. Never invent verification or provenance.

### 4.1 Class XI prerequisite note

- Use NCERT Class XI Organic Chemistry and Hydrocarbons chapters as the conceptual source, but deliberately select and compress only the prior knowledge needed for Class XII.
- Do not treat NCERT chapter completeness as the target. The target is **Class XII readiness**.
- Use clear terminology and simple examples, not exhaustive coaching-level treatment.
- Do not introduce JEE/NEET syllabus claims, examination-specific material or entrance questions in this note.
- Do not embed revision videos. The Callout at the top explicitly records this boundary.

### 4.2 Class XII chapters

- PCB notes use NCERT terminology and treatment while respecting the regular CHSE Class XII syllabus.
- Identify the complete CHSE subtopic list before drafting. Keep all Board-prescribed material in the main notes sequence.
- Identify JEE Main, NEET and JEE Advanced additions separately using the exact session sources.
- Put verified entrance-only content at the end of the notes under the required N0ctane warning Callout.
- Do not classify material as entrance-only merely because it is difficult. Do not infer syllabus coverage from a different examination.
- Preserve reaction conditions, reagents, substrate limits, products, exceptions, mechanisms and stereochemical outcomes where the applicable syllabus requires them.

### 4.3 Question banks

For completed Class XII chapters, apply the repository-wide requirements:
- Boards Questions: at least 30 distinct written-response questions with fully worked answers per CHSE chapter.
- General MCQ: at least 25 distinct native Quiz questions.
- JEE Main, JEE Advanced and NEET: at least 20 distinct syllabus-valid questions on each applicable exam page. The minimum is a completion gate, not a stopping target.
- Source order: official-paper-verified PYQs → third-party paper records → published sample/publisher questions → original challenging practice for documented gaps.
- Preserve question response formats, visual information and honest provenance. Never fabricate paper identity, year, shift, question number or official-key verification.
- Do not create any of these question-bank pages for the combined Class XI prerequisite note.

### 4.4 Revision videos

Class XII Chemistry chapters follow the strict Hindi/Hinglish source and runtime policy in \`guidelines/05-revision-videos.md\`. Search both official PW/verified PW branches and official Next Toppers channels; Tapur Ma'am remains the preferred Chemistry educator subject to verification. Do not extend these video requirements to the combined Class XI prerequisite note.

## 5. Page architecture

### 5.1 Combined Class XI prerequisite module

The folder contains one real notes page only:

\`src/content/docs/topics/chem/organic-basics/index.mdx\`

No other Class XI Organic Chemistry module or duplicate Hydrocarbons folder is to be created. The page may use short tables and equations, but should remain a single coherent set of shallow notes.

The page begins with:
1. H1 title.
2. N0ctane Callout stating the purpose and explicit exclusions: no revision videos and no JEE/NEET coverage or question banks.
3. Short contents map.
4. Essential foundations, in the learning order below.
5. A short Class XII connection map.

Recommended learning order:
1. Carbon valency, basic hybridisation, sigma/pi bonds.
2. Structural representations and common functional groups.
3. Basic IUPAC naming conventions needed to read Class XII names.
4. Basic chain/position/functional-group isomerism and the idea of chirality/geometrical isomerism.
5. Bond polarity, bond fission, nucleophiles/electrophiles and the common reactive intermediates.
6. Inductive effect, resonance and hyperconjugation at recognition level.
7. Basic reaction classes: substitution, addition, elimination, oxidation and reduction.
8. Hydrocarbon families: alkanes, alkenes, alkynes and benzene/aromatic rings; only basic structural and reaction behaviour.
9. How the foundations support halo compounds, alcohols/phenols/ethers, carbonyl compounds, carboxylic acids, amines and diazonium salts.

Do not create a separate Rule Sheet, formula page, derivation page, resources page, Board Questions, General MCQ, JEE Main, JEE Advanced or NEET page for this module.

### 5.2 Class XII chapters C6–C9

Each chapter has its own folder and focused PR. Usual pages:
- \`index.mdx\` for complete notes and required revision-video tabs.
- \`boards-questions.md\` for CHSE written-response practice.
- \`general-mcq.mdx\` for native Quiz practice.
- Applicable \`jee-mains.mdx\`, \`jee-advanced.mdx\` and \`neet.mdx\` pages.
- \`rule-sheet.md\` when it materially helps revision.
- \`resources.md\` and \`assets/\` as needed.

Do not create formula sheets or derivations merely to fill a folder. Chapter Rule Sheets should focus on local revision needs. The two Chemistry-root Organic references handle cross-chapter accumulation so that reagent/order knowledge is not fragmented into chapter-wise duplicates.

### 5.3 Biomolecules

Keep Biomolecules as its own biochemical chapter. Its Board and applicable entrance requirements still follow generic project rules. Add a reference sheet only when it materially improves revision; do not force a reaction Rule Sheet into it.

## 6. Class XII notes and scientific presentation

- Keep revision-video tabs at the top of each Class XII chapter and verify them using the strict video rules.
- State the exact CHSE and examination-scope checkpoint.
- Keep CHSE core in the normal learning sequence.
- Put only verified JEE/NEET-only content in a separate final section with N0ctane \`Callout tone="warning"\`.
- Place reaction schemes beside their explanations.
- Preserve substrates, reagents, catalysts, solvent, temperature/light/pressure, products, mechanisms, selectivity and limitations where relevant.
- Use correct chemical formulae and mhchem notation inside single-dollar KaTeX.
- Store chapter-local assets in the chapter's \`assets/\` directory.
- Diagrams must be chemically accurate, labelled, attributable when sourced, responsive, and screen-fit within article width and normally \`min(70vh, 760px)\`.
- Do not include decorative or ambiguous molecular drawings.

## 7. Chemistry-root Named Reactions Sheet — incremental and lossless

**Path:** \`src/content/docs/topics/chem/named-reactions.mdx\`

This is one central Chemistry-root reference, not a bulk-generated list. It is composed as Class XII Organic Chemistry chapters are researched. Do not populate it all at once.

Every entry uses the three student-facing fields:

| Name | Reaction skeleton / example | Word definition |
|---|---|---|

For each C6–C9 chapter:
1. Research the chapter's actual textbook, official syllabus and relevant verified question sources.
2. Identify named organic transformations genuinely encountered in those sources.
3. Check that each item is a named reaction/synthesis, not a generic reaction class, named analytical test, reagent or purification technique.
4. Add eligible verified reactions to the central sheet in the same PR as the chapter.
5. Record source chapter and exact source locator.
6. Preserve defining reaction skeleton, essential reagents/conditions, substrate restrictions, product relationship and selectivity.
7. If a reaction is encountered again, retain one canonical entry and append verified examples, variants and provenance. Never overwrite or discard existing details.
8. Keep materially distinct variants separate; aliases belong with the canonical name and do not create duplicate entries.
9. If no qualifying reaction is found in a chapter, make no addition and record that result in the chapter's resources audit.

The combined Class XI prerequisite note is not the source of a new catalogue-building exercise. Preserve the already existing Wöhler synthesis entry as historical catalogue content; do not add more entries from the shallow prerequisite note simply to expand the sheet. Future incremental contributions come from the individual Class XII Organic Chemistry chapter sources.

## 8. Implementation roadmap

Work one module at a time. Each Class XII chapter gets a focused PR. Do not mix unrelated chapters.

| Order | Work item | Main outcome |
|---:|---|---|
| 0 | Scope/guideline alignment | This plan and the companion rules accurately describe the compact foundation decision |
| 1 | Combined Class XI Organic Foundations | One shallow GOC + Hydrocarbons prerequisite note in one folder, with the required top Callout |
| 2 | C6 Haloalkanes and Haloarenes | Complete CHSE notes, separate entrance extensions/banks, useful Rule Sheet and C6-sourced named reactions |
| 3 | C7 Alcohols, Phenols and Ethers | Complete CHSE notes, separate entrance extensions/banks, useful Rule Sheet and C7-sourced named reactions |
| 4 | C8 Aldehydes, Ketones and Carboxylic Acids | Complete CHSE notes, reaction-focused practice, useful Rule Sheet and C8-sourced named reactions |
| 5 | C9 Amines | Complete CHSE notes, applicable banks, useful Rule Sheet and C9-sourced named reactions |
| 6 | C10 Biomolecules | Complete distinct biochemical chapter and applicable banks |
| 7 | Integration audit | Reconcile five Class XII chapters, subject Formula Sheet if relevant, and the central Named Reactions Sheet |

Hydrocarbons is not a separate PR or folder. It is included in item 1 as a shallow prerequisite section only.

### Current workstream status — 27 December 2026

- **C6 — Haloalkanes and Haloarenes:** merged through [PR #74](https://github.com/n0ctanedev/memory-n0tes/pull/74).
- **C7 — Alcohols, Phenols and Ethers:** merged through [PR #91](https://github.com/n0ctanedev/memory-n0tes/pull/91).
- **C8 — Aldehydes, Ketones and Carboxylic Acids:** merged through [PR #93](https://github.com/n0ctanedev/memory-n0tes/pull/93). Its video-slot follow-up was corrected in [PR #98](https://github.com/n0ctanedev/memory-n0tes/pull/98).
- **C9 — Amines:** active workstream on `chapter/chem-amines`, based on the current `main` commit. The focused C9 PR is to be opened against `main` and left unmerged for maintainer review.
- C9 deliverables in this workstream:
  - CHSE Unit IX notes with the exact 6-theory-mark / 10-period boundary; separately mapped JEE Main 2027 Unit 18, NEET UG 2026 Unit 18 and provisional JEE Advanced 2026 references; plus a focused Rule Sheet.
  - General MCQ: exactly 25 (10 complete official CHSE Chemistry Question Bank items + 15 NCERT Exemplar Type-I items).
  - Board written-response bank: exactly 30 (20 CHSE Question Bank Group C prompts + 4 Group D prompts + 6 NCERT Exemplar written prompts), in suggested 2-/3-/5-mark answer-depth sections.
  - JEE Main: exactly 20 (15 third-party paper records, not official-paper-verified + 5 NCERT Exemplar Type-II published-practice items).
  - JEE Advanced: exactly 20 (12 original-IIT-paper-verified PYQs, including 2026 Paper 2 Chemistry Q8 + 5 third-party paper records + 3 NCERT Exemplar Type-II items); 2026 syllabus is provisional until the 2027 syllabus is published.
  - NEET: exactly 20 (13 third-party paper records + 7 NCERT Exemplar published-practice items).
  - C9 source/resource ledger, four new source-checked named-reaction entries, cumulative Organic Cheatsheet update, and Chemistry sidebar/index/syllabus registration.
- Provenance remains separated: CHSE Question Bank entries are not labelled as annual Board PYQs; NTA/JEE secondary transcriptions remain third-party records; IIT-paper-verified Advanced questions have original paper locators; NCERT Exemplar items are published practice, not PYQs. The C9 Quick Revision slot remains empty because no approved, verified short Hindi chapter recap was found; the eligible Next Toppers one-shot is retained.
- **Release gate:** inspect the PR's CI checks and production build; record only results confirmed by their actual exit/status. Do not publish an announcement/blog, modify PWA Chapter Updates, push notifications or deploy as part of ordinary chapter work.
- **Maintainer instruction:** open the C9 pull request against `main` and do not merge it. C10 Biomolecules is next after C9.
## 9. Per-task workflow

1. Read this plan, \`guidelines/08-organic-chemistry.md\`, root/agent guidelines and relevant generic guidelines.
2. Do not inspect, edit or clean up chapter announcements during ordinary content work. Announcement maintenance is a separate task and requires an explicit maintainer request.
3. For the Class XI foundation task, keep the page deliberately shallow and limited to Class XII prerequisites. Do not create video or examination content.
4. For each Class XII chapter, read its exact Chemistry syllabus entry and build a separate CHSE/JEE Main/NEET/JEE Advanced session map.
5. Inspect actual textbook, syllabus, paper and key sources; retain precise locators and honest provenance.
6. Draft the full CHSE topic outline before writing.
7. Add only genuinely useful optional Rule Sheets and assets.
8. For C6–C9, update the central Named Reactions Sheet from that chapter's verified sources in the same PR.
9. Research question banks in the required source order and build only complete applicable pages.
10. Validate chemistry, conditions, notation, tags, source provenance, question counts, Quiz IDs, diagrams, links and draft frontmatter.
11. Open a focused PR. Do not merge unless explicitly instructed.

## 10. Completion and publication gates

### Combined Class XI prerequisite note

Complete when:
- There is exactly one module folder with one notes page.
- The note combines selected GOC and Hydrocarbons foundations in a single shallow narrative.
- Every included topic supports understanding of one or more C6–C10 chapters.
- It does not become full Class XI course notes or add unrequested analytical/entrance content.
- The N0ctane Callout appears immediately below the H1 and clearly states no revision videos and no JEE/NEET content/practice are included.
- No separate video, question-bank, Rule Sheet, formula, derivation or resource pages exist for this module.
- The page is buildable and remains unlisted unless publication is explicitly requested.

### Class XII chapters

A chapter is academically complete only when all applicable notes/pages/question banks meet the generic project minimums, the scope and sources are auditable, diagrams are accurate and screen-fit, and repository checks/build have passed or exact blockers are disclosed.

### Navigation and notifications

- **Completed chapters/modules are listed by default.** Once the defined content is complete, syllabus/source checks are satisfied, applicable page requirements are met, and repository validation passes, add the module to the Chemistry sidebar registry, subject index and subject syllabus in the same PR.
- The combined Class XI Organic Foundations note is intentionally complete as one page. It has no exam banks or revision videos by design; those omissions do not make it incomplete. Once validated, list it as a completed Chemistry learning module.
- If a task is explicitly partial or has unresolved mandatory content/validation gaps, keep it unlisted and report the exact gap.
- Preserve `topic: chem` on every page as required by the sidebar-topics integration.
- **Announcements and PWA Chapter Updates are opt-in.** Do not create them during ordinary chapter generation, navigation listing, PR creation, merge or deployment. Only create a specific notification when the maintainer explicitly requests it.
- A PR being marked draft or awaiting merge does not prevent a completed chapter from being listed. A merge or deployment does not itself create an announcement or push notification.
## 11. Plan maintenance

- Update this plan and \`guidelines/08-organic-chemistry.md\` together whenever the maintainer changes the foundation scope or another Organic Chemistry rule.
- Recheck CHSE, JEE Main, NEET and JEE Advanced official sessions before each Class XII chapter.
- When JEE Advanced 2027 is published, inspect the actual official document before replacing the provisional 2026 map.
- Update the root Named Reactions Sheet only from source-verified Class XII chapter contributions, preserving previous material.
- Keep root \`SYLLABUS.md\` as the shared source/session/weightage register and Chemistry \`syllabus.md\` as the detailed Chemistry scope map.
