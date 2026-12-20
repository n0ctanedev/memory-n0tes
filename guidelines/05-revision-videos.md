# 5. Revision videos

## Mandatory source and language policy

Use this source order for every subject and every revision-video slot:

1. **Physics Wallah (PW) first.** Search official PW channels and official PW-owned subchannels/verified branches. Relevant examples include Physics Wallah, PW Hindi Medium, PW Vidyapeeth Hindi Medium, NEET Wallah हिन्दी माध्यम, NCERT Wallah and Competition Wallah.
2. **Next Toppers second.** Use the official **Next Toppers - 12th Science** channel only when no suitable Hindi PW candidate is available for that specific slot.

These are the only permitted channel families. **Do not embed content from any other channel**, including independent educators, teacher-owned channels, other coaching institutes or otherwise reputable public educational channels. A maintainer-supplied link from another channel does not override this rule unless the maintainer explicitly asks for that specific exception.

**Hindi is mandatory.** The spoken teaching/narration must be in Hindi, with ordinary English scientific terms and formula names allowed. English titles, metadata or technical vocabulary do not make a Hindi lecture ineligible; an English-medium lecture or a lecture whose main instruction is English is not allowed. Do not infer language solely from the channel name or an English/Hindi title. Check a reliable public description, channel context, Hindi-medium label or other public evidence. When the spoken language cannot be established, choose another candidate rather than embedding it.

Search PW first for each slot, not merely once per chapter. Use Next Toppers only after the PW search for that slot yields no suitable Hindi candidate. Do not keep a non-approved/non-Hindi video simply because it was already embedded. If neither permitted source has a suitable Hindi candidate, leave the slot unfilled and record that exact search gap in resources.md; never fill it with a third-party channel.

## Required and optional video slots

Every chapter overview should aim to provide these distinct resources:

| Slot | Purpose | Runtime guidance |
|---|---|---|
| Quick Revision | A short recap of the chapter's main ideas and essential results | Prefer under 30 minutes when a suitable candidate exists |
| Chapter One-Shot | A coherent chapter-level teaching or revision session | Prefer a duration appropriate to chapter scope |
| Focused Revision | Optional recap of a named subtopic | Usually 15–20 minutes |
| Extended Chapter One-Shot | Optional slower session with worked questions | Usually 120–150 minutes |

Runtime bands are selection guidance, not validation gates. Add the best relevant eligible candidate even when it falls outside a preferred duration, but label the resource by what it actually covers. Do not pretend a long class is a short recap or that a subtopic lesson covers the whole chapter. Never use the same video twice in one chapter.

The Class XI Organic Foundations module is an explicit exception: it is a shallow prerequisite note and must not receive revision-video tabs or video resources.

## Best-effort inclusion and truthful metadata

- Add an eligible candidate as soon as a public listing or official channel post is found. Do not wait for every metadata field to become available.
- The permitted channel family and Hindi-language requirement are hard gates; missing runtime, date or educator metadata are not. Do not embed a video while its channel or spoken language is unresolved.
- A YouTube page that a research tool cannot fetch is not, by itself, evidence that the video is private or English-language.
- Keep only metadata that is actually available. For unknown fields, use "not listed" or omit the field; never guess a teacher, publication date, duration, channel affiliation or coverage details.
- Show an actual runtime in the tab label only when a reliable duration is available. Otherwise omit the duration.
- Keep a short source note in resources.md when a candidate's exact scope or metadata is incomplete. Do not put verification disclaimers, methodology notes or syllabus caveats underneath the embedded player.

## Public-access requirement — private videos are prohibited

- **Never embed a video that is explicitly marked Private, members-only, deleted, removed or unavailable to the public.**
- Prefer candidates with a public YouTube watch page or public listing on the official channel. If an available source explicitly reports that the video is private or unavailable, discard it and choose another candidate.
- Do not infer that a video is private from a tool/network fetch error, an unavailable preview, an embed restriction or a temporary playback problem.
- Do not claim that a video's public status was verified unless a public page or official public channel listing was actually observed.
- Recheck existing embedded IDs when refactoring. Remove or replace videos that violate the channel whitelist, Hindi-language rule or public-access requirement.

## Tabs and presentation

- Place the video selector at the top of a chapter's index.mdx, before the notes. Keep the Organic Foundations exception described above.
- Use Starlight Tabs and TabItem imported from @astrojs/starlight/components, with a chapter-specific syncKey.
- Use these semantic labels: Quick Revision, Chapter One-Shot, Focused Revision and Extended Chapter One-Shot. Add a runtime only when known.
- Embed with https://www.youtube-nocookie.com/embed/<video-id>. Use a descriptive iframe title and responsive player dimensions.
- Under each player, show exactly one concise credit line: <Channel> · <Educator> · Published: <date>. Use "not listed" for unknown metadata. Do not invent a value.
- Do not add summaries, syllabus caveats, scope notes, verification claims or other editorial text underneath a player or after the tab group.
- Keep only candidates that are relevant to the chapter and meet the channel, language and public-access rules. It is acceptable to leave an optional slot unfilled.

## Search and source recording

- Search PW official channels first, then the official Next Toppers - 12th Science channel for each required slot. Never broaden the search to unrelated channels.
- Record direct watch URL, video ID, title, official channel name, language evidence, and any known runtime/date/presenter. Distinguish confirmed metadata from unknown details.
- Record why a Next Toppers candidate was needed when a suitable PW candidate was not found for that slot.
- A video's presence in the overview is a revision aid, not proof that its entire content matches the CHSE syllabus. Keep the CHSE syllabus as the authority for exam scope.
