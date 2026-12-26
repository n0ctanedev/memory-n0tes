---
title: "Linear Programming — Sources and Verification"
description: "Source locators, syllabus classification, question-bank provenance and revision-video records for the CHSE Linear Programming chapter."
sidebar:
  label: "Resources"
  order: 6
---

# Linear Programming — Sources and Verification

## Syllabus and scope verification

The governing subject map is [Mathematics Syllabus — M12: Linear Programming](/topics/maths/syllabus/). The CHSE Odisha Class XII scope is Unit V (5 marks): formulation, two-variable graphical solution, constraints, feasible/infeasible solutions and regions, bounded/unbounded regions, and optimal feasible solutions with up to three non-trivial constraints.

The official JEE Main 2027 Paper 1 Mathematics syllabus does **not** include Linear Programming. The latest published JEE Advanced syllabus (2026) also does **not** list Linear Programming in its Mathematics section. The official JEE Advanced 2027 syllabus page still says “Coming soon” (checked 26 December 2026), so the next-session scope cannot yet be confirmed. NEET has no Mathematics paper.

**Why there are no JEE banks or sidebar entries:** as of 26 December 2026, Linear Programming is outside both published JEE Main 2027 and JEE Advanced 2026 Mathematics syllabi. The repository requires entrance banks to be syllabus-applicable and to contain exactly 20 eligible questions; it does not permit an out-of-syllabus bank to be padded with historical or invented questions. Recheck JEE Advanced when the official 2027 syllabus is released; add an exact-20 bank only if the chapter becomes applicable.

Official syllabus references:
- [JEE Main 2027 — NTA official syllabus page](https://jeemain.nta.nic.in/document/syllabus-2027/)
- [JEE Advanced 2027 — official syllabus status](https://jeeadv.ac.in/syllabus.html)
- [JEE Advanced 2026 — official syllabus PDF](https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf)

## Prescribed Elements textbook — Board-question source tier 1

**Elements of Mathematics, Class XII, 2017 edition**, ISBN 978-81-8005-397-9. The publication page identifies this as the edition prescribed by CHSE Odisha from 2018 onward. The inspected Part 1 scan is 248 PDF pages; SHA-256:

`988cc4ec1e65166a39461047305ff201974ef1dac0d0790bedc35b06808bbfd4`

- [Elements of Mathematics — Part 1 scan](https://github.com/Itzzakb/Books-pdf/blob/main/%2B2%202nd%20yr%20science/2nd%20Year_Math%20Part-1_Sc2_Math1.pdf)
- Raw source used for retrieval: [Part 1 PDF](https://raw.githubusercontent.com/Itzzakb/Books-pdf/main/%2B2%202nd%20yr%20science/2nd%20Year_Math%20Part-1_Sc2_Math1.pdf)

Chapter 3, “Linear Programming”, begins at PDF page 74 (printed page 66). Exercise page mapping checked from rendered scan pages:

| Textbook location | Printed pages | PDF pages | Treatment |
|---|---:|---:|---|
| Exercise 3(a) | 71–73 | 79–81 | Selected direct formulation problems: Q1, Q3, Q5, Q6, Q8 and Q9. |
| Exercise 3(b) | 82–84 | 90–92 | Selected Q1–Q11, which specify maximize/minimize direction and are within the two-variable graphical treatment or explicitly reducible to it. |

**17 Board questions selected from Elements:** six from Exercise 3(a) and eleven from Exercise 3(b). The question text and numerical conditions are retained; each solution is written out for study and checked independently.

**Explicit source interpretations and exclusions**

- Exercise 3(a), Q4 (poultry farm) says that weekly profit should be “more than ₹300”, but does not give a separate objective to maximize/minimize. It is not a fully specified LPP; it is not silently supplied with an invented objective and is excluded.
- Exercise 3(a), Q2 has an internally inconsistent repeated worker-operation/time statement. It is excluded rather than corrected by guesswork.
- Exercise 3(a), Q7 is a two-factory/three-depot transportation model with six decision variables, outside the chapter's two-variable graphical treatment. Q10 and Q11 each use three production/diet variables without a textbook reduction to two variables; they are excluded.
- Exercise 3(b), Q12–Q14 use the unqualified word “Optimize” without stating maximize or minimize. The direction is not inferred. Q15 is an instruction to solve earlier Exercise 3(a) problems, not a new distinct problem.
- Exercise 3(b), Q9 gives a three-variable model and explicitly supplies the hint to eliminate (x_3). Its printed sign line lists (x_1,x_2\ge0), but not (x_3\ge0). Because (x_3) is a product quantity, the Board solution makes the natural non-negativity interpretation (x_3\ge0) explicit and therefore includes (x_1+x_2\le20) after elimination. This interpretation is stated rather than hidden; without it, that additional constraint would not follow from the printed sign line.

## Official CHSE Odisha Question Bank — Board-question source tier 2

**Mathematics Question Bank**, published through the CHSE Odisha official website.

- [Official CHSE Mathematics Question Bank (PDF)](https://chseodisha.nic.in/sites/default/files/2023-10/Mathematics%20Qn%20Bank.pdf)

Eight distinct LPP items are retained: the two-variable feasible-region questions in the LPP section (Q2 and Q7), the feasibility-check and objective formulation questions (Q4, Q5, Q6), the maximum/minimum models (Q1 and Group C Q2), and the general-form question (Q9). The individual question source labels in Boards Questions identify the group and PDF page. Group C Q3 is not retained because it duplicates Elements Exercise 3(b), Q8 exactly; LPP Q8 is not retained because it duplicates Elements Exercise 3(a), Q6.

These are official CHSE Question Bank items, **not** annual CHSE Board-paper PYQs. No annual Board paper containing an LPP item was independently matched during this audit, so no year, paper code, examination mark allocation or PYQ label is claimed.

## Government of Odisha workbook — Board-question source tier 3

**Mathematics, Class XII (CHSE), Workbook-cum-Question Bank with Answers**, compiled by Prof. (Dr.) Trilochan Biswal; ST & SC Development Department, Government of Odisha; Scheduled Castes & Scheduled Tribes Research & Training Institute (SCSTRTI), 2022.

- [Government of Odisha Class XII Mathematics workbook PDF](https://scstrti.in/images/phocagallery/books/workbook/xii/xii_sc_math_q.pdf)
- Chapter 3, Linear Programming, printed pages 46–57.

Five distinct long-response questions are selected: Group C Q1–Q4 and Q6. They are labelled workbook practice, not historical PYQs. Group C Q5 is not selected because it repeats the same objective function and three constraints already selected from Elements Exercise 3(b), Q11. The question bank stops at the exact quota; no later workbook candidates are appended.

The workbook's Group A objective section is also used in the General MCQ bank, separately described below. Of its LPP MCQs, Q1–Q5, Q7, Q9 and Q10 are selected; Q8 is excluded because its printed answer choices do not contain the independently calculated objective value.

## General MCQ source allocation — exactly 25 questions

| Selected source tier | Questions | Count |
|---|---|---:|
| Government of Odisha Class XII Mathematics Workbook, Chapter 3, Group A | Q1–Q5, Q9 and Q10 | 7 |
| NCERT Exemplar Problems, Class XII Mathematics, Chapter 12 — Linear Programming | Example 7; Q26; Q27–Q29 grouped as one shared-stem problem; Q32–Q33 grouped as one shared-stem problem; Q34; True/False Q42–Q44 | 8 |
| Original practice — not a PYQ | Independently authored questions covering feasibility, boundedness, infeasibility, objective evaluation, multiple optima, mixed-bound formulation and the corner-point principle | 10 |
| **Total** |  | **25** |

The LPP one-mark items in the official CHSE Question Bank are short-response or fill-in forms, not choice questions. They are not converted into MCQs. The workbook MCQs are selected only where their source answer and all objective-function calculations check out. NCERT Exemplar fill-in items and source questions requiring an uninspected graph are not changed into choice questions.

**Workbook Q6–Q8 exclusions:** Q6 duplicates the official CHSE Question Bank's Board problem on the same objective function and constraint, so the official item is retained in Boards Questions and the workbook version is omitted from General MCQ. Q7 changes only the right-hand-side number of Elements Exercise 3(b), Q2, so it is not counted as a distinct question. Q8 is also excluded because its printed answer options do not agree with the stated objective and constraints: it gives $Z=5x+3y$, $3x+5y\le15$, $5x+2y\le10$, and non-negative variables. Solving the two active boundaries gives $(x,y)=(20/19,45/19)$, hence $Z=235/19$; the choices do not include that result. [The workbook's official PDF](https://scstrti.in/images/phocagallery/books/workbook/xii/xii_sc_math_q.pdf) is the source record.

**NCERT Exemplar shared stems:** Q27–Q29 refer to Fig. 12.12 and Q32–Q33 refer to the same feasible-region corner points. Each set's separate objective prompts are preserved in the interactive bank, but one `question-group` marker for each set makes it count once per shared stem. The Fig. 12.12 geometry was checked from the rendered scan (printed p.255 / PDF p.15) and reproduced as a responsive ThemeSvg in `assets/ncert-exemplar-fig-12-12.svg`. **NCERT Exemplar Q45 exclusion:** the available answer-key transcriptions consulted were inconsistent with the statement's unbounded-region case. It is not used. Exemplar Q30 and Q31 depend on Fig. 12.13. They are not selected because the available scan and secondary transcriptions do not yield a sufficiently consistent, unambiguous feasible-region reconstruction for a source-faithful figure; no graph was guessed. Fill-in and written-response exercises are not converted to MCQs.

### NCERT Exemplar reference

- [NCERT Exemplar Problems portal](https://ncert.nic.in/exemplar-problems.php?ln=en)
- [Class XII Mathematics — Linear Programming, Chapter 12 (PDF)](https://ncert.nic.in/pdf/publication/exemplarproblem/classXII/mathematics/leep212.pdf)
- [NCERT NDLI catalogue record for Linear Programming](https://ndl.iitkgp.ac.in/se_document/ncert/ncert_v/exemplar_463)

The seven selected objective items are keyed and explained in the MCQ page. The Exemplar provides published practice material; these items are not described as CHSE Board PYQs.

## Revision-video record

Spoken teaching is Hindi. Both selected videos are from the official Next Toppers - 12th Science channel, which is the preferred quick-revision source in the project guideline.

| Slot | Public video | Channel / educator | Published | Runtime |
|---|---|---|---|---|
| Quick Revision | [LPP Class 12 RAPID REVISION](https://www.youtube.com/watch?v=3C9k-tJRlzs) | Next Toppers - 12th Science · Kuldeep Sir | 9 February 2026 | Not listed |
| Chapter One-Shot | [LPP Class 12 One Shot](https://www.youtube.com/watch?v=m4IkfMiAhKM) | Next Toppers - 12th Science · Kuldeep Sir | 16 October 2025 | Not listed |

The channel's public listings identify the chapter coverage, official channel and presenter. Runtime is not stated here because it was not independently verified. The overview embeds the videos in responsive 16:9 players.

## Asset and optional-page audit

- `assets/lpp-feasible-region.svg` is an original, responsive ThemeSvg for the worked example. It marks all five vertices and the maximum at ((3,1)). Its canvas is transparent; strokes, labels, markers and fills use N0ctane theme tokens and it includes accessible title/description text.
- A separate Formula Sheet was not added: the chapter has no substantial formula catalogue independent of the overview's objective-function form and graphical procedure.
- A Derivations page was not added: the syllabus is a formulation-and-graphical-optimization chapter and has no standalone algebraic derivation sequence that justifies a separate page.
- No JEE Main or JEE Advanced question page is applicable to the published syllabus scope checked on 26 December 2026; recheck Advanced when its 2027 syllabus is published. NEET Mathematics remains inapplicable.

## Final exact bank counts

| Page | Exact count | Verified source allocation |
|---|---:|---|
| Boards Questions | **30** | 17 Elements + 8 official CHSE Question Bank + 5 Government of Odisha workbook |
| General MCQ | **25** | 7 Government workbook MCQs + 8 NCERT Exemplar distinct problems (Q27–Q29 and Q32–Q33 each count once) + 10 original practice |
| JEE Main | Not applicable | LPP is not in the 2027 Paper 1 Mathematics syllabus |
| JEE Advanced | Not applicable at present | LPP is absent from the latest published 2026 syllabus; 2027 syllabus page is still “Coming soon” |
| NEET | Not applicable | NEET has no Mathematics paper |
