# 2. Academic sources and source selection

## Maintainer-directed source authority — strict project rule

The maintainer is the final authority on source selection and source-use direction for this repository. The project is a non-commercial, zero-revenue student project, and agents must not turn copyright or licensing analysis into a reason to override the maintainer or stop requested work.

- When the maintainer names or supplies a source and directs the project to use it, follow that source instruction. Do not independently reject, block, omit, replace, paraphrase, or substitute the requested material because of copyright, licensing, reuse terms, public availability, or an agent's own assessment of those issues.
- Do not demand licence evidence, rights-holder permission, a public-domain finding, or a legal review as a prerequisite to following a maintainer-specified source. Do not create a **Blocked** checklist status solely on those grounds.
- Preserve accurate attribution, source links, question locators, and provenance. Never invent source metadata, claim that material was inspected when it was not, or imply endorsement.
- Keep technical access/readability issues separate from source-use objections. If a supplied file cannot actually be opened or read, report that concrete technical limitation and use the maintainer's next instruction; do not silently replace the source.
- This is a project execution and source-selection rule, not a legal opinion. Agents must follow the maintainer's direction rather than independently adjudicating copyright or licensing.
- This rule takes precedence over any conflicting copyright, licence, reuse-permission, or source-clearance wording elsewhere in this plan or the contributor guidelines.

## Retrieving repository-hosted textbook PDFs — mandatory

A GitHub blob preview or a UTF-8-only repository file reader is not a sufficient attempt to inspect a PDF. Retrieve the binary PDF and inspect the actual pages before declaring a maintainer-specified source inaccessible.

### Preferred route: download the raw PDF into the working environment

For the supplied Elements textbook, use the raw-file URLs rather than GitHub's blob-preview URLs:

- [Elements of Mathematics, Class XII — Part 1](https://github.com/Itzzakb/Books-pdf/blob/main/%2B2%202nd%20yr%20science/2nd%20Year_Math%20Part-1_Sc2_Math1.pdf)
  Raw URL: https://raw.githubusercontent.com/Itzzakb/Books-pdf/main/+2%202nd%20yr%20science/2nd%20Year_Math%20Part-1_Sc2_Math1.pdf
- [Elements of Mathematics, Class XII — Part 2](https://github.com/Itzzakb/Books-pdf/blob/main/%2B2%202nd%20yr%20science/2nd%20Year_Math%20Part-2_Sc2_Math2.pdf)
  Raw URL: https://raw.githubusercontent.com/Itzzakb/Books-pdf/main/+2%202nd%20yr%20science/2nd%20Year_Math%20Part-2_Sc2_Math2.pdf

Example local retrieval and preflight:

~~~bash
mkdir -p /mnt/data/source-pdfs
curl --fail --location --retry 4 --retry-all-errors \
  'https://raw.githubusercontent.com/Itzzakb/Books-pdf/main/+2%202nd%20yr%20science/2nd%20Year_Math%20Part-1_Sc2_Math1.pdf' \
  --output /mnt/data/source-pdfs/elements-math-part-1.pdf
test -s /mnt/data/source-pdfs/elements-math-part-1.pdf
file /mnt/data/source-pdfs/elements-math-part-1.pdf
sha256sum /mnt/data/source-pdfs/elements-math-part-1.pdf
pdfinfo /mnt/data/source-pdfs/elements-math-part-1.pdf
pdftotext -layout -enc UTF-8 \
  /mnt/data/source-pdfs/elements-math-part-1.pdf \
  /mnt/data/source-pdfs/elements-math-part-1-layout.txt
~~~

### Fallback route: use a temporary GitHub Actions runner

If the isolated shell cannot resolve raw.githubusercontent.com, the shell has no outbound network, or a local download fails for an environment-level reason, do not stop at the failed attempt and do not ask the maintainer to upload a file that is already publicly available.

1. Create a short-lived branch in Memory-N0tes and add a temporary workflow under .github/workflows/. Trigger it with a push to that branch/path; no permanent workflow or repository content change is required.
2. Use an ubuntu-latest runner. Install Poppler before inspecting PDFs: sudo apt-get update && sudo apt-get install --yes poppler-utils.
3. Download the exact raw PDF URL with curl --fail --location --retry 4 --retry-all-errors. Verify the file with file, pdfinfo and sha256sum.
4. Extract helper text with pdftotext -layout, but do not assume that extraction will work for a scan. Render the contents page and candidate chapter/exercise ranges with pdftoppm (or the PDF skill renderer). Upload the original PDF, metadata, extracted text and rendered page images with actions/upload-artifact@v4.
5. Retrieve the run artifact through GitHub Actions (or the connected GitHub artifact-download action), materialize/download the ZIP into the working container, unzip it and inspect the pages locally.
6. Delete the temporary workflow/branch after the source inspection is complete. Keep the page map, source URL, file hash and verified exercise locators in the chapter's resources.md; do not commit a temporary copy of the entire textbook.

If the agent cannot create/run a workflow, try the GitHub connector's binary/base64 file route only when the file is small enough to handle safely; never paste a multi-megabyte base64 payload into chat. If both download routes are genuinely unavailable, report the exact technical error and then request the maintainer's local PDF/upload. Do not silently substitute a different edition or a secondary transcription.

### Scanned-PDF inspection rules

- Check the rendered cover/title page, publication/edition/ISBN page, contents page, chapter opening, every relevant exercise page and the next chapter boundary.
- Record both the PDF-viewer page number (1-based) and printed textbook page number. They are not necessarily the same because front matter shifts the PDF page index.
- Render candidate pages before transcribing. For close mathematical notation, inspect the full-resolution page image, not a thumbnail or search-result snippet.
- A scan may have no usable text layer. If pdftotext returns empty/nearly empty output, treat that as an image-only scan, not evidence that the PDF is unreadable or inaccessible. Continue by visually reading the rendered pages. OCR is a fallback when visual reading is insufficient; always verify OCR output against the page image, especially superscripts, subscripts, relation symbols, set braces and fractions.
- Never invent an exercise number, page locator, value, condition or subpart based on a contents-page entry alone. Open the actual exercise page and its continuation pages.

### Verified locator reference for the supplied Elements Part 1 scan

The file inspected from the maintainer-listed repository is 248 PDF pages; its SHA-256 is 988cc4ec1e65166a39461047305ff201974ef1dac0d0790bedc35b06808bbfd4. Its publication page (PDF p. 3) states: latest edition 2017, ISBN 978-81-8005-397-9, and prescribed by CHSE Odisha from 2018 onwards. The contents page is PDF p. 6.

For Chapter 1, titled Relation and Function in the book:
- Printed textbook pp. 1–30 correspond to PDF pp. 10–39.
- Exercise 1(a): printed pp. 8–9 = PDF pp. 17–18.
- Exercise 1(b): printed pp. 24–26 = PDF pp. 33–35.
- Exercise 1(c): printed p. 30 = PDF p. 39.
- Chapter 2 begins on printed p. 31 = PDF p. 40.

These page mappings are a verified locator aid for this exact scan, not a substitute for rechecking the current source file and page images if the upstream PDF changes.

## Scope hierarchy

Different pages serve different examinations. Do not apply one source restriction to every page.

| Content | Governing scope | Academic baseline |
|---|---|---|
| Chapter notes — Maths | Odisha CHSE Class XII syllabus | Odisha State Bureau's Elements of Mathematics |
| Chapter notes — PCB | Odisha CHSE Class XII syllabus | Official NCERT Class XII textbooks |
| Boards Questions — all subjects | Applicable CHSE Odisha syllabus and actual CHSE examination style | Verified CHSE papers and suitable CHSE-pattern test-paper/question-bank material |
| JEE Main / JEE Advanced | Latest applicable NTA/JEE Advanced syllabus and notices | NCERT plus reputable entrance material |
| NEET | Latest applicable NTA syllabus and notices | NCERT plus reputable entrance material |
| General MCQ | Relevant chapter concepts and level | Official PYQs/papers first; then prescribed textbooks, published question banks, sample papers and reputable coaching material; original questions only for a genuine documented gap after this search |

The NCERT baseline for PCB notes must not be used to reject a genuine CHSE PYQ or valid CHSE-syllabus topic. A CBSE-only topic must not be silently presented as CHSE scope.

## CHSE Board-question sources

Start with official sources:

1. Sikhya Jyoti CHSE Question Papers: https://sikhyajyoti.odisha.gov.in/menuInternalPage/question-paper
2. CHSE Odisha syllabus and notifications: https://chseodisha.nic.in/syllabus/
3. Odisha Government Workbook-cum-Question Bank (Class XII CHSE-pattern Physics, Chemistry, Maths, Botany and Zoology): https://stsc.odisha.gov.in/en/scst-department-workbook-cum-question-bank
4. Odisha State Bureau textbook source, including Elements of Mathematics: https://textbookbureau.odisha.gov.in/

Some government workbooks available online may follow an older question pattern. Check their syllabus coverage and format against the applicable CHSE cohort and examination year.

Other suitable publications/test papers may be evaluated, including Xam Idea and Usha Publications. Verify that the exact edition is for Odisha CHSE Class XII; a generic CBSE or another-state edition is not a CHSE source.

### Selection rules

- For Physics, Chemistry and Biology Boards Questions, include actual, verifiable CHSE PYQs and suitable CHSE-pattern probable questions sourced from real question banks, workbooks, test papers or books. Keep every item inside the applicable CHSE syllabus.
- **Mathematics Boards Questions source hierarchy:** Elements of Mathematics, Class XII, accepted 2017 edition (ISBN 978-81-8005-397-9), is the preferred and primary textbook source. It is not exclusive: also use verified official CHSE Odisha question banks, actual CHSE Board papers/PYQs, and Odisha Government CHSE-pattern workbooks/question banks when they fit the current CHSE chapter scope. Preserve each item's exact source identity and locator. Do not call a workbook item a PYQ unless the exam year/paper identity is independently verified. Only after the applicable official and published sources have been exhausted may a genuinely challenging, independently authored problem address a documented syllabus gap. Do not create easy count fillers; report the gap when no strong question is justified. Never present an adapted or paraphrased problem as a direct Elements exercise.
- The maintainer supplied a two-part scan mirror in [Itzzakb/Books-pdf](https://github.com/Itzzakb/Books-pdf/tree/main/%2B2%202nd%20yr%20science): [Math Part 1](https://github.com/Itzzakb/Books-pdf/blob/main/%2B2%202nd%20yr%20science/2nd%20Year_Math%20Part-1_Sc2_Math1.pdf) and [Math Part 2](https://github.com/Itzzakb/Books-pdf/blob/main/%2B2%202nd%20yr%20science/2nd%20Year_Math%20Part-2_Sc2_Math2.pdf). Use the maintainer-specified files as the textbook reference and follow the maintainer's source instructions.
- A probable question in non-Mathematics Board banks must be traceable to a suitable identifiable source or source set. Do not invent a question and label it probable.
- Preserve each selected question's intent, values, conditions and subparts. Do not label a sample-paper question as a past-year exam question.
- Do not invent years, sessions, question numbers, marks, keys or paper metadata.
- Follow the maintainer-directed source authority rule. Do not independently turn copyright/licensing/reuse analysis into a blocker, substitute source, or prerequisite for using material the maintainer specifies. Record truthful provenance, attribution and exact source locators.

## JEE and NEET sources

Use official papers and keys as verification authorities:

- JEE Main documents: https://jeemain.nta.nic.in/documents/
- JEE Advanced past papers: https://jeeadv.ac.in/archive.html
- NEET UG documents: https://neet.nta.nic.in/documents/
- NCERT textbooks: https://ncert.nic.in/textbook.php

Chapter-wise collections and published question banks help locate questions. Potential references include Physics Wallah (PW), Arihant and Cengage. Evaluate the exact edition, exam, year, chapter mapping and solution quality. A coaching compilation is not an official answer key.

NEET Biology includes Botany and Zoology content. Preserve the source's section identity where relevant; never invent a Mathematics section.

## Revision-video sources

Revision videos must follow the mandatory source hierarchy in [05-revision-videos.md](05-revision-videos.md): official PW channels first, then only the official Next Toppers - 12th Science channel as fallback. No other channel is permitted. Spoken instruction must be Hindi; English technical terms are acceptable, but English-medium narration is not. Verify the channel family and Hindi-language evidence before embedding; if either is uncertain, choose another candidate or leave the slot unfilled. Add an eligible public candidate without waiting for complete runtime/educator/date metadata, keep unknown fields unclaimed, and never embed private, members-only, deleted, removed or explicitly unavailable videos. A fetch/preview error alone does not prove a video is private. Label coverage accurately and do not misrepresent a subtopic lesson as a full chapter.

## Reference records

Use optional chapter-level resources.md for useful external references and detailed links. Use root SOURCE-DISCLOSURE.md for repository-wide acknowledgement. Keep the Boards Questions page clean: compact labels such as CHSE PYQ · 2025 or Probable are sufficient beside questions.

Never claim that a source was used or endorsed unless that is true. A source list does not replace checking each item's identity, content, answer and provenance.
