# 7. Validation and pull requests

## Content review

Before a PR, confirm:

- Only the requested chapter was edited, except for necessary shared infrastructure/sidebar registration.
- Academic source and exact `topics/<subject>/syllabus.md` were followed; root `SYLLABUS.md` was used for shared session/source/weightage context.
- Every mathematical expression uses valid single-dollar KaTeX delimiters; no raw TeX commands remain outside math.
- Chemical species/reactions use mhchem inside KaTeX.
- Formula sheets box only final formulas/results; setup, conditions, conventions, case labels and intermediate steps remain unboxed. Each boxed display result is preceded by `<!-- formula-result -->`, and the validator checks each marked result rather than every mathematical expression.
- Distinct formula variants/cases are separated by blank lines and are not crammed into one dense display.
- Derivations show reproducible steps and assumptions.
- Diagrams are scientifically/academically accurate, labelled, legible, use meaningful alt text and have visible source attribution/provenance. Premade Biology diagrams are preferred; a clear PNG is allowed. Do not use hand-drawn anatomical approximations.
- Every diagram/image is screen-fit at common viewport sizes, preserves aspect ratio, remains within content width and ordinarily fits within 70vh without horizontal scrolling. If labels are unreadable when scaled, split or replace the source.
- Subject overview pages use Starlight-N0ct DocGrid/DocCard; all cautions and syllabus warnings use N0ctane Callout rather than native Aside/Markdown callout syntax.
- JEE Main and JEE Advanced have received a documented graph/diagram-source audit; preserve real PYQ figures and include original, clearly labelled graphical Practice questions wherever the subject supports them.
- Each chapter has a distinct required rapid chapter recap under 30 minutes and a distinct required 60–90-minute full chapter one-shot. Optional slots are a focused 15–20-minute subtopic recap and a 120–150-minute extended one-shot. The actual runtime is shown on the right of each tab label in minutes. Missing required slots are reported as outstanding; duration bands and the source/teacher whitelist are never relaxed.
- Video titles, channels, teachers, language, accessibility and chapter scope are verified. Any unavailable duration tier or curriculum mismatch is disclosed, not hidden.
- Boards Questions begins with a section index, contains at least **30 distinct numbered written-response questions**, and supplies complete, checked worked answers in the established Markdown format. Use 2-, 3- and 5-mark styles; no MCQs or native Quiz blocks.
- General MCQ contains at least **25 distinct native Quiz blocks**, with stable unique IDs, keyed answers and explanations.
- Every applicable JEE Main page and JEE Advanced page contains at least **20 distinct questions**; every applicable NEET page also contains at least **20**.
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
- All four subject roots have their own `syllabus.md`; root `SYLLABUS.md` remains the shared source/session/weightage index.
- Maths/Physics/Chemistry root Formula Sheets contain actual compacted formulas from every currently available chapter sheet plus links to detailed references; they are not link-only indexes.
- PCM video choices were searched across both approved Next Toppers and PW networks; Biology choices prioritise PW and verified PW branches.
- Subject/chapter indexes, overview/notes pages and formula/rule sheets each have a focused, unique `tags` array of no more than 20 entries.
- Search tags identify individual heading concepts, named laws, formulas, reactions, definitions and methods; separate items are not combined into broad multi-topic tags.
- `integrations.tags.show` is false so internal search tags are not displayed as page chips.
- Question banks, derivations, diagrams/processes and resources do not receive these internal concept tags.

A page below its minimum is incomplete. Do not report it as finished or merge it as a completed question bank.

## Question-bank validation

The content validator counts numbered `Q01`, `Q02`, … written-response headings for Boards Questions and checks for a worked **Answer** or **Solution** in every question section; it does not count or require Quiz blocks on Board pages. Native `<Quiz>` quotas apply only to General MCQ, JEE Main, JEE Advanced and NEET. Every Quiz must have a unique stable ID, a keyed response, a post-submission explanation and a valid response syntax supported by the locked integration. Every interactive bank page with quizzes must have exactly one `QuizResults` after the final question. Any details/summary/disclosure use or legacy question wrapper in a question-bank page is a validation error.

A question whose source response cannot be represented faithfully remains a documented technical blocker; do not count it toward the page quota and do not weaken the validator to pass it.

## Draft versus finalized publication

- **Default state: draft/unpublished.** New chapters and chapter refactors remain unlisted until the maintainer explicitly instructs the agent to **finalize and publish** the content.
- While a chapter is a draft, do not add it to the subject-root index cards, the subject sidebar chapter registry in `n0ct.config.mjs`, or a public subject-syllabus overview link. Do not add a chapter announcement or PWA Chapter Updates entry.
- To keep an unlisted draft route associated with its subject topic and prevent the sidebar-topics integration from failing the build, put `topic: <subject-id>` in the frontmatter of **every page** in the draft chapter (for example, `topic: maths`). This field associates the route with the subject topic but does not list it in the topic's sidebar.
- A PR merge or deployment does not mean that the work is finalized or published. Preserve its unlisted/unannounced state after merge until the maintainer explicitly requests publication.
- Once explicitly instructed to finalize and publish, register the chapter in the subject index/sidebar and public syllabus links as appropriate, then create the chapter announcement and verify the PWA channel/manifest. Do not infer this instruction from a request to commit, open a PR, mark ready, or merge.

## Publication and notification channels

Keep the two public notification channels separate:

- **Chapter announcements:** Add an entry to `integrations.announcement.announcements` only after an explicit finalize-and-publish instruction. Use a stable, unique ID containing the actual publication date in `YYYY-MM-DD`, a concise subject-and-update message, and a link to the chapter. Set `endDate` to exactly **seven calendar days after the publication date**; longer durations are not allowed.
- **Expiry and stale cleanup:** At the start of every content-generation or content-refactor task, inspect the full announcement list. Use the current Asia/Kolkata date. An entry is expired when today's date is on or after its `endDate`; remove it, do not extend it. Correct any still-active entry with a duration longer than seven days to its original publication date plus seven days. Commit expiry cleanup separately (for example, `chore(announcements): expire stale chapter updates`) within the same task/PR.
- Keep the Starlight Announcement integration enabled with `displayMode: 'rotate'`. When multiple chapter announcements are active, the banner cycles through them; retain the rotate indicator so readers can navigate the active updates.
- **PWA Chapter Updates:** Keep `pwa.notifications.announcements` enabled and give the channel a clear sender label. The build-generated `n0ct-notifications.json` must contain the active chapter announcements and their chapter links. The Cloudflare Worker sends newly added entries to devices that have subscribed and enabled the Chapter Updates channel.
- **Blog:** Keep `pwa.notifications.blog` connected to the Blog RSS feed. Blog posts and other non-chapter news belong in the Blog channel; do not add blog posts, release notes or general project news to the chapter-announcement list.
- A visible announcement banner is public site content. A push notification is opt-in: the reader must have granted browser notification permission, subscribed to Web Push and enabled the relevant channel in PWA notification preferences. Never claim that every site visitor will receive a push.
- Before an explicitly requested publication, verify the announcement ID/date, its seven-day end date, its URL under the configured site base path, and both notification channels in the generated manifest. Confirm that the successful deployment workflow triggers the Worker. Do not generate a chapter notification for draft work.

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
