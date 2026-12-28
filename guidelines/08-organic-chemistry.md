# 8. Organic Chemistry — module-specific rules

The long-term scope, sequence, file architecture, source policy and Named Reactions Sheet rules live in the root **[ORGANIC-CHEMISTRY-PLAN.md](../ORGANIC-CHEMISTRY-PLAN.md)**. Read that plan before every Organic Chemistry task. Update both documents together whenever the maintainer changes an Organic Chemistry-specific decision.

## 1. Mandatory preflight

Before any Organic Chemistry academic edit:

1. Read `ORGANIC-CHEMISTRY-PLAN.md`, `GUIDELINES.md`, `AGENTS.md` and relevant files under `guidelines/`.
2. Read the exact entry in `src/content/docs/topics/chem/syllabus.md`.
3. Inspect the applicable textbook and official syllabus sources. Do not infer exam scope from memory.
4. Inspect announcement entries in `n0ct.config.mjs` and apply the seven-calendar-day expiry policy at the start of the content task.

## 2. Class XI Organic Foundations — one shallow note only

All Class XI Organic Chemistry foundations must be combined in **one folder and one notes page**:

`src/content/docs/topics/chem/organic-basics/index.mdx`

This single page includes selected GOC, Hydrocarbons and only the background concepts needed to understand Class XII C6–C10.

- Keep it shallow: definitions, simple structures, short comparison tables and a few illustrative equations.
- Do not reproduce the complete NCERT Class XI chapters or build a standalone Class XI course.
- Do not go deeply into reaction mechanisms, exhaustive nomenclature, purification, elemental analysis, quantitative analysis or other topics not needed to understand C6–C10.
- Do not create a separate Hydrocarbons folder or chapter. Do not create separate Rule Sheet, formula, derivation, resources, question-bank or Boards Questions pages for this foundation module.
- `scripts/check-content.mjs` treats `chem/organic-basics` as a single-page prerequisite exception: it requires only `index.mdx` and does not require the chapter-wide General MCQ bank.
- Do not include revision-video tabs or embedded revision videos.
- Do not include JEE Main, JEE Advanced or NEET syllabus mapping, entrance-only extensions, PYQs or JEE/NEET question banks.
- Immediately below the H1, display a N0ctane Callout explaining that the page is a shallow Class XII prerequisite refresher, has no revision videos, and contains no JEE/NEET coverage or practice.

The page is not a CHSE Class XII chapter. Do not assign Class XII marks or create a Class XII Board Questions page. It is not intended to replace the complete Class XI NCERT course.

### Recommended content boundary

Include only the foundations needed later:
- Carbon tetravalency, basic hybridisation, sigma and pi bonds.
- Simple structural/bond-line representations and the C6–C10 functional groups.
- Basic IUPAC naming conventions needed to read Class XII compound names.
- Basic chain/position/functional-group isomerism; brief chirality and geometrical-isomerism concepts where they help understand prescribed Class XII properties.
- Bond polarity and cleavage; nucleophiles/electrophiles; basic carbocation, carbanion and radical concepts.
- Inductive effect, resonance and hyperconjugation at recognition level.
- Basic substitution, addition, elimination, oxidation and reduction ideas.
- Alkanes, alkenes, alkynes and benzene/aromatic rings at introductory level, with only the elementary behaviour required to understand C6–C10.
- A concise bridge showing where these ideas reappear in halo compounds, alcohols/phenols/ethers, carbonyl compounds, carboxylic acids, amines and diazonium salts.

Anything that does not support one or more Class XII chapters should be omitted.

## 3. Class XII chapter rules

C6–C10 remain separate Class XII chapters and must follow the ordinary repository standards.

### Current chapter queue — 28 December 2026

- **C6 — Haloalkanes and Haloarenes:** merged through [PR #74](https://github.com/n0ctanedev/memory-n0tes/pull/74).
- **C7 — Alcohols, Phenols and Ethers:** merged through [PR #91](https://github.com/n0ctanedev/memory-n0tes/pull/91).
- **C8 — Aldehydes, Ketones and Carboxylic Acids:** merged through [PR #93](https://github.com/n0ctanedev/memory-n0tes/pull/93); video correction through [PR #98](https://github.com/n0ctanedev/memory-n0tes/pull/98).
- **C9 — Amines:** merged through [PR #103](https://github.com/n0ctanedev/memory-n0tes/pull/103).
- **C10 — Biomolecules:** active on `chapter/chem-biomolecules`; open the focused PR against `main` and leave unmerged.

C10 remains biochemical. Follow the full CHSE Unit X boundary and separate JEE Main 2027, NEET UG 2026 and provisional JEE Advanced 2026 mapping. Do not force a reaction Rule Sheet or update shared Named Reactions/Organic Cheatsheet pages.

- C10 covers carbohydrates, proteins, enzymes, vitamins, elementary hormones and nucleic acids; do not import fatty acids/lipids into CHSE core merely because they occur in NCERT.
- Preserve exact quotas: 25 General MCQ, 30 Board written responses and 20 each JEE Main/JEE Advanced/NEET. Keep CHSE question-bank practice, third-party paper records and published Exemplar practice visibly distinct.
- JEE Main and NEET each use 20 third-party paper records; JEE Advanced uses 10 third-party records plus 10 published NCERT Exemplar questions. Do not label any secondary archive item as an officially verified PYQ.
- Keep the exact archive item locator, source date/session and direct source URL in each Quiz. Never turn archive-local NEET question numbers into original NTA question numbers.
- Exclude/document unsupported matching, image-dependent or cancelled-session items. Do not invent missing figures, options or answer-key provenance.
- No C10 announcement, blog post, PWA push or deployment unless separately requested.
## 4. Class XII notes and reactions

- Use NCERT terminology and treatment while respecting the CHSE syllabus.
- Preserve reaction substrates, reagents, catalysts, solvent, temperature/light/pressure, products, conditions, mechanisms, selectivity and limitations when relevant.
- Explain mechanisms where prescribed or essential to understanding; avoid padding notes with unnecessarily deep mechanisms.
- Keep reaction schemes beside their explanations.
- Use valid single-dollar KaTeX and mhchem notation. Verify charges, stoichiometry, bond order, arrows and conditions.
- Diagrams must be chemically accurate, meaningfully labelled, attributable when sourced, responsive and screen-fit.

## 5. Rule Sheets and optional pages

For C6–C9, a Rule Sheet is recommended when it materially improves revision, for example:
- Reagent/condition/product tables.
- Reaction families, named transformations and conversion maps.
- Directing effects, acidity/basicity comparisons and useful exceptions.
- Functional-group tests when prescribed and useful.
- Stereochemical outcomes or substrate restrictions.

Do not create empty/generic pages to fill a folder. Formula sheets and derivations are not expected for these Organic Chemistry modules unless a genuine academic need appears.

## 6. Class XII question banks

Apply `guidelines/04-question-banks.md` and the exact stop-at-quota source-allocation rule:

| Page | Exact required count |
|---|---:|
| General MCQ | **25 exactly** distinct native Quiz questions |
| Boards Questions | **30 exactly** distinct written-response questions for CHSE Class XII |
| JEE Main | **20 exactly** distinct questions when the current syllabus includes the chapter |
| JEE Advanced | **20 exactly** distinct questions when the current syllabus includes the chapter |
| NEET | **20 exactly** distinct questions when the current syllabus includes the chapter |

- Research official-paper-verified PYQs first, then third-party paper records, then published sample/publisher questions, and finally original difficult practice for a documented gap.
- Preserve actual response formats and source diagrams; never fabricate provenance or official-key checks.
- Board questions remain written-response Markdown with complete worked answers.
- General MCQ and entrance banks use native Starlight Quiz blocks with one `QuizResults` each.
- These question-bank requirements apply to completed Class XII chapters, **not** to the Class XI prerequisite note.

## 7. Chemistry-root Named Reactions Sheet — incremental update

The central catalogue lives at `src/content/docs/topics/chem/named-reactions.mdx`. It is built incrementally from the Class XII Organic Chemistry chapters, not populated in one bulk pass.

Every entry must use the requested fields:

| Name | Reaction skeleton / example | Word definition |
|---|---|---|

For each C6–C9 chapter:
1. Source candidate reactions only from the chapter's inspected textbook, syllabus-relevant source material and verified question sources.
2. Confirm the item is a named organic transformation, not a generic reaction type, named test, analytical method or reagent.
3. Add verified entries in the same chapter PR and record exact chapter/source provenance.
4. Preserve defining skeleton, reagents, conditions, substrate restrictions, product relationship and selectivity.
5. If an existing reaction appears again, retain its canonical entry and append new examples/variants/provenance. Never overwrite or discard earlier information.
6. Keep materially different variants distinct; aliases do not create duplicate rows.
7. If a chapter contributes no qualifying reaction, make no addition and document that finding in the chapter resource/audit notes.

The combined Class XI prerequisite page is not a new source sweep for the Named Reactions Sheet. Retain the already existing Wöhler entry, but do not add further items from the shallow foundation note simply to grow the catalogue.

## 8. Chemistry-root Organic Cheatsheet — cumulative and cross-chapter

**Path:** `src/content/docs/topics/chem/organic-cheatsheet.mdx`

This is the quick-use reference for high-frequency Organic Chemistry. It must be organised by the type of information a student needs to recall, **not** by chapter. Use stable subject-matter sections such as:
- Reagents and the transformations they perform (including reagent preparation, work-up and moisture/solvent restrictions).
- Important reaction families and conversion skeletons.
- Mechanism-selection cues and stereochemical outcomes.
- Reaction orders, acidity/basicity, stability, directing effects and other selectivity rules.
- Diagnostic tests and observations when they are prescribed/useful.
- Short reaction/conversion maps that connect functional groups.

For each C6–C9 chapter, add only verified high-frequency items from its inspected textbook, official syllabus and relevant question sources to the **existing category**. Do not create a new chapter section or duplicate the full chapter Rule Sheet. Keep each item concise but retain substrate limitations, exact reagent/conditions, product and work-up. Mark CHSE-core and entrance-only scope accurately. Include a source/chapter cue so each reference remains traceable. Grignard is a reagent family and belongs in the reagent/conversion sections; it is not a named reaction.

Use a small number of clear, chemically accurate diagrams where a pathway or comparison is easier to understand visually. For simple reaction schemes, structures or comparisons, use a transparent, theme-aware `ThemeSvg` only when the exact bonds, charges, stereochemistry, labels and reaction relationships can be verified. Use a trustworthy source image for complex or source-specific artwork; never guess a chemical structure or redraw uncertain stereochemistry. ThemeSvg text must use active N0ctane text tokens so it switches contrast in dark/light mode. Preserve source attribution, meaningful alt text and responsive screen-fit. Link this page from the Chemistry sidebar, Chemistry overview and Chemistry syllabus. Update it in the same PR as each Organic chapter; do not bulk-fill future chapters.

## 9. Required PR reporting

For the combined Class XI foundation update, report that it is one shallow note, confirm that there are no video/exam/question-bank pages, and verify the required Callout is immediately below the title.

For each Class XII chapter PR, report:
- Files created/changed.
- Exact CHSE/JEE Main/NEET/JEE Advanced syllabus sessions and boundaries.
- Question counts and provenance tiers for each applicable bank.
- Named reactions added/enriched or the reason for no addition.
- Rule Sheets/assets created and why they are useful.
- Video candidates added, metadata actually available, and any known slot gaps or unavailable candidates.
- Validation/build commands actually run and their results.
- Draft/unpublished state and outstanding issues.

Every page has `topic: chem` frontmatter as required by the sidebar-topics integration. Once the one-page Class XI foundation module is complete within its intentionally shallow scope and repository checks pass, list it in the Chemistry sidebar registry, subject overview and subject syllabus in the same PR. Incomplete work remains unlisted. Do not create announcements or PWA Chapter Updates as part of listing; those require a separate explicit maintainer request.
