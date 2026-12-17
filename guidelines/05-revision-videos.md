# 5. Revision videos

## Subject-level source preferences

Check these preferred sources first when selecting a suitable revision resource:

| Subject | Preferred source |
|---|---|
| Mathematics | Official Next Toppers Class 12 / 12th Science channel |
| Physics | Official Next Toppers Class 12 / 12th Science channel |
| Chemistry | Official Next Toppers Class 12 / 12th Science channel |
| Biology | Official Physics Wallah (PW) channels and verified PW teacher channels |

These are preferences within the strict source/teacher whitelist below, not permission to use an unverified channel or unsuitable video. If the preferred source has no video that meets the required chapter coverage, teacher, language and runtime criteria, select another approved source or report the resource gap. Do not relax the whitelist or runtime rules.

## Strict source and teacher whitelist

Revision videos may come **only** from these sources:

1. **Official Physics Wallah (PW) YouTube channels**, including verified channels such as Physics Wallah, JEE Wallah, PW JEE English, PW Hindi Medium, NCERT Wallah and other channels demonstrably in PW's official channel network.
2. **Verified personal YouTube channels of established PW teachers**. Channel ownership and the teacher's PW affiliation must both be independently verified.
3. **The official Next Toppers Class 12 / 12th Science channel**.
4. **The official Science and Fun Education channel**.

Do not use other coaching providers, aggregators, unofficial re-upload channels or individual tutors—even when their videos match the desired duration. In particular, do not use All About Mathematics, VidyaWise / CBSEClass Videos, JEE Nexus / Unacademy, Vora Classes, Dear Sir or random recommendation-site channels.

### Approved Mathematics teachers

Prefer the established roster: **Tarun Khandelwal Sir, Sachin Jakhar Sir, Deependra Sir, Kuldeep Sir and Ushank Sir**. For other subjects, preserve the known subject-teacher preferences recorded by the project: **Rajwant Sir is preferred for Physics, with Ravi Sir explicitly approved by the maintainer as an alternative**, and **Tapur Ma'am for Chemistry**.

Do not select an unfamiliar teacher just to fill a slot. Adding a teacher or expanding the approved source list requires explicit maintainer approval. A teacher's personal channel is allowed only when ownership and affiliation are verified.

## Required and optional video slots

Every chapter overview must aim to provide the following four distinct resources. The first two are **mandatory**; the last two are optional enrichment.

| Slot | Status | Runtime | Purpose |
|---|---|---:|---|
| Rapid chapter revision | **Required** | Under 30 minutes | A complete, compressed pass through the chapter's core ideas and essential results |
| Full chapter one-shot | **Required** | 60–90 minutes (1–1.5 hours) | A coherent chapter-level teaching/revision session with examples |
| Focused micro-revision | Optional | 15–20 minutes | A genuinely focused subtopic recap; state its exact scope |
| Extended one-shot | Optional | 2–2.5 hours | A slower, more detailed chapter session with worked questions |

- The required rapid recap and required full one-shot are separate resources. Do not count one video twice to fill two slots.
- The full one-shot must be a genuine chapter-level lesson. A single-subtopic class, a whole-subject marathon or a session covering unrelated chapters does not qualify.
- The optional micro-revision must focus on a clearly named subtopic. A complete-chapter rapid recap does not automatically count as the focused micro-revision.
- The optional extended video must be between 120 and 150 minutes. A four- or five-hour lecture is not a substitute.
- These runtime bands are strict. Do not widen a duration range or use a non-approved channel/teacher to make a slot appear complete.
- If a mandatory resource cannot be found, keep the slot explicitly marked **not yet sourced** in the overview and resources page, record the search limitation, and report the chapter as having an outstanding resource gap. Never invent a video or claim the chapter meets the requirement.
- Optional slots may remain unfilled. State briefly when no suitable approved source was found; do not add a placeholder player.
- Use different approved channels for the rapid recap and full one-shot where suitable, and avoid repeating the same video in multiple slots.

## Verification requirements

Before including a video, verify:

- Exact title and direct YouTube URL/video ID.
- The channel is one of the approved official channels, or the teacher-owned channel is independently verified.
- Teacher identity and approved-roster status.
- Hindi/Hinglish language.
- Actual runtime, using YouTube metadata or a reliable complete duration record.
- Chapter coverage against the intended slot.
- Public accessibility; it must not be deleted, private, blocked or unrelated.

Show the verified actual runtime rounded to the nearest minute. Mark a runtime approximate only when it comes from a complete timestamp record rather than the platform's own duration metadata. Never infer runtime from the title or partial chapter timestamps.

A focused subtopic video must be labelled **Focused micro-revision** and name the exact subtopic. Do not imply that a focused video covers the full chapter.

Match the current Class XII chapter and exam scope. A CBSE/NCERT/JEE resource may cover overlapping concepts but does not prove CHSE-specific coverage. State curriculum and syllabus differences plainly.

## Tabs and presentation

- Place the video selector at the very top of each chapter's `index.mdx`, before the chapter notes.
- Use Starlight `Tabs` and `TabItem` imported from `@astrojs/starlight/components`, with a chapter-specific `syncKey`.
- Use semantic slot labels rather than channel names: `Quick Revision`, `Chapter One-Shot`, `Focused Revision` (when applicable), and `Extended Chapter One-Shot`. Put the actual runtime directly in the tab label, for example `Quick Revision · 18 min`.
- Embed videos with a descriptive title using `youtube-nocookie.com`; keep the direct-watch link out of the tab body when the embedded player is already available.
- Under each player, show exactly one concise credit line in this format: `<Channel-name> · <educator name> · Published: <date>`. Do not add summaries, syllabus caveats, scope notes, language labels, verification/validation statements, sourcing notes, slot-status explanations or other editorial text below the player or after the tab group.
- Use the exact channel, educator and publication date only when they can be verified. When publication date is unavailable, write `Published: not listed`; do not estimate or invent a date. Do not invent a channel or teacher attribution—use an explicit `not listed` marker when a field cannot be verified.
- Show missing mandatory slots as text outside the tab group only when the maintainer asks for resource-gap reporting. Never create a fake player or placeholder tab.
- Preserve the actual videos and their direct IDs when changing labels or presentation. Keep the layout responsive and only load/show the selected tab's player.
