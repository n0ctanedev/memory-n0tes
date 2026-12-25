# 7. Validation and pull requests

## Content review

Before a PR, confirm:

- Only the requested chapter was edited, except for necessary shared infrastructure/sidebar registration.
- Academic source and exact `topics/<subject>/syllabus.md` were followed; root `SYLLABUS.md` was used for shared session/source/weightage context.
- Maintainer-specified textbook PDFs were downloaded as binary files and inspected from page images; edition/ISBN, contents, chapter boundary, exercise wording and both printed/PDF page numbers were checked. An empty text extraction or failed blob preview was not treated as proof of source inaccessibility.
- Every mathematical expression uses valid single-dollar KaTeX delimiters; no raw TeX commands remain outside math.
- Chemical species/reactions use mhchem inside KaTeX.
- Formula sheets box only final formulas/results; setup, conditions, conventions, case labels and intermediate steps remain unboxed. Each boxed display result is preceded by `{/* formula-result */}` in MDX or `<!-- formula-result -->` in Markdown; the validator checks marked results rather than every mathematical expression.
- Distinct formula variants/cases are separated by blank lines and are not crammed into one dense display.
- Derivations show reproducible steps and assumptions.
- Diagrams are scientifically/academically accurate, labelled, legible, use meaningful alt text and have visible source attribution/provenance. Premade Biology diagrams are preferred; a clear PNG is allowed. Do not use hand-drawn anatomical approximations.
- Every Biology Mermaid block is parsed and rendered in real Chromium by `npm run check:mermaid` at desktop (1440 px) and mobile (390 px) widths; all Biology Markdown/MDX pages are included in the scan. The check confirms non-empty SVG/text geometry and no horizontal overflow. Each changed diagram also receives a visual and scientific review for correct relationships, arrows, sequence, labels and responsive fit.
- Every diagram/image is screen-fit at common viewport sizes, preserves aspect ratio, remains within content width and ordinarily fits within 70vh without horizontal scrolling. If labels are unreadable when scaled, split or replace the source.
- Subject overview pages use Starlight-N0ct DocGrid/DocCard; all cautions and syllabus warnings use N0ctane Callout rather than native Aside/Markdown callout syntax.
- JEE Main and JEE Advanced have received a documented graph/diagram-source audit; preserve real PYQ figures and include original, clearly labelled graphical Practice questions wherever the subject supports them.
- Each chapter should search for distinct Quick Revision and Chapter One-Shot candidates; Focused Revision and Extended Chapter One-Shot are optional. Under-30-minute, 15–20-minute and 120–150-minute bands are preferences, not hard gates. For every slot, search official PW channels first and the official Next Toppers - 12th Science channel second. No other channels are permitted. Spoken instruction must be Hindi; English technical terms are acceptable, but English-medium narration is not. Verify channel family and language before embedding. Add eligible public candidates without waiting for full metadata; keep unknown duration, educator, publication date and coverage details unclaimed. Never embed a video explicitly marked private, members-only, deleted or unavailable.
- Record the public video title, channel, educator, language, runtime and chapter scope to the extent those details are available. A public YouTube result or channel post is sufficient to add a useful candidate; a fetch/preview error does not prove that a video is private. Do not invent missing metadata.
- Boards Questions begins with a section index, contains **exactly 30 distinct numbered written-response questions**, and supplies complete, checked worked answers in the established Markdown format. Use 2-, 3- and 5-mark styles; no MCQs or native Quiz blocks.
- Maths Board source priority was followed: Elements textbook first, then verified official CHSE question banks/actual CHSE papers, then Odisha Government CHSE-pattern workbooks/question banks, and clearly labelled original practice only for a documented remaining gap. Each item has verified provenance and CHSE M1 scope.
- General MCQ contains **exactly 25 distinct native Quiz blocks**, with stable unique IDs, keyed answers and explanations.
- Every applicable JEE Main, JEE Advanced and NEET page contains **exactly 20 distinct questions**; no applicable entrance page may contain more or fewer.
- Each question bank covers the full applicable syllabus, with varied question types and a progressive spread of difficulty.
- CHSE PYQs are not confused with probable/sample questions; PYQ year/paper/shift and official answer record are verified.
- Entrance PYQs carry the correct year/paper/session and worked explanations.
- Every entrance bank uses separate, ordered source tiers: Official-paper-verified PYQs → Third-party paper records (not official-paper-verified) → Published sample/publisher practice → Original practice (not PYQs). Empty tiers are omitted; official and third-party records are never mixed under one generic PYQ heading.
- Every non-original question has an accurate, visible provenance label and a question-level source locator. The resources ledger distinguishes official paper verification from official final-key verification and reports counts for each source tier.
- Native Starlight Quiz blocks are required only for General MCQ, JEE Main, JEE Advanced and NEET; those quotas count valid Quiz blocks only. Boards Questions are excluded and use numbered written-response Markdown with worked answers. No question-bank page may put question, answer or explanation content in `<details>`, `<summary>`, an accordion or a legacy custom wrapper.
- Numeric and other unsupported response formats preserve the actual paper response type; no artificial options are added. Shared stems and linked subparts remain together and count once.
- A visual-source audit is documented. Relevant source diagrams and graph-dependent questions are retained faithfully; figures are visible beside the questions they support and use accessible, palette-aware assets where appropriate.
- General MCQ and entrance pages use native Quiz components without parallel quiz UI.
- No duplicate variants, fabricated provenance, unsupported filler, empty sections or placeholder files were added.
- Every internal link, sidebar entry, image reference and video embed resolves.
- Every completed chapter is present in the subject sidebar registry, the subject overview DocGrid/DocCard list and the subject syllabus overview links where applicable; incomplete chapters are not registered.
- Ordinary chapter work has not added or modified chapter announcements or PWA Chapter Updates entries.
- All four subject roots have their own `syllabus.md`; root `SYLLABUS.md` remains the shared source/session/weightage index.
- Maths/Physics/Chemistry root Formula Sheets contain actual compacted formulas from every currently available chapter sheet plus links to detailed references; they are not link-only indexes.
- Physics/PCM Quick Revision prefers Next Toppers; a suitable Chapter One-Shot may come from Next Toppers, PW or Science and Fun. PW Hindi Medium and PW UP Board branches are excluded. Spoken instruction must be Hindi. See [guidelines/05-revision-videos.md](05-revision-videos.md).
- Subject/chapter indexes, overview/notes pages and formula/rule sheets each have a focused, unique `tags` array of no more than 20 entries.
- Search tags identify individual heading concepts, named laws, formulas, reactions, definitions and methods; separate items are not combined into broad multi-topic tags.
- `integrations.tags.show` is false so internal search tags are not displayed as page chips.
- Question banks, derivations, diagrams/processes and resources do not receive these internal concept tags.

A bank below or above its exact count is incomplete. Do not report it as finished or merge it as a completed question bank. Exact quotas are CI-enforced for every applicable page.

## Question-bank validation

The content validator counts exact `### <number> - <concise question summary>` written-response headings for Boards Questions and checks for a worked **Answer** or **Solution** in every question section; it does not count or require Quiz blocks on Board pages. Native `<Quiz>` quotas apply only to General MCQ, JEE Main, JEE Advanced and NEET. Every Quiz must have a unique stable ID, a keyed response, a post-submission explanation and a valid response syntax supported by the locked integration. Every interactive bank page with quizzes must have exactly one `QuizResults` after the final question. Any details/summary/disclosure use or legacy question wrapper in a question-bank page is a validation error.

A question whose source response cannot be represented faithfully remains a documented technical blocker; do not count it toward the page quota and do not weaken the validator to pass it. Validate exact counts (not minimums) and the provenance tier sequence; after the final selected item reaches the quota, no lower-tier item may appear in that bank.

## Organic Foundations — Class XI single-page exception

The combined Class XI Organic Foundations module is intentionally complete as one shallow note; it is not a full Class XI course and has no question-bank or video requirements.

- Its folder contains only `organic-basics/index.mdx`.
- The N0ctane Callout must immediately follow the H1 and state that the page is a shallow Class XII prerequisite refresher with no revision videos and no JEE Main/JEE Advanced/NEET coverage, extensions or question banks.
- It must contain only the GOC/Hydrocarbon concepts needed to understand Class XII C6–C10; do not add full purification/elemental-analysis content or deep Class XI syllabus coverage.
- Do not expect Board Questions, General MCQ, JEE Main, JEE Advanced, NEET, Rule Sheet, formula, derivation or resources pages for this module.
- Once the single page passes content and repository validation, list it in Chemistry navigation as a completed module. Do not create announcements or PWA notifications without a separate explicit request.

## Chapter navigation registration

- **Completed chapters are listed by default.** Navigation is part of chapter completion. Once required chapter content, source/syllabus review, question-bank quotas and repository checks are complete, register the chapter in the subject's `subjectTopic` chapter list in `n0ct.config.mjs`.
- In the same branch/PR, add a DocCard to the subject-root `index.mdx` and add/update the chapter overview link in the subject-root `syllabus.md` where overview paths are maintained. Verify all sidebar and index links resolve.
- The chapter helper conditionally creates entries for optional pages. Only register real chapters and do not create empty/placeholder files to produce navigation entries.
- If the maintainer explicitly requests partial work, or required content/validation remains incomplete, keep it unlisted and document the gap. A complete chapter should not be left unlisted merely because its PR is marked draft or has not yet merged.
- Keep subject-topic frontmatter association metadata as required by the integration. It is distinct from the subject sidebar registry.
- Merging or deploying a chapter with its navigation registration does not imply or trigger an announcement or push notification.

## Announcements and PWA notifications

These channels are separate from chapter navigation and are **opt-in only**.

- **No default chapter announcements:** ordinary chapter generation, refactoring, subject-index/sidebar registration, PR creation, merge and deployment must not create or publish an entry in `integrations.announcement.announcements`.
- **No default PWA Chapter Updates:** do not add or publish PWA Chapter Updates entries, modify the generated notification manifest, or change notification settings as part of ordinary chapter work.
- Do not inspect, expire, shorten, remove or otherwise clean up existing announcement entries during ordinary chapter tasks. Leave notification configuration and existing announcements untouched unless the maintainer explicitly requests announcement maintenance.
- Only create a visible chapter announcement or PWA push update when the maintainer explicitly requests that specific channel. A request to create, complete, list, commit, PR, deploy or merge a chapter is not permission to announce it.
- When an announcement is explicitly requested, use a unique ID containing the actual publication date (`YYYY-MM-DD`), a concise subject/update message and a correct chapter link. Set `endDate` to exactly seven calendar days after the publication date. Do not alter unrelated announcements.
- When announcement expiry/cleanup is explicitly requested, use the current Asia/Kolkata date and remove entries whose `endDate` has been reached/passed; do not silently extend them. Do not perform this cleanup as part of a normal content task.
- Keep the Starlight Announcement integration and PWA notification infrastructure configured as the maintainer has set it; do not disable the integrations merely because no chapter announcement is being created.
- Keep `pwa.notifications.blog` connected to the Blog RSS feed. Blog posts and general project news belong in the Blog channel, not the chapter-announcement list.
- A banner announcement is public site content. A push notification is opt-in and requires browser notification permission, a Web Push subscription and the user's enabled channel preference. Never claim every site visitor receives a push.

## Scientific diagram rendering — mandatory

- A custom themed `ThemeSvg` MUST have a transparent canvas: no white/background rectangle, no fixed root background style and no opaque wrapper added solely to create a white canvas.
- Use active N0ctane `--n0ct-*` tokens for fills, strokes, axes, arrows and annotations. Text must use `--n0ct-text-primary` / `--n0ct-text-muted` or the documented semantic equivalents, never fixed black/white; verify dark text in light mode and light text in dark mode, with sufficient contrast.
- Apply the complexity decision consistently across all subjects: simple, verifiable STEM graphs/schematics may be custom ThemeSvg; complex anatomy, biological processes, dense source-specific diagrams or any figure that cannot be reproduced accurately must use a faithful NCERT/official/scientific/traceable educational source image. Do not improvise anatomy.
- Sourced static figures retain their original appearance and background where required. White backgrounds are valid for source scans/photos; do not apply the transparent-canvas rule to sourced images.
- Every figure must preserve its scientific details, attribution/provenance, accessible title/description or alt text, aspect ratio and responsive screen-fit.

## YouTube availability — mandatory

- Private, members-only, deleted, removed or explicitly unavailable videos must never be embedded.
- Add useful candidates without waiting for full metadata validation. A public YouTube result or public channel post is sufficient to proceed; unknown credits/runtime must remain unknown, not guessed.
- A fetch/preview error by itself does not prove that a video is private. Do not label it private without evidence. When public availability is uncertain and no public listing supports it, choose another candidate.
- The mandatory channel whitelist is official PW channels first, then official Next Toppers - 12th Science only as fallback. Every embedded lecture must be Hindi-language in its spoken instruction. Do not embed videos from other channels or English-medium videos; leave the slot unfilled when no eligible public candidate exists.

## Automated checks

Run:

~~~sh
npm run check
npm run build
~~~

The content and KaTeX checks are included in npm run check. Do not claim checks passed unless their exit status confirms success. Fix failures caused by the change. If unrelated pre-existing issues block validation, report the exact failure and do not claim a clean build.

## Pull-request scope

- Use a focused branch and clear PR title/summary.
- Keep guideline/structure changes separate from chapter refactors.
- Do not mix unrelated chapters or opportunistic formatting changes into a chapter PR.
- Include scope, total question counts per page, PYQ/probable/practice split, source types, assets, validation performed and outstanding gaps in the PR body.
- Never merge unless the maintainer explicitly requests it.
