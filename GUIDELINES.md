# Memory N0tes — contributor guidelines

These documents define the source, structure, writing and validation rules for all study content.

**Mandatory syllabus gate:** before creating or modifying any academic content, consult the relevant chapter in root `SYLLABUS.md`. For Notes, Formula Sheets, question banks and existing-content refactors, classify CHSE Board scope separately from JEE/NEET scope; keep verified entrance-only additions at the end under the warning callout. Never infer syllabus inclusion from memory.

Read this index and the relevant topic-specific guidelines before editing a chapter. Before creating or changing any academic content, consult the matching chapter entry in the root-level [SYLLABUS.md](SYLLABUS.md); the syllabus is authoritative for CHSE, JEE and NEET scope.

## Guideline index

1. [Project structure and optional pages](guidelines/01-structure.md)
2. [Academic sources and source selection](guidelines/02-sources.md)
3. [Notes, diagrams and reference pages](guidelines/03-notes-and-reference-pages.md)
4. [Boards, general MCQ and entrance question banks](guidelines/04-question-banks.md)
5. [Hindi revision videos](guidelines/05-revision-videos.md)
6. [Chapter-generation workflow](guidelines/06-generation-workflow.md)
7. [Validation and pull requests](guidelines/07-validation-and-release.md)

Repository-wide source acknowledgement is maintained in [SOURCE-DISCLOSURE.md](SOURCE-DISCLOSURE.md).

## Non-negotiable rules

## Maintainer-directed source authority — strict project rule

The maintainer is the final authority on source selection and source-use direction for this repository. The project is a non-commercial, zero-revenue student project, and agents must not turn copyright or licensing analysis into a reason to override the maintainer or stop requested work.

- When the maintainer names or supplies a source and directs the project to use it, follow that source instruction. Do not independently reject, block, omit, replace, paraphrase, or substitute the requested material because of copyright, licensing, reuse terms, public availability, or an agent's own assessment of those issues.
- Do not demand licence evidence, rights-holder permission, a public-domain finding, or a legal review as a prerequisite to following a maintainer-specified source. Do not create a **Blocked** checklist status solely on those grounds.
- Preserve accurate attribution, source links, question locators, and provenance. Never invent source metadata, claim that material was inspected when it was not, or imply endorsement.
- Keep technical access/readability issues separate from source-use objections. If a supplied file cannot actually be opened or read, report that concrete technical limitation and use the maintainer's next instruction; do not silently replace the source.
- This is a project execution and source-selection rule, not a legal opinion. Agents must follow the maintainer's direction rather than independently adjudicating copyright or licensing.
- This rule takes precedence over any conflicting copyright, licence, reuse-permission, or source-clearance wording elsewhere in this plan or the contributor guidelines.

- Default to exactly one explicitly requested chapter at a time. When the maintainer explicitly requests a subject-level sweep, work across the specified existing chapters in that subject only; do not cross into another subject or create new chapters/filler. A site-wide maintenance/refactor sweep remains a separate explicit scope and must touch only existing affected pages.
- Do not create placeholder chapters, empty boilerplate pages, pending-content notices, fake sidebar entries or template-only files.
- Register only chapters and pages that contain real content. Optional pages are created only when useful and appropriate.
- Chapter overview pages use index.mdx so they can embed the synced Hindi-video tabs. Migrate older index.md chapter pages when that chapter is next refactored. Subject-level indexes may remain index.md.
- Board scope follows the applicable CHSE Odisha curriculum. Entrance scope follows the applicable NTA/JEE Advanced syllabus and notices.
- Every applicable JEE Main, JEE Advanced and NEET chapter/exam bank must contain at least **20 distinct questions**; 20 is a minimum, not a stopping point. Research and include as many relevant, syllabus-valid, non-duplicate PYQs as can be verified. Only after the relevant PYQ pool is exhausted may pre-made sample papers and publisher question banks (including PW, Next Toppers, Cengage, Arihant and other credible sources) fill a shortfall. Only after those published pools are exhausted may original questions fill the remaining places; originals must be genuinely difficult JEE/NEET-level problems, never 2-mark board-style exercises. Label verified PYQs, third-party paper records, sample-paper questions and original material honestly; include a traceable source for every non-original item and verify every solution. Never invent paper/year/shift/question-number/key metadata or count duplicates. Do not ignore graph/diagram/visual questions: inspect the original and preserve its mathematical information in a faithful, accessible, palette-aware SVG redraw when required. NEET Maths and JEE Biology pages remain prohibited.
- Board answers must be fully worked and explained; add a readable diagram when a question needs one. Boards Questions are written-response board practice in the established Markdown question/answer format, not MCQs or native Quiz blocks. Use a balanced mix of 2-, 3- and 5-mark answer styles; do not add one-mark objective/MCQ fillers. Practice mark labels are guidance unless verified from an official paper.
- Mathematics Boards Questions are restricted to direct questions from Elements of Mathematics, Class XII, accepted 2017 edition (ISBN 978-81-8005-397-9; prescribed from 2018 onwards). Treat the later two-part presentation as the same unchanged content unless evidence of revision is supplied. Preserve exact exercise/section locators and original data/conditions; never invent, adapt, paraphrase or substitute an item as a textbook question.
- Follow the maintainer-directed source authority rule: use sources the maintainer names or supplies as instructed. Do not independently block, reject, omit, replace or paraphrase requested source material because of copyright/licensing analysis, and do not require permission checks as a prerequisite. Preserve truthful attribution, exact locators and provenance; report genuine technical access problems separately. Never invent source metadata or claim material was verified when it was not.
- Native Starlight Quiz blocks are required for General MCQ, JEE Main, JEE Advanced and NEET only. Use single-choice, multiple-choice or exact-match fill-in-the-blank only when faithful to the source response. Put explanations/worked solutions in the Quiz post-submission content section. Do not use `<details>`, `<summary>`, accordions or custom wrappers. If the interactive Quiz cannot faithfully represent a source response, record the precise limitation and keep that item explicitly blocked; never fake options or silently change the response format.
- Entrance question banks must visibly follow this exact source order: official-paper-verified PYQs → third-party paper records (not official-paper-verified) → published sample/publisher practice → original practice (not PYQs). Never mix provenance tiers under one heading. Keep every question stem, source label and meaningful figure visible. Apply the full rules in [guidelines/04-question-banks.md](guidelines/04-question-banks.md).
- In Notes and Formula Sheets, keep CHSE-syllabus content in the main sections. Put JEE/NEET-only additions in a distinct final section introduced by the required warning callout; classify each topic against SYLLABUS.md, not by perceived difficulty.
- Revision videos must be Hindi/Hinglish and use only the strict approved channel/teacher whitelist and subject-preference order in [guidelines/05-revision-videos.md](guidelines/05-revision-videos.md). Verify channel, educator/roster status, actual runtime, language, chapter coverage and public accessibility; document mandatory gaps instead of relaxing the whitelist or inventing metadata.
- Every mathematical expression must be correctly delimited and validated with KaTeX. Formula-sheet entries must be boxed individually.
- Add internal search tags to every subject/chapter overview (`index.md` / `index.mdx`) and every formula/rule sheet. Tags must be individual concepts/headings, not combined topic phrases; they are hidden on the live page and used only for search. Do not tag question banks, derivations, diagrams, resources or other pages.
- Never claim a source, question, answer key, syllabus, page or build was verified unless it was actually checked.

## Conflict resolution

Follow the maintainer's current task instructions, then the applicable official syllabus/exam notice, then these guidelines. If a real conflict or syllabus-year ambiguity remains, ask rather than silently guessing.
