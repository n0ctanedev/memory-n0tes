# 5. Revision videos

## Slot priorities and eligible sources

Use **spoken Hindi** for every embedded revision video. Hindi narration may naturally retain English scientific terminology, formula names and question text. Do not infer the spoken language from a channel name or video title alone; use the public video description, official channel context or a reliable public listing.

### Quick Revision

1. **Prefer the official Next Toppers - 12th Science channel.** Select a short, genuinely rapid-revision video that recaps the chapter's core ideas and results.
2. If no suitable public Hindi Next Toppers recap exists, use an official **Physics Wallah (PW)** channel or **Science and Fun (SnF)** candidate that genuinely serves the same quick-revision purpose.

### Chapter One-Shot

Use the best syllabus-relevant, public Hindi full-chapter lesson from:
- **Next Toppers - 12th Science**;
- **Physics Wallah (PW)**; or
- **Science and Fun (SnF)**.

Next Toppers is the preferred starting point, but a suitable PW or SnF lesson is valid when it gives better full-chapter coverage.

**Do not use PW Hindi-medium branch channels** such as PW Hindi Medium, PW UP Board / UP Board Wallah, or region/language-specific PW subchannels. A Hindi lecture is not the same as a PW Hindi branch channel. Use the main PW teaching channel or an eligible PW-owned educational channel that is not one of those Hindi-medium branches.

These source rules apply to Physics, Chemistry and Mathematics. Biology retains its separate PW-first preference as stated by the root guidelines.

## Required and optional slots

Every applicable chapter overview should aim to include:

| Slot | Purpose | Runtime guidance |
|---|---|---|
| Quick Revision | Concise recap of the full chapter or a clearly labelled part of a compound chapter | Prefer under 30 minutes |
| Chapter One-Shot | Full-chapter explanation/revision with the main syllabus concepts | Select the best complete lesson; no hard runtime gate |
| Focused Revision | Optional recap of one named subtopic | Usually 15–20 minutes |
| Extended Chapter One-Shot | Optional longer lesson with worked questions | Usually 120–150 minutes |

Runtime ranges are preferences, not hard validation gates. Label each item by what it actually covers. Never relabel a lengthy full lesson as a quick recap or a short segment as a complete one-shot. Do not reuse the same video in two slots.

For a chapter containing two distinct textbook parts (for example, Atoms and Nuclei), one Quick Revision tab may contain one clearly labelled public recap per part. The tab still represents one chapter quick-revision resource; do not merge unrelated videos or obscure what each clip covers.

The Class XI Organic Foundations page remains an explicit exception and receives no revision-video tabs.

## Metadata and public access

- Add eligible public candidates without waiting for every metadata field. The channel family, Hindi narration and relevance are hard requirements; unknown runtime, presenter or publication date is not.
- Keep only facts present in a public listing or official channel post. Use "not listed" or omit unknown details; never guess.
- Show runtime only when reliably known.
- Never embed a video explicitly marked private, members-only, deleted, removed or unavailable.
- A fetch/preview error, blocked embed or temporary playback failure does not by itself prove that a video is private or unavailable.
- Recheck every existing video ID during a chapter refactor. Remove candidates that violate channel, language, public-access or chapter-coverage rules.

## Tabs and presentation

- Every video preview must display the full **16:9** frame, including the complete thumbnail/player viewport. The shared `.video-frame` style must use `aspect-ratio: 16 / 9`, `width: 100%` and `overflow: hidden`; its iframe must fill the wrapper with `width: 100%`, `height: 100%`, `display: block` and no fixed pixel height. Never add `height="315"` or another fixed iframe height.

- Put the selector near the top of `index.mdx`, immediately after the H1 and before the chapter notes.
- Use Starlight `Tabs` and `TabItem` from `@astrojs/starlight/components`, with a unique chapter-specific `syncKey`.
- Use the exact required labels `Quick Revision` and `Chapter One-Shot`; optional slots use `Focused Revision` and `Extended Chapter One-Shot`.
- Embed with `https://www.youtube-nocookie.com/embed/<video-id>`, a descriptive iframe title and lazy loading. Use the chapter's `<div class="video-frame">` wrapper and **do not set a fixed pixel height** on the iframe. The wrapper owns a 16:9 aspect ratio; the iframe fills it at `width: 100%; height: 100%`. Do not use the default 315px height.
- Put one concise credit line below each player: `Channel · Educator · Published: date`. Use "not listed" when a field is unavailable. Do not place syllabus warnings, methodology notes, summaries or verification disclaimers under the player or after the tab group.
- If a required slot has no eligible public Hindi candidate, leave it empty and record the actual search gap in `resources.md`. Do not fill it with an ineligible channel.

## Source record

In each chapter's `resources.md`, keep one compact **Revision video record** table with the slot, direct watch link/title, official channel, presenter/date/runtime where known, and the language evidence. State that the spoken instruction is Hindi only when that is actually supported by the public source. Record a short reason when an optional slot remains empty.

A video helps students revise; it does not override the subject syllabus. Keep CHSE scope and entrance-only additions clearly separated in the chapter notes.
