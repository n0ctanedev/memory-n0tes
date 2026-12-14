// astro-mermaid transforms MDX fences for client rendering; Mermaid's own parser
// provides a focused syntax check independent of the repository-wide content audit.
// Mermaid's DOMPurify dependency needs a DOM at module initialisation time.
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('', { pretendToBeVisual: true });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.Node = dom.window.Node;
globalThis.Element = dom.window.Element;
globalThis.HTMLElement = dom.window.HTMLElement;
globalThis.SVGElement = dom.window.SVGElement;
globalThis.DOMParser = dom.window.DOMParser;
globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window);
globalThis.requestAnimationFrame = dom.window.requestAnimationFrame.bind(dom.window);
globalThis.cancelAnimationFrame = dom.window.cancelAnimationFrame.bind(dom.window);

// DOMPurify resolves to an instance when it sees the installed global window,
// and to a factory otherwise; support either module shape without weakening sanitization.
const domPurifyExport = (await import('dompurify')).default;
const DOMPurify = typeof domPurifyExport.addHook === 'function'
  ? domPurifyExport
  : domPurifyExport(dom.window);
if (typeof DOMPurify.addHook !== 'function') {
  throw new Error('DOMPurify did not initialise with the JSDOM window.');
}
globalThis.DOMPurify = DOMPurify;

const { default: mermaid } = await import('mermaid');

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

const expectedCount = 6;
if (diagrams.length !== expectedCount) {
  throw new Error(
    `Expected ${expectedCount} Mermaid diagrams in ${sourcePath}; found ${diagrams.length}.`,
  );
}

mermaid.initialize({ startOnLoad: false, securityLevel: 'strict' });

for (const [index, diagram] of diagrams.entries()) {
  const result = await mermaid.parse(diagram.definition);
  if (!result || typeof result.diagramType !== 'string') {
    throw new Error(`Mermaid did not recognise diagram ${index + 1}: ${diagram.heading}`);
  }

  const rendered = await mermaid.render(`human-reproduction-diagram-${index + 1}`, diagram.definition);
  if (typeof rendered.svg !== 'string' || !/<svg(?:\\s|>)/i.test(rendered.svg)) {
    throw new Error(`Mermaid did not produce SVG output for diagram ${index + 1}: ${diagram.heading}`);
  }

  process.stdout.write(
    `✓ ${diagram.heading} (${result.diagramType}; rendered ${rendered.svg.length} SVG characters)\n`,
  );
}

process.stdout.write(`Parsed and rendered all ${diagrams.length} Human Reproduction Mermaid diagrams.\n`);
