# 6. Chapter-generation workflow

Follow this sequence whenever an AI or contributor is asked to generate/refactor a chapter.

## 0. Chapter listing and announcement separation

### Completed chapters are listed by default

- Treat subject-index and sidebar registration as part of completing a chapter, not as a separate finalize-and-publish stage.
- Once all required chapter pages contain real content, syllabus/source verification is complete, applicable Boards/General MCQ/JEE/NEET question targets and formats are met or source-backed shortfalls are documented, and repository checks pass, add the chapter slug to the subject registry in `n0ct.config.mjs`.
- In the same change, add a DocCard for the chapter to the subject-root `index.mdx` and add/update its overview link in the subject-root `syllabus.md` wherever overview links are maintained. Keep the three navigation surfaces consistent.
- The chapter sidebar helper already checks which page files exist. Register only the chapter itself; do not add optional-page entries for files that do not exist, and never create placeholders to fill the sidebar.
- Preserve the chapter page's subject-topic association metadata required by the integration (for example, `topic: biology`). This metadata associates pages with a subject; it does not replace adding a completed chapter to the registry.
- If the requested work is explicitly partial, or mandatory content, source verification, question-target accounting/shortfalls or checks remain incomplete, leave the chapter unlisted and report the exact outstanding gap. Do not list a chapter merely because an overview file exists.
- A draft PR may contain a completed, listed chapter. PR draft status and merge/deployment status do not determine whether a complete chapter belongs in the sidebar. A complete chapter is registered in the chapter PR; incomplete work remains unlisted.

### Announcements and PWA notifications — opt-in only

- Normal chapter generation, refactoring, sidebar listing, PR creation, merge and deployment must not create or publish a chapter announcement or PWA Chapter Updates notification.
- Do not add or edit entries in `integrations.announcement.announcements`, change announcement integration settings, alter the PWA notification manifest/configuration, or perform stale-announcement cleanup during ordinary chapter work.
- Only create a visible announcement or push update when the maintainer explicitly asks for that specific notification. A request to create, complete, list, commit, PR, deploy or merge a chapter is not permission to announce it.
- If a chapter announcement is explicitly requested, use a unique ID containing its actual publication date (`YYYY-MM-DD`) and set `endDate` to exactly seven calendar days later. Do not modify unrelated announcements. Perform expiry/cleanup only when announcement maintenance is explicitly requested.
- Keep Blog RSS notifications separate from chapter announcements; do not add blog posts or general project news to the chapter-announcement list.

## Organic Chemistry-specific preflight

For any Organic Chemistry task, first read the root `ORGANIC-CHEMISTRY-PLAN.md` and `guidelines/08-organic-chemistry.md`.

- **Class XI foundation exception:** all GOC and Hydrocarbon prerequisites needed for Class XII belong in one shallow page, `src/content/docs/topics/chem/organic-basics/index.mdx`. Do not create a separate Hydrocarbons module or any revision-video, JEE/NEET, Board Questions, General MCQ, Rule Sheet, formula, derivation or resources page for it. Place the required N0ctane Callout immediately below the H1 explaining that videos and JEE/NEET coverage/practice are excluded.
- The foundation note is not a CHSE Class XII chapter and has no Class XII marks or Board-question page.
- This is a deliberately complete single-page prerequisite module when its defined scope is covered and checks pass. List it in the Chemistry sidebar registry, subject index and subject syllabus in the same PR; do not wait for a separate finalize/publish instruction.
- Do not create announcements or PWA Chapter Updates during this work. These are opt-in and require a separate explicit maintainer request.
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
| Question bank | Verify the selected exam/session and topic inclusion; keep entrance-only material out of Board scope. Boards Questions use 2/3/5-mark written-response questions with worked answers in Markdown; native Quiz is reserved for General MCQ and entrance banks. Maths Board items prefer direct questions from the accepted Elements 2017 edition, then verified official CHSE question banks/actual CHSE papers and Odisha Government CHSE-pattern workbooks; genuinely challenging original practice is a documented last resort after official and published sources have been exhausted; never create easy count fillers. |
| Existing-content refactor | Audit every section/question/formula against the chapter entry first; retain and relocate useful entrance material, repair omissions and remove only genuinely out-of-scope/incorrect content. |

For an uncertain topic, inspect the cited official syllabus document. Record the ambiguity and avoid placing it in the CHSE core until resolved.

- **Repository-hosted textbook PDFs:** download the raw binary from the maintainer-specified URL and inspect rendered pages. A failed GitHub blob preview, text-only fetch or local DNS lookup is not a source-access blocker. Use the temporary GitHub Actions artifact fallback in [02-sources.md](02-sources.md#retrieving-repository-hosted-textbook-pdfs--mandatory) when the isolated shell cannot access the host. For scanned PDFs, visually inspect the title/edition, contents, chapter and exercise pages; empty `pdftotext` output is not proof that the source is unreadable. Record source hash and both printed-page/PDF-page locators. Update the relevant subject-root `syllabus.md`, root `SYLLABUS.md` shared source/session register when required, and affected content together when an official session document changes.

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
- For Physics/PCM, prefer the official Next Toppers - 12th Science channel for Quick Revision. Chapter One-Shots may use Next Toppers - 12th Science, main PW teaching channels or Science and Fun (SnF); do not use PW Hindi Medium, PW UP Board or other regional/language-specific PW branch channels. Spoken instruction must be Hindi. Biology retains its separate PW-first preference. Verify the channel and language from public evidence before embedding; add eligible candidates without waiting for nonessential runtime/educator/date metadata. Private/deleted/unavailable videos are prohibited. Record only metadata actually found. See `guidelines/05-revision-videos.md`.
- Actual graph/diagram-based PYQs, official paper images and reusable visual assets.
- Actual PYQs, workbooks, test papers and chapter-wise question collections.
- Suitable diagrams/figures, their source identity, original visual information and attribution metadata.

Inspect sources, not just search-result titles. Check chapter mapping, syllabus year, exam year, question identity, answer key, original visual details and provenance. Follow any source-use direction from the maintainer and record accurate attribution. Build a topic-by-topic coverage matrix before selecting questions so no examinable subtopic is missed.

## 3. Write chapter notes

- Keep the established overview structure and migrate the chapter overview to index.mdx.
- Place revision-video tabs at the top except for the Organic Foundations single-page exception, which has no videos. Follow the mandatory PW-first, Next Toppers-second, Hindi-only and no-other-channel rules in 05-revision-videos.md for every slot. Keep Quick Revision, Chapter One-Shot, Focused Revision and Extended Chapter One-Shot distinct. Runtime bands are preferences, not blockers; show a runtime only when supported and use not listed for unknown credits. Never embed a video explicitly marked private, deleted or unavailable. Leave a slot unfilled when neither permitted source has an eligible Hindi candidate; document the gap rather than substituting another channel.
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
- Audit official PYQ papers and published sample/publisher sources for graph/diagram-dependent questions. Preserve source diagrams faithfully. Only after both source pools are exhausted may an original graph-based problem address a genuine uncovered skill, and it must meet the target exam's difficulty. Never create an easy visual filler; label any justified original practice.
- Include graphs and figures where they materially contribute to the reasoning; do not add decoration.
- Store downloaded assets inside the chapter's assets/ folder and avoid duplicate files.

## 7. Create Boards Questions and General MCQ

- Boards Questions contain **exactly 30 distinct numbered written-response questions**, with complete worked answers in the established Markdown format. Use the approved Board source hierarchy, fill tiers sequentially and stop at 30. Use 2-, 3- and 5-mark styles; no MCQs or native Quiz blocks. Do not finish with fewer or more than 30. If 30 cannot be reached with suitable sourced questions and genuine Board-standard gap-filling practice, report the bank as incomplete.
- General MCQ contains **exactly 25 distinct native Quiz questions**, each with a checked answer and explanation. Research official sources first, published sources second and original gap-filling practice last; stop at 25. Cover the chapter progressively from foundational understanding to challenging application/synthesis.
- Audit every JEE Main and JEE Advanced question source for graphs/diagrams; include a few genuine graph/diagram-dependent items where relevant, using verified source diagrams for PYQs or original SVGs for clearly labelled Practice.
- Use the exact `### <number> - <concise question summary>` heading format for Board questions and stable unique Quiz IDs for General MCQ and entrance banks.
- Vary the tested skill and difficulty. Do not pad counts with duplicates, cosmetic number changes or unsupported filler.
- Do not label invented practice as a sourced probable or PYQ. Preserve source locators and verification notes in chapter resources/disclosure.

## 8. Curate JEE/NEET banks

- Create an entrance page only where the current official exam syllabus includes the chapter. Never create NEET Mathematics or JEE Biology.
- Each applicable JEE Main, JEE Advanced and NEET page contains **exactly 20 distinct questions**. Search and allocate sequentially: official-paper-verified PYQs, third-party paper records, published sample/publisher practice, then original practice only for a documented genuine gap. At each tier add only the remaining number required. Once the 20th question is selected, stop immediately; do not collect, record or append lower-tier questions. No bank may be completed below or above 20.
- Research PYQs before drafting. Search official exam archives and final keys first, then reputable chapter-wise indexes, publisher/coaching archives and available shift/session scans. Continue through the ordered source tiers only while the bank is below 20; when the quota is reached, stop all further question collection. More authentic questions do not justify exceeding the exact limit.
- Inspect the original official paper and official final key whenever publicly available. Match year, paper, date, shift, printed subject question number, response type, wording and visual. A question only discovered in a third-party transcription or scan is **Third-party paper record (not official-paper-verified)**, not a Verified PYQ. An archive's assertion that its answer is from an NTA/IIT key is not the official key itself. Independently recomputing a solution verifies the calculation, not the paper identity.
- Classify every item with the least-assertive accurate label:
  - **Verified PYQ · official paper + final key checked** when both were inspected.
  - **Verified PYQ · official paper checked** when the paper identity was inspected but no official final key was available/checked; state the answer verification method.
  - **Third-party paper record · not official-paper-verified** when only secondary paper evidence is available.
  - **Adapted PYQ** when a sourced PYQ has materially changed wording, values, conditions, data or structure; disclose the change and retain its underlying provenance tier.
  - **Sample paper practice** or **Publisher practice** for sourced mock/test/publisher material.
  - **Original practice — not a PYQ** for independently authored material.
- Present the question page in this exact visible source order, omitting empty tiers: **Official-paper-verified PYQs → Third-party paper records → Published sample/publisher practice → Original practice (only after documented source exhaustion and for a genuine skill gap)**. Never mix officially verified and third-party records under one generic “Previous-year questions” heading. Never use bare “PYQ” as the only identity/provenance label.
- Each non-original question must show a concise tier label and a question-level source locator. Put the detailed official-paper/key links, secondary archive identity and research notes in the chapter's `resources.md`. Do not interrupt the questions with methodology essays or publisher branding.
- Keep the complete question identity, source label, stem, options/response format and necessary diagram visible inside its native Quiz block. Explanations and worked solutions belong in the Quiz's post-submission content section; never use `<details>`, `<summary>` or another disclosure component for any question-bank content.
- Use native Starlight Quiz for every question. Use choice syntax for single/multiple choice and fill-in-the-blank only for exact-match responses the plugin supports. Do not use plain Markdown, `<details>`, `<summary>` or custom fallbacks for unsupported formats. Record an exact technical blocker when the original format cannot be represented faithfully. Keep shared stems together and place exactly one `QuizResults` after all question Quiz blocks.
- Every item needs a checked answer and an independently reproducible explanation. Explain all correct/incorrect statements for multiple-correct items; for numeric items show substitutions, conditions, units and the accepted response.
- After PYQ searches, inspect pre-made sample papers, mock papers and publisher question collections (PW, Next Toppers, Cengage, Arihant and other credible sources) only to fill remaining syllabus/coverage gaps. Record exact title/edition/year/URL and label as sample/publisher practice, never PYQ.
- Only after official papers/keys, third-party paper records and pre-made published material have been searched may a genuinely original problem fill a remaining slot for a documented skill gap. It must match the target exam's difficulty and add a genuinely new reasoning task; board-level drills, routine substitutions, cosmetic number-swaps and count fillers are prohibited. Stop at exactly 20; if permitted sources cannot supply 20 suitable items, report the bank incomplete rather than changing the quota.
- Audit syllabus coverage by skill and question family. Preserve strong, non-duplicate PYQs; remove duplicates, superficial variants, out-of-syllabus items and weak curations that add no new skill. Record meaningful exclusions and any real coverage gap rather than inventing filler.
- Audit every paper and reputable question source for graph/diagram-dependent questions. Inspect the original figure and preserve all meaningful labels, axes, scales, units, orientation and geometry. Retain suitable visual questions; redraw faithfully as accessible palette-aware SVG via `ThemeSvg` when requested by the maintainer or needed for accessible/theme-adaptive presentation, following the maintainer-directed source authority rule. Do not omit or substitute a maintainer-specified visual because of an independent licensing assessment. Label a genuinely necessary, independently authored visual as Original practice only when it accompanies a justified exam-standard problem for an uncovered skill. Keep each figure next to its visible question; no decorative quota-filling.
- In chapter resources, report separate counts for official-paper-verified PYQs, third-party paper records, adapted items, sample-paper practice, publisher practice and original practice only where a documented gap and the exam-difficulty bar justify it. Include syllabus source/year, official paper/key links where actually checked, secondary locators, sources searched, exclusions and visual audit. State explicitly where the original official paper or final key was unavailable.
- Keep NEET content confined to Physics, Chemistry and Biology as present in the current NEET syllabus.

## 9. Final audit, navigation registration and PR

Check source alignment, syllabus coverage, every embedded video's permitted channel and Hindi language, video IDs for confirmed private/deleted/unavailable status, question wording, PYQ identity, answers, calculations, white-background scientific images, labels, links and KaTeX. Do not hold an eligible video candidate for missing runtime/educator/date metadata; keep unknown details unclaimed. Confirm the Board (30), General MCQ (25) and each applicable entrance bank (20) have exactly the required number of valid questions mechanically; audit entrance banks for provenance, difficulty, syllabus coverage and mandatory visual-source review. Re-parse and re-render every Biology Mermaid diagram, then inspect each rendered diagram for scientific correctness, readable labels, directionality and responsive fit. Run repository checks/build and prepare a focused PR.

- For every completed chapter, verify that its subject registry entry exists in `n0ct.config.mjs`, its DocCard appears in the subject-root `index.mdx`, and its overview link appears in the subject `syllabus.md` where applicable. Verify every generated sidebar link resolves and optional entries correspond to real files.
- If the requested deliverable remains partial or has unresolved required content/validation gaps, keep it unlisted and report the exact outstanding items. Do not add placeholder entries.
- Do not create chapter announcements or PWA Chapter Updates as part of this final audit. Do not audit, edit, expire or remove existing announcement entries as a side effect of chapter work. Notification work requires a separate explicit maintainer request under [Announcements and PWA notifications](07-validation-and-release.md#announcements-and-pwa-notifications).
- Keep blog posts in the Blog channel; do not use the chapter-announcement list for unrelated news.
- Report question counts, source coverage, outstanding gaps and actual check results. Never merge unless the maintainer explicitly asks.

### Mermaid diagram re-verification — mandatory

- Whenever Biology content is generated or refactored, recheck every Mermaid block in every Biology `.md`/`.mdx` page, not only the diagram that triggered the change.
- Run `npm run check:mermaid`. This must parse and render every discovered Mermaid block in real Chromium at desktop (1440 px) and mobile (390 px) widths; a syntax parse alone is not sufficient when rendering can fail. CI installs Playwright and Chromium for this check. The validator rejects missing SVG geometry, empty text-label bounds and horizontal overflow.
- Inspect the resulting site/build output for every changed diagram. Check labels, arrows, branches, loops, sequence direction, biological terminology and the claim represented by each relationship against NCERT and the applicable CHSE syllabus.
- Fix malformed fences, parser/render errors, clipped labels, unreadable nodes and scientifically incorrect relationships. Report the number of diagrams checked and any remaining blockers.

## 7. Presentation and visual preflight — mandatory

- Subject overview pages must be `index.mdx` and use N0ctane `DocGrid` + `DocCard` cards for the subject syllabus, subject Formula Sheet (when present), and only completed chapters that have passed validation and are registered in the sidebar.
- Use N0ctane `Callout` for notes, tips and syllabus-boundary warnings; do not use native `<Aside>` or `:::caution` in a page being refactored.
- Inspect every diagram visually. It must be accurate, correctly labelled, attributable when sourced, responsive and fully screen-fit without horizontal scrolling. Apply the same representation policy to Maths, Physics, Chemistry and Biology.
- Use a custom `ThemeSvg` only for simple graphs, plots, schematics, circuits, geometric sketches or flow diagrams whose complete geometry and scientific meaning can be verified. The canvas is transparent; remove white background shapes and fixed root background styles. All strokes/fills/accents use active `--n0ct-*` tokens, and all text uses theme-aware tokens such as `var(--n0ct-text-primary)` / `var(--n0ct-text-muted)` so labels switch from dark in light mode to light in dark mode. Verify both themes and contrast.
- For complex anatomy, biological structures/processes, dense plates, intricate apparatus or figures that are not safe to reconstruct exactly, use a faithful, attributed NCERT/official/scientific/traceable educational source image. Do not invent anatomical details or simplify a figure in a way that changes its claim. Preserve source backgrounds when they are part of the original image; do not force a white canvas onto ThemeSvg.
- Keep every changed image inside content width, preserve aspect ratio and normally below `70vh`; split it or choose a clearer source if labels become unreadable.
- Each existing subject Formula Sheet contains actual compressed formulas from every detailed chapter Formula Sheet available under that subject, and links each detailed sheet. Do not leave it as a hyperlink index.
