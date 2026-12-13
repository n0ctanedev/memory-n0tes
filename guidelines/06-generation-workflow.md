# 6. Chapter-generation workflow

Follow this sequence whenever an AI or contributor is asked to generate/refactor a chapter.

## 1. Confirm chapter and optional pages

- Identify the exact subject and requested scope.
- Default to one chapter at a time. If the maintainer explicitly requests a subject-level sweep, work across the specified existing chapters in that subject only; do not cross into another subject or generate new chapters/filler.
- Decide whether derivations/diagrams, a formula sheet and a rule sheet are appropriate from the curriculum and topic.
- If optional-page usefulness cannot be determined confidently, ask the maintainer which optional pages to include. Do not assume.

## 2. Gather sources before writing

Build a source plan before drafting:

- Applicable CHSE syllabus and official examination notices for board content.
- Elements for Mathematics notes; NCERT for PCB notes.
- Current NTA/JEE Advanced syllabus and official paper/key sources for entrance content.
- Four distinct revision-video slots: required complete-chapter rapid recap under 30 minutes; required full chapter one-shot of 60–90 minutes; optional focused 15–20-minute micro-revision; optional 120–150-minute extended one-shot. Follow the strict whitelist and verification rules in 05-revision-videos.md. Do not count one video twice or relax a duration to fill a slot.
- Actual graph/diagram-based PYQs, official paper images and reusable visual assets.
- Actual PYQs, workbooks, test papers and chapter-wise question collections.
- Suitable diagrams/figures and their reuse/licensing status.

Inspect sources, not just search-result titles. Check chapter mapping, syllabus year, exam year, question identity, answer key and reuse terms. Build a topic-by-topic coverage matrix before selecting questions so no examinable subtopic is missed.

## 3. Write chapter notes

- Keep the established overview structure and migrate the chapter overview to index.mdx.
- Place the verified revision-video tabs at the top. The required rapid recap (<30 min) and full one-shot (60–90 min) are separate resources; optional focused micro-revision (15–20 min) and extended one-shot (120–150 min) may be added. Show each actual runtime right-aligned in minutes. Record missing mandatory videos as outstanding gaps.
- Curate notes from the correct subject source and syllabus.
- Preserve important conditions, exceptions, units, notation and conceptual relationships.
- Use valid KaTeX for all mathematical expressions and inspect the rendered result.
- In Maths chapter overviews, box reusable reference formulas, identities, standard forms and test criteria; keep worked-example calculations and their final answers unboxed. Put every reference formula in its own display block and add `{/* reference-formula */}` before each boxed block in migrated notes pages.

## 4. Add internal search tags

For the subject index, chapter overview/notes page and every formula/rule sheet, add an individual `tags` frontmatter entry for the page's important main headings and named searchable items. Keep names separate rather than combining multiple laws or reactions into one tag. Subject indexes should also include the published chapter topics they list. These metadata tags are hidden on the live page and must remain internal to search. Do not add them to question banks, derivations, diagrams or resources.

## 5. Create optional reference pages

Create relevant formula, rule and resources pages only when useful. Formula sheets use their separate setup/conditions → final-result layout: box only final formula results, leave supporting identities/cases/intermediate steps unboxed where appropriate, and separate each variant with a blank line. Do not use the formula-sheet rule to strip reference-formula boxes from the chapter overview. Rule sheets use a compact table. Never create empty optional files.

## 6. Create derivations or diagrams

- PCM: write full, reproducible derivations where appropriate.
- Biology: add useful diagrams and processes.
- Audit official PYQ pages for graph/diagram-dependent questions. Preserve source diagrams faithfully; if suitable visual PYQs are unavailable, add original graph-based practice items where the topic supports them and label them Practice.
- Include graphs and figures where they materially contribute to the reasoning; do not add decoration.
- Store downloaded assets inside the chapter's assets/ folder and avoid duplicate files.

## 7. Create Boards Questions and General MCQ

- Boards Questions must contain **at least 30 distinct questions**, with complete worked answers. Cover the full CHSE chapter scope, include identifiable CHSE PYQs wherever available and fill topic/format gaps with source-grounded CHSE-pattern probables. Include short, long, numerical, proof, graph and diagram formats where applicable to the current CHSE pattern.
- General MCQ must contain **at least 25 distinct native Quiz questions**, each with a checked answer and explanation. Cover the chapter progressively from foundational understanding to challenging application/synthesis.
- Audit every JEE Main and JEE Advanced question source for graphs/diagrams; include a few genuine graph/diagram-dependent items where relevant, using verified source diagrams for PYQs or original SVGs for clearly labelled Practice.
- Use stable question numbering for Boards Questions (Q01, Q02, …) and stable unique Quiz IDs for MCQs.
- Vary the tested skill and difficulty. Do not pad counts with duplicates, cosmetic number changes or unsupported filler.
- Do not label invented practice as a sourced probable or PYQ. Preserve source locators and verification notes in chapter resources/disclosure.

## 8. Curate JEE/NEET banks

- Create an entrance page only where the current official exam syllabus includes the chapter. Never create a NEET Mathematics page.
- Enforce at least 20 distinct questions on every applicable JEE Main, JEE Advanced and NEET page. The minimum is separate per exam page and cannot be met by counting subparts, duplicates or variants.
- Research the maximum relevant PYQ pool before drafting; do not stop when 20 are found. Search official archives and final keys first, then several chapter-wise PYQ indexes, paper archives and available shift/session scans to discover additional non-duplicate questions. Verify every retained question against its original paper and answer key wherever available; inspect the actual page image and visual. Clearly distinguish official-paper verification from a third-party paper record when NTA/IIT has not published the full paper.
- Build a compact source ledger in chapter resources: exam/year/paper/date/shift/question number, official paper URL, answer-key source and a short topic/skill label. Mark unverified leads separately.
- Classify every item accurately: **Verified PYQ**, **Adapted PYQ** (materially altered), **Original practice — not a PYQ**, or **Probable** only when the source basis is recorded. Never invent provenance.
- After exhausting the PYQ search, inspect pre-made sample papers, mocks and publisher question collections (PW, Next Toppers, Cengage, Arihant and other credible publishers) to fill any remaining places. Record the title/edition/year/URL and label these items Sample paper practice or Publisher practice, never PYQ.
- Only when the PYQ pool and sample-paper pool have both been searched and still leave a shortfall may original questions be authored. These must match real JEE/NEET difficulty: multi-step, non-routine, concept-combining, parameter-sensitive, graph/diagram-driven or optimisation-heavy. Never fill the quota with easy 2-mark board-level questions or routine one-step substitutions. Document the sources searched and the remaining original items.
- Audit syllabus coverage by skill and question family. Preserve authentic PYQs, remove duplicates and number-swapped clones, and record genuine coverage gaps rather than inventing filler.
- Match response formats to the paper. For JEE Main, distinguish single-correct MCQs from numerical-answer questions. For JEE Advanced, preserve the actual year's single/multiple-correct, numerical, matching and shared-stem formats. Do not convert a numeric response into an MCQ just because the Quiz component expects options.
- Use native Starlight Quiz for supported choice-based items. Use a concise Markdown question with a collapsible worked answer for numeric/shared-stem or unsupported formats. Do not build a parallel quiz interface or fake options.
- Provide an independently checked worked explanation for every item. For multiple-correct, explain each correct/incorrect statement; for numerical items, show the calculation to the accepted response.
- Never ignore a suitable question because it has a graph/diagram. Audit all official papers and sample papers for visual questions, preserve their meaningful data and labels, and redraw in a faithful, accessible palette-aware SVG where necessary. Use ThemeSvg. Label independently created visuals Original practice and do not present them as source figures.
- In chapter resources, report the actual verified-PYQ / adapted-PYQ / sample-paper / publisher-practice / original-practice split, sources searched, actual syllabus source and any gaps. Verify that the page contains at least 20 distinct counted questions.
- Keep NEET content confined to Physics, Chemistry and Biology as present in the current NEET syllabus; never add NEET Maths or JEE Biology.

## 9. Final audit, publication and PR

Check source alignment, syllabus coverage, revision videos, question wording, PYQ identity, answers, calculations, diagrams, labels, links and KaTeX. Confirm the Board, General-MCQ and per-exam 20-question minima mechanically; audit entrance banks for provenance, difficulty, syllabus coverage and mandatory visual-source review. Before publishing a new chapter or a substantial chapter update, add its chapter-only announcement and verify the PWA notification manifest according to [Publication and notification channels](07-validation-and-release.md#publication-and-notification-channels). Keep blog posts in the Blog channel; do not use the chapter-announcement list for unrelated news. Run repository checks/build and prepare a focused PR. Report counts, PYQ/probable split, source coverage, notification changes, verification gaps and actual check results. Never merge unless the maintainer asks.
