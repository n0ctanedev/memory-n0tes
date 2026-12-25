import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = 'src/content/docs/topics';
const MARKS = new Map([
  ['2 Marks', 2],
  ['3 Marks', 3],
  ['5 Marks', 5],
]);

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) return walk(fullPath);
    return /boards-questions\.(?:md|mdx)$/.test(entry.name) ? [fullPath] : [];
  });
}

const files = walk(ROOT).sort();
const errors = [];
let totalQuestions = 0;

for (const file of files) {
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  let activeMark = null;
  let lastSectionOrder = 0;
  const counters = new Map();
  const markSectionCounts = new Map();
  let pageQuestions = 0;
  let seenMarkSections = new Set();

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const h2 = line.match(/^##\s+(.+?)\s*$/);
    if (h2) {
      const title = h2[1];
      if (MARKS.has(title)) {
        const mark = MARKS.get(title);
        const order = mark === 2 ? 1 : mark === 3 ? 2 : 3;
        if (order < lastSectionOrder) {
          errors.push(`${file}:${index + 1}: mark sections must appear in 2, 3, 5 order.`);
        }
        if (seenMarkSections.has(mark)) {
          errors.push(`${file}:${index + 1}: duplicate ${title} section.`);
        }
        seenMarkSections.add(mark);
        lastSectionOrder = order;
        activeMark = mark;
        counters.set(mark, 0);
        markSectionCounts.set(mark, 0);
      } else {
        activeMark = null;
      }
      continue;
    }

    if (!/^###\s+/.test(line)) continue;

    const question = line.match(/^###\s+(\d+) - (.+?)\s*$/);
    if (!question) {
      errors.push(`${file}:${index + 1}: every H3 must be a question heading in the exact "### <number> - <summary>" format.`);
      continue;
    }
    if (activeMark === null) {
      errors.push(`${file}:${index + 1}: question heading is outside a 2/3/5 Marks section.`);
      continue;
    }
    const number = Number(question[1]);
    const expected = (counters.get(activeMark) ?? 0) + 1;
    if (number !== expected) {
      errors.push(`${file}:${index + 1}: ${activeMark} question numbering must be sequential; expected ${expected}, found ${number}.`);
    }
    if (!question[2].trim() || question[2].trim().length < 4) {
      errors.push(`${file}:${index + 1}: question heading needs a concise, meaningful summary.`);
    }
    counters.set(activeMark, number);
    pageQuestions += 1;
    totalQuestions += 1;
    markSectionCounts.set(activeMark, (markSectionCounts.get(activeMark) ?? 0) + 1);
  }

  for (const [mark, count] of markSectionCounts) {
    if (count === 0) errors.push(`${file}: ${mark} section is empty; omit genuinely empty mark groups.`);
  }
  if (pageQuestions === 0) {
    errors.push(`${file}: no numbered questions were found.`);
  }
  if (seenMarkSections.size === 0) {
    errors.push(`${file}: no mark-wise question sections were found.`);
  }
}

if (errors.length) {
  console.error('Board question format validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Board question format passed: ${files.length} pages, ${totalQuestions} questions.`);
}
