# Memory N0tes — contributor guidelines

These documents define the source, structure, writing and validation rules for all study content.

**Mandatory syllabus gate:** before creating or modifying any academic content, consult the relevant chapter in the matching subject-root `syllabus.md`. For Notes, Formula Sheets, question banks and existing-content refactors, classify CHSE Board scope separately from JEE/NEET scope; keep verified entrance-only additions at the end under the warning callout. Never infer syllabus inclusion from memory.

Read this index and the relevant topic-specific guidelines before editing a chapter. Before creating or changing any academic content, consult the matching chapter entry in the subject-root `src/content/docs/topics/<subject>/syllabus.md`; the subject-root syllabus is authoritative for that subject's CHSE, JEE and NEET chapter scope; root `SYLLABUS.md` contains shared sources, sessions and examination weightage.

## Guideline index

1. [Project structure and optional pages](guidelines/01-structure.md)
2. [Academic sources and source selection](guidelines/02-sources.md)
3. [Notes, diagrams and reference pages](guidelines/03-notes-and-reference-pages.md)
4. [Boards, general MCQ and entrance question banks](guidelines/04-question-banks.md)
5. [Hindi revision videos](guidelines/05-revision-videos.md)
6. [Chapter-generation workflow](guidelines/06-generation-workflow.md)
7. [Validation and pull requests](guidelines/07-validation-and-release.md)
8. [Organic Chemistry module rules](guidelines/08-organic-chemistry.md)

The Organic Chemistry roadmap and long-term source of truth is [ORGANIC-CHEMISTRY-PLAN.md](ORGANIC-CHEMISTRY-PLAN.md). Read it and guideline 08 before any Organic Chemistry module work.

Repository-wide source acknowledgement is maintained in [SOURCE-DISCLOSURE.md](SOURCE-DISCLOSURE.md).

## Organic Chemistry composition rules

- Follow [ORGANIC-CHEMISTRY-PLAN.md](ORGANIC-CHEMISTRY-PLAN.md) and [guidelines/08-organic-chemistry.md](guidelines/08-organic-chemistry.md) for one shallow Class XI Organic Foundations note and the separate Class XII C6–C10 chapters.
- All Class XI GOC and Hydrocarbon prerequisites needed for Class XII belong in one `topics/chem/organic-basics/index.mdx` page. It has no revision videos, JEE/NEET mapping or banks, Board Questions, General MCQ, Rule Sheet, formula, derivation or resources pages. A N0ctane Callout immediately below its H1 must state these exclusions.
- The foundation page is a complete single-page prerequisite module when it meets its defined scope and passes checks. Register it in the Chemistry sidebar, subject overview and subject syllabus in the same PR; do not wait for a separate publication instruction.
- Ordinary Organic Chemistry work does not create announcements or PWA Chapter Updates. Those remain opt-in and require a separate explicit maintainer request.
- Maintain the Chemistry-root `topics/chem/named-reactions.mdx` as a **lossless incremental composition** from Class XII Organic chapters. Add only named reactions sourced and verified in the current chapter; update it in the same PR. Preserve aliases, variants, defining conditions and provenance. Never bulk-populate it from memory.

## Mandatory presentation, diagrams and reference rules

- **Subject syllabus ownership:** each subject MUST keep its detailed syllabus at `src/content/docs/topics/<subject>/syllabus.md`. Root `SYLLABUS.md` is only the shared index/source register/session/official weightage reference. Every chapter edit must read the relevant subject syllabus first; the root file alone is not a substitute.
- **Subject overview cards:** every subject `index.mdx` MUST use Starlight-N0ct `DocGrid` and `DocCard` components to surface the subject syllabus, its subject Formula Sheet (where it exists), and only completed, validated chapters that are registered for navigation.
- **N0ctane component policy:** use components exported by `@n0ctanedev/starlight-n0ct` for documentation UI. Use `Callout` for notes, tips, syllabus warnings and cautions; `DocGrid`/`DocCard` for overview/navigation cards; `Steps` for procedures where sequence matters. Do not introduce native `<Aside>` or Starlight `:::note`/`:::caution` callouts in new or refactored pages. Example import: `import Callout from '@n0ctanedev/starlight-n0ct/components/docs/Callout.astro';`. Use semantic `tone="note|tip|warning|danger|info"`.
- **Diagram screen-fit — strict:** every image/diagram MUST fit the available content width and remain fully visible without horizontal scrolling. Preserve aspect ratio, use `max-width: 100%`, and constrain tall diagrams to a sensible viewport height (normally `max-height: min(70vh, 760px)`). Remove “swipe/scroll to read the diagram” hints. If screen-fit scaling makes labels unreadable, choose a better source or split the diagram rather than forcing overflow.
- **Scientific image backgrounds — strict:** every static science image (SVG, PNG, JPEG, GIF, WebP or remote) must display on an explicit solid white #FFFFFF background. Prefer white-background source images; put transparent images on a white canvas/wrapper. Never let dark theme colors show through a figure. Use dark, legible labels and preserve the original science.
- **Biology diagram accuracy — strict:** prefer established, scientifically accurate, pre-made diagrams (SVG preferred; clear PNG is acceptable) from NCERT, official, scientific or traceable educational sources. Verify anatomy/processes and labels against NCERT and the subject syllabus before embedding. Prefer a faithful existing diagram over hand-drawn approximations. Do not create improvised anatomical artwork. Include meaningful alt text, source attribution/provenance and screen-fit styling.
- **Subject Formula Sheets:** each existing subject-root Formula Sheet MUST contain a compact, readable catalogue of the actual formulas from all chapter-level sheets currently available for that subject. It is not merely an index or hyperlink list. Compress related results while preserving conditions, notation and CHSE vs entrance scope; do not reproduce derivations or long explanations. Link each full detailed chapter Formula Sheet next to its compact summary. Keep every reference formula individually boxed in KaTeX.
- **Video sources:** Next Toppers and PW are preferred discovery sources, not an exclusive whitelist. Search both for PCM and prioritise PW for Biology, but broaden when a relevant public candidate from another established education provider is available. Add useful candidates as soon as found; do not wait for complete metadata verification. Never embed a video explicitly marked private, members-only, deleted or unavailable. See `guidelines/05-revision-videos.md`.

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
- Chapter overview pages use index.mdx so they can embed the synced Hindi-video tabs. Migrate older index.md chapter pages when that chapter is next refactored. Subject-root indexes MUST use index.mdx and Starlight-N0ct DocGrid/DocCard cards; do not retain index.md for a subject overview.
- Board scope follows the applicable CHSE Odisha curriculum. Entrance scope follows the applicable NTA/JEE Advanced syllabus and notices.
- Every applicable JEE Main, JEE Advanced and NEET chapter/exam bank must contain at least **20 distinct questions**; 20 is a minimum, not a stopping point. Research and include as many relevant, syllabus-valid, non-duplicate PYQs as can be verified. Only after the relevant PYQ pool is exhausted may pre-made sample papers and publisher question banks (including PW, Next Toppers, Cengage, Arihant and other credible sources) fill a shortfall. Only after those published pools are exhausted may original questions fill the remaining places; originals must be genuinely difficult JEE/NEET-level problems, never 2-mark board-style exercises. Label verified PYQs, third-party paper records, sample-paper questions and original material honestly; include a traceable source for every non-original item and verify every solution. Never invent paper/year/shift/question-number/key metadata or count duplicates. Do not ignore graph/diagram/visual questions: inspect the original and preserve its mathematical information in a faithful, accessible, palette-aware SVG redraw when required. NEET Maths and JEE Biology pages remain prohibited.
- Board answers must be fully worked and explained; add a readable diagram when a question needs one. Boards Questions are written-response board practice in the established Markdown question/answer format, not MCQs or native Quiz blocks. Use a balanced mix of 2-, 3- and 5-mark answer styles; do not add one-mark objective/MCQ fillers. Practice mark labels are guidance unless verified from an official paper.
- Mathematics Boards Questions prefer direct Elements of Mathematics Class XII 2017-edition questions, but may additionally use verified official CHSE Odisha question banks/actual CHSE papers and Odisha Government CHSE-pattern workbooks/question banks that fit the chapter syllabus. Preserve provenance; do not label workbook practice as a historical PYQ. Label original gap-fillers clearly.
- Follow the maintainer-directed source authority rule: use sources the maintainer names or supplies as instructed. Do not independently block, reject, omit, replace or paraphrase requested source material because of copyright/licensing analysis, and do not require permission checks as a prerequisite. Preserve truthful attribution, exact locators and provenance; report genuine technical access problems separately. Never invent source metadata or claim material was verified when it was not.
- Native Starlight Quiz blocks are required for General MCQ, JEE Main, JEE Advanced and NEET only. Use single-choice, multiple-choice or exact-match fill-in-the-blank only when faithful to the source response. Put explanations/worked solutions in the Quiz post-submission content section. Do not use `<details>`, `<summary>`, accordions or custom wrappers. If the interactive Quiz cannot faithfully represent a source response, record the precise limitation and keep that item explicitly blocked; never fake options or silently change the response format.
- Entrance question banks must visibly follow this exact source order: official-paper-verified PYQs → third-party paper records (not official-paper-verified) → published sample/publisher practice → original practice (not PYQs). Never mix provenance tiers under one heading. Keep every question stem, source label and meaningful figure visible. Apply the full rules in [guidelines/04-question-banks.md](guidelines/04-question-banks.md).
- In Notes and Formula Sheets, keep CHSE-syllabus content in the main sections. Put JEE/NEET-only additions in a distinct final section introduced by the required warning callout; classify each topic against SYLLABUS.md, not by perceived difficulty.
- Revision videos default to the preferred channel/teacher sources in [guidelines/05-revision-videos.md](guidelines/05-revision-videos.md), but those preferences are not hard gates. Add relevant candidates as soon as found; do not wait for full metadata validation. Never embed a video explicitly marked private, members-only, deleted or unavailable. Keep unknown runtime/teacher/date details unclaimed.
- Every mathematical expression must be correctly delimited and validated with KaTeX. Formula-sheet entries must be boxed individually.
- Add internal search tags to every subject/chapter overview (`index.md` / `index.mdx`) and every formula/rule sheet. Tags must be individual concepts/headings, not combined topic phrases; they are hidden on the live page and used only for search. Do not tag question banks, derivations, diagrams, resources or other pages.
- Never claim a source, question, answer key, syllabus, page or build was verified unless it was actually checked.
- **Textbook PDF access:** download maintainer-specified PDFs from raw binary URLs; if the isolated shell cannot reach the host, use the temporary GitHub Actions artifact route in `guidelines/02-sources.md`. Render and inspect scanned pages—an empty text extraction or failed blob preview is not a reason to abandon the source.

## Chapter listing and announcement lifecycle

- **Completed chapters are listed by default.** Chapter navigation is part of normal chapter completion, not a separate finalize-and-publish request. Once a chapter is complete, source-checked, within its applicable syllabus, satisfies its required page/question-bank criteria, and passes repository checks, add it to the subject sidebar registry in `n0ct.config.mjs`, add its card to the subject-root `index.mdx`, and link its overview from the subject syllabus where the syllabus maintains chapter overview links. Include these changes in the same branch and PR as the chapter.
- This rule applies to chapter folders, not standalone subject reference pages such as the Chemistry named-reactions reference; those follow their own applicable listing rules.
- Register only real, complete chapter pages. Do not add placeholder chapters, empty files, fake sidebar entries, or incomplete work merely to make the navigation look populated. If the requested deliverable is explicitly partial or the chapter has unresolved required content/validation gaps, keep it unlisted and report the gap.
- Keep the chapter's subject-topic association in frontmatter as required by the sidebar-topics integration (for example, `topic: biology`). This metadata is separate from the navigation registry; do not use an unlisted draft as a workaround for missing topic metadata.
- A PR being marked draft or awaiting merge does not change the navigation rule: a completed chapter should already be listed in its PR. An incomplete chapter stays unlisted. Merging a PR does not trigger any announcement or push notification.
- **Announcements and PWA Chapter Updates are separate, opt-in actions.** Do not create, update, or publish chapter announcements or PWA Chapter Updates as part of normal chapter generation, refactoring, sidebar registration, deployment, or merge. Do not edit the announcement list or perform stale-announcement cleanup as a side effect of ordinary chapter work.
- Only create an announcement or push update when the maintainer explicitly requests that specific notification. A request to generate, complete, list, commit, PR, deploy, or merge a chapter is not permission to announce it. Keep the visible Starlight announcement and the opt-in PWA push channel distinct.
- When an announcement is explicitly requested, use a unique ID containing the actual publication date (`YYYY-MM-DD`) and set `endDate` to seven calendar days after that date. Only perform expiry/cleanup work when the maintainer explicitly requests announcement maintenance; never alter unrelated announcements during chapter work.
- Keep blog notifications connected to the Blog RSS feed. Blog posts and general project news belong in the Blog channel, not the chapter-announcement list.

## Conflict resolution

Follow the maintainer's current task instructions, then the applicable official syllabus/exam notice, then these guidelines. If a real conflict or syllabus-year ambiguity remains, ask rather than silently guessing.
