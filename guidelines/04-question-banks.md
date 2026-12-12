# 4. Question banks

Question counts are hard minimums only for the project's two fixed practice-page types. Entrance banks are curated by source quality, exam relevance and coverage, not by a numeric quota.

## Mandatory minimums

| Page | Minimum distinct questions |
|---|---:|
| General MCQ | 25 |
| Boards Questions | 30 |

There is **no minimum or target count** for JEE Main, JEE Advanced or NEET banks. A small set of authenticated PYQs plus a few excellent practice problems can be more useful than twenty repetitive examples. Do not pad an entrance bank to make it look complete. If a syllabus area lacks strong questions, record the coverage gap in the chapter resources instead of manufacturing filler.

Never create NEET Mathematics or JEE Biology pages. NEET-UG has no Mathematics paper; Mathematics entrance banks are JEE Main and JEE Advanced only.

### What counts as one question

- One distinct problem or MCQ counts as one question.
- A multi-part problem counts as one question, not one per subpart.
- Repeating the same concept with only changed numbers, names or symbols does not create a new question.
- A question duplicated across sections or pages does not increase the count.
- Every counted question must have a complete, checked answer. Board questions need full worked answers; entrance questions need a worked explanation, not just an answer key.

## Boards Questions — boards-questions.md

This page contains questions **and their answers**. It is not a source-policy essay.

### Page layout

- Begin with a compact section index / quick-navigation list linking to the real question sections below.
- Organise the bank by examinable chapter topic and/or question type.
- Number each distinct question with a stable heading such as `### Q01 — Increasing functions`. The question count is based on these numbered question headings.
- Keep the page direct and uncluttered. No long preamble, source-rule essay, repeated syllabus explanation or publisher branding beside each question.
- Use only compact identifiers where relevant, for example **CHSE PYQ · 2025** or **Probable**.
- Put source records, direct paper links and additional reading in `resources.md` where that page is useful. Maintain repository-wide acknowledgements in `SOURCE-DISCLOSURE.md`.

### Coverage and question quality

- Include at least **30 distinct questions** covering the full applicable CHSE chapter syllabus.
- Cover every examinable subtopic, core skill and meaningful question form. Do not let one popular subtopic consume the entire bank.
- Include verified CHSE Odisha PYQs wherever identifiable papers are available, then add source-grounded CHSE-pattern probable questions to achieve broad coverage.
- A probable question must be grounded in an actual textbook exercise, official workbook, CHSE-style test paper or reputable Odisha/CHSE practice book. Do not label a self-invented problem as a sourced probable.
- This applies to Mathematics too; do not apply the obsolete Elements-only Maths rule.
- Increase difficulty progressively and include variety: direct concept checks, short responses, proof/reasoning, calculations, multi-step problems, application/optimisation and diagrams/graphs wherever relevant. Use only formats supported by the current CHSE pattern.
- Put a complete, independently checked answer immediately after every question.
- Answers must match the applicable CHSE marks and depth. Show the method, reasoning, calculations, units, conditions and final result.
- Numericals show given data, required quantity, governing relation, substitution, calculation and result.
- Add a readable diagram, graph, structure or circuit when needed, placed beside the relevant question/answer.
- Preserve the original question's intent, data, conditions, diagram and subparts. Do not silently alter an official question.
- Keep actual PYQs separate from probable/sample questions. Never call a sample or probable item a PYQ.
- Never invent PYQ years, sessions, paper codes, question numbers, marks, keys or source records.
- If a source search does not produce enough suitable problems, broaden the source search. Do not lower the minimum, pad the bank with duplicates or disguise invented filler as sourced material.

## General MCQ — general-mcq.mdx

Keep the existing native Starlight Quiz format. Do not create a second quiz interface.

- Include at least **25 distinct MCQs** with a keyed answer and a useful explanation in every item.
- Group questions into concise sections that collectively cover the full chapter.
- Increase complexity progressively: foundational recall and direct application → relationships/conditions → multi-step applications → challenging synthesis.
- Include variety in the reasoning and distractors: conceptual, algebraic, graphical, numerical, condition/domain and application-based items where the syllabus permits.
- Avoid bloat, duplicate concepts, number-swapped variants and implausible distractors.
- Check every answer and explanation against reliable academic material.
- Use stable, unique Quiz IDs and the installed plugin's documented API.
- Retain the existing native answer/result behaviour and project quiz defaults. Do not add separate scoring systems, duplicate answer models or custom quiz UI unless explicitly requested.

General MCQ may use any reliable, checkable source; it does not share the same source restrictions as a CHSE PYQ bank. Distinguish sourced question adaptations from independently authored practice in the internal source record; never imply a practice item is an actual PYQ.

## JEE Main, JEE Advanced and NEET

Use the existing exam-page filenames and the native Starlight Quiz for choice-based questions. Create a page only when the chapter belongs to that exam's current syllabus.

### Source hierarchy and authentication

- Start with the current official syllabus and information bulletin. Record the syllabus year and any provisional boundary when the new syllabus is not yet published.
- Prefer original official question papers and official final answer keys. Inspect the paper page/figure itself; do not authenticate a question using OCR, a coaching answer page or a search-result snippet alone.
- Reputable chapter-wise PYQ indexes and coaching solutions are **discovery/cross-check sources**, not proof of PYQ identity. Follow their locators back to an official paper whenever possible.
- Record exact exam, year, paper, date, shift, question number and response type only when verified. When one element cannot be confirmed, do not invent it; keep the item out of the authenticated-PYQ set or label the uncertainty clearly.
- A question whose numbers, wording, diagram, conditions or structure have materially changed is **Adapted PYQ**, not a verbatim/verified PYQ. Link the source and state what was adapted.
- Use **Original practice — not a PYQ** for a genuinely independently authored question. Use **Probable** only when the item is traceably based on a named syllabus, textbook exercise, official workbook or documented exam pattern. Do not call an invented question a likely future exam question.

### No quota; quality and coverage gate

- There is no fixed minimum or target number of JEE Main, JEE Advanced or NEET questions. The bank is ready when it contains a defensible selection of authentic exam questions and genuinely useful practice that covers the important in-syllabus skills.
- Choose the strongest questions first. Preserve a well-authenticated PYQ even when it is foundational, but do not surround it with dozens of easy direct-substitution or one-line recall examples.
- Original practice should normally require a meaningful chain of reasoning: combining two or more chapter skills, interpreting conditions/domains/parameters, reasoning from a graph/figure, or selecting an efficient method. Routine one-step exercises belong in notes or formula drills, not a high-level entrance bank.
- A set should demonstrate range (foundational-to-hard) without becoming a collection of routine examples. Include a harder tail, not only template problems.
- Audit every examinable subtopic and core skill. Do not mistake a large count for coverage. Keep distinct methods and question families; remove duplicate ideas, cosmetic number changes and near-identical variants.
- Keep a visible and truthful PYQ / Adapted PYQ / Original practice split in the chapter resources. If a category has no authentic source question, say so; do not manufacture one.
- If high-quality source material is sparse, publish the smaller well-curated bank and report the unsolved coverage gap. Never lower the quality bar to reach a quota.

### Match the actual examination format

- JEE Main Paper 1 (2027 pattern checked): Mathematics has a Section A of single-correct MCQs and a Section B of numerical-answer questions. Preserve that difference. Use native Quiz for MCQs; render numeric-response items as a clear question followed by a collapsible worked answer (for example, an HTML details/summary block). Do not invent distractors to turn a numerical PYQ into an MCQ.
- JEE Main marking and section rules can change. Derive any score summary from the applicable current bulletin; never hard-code a remembered format onto another year.
- JEE Advanced formats and marking rules vary by year and question. Preserve the format used by the source paper: single-correct, multiple-correct, numerical/integer, matching or shared-stem. Keep multi-part questions together when they share a stem, and retain numeric-response questions without artificial options.
- The native Starlight Quiz supports choice-based questions; use it for supported MCQs/multiple-correct selections. Use a collapsible worked-answer block for numeric responses, matching/shared-stem formats that the plugin cannot represent faithfully, or any other unsupported format. Do not fake a format to fit the component.
- NEET is limited to its actual subjects and current syllabus. Do not create NEET Maths or JEE Biology pages.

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
- For diagrams and graphs, use them only when the problem needs the information shown. Preserve source labels and dimensions for PYQs. Original practice diagrams must be labelled as original and must not imitate an official figure so closely that they imply source provenance.
- Do not force out-of-scope tangents/normals or Rolle/Lagrange MVT items into JEE Main when the current Main syllabus does not list them. Recheck syllabus boundaries whenever a new syllabus is published.

## Graph and diagram audit

A deliberate visual-source audit is required for every chapter whose concepts naturally use graphs, plots, geometric figures or other diagrams—especially all JEE Main and JEE Advanced banks.

- Inspect the original paper page/figure, not only OCR or text extraction. Preserve a source diagram's labels, axes, points, units, scale, shading and orientation when adapting a PYQ; do not redraw it in a way that changes the problem.
- Search for graph-dependent questions in official papers and reputable chapter-wise PYQ collections. Record the year/paper/shift and source where the source can be verified.
- When a suitable verified PYQ is diagrammatic, retain the actual diagram or create a faithful, clearly attributed/redrawn version where reuse terms permit.
- When the selected PYQs contain no suitable visual problem, write original **Practice** questions that genuinely require reading a graph/diagram. Do not fabricate a PYQ or imply that an original illustration appeared in an official paper.
- Prefer graphs that carry essential information: an AOD graph of $f$ or $f'$ for monotonicity/extrema/concavity, or an Integrals graph of an integrand for signed area, symmetry or definite-integral properties. Include geometry/curve diagrams where the question depends on intersections or a bounded region.
- Do not add decorative figures merely to meet a quota. A diagram must change, constrain or clarify the reasoning required to solve the question.
- Include a concise alt description and ensure the image remains legible on mobile. Use original SVGs for mathematical plots when appropriate.
- Do not force area-between-curves questions into the Integrals chapter when the syllabus/source treats them as a separate Applications of Integrals topic. Maintain chapter boundaries.

A zero-visual bank is acceptable only after the source audit finds no suitable graphical/diagrammatic material and the chapter genuinely does not benefit from an original visual practice item. Record that conclusion in the chapter review.

## Copyright and source integrity

A public repository must not wholesale reproduce a publisher's or coaching provider's copyrighted question bank merely because the material is educational or a provider is credited elsewhere.

Include third-party question wording only when it is openly reusable under compatible terms, licensed, authorised, user-provided for this purpose, or otherwise has a properly reviewed legal basis. A central acknowledgement does not grant a licence. Do not remove required attribution or falsely present copied material as independently authored.

Where full reproduction is not permitted, use a lawful source locator/link or write a genuinely independent problem that tests the sourced concept without copying the protected expression or distinctive problem construction. Label it as practice/probable, not as a PYQ. Keep truthful source and verification records in `resources.md` and `SOURCE-DISCLOSURE.md`; the student-facing question cards do not need unnecessary publisher branding.
