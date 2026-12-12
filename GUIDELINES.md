# Memory N0tes — contributor guidelines

These documents define the source, structure, writing and validation rules for all study content.

Read this index and the relevant topic-specific guidelines before editing a chapter.

## Guideline index

1. [Project structure and optional pages](guidelines/01-structure.md)
2. [Academic sources and source selection](guidelines/02-sources.md)
3. [Notes, diagrams and reference pages](guidelines/03-notes-and-reference-pages.md)
4. [Boards, general MCQ and entrance question banks](guidelines/04-question-banks.md)
5. [Hindi revision videos](guidelines/05-revision-videos.md)
6. [Chapter-generation workflow](guidelines/06-generation-workflow.md)
7. [Validation and pull requests](guidelines/07-validation-and-release.md)

Repository-wide source acknowledgement is maintained in [SOURCE-DISCLOSURE.md](SOURCE-DISCLOSURE.md).

## Non-negotiable rules

- Default to exactly one explicitly requested chapter at a time. When the maintainer explicitly requests a subject-level sweep, work across the specified existing chapters in that subject only; do not cross into another subject or create new chapters/filler. A site-wide maintenance/refactor sweep remains a separate explicit scope and must touch only existing affected pages.
- Do not create placeholder chapters, empty boilerplate pages, pending-content notices, fake sidebar entries or template-only files.
- Register only chapters and pages that contain real content. Optional pages are created only when useful and appropriate.
- Chapter overview pages use index.mdx so they can embed the synced Hindi-video tabs. Migrate older index.md chapter pages when that chapter is next refactored. Subject-level indexes may remain index.md.
- Board scope follows the applicable CHSE Odisha curriculum. Entrance scope follows the applicable NTA/JEE Advanced syllabus and notices.
- Every applicable JEE Main, JEE Advanced and NEET chapter/exam bank must contain at least **20 distinct questions**. Use a strict source-first order: (1) research and include as many relevant, syllabus-valid PYQs as can be verified; (2) only after the PYQ pool is exhausted, fill any shortfall with questions from pre-made sample papers and publisher question banks (including PW, Next Toppers, Cengage, Arihant and other credible sources); (3) author original questions only when the published sample material still does not fill the minimum. Original items must be genuinely difficult JEE/NEET-level problems, never 2-mark board-style exercises. Label PYQ, sample-paper and original material honestly, verify every solution, and never use duplicates or fake provenance. Do not ignore graph/diagram/visual questions: inspect them and preserve or faithfully redraw their useful information as accessible palette-aware SVG assets. NEET Maths and JEE Biology pages remain prohibited.
- Board answers must be fully worked and explained; add a readable diagram when a question needs one.
- Revision videos must be in Hindi and from trusted educators/channels.
- Every mathematical expression must be correctly delimited and validated with KaTeX. Formula-sheet entries must be boxed individually.
- Add internal search tags to every subject/chapter overview (`index.md` / `index.mdx`) and every formula/rule sheet. Tags must be individual concepts/headings, not combined topic phrases; they are hidden on the live page and used only for search. Do not tag question banks, derivations, diagrams, resources or other pages.
- Never claim a source, question, answer key, syllabus, page or build was verified unless it was actually checked.

## Conflict resolution

Follow the maintainer's current task instructions, then the applicable official syllabus/exam notice, then these guidelines. If a real conflict or syllabus-year ambiguity remains, ask rather than silently guessing.
