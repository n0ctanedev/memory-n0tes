import { readdir, readFile } from "node:fs/promises";

const root = new URL("../src/content/docs/topics/", import.meta.url);
const errors = [];
let pageCount = 0;
let chapterCount = 0;

// These modules are intentionally single-page prerequisites, not full chapter folders.
// They must not be forced to contain a General MCQ bank.
const singlePagePrerequisiteModules = new Set(["chem/organic-basics"]);

async function readDir(directory) {
  try { return await readdir(directory, { withFileTypes: true }); }
  catch { return []; }
}

function checkFrontmatter(data, label) {
  if (!data.startsWith("---\n")) errors.push(label + ": missing frontmatter");
  if (!/^title:\s*.+$/m.test(data)) errors.push(label + ": missing title");
  if (!/^description:\s*.+$/m.test(data)) errors.push(label + ": missing description");
  if (/Content pending|Question bank pending|Extraction pending|Add only important/i.test(data)) {
    errors.push(label + ": unfinished placeholder content remains");
  }
}

function checkInternalSearchTags(data, label) {
  const frontmatter = data.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const tagBlock = frontmatter?.[1]?.match(/^tags:\s*\r?\n((?:[ \t]+-[^\r\n]*(?:\r?\n|$))+)/m);
  if (!tagBlock) {
    errors.push(label + ": missing internal search tags");
    return;
  }

  const tags = tagBlock[1].split(/\r?\n/)
    .map(line => line.replace(/^[ \t]*-[ \t]*/, '').trim())
    .filter(Boolean)
    .map(tag => tag.replace(/^(?:'([^']*)'|"([^"]*)")$/, (_match, single, double) => single ?? double));

  if (tags.length === 0) errors.push(label + ": internal search tags must not be empty");
  if (tags.length > 20) errors.push(label + ": has " + tags.length + " internal search tags; maximum is 20");
  const normalized = tags.map(tag => tag.toLocaleLowerCase());
  if (new Set(normalized).size !== normalized.length) {
    errors.push(label + ": internal search tags contain duplicate entries");
  }
}
function checkNoCollapsedQuestionContent(data, label) {
  const source = data
    .replace(/\x60{3}[\s\S]*?\x60{3}/g, "")
    .replace(/(^|\n)(~{3,})[^\r\n]*\r?\n[\s\S]*?\r?\n\2[ \t]*(?=\r?\n|$)/g, "$1")
    .replace(/\x60[^\x60]*\x60/g, "");

  if (/<\s*\/?\s*(?:details|summary)\b/i.test(source)) {
    errors.push(label + ": question banks must not use details/summary or collapsed answer/explanation containers");
  }
  if (/entrance-question|<\s*\/?\s*ExamBank\b|ExamBank\.astro/i.test(source)) {
    errors.push(label + ": legacy question wrappers are not allowed; use native Starlight Quiz blocks");
  }
}

function checkNoStandaloneQuizQuestionContent(data, label) {
  // Ignore fenced/inline code and content already contained by native Quiz components.
  const source = data
    .replace(/\x60{3}[\s\S]*?\x60{3}/g, "")
    .replace(/(^|\n)(~{3,})[^\r\n]*\r?\n[\s\S]*?\r?\n\2[ \t]*(?=\r?\n|$)/g, "$1")
    .replace(/\x60[^\x60]*\x60/g, "")
    .replace(/<Quiz\b[^>]*>[\s\S]*?<\/Quiz>/g, "")
    .replace(/<QuizResults\b[^>]*\/?>/g, "");

  const standaloneQuestion = [
    /^#{1,6}\s*(?:Q\d{1,3}\b|Question\s*\d+\b)/im,
    /^[ \t]*(?:Q\d{1,3}\b|Question\s*\d+\b)\s*(?:[.):—-]|$)/im,
    /^[ \t]*\d{1,3}[.)]\s+[^\r\n]*\?/m,
    /^[ \t]*\*\*(?:Question|Answer|Solution|Explanation)\b/im
  ];

  if (standaloneQuestion.some(pattern => pattern.test(source))) {
    errors.push(label + ": interactive question-bank content must remain inside native Quiz blocks; standalone Markdown questions/answers are not allowed");
  }
}

function checkQuizPage(data, label, minimum = 0) {
  checkNoCollapsedQuestionContent(data, label);
  checkNoStandaloneQuizQuestionContent(data, label);
  const matches = [...data.matchAll(/<Quiz\b([^>]*)>([\s\S]*?)<\/Quiz>/g)];
  const openingTags = [...data.matchAll(/<Quiz\b/g)].length;
  if (openingTags !== matches.length) errors.push(label + ": every interactive question must use a complete native Quiz block");
  const ids = new Set();

  for (const [index, match] of matches.entries()) {
    const props = match[1] ?? "";
    const body = match[2] ?? "";
    const id = props.match(/\bid\s*=\s*"([^"]+)"/)?.[1];
    if (!id) errors.push(label + ": Quiz " + (index + 1) + " has no stable ID");
    else if (ids.has(id)) errors.push(label + ": duplicate Quiz ID " + id);
    else ids.add(id);

    const choices = [...body.matchAll(/^[ \t]*[-*][ \t]+\[[xX ]\][^\r\n]*(?:\r?\n|$)/gm)];
    const keyedChoices = choices.filter(option => /^[ \t]*[-*][ \t]+\[[xX]\]/.test(option[0]));
    const blanks = [...body.matchAll(/\[\[[^\]\r\n]+\]\]/g)];
    if (choices.length > 0 && blanks.length > 0) errors.push(label + ": Quiz " + (index + 1) + " mixes choice and fill-in-the-blank formats");
    else if (choices.length > 0) {
      if (choices.length < 2) errors.push(label + ": Quiz " + (index + 1) + " needs at least two answer choices");
      if (!keyedChoices.length) errors.push(label + ": Quiz " + (index + 1) + " has no keyed choice");
      const lastOption = choices[choices.length - 1];
      const explanation = body.slice(lastOption.index + lastOption[0].length).replace(/^\s*---\s*/, "").trim();
      if (!explanation) errors.push(label + ": Quiz " + (index + 1) + " has no post-submission explanation");
    } else if (blanks.length > 0) {
      const separator = body.match(/\r?\n---\r?\n/);
      if (!separator) errors.push(label + ": fill-in Quiz " + (index + 1) + " is missing the plugin's --- post-answer separator");
      else if (!body.slice(separator.index + separator[0].length).trim()) errors.push(label + ": fill-in Quiz " + (index + 1) + " has no post-submission explanation");
    } else errors.push(label + ": Quiz " + (index + 1) + " has no supported choice or [[fill-in]] response");
  }

  if (matches.length) {
    const results = [...data.matchAll(/<QuizResults\b/g)];
    if (results.length !== 1) errors.push(label + ": expected exactly one QuizResults after the question bank");
    else if (data.indexOf("<QuizResults") < data.lastIndexOf("</Quiz>")) errors.push(label + ": QuizResults must appear after the final Quiz");
  }
  if (minimum > 0 && matches.length < minimum) errors.push(label + ": has " + matches.length + " native Quiz questions; minimum is " + minimum);
  return matches.length;
}

function checkEntrancePage(data, label) {
  const count = checkQuizPage(data, label);
  if (count < 20) {
    console.warn(label + ": " + count + " questions; below the research target of 20. Check resources.md for the completed source audit and documented shortfall. Do not add fillers to satisfy the target.");
  }
  return count;
}

function checkBoardsPage(data, label, minimum = 0) {
  checkNoCollapsedQuestionContent(data, label);
  const hasIndex =
    /^##\s+(?:Sections|Quick navigation|Quick index|Contents)\b/im.test(data) ||
    /^\*\*Sections\*\*/im.test(data);
  if (!hasIndex) errors.push(label + ": Boards Questions must begin with a section index/quick navigation");

  if (/<\s*\/?\s*Quiz(?:Results)?\b/i.test(data)) {
    errors.push(label + ": Boards Questions must use written-response Markdown, not native Quiz blocks or QuizResults");
  }

  const questions = [...data.matchAll(/^###\s+Q\d{2,3}\b[^\r\n]*$/gm)];
  if (minimum > 0 && questions.length < minimum) {
    errors.push(label + ": has " + questions.length + " numbered written-response questions; minimum is " + minimum);
  }

  for (const [index, question] of questions.entries()) {
    const start = question.index + question[0].length;
    const nextQuestion = questions[index + 1];
    const section = data.slice(start, nextQuestion ? nextQuestion.index : data.length);
    if (!/^\*\*(?:Answer|Solution)(?:[:.]?)\*\*/im.test(section)) {
      errors.push(label + ": Q" + String(index + 1).padStart(2, "0") + " has no clearly marked worked Answer/Solution");
    }
  }

  return questions.length;
}

async function checkFormulaSheet(file, label) {
  const data = await readFile(file, "utf8");
  const codeFree = data
    .replace(/\x60{3}[\s\S]*?\x60{3}/g, "")
    .replace(/\x60[^\x60]*\x60/g, "");
  const spans = [];
  codeFree.replace(/(?<!\$)\$[ \t]*\r?\n([\s\S]*?)\r?\n[ \t]*\$(?!\$)/g, (_m, tex) => {
    spans.push(tex);
    return "";
  });
  codeFree.replace(/(?<!\$)\$(?!\$)([^\n$]+?)\$(?!\$)/g, (_m, tex) => {
    spans.push(tex);
    return "";
  });
  // Subject-root Formula Sheets are compact catalogues: require substantial boxed formula
  // content, but allow unboxed inline conditions/notation alongside those results.
  const rootIndex = label.split("/").length === 2;
  const boxedCount = spans.filter(tex => /\\boxed\s*\{/.test(tex)).length;
  if (!spans.length) errors.push(label + ": formula sheet contains no KaTeX formulae");
  if (rootIndex && boxedCount < 12) {
    errors.push(label + ": subject Formula Sheet must contain at least 12 boxed formulas, not a link-only index");
  }

  // Newly migrated sheets mark their final display-result blocks. Legacy sheets
  // retain the previous all-boxed convention until refactored individually.
  const markers = [...codeFree.matchAll(/<!--\s*formula-result\s*-->|{\s*\/\*\s*formula-result\s*\*\/\s*}/g)];
  if (markers.length) {
    const markedResults = [...codeFree.matchAll(/(?:<!--\s*formula-result\s*-->|{\s*\/\*\s*formula-result\s*\*\/\s*})\s*\r?\n\s*\$[ \t]*\r?\n([\s\S]*?)\r?\n\s*\$(?!\$)/g)];
    if (markers.length !== markedResults.length) {
      errors.push(label + ": every formula-result marker must immediately precede one display-math block");
    }
    for (const [index, match] of markedResults.entries()) {
      if (!/\\boxed\s*\{/.test(match[1])) {
        errors.push(label + ": final formula-result " + (index + 1) + " is not boxed");
      }
    }
  } else if (!rootIndex) {
    for (const [index, tex] of spans.entries()) {
      if (!/\\boxed\s*\{/.test(tex)) {
        errors.push(label + ": legacy formula " + (index + 1) + " is not individually boxed");
      }
    }
  }

  if (/\\\(|\\\[|\$\$/.test(codeFree)) {
    errors.push(label + ": legacy or doubled KaTeX delimiters are not allowed");
  }
}

function checkReferenceFormulaNotes(data, label) {
  const markers = [...data.matchAll(/\{\s*\/\*\s*reference-formula\s*\*\/\s*\}/g)];
  const markedBlocks = [...data.matchAll(/\{\s*\/\*\s*reference-formula\s*\*\/\s*\}\s*\r?\n\s*\$[ \t]*\r?\n([\s\S]*?)\r?\n\s*\$(?!\$)/g)];

  if (markers.length !== markedBlocks.length) {
    errors.push(label + ": every reference-formula marker must immediately precede one display-math block");
  }
  for (const [index, match] of markedBlocks.entries()) {
    if (!/\\boxed\s*\{/.test(match[1])) {
      errors.push(label + ": reference formula " + (index + 1) + " is not boxed");
    }
  }

  const boxed = [...data.matchAll(/\\boxed\s*\{/g)];
  if (boxed.length !== markedBlocks.length) {
    errors.push(label + ": every boxed overview formula must have a reference-formula marker");
  }

  const workedExamples = [...data.matchAll(/^\*\*Worked (?:type|example)\b[^\n]*$/gm)];
  for (const example of workedExamples) {
    const rest = data.slice(example.index);
    const nextHeading = rest.slice(1).search(/^#{1,6}\s+/m);
    const section = nextHeading < 0 ? rest : rest.slice(0, nextHeading + 1);
    if (/\\boxed\s*\{/.test(section)) {
      errors.push(label + ": worked-example results must remain unboxed (" + example[0] + ")");
    }
  }
}

async function checkPage(file, subject, chapter, name) {
  const label = subject + (chapter ? "/" + chapter : "") + "/" + name;
  const data = await readFile(file, "utf8");
  pageCount++;
  checkFrontmatter(data, label);
  if (["index.md", "index.mdx", "formula-sheet.md", "formula-sheet.mdx", "calculus-formula-sheet.mdx", "rule-sheet.md"].includes(name)) {
    checkInternalSearchTags(data, label);
  }
  if (subject === "maths" && ["integrals", "applications-of-derivatives", "applications-of-integrals", "continuity-and-differentiability", "vector-algebra", "probability"].includes(chapter) && name === "index.mdx") {
    checkReferenceFormulaNotes(data, label);
  }

  if (name === "general-mcq.mdx") {
    const count = checkQuizPage(data, label);
    if (count < 25) console.warn(label + ": " + count + " questions; below the research target of 25. Document the source-backed shortfall; do not pad.");
  }
  if (["jee-mains.mdx", "jee-advanced.mdx", "neet.mdx"].includes(name)) {
    // Count only native Quiz blocks. Historical IIT-JEE archives are explicitly
    // exempt from the modern per-exam target because they are not current syllabus banks.
    const historicalAdvancedArchive =
      name === "jee-advanced.mdx" && /historical practice only|not current syllabus coverage/i.test(data);
    if (historicalAdvancedArchive) checkQuizPage(data, label);
    else checkEntrancePage(data, label);
  }
  if (name === "boards-questions.md" || name === "boards-questions.mdx") {
    // The Elements AOI Exercise 10 has 16 distinct printed subparts; do not pad it
    // to the 30-question minimum used by the other written-response Board banks.
    const boardTarget = subject === "maths" && chapter === "applications-of-integrals" ? 16 : 30;
    const count = checkBoardsPage(data, label);
    if (count < boardTarget) console.warn(label + ": " + count + " questions; below the research target of " + boardTarget + ". Document the source-backed shortfall; do not pad.");
  }
  if (["formula-sheet.md", "formula-sheet.mdx", "calculus-formula-sheet.mdx"].includes(name)) await checkFormulaSheet(file, label);
}

for (const subjectEntry of await readDir(root)) {
  if (!subjectEntry.isDirectory()) continue;
  const subject = subjectEntry.name;
  const subjectDir = new URL(subject + "/", root);
  const subjectFiles = await readDir(subjectDir);

  const hasChapters = subjectFiles.some(entry => entry.isDirectory());
  if (hasChapters) {
    const subjectIndex = ["index.md", "index.mdx"].find(name =>
      subjectFiles.some(entry => entry.isFile() && entry.name === name)
    );
    if (!subjectIndex) errors.push(subject + ": missing subject index");
    else await checkPage(new URL(subjectIndex, subjectDir), subject, "", subjectIndex);
  }

  const subjectFormulaSheets = subjectFiles.filter(item => item.isFile() && ["formula-sheet.md", "formula-sheet.mdx"].includes(item.name));
  if (subjectFormulaSheets.length > 1) errors.push(subject + ": duplicate root formula-sheet.md and formula-sheet.mdx; keep only one");
  for (const entry of subjectFormulaSheets) {
    await checkPage(new URL(entry.name, subjectDir), subject, "", entry.name);
  }

  const calculusFormulaSheet = subjectFiles.find(item => item.isFile() && item.name === "calculus-formula-sheet.mdx");
  if (calculusFormulaSheet) {
    await checkPage(new URL(calculusFormulaSheet.name, subjectDir), subject, "", calculusFormulaSheet.name);
  }

  for (const entry of subjectFiles.filter(item => item.isDirectory())) {
    const chapter = entry.name;
    const chapterDir = new URL(chapter + "/", subjectDir);
    const chapterFiles = await readDir(chapterDir);
    const names = chapterFiles.filter(item => item.isFile()).map(item => item.name);
    if (names.includes("formula-sheet.md") && names.includes("formula-sheet.mdx")) errors.push(subject + "/" + chapter + ": duplicate formula-sheet.md and formula-sheet.mdx; keep only one");
    if (names.includes("boards-questions.md") && names.includes("boards-questions.mdx")) {
      errors.push(subject + "/" + chapter + ": duplicate boards-questions.md and boards-questions.mdx; keep only one");
    }

    const overview = names.includes("index.mdx") ? "index.mdx" : names.includes("index.md") ? "index.md" : null;
    if (!overview) {
      errors.push(subject + "/" + chapter + ": missing chapter overview (index.mdx)");
      continue;
    }
    if (names.includes("index.mdx") && names.includes("index.md")) {
      errors.push(subject + "/" + chapter + ": duplicate index.md and index.mdx; keep only index.mdx");
    }
    const moduleKey = subject + "/" + chapter;
    if (singlePagePrerequisiteModules.has(moduleKey)) {
      const nestedFolders = chapterFiles.filter(item => item.isDirectory());
      if (names.length !== 1 || names[0] !== "index.mdx" || nestedFolders.length) {
        errors.push(moduleKey + ": this prerequisite module must contain only index.mdx (no question banks or standalone reference pages)");
      }
    } else if (!names.includes("general-mcq.mdx")) {
      errors.push(moduleKey + ": missing general-mcq.mdx");
    }

    chapterCount++;
    for (const name of names.filter(name => /\.(md|mdx)$/i.test(name))) {
      if (name === "index.md" || name === "index.mdx" ||
          name === "general-mcq.mdx" || name === "boards-questions.md" || name === "boards-questions.mdx" ||
          name === "derivations.md" || name === "diagrams-and-processes.md" ||
          name === "jee-mains.mdx" || name === "jee-advanced.mdx" ||
          name === "neet.mdx" || name === "formula-sheet.md" || name === "formula-sheet.mdx" ||
          name === "rule-sheet.md" || name === "resources.md") {
        await checkPage(new URL(name, chapterDir), subject, chapter, name);
      }
    }

    for (const legacy of ["mcqs.mdx", "important-questions.md", "questions.md"]) {
      if (names.includes(legacy)) errors.push(subject + "/" + chapter + ": legacy file " + legacy + " remains");
    }
  }
}

try {
  const config = await readFile(new URL("../n0ct.config.mjs", import.meta.url), "utf8");
  if (!/quizDefaults\s*:\s*\{[^}]*autoNumber\s*:\s*true/.test(config)) {
    errors.push("Quiz config: site-wide autoNumber must be enabled");
  }
  if (!/quizDefaults\s*:\s*\{[^}]*shuffle\s*:\s*true/.test(config)) {
    errors.push("Quiz config: site-wide answer shuffle must be enabled");
  }
  if (!/tags:\s*\{\s*show:\s*false\s*\}/.test(config)) {
    errors.push("Search tags: integrations.tags.show must be false so internal tags are hidden");
  }
  const searchWeights = config.match(/metaWeights:\s*\{\s*tags:\s*(\d+),\s*title:\s*(\d+),\s*description:\s*(\d+)/);
  if (!searchWeights || !(Number(searchWeights[1]) > Number(searchWeights[2]) &&
      Number(searchWeights[2]) > Number(searchWeights[3]) && Number(searchWeights[3]) > 1)) {
    errors.push("Search weights: require tags > title > description > default content weight (1)");
  }
} catch {
  errors.push("Quiz config: unable to read n0ct.config.mjs");
}

if (errors.length) {
  console.error("Content structure check failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("Content structure OK: " + chapterCount + " registered chapter folders and " + pageCount + " content/reference pages checked.");
  console.log("Question counts are advisory research targets, not CI quotas. Source-backed shortfalls are preferable to invented fillers; collapsed and legacy question wrappers are rejected.");
}
