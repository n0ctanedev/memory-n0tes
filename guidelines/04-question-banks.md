# 4. Question banks

Question counts are hard minimums for all required practice-page types. Each applicable JEE Main, JEE Advanced and NEET chapter/exam bank must contain at least 20 distinct questions; the minimum applies separately to each exam page, never to a combined total.

## Mandatory minimums

| Page | Minimum distinct questions |
|---|---:|
| General MCQ | 25 |
| Boards Questions | 30 |
| JEE Main | 20 |
| JEE Advanced | 20 |
| NEET | 20 |

The 20-question minimum is a completion requirement, not permission to pad. Exhaust all relevant, syllabus-valid PYQ sources first. If fewer than 20 suitable PYQs can be verified, search pre-made sample papers and published question banks (PW, Next Toppers, Cengage, Arihant and other credible publishers) and use distinct, high-quality sample questions to fill the gap. Only after that source search is exhausted may independently authored questions be used for the remaining places. Such original items must be genuinely challenging JEE/NEET-level problems with multi-step reasoning, not routine or 2-mark board-style questions. Record the search and source split in chapter resources. Never fabricate PYQ metadata or label a sample question as a PYQ.

Never create NEET Mathematics or JEE Biology pages. NEET-UG has no Mathematics paper; Mathematics entrance banks are JEE Main and JEE Advanced only.

### What counts as one question

- One distinct problem or MCQ counts as one question.
- A multi-part problem counts as one question, not one per subpart.
- Repeating the same concept with only changed numbers, names or symbols does not create a new question.
- A question duplicated across sections or pages does not increase the count.
- Every counted question must have a complete, checked answer. Board questions need full worked answers; entrance questions need a worked explanation, not just an answer key.

## Native Quiz requirement — all question banks

Every question in **General MCQ, Boards Questions, JEE Main, JEE Advanced and NEET** must be one native Starlight Quiz block. A question only counts toward its page quota when it is represented by a valid Quiz block.

- Single-correct and multiple-correct questions use the plugin's native checkbox-list syntax (`- [x]` / `- [ ]`). Multiple correct answers are represented by multiple checked choices.
- Exact-response questions may use the plugin's fill-in-the-blank syntax (`[[answer]]`) only when the original response can be faithfully and deterministically graded by its exact-match behaviour. State any required unit, sign and rounding format in the stem. Do not assume numerical tolerance, aliases or symbolic equivalence.
- For choice questions, put the explanation after the answer options in the Quiz's post-submission content. For fill-in-the-blank questions, use the plugin's `---` separator before the post-submission explanation.
- Preserve the original question type, source identity, values, conditions, options and figures. Never invent distractors or change a numerical/free-response question into an MCQ just to fit the component.
- Do not use `<details>`, `<summary>`, accordions, HTML disclosure containers, custom question components or plain-Markdown question fallbacks anywhere in a question-bank page. This prohibition includes worked answers and explanations.
- If a question's response type cannot be represented faithfully by the installed Quiz integration (for example, a proof/essay response or a matching format without native support), record the exact question, source and technical limitation in the chapter's resources/audit record. Mark the item and the affected bank as **Blocked** until an approved faithful representation exists. Do not silently omit it, count it outside Quiz, or alter its response type.
- Keep exactly one `QuizResults` component after all question Quiz blocks on a bank page. Use stable unique Quiz IDs and retain existing IDs when the underlying question is unchanged.

The installed `starlight-quiz` integration supports single-choice, multiple-choice and fill-in-the-blank questions. Verify the project's locked package version and the upstream component documentation before relying on any additional response type.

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
- For Mathematics Boards Questions, use **only direct questions from the Elements / CHSE Odisha Class XII Mathematics textbook**. Do not invent, curate, adapt, or substitute a problem and present it as an Elements textbook question. Preserve the exact exercise/section locator and the question's original data and conditions.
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

### Required page order, provenance labels and visibility

Every JEE Main, JEE Advanced and NEET page must present question sources in this exact order. Use a separate heading for each tier that actually contains questions; omit empty headings rather than creating placeholders.

1. **Official-paper-verified PYQs** — first. The original official NTA/JEE Advanced paper has been inspected and the question's year, paper/date, shift and printed question number (where present) have been matched to it. State answer-key status separately: for example, “official paper verified; NTA final key checked” or “official paper verified; answer independently recomputed because no final key was available”.
2. **Third-party paper records (not official-paper-verified)** — second. The item is reported as a past-paper question by a coaching site, chapter-wise index, publisher, third-party scan or archive, but the original official paper was not inspected/available for independent identity matching. This remains a third-party paper record even when the archive claims an official key or the solution has been independently recomputed. Do not present a secondary archive's claim as an NTA/IIT verification.
3. **Published sample/publisher practice** — third. Use a traceable pre-made sample paper, mock, textbook/publisher question bank or coaching test paper. Record exact title, publisher, edition/year and stable URL/page where available. Do not label these items PYQ, verified PYQ or “probable”.
4. **Original practice — not a PYQ** — last. Use only when the relevant PYQ pool and pre-made published pool have been searched and still leave a genuine coverage/minimum gap. Label clearly as independently authored practice. The problem must meet the target exam's real difficulty and should test a skill not already adequately represented.

Do not mix official-paper-verified questions and third-party paper records under one generic “Previous-year questions” heading. Do not use bare “PYQ” as the only provenance label. Distinguish “Verified PYQ” from “Third-party paper record”; mark material changes as “Adapted PYQ” and disclose the adaptation. An adapted item belongs with its underlying source tier, not with original practice. When source status is uncertain, choose the less-assertive classification.

A question's **entire stem and source identity must remain visible within its native Quiz block**. Keep diagrams, source labels and source locators in the question content, not in a collapsed wrapper. The answer and worked explanation belong in that Quiz's post-submission content. No part of a question-bank question, answer or explanation may be placed in a disclosure container.

The source ledger in `resources.md` must report separate counts for official-paper-verified PYQs, third-party paper records, adapted PYQs (with their underlying source tier), sample/publisher practice and original practice. For verified items, link the inspected official paper and final key when available. For third-party records, name and link the secondary locator and explicitly say the original official paper was not independently verified. Record the syllabus year, searches performed, exclusions, duplicate/shared-stem decisions, visual audit and remaining gaps. Never inflate the official count with secondary transcriptions.

### Source hierarchy and authentication

- Start with the current official syllabus and information bulletin. Record the syllabus year and any provisional boundary when the new syllabus is not yet published.
- Prefer original official question papers and official final answer keys. Inspect the paper page/figure itself; do not authenticate a question using OCR, a coaching answer page or a search-result snippet alone.
- Reputable chapter-wise PYQ indexes and coaching solutions are **discovery/cross-check sources**, not proof of PYQ identity. Follow their locators back to an official paper whenever possible.
- Record exact exam, year, paper, date, shift, question number and response type only when verified. When one element cannot be confirmed, do not invent it; keep the item out of the authenticated-PYQ set or label the uncertainty clearly.
- A question whose numbers, wording, diagram, conditions or structure have materially changed is **Adapted PYQ**, not a verbatim/verified PYQ. Link the source and state what was adapted.
- Use **Original practice — not a PYQ** for a genuinely independently authored question. Use **Probable** only when the item is traceably based on a named syllabus, textbook exercise, official workbook or documented exam pattern. Do not call an invented question a likely future exam question.

### Mandatory 20-question minimum and source-first selection

- Each JEE Main, JEE Advanced or NEET bank must contain at least **20 distinct questions**. This is a per-page minimum; it cannot be met by combining Main and Advanced, counting linked subparts separately, or duplicating an item elsewhere.
- Choose the strongest questions first. Preserve a well-authenticated PYQ even when it is foundational, but do not surround it with dozens of easy direct-substitution or one-line recall examples.
- Original practice should normally require a meaningful chain of reasoning: combining two or more chapter skills, interpreting conditions/domains/parameters, reasoning from a graph/figure, or selecting an efficient method. Routine one-step exercises belong in notes or formula drills, not a high-level entrance bank.
- A set should demonstrate range (foundational-to-hard) without becoming a collection of routine examples. Include a harder tail, not only template problems.
- Audit every examinable subtopic and core skill. Do not mistake a large count for coverage. Keep distinct methods and question families; remove duplicate ideas, cosmetic number changes and near-identical variants.
- Keep a visible and truthful PYQ / Adapted PYQ / Original practice split in the chapter resources. If a category has no authentic source question, say so; do not manufacture one.
- Research PYQs exhaustively before selecting sample material. Search official archives and keys, multiple chapter-wise PYQ indexes, coaching archives and paper scans. Track inspected years/papers and reject duplicate topic-bank entries that map to the same exam question.
- Once the relevant PYQ pool has been exhausted, search published sample papers, mock papers and chapter-wise question banks (for example Physics Wallah/PW, Next Toppers, Cengage, Arihant and other credible publishers). Sample items must have a traceable title/edition/year or stable URL and must be labelled **Sample paper practice** or **Publisher practice**, never PYQ.
- Only after both PYQ and pre-made sample-paper searches have been exhausted may original questions be authored to fill the remaining places. Record which publishers/collections were checked and why the selected sources did not supply enough usable items.
- Original questions must meet the target exam's actual difficulty: multi-step, non-routine, parameter/condition-sensitive, diagram-dependent or concept-combining as appropriate. Board-level two-mark drills, direct substitutions, recall-only items and easy number-swapped clones do not qualify.
- The minimum is mandatory but does not cap the bank. Do not stop research or selection as soon as the count reaches 20: continue checking relevant years, shifts, official archives and reputable paper indexes, and include additional authentic PYQs when they improve coverage and are legally reusable or are fairly summarised/redrawn with attribution. Where an original official paper is not publicly available, disclose that the question was checked against a third-party paper record; do not call it official-paper-verified.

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
- Never discard or silently omit a suitable question because it contains a graph, table, plotted curve, geometric figure, circuit, molecular structure or other visual. Inspect the original visual. Preserve exact mathematical information, labels, axes, scales, units, shading and orientation. If reproducing the original asset is not permitted, create a faithful original SVG redraw with a clear source attribution in resources; do not alter the data or imply the redraw is an official image. Any independently authored visual must be labelled Original practice.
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

A zero-visual bank is acceptable only after a deliberate audit of official papers and the publisher/sample-paper pool finds no relevant visual question and the chapter does not materially benefit from a visual problem. Record the audit in resources. Never skip visual questions merely because recreating their figures requires SVG work.

## Copyright and source integrity

A public repository must not wholesale reproduce a publisher's or coaching provider's copyrighted question bank merely because the material is educational or a provider is credited elsewhere.

Include third-party question wording only when it is openly reusable under compatible terms, licensed, authorised, user-provided for this purpose, or otherwise has a properly reviewed legal basis. A central acknowledgement does not grant a licence. Do not remove required attribution or falsely present copied material as independently authored.

Where full reproduction is not permitted, use a lawful source locator/link or write a genuinely independent problem that tests the sourced concept without copying the protected expression or distinctive problem construction. Label it as practice/probable, not as a PYQ. Keep truthful source and verification records in `resources.md` and `SOURCE-DISCLOSURE.md`; the student-facing question cards do not need unnecessary publisher branding.
