# 4. Question banks

Question-bank counts are **hard, exact limits**, not targets, minimums, ranges or suggestions. Every applicable bank must contain exactly its required number of distinct, eligible questions: General MCQ 25; Boards Questions 30; JEE Main 20; JEE Advanced 20; NEET 20. Never publish or mark a bank complete with fewer or more. A page is not exempt because a source pool is small: follow the entire source-allocation sequence, including genuine original practice for a remaining documented gap where that page type permits it. If the full sequence still cannot produce the exact number without duplicates, out-of-syllabus material or weak/fabricated questions, keep the bank explicitly incomplete and report the precise blocker; do not pretend it is complete or relax the count.

## Exact counts and sequential source allocation

| Page | Required distinct questions (exact) |
|---|---:|
| General MCQ | **25 exactly** |
| Boards Questions | **30 exactly** |
| JEE Main | **20 exactly** |
| JEE Advanced | **20 exactly** |
| NEET | **20 exactly** |

The quota is a **stop condition**. Research and fill the bank in the required source order. At each tier, add only as many eligible, distinct, syllabus-valid and answer-checked questions as are still needed. If the current tier supplies enough candidates to fill the remaining slots, select the best candidates needed to reach the exact count and **stop immediately**. Do not continue into, append, cite as selected, or create entries from any lower tier after the quota has been reached. Do not collect every question found in a source archive or publisher chapter merely because it exists.

Example for a 20-question entrance bank: 13 official-paper-verified + 4 third-party paper records + 2 published practice + 1 original practice = **20**. If official papers yield 15 and the third-party pool yields 10, retain 15 official plus only the 5 strongest eligible third-party records; do not record the remaining 5, and do not inspect/use lower tiers for the bank. Apply the same arithmetic to 25-question General MCQ and 30-question Board banks using their page-specific source hierarchy.

When a tier contains more candidates than the remaining slots, curate within that tier: prefer the strongest source identity and locator, correct syllabus/session, verified answer, authentic response type, meaningful difficulty, distinct skill coverage and preserved visual information. Never exceed the quota to improve variety. Shared-stem subparts count as one question; duplicates, superficial number-swaps and repeated concept variants do not create extra slots. Adapted questions stay in the tier of their underlying source; they do not become original practice. Keep the unused candidate pool in research notes only, not in the published question bank.

Never create NEET Mathematics or JEE Biology pages. NEET-UG has no Mathematics paper; Mathematics entrance banks are JEE Main and JEE Advanced only.

### What counts as one question

- One distinct problem or MCQ counts as one question.
- A multi-part problem counts as one question, not one per subpart. For an interactive bank that needs multiple Quiz blocks to preserve the original response types, put the same immediately preceding marker on every block in that shared stem: `{/* question-group: stable-shared-stem-id */}` in MDX or `<!-- question-group: stable-shared-stem-id -->` in Markdown. The validator counts that marked group once while still validating every subpart block. Do not group unrelated questions.
- Repeating the same concept with only changed numbers, names or symbols does not create a new question.
- A question duplicated across sections or pages does not increase the count.
- Every counted question must have a complete, checked answer. Board questions need full worked answers; entrance questions need a worked explanation, not just an answer key.

## Native Quiz requirement — interactive question banks

Native Starlight Quiz blocks are required for **General MCQ, JEE Main, JEE Advanced and NEET**. Boards Questions are intentionally different: they are written-response board practice with worked answers, not MCQs or interactive quizzes.

### Interactive Quiz banks

Every question in General MCQ, JEE Main, JEE Advanced and NEET must be one native Starlight Quiz block. A question counts toward the exact page limit only when it is represented by a valid Quiz block.

- Single-correct and multiple-correct questions use the plugin's native checkbox-list syntax (`- [x]` / `- [ ]`). Multiple correct answers are represented by multiple checked choices.
- Exact-response questions may use the plugin's fill-in-the-blank syntax (`[[answer]]`) only when the original response can be faithfully and deterministically graded by its exact-match behaviour. State any required unit, sign and rounding format in the stem. Do not assume numerical tolerance, aliases or symbolic equivalence.
- For choice questions, put the explanation after the answer options in the Quiz's post-submission content. For fill-in-the-blank questions, use the plugin's `---` separator before the post-submission explanation.
- Preserve the original question type, source identity, values, conditions, options and figures. Never invent distractors or change a numerical/free-response question into an MCQ just to fit the component.
- Do not use `<details>`, `<summary>`, accordions, HTML disclosure containers or custom question components anywhere in a question-bank page. Interactive banks must not use plain-Markdown fallbacks for questions, answers or explanations.
- If a question's response type cannot be represented faithfully by the installed Quiz integration (for example, a proof/essay response or a matching format without native support), record the exact question, source and technical limitation in the chapter's resources/audit record. Mark the item and affected bank as **Blocked** until an approved faithful representation exists.
- Keep exactly one `QuizResults` component after all question Quiz blocks on each interactive bank page. Use stable unique Quiz IDs and retain existing IDs when the underlying question is unchanged.

The installed `starlight-quiz` integration supports single-choice, multiple-choice and fill-in-the-blank questions. Verify the project's locked package version and upstream documentation before relying on any additional response type.

## Boards Questions — boards-questions.md

Boards Questions are **written-response board-exam practice**, not MCQ banks. Preserve the established, uncluttered Markdown question-and-solution format used by the existing Board pages. Do not convert Board questions into Starlight Quiz blocks.

### Page layout and response type — strict format

Every existing and newly generated Boards Questions page MUST use mark-wise sections. This is a formatting requirement, not a suggestion.

- The only question-bearing H2 sections are `## 2 Marks`, `## 3 Marks` and `## 5 Marks`, in that order. Omit a mark section only when the page has no suitable questions at that answer depth; never create an empty section or pad a section to make it look balanced.
- Within each mark section, every distinct question MUST use this exact heading shape: `### <number> - <concise question summary>`. Use an Arabic numeral, one space, an ASCII hyphen, one space, and a meaningful summary. Example: `### 1 - Kirchhoff's junction rule`.
- Number questions sequentially from `1` inside each mark section. Restart at `1` when the next mark section begins. Do not use `Q01`, `Question 1`, Roman numerals, em dashes, en dashes, colon separators or source locators in place of the requested heading shape.
- The summary must identify the actual task/concept (for example, `3 - Equivalent resistance of a mixed network`), not merely say `Question 3`, repeat a textbook exercise locator, or name the source. Keep source/exercise/question identifiers in the provenance line beneath the heading.
- Start the page with a compact quick-navigation line linking to the mark sections that actually exist. Do not keep the former topic-wise H2 navigation as the primary page structure.
- Do not add topic-wise H2/H3 groups inside mark sections. When a topic cue is genuinely useful, use a short bold inline label inside the relevant question block; do not interrupt the 2/3/5-mark structure with a topic heading.
- Put the complete question stem immediately after its heading, followed by a clearly marked **Answer** or **Solution** with a complete worked response. Keep every answer visible in the normal page flow.
- Use written-response questions in 2-mark, 3-mark and 5-mark styles. The mark section represents the expected answer depth and amount of working. A section label is only an official mark allocation when that mark value is verified from an actual CHSE Board paper; for all textbook, workbook, probable and practice questions, state or imply that the mark style is suggested guidance only. Never invent official marks.
- A sourced question may be grouped under a suggested answer depth different from its original source's mark value only when it is clearly labelled as an adapted/shortened practice response; preserve and disclose the original source allocation.
- Do not use native `<Quiz>` or `<QuizResults>` in Boards Questions. Native Quiz IDs, choice syntax and post-submission content rules do not apply to these written-response pages.
- Do not use `<details>`, `<summary>`, accordions, disclosure widgets or legacy question wrappers. Keep the question and worked answer visible in the normal page flow.
- Keep the page direct and uncluttered. Keep any source/search methodology in `resources.md`, not as a long preamble. Use compact provenance labels where relevant, such as **CHSE PYQ · 2025**, **Probable**, **Practice · 2 marks** or **Practice · 5 marks**. Do not repeat publisher branding as the question heading.
- Every H3 on a Boards Questions page MUST be an actual numbered question heading in the exact `### <number> - <concise question summary>` form; no topic headings, unnumbered H3s or thematic H3 dividers are allowed. Use bold paragraph labels for topic grouping. All question headings on every `boards-questions.md` or `boards-questions.mdx` page MUST pass `scripts/check-board-question-format.mjs`. This validator is wired into `npm run check`; a Board-bank page that fails it is not ready for PR.

### Coverage and question quality

- Include **exactly 30 distinct questions** covering the full applicable CHSE chapter syllabus. Use the Board-specific source order below and stop adding questions as soon as 30 have been selected. Fewer or more than 30 makes the bank incomplete; do not pad with weak items.
- Cover every examinable subtopic, core skill and meaningful written-response form. Do not let one popular subtopic consume the entire bank.
- Include verified CHSE Odisha PYQs wherever identifiable papers are available, then add source-grounded CHSE-pattern probable/practice questions where the subject rules permit them.
- For non-Mathematics Board banks, probable questions must be grounded in an actual textbook exercise, official workbook, CHSE-style test paper or reputable Odisha/CHSE practice book. Do not label a self-invented problem as a sourced probable.
- For Mathematics Boards Questions, **Elements of Mathematics, Class XII, accepted 2017 edition is the preferred first textbook source**. Select eligible direct, unmodified Elements exercise questions first; next select verified actual CHSE Board PYQs and official CHSE Odisha question-bank items; then Odisha Government-issued CHSE-pattern workbooks/question banks and other published textbook material. Add original CHSE-pattern practice only for a genuine syllabus/skill gap after those source tiers. Maintain exactly 30 items: stop the moment the 30th eligible question is selected, even when later source tiers contain more. Do not relabel workbook items as PYQs, alter source data/conditions or disguise original work as sourced.
- Accepted Mathematics source edition: **Elements of Mathematics, Class XII, 2017 edition (ISBN 978-81-8005-397-9), prescribed for CHSE from 2018 onwards**. For this project, the later two-part presentation is treated as the same unchanged textbook content, not as a replacement edition, unless the maintainer later supplies evidence of a content revision.
- Keep Mathematics Board questions inside the applicable CHSE chapter boundary even when the textbook contains additional sections. For Applications of Derivatives, the CHSE M6 core maps to Elements Chapter 8 Exercises 8(a), 8(c) and 8(d); do not include 8(b), 8(e) or 8(f) as CHSE Board questions because they cover topics outside the listed M6 core.
- Increase difficulty progressively and include variety across 2-, 3- and 5-mark written responses: definitions with explanation, distinctions, reasoning/proofs, calculations, multi-step applications and optimisation where relevant. Use only formats supported by the current CHSE pattern.
- Put a complete, independently checked worked answer immediately after every question. Answers must show the method, reasoning, calculations, units, conditions and final result at the depth appropriate to the question.
- Numericals show given data, required quantity, governing relation, substitution, calculation and result.
- Add a readable diagram, graph, structure or circuit when needed, placed beside the relevant question/answer.
- Preserve the original question's intent, data, conditions, diagram and subparts. Do not silently alter an official question.
- Keep actual PYQs separate from probable/sample questions. Never call a sample or probable item a PYQ.
- Never invent PYQ years, sessions, paper codes, question numbers, marks, keys or source records.
- The final bank must contain exactly 30 eligible written-response questions. Research the complete permitted source sequence and, for any remaining slots, add only genuinely useful, independently authored CHSE-standard questions addressing documented coverage gaps. If the sequence still cannot produce 30 valid questions, do not call the bank complete: record the exact source searches and blocker, and do not lower the required count or invent material.

## General MCQ — general-mcq.mdx

Keep the existing native Starlight Quiz format. Do not create a second quiz interface.

- Include **exactly 25 distinct MCQs**, each with a keyed answer and useful explanation. Fill the official-source pool first, then traceable published practice, and only then genuine original gap-filling practice. Select only the number needed to reach 25; stop immediately at 25.
- Group questions into concise sections that collectively cover the full chapter.
- Increase complexity progressively: foundational recall and direct application → relationships/conditions → multi-step applications → challenging synthesis.
- Include variety in the reasoning and distractors: conceptual, algebraic, graphical, numerical, condition/domain and application-based items where the syllabus permits.
- Avoid bloat, duplicate concepts, number-swapped variants and implausible distractors.
- Check every answer and explanation against reliable academic material.
- Use stable, unique Quiz IDs and the installed plugin's documented API.
- Retain the existing native answer/result behaviour and project quiz defaults. Do not add separate scoring systems, duplicate answer models or custom quiz UI unless explicitly requested.

General MCQ must also be source-led: inspect relevant official PYQs/papers first, then published question banks, textbook/workbook exercises and reputable sample material. Allocate these sources sequentially and stop when the 25th eligible question has been selected. Only if the earlier tiers leave vacancies may an original item cover a documented gap; it must test a worthwhile concept or reasoning skill, not act as an easy filler. Distinguish source-derived and independently authored practice in the source record; never imply practice material is an actual PYQ.

## JEE Main, JEE Advanced and NEET

Use the existing exam-page filenames and the native Starlight Quiz for choice-based questions. Create a current-preparation page only when the chapter belongs to that exam's current syllabus. For an out-of-syllabus chapter, a maintainer-directed historical/enrichment bank is permitted only when explicitly requested: label the page title and its first callout as historical/enrichment, state the latest published syllabus year and the exclusion boundary, keep verified/third-party historical-paper records separate from publisher practice, and never imply that the content is part of the current exam syllabus. Do not add original-practice fillers to an out-of-syllabus archive.

### Required page order, provenance labels and visibility

Every JEE Main, JEE Advanced and NEET page must present question sources in this exact order. Use a separate heading for each tier that actually contains questions; omit empty headings rather than creating placeholders.

1. **Official-paper-verified PYQs** — first. The original official NTA/JEE Advanced paper has been inspected and the question's year, paper/date, shift and printed question number (where present) have been matched to it. State answer-key status separately: for example, “official paper verified; NTA final key checked” or “official paper verified; answer independently recomputed because no final key was available”.
2. **Third-party paper records (not official-paper-verified)** — second. The item is reported as a past-paper question by a coaching site, chapter-wise index, publisher, third-party scan or archive, but the original official paper was not inspected/available for independent identity matching. This remains a third-party paper record even when the archive claims an official key or the solution has been independently recomputed. Do not present a secondary archive's claim as an NTA/IIT verification.
3. **Published sample/publisher practice** — third. Use a traceable pre-made sample paper, mock, textbook/publisher question bank or coaching test paper. Record exact title, publisher, edition/year and stable URL/page where available. Do not label these items PYQ, verified PYQ or “probable”.
4. **Original practice — not a PYQ** — last. Use only when the relevant PYQ pool and pre-made published pool have been searched and still leave a genuine syllabus/skill gap; a numerical target is not by itself a reason to create one. Label clearly as independently authored practice. The problem must meet the target exam's real difficulty and should test a skill not already adequately represented.

Do not mix official-paper-verified questions and third-party paper records under one generic “Previous-year questions” heading. Do not use bare “PYQ” as the only provenance label. Distinguish “Verified PYQ” from “Third-party paper record”; mark material changes as “Adapted PYQ” and disclose the adaptation. An adapted item belongs with its underlying source tier, not with original practice. When source status is uncertain, choose the less-assertive classification.

A question's **entire stem and source identity must remain visible within its native Quiz block**. Keep diagrams, source labels and source locators in the question content, not in a collapsed wrapper. The answer and worked explanation belong in that Quiz's post-submission content. No part of a question-bank question, answer or explanation may be placed in a disclosure container.

The source ledger in `resources.md` must report separate counts for official-paper-verified PYQs, third-party paper records, adapted PYQs (with their underlying source tier), sample/publisher practice and original practice. For verified items, link the inspected official paper and final key when available. For third-party records, name and link the secondary locator and explicitly say the original official paper was not independently verified. Record the syllabus year, searches performed, exclusions, duplicate/shared-stem decisions, visual audit and remaining gaps. Never inflate the official count with secondary transcriptions.

### Source hierarchy and authentication

- Start with the current official syllabus and information bulletin. Record the syllabus year and any provisional boundary when the new syllabus is not yet published.
- Prefer original official question papers and official final answer keys. Inspect the paper page/figure itself; do not authenticate a question using OCR, a coaching answer page or a search-result snippet alone.
- Reputable chapter-wise PYQ indexes and coaching solutions are **discovery/cross-check sources**, not proof of PYQ identity. Follow their locators back to an official paper whenever possible.
- Record exact exam, year, paper, date, shift, question number and response type only when verified. When one element cannot be confirmed, do not invent it; keep the item out of the authenticated-PYQ set or label the uncertainty clearly.
- A question whose numbers, wording, diagram, conditions or structure have materially changed is **Adapted PYQ**, not a verbatim/verified PYQ. Link the source and state what was adapted.
- Use **Original practice — not a PYQ** only for a genuinely new, independently authored question created after the applicable source-pool audit. Use **Probable** only when the exact item is traceably based on a named syllabus, textbook exercise, official workbook or documented exam pattern. Do not call an invented question a likely future exam question.

### Source-first question selection and genuine original problems

- Every applicable entrance bank must contain **exactly 20 distinct questions**. Follow the four tiers above in order and allocate only the remaining slots at each stage. The 20th selected question ends the process: do not append or record any additional third-party, publisher or original items after that point. If a tier has more candidates than remaining slots, retain only the strongest eligible candidates needed to reach 20.
- Original practice is allowed only for the still-unfilled slots after all relevant official-paper and third-party records and the pre-made published pool have been searched. It must fill a documented syllabus/skill gap, be genuinely exam-standard and add reasoning not already represented. No original filler is allowed merely because a count is missing. When an out-of-syllabus historical/enrichment archive is expressly authorized, use only authentic historical records or traceable published practice; do not invent original questions for an archive. If an archive cannot reach exactly 20 from permitted sources, leave it explicitly incomplete and report the blocker.
- When the source pool already covers the relevant skill, do not create another question for it. Stop as soon as the exact quota is met; when the permitted source sequence cannot reach the quota, report the exact blocker without representing the page as complete.
- Do not silently modify a source question's data, conditions, diagram, response format or mathematical task. If materially adapted, label it **Adapted PYQ**, disclose the exact change and retain its underlying provenance tier.
- Every selected problem needs a checked answer and worked explanation. Independently recompute the result and compare with the official final key when available. If the source figure or key is missing, unclear or contradictory, record the limitation or exclude the item; do not guess.
- Audit every source for graph, circuit and other visual questions. Preserve labels, values, scales, units, polarity, orientation and geometry. Use a transparent, palette-aware `ThemeSvg` for a simple redraw only when the complete figure can be reproduced accurately; use a faithful, attributed source image for complex or source-specific figures. Do not force every visual into a custom white-background SVG.
- In resources.md, record the source search, populated tiers, number of unique questions by tier, duplicates/exclusions, graph/diagram audit and any shortfall. Never count the same paper question twice.
- Never create NEET Mathematics or JEE Biology pages.

### Match the actual examination format

- Follow the response type specified by the applicable examination's official paper and current information bulletin; do not assume a remembered pattern applies to another session.
- Represent single-correct and multiple-correct choice questions with native Quiz choices.
- Represent deterministic numerical/integer responses with native Quiz fill-in-the-blank only when its exact-match behaviour can check the stated response format faithfully.
- Do not invent distractors, convert a numerical response to MCQ, or alter units, precision, signs, accepted values or the original paper's response type.
- The Quiz integration does not provide arbitrary free-text essay/proof grading, matching widgets or numerical tolerance. Do not simulate those formats with details, custom controls or plain-Markdown fallbacks. Record the exact unsupported question and block that item/bank pending a faithful implementation.
- Keep shared-stem material together in one native Quiz block where the original structure is a single problem; preserve its parts and count it once.
- Add the worked explanation to the Quiz's post-submission content. For choice questions, place it after the option list; for fill-in-the-blank, separate it with the plugin's `---` content separator.

### Question construction and solutions

- Every question must match the current exam syllabus, question style and intended difficulty. A historical PYQ outside the current syllabus may be included only in a clearly marked historical/enrichment section; it must not be passed off as current-syllabus practice.
- Every item needs a checked final answer and a complete but concise explanation. Explain the key method choice, non-obvious substitution, sign/endpoint/domain condition, rejected cases and units where relevant.
- For multiple-correct questions, explain each correct and false statement. For numerical questions, show enough work to reproduce the exact value/accepted response.
- Distractors must diagnose common mathematical or conceptual errors. Avoid obviously implausible options, four algebraic variants of the same answer, or distractors created only to fill an MCQ template.
- For shared-stem questions, retain the full common setup once, then state each linked sub-question and its own response format. Do not split related items in a way that loses shared data.
- Use stable unique Quiz IDs. Preserve existing IDs when a question remains the same; only change an ID when correcting source identity or when the content has been replaced. Keep exactly one QuizResults component after the choice-based bank.

### Subject-specific quality checks

- For Mathematics, ensure the question genuinely tests an examinable skill: a standard integral alone is not enough for an entrance-bank practice item. In Integrals, actively audit definite-integral properties (King's/reflection property, symmetric limits and exponential-denominator tricks, periodicity, greatest-integer/fractional-part interval splitting, modulus splitting, reduction relations, reciprocal substitutions and sums-to-integrals) alongside substitution, non-routine partial fractions and integration by parts. Use source-led examples to select combinations; do not blindly include every family. In AOD, favour derivative-sign analysis, parameter thresholds, endpoints/absolute extrema, related rates, graph interpretation and constrained optimisation where the current exam syllabus permits.
- For Applications of Derivatives, include questions where the derivative sign chart must be inferred, not merely differentiated; test repeated stationary points, endpoint/absolute extrema, parameter thresholds, related rates, or optimisation with a real constraint when they fit the exam syllabus.
- Never discard or silently omit a suitable question because it contains a graph, table, plotted curve, geometric figure, circuit, molecular structure or other visual. Inspect the original visual and preserve its exact mathematical/scientific information, labels, axes, scales, units, shading, polarity and orientation. Follow the representation policy in `guidelines/03-notes-and-reference-pages.md`: a simple figure may be redrawn as a transparent, theme-aware `ThemeSvg` only when it can be reproduced accurately; for complex/source-specific artwork, prefer the faithful source image. Retain attribution in resources; do not imply a redraw is the official image. Do not omit, replace or redraw a maintainer-specified visual solely because of an independent copyright/licensing assessment. Any genuinely independently authored question/visual must be labelled Original practice.
- Do not force out-of-scope tangents/normals or Rolle/Lagrange MVT items into JEE Main when the current Main syllabus does not list them. Recheck syllabus boundaries whenever a new syllabus is published.

## Graph and diagram audit

A deliberate visual-source audit is required for every chapter whose concepts naturally use graphs, plots, geometric figures or other diagrams—especially all JEE Main and JEE Advanced banks.

- Inspect the original paper page/figure, not only OCR or text extraction. Preserve a source diagram's labels, axes, points, units, scale, shading and orientation when adapting a PYQ; do not redraw it in a way that changes the problem.
- Search for graph-dependent questions in official papers and reputable chapter-wise PYQ collections. Record the year/paper/shift and source where the source can be verified.
- When a suitable verified PYQ is diagrammatic, retain the actual source diagram. If the maintainer requests a redraw, or the diagram must be redrawn for faithful accessible/theme-adaptive presentation, create a faithful, clearly attributed version without changing its information. Do not omit or substitute a maintainer-specified diagram because of an independent licensing assessment.
- Search both the official/third-party PYQ pool and the published sample/publisher pool for suitable visual questions. Only after both pools are exhausted may an original graph/diagram problem be written to address a genuine uncovered skill, and it must meet the target exam's real difficulty. Do not write a visual merely to satisfy a visual or question-count target. Clearly label original practice and never imply that its illustration appeared in an official paper.
- Prefer graphs that carry essential information: an AOD graph of $f$ or $f'$ for monotonicity/extrema/concavity, or an Integrals graph of an integrand for signed area, symmetry or definite-integral properties. Include geometry/curve diagrams where the question depends on intersections or a bounded region.
- Do not add decorative figures merely to meet a quota. A diagram must change, constrain or clarify the reasoning required to solve the question.
- Include a concise alt description and ensure the image remains legible on mobile. Use original SVGs for mathematical plots when appropriate.
- Do not force area-between-curves questions into the Integrals chapter when the syllabus/source treats them as a separate Applications of Integrals topic. Maintain chapter boundaries.

A zero-visual bank is acceptable only after a deliberate audit of official papers and the publisher/sample-paper pool finds no relevant visual question and the chapter does not materially benefit from a visual problem. Record the audit in resources. Never skip visual questions merely because recreating their figures requires SVG work.

## Maintainer-directed source authority, attribution and provenance

Follow the strict source-authority rule in `GUIDELINES.md` and `guidelines/02-sources.md`. The maintainer is the final authority on source selection and source-use direction for this repository.

- When the maintainer names or supplies a question source, paper, textbook or visual and directs the project to use it, follow that instruction. Do not reject, block, omit, replace, paraphrase, substitute or redraw the requested material solely because of copyright/licensing analysis, legal concerns, public availability or an agent's independent assessment of those issues.
- Do not require permission evidence, a licence review, a public-domain finding or legal clearance as a prerequisite to following a maintainer-specified source. Do not create a **Blocked** checklist status solely on those grounds.
- Preserve accurate attribution, source links, exact question locators, paper identity and provenance. Never invent paper/year/shift/question-number/key metadata, claim that material was inspected when it was not, or present a copied/source-derived item as independently authored.
- Keep genuine technical access/readability problems separate. If a maintainer-supplied file or visual cannot actually be opened or read, report that concrete limitation and follow the maintainer's next instruction; do not silently substitute another source.
- This is a project execution and source-selection rule, not a legal opinion. It does not override the maintainer's explicit source-use direction.
