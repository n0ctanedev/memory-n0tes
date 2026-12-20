# 5. Revision videos

## Subject-level source preferences

Check these preferred sources first when selecting a suitable revision resource:

| Subject | Preferred source |
|---|---|
| Mathematics | Use both the official Next Toppers Class 12 / 12th Science channel and official PW channels/verified PW branches. Check Next Toppers first for the approved Maths teacher roster, then PW; use the best verified fit. |
| Physics | Use both official PW channels/verified PW branches and the official Next Toppers Class 12 / 12th Science channel. Prefer the verified PW/approved subject teacher where coverage and runtime fit. |
| Chemistry | Use both official PW channels/verified PW branches and the official Next Toppers Class 12 / 12th Science channel. Prefer the verified PW/approved subject teacher where coverage and runtime fit. |
| Biology | **PW is the first-choice and preferred source.** Search official PW channels, verified PW branch channels and verified PW teacher channels before considering another already-approved source.

These are mandatory search preferences within the strict source/teacher whitelist below, not permission to use an unverified channel or unsuitable video. PCM must search both PW and Next Toppers; Biology must prioritise PW. A PW branch channel is eligible when it is demonstrably part of the official PW network; do not reject it merely because it is not the flagship Physics Wallah channel. If no video meets chapter coverage, teacher, language and applicable fixed-slot runtime criteria, use another already-approved source or report the resource gap. Do not relax the whitelist or fixed bands for slots that define them.

## Strict source and teacher whitelist

Revision videos should come from these approved sources. A direct link explicitly supplied by the maintainer for a named chapter is also permitted as a one-off, chapter-specific override; this does not approve that provider for general video discovery:

1. **Official Physics Wallah (PW) YouTube channels and their verified branch channels**, including Physics Wallah, JEE Wallah, PW JEE English, PW Hindi Medium, NCERT Wallah and any additional branch channel whose official ownership/network status is demonstrably verified. The named examples are not an exhaustive list.
2. **Verified personal YouTube channels of established PW teachers**. Channel ownership and the teacher's PW affiliation must both be independently verified.
3. **The official Next Toppers Class 12 / 12th Science channel**.
4. **The official Science and Fun Education channel**.

Do not independently source other coaching providers, aggregators, unofficial re-upload channels or individual tutors—even when their videos match a desired duration. In particular, do not use All About Mathematics, VidyaWise / CBSEClass Videos, JEE Nexus / Unacademy, Vora Classes, Dear Sir or random recommendation-site channels, except when the maintainer explicitly supplies a specific link for one named chapter under the one-off override above.

### Approved Mathematics teachers

Prefer the established roster: **Tarun Khandelwal Sir, Sachin Jakhar Sir, Deependra Sir, Kuldeep Sir and Ushank Sir**. For other subjects, preserve the known subject-teacher preferences recorded by the project: **Rajwant Sir is preferred for Physics, with Ravi Sir explicitly approved by the maintainer as an alternative**, and **Tapur Ma'am for Chemistry**.

Do not select an unfamiliar teacher just to fill a slot. Adding a teacher or expanding the approved source list requires explicit maintainer approval. A teacher's personal channel is allowed only when ownership and affiliation are verified.

## Required and optional video slots

Every chapter overview must aim to provide the following four distinct resources. The first two are **mandatory**; the last two are optional enrichment.

| Slot | Status | Runtime | Purpose |
|---|---|---:|---|
| Rapid chapter revision | **Required** | Under 30 minutes | A complete, compressed pass through the chapter's core ideas and essential results |
| Full chapter one-shot | **Required** | Appropriate to chapter scope; no fixed upper limit | A coherent chapter-level teaching/revision session with examples |
| Focused micro-revision | Optional | 15–20 minutes | A genuinely focused subtopic recap; state its exact scope |
| Extended one-shot | Optional | 2–2.5 hours | A slower, more detailed chapter session with worked questions |

- The required rapid recap and required full one-shot are separate resources. Do not count one video twice to fill two slots.
- The full one-shot must be a genuine chapter-level lesson. Its duration should match the chapter's actual scope; large or difficult chapters may need a longer session. A single-subtopic class, a whole-subject marathon or a session covering unrelated chapters does not qualify.
- The optional micro-revision must focus on a clearly named subtopic. A complete-chapter rapid recap does not automatically count as the focused micro-revision.
- The optional extended video may be between 120 and 150 minutes. It is optional and does not replace the full one-shot requirement.
- Fixed runtime bands apply only to slots that explicitly specify a duration. Do not reject a suitable full-chapter one-shot merely because it runs longer than 90 minutes.
- If a required resource genuinely cannot be found, document the gap without adding a placeholder player. Never invent a video or claim a resource was verified when it was not.
- Optional slots may remain unfilled. State briefly when no suitable approved source was found; do not add a placeholder player.
- Use different approved channels for the rapid recap and full one-shot where suitable, and avoid repeating the same video in multiple slots.
- A direct video link explicitly supplied by the maintainer for a named chapter may be embedded as a one-off, chapter-specific source override. Preserve the link, do not infer missing metadata, and do not treat the exception as a change to the normal channel whitelist.

## Verification requirements

Before including a video, verify:

- Exact title and direct YouTube URL/video ID.
- The channel is one of the approved official channels, or the teacher-owned channel is independently verified.
- If a presenter is named, verify identity and approved-roster status. For videos uploaded directly by an official PW channel/verified PW branch or the official Next Toppers channel, an otherwise verified lesson may be selected when the video metadata does not name its educator; credit it as `Educator not listed` and do not guess the speaker. A named unapproved educator remains ineligible. A personal teacher channel still requires verified ownership and affiliation.
- Hindi/Hinglish language.
- Actual runtime, using YouTube metadata or a reliable complete duration record.
- Chapter coverage against the intended slot.
- Public accessibility; it must not be deleted, private, blocked or unrelated.

Show the verified actual runtime rounded to the nearest minute when it is available. If the runtime cannot be verified, omit it rather than guessing. Mark a runtime approximate only when it comes from a complete timestamp record rather than the platform's own duration metadata. Never infer runtime from the title or partial chapter timestamps.

A focused subtopic video must be labelled **Focused micro-revision** and name the exact subtopic. Do not imply that a focused video covers the full chapter.

Match the current Class XII chapter and exam scope. A CBSE/NCERT/JEE resource may cover overlapping concepts but does not prove CHSE-specific coverage. State curriculum and syllabus differences plainly.

## Tabs and presentation

- Place the video selector at the very top of each chapter's `index.mdx`, before the chapter notes.
- Use Starlight `Tabs` and `TabItem` imported from `@astrojs/starlight/components`, with a chapter-specific `syncKey`.
- Use semantic slot labels rather than channel names: `Quick Revision`, `Chapter One-Shot`, `Focused Revision` (when applicable), and `Extended Chapter One-Shot`. Put the actual runtime directly in the tab label when verified, for example `Quick Revision · 18 min`; omit the duration when it is not verifiable.
- Embed videos with a descriptive title using `youtube-nocookie.com`; keep the direct-watch link out of the tab body when the embedded player is already available.
- Under each player, show exactly one concise credit line in this format: `<Channel-name> · <educator name> · Published: <date>`. Do not add summaries, syllabus caveats, scope notes, language labels, verification/validation statements, sourcing notes, slot-status explanations or other editorial text below the player or after the tab group.
- Use the exact channel, educator and publication date only when they can be verified. When publication date is unavailable, write `Published: not listed`; do not estimate or invent a date. Do not invent a channel or teacher attribution—use an explicit `not listed` marker when a field cannot be verified.
- Show missing mandatory slots as text outside the tab group only when the maintainer asks for resource-gap reporting. Never create a fake player or placeholder tab.
- Preserve the actual videos and their direct IDs when changing labels or presentation. Keep the layout responsive and only load/show the selected tab's player.


## Non-negotiable multi-channel search procedure

- For Mathematics, Physics and Chemistry, search both the official Next Toppers Class 12 / 12th Science channel and PW's official channel network before marking a mandatory slot unavailable. Do not provide only Next Toppers simply because it was the previous default.
- For Biology, start with the PW channel network and PW-affiliated verified teachers. Only move to another already-whitelisted source after checking that PW does not have a candidate meeting the slot's syllabus, language, runtime and coverage requirements.
- For PW branch channels, verify official affiliation through PW cross-links, verified channel metadata or another authoritative PW channel. A familiar channel name alone is not verification.
- Keep one candidate per required slot unless the existing page has a valid reason to show additional options. Use Next Toppers and PW strategically across the chapter rather than embedding duplicate videos.


## Preferred-source fallback — strict

- If PW is the required preferred provider (always for Biology) but no candidate meets the fixed slot duration/coverage rules, do not stretch, relabel or silently count an over-length video as a compliant slot.
- Record the strongest verified PW alternative in that chapter's `resources.md` with exact channel, teacher when listed, publication date, actual/verified runtime, direct link and an explicit note explaining which required slot it exceeds or why it is not eligible.
- For Biology, keep the compliant approved-source fallback in the slot only when no eligible PW video exists; the PW alternative must still be documented and surfaced as supplementary. This preserves PW-first sourcing without corrupting the duration rules.
