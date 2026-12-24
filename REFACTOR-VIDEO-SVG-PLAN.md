# Refactor Plan — Theme SVGs, Revision Video Embeds and Physics JEE Advanced

**Status:** Implementation complete. Current code head `8104f7c2854316b543be8c5345948b29ec2ebab246452c1102954fe9b205b3b6` passed the full GitHub Actions build (run `51629103462`): Biology Mermaid validation, `npm run check`, and `npm run build` all succeeded.  
**Base branch:** main  
**Scope rule:** Refactor existing video tabs/embeds and SVG assets only, plus the guidelines and source/syllabus records required to make those changes consistent. Do not rewrite notes or unrelated chapter content.

## Why this work is needed

- Current revision-video iframes use a fixed height of 315px while their width expands to the content width. This crops the intended 16:9 player/thumbnail area on wider layouts.
- Existing project guidance treats every scientific SVG as a white-canvas figure with dark labels. That conflicts with the intended ThemeSvg presentation: transparent canvas, theme-aware strokes and labels that switch from dark text in light mode to light text in dark mode.
- The repository currently contains 99 chapter SVG assets. They need a consistent, asset-by-asset audit rather than a blanket conversion that could damage scientific accuracy.
- Current Electricity is missing its JEE Advanced bank despite relevant topics and verified official-paper evidence. Magnetism and Matter must be treated separately because the latest published JEE Advanced syllabus does not include its permanent-bar-magnet and magnetic-material topics.

## Execution plan

### 1. Guidelines and agent handover rules

Update root GUIDELINES.md, the relevant detailed guideline pages (especially diagram/reference-page, video, workflow and validation rules), and AGENTS.md so a fresh/no-context agent can execute the same policy without relying on conversation history.

The unified asset decision must be explicit:

1. Prefer an original ThemeSvg for simple, clearly representable graphs, plots, circuit diagrams, geometrical sketches, flow diagrams and other uncomplicated STEM schematics.
2. A custom SVG is allowed only when its geometry, labels, directions, proportions, anatomy and scientific meaning can be represented confidently and checked against a reliable reference.
3. For complex anatomy, biological structures/processes, dense scientific plates, intricate apparatus or any diagram that cannot be drawn accurately without guesswork, use a trustworthy pre-existing image from NCERT, an official/scientific source or a traceable educational source. Never improvise anatomy or publish a visually plausible but inaccurate diagram.
4. Do not force a custom SVG where a source image is materially more faithful. Do not replace a clear simple graph with a blurry internet image merely to avoid SVG work.

**ThemeSvg rendering rules:**

- The SVG canvas is transparent: remove white/background rectangles and root-level fixed background declarations from themed assets.
- Use active N0ctane palette variables for strokes, fills, accents, labels and annotations. In particular, labels must use theme text variables (for example, var(--n0ct-text-primary) and var(--n0ct-text-muted)) so they switch to light text in dark mode and dark text in light mode.
- Do not override theme variables inline with hardcoded black/white values or per-file fixed palette definitions. Semantic accent tokens may be used where they improve distinction.
- Preserve contrast and legibility in both themes. Do not make axes, labels, symbols or arrows disappear against either theme.
- Include a viewBox, descriptive <title> and <desc>, meaningful accessible labelling, and collision-safe IDs/markers.
- Keep images screen-fit and preserve aspect ratio. If a figure cannot remain legible at the available width, simplify/split it or use a better sourced figure.
- Distinguish themed inline SVGs from sourced static scientific images. The latter retain source-faithful appearance, attribution and any appropriate white background; the transparent-canvas rule applies to ThemeSvg assets, not to every external photograph/scan.

The agent instructions must state that the SVG audit covers all subjects and chapters, but edits should be limited to assets that are themed, broken, inaccurate, hardcoded or otherwise inconsistent with this policy. Keep the video and SVG refactor separate from academic note rewrites.

### 2. Responsive 16:9 revision-video embeds

- Audit every chapter overview across Maths, Physics, Chemistry and Biology for revision-video iframes.
- Remove the fixed 315-pixel rendering constraint.
- Use one consistent responsive 16:9 player rule (CSS aspect-ratio: 16 / 9, width 100%, height derived from the ratio; no arbitrary max-height that crops the player).
- Keep the existing synced Starlight Tabs structure, unique chapter syncKey, slot labels, lazy loading, descriptive iframe titles and credit lines.
- Do not change a video candidate simply for layout work. Recheck that existing candidates are public, Hindi narration and appropriate to their slot only where the current video policy requires a source audit.
- Verify the full frame at narrow/mobile and wide/desktop content widths.

### 3. Audit and refactor the 99 chapter SVG assets

Inspect every chapter SVG in the repository and record its classification before changing it:

- **Simple and accurately reproducible:** keep as a custom ThemeSvg; remove its opaque white canvas/fixed root palette; replace fixed black/white text with theme text variables; use semantic N0ctane color variables for lines, axes, fills and arrows.
- **Complex or source-specific:** replace a hand-built approximation with a faithful, traceable source image where one is available and suitable. Update imports/markup/alt text/attribution and keep its viewport styling correct.
- **Already correct:** leave it untouched; do not create churn just to make every file look different.
- **Uncertain or not safely reproducible:** do not guess. Record the exact issue and choose a faithful source or leave it unchanged with a clear note for maintainer review.

Pay particular attention to Biology anatomy and process diagrams. A correct sourced image is preferable to a wrong themed SVG. Simple Biology graphs, charts and uncomplicated process diagrams can still be ThemeSvg when each relationship and label is verifiable.

Preserve every scientific fact: dimensions, node/terminal signs, current and field directions, arrowheads, vector orientations, axis labels, curve shapes, graph intercepts, ratios, spatial relationships, chemical structures, bond counts, and question-specific visual conditions. Do not alter the tested question or meaning during a visual refresh.

### 4. Physics: JEE Advanced source/syllabus audit

**Current Electricity**

- Add src/content/docs/topics/phys/current-electricity/jee-advanced.mdx using the repository's native Starlight Quiz style and the existing Physics JEE Advanced page conventions.
- Scope the bank against the official JEE Advanced syllabus. The 2026 official syllabus explicitly lists electric current, Ohm's law, series/parallel arrangements of resistances and cells, Kirchhoff's laws and simple applications, and heating effect of current.
- The official JEE Advanced 2026 Paper 2 includes a Current Electricity question on drift velocity (Physics Q1; official answer C). Preserve the original paper/session/question locator, answer format and exact given data; derive the solution independently and verify it against the official final key.
- Search earlier official archive papers for additional in-scope PYQs. Inspect the original official paper and official answer key before labelling an item official-paper-verified. Keep secondary transcriptions in a separate clearly labelled tier if needed.
- Count distinct question stems, not linked subparts. Preserve original response types and marking/option semantics. Do not invent dates, question numbers, options, diagrams or answers.
- The 20-question figure is a target, not a quota. Leave the bank short when sources and quality do not justify more questions; include a precise source audit/shortfall instead of filler.

**Magnetism and Matter**

- Do not put generic magnetism questions into this chapter merely because they concern a magnetic field.
- The latest published official JEE Advanced Physics syllabus (2026) includes current-loop magnetic moment/torque, moving-coil galvanometer and current-related magnetic fields, but does not list permanent bar magnets, axial/equatorial bar-magnet fields, magnetic materials, susceptibility, permeability or dia-/para-/ferromagnetism. Those latter topics define this chapter in the current Physics subject syllabus.
- The official JEE Advanced 2027 syllabus page currently says “Coming soon”; do not treat the 2026 syllabus as confirmed 2027 coverage.
- Therefore do not create an empty/inapplicable Magnetism and Matter JEE Advanced bank. Update the chapter resource/syllabus audit to state this precise boundary and the condition for reassessment when the official 2027 syllabus is published. Keep eligible current-loop questions in Moving Charges and Magnetism, not Magnetism and Matter.

### 5. Validation and boundaries

- Run the repository checks and build after implementation: npm run check and npm run build.
- Fix all regressions introduced by this branch. Report exact command outcomes; never claim an unrun check passed.
- Review the final diff for accidental edits to notes, formula sheets, Board questions, General MCQ, JEE Main, NEET, navigation, announcements or PWA notification configuration.
- Do not merge this PR. The maintainer controls merge timing.

## Checklist

### Planning / PR setup
- [x] Inspect current project structure, guidelines, chapter patterns and latest base commit.
- [x] Confirm the ThemeSvg component inherits N0ctane palette variables and scopes the SVG inline.
- [x] Confirm the current fixed-height video pattern and inventory the chapter SVG asset scope.
- [x] Research the official JEE Advanced syllabus boundary and identify official Current Electricity PYQ evidence.
- [x] Create a dedicated branch and open this planning-first PR before implementation.
- [x] Keep this plan and PR description current as work is completed.

### Guidelines
- [x] Update root guidelines and detailed diagram/video/workflow/validation rules.
- [x] Update AGENTS.md with a standalone, no-context handover rule.
- [x] Remove conflicting blanket white-background guidance for ThemeSvg while preserving source-faithful handling for sourced images.
- [x] Define the simple-custom-SVG vs complex-sourced-image decision, including Biology accuracy safeguards.
- [x] Define explicit light/dark text and transparent-canvas requirements.

### Video embeds
- [x] Inventory and update all chapter overview video iframes across all four subjects.
- [x] Replace fixed 315px height with responsive 16:9 sizing.
- [x] Preserve synced tabs, source order, language rules, titles, lazy loading and credits.
- [x] Verify responsive markup and the shared 16:9 CSS contract across all 50 YouTube embeds; add a regression checker to `npm run check`. (A separate per-viewport browser screenshot was not captured.)

### SVG assets
- [x] Review every one of the 99 chapter SVG assets.
- [x] Classify each as ThemeSvg, sourced static image, already-correct or unresolved.
- [x] Refactor simple diagrams to transparent, theme-aware SVGs.
- [x] No complex anatomy/source-specific asset in the existing 99-SVG inventory required replacement; policy now mandates trusted sourced images for future/high-risk figures.
- [x] Verify theme text tokens, root palette inheritance, canvas, marker/ID references, labels and viewBox structurally.
- [x] Preserve existing SVG metadata/imports and ThemeSvg screen-fit behaviour; static SVG audit confirms existing source links were not altered.
- [x] Keep geometry and diagram content unchanged; only remove fixed palette/backgrounds and make labels theme-aware.

### JEE Advanced
- [x] Create the Current Electricity Advanced page with four original-paper-verified questions and independently checked solutions.
- [x] Search the official archive; bank includes four original paper stems and does not promote unverified secondary records.
- [x] Record paper locators, answer-key verification status and the deliberate four-question scope.
- [x] Update the Current Electricity resource ledger and overview bank link; correct the galvanometer topic mapping.
- [x] Record Magnetism and Matter's precise 2026 exclusion and the 2027 syllabus recheck condition.

### Final review
- [x] Inspect the complete changed-file list and diff for scope creep; changes are limited to requested guidelines, topic overview embeds, SVG assets, Current Electricity/Magnetism and Matter source records, and their validation scripts.
- [x] Run `npm run check` — passed on PR head `8104f7c2` in Actions run `51629103462`.
- [x] Run `npm run build` — passed on PR head `8104f7c2` in Actions run `51629103462`.
- [x] Confirm current-head CI is green — Biology Mermaid, type/content checks and production build passed in Actions run `51629103462`.
- [x] Leave the PR open and unmerged for maintainer review.

## Audit decisions and implementation notes

- The pre-refactor inventory contains 99 chapter SVG assets across Maths, Chemistry and Physics; there were no chapter SVG anatomy assets in Biology. All 99 existing assets were audited and refactored without changing their geometry/content: full-canvas backgrounds and file-local root palette overrides were removed, and text/tspan labels now declare theme-aware fills. The branch now contains 102 SVG assets: the 99 existing diagrams plus new official-paper schematics for JEE Advanced 2020 Paper 2 Q14, 2021 Paper 2 Q17 and 2022 Paper 1 Q10.
- Complex anatomy, complex biological illustrations and any figure that cannot be faithfully reconstructed remain source-image territory under the new cross-subject policy. No replacement image was needed for the existing 99-asset inventory; the 2022 JEE circuit schematic was drawn from the official question image. The SVG checker was updated to permit faithful sourced raster assets, resolving its previous blanket rejection and aligning CI with the guideline.
- The all-subject audit covered 29 topic overview files and 50 YouTube iframes. Every iframe has `revision-video-embed`, `width="100%"` and no fixed height attribute. Shared CSS declares `width: 100%`, `height: auto !important` and `aspect-ratio: 16 / 9`. `scripts/check-revision-video-embeds.mjs` now enforces this contract in `npm run check`.
- The Current Electricity Advanced bank contains four official-paper-verified stems (2020 P2 Q14, 2021 P2 Q17, 2022 P1 Q10, 2026 P2 Q1). The 2020 Wheatstone bridge, 2021 meter bridge and 2022 eight-resistor circuit diagrams were redrawn as simple ThemeSvg figures against the original official-paper screenshots, preserving arm/branch placement, resistor labels and battery polarities. The 2021 meter-bridge derivation was rechecked against independent solutions and the official answer (3 Ω). The 2026 answer C is checked against the official final key; other solutions are independently derived. No quota padding.
- The 2026 galvanometer half-deflection question was removed from the Current Electricity resource ledger's chapter attribution: the official JEA syllabus places the moving-coil galvanometer under current-loop/current-magnetism topics, not the bar-magnet/materials chapter.
- Magnetism and Matter has a documented exclusion rather than a bank: the latest published JEA 2026 syllabus does not list permanent bar magnets or magnetic materials. Reassess after the official 2027 syllabus is published.

## Master handover prompt for a no-context agent

You are continuing work in n0ctanedev/memory-n0tes on this PR. Start by reading the full PR description and REFACTOR-VIDEO-SVG-PLAN.md, then read GUIDELINES.md, AGENTS.md, and the relevant detailed guideline files. Do not rely on prior chat context.

**Non-negotiable scope:** this is a limited refactor of existing revision-video tabs/embeds and SVG assets, plus guidelines and the JEE Advanced source/syllabus files required for this task. Do not rewrite chapter notes, derivations, formula sheets, Board banks, General MCQ, JEE Main or NEET content. Do not touch unrelated site features, announcements, PWA notifications or navigation. Do not push to main; work only on this PR branch. Do not merge.

1. Re-read the exact subject-root syllabus before any academic change. Search all chapter index.mdx video iframes and all 99 chapter SVG assets.
2. Video players must display the complete 16:9 frame at every content width. Remove the fixed 315px height and use a reusable responsive aspect-ratio implementation. Preserve tabs, sync keys, Hindi/channel/slot policies, iframe titles, lazy loading and accurate credits.
3. Apply the diagram choice rule: ThemeSvg for simple graphs/schematics whose geometry and scientific meaning can be verified; authoritative sourced static images for complex anatomy/processes/dense source-specific artwork. Never invent anatomy.
4. ThemeSvg canvas must be transparent. Remove background rectangles and fixed root styles from themed SVGs. Use active N0ctane palette variables. Text must use theme-aware text variables so dark mode renders light text and light mode renders dark text. Verify accents/markers/labels in both themes. Preserve title/desc, viewBox, IDs, arrows, markers, labels, exact science and responsive fit.
5. For sourced images, preserve attribution/provenance, alt text, source fidelity and responsive sizing. Do not apply the transparent ThemeSvg rule to sourced scans/photos that need a white background.
6. Current Electricity needs a JEE Advanced bank. Use official papers and answer keys first; the official JEE Advanced 2026 Paper 2 Physics Q1 on drift velocity is verified (answer C). Reproduce the stem accurately, independently work the answer, inspect earlier official papers for more in-scope questions, and keep provenance tiers separate. Never pad to 20.
7. Magnetism and Matter does not currently qualify for a JEE Advanced bank: the latest published 2026 official syllabus excludes the chapter's bar-magnet and magnetic-material topics, while the official 2027 syllabus page still says “Coming soon”. Keep this excluded and document the exact boundary. Do not move Moving Charges and Magnetism questions here.
8. Update source records only where directly supported. Keep any syllabus statements dated and distinguish the 2026 official reference from not-yet-published 2027 coverage.
9. Review every diff for scope creep. Run npm run check and npm run build, fix failures, and check the GitHub Actions status. Do not claim checks passed without results. Do not merge.

**Handover protocol:** first inspect the branch head and current PR diff; never overwrite another contributor's changes. Continue from the actual files and checked items, update this checklist as you go, commit in small logical groups, and leave the PR open and unmerged. If a scientific figure cannot be verified or a candidate question cannot be matched to an official paper/key, do not guess—record the exact uncertainty and leave it out of the verified tier.
