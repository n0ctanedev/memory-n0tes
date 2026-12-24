# 3. Notes, diagrams and reference pages

## Chapter overview — index.mdx

Keep the existing overview's content structure and presentation. The extension changes to MDX to support imports and synced tabs; it is not permission to rewrite the chapter into a new format.

- Keep concise, complete, exam-oriented notes.
- Preserve definitions, laws, conditions, assumptions, units, exceptions, sign conventions, notation, diagrams, graphs, classifications and useful textbook examples.
- Use headings, tables, callouts and short explanations. Avoid filler, generic study advice and repeated explanations.
- Put synced revision-video tabs immediately after the H1 and before the notes. Spoken teaching must be Hindi; follow the slot-specific channel priorities in [guidelines/05-revision-videos.md](05-revision-videos.md).
- Keep the existing chapter map/quick navigation and final revision summary when present.
- Maths follows Elements notation and treatment; distinguish CHSE scope from textbook extensions where relevant.
- PCB notes use NCERT terminology and treatment while respecting CHSE scope.

## CHSE scope and JEE/NEET-only extensions

Before creating or refactoring Notes or a Formula Sheet, consult the matching subject/chapter entry in the matching subject-root `syllabus.md`.

- Keep all topics prescribed by CHSE Odisha in the normal chapter sequence, even when they are also relevant to JEE or NEET.
- Move only verified JEE/NEET-only topics, methods, derivations and formulas outside the CHSE scope into a separate final section at the very end of the Notes page or Formula Sheet.
- Introduce that final section with the N0ctane warning Callout. Import it at the top of the MDX page:

```mdx
import Callout from '@n0ctanedev/starlight-n0ct/components/docs/Callout.astro';

<Callout tone="warning" title="Outside CHSE Odisha Board syllabus">
  This content is included as additional preparation for JEE/NEET. It is not prescribed for the CHSE Board examination.
</Callout>
```

Do not use native Starlight `<Aside>` for new or refactored content.

- Do not classify material as an extension merely because it is difficult or advanced. Verify its status in `SYLLABUS.md`.
- Do not remove useful entrance-exam content; separate it accurately. If scope is uncertain, research and record the uncertainty instead of guessing.
- Keep all extension content after the CHSE material. Do not interrupt the Board learning sequence with entrance-only content.

Apply the same classification and final-section rule to both chapter-overview Notes and chapter Formula Sheets.

## Reference formulas in chapter-overview notes

- In Maths chapter-overview notes, visibly box the reusable formulas, standard integral/derivative forms, named identities, laws, theorem statements and test criteria students should recall or apply.
- Give each important reference formula its own display-math block. Do not compress a long list of unrelated identities into one aligned block; separate them with blank lines so each formula is easy to scan.
- Do **not** box a worked example's last line merely because it is the final answer. Keep example calculations and context-specific numerical/algebraic answers unboxed; show the reasoning normally.
- Keep assumptions, domains, case conditions and explanatory setup outside the box unless they are inseparable from the statement. A reusable identity belongs in a reference box; a one-off calculation does not.
- In the two migrated Maths overview pages (Integrals and Applications of Derivatives), precede every boxed reference-formula display block with `{/* reference-formula */}`. The content check verifies the marker, box and worked-example separation.

## Internal search tags

Every overview/index and notes page (`index.md` / `index.mdx`) and every formula-sheet or rule-sheet page must declare a frontmatter `tags` array. These tags are search metadata only; they are hidden in the published UI by `integrations.tags.show: false` and must not be repeated as visible chips or prose.

- Add a separate tag for each meaningful main content heading and searchable named item: laws, formulas, reactions, definitions, classifications, standard forms, named tests and methods.
- Keep separate concepts separate. For example, `Henry` and `Raoult` are two separate tags; do not combine them into `Henry's law and Raoult's law`.
- Use precise names a student is likely to search (`Henry`, `Raoult`, `Bayes' theorem`, `Coulomb's law`, `Cannizzaro reaction`, `integration by parts`).
- Subject indexes should include the subject identity and the names of the published chapter topics listed there.
- Keep the list concise, accurate, de-duplicated and within the schema's 20-tag maximum.
- Do not add these tags to General MCQ, Boards Questions, JEE/NEET banks, derivations, diagrams/processes, resources or other page types.

## KaTeX — strict correctness

KaTeX correctness is mandatory, especially in Maths.

- Every mathematical expression must use valid single-dollar delimiters. Inline: $...$. Display math: a single $ on a line by itself before and after the expression.
- This includes variables, numbers with mathematical units, fractions, powers, subscripts, inequalities, vectors, matrices, table expressions, answer choices and worked steps.
- Never leave TeX commands such as \frac, \sqrt, \Delta, \mathrm, \ce or \boxed outside math delimiters.
- Do not use $$...$$, \(...\) or \[...\]. Do not mix delimiter styles.
- Check every opening/closing dollar sign, brace, command and environment. Do not assume a long page is valid because some expressions render.
- Use source-consistent notation. Define symbols, units, domains, sign conventions and validity conditions.
- Chemical species and reactions use mhchem inside math, for example $\ce{2H2 + O2 -> 2H2O}$.
- Multiline derivations use valid aligned or gathered environments. Alignment points must be correct. Do not start a row with a bare equals sign or nest math environments.
- Prefer a single combined fraction when a short reciprocal factor multiplies a simple derivative/rate fraction, especially when the numerator is 1. For example, write $-\frac{1}{a}\frac{d[A]}{dt}$ as $-\frac{d[A]}{a\,dt}$ when it improves readability.
- Preserve separate fraction factors in intermediate algebra when they make a transformation visible (for example, $(x/y)(a/b)$ in a working step). In the final simplified expression, multiply all numerator factors together and all denominator factors together (for example, $ac/bd$). Do not mechanically combine fractions when it makes the expression harder to read.
- In chapter-overview notes, box reusable reference formulas and identities as described above. Do not box worked-example final answers or intermediate working merely to emphasise the last line.

Visually review rendered math and run the KaTeX check. Fix syntax errors instead of replacing expressions with plain-text approximations.

## Derivations — PCM

Create derivations.md when the chapter contains meaningful derivations, proofs or standard results.

- Give full, reproducible steps; do not replace a derivation with prose or skip a transformation students must reproduce.
- Start from the correct law, definition, identity, diagram or assumption.
- State conditions, domains, units, sign conventions and limits affecting the result.
- Include a graph, physical sketch, circuit, ray diagram or other figure wherever it improves the derivation.
- Typeset the final result correctly in KaTeX.
- Do not manufacture derivations for chapters that do not need them.

## Diagrams and processes — Biology

Use diagrams-and-processes.md for useful biological diagrams, structures, pathways, cycles and ordered processes.

- Use a pre-made, scientifically accurate NCERT/official/scientific diagram whenever one exists and matches the concept. SVG is preferred; a clear PNG is explicitly allowed when it is more accurate/readable or is the source's native format.
- Verify anatomy, orientation, structures, labels, arrow directions, hierarchies and process order against NCERT and the subject syllabus before embedding. Prefer an established, traceable scientific illustration over improvised artwork.
- Never publish hand-drawn anatomical approximations or decorative pseudo-diagrams. Create a new Biology SVG only when a suitable accurate source cannot be found, and only after checking the biological content.
- Preserve source identity and attribution, exact direct source link, author/provider and licence/public-domain status where listed. Follow the maintainer-directed source authority rule for maintainer-supplied sources.
- Store downloaded assets in the chapter's `assets/` directory; externally hosted sourced diagrams may be embedded directly if stable and accessible. Always add meaningful alt text and a short source credit.
- **Screen-fit is mandatory:** images must use `max-width: 100%`, `height: auto`, preserve aspect ratio and ordinarily `max-height: min(70vh, 760px)`. Do not require horizontal scrolling to view a normal diagram. If content cannot remain legible at screen-fit size, use a more concise diagram or split it into separate figures.
- Never create a derivations page for Biology.

## STEM diagrams and image selection

Use the least-complex representation that preserves the scientific meaning and remains readable at normal screen width:

- **Simple, verifiable original diagrams:** prefer a custom `ThemeSvg` for uncomplicated graphs, plots, circuit/schematic diagrams, geometric sketches, ray paths, field-line sketches and flow diagrams when modest geometry is sufficient and every scientific relationship can be checked. Use active `--n0ct-*` palette tokens for strokes, fills, axes and accents. Keep the SVG canvas transparent; never add a white canvas/background rectangle or fixed root background. All text/labels must use theme-aware text tokens (such as `var(--n0ct-text-primary)` and `var(--n0ct-text-muted)`) rather than hardcoded black/white, so light mode has dark text and dark mode has light text. Verify contrast in both modes.
- **Complex or high-risk figures:** do not force anatomy, biological structures/processes, dense textbook plates, intricate apparatus, complex multi-branch circuitry or source-specific exam artwork into a hand-built ThemeSvg when exact reconstruction is uncertain. Use a trustworthy existing image from NCERT, an official examination/scientific source or a traceable educational publisher. Preserve the figure faithfully; use a stable source image and keep its original background where required. Include visible attribution/provenance and meaningful alt text. Never improvise anatomy.
- **Do not guess or approximate:** a visually plausible but inaccurate figure is worse than a sourced image. If no suitable source can be verified, leave the figure unchanged and record the exact blocker rather than inventing it.

- Inline custom SVG source into MDX with a raw asset import and render it through the repository's `ThemeSvg` component. Keep `<title>`, `<desc>`, `aria-labelledby`, a viewBox and valid IDs/references. Keep it within content width, preserve aspect ratio and normally below `70vh`.
- Every diagram/image, themed or static, must remain fully visible without horizontal scrolling. If its labels become unreadable when scaled, choose a better source or split the figure.

## Formula sheets — optional

Create `formula-sheet.md` when a chapter or subject benefits from a dedicated formula reference.

Use a consistent **setup / conditions → final result** layout. This is a separate rule for `formula-sheet.md`; do not apply it mechanically to the chapter-overview notes, which also box important reusable identities and criteria:

- Box only the final formula or final result that the student should recall or apply. Precede each boxed display-result block with the hidden source marker: use `{/* formula-result */}` in MDX pages and `<!-- formula-result -->` in Markdown pages. This lets the content validator check final results without requiring setup/case expressions to be boxed.
- Do not box definitions, substitutions, variable declarations, assumptions, domain restrictions, sign conventions, validity conditions, labels, case conditions or intermediate steps.
- When a result has several cases, show the case condition as ordinary unboxed mathematics, then put only that case's final formula in a box. Keep every case visually separate.
- A derivation or chain of transformations is not a formula card: leave its working unboxed and box only the last line/result.
- A standard identity may be left unboxed when it is only a supporting substitution or convention; box it only when the identity itself is a final reference result.
- Separate distinct variants with a real blank line / separate display-math block. Do not compress a long list of cases into one tightly packed aligned block.
- Related formulas may be grouped under a shared heading, but keep enough vertical spacing to distinguish each formula and each condition.

Keep symbol meanings, SI units, validity conditions and caveats adjacent to the relevant formula, outside the box. Do not add unrelated equations just to fill the sheet. Subject-level formula sheets may remain at `topics/<subject>/formula-sheet.md`.

## Rule sheets — optional

Create rule-sheet.md for useful rule systems such as IUPAC naming, reaction rules, conventions, classifications or decision procedures.

Use a table with whichever columns fit: **Rule/element**, **When to use**, **How to apply**, **Example**, and **Result/object**. Keep examples correct and sufficiently explicit. Do not create a rule sheet when there is no meaningful rule set.

## Resources — optional

Use resources.md for a small, curated set of useful external references: textbooks, official syllabus/papers, Hindi videos, question-bank references and supplementary learning material. Avoid link dumps. Actual notes and questions must remain useful without opening external links.

## Chapter diagrams and theme-aware assets

- Use custom palette-aware SVGs for original STEM schematics and graphs where theme adaptation adds value. Do not force sourced educational diagrams into hand-built ThemeSvg assets.
- Premade, scientifically accurate sourced diagrams may be SVG or PNG and may be embedded with an image element/Markdown where that best preserves the source. Include alt text and visible attribution.
- For custom SVGs, prefer chapter-local assets and import them as raw strings through `ThemeSvg`; use the `--n0ct-*` palette tokens, include accessible `<title>`, `<desc>` and `aria-labelledby`, and keep IDs and fragment references valid.
- All custom and sourced SVG/image renderings must be screen-fit: `max-width: 100%`, preserved aspect ratio and normally `max-height: min(70vh, 760px)`. Never require horizontal scrolling just to inspect the whole illustration.
- Public PWA PNG icons are a deliberate compatibility exception; they are app-install/notification assets, not chapter illustrations.

## Incremental root Formula Sheet synchronization

Whenever a chapter Formula Sheet is created or materially updated, update the matching subject-level root Formula Sheet index in the same change. Add an entry only after the chapter sheet has passed its syllabus/source and rendering checks; never pre-populate links for chapters that have not yet been generated and verified. The root index must list all and only the currently available, validated chapter sheets. This is an incremental update rule, not a bulk placeholder-generation task.


## Starlight-N0ct documentation components — mandatory

- Use `@n0ctanedev/starlight-n0ct/components/docs/Callout.astro` for notes, tips, cautions and syllabus boundaries. Use `tone="warning"` for CHSE-vs-entrance syllabus warnings, `tone="note"` for ordinary notes and `tone="tip"` for useful study cues. Do not use native Starlight `<Aside>` or `:::note`/`:::caution` when a N0ctane Callout can express the same information.
- Use `DocGrid` and `DocCard` from `@n0ctanedev/starlight-n0ct/components/docs/` for subject overview/navigation cards. Show the syllabus and subject Formula Sheet alongside actually published chapters.
- Use `Steps` for ordered multi-step procedures where it improves scanability; do not wrap ordinary short lists needlessly.
- Keep components in MDX pages and import them from documented package paths. Example:

```mdx
import Callout from '@n0ctanedev/starlight-n0ct/components/docs/Callout.astro';
<Callout tone="warning" title="Outside CHSE Odisha Board syllabus">
  This is additional JEE/NEET preparation, not CHSE Board core.
</Callout>
```
