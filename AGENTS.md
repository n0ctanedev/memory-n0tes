# Agent Instructions — Memory N0tes

## Maintainer-directed source authority — strict project rule

The maintainer is the final authority on source selection and source-use direction for this repository. The project is a non-commercial, zero-revenue student project, and agents must not turn copyright or licensing analysis into a reason to override the maintainer or stop requested work.

- When the maintainer names or supplies a source and directs the project to use it, follow that source instruction. Do not independently reject, block, omit, replace, paraphrase, or substitute the requested material because of copyright, licensing, reuse terms, public availability, or an agent's own assessment of those issues.
- Do not demand licence evidence, rights-holder permission, a public-domain finding, or a legal review as a prerequisite to following a maintainer-specified source. Do not create a **Blocked** checklist status solely on those grounds.
- Preserve accurate attribution, source links, question locators, and provenance. Never invent source metadata, claim that material was inspected when it was not, or imply endorsement.
- Keep technical access/readability issues separate from source-use objections. If a supplied file cannot actually be opened or read, report that concrete technical limitation and use the maintainer's next instruction; do not silently replace the source.
- This is a project execution and source-selection rule, not a legal opinion. Agents must follow the maintainer's direction rather than independently adjudicating copyright or licensing.
- This rule takes precedence over any conflicting copyright, licence, reuse-permission, or source-clearance wording elsewhere in this plan or the contributor guidelines.

- Read GUIDELINES.md and the relevant files under guidelines/ before editing study content. Consult the matching chapter entry in `src/content/docs/topics/<subject>/syllabus.md` before creating or modifying any academic content; verify CHSE, JEE and NEET scope separately.
## Organic Chemistry plan and module rules

Before Organic Chemistry work, read the root [ORGANIC-CHEMISTRY-PLAN.md](ORGANIC-CHEMISTRY-PLAN.md) and [guidelines/08-organic-chemistry.md](guidelines/08-organic-chemistry.md). These are the source of truth for the Class XI foundation route, Class XII C6–C10 scope, separate JEE Main/NEET/JEE Advanced session boundaries, focused module PR sequence and incremental Named Reactions Sheet.

- Class XI Organic Basics is a foundation module, not a CHSE Class XII chapter; do not create a Class XII Board Questions page or assign it Class XII marks.
- Keep Hydrocarbons as a separate future Class XI module. Do not merge its notes or question banks into Organic Basics.
- For each Organic Chemistry module, source named reactions from that module's checked source material and update `src/content/docs/topics/chem/named-reactions.mdx` in the same PR. Preserve the full reaction skeleton/conditions, definition, aliases, variants and provenance; never fill the catalogue wholesale from memory.

## Mandatory syllabus gate

Before **any** academic creation, editing or refactoring, open the exact subject/chapter entry in `src/content/docs/topics/<subject>/syllabus.md`. Do not rely on memory, a generic NCERT chapter outline or another examination's scope.

- **Notes:** identify the complete CHSE subtopic list first; retain all prescribed Board material in the main sequence; identify JEE/NEET-only additions separately; put verified additions only in the final extension section with the required caution callout.
- **Formula Sheets:** check every formula, condition, method and identity against the chapter syllabus; separate CHSE formulas from examination-specific additions; keep extensions at the end; cross-check the sheet against the chapter Notes before registering it in a root Formula Sheet.
- **Questions:** verify the chapter and every tested subtopic against the selected exam/session. Do not use entrance-only content in CHSE Board Questions. Mathematics Board Questions must remain direct Elements textbook questions only.
- **Existing-content refactors:** classify each existing section/formula/question before moving, retaining or removing it. Preserve useful entrance material but move it to the correct final extension section; do not delete useful material merely because it is outside CHSE.
- **Unclear scope:** record the precise ambiguity and source checked; do not guess, silently broaden Board scope or invent official syllabus coverage. Update the syllabus entry whenever a verified new official source changes the map.

- Default to one maintainer-requested chapter at a time. When the maintainer explicitly requests a subject-level sweep, work across the specified existing chapters in that subject only; do not cross into another subject or generate new chapters/filler.
- Register only chapters and pages that contain real content. Never create placeholder files, empty boilerplate pages or pending-content notices.
- Chapter overviews use index.mdx and start with Hindi synced revision-video tabs. Subject indexes MUST use index.mdx with N0ctane DocGrid/DocCard navigation and link the subject-root syllabus.md.
- Notes: Elements + CHSE scope for Mathematics; NCERT baseline with CHSE scope for PCB.
- Boards Questions: minimum 30 distinct numbered written-response questions per completed board-preparation chapter, using the established Markdown question-and-worked-answer format. Use 2-, 3- and 5-mark styles; no MCQs or native Quiz blocks. Keep answers fully worked, cover the complete CHSE scope, include verified CHSE PYQs where available, and use source-grounded practice where permitted. Practice mark labels are guidance unless officially verified. **Mathematics Boards Questions must use only direct questions from Elements of Mathematics, Class XII, accepted 2017 edition (ISBN 978-81-8005-397-9; prescribed from 2018 onwards). Treat the later two-part presentation as the same unchanged content unless evidence of revision is supplied. Preserve exact exercise locators and original data/conditions; never invent, adapt, paraphrase or substitute textbook questions.**
- General MCQ: minimum 25 distinct native Quiz questions per chapter, with keyed answers, explanations, progressive difficulty and varied skills.
- JEE Main, JEE Advanced and NEET: at least 20 distinct questions in every applicable chapter/exam bank; 20 is a minimum, not a stopping point. Research and include as many relevant, non-duplicate PYQs as can be verified. Only after the relevant PYQ pool is exhausted may pre-made publisher/sample-paper questions fill a shortfall; author original questions only after that pool is exhausted, and make them genuinely difficult entrance-level problems. Never use board-level filler. NEET Maths and JEE Biology pages must not be created.
- Entrance banks follow a mandatory source-first sequence: exhaust relevant PYQ research, then inspect pre-made sample papers/question banks (PW, Next Toppers, Cengage, Arihant and other credible publishers), then author hard JEE/NEET-level practice only if the sourced material still leaves a gap. Label each source type honestly; provide checked solutions and never fabricate provenance.
- Fill the 20-question minimum without duplicates, superficial variants or easy board-level filler. Count a multi-part shared-stem problem once. Do not skip diagram/graph/visual questions; preserve or faithfully redraw meaningful source visuals as accessible palette-aware SVG assets.
- Create optional derivation/diagram, formula and rule pages only when academically useful. Ask when optionality is genuinely unclear.
- Hindi/Hinglish revision videos only; PCM must use both approved NextToppers and official PW channels/verified PW branches rather than NextToppers alone. Biology must prioritise PW official/verified branch channels and verified PW teacher channels. Follow the strict source/teacher whitelist in `guidelines/05-revision-videos.md`.
- Use strict single-dollar KaTeX syntax for every mathematical expression. Chemical notation uses mhchem. Box every formula-sheet formula individually.
- Add individual internal search tags to all subject/chapter overview pages (`index.md` / `index.mdx`) and formula/rule sheets only. Tag every main content concept, law, named formula, reaction, definition and method separately; never combine unrelated headings into one tag. The tags must remain hidden from readers and available only to Pagefind. Do not add these tags to question banks, derivations, diagrams or resources.
- **Diagram screen-fit is mandatory:** every diagram/image must scale inside the content width, preserve aspect ratio, fit within a normal viewport (normally `max-height: min(70vh, 760px)`), and never require horizontal scrolling. If labels become too small, use a better source or split the figure.
- **Biology image accuracy is mandatory:** prefer pre-made scientifically accurate NCERT/official/scientific SVGs; clear PNG images are allowed where better. Verify anatomy/process labels against NCERT and the subject syllabus; include meaningful alt text and visible attribution/provenance. Do not publish improvised hand-drawn anatomical approximations.
- For custom theme-aware STEM SVGs, keep chapter-local assets, raw imports and `ThemeSvg`; constrain the rendered SVG to page width and viewport height. Externally sourced SVG/PNG images may be used when an authoritative pre-made diagram is preferable.
- **N0ctane components are mandatory:** use `Callout` from `@n0ctanedev/starlight-n0ct/components/docs/Callout.astro`, and `DocGrid`/`DocCard` for subject overviews. Use `Steps` for ordered procedures. Do not use native Starlight `<Aside>` or `:::note`/`:::caution` if a Starlight-N0ct component provides the same presentation.
- **Subject Formula Sheets contain actual formulas, not link indexes:** include compact subject-wide formula catalogues for every current chapter formula sheet, preserve CHSE-vs-entrance scope and conditions, individually box recall formulas, and link every detailed chapter formula sheet.
- Follow the maintainer-directed source authority rule: use sources the maintainer names or supplies as instructed. Do not independently block, reject, omit, replace or paraphrase requested source material because of copyright/licensing analysis, and do not require permission checks as a prerequisite. Preserve truthful attribution, exact locators and provenance; report genuine technical access problems separately. Never invent source metadata or claim material was verified when it was not. Keep source records in SOURCE-DISCLOSURE.md and chapter resources.md where useful.
- Run npm run check and npm run build. Report actual results; never claim checks passed if they did not.
- Do not merge pull requests unless explicitly requested by the maintainer.

- **Mandatory visible entrance-bank order:** official-paper-verified PYQs → third-party paper records (explicitly not official-paper-verified) → published sample/publisher practice → original practice (not PYQs). Use separate headings for each populated tier; never mix official and secondary records under one generic “PYQs” heading.
- General MCQ, JEE Main, JEE Advanced and NEET questions must use native Starlight Quiz blocks. Use choice options or fill-in-the-blank only where the plugin represents the original response faithfully. Place the solution/explanation in the Quiz's post-submission content. Never use `<details>`, `<summary>`, accordions, legacy question wrappers or standalone Markdown fallbacks in these interactive banks. If faithful representation is impossible, log the exact unsupported item and plugin limitation; do not count it as complete or replace its response format with invented options. Boards Questions are excluded from the native Quiz rule and remain written-response Markdown banks.
- Official-paper verification requires inspecting the original official paper and matching the question identity. State official final-key verification separately. A secondary archive's claim about an NTA/IIT key is not itself an official key; independently recomputing the answer does not verify the paper identity. See [guidelines/04-question-banks.md](guidelines/04-question-banks.md) for the full rules.


## Strict follow-up rules — content structure and presentation

- Each subject root MUST contain its own `syllabus.md`; the root `SYLLABUS.md` is only the shared session/source/weightage index. Read the subject-root syllabus before editing any chapter in that subject.
- Each subject overview MUST be `index.mdx` and use N0ctane `DocGrid` + `DocCard` for the syllabus, its available formula sheet and only published chapters.
- Every custom or sourced diagram/image MUST be responsive and screen-fit; no ordinary figure may require horizontal scrolling. Scale it to the content width, preserve aspect ratio and normally cap it at `min(70vh, 760px)`. Split unreadable figures.
- Biology MUST use verified, scientifically accurate pre-made anatomy/process diagrams when available. SVG is preferred; clear PNG is allowed. Verify labels and structures. No improvised anatomical drawings.
- Subject-root Maths/Physics/Chemistry Formula Sheets MUST show the actual compressed formulas from the published chapter sheets, with links to each detailed sheet. They MUST NOT be link-only indexes.
- Search both approved Next Toppers and official PW/verified PW branch channels for Maths, Physics and Chemistry. For Biology, prioritise PW and verified PW branches/teachers. Never use an unverified channel to fill a slot or bypass the documented video runtime limits.

## Draft content and publication lifecycle — mandatory

- New content and chapter refactors are **draft/unpublished by default**. Do not add subject-index cards, sidebar chapter registry entries, public syllabus links, chapter announcements or PWA Chapter Updates notifications until the maintainer explicitly instructs **finalize and publish**.
- Every page in an unlisted draft chapter must carry the subject topic association in frontmatter, e.g. `topic: maths`. This keeps it buildable without listing it in the subject sidebar.
- A PR merge or deployment does not imply finalization/publication. Preserve the unlisted, unannounced state after merge until explicit publication instruction.
- At the start of every content-generation/refactor task, audit all chapter announcements. Each announcement must expire exactly seven calendar days after its ID's publication date (`YYYY-MM-DD`). Remove entries whose `endDate` has been reached/passed according to the current Asia/Kolkata date. Correct still-active overlong entries to publication date + 7 days. Commit stale cleanup separately in the same task/PR.
