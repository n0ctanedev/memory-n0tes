# 6. Chapter-generation workflow

Follow this sequence whenever an AI or contributor is asked to generate/refactor a chapter.

## 0. Draft state and announcement hygiene

### Draft is the default

- Treat every newly generated chapter and every chapter refactor as **draft/unpublished** unless the maintainer explicitly instructs: **finalize and publish**.
- During drafting, do not add a chapter card to the subject-root `index.mdx`, do not add its slug to the `subjectTopic` chapter registry in `n0ct.config.mjs`, do not link its overview from the subject syllabus, and do not add a chapter announcement or PWA Chapter Updates entry.
- Keep each draft page buildable but unlisted by setting the sidebar-topics frontmatter field `topic: <subject-id>` on every page in the draft chapter (for example, `topic: maths`). Do not register the chapter in the sidebar merely to make the topic association work.
- A pull-request merge, branch merge or code deployment is **not** a finalization/publication instruction. Draft content remains unlisted and unannounced after merge until the maintainer explicitly asks to publish it.
- After an explicit finalize-and-publish instruction, add the chapter to the subject index and sidebar as usual, add its announcement, and verify the PWA notification manifest and deployment notification flow under guideline 07.

### Seven-day announcement housekeeping — every content task

- At the start of **every content-generation or content-refactor task**, inspect all entries in `integrations.announcement.announcements` in `n0ct.config.mjs`, even when the requested task is not about announcements.
- Every new chapter announcement has a **seven-calendar-day lifetime**. The announcement ID must include its creation/publication date as `YYYY-MM-DD`; set `endDate` to exactly seven calendar days after that date. Never use a longer default duration.
- Treat an announcement as expired when the current Asia/Kolkata date is **on or after** its `endDate`. Remove expired entries rather than extending or renewing them.
- If an existing unexpired entry has a duration longer than seven days, correct its `endDate` to its original announcement date plus seven days. Do not restart its lifetime just because a content task is underway.
- Commit stale-announcement removal as a distinct cleanup commit in the current work branch (for example, `chore(announcements): expire stale chapter updates`). Include the cleanup in the same PR/task; do not silently leave stale entries behind.


## Organic Chemistry-specific preflight

For any Organic Chemistry task, first read the root `ORGANIC-CHEMISTRY-PLAN.md` and `guidelines/08-organic-chemistry.md`.

- **Class XI foundation exception:** all GOC and Hydrocarbon prerequisites needed for Class XII belong in one shallow page, `src/content/docs/topics/chem/organic-basics/index.mdx`. Do not create a separate Hydrocarbons module or any revision-video, JEE/NEET, Board Questions, General MCQ, Rule Sheet, formula, derivation or resources page for it. Place the required N0ctane Callout immediately below the H1, explaining that videos and JEE/NEET coverage/practice are excluded.
- The foundation note is not a CHSE Class XII chapter and has no Class XII marks.
- **Class XII C6–C10:** read the exact Chemistry syllabus entry, check CHSE/JEE Main/NEET/JEE Advanced independently, and follow the regular chapter, revision-video and question-bank rules.
- For C6–C9, source named reactions from the chapter's inspected sources and update `src/content/docs/topics/chem/named-reactions.mdx` in the same PR. Preserve full defining reaction skeletons, conditions, substrate/product limits, aliases, variants and provenance. Do not bulk-fill the sheet from memory. If a chapter has no qualifying named transformation, make no addition and record that finding in its resource/audit page.
- Keep the existing Wöhler entry in the catalogue; the shallow foundation note is not a new Named Reactions Sheet source sweep.

## 1. Confirm chapter and optional pages

### Mandatory syllabus preflight — repeat for every type of academic edit

Open the chapter entry in the matching subject-root `syllabus.md` before drafting or editing. Record the applicable syllabus session and use this checklist:

| Work type | Required scope check before editing |
|---|---|
| Notes | Read CHSE subtopics and verified exclusions; inspect JEE and/or NEET tags; keep Board sequence separate from entrance-only material and add the warning callout at the very end. |
| Formula Sheet | Check every formula/method/condition against CHSE; classify entrance-only formulas by exam; cross-check with Notes; keep extensions last; register in the root sheet only after the chapter sheet is complete and checked. |
| Question bank | Verify the selected exam/session and topic inclusion; keep entrance-only material out of Board scope. Boards Questions use 2/3/5-mark written-response questions with worked answers in Markdown; native Quiz is reserved for General MCQ and entrance banks. Maths Board items must be direct questions from the accepted Elements 2017 edition only. |
| Existing-content refactor | Audit every section/question/formula against the chapter entry first; retain and relocate useful entrance material, repair omissions and remove only genuinely out-of-scope/incorrect content. |

For an uncertain topic, inspect the cited official syllabus document. Record the ambiguity and avoid placing it in the CHSE core until resolved. Update the relevant subject-root `syllabus.md`, root `SYLLABUS.md` shared source/session register when required, and affected content together when an official session document changes.

- Identify the exact subject and requested scope.
- Before any academic drafting or refactoring, read the matching chapter entry in the relevant subject-root `syllabus.md`; classify CHSE Board content separately from JEE/NEET-only extensions.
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
- Suitable diagrams/figures, their source identity, original visual information and attribution metadata.

Inspect sources, not just search-result titles. Check chapter mapping, syllabus year, exam year, question identity, answer key, original visual details and provenance. Follow any source-use direction from the maintainer and record accurate attribution. Build a topic-by-topic coverage matrix before selecting questions so no examinable subtopic is missed.

## 3. Write chapter notes

- Keep the established overview structure and migrate the chapter overview to index.mdx.
- Place the verified revision-video tabs at the top. The required rapid recap (<30 min) and full one-shot (60–90 min) are separate resources; optional focused micro-revision (15–20 min) and extended one-shot (120–150 min) may be added. Show each actual runtime right-aligned in minutes. Record missing mandatory videos as outstanding gaps.
- Curate notes from the correct subject source and the chapter entry in `src/content/docs/topics/<subject>/syllabus.md`. Keep CHSE topics in the main notes sequence and place only verified JEE/NEET-only material in a distinct final section introduced by the required N0ctane `Callout` warning component.
- Preserve important conditions, exceptions, units, notation and conceptual relationships.
- Use valid KaTeX for all mathematical expressions and inspect the rendered result.
- In Maths chapter overviews, box reusable reference formulas, identities, standard forms and test criteria; keep worked-example calculations and their final answers unboxed. Put every reference formula in its own display block and add `{/* reference-formula */}` before each boxed block in migrated notes pages.

## 4. Add internal search tags

For the subject index, chapter overview/notes page and every formula/rule sheet, add an individual `tags` frontmatter entry for the page's important main headings and named searchable items. Keep names separate rather than combining multiple laws or reactions into one tag. Subject indexes should also include the published chapter topics they list. These metadata tags are hidden on the live page and must remain internal to search. Do not add them to question banks, derivations, diagrams or resources.

## 5. Create optional reference pages

Create relevant formula, rule and resources pages only when useful. Formula sheets use their separate setup/conditions → final-result layout: box only final formula results, leave supporting identities/cases/intermediate steps unboxed where appropriate, and separate each variant with a blank line. Classify every formula against `SYLLABUS.md`; put JEE/NEET-only formulas in a distinct final extension section with the warning callout. Do not use the formula-sheet rule to strip reference-formula boxes from the chapter overview. Rule sheets use a compact table. Never create empty optional files.

## 6. Create derivations or diagrams

- PCM: write full, reproducible derivations where appropriate.
- Biology: add useful diagrams and processes.
- Audit official PYQ pages for graph/diagram-dependent questions. Preserve source diagrams faithfully; if suitable visual PYQs are unavailable, add original graph-based practice items where the topic supports them and label them Practice.
- Include graphs and figures where they materially contribute to the reasoning; do not add decoration.
- Store downloaded assets inside the chapter's assets/ folder and avoid duplicate files.

## 7. Create Boards Questions and General MCQ

- Boards Questions must contain **at least 30 distinct numbered written-response questions**, with complete worked answers in the established Markdown question/answer format. Use a balanced range of 2-, 3- and 5-mark styles; do not use MCQs or native Quiz blocks. Cover the full CHSE chapter scope and include verified CHSE PYQs where available. Mathematics Board questions must be direct, unmodified Elements of Mathematics Class XII 2017-edition exercise questions; preserve exact exercise locators and original data/conditions; never substitute invented or adapted items.
- General MCQ must contain **at least 25 distinct native Quiz questions**, each with a checked answer and explanation. Cover the chapter progressively from foundational understanding to challenging application/synthesis.
- Audit every JEE Main and JEE Advanced question source for graphs/diagrams; include a few genuine graph/diagram-dependent items where relevant, using verified source diagrams for PYQs or original SVGs for clearly labelled Practice.
- Use stable Q01/Q02/... headings for Boards Questions and stable unique Quiz IDs for General MCQ and entrance banks.
- Vary the tested skill and difficulty. Do not pad counts with duplicates, cosmetic number changes or unsupported filler.
- Do not label invented practice as a sourced probable or PYQ. Preserve source locators and verification notes in chapter resources/disclosure.

## 8. Curate JEE/NEET banks

- Create an entrance page only where the current official exam syllabus includes the chapter. Never create NEET Mathematics or JEE Biology.
- Enforce at least 20 distinct questions on every applicable JEE Main, JEE Advanced and NEET page. This is a per-page minimum, not a target or stopping point. Shared-stem subparts count once; duplicates and cosmetic variants never count twice.
- Research PYQs before drafting. Search official exam archives and final keys first, then multiple reputable chapter-wise indexes, publisher/coaching archives and available shift/session scans. Continue beyond 20 when additional authentic, syllabus-valid questions improve coverage.
- Inspect the original official paper and official final key whenever publicly available. Match year, paper, date, shift, printed subject question number, response type, wording and visual. A question only discovered in a third-party transcription or scan is **Third-party paper record (not official-paper-verified)**, not a Verified PYQ. An archive's assertion that its answer is from an NTA/IIT key is not the official key itself. Independently recomputing a solution verifies the calculation, not the paper identity.
- Classify every item with the least-assertive accurate label:
  - **Verified PYQ · official paper + final key checked** when both were inspected.
  - **Verified PYQ · official paper checked** when the paper identity was inspected but no official final key was available/checked; state the answer verification method.
  - **Third-party paper record · not official-paper-verified** when only secondary paper evidence is available.
  - **Adapted PYQ** when a sourced PYQ has materially changed wording, values, conditions, data or structure; disclose the change and retain its underlying provenance tier.
  - **Sample paper practice** or **Publisher practice** for sourced mock/test/publisher material.
  - **Original practice — not a PYQ** for independently authored material.
- Present the question page in this exact visible source order, omitting empty tiers: **Official-paper-verified PYQs → Third-party paper records → Published sample/publisher practice → Original practice**. Never mix officially verified and third-party records under one generic “Previous-year questions” heading. Never use bare “PYQ” as the only identity/provenance label.
- Each non-original question must show a concise tier label and a question-level source locator. Put the detailed official-paper/key links, secondary archive identity and research notes in the chapter's `resources.md`. Do not interrupt the questions with methodology essays or publisher branding.
- Keep the complete question identity, source label, stem, options/response format and necessary diagram visible inside its native Quiz block. Explanations and worked solutions belong in the Quiz's post-submission content section; never use `<details>`, `<summary>` or another disclosure component for any question-bank content.
- Use native Starlight Quiz for every question. Use choice syntax for single/multiple choice and fill-in-the-blank only for exact-match responses the plugin supports. Do not use plain Markdown, `<details>`, `<summary>` or custom fallbacks for unsupported formats. Record an exact technical blocker when the original format cannot be represented faithfully. Keep shared stems together and place exactly one `QuizResults` after all question Quiz blocks.
- Every item needs a checked answer and an independently reproducible explanation. Explain all correct/incorrect statements for multiple-correct items; for numeric items show substitutions, conditions, units and the accepted response.
- After PYQ searches, inspect pre-made sample papers, mock papers and publisher question collections (PW, Next Toppers, Cengage, Arihant and other credible sources) only to fill remaining syllabus/coverage gaps. Record exact title/edition/year/URL and label as sample/publisher practice, never PYQ.
- Only after both the relevant PYQ pool and pre-made published pool have been searched may original questions fill a genuine shortfall. They must match actual JEE/NEET difficulty: multi-step, non-routine, parameter/condition-sensitive, diagram-dependent or concept-combining. Do not use board-level drills, routine substitutions or number-swapped clones. If the sourced pool already exceeds 20 and covers the chapter well, do not add original filler just to make the page longer.
- Audit syllabus coverage by skill and question family. Preserve strong, non-duplicate PYQs; remove duplicates, superficial variants, out-of-syllabus items and weak curations that add no new skill. Record meaningful exclusions and any real coverage gap rather than inventing filler.
- Audit every paper and reputable question source for graph/diagram-dependent questions. Inspect the original figure and preserve all meaningful labels, axes, scales, units, orientation and geometry. Retain suitable visual questions; redraw faithfully as accessible palette-aware SVG via `ThemeSvg` when requested by the maintainer or needed for accessible/theme-adaptive presentation, following the maintainer-directed source authority rule. Do not omit or substitute a maintainer-specified visual because of an independent licensing assessment. Label independently created visuals as Original practice. Keep each figure next to its visible question; no decorative quota-filling.
- In chapter resources, report separate counts for official-paper-verified PYQs, third-party paper records, adapted items, sample-paper practice, publisher practice and original practice. Include syllabus source/year, official paper/key links where actually checked, secondary locators, sources searched, exclusions and visual audit. State explicitly where the original official paper or final key was unavailable.
- Keep NEET content confined to Physics, Chemistry and Biology as present in the current NEET syllabus.

## 9. Final audit, draft review, finalization and PR

Check source alignment, syllabus coverage, revision videos, question wording, PYQ identity, answers, calculations, diagrams, labels, links and KaTeX. Confirm the Board, General-MCQ and per-exam 20-question minima mechanically; audit entrance banks for provenance, difficulty, syllabus coverage and mandatory visual-source review. Run repository checks/build and prepare a focused PR.

- **For a draft PR:** keep all content unlisted and unannounced. Do not add subject-index cards, sidebar chapter registrations, public syllabus links or announcement/PWA entries. Report outstanding academic/resource gaps and confirm that every unlisted draft page has `topic: <subject-id>` frontmatter so the build associates it with the correct subject topic.
- **Only after an explicit finalize-and-publish instruction:** add the subject-index card and sidebar chapter group, add the chapter announcement with a seven-day end date, verify its link and the generated PWA notification manifest, and confirm the deployment notification flow under [Publication and notification channels](07-validation-and-release.md#publication-and-notification-channels).
- A PR merge is code integration only; it does not turn a draft into a finalized/published chapter and must not be used as a reason to add publication hooks.
- Keep blog posts in the Blog channel; do not use the chapter-announcement list for unrelated news.
- Report question counts, source coverage, outstanding gaps, cleanup performed and actual check results. Never merge unless the maintainer explicitly asks.


## 7. Presentation and visual preflight — mandatory

- Subject overview pages must be `index.mdx` and use N0ctane `DocGrid` + `DocCard` cards for the subject syllabus, subject Formula Sheet (when present), and only existing published chapters.
- Use N0ctane `Callout` for notes, tips and syllabus-boundary warnings; do not use native `<Aside>` or `:::caution` in a page being refactored.
- Inspect every diagram visually. It must be accurate, correctly labelled, attributable when sourced, responsive and fully screen-fit without horizontal scrolling.
- Biology uses pre-made scientifically accurate source diagrams first; PNG is allowed. Do not create hand-drawn approximations of anatomical structures. Verify source diagram details against NCERT.
- `ThemeSvg` custom SVGs must remain inside content width and normally below `70vh`; keep labels legible. Split an image rather than forcing scroll or unreadable scaling.
- Each existing subject Formula Sheet contains actual compressed formulas from every detailed chapter Formula Sheet available under that subject, and links each detailed sheet. Do not leave it as a hyperlink index.
