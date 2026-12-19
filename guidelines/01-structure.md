# 1. Project and chapter structure

## Subject structure

Study content lives under src/content/docs/topics/<subject>/.

Subject identifiers are maths, phys, chem and biology. Every subject MUST contain:
- `topics/<subject>/index.mdx`: subject overview using Starlight-N0ct `DocGrid` and `DocCard` components. Show the subject syllabus, available subject Formula Sheet (if one exists), and only published chapter cards.
- `topics/<subject>/syllabus.md`: authoritative detailed chapter and subtopic map for that subject. This is the mandatory syllabus gate for every chapter edit.
- `topics/<subject>/formula-sheet.md`: compact subject-wide formula catalogue for subjects with existing chapter formula sheets.

The root `SYLLABUS.md` is the central index, shared source/session register and official examination-weightage reference; it is not the detailed subject syllabus.

Chemistry also has a subject-level incremental reference at `topics/chem/named-reactions.mdx`. It is maintained from chapter-sourced named reactions under `ORGANIC-CHEMISTRY-PLAN.md`; it is not a formula sheet or a substitute for chapter notes. While it remains draft/unpublished, keep it unlisted.

The Class XI Organic Foundations are a specific exception to the normal multi-page chapter architecture: all GOC and Hydrocarbon prerequisites needed for Class XII live in one shallow `topics/chem/organic-basics/index.mdx` page. Do not create separate Hydrocarbons, video, entrance-bank, Board, MCQ, Rule Sheet, formula, derivation or resources pages for this foundation note. It begins with the required N0ctane Callout.

## Chapter files

A chapter lives at topics/<subject>/<chapter-slug>/. Keep these filenames:

| File | Purpose | Requirement |
|---|---|---|
| index.mdx | Chapter overview and notes, including Hindi revision-video tabs | Required |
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

- Register only real chapters and files that exist.
- Chapter groups remain collapsed.
- Preserve the established order where applicable: Overview → General MCQ → optional Formula/Rule Sheets → Derivations/Diagrams → Boards Questions → applicable JEE/NEET pages → Resources.
- Optional page entries must be conditional on the corresponding file existing. Missing files must never create broken sidebar links.
- **Draft/unpublished content is unlisted by default.** Generating or refactoring a chapter does not authorize subject-index cards, sidebar registration, syllabus links to its overview, or chapter announcements. Do not add these publication hooks unless the maintainer explicitly instructs the agent to **finalize and publish** the content.
- Keep unlisted draft pages buildable by adding the topic integration's `topic: <subject-id>` frontmatter field to **every page** in the draft chapter (for example, `topic: maths`). This associates an unlisted page with the correct subject topic without adding it to that topic's sidebar.
- **A PR merge is not a publication instruction.** Merging draft content to `main` does not authorize sidebar registration, subject-index listing or announcements.
- Add a chapter to the subject index/sidebar only after explicit finalization/publication instruction and only when its overview and intended published pages are real.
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


## Required subject-root pages

- `index.mdx` — required overview; use N0ctane `DocGrid` + `DocCard` components and link the subject's syllabus and available formula sheet.
- `syllabus.md` — required detailed syllabus for each of maths, phys, chem and biology. Preserve official session labels, subject-specific scope, examination mapping, exclusions and overview paths.
- `formula-sheet.md` — required only where at least one chapter Formula Sheet exists; must contain actual compact subject-wide formulas plus links to the detailed chapter sheets. Do not make it a link-only index. No empty Biology sheet.
