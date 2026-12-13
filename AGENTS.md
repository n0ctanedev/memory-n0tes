# Agent Instructions — Memory N0tes

- Read GUIDELINES.md and the relevant files under guidelines/ before editing study content.
- Default to one maintainer-requested chapter at a time. When the maintainer explicitly requests a subject-level sweep, work across the specified existing chapters in that subject only; do not cross into another subject or generate new chapters/filler.
- Register only chapters and pages that contain real content. Never create placeholder files, empty boilerplate pages or pending-content notices.
- Chapter overviews use index.mdx and start with Hindi synced revision-video tabs. Subject indexes may remain index.md.
- Notes: Elements + CHSE scope for Mathematics; NCERT baseline with CHSE scope for PCB.
- Boards Questions: minimum 30 distinct questions per completed board-preparation chapter; include verified CHSE PYQs where available, source-grounded CHSE-pattern probables, full worked answers and complete chapter coverage.
- General MCQ: minimum 25 distinct native Quiz questions per chapter, with keyed answers, explanations, progressive difficulty and varied skills.
- JEE Main, JEE Advanced and NEET: at least 20 distinct questions in every applicable chapter/exam bank; 20 is a minimum, not a stopping point. Research and include as many relevant, non-duplicate PYQs as can be verified. Only after the relevant PYQ pool is exhausted may pre-made publisher/sample-paper questions fill a shortfall; author original questions only after that pool is exhausted, and make them genuinely difficult entrance-level problems. Never use board-level filler. NEET Maths and JEE Biology pages must not be created.
- Entrance banks follow a mandatory source-first sequence: exhaust relevant PYQ research, then inspect pre-made sample papers/question banks (PW, Next Toppers, Cengage, Arihant and other credible publishers), then author hard JEE/NEET-level practice only if the sourced material still leaves a gap. Label each source type honestly; provide checked solutions and never fabricate provenance.
- Fill the 20-question minimum without duplicates, superficial variants or easy board-level filler. Count a multi-part shared-stem problem once. Do not skip diagram/graph/visual questions; preserve or faithfully redraw meaningful source visuals as accessible palette-aware SVG assets.
- Create optional derivation/diagram, formula and rule pages only when academically useful. Ask when optionality is genuinely unclear.
- Hindi revision videos only; prioritise trusted teachers/channels.
- Use strict single-dollar KaTeX syntax for every mathematical expression. Chemical notation uses mhchem. Box every formula-sheet formula individually.
- Add individual internal search tags to all subject/chapter overview pages (`index.md` / `index.mdx`) and formula/rule sheets only. Tag every main content concept, law, named formula, reaction, definition and method separately; never combine unrelated headings into one tag. The tags must remain hidden from readers and available only to Pagefind. Do not add these tags to question banks, derivations, diagrams or resources.
- Store chapter diagrams as palette-aware SVGs under the chapter's assets/ directory. Import them with `?raw` and render them through `ThemeSvg`; never embed palette-dependent SVGs through Markdown images or `<img src>` because external SVG documents cannot inherit the active theme. Keep raster exceptions limited to required public PWA compatibility icons.
- Keep question pages uncluttered, but maintain truthful source acknowledgement in SOURCE-DISCLOSURE.md and chapter-level source/verification records in resources.md where useful. Credits do not grant reproduction rights.
- Run npm run check and npm run build. Report actual results; never claim checks passed if they did not.
- Do not merge pull requests unless explicitly requested by the maintainer.
