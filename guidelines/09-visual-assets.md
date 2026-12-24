# 9. Visual assets, scientific accuracy and theme-aware SVGs

This file is the authoritative visual-asset rule for every subject and chapter. It applies to new diagrams and to existing asset refactors. Read it before creating or changing an illustration. When older wording elsewhere conflicts with this file, this file controls the visual-asset decision.

## Choose the representation before drawing

Use the least complex representation that preserves the complete scientific meaning and remains readable at normal content width.

- **Custom ThemeSvg — preferred for simple graphs and diagrams.** Use it for a small, well-defined graph, coordinate plot, vector sketch, field-line sketch, simple circuit, simple coil, ray path, or labelled apparatus outline when the geometry and labels can be independently checked against a textbook, official source or reliable scientific reference. Graphs and simple diagrams should normally be custom ThemeSvg rather than screenshots or decorative stock art.
- **Sourced image — mandatory for complex or accuracy-sensitive visuals.** Prefer a pre-existing, scientifically accurate image from NCERT, an official examination paper, a scientific publisher, a university or a reputable educational source for detailed biology anatomy, organ/tissue cross-sections, complex biological processes, intricate molecular structures, multi-part apparatus, dense multi-branch circuits, complicated source-specific question figures and any figure whose faithful geometry cannot be confidently recreated. Keep the source figure faithful; do not simplify it into a misleading drawing.
- **Do not force an SVG.** A custom SVG is allowed only when its geometry, orientation, relationships, labels, arrows, scale cues and scientific claims can be checked. If any part is uncertain, if a faithful drawing would require guesswork, or if the preview looks odd/misleading, do not publish it. Use an accurate sourced image instead.
- **Biology receives the strictest accuracy gate.** Do not invent or approximate anatomy. Use an established NCERT/official/scientific illustration whenever available. Create a simple biological schematic only for genuinely simple, verified relationships (for example, a clearly labelled sequence or high-level flow) and never as a substitute for an anatomy plate or detailed biological structure.
- Preserve a historical exam question's important geometry and labels exactly. For a dense/source-specific question figure, prefer the original paper/page image over a hand-redraw. Do not invent paper diagrams, values or labels.

## ThemeSvg authoring requirements

All custom ThemeSvg illustrations must inherit the active N0ctane dark/light theme.

- **Transparent canvas:** do not add a full-canvas white/black/solid background rectangle. Remove existing canvas-sized background rectangles from themed SVGs. Do not set the root SVG background to white. The page theme must show through.
- **Theme-aware text:** use `var(--n0ct-text-primary)` for ordinary labels and explanatory text; use `var(--n0ct-text-secondary)` or `var(--n0ct-text-muted)` for hierarchy. Use the theme's on-accent/inverse text token only when a label sits on an accent-filled shape and contrast requires it. Never hard-code black, white or a fixed grey as the text color.
- **Theme-aware geometry:** use `--n0ct-*` palette tokens for axes, borders, outlines, arrows and data series (for example `--n0ct-primary-500`, `--n0ct-secondary-500`, `--n0ct-accent-500`, `--n0ct-border`). Never declare fixed white/black values for the N0ct tokens on the root SVG; doing so defeats theme inheritance.
- Do not embed an SVG-local palette that overrides the active theme. Avoid a root `style` attribute containing custom `--n0ct-*` definitions.
- Include a `viewBox`, an accessible `<title>`, `<desc>` and `aria-labelledby`. Keep all IDs and local fragment references valid; the shared ThemeSvg renderer prefixes IDs for inline use.
- Import chapter-local custom files as raw SVG strings (`?raw`) and render them through `src/components/ThemeSvg.astro`. Supply a meaningful accessible label where the component supports it.
- Keep the full figure responsive: content-width constrained, aspect ratio preserved, no horizontal scrolling, and normally no taller than `min(70vh, 760px)`. Split or choose another source if labels become unreadable.

## Sourced-image requirements

- Preserve a source image's scientific content; do not recolor or crop away meaning to imitate the theme.
- Add meaningful alt text and a visible source credit/link. Keep the image in the relevant chapter's `assets/` directory when practical; an externally hosted image is acceptable only when its URL is stable and directly serves the image.
- A transparent or white-background source image may retain its own background. The transparent-canvas requirement applies to custom themed ThemeSvg assets, not to an original sourced figure.
- Keep sourced figures screen-fit using responsive width, automatic height and the same viewport-height guidance.

## Existing-asset refactor checklist

For every existing themed SVG used by a chapter:

1. Determine whether the figure is simple and verifiable or complex/source-specific.
2. Verify scientific correctness and label/arrow/orientation accuracy before retaining a custom SVG.
3. For a retained ThemeSvg, remove canvas backgrounds and root palette overrides; make all text theme-aware and all strokes/series palette-aware.
4. Replace a complex or uncertain hand-drawn figure with a faithful sourced image, with alt text and provenance.
5. Preview in both dark and light modes. Confirm no white panel remains behind a themed SVG, labels remain legible in both modes, and no figure clips or overflows.
6. Do not rewrite the surrounding lesson, formulas, question wording, or chapter structure as part of a visual-only refactor.

## Scope boundaries

These rules apply consistently to Mathematics, Physics, Chemistry and Biology. A simple plot is not automatically complex because it contains multiple curves; a biology anatomy plate is not automatically simple because its outline looks familiar. Scientific verifiability and fidelity, not subject name or SVG file format, determine the choice.
