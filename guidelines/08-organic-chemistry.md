# 8. Organic Chemistry — module-specific rules

This is the compact Organic Chemistry execution rulebook. The long-term scope, session matrix, architecture, roadmap and incremental Named Reactions Sheet policy live in the root **[ORGANIC-CHEMISTRY-PLAN.md](../ORGANIC-CHEMISTRY-PLAN.md)**. Read that plan before every Organic Chemistry creation or refactor. Update both documents when a maintainer-approved rule changes.

## 1. Mandatory preflight

Before any Organic Chemistry academic edit:

1. Read `ORGANIC-CHEMISTRY-PLAN.md`, `GUIDELINES.md`, `AGENTS.md` and relevant files under `guidelines/`.
2. Read the exact module/chapter entry in `src/content/docs/topics/chem/syllabus.md`.
3. Build or update the separate CHSE, JEE Main, NEET and JEE Advanced topic map using exact session labels. JEE Advanced 2026 remains provisional until its official 2027 syllabus is published.
4. Inspect the actual textbook, syllabus and source material. The Organic Basics baseline is NCERT Class XI Chemistry Part II, “Organic Chemistry — Some Basic Principles and Techniques”. For C6–C10, use NCERT Class XII Chemistry while respecting the CHSE map.
5. At the start of the task, inspect all announcement entries in `n0ct.config.mjs` and apply the seven-calendar-day expiry policy.

Organic Basics and Hydrocarbons are Class XI foundation modules, not CHSE Class XII chapters. Do not assign them Class XII marks or create Class XII Board Questions pages.

## 2. Module boundaries and sequence

Build one focused module per PR, in this order:

1. Class XI `organic-basics`: Organic Chemistry — Some Basic Principles and Techniques.
2. Class XI `hydrocarbons`: a separate future module. Do not merge it into Organic Basics.
3. Class XII C6 Haloalkanes and Haloarenes.
4. Class XII C7 Alcohols, Phenols and Ethers.
5. Class XII C8 Aldehydes, Ketones and Carboxylic Acids.
6. Class XII C9 Amines.
7. Class XII C10 Biomolecules, kept as a distinct biochemical chapter.

Do not absorb later chapters' notes or question banks into an earlier module to make it appear complete.

## 3. Exam-scope rules

Every exam is mapped independently against its official syllabus and session.

- **CHSE Class XII:** C6–C10 follow the regular +2 Science subject-specific Chemistry syllabus, not the vocational BFC PCMB document. Organic Basics has no Class XII Board question page or mark allocation.
- **JEE Main 2027:** Organic Basics maps to Unit 13 (Purification and Characterisation) and Unit 14 (Some Basic Principles of Organic Chemistry). Hydrocarbons is separate Unit 15.
- **NEET UG 2026:** Organic Basics maps to Units 13–14; Hydrocarbons is Unit 15. Map Unit 20 Practical Chemistry separately where a module includes organic functional-group tests/preparations.
- **JEE Advanced 2026:** use the actual 2026 syllabus wording as provisional. Do not import JEE Main's full purification/quantitative-analysis unit into Advanced unless the Advanced syllabus includes it. Advanced restricts stereochemistry and empirical-formula requirements; respect its specific exclusions and its separate practical-organic detection list.
- Do not include a topic in an exam bank merely because it appears in NCERT or another exam syllabus. Keep partial overlaps explicit.

## 4. Notes and reaction teaching

- Keep NCERT explanation concise but complete. Preserve definitions, structural representations, functional-group classifications, nomenclature rules, reagents, conditions, exceptions and examples.
- Use a prerequisite learning sequence: carbon valency/hybridisation → structural representation/classification → nomenclature → isomerism → bond fission/reagents/intermediates → electronic effects → reaction types → purification/analysis.
- Distinguish inductive, electromeric, resonance and hyperconjugative effects by permanence, electron system and applicable conditions.
- Do not state universal intermediate-stability or reactivity orders without the relevant substrate, solvent and condition qualifications.
- Do not reduce a mechanism to a memorised arrow if the applicable syllabus tests the mechanism. Show electron movement and intermediates where useful.
- Keep CHSE XII core in the normal C6–C10 chapter sequence. Put only verified JEE/NEET-only content in a distinct final section introduced by N0ctane `Callout tone="warning"`.
- Use valid single-dollar KaTeX and mhchem chemical notation. Verify structures, formulae, charges, stoichiometry, arrows and conditions.
- Diagrams must be chemically accurate, labelled, attributable when sourced, responsive and screen-fit.

## 5. Rule sheets and optional pages

Rule Sheets are recommended where they add quick-recall value, for example:
- Nomenclature priorities and common naming rules.
- Electronic-effect comparisons and intermediate-stability tables with conditions.
- Reagent/condition/product tables.
- Reaction families, named transformations and conversion maps.
- Qualitative-analysis procedures, functional-group tests and exceptions.
- Directing effects, acidity/basicity comparisons and stereochemical rules.

Do not create an empty or generic Rule Sheet just to fill a folder. Do not create formula sheets or derivations unless a real academic need appears; reaction equations and mechanisms usually belong in notes.

Organic Basics must not have `boards-questions.md`. Use chapter-local `assets/` for figures actually used by the module.

## 6. Question-bank requirements

Apply `guidelines/04-question-banks.md` without weakening it:

| Page | Minimum |
|---|---:|
| General MCQ | 25 distinct native Quiz questions |
| JEE Main | 20 distinct questions when included in the current syllabus |
| JEE Advanced | 20 distinct questions when included in the current syllabus |
| NEET | 20 distinct questions when included in the current syllabus |
| Boards Questions | 30 distinct written-response questions only for CHSE Class XII C6–C10 |

- Research authentic PYQs first, then third-party paper records, then published sample/publisher questions, and finally original difficult practice only for a documented gap.
- Do not create an entrance page until research can support at least 20 distinct, syllabus-valid questions. Do not leave placeholder or incomplete banks that look complete.
- Every non-original item needs a question-level source locator. Distinguish official-paper identity verification from official-key verification.
- General MCQ and entrance banks use native Starlight Quiz blocks, preserve the actual response format and include a worked post-submission explanation.
- Board questions remain written-response Markdown with worked answers. Do not create them for the Class XI Organic Basics module.
- Keep exactly one `QuizResults` after all Quiz blocks on each interactive bank page.

## 7. Central Named Reactions Sheet — mandatory incremental update

The central page is `src/content/docs/topics/chem/named-reactions.mdx`. It is a Chemistry-root reference page, not a chapter-local Rule Sheet.

Every entry must use the three student-facing fields:

| Name | Reaction skeleton / example | Word definition |
|---|---|---|

The sheet is composed **losslessly and incrementally**:

1. Source named reactions only from the module/chapter currently being researched. Do not pre-fill future chapters from memory.
2. Add each eligible, verified named organic transformation from that module in the same PR.
3. Preserve its complete defining reaction skeleton, essential reagents/conditions, substrate restrictions, product relationship and selectivity.
4. Record module/chapter and exact source provenance in the associated section/source note.
5. When another chapter encounters the same reaction, keep one canonical entry and append the new verified example, variant or provenance. Never overwrite or discard existing detail.
6. Keep materially distinct variants separate; aliases belong with the canonical name and do not create duplicates.
7. Do not add named tests, purification techniques, analytical methods, reagents or generic reaction classes. Those belong in chapter Notes/Rule Sheets.
8. If the chapter has no eligible named reaction, make no central-sheet addition and record that finding in its `resources.md`.

The Organic Basics source chapter documents Wöhler's synthesis of urea from ammonium cyanate, so it can provide the first entry. Do not classify Lassaigne's test, Dumas method, Kjeldahl method or Carius method as named organic reactions.

## 8. Required PR reporting

For each module, report:

- Files created/changed.
- The separate CHSE/JEE Main/NEET/JEE Advanced session map and exact scope boundaries.
- Question counts per bank and provenance tier; identify banks not yet built.
- Named reactions added/enriched or the verified reason for no additions.
- Rule Sheets and assets created, with their purpose.
- Revision-video slots verified and outstanding gaps.
- Validation/build commands actually run and their exit status.
- Draft/unpublished state and remaining work.

Every page in an unlisted draft module must have `topic: chem` frontmatter. Do not add draft modules or the central Named Reactions Sheet to the visible Chemistry index, sidebar, public syllabus overview-link table or announcements until the maintainer explicitly says **finalize and publish**.
