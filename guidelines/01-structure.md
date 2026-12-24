# 1. Project and chapter structure

## Subject structure

Study content lives under src/content/docs/topics/<subject>/.

Subject identifiers are maths, phys, chem and biology. Every subject MUST contain:
- `topics/<subject>/index.mdx`: subject overview using Starlight-N0ct `DocGrid` and `DocCard` components. Show the subject syllabus, available subject Formula Sheet (if one exists), and only completed, validated chapter cards registered in the sidebar.
- `topics/<subject>/syllabus.md`: authoritative detailed chapter and subtopic map for that subject. This is the mandatory syllabus gate for every chapter edit.
- `topics/<subject>/formula-sheet.md`: compact subject-wide formula catalogue for subjects with existing chapter formula sheets.

The root `SYLLABUS.md` is the central index, shared source/session register and official examination-weightage reference; it is not the detailed subject syllabus.

Chemistry also has a subject-level incremental reference at `topics/chem/named-reactions.mdx`. It is maintained from chapter-sourced named reactions under `ORGANIC-CHEMISTRY-PLAN.md`; it is not a formula sheet or a substitute for chapter notes. While it remains draft/unpublished, keep it unlisted.

The Class XI Organic Foundations are a specific exception to the normal multi-page chapter architecture: all GOC and Hydrocarbon prerequisites needed for Class XII live in one shallow `topics/chem/organic-basics/index.mdx` page. Do not create separate Hydrocarbons, video, entrance-bank, Board, MCQ, Rule Sheet, formula, derivation or resources pages for this foundation note. It begins with the required N0ctane Callout. Once this single-page module is complete and validated, list it as a completed Chemistry learning module in the subject navigation; no announcement or PWA update is implied.

## Chapter files

A chapter lives at topics/<subject>/<chapter-slug>/. Keep these filenames:

| File | Purpose | Requirement |
|---|---|---|
| index.mdx | Chapter overview and notes, including synced Hindi revision-video tabs | Required |
| general-mcq.mdx | Sectioned general MCQ bank | Required |
| boards-questions.md | CHSE PYQs and CHSE-pattern probable questions, with worked answers | Required for a completed board-preparation chapter |
| derivations.md | Full derivations and standard results | PCM, when appropriate |
| diagrams-and-processes.md | Biology diagrams and processes | Biology, when appropriate |
| jee-mains.mdx | JEE Main question bank | Maths, Physics and Chemistry chapters in the current JEE syllabus |
| jee-advanced.mdx | JEE Advanced question bank | Maths, Physics and Chemistry chapters in the current JEE Advanced syllabus |
| neet.mdx | NEET question bank | Physics, Chemistry and Biology chapters in the current NEET syllabus |
| formula-sheet.md | Formula/identity reference | Optional |
| rule-sheet.md | Rules, naming systems or classifications | Optional |
| resources.md | Curated external resources | Optional |

Do not create an optional page merely to make every chapter folder look identical. For example, do not add a Chemistry derivations page when the chapter has no meaningful derivations. Do not create exam pages for chapters outside that exam's applicable syllabus. Never create NEET Mathematics or JEE Biology pages.

## Optional-page decisions

Before generating a chapter, decide whether derivations/diagrams, a formula sheet and a rule sheet are useful for that chapter. Use the curriculum and topic to decide when this is clear. If an optional page's usefulness cannot be determined confidently, ask the maintainer which optional pages to include. Never assume just to fill the sidebar.

## Sidebar registration

- **Completed chapters are registered by default.** Once a chapter contains its required real content, has passed its source/syllabus and question-bank checks, and passes repository validation, add its chapter group to the subject registry in `n0ct.config.mjs`. Do this in the same branch/PR as the chapter content; do not wait for a separate finalize-and-publish instruction.
- Add the same completed chapter to the subject overview `index.mdx` using a DocCard, and link its overview from the subject `syllabus.md` wherever that file maintains chapter overview links. Keep all three navigation surfaces in sync.
- Register only real pages. The sidebar helper should include optional page entries only when the corresponding file exists. Missing files must never create broken sidebar links; never add placeholder pages merely to fill the sidebar.
- Keep chapter groups collapsed. Preserve the established order where applicable: Overview → General MCQ → optional Formula/Rule Sheets → Derivations/Diagrams → Boards Questions → applicable JEE/NEET pages → Resources.
- Preserve the subject-topic association required by the sidebar-topics integration in chapter-page frontmatter (for example, `topic: biology`). The topic field associates a page with its subject; the subject registry controls whether the chapter is listed.
- If the requested work is explicitly partial, or required content/validation remains incomplete, keep the chapter unlisted and state the exact gap. Do not list an incomplete chapter just because its overview file exists.
- A PR being draft or awaiting merge does not defer navigation registration: a complete chapter must already appear in its chapter PR. Merge and deployment do not create announcements or push notifications.
- **Announcements and PWA Chapter Updates are not part of sidebar registration.** Never add them during ordinary chapter creation/refactoring/listing. Only create a visible announcement or push update after a separate, explicit maintainer request.
- When a chapter is reset or removed, update its subject index and sidebar registration in the same change.
- Do not create empty folders to reserve future chapter paths.

## Internal search tags

Add a `tags` frontmatter array to every subject index, chapter overview (`index.md` / `index.mdx`), formula sheet and rule sheet. These are Pagefind metadata, not visible page labels: the site config keeps `integrations.tags.show: false`. Tag the page's real searchable content with separate, focused strings for each main heading/concept, named law, formula, reaction, definition, classification and method. For example, use separate `Henry` and `Raoult` entries rather than one combined `Henry's law and Raoult's law` tag. Prefer the actual searchable name (`Henry`, `Raoult`, `Bayes' theorem`, `integration by parts`, `Cannizzaro reaction`) rather than generic umbrella terms. Keep tags relevant to the page, avoid duplicates and use no more than 20 tags per page. Subject indexes should tag the subject and the published chapters/concepts they link to.

Do **not** add these internal tags to General MCQ, Boards Questions, JEE/NEET banks, derivations, diagrams/processes, resources or blog posts. Those pages are deliberately outside this authoring rule.

## Asset organisation

Store chapter-specific downloaded or authored assets inside:

~~~text
src/content/docs/topics/<subject>/<chapter>/assets/
~~~

Use descriptive filenames and meaningful alt text. Keep each asset beside the chapter that uses it, avoid duplicate downloads, and reference it with a relative path. Do not scatter chapter assets in the repository root or public folder.

### Scientific image background

- **Themed custom SVGs:** create a custom `ThemeSvg` for simple graphs, plots, circuits/schematics, geometric sketches and flow diagrams only when the complete scientific content can be reproduced and verified accurately. Its canvas MUST be transparent: no white/background rectangle and no fixed root background style. Use active `--n0ct-*` palette tokens for lines, axes, arrows, fills and labels; use theme-aware text tokens (for example `var(--n0ct-text-primary)` and `var(--n0ct-text-muted)`) so text is dark on light themes and light on dark themes. Check both themes, contrast, labels and symbols.
- **Complex/source-specific figures:** for anatomy, biological structures/processes, dense plates, intricate apparatus and exam figures whose geometry cannot be reproduced confidently, use a trustworthy existing NCERT, official, scientific or traceable educational image. Do not hand-draw anatomy or publish a misleading approximation. Preserve source fidelity, meaningful alt text and visible attribution/provenance. White backgrounds remain appropriate when they belong to the chosen source image; do not wrap every source image in a theme-dependent canvas.
- **All figures:** keep aspect ratio, make the whole image screen-fit within content width and normally below `min(70vh, 760px)`. If labels become unreadable, choose a better source or split the figure; do not force horizontal scrolling.
- Preserve the source figure's information and attribution. Do not crop, recolour or redraw in a way that changes scientific meaning. Keep the image responsive and screen-fit.


## Required subject-root pages

- `index.mdx` — required overview; use N0ctane `DocGrid` + `DocCard` components and link the subject's syllabus and available formula sheet.
- `syllabus.md` — required detailed syllabus for each of maths, phys, chem and biology. Preserve official session labels, subject-specific scope, examination mapping, exclusions and overview paths.
- `formula-sheet.md` — required only where at least one chapter Formula Sheet exists; must contain actual compact subject-wide formulas plus links to the detailed chapter sheets. Do not make it a link-only index. No empty Biology sheet.
