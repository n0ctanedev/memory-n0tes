# 5. Revision videos

## Subject-level source preferences

Use these as search priorities, not hard gates:

| Subject | Preferred source |
|---|---|
| Mathematics | Search the official Next Toppers Class 12 / 12th Science channel and official PW channels/verified PW branches. |
| Physics | Search official PW channels/verified PW branches and the official Next Toppers Class 12 / 12th Science channel. |
| Chemistry | Search official PW channels/verified PW branches and the official Next Toppers Class 12 / 12th Science channel. |
| Biology | Search PW official channels, verified PW branches and PW-affiliated teacher channels first; then use another relevant public educational source when it is the best available candidate. |

A suitable candidate should be added when found. Do not leave a required video slot empty merely because a preferred channel has not finished publishing, some metadata is missing, or a full verification pass has not been completed.

## Preferred channels and educators

Prefer these sources when they have a relevant candidate:

1. Official Physics Wallah (PW) YouTube channels and verified branch channels, including Physics Wallah, JEE Wallah, PW JEE English, PW Hindi Medium, NCERT Wallah and Competition Wallah.
2. Public channels of established PW teachers and the official teacher-owned channel where identifiable.
3. The official Next Toppers Class 12 / 12th Science channel.
4. The official Science and Fun Education channel.

These providers are preferred, not an exclusive whitelist. When a useful candidate is found from another established educational provider, it may be embedded rather than delaying the chapter. Record the channel as it is presented by YouTube; do not imply affiliation or endorsement that has not been confirmed. A link supplied directly by the maintainer for a named chapter may always be used as a one-off chapter-specific override.

Known teacher preferences remain useful hints: for Mathematics, prefer Tarun Khandelwal Sir, Sachin Jakhar Sir, Deependra Sir, Kuldeep Sir and Ushank Sir; for Physics, Rajwant Sir is preferred and Ravi Sir is an approved alternative; for Chemistry, Tapur Ma'am is a preferred teacher. These preferences must not prevent a relevant public candidate from being added.

## Required and optional video slots

Every chapter overview should aim to provide these distinct resources:

| Slot | Purpose | Runtime guidance |
|---|---|---|
| Quick Revision | A short recap of the chapter's main ideas and essential results | Prefer under 30 minutes when a suitable candidate exists |
| Chapter One-Shot | A coherent chapter-level teaching or revision session | Prefer a duration appropriate to chapter scope |
| Focused Revision | Optional recap of a named subtopic | Usually 15–20 minutes |
| Extended Chapter One-Shot | Optional slower session with worked questions | Usually 120–150 minutes |

Runtime bands are selection guidance, not validation gates. Add the best relevant candidate available even when it falls outside a preferred duration. Label the resource by what it actually covers; do not pretend a long class is a short recap or that a subtopic lesson covers the whole chapter. Never use the same video twice in one chapter.

The Class XI Organic Foundations module is an explicit exception: it is a shallow prerequisite note and must not receive revision-video tabs or video resources.

## Best-effort inclusion — do not wait for validation

- Add a relevant candidate as soon as it is found. Do not wait for a complete verification pass of title, channel ownership, teacher identity, publication date, exact runtime, language, or every chapter timestamp.
- Search results, a public official-channel post, or another accessible public listing are enough to identify a candidate and proceed. A YouTube page that a research tool cannot fetch is not, by itself, evidence that the video is private.
- Keep any metadata that is actually available. For unknown fields, use "not listed" or omit the field; never guess a teacher, publication date, duration, channel affiliation or coverage details.
- Show an actual runtime in the tab label only when a reliable duration is available. Otherwise omit the duration rather than infer it from a title or partial timestamps.
- Keep a short source note in resources.md when a candidate's metadata or exact scope is incomplete. Do not put verification disclaimers, methodology notes or syllabus caveats underneath the embedded player.
- The preferred providers and teachers above guide discovery; a missing preferred-source result is not a reason to stop searching or leave the tab empty.

## Public-access requirement — private videos are prohibited

- **Never embed a video that is explicitly marked Private, members-only, deleted, removed or unavailable to the public.**
- Prefer candidates with a public YouTube watch page, public search listing or a link published by the channel itself. If an available source explicitly reports that the video is private or unavailable, discard it and choose another candidate.
- Do not infer that a video is private from a tool/network fetch error, an unavailable preview, an embed restriction or a temporary playback problem. These are not equivalent signals.
- Do not claim that a video's public status was verified unless a public page or public channel listing was actually observed. When status is unresolved, choose a different candidate with a public signal rather than claiming certainty.
- Recheck existing embedded IDs when refactoring. Replace any confirmed private/deleted/unavailable video and update its source note.

## Tabs and presentation

- Place the video selector at the top of a chapter's index.mdx, before the notes. Keep the Organic Foundations exception described above.
- Use Starlight Tabs and TabItem imported from @astrojs/starlight/components, with a chapter-specific syncKey.
- Use these semantic labels: Quick Revision, Chapter One-Shot, Focused Revision and Extended Chapter One-Shot. Add a runtime only when known.
- Embed with https://www.youtube-nocookie.com/embed/<video-id>. Use a descriptive iframe title and responsive player dimensions.
- Under each player, show exactly one concise credit line: <Channel> · <Educator> · Published: <date>. Use "not listed" for unknown metadata. Do not invent a value.
- Do not add summaries, syllabus caveats, scope notes, verification claims or other editorial text below a player or after the tab group.
- Keep only candidates that are relevant to the chapter. A public candidate is preferred over an empty slot; it is acceptable to document an imperfect fit accurately.

## Search and source recording

- For Mathematics, Physics and Chemistry, search both Next Toppers and PW where practical. For Biology, prioritise PW, then broaden to other relevant public education channels.
- Record direct watch URL, video ID, the title/channel information available, any known runtime/date/presenter and a brief note when the fit is imperfect.
- A video's presence in the overview is a revision aid, not proof that its entire content matches the CHSE syllabus. Keep the CHSE syllabus as the authority for exam scope.
- Keep the overview clean: source and discovery notes belong in resources.md, not below the player.
