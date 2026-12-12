# Agent Instructions — Memory N0tes

- Read GUIDELINES.md and the relevant files under guidelines/ before editing study content.
- Default to one maintainer-requested chapter at a time. When the maintainer explicitly requests a subject-level sweep, work across the specified existing chapters in that subject only; do not cross into another subject or generate new chapters/filler.
- Register only chapters and pages that contain real content. Never create placeholder files, empty boilerplate pages or pending-content notices.
- Chapter overviews use index.mdx and start with Hindi synced revision-video tabs. Subject indexes may remain index.md.
- Notes: Elements + CHSE scope for Mathematics; NCERT baseline with CHSE scope for PCB.
- Boards Questions: minimum 30 distinct questions per completed board-preparation chapter; include verified CHSE PYQs where available, source-grounded CHSE-pattern probables, full worked answers and complete chapter coverage.
- General MCQ: minimum 25 distinct native Quiz questions per chapter, with keyed answers, explanations, progressive difficulty and varied skills.
- JEE/NEET banks have no numeric question quota. Build the smallest bank that provides strong current-syllabus coverage with authentic exam-level questions; do not pad with easy examples. NEET Maths and JEE Biology pages must not be created.
- Entrance banks are source-first and quality-gated: prefer verified PYQs, add only genuinely challenging and distinct original practice where coverage needs it, label every item honestly, and give complete checked solutions. Never fabricate PYQ metadata or provenance.
- Audit current syllabus coverage, difficulty, response format and diagram/graph value. Do not count subparts, duplicates or superficial number-swapped variants as separate questions; fewer excellent questions are better than quota filler.
- Create optional derivation/diagram, formula and rule pages only when academically useful. Ask when optionality is genuinely unclear.
- Hindi revision videos only; prioritise trusted teachers/channels.
- Use strict single-dollar KaTeX syntax for every mathematical expression. Chemical notation uses mhchem. Box every formula-sheet formula individually.
- Add individual internal search tags to all subject/chapter overview pages (`index.md` / `index.mdx`) and formula/rule sheets only. Tag every main content concept, law, named formula, reaction, definition and method separately; never combine unrelated headings into one tag. The tags must remain hidden from readers and available only to Pagefind. Do not add these tags to question banks, derivations, diagrams or resources.
- Store chapter diagrams as palette-aware SVGs under the chapter's assets/ directory. Import them with `?raw` and render them through `ThemeSvg`; never embed palette-dependent SVGs through Markdown images or `<img src>` because external SVG documents cannot inherit the active theme. Keep raster exceptions limited to required public PWA compatibility icons.
- Keep question pages uncluttered, but maintain truthful source acknowledgement in SOURCE-DISCLOSURE.md and chapter-level source/verification records in resources.md where useful. Credits do not grant reproduction rights.
- Run npm run check and npm run build. Report actual results; never claim checks passed if they did not.
- Do not merge pull requests unless explicitly requested by the maintainer.
