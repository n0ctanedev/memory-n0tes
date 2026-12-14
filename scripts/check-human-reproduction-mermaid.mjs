// astro-mermaid transforms MDX fences for client rendering; Mermaid's own parser
// provides a focused syntax check independent of the repository-wide content audit.
import { readFile } from 'node:fs/promises';
import mermaid from 'mermaid';

const sourcePath = 'src/content/docs/topics/biology/human-reproduction/index.mdx';
const source = await readFile(sourcePath, 'utf8');
const lines = source.split(/\r?\n/);
const diagrams = [];
let heading = 'Unlabelled diagram';

for (let i = 0; i < lines.length; i += 1) {
  const current = lines[i].match(/^#{1,6}\s+(.+)$/);
  if (current) heading = current[1].trim();

  const fence = lines[i].match(/^(`{3,}|~{3,})mermaid\s*$/);
  if (!fence) continue;

  const marker = fence[1];
  const definition = [];
  let closed = false;

  for (i += 1; i < lines.length; i += 1) {
    if (lines[i].trim() === marker) {
      closed = true;
      break;
    }
    definition.push(lines[i]);
  }

  if (!closed) {
    throw new Error(`Unclosed Mermaid fence after heading: ${heading}`);
  }

  diagrams.push({ heading, definition: definition.join('\n').trim() });
}

const expectedHeadings = [
  'Spermatogenesis',
  'Hormonal control of spermatogenesis',
  'Oogenesis',
  'Menstrual cycle',
  'Fertilisation and early development',
  'Parturition and lactation',
];

if (diagrams.length !== expectedHeadings.length) {
  throw new Error(
    `Expected ${expectedHeadings.length} Mermaid diagrams in ${sourcePath}; found ${diagrams.length}.`,
  );
}

const actualHeadings = diagrams.map(({ heading }) => heading);
for (let i = 0; i < expectedHeadings.length; i += 1) {
  if (actualHeadings[i] !== expectedHeadings[i]) {
    throw new Error(
      `Diagram ${i + 1} should follow "${expectedHeadings[i]}"; found "${actualHeadings[i]}".`,
    );
  }
}

mermaid.initialize({ startOnLoad: false, securityLevel: 'strict' });

for (const [index, diagram] of diagrams.entries()) {
  const result = await mermaid.parse(diagram.definition);
  if (!result || typeof result.diagramType !== 'string') {
    throw new Error(`Mermaid did not recognise diagram ${index + 1}: ${diagram.heading}`);
  }
  process.stdout.write(`✓ ${diagram.heading} (${result.diagramType})\n`);
}

process.stdout.write(`Validated all ${diagrams.length} Human Reproduction Mermaid diagrams.\n`);
