// Validate every Mermaid fence in every Biology Markdown/MDX page.
// This catches syntax and rendering failures before a broken diagram reaches the site.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const biologyRoot = 'src/content/docs/topics/biology';
const dom = new JSDOM('<!doctype html><html><body></body></html>');
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.Node = dom.window.Node;
globalThis.Element = dom.window.Element;
globalThis.HTMLElement = dom.window.HTMLElement;
globalThis.SVGElement = dom.window.SVGElement;
globalThis.DOMParser = dom.window.DOMParser;
globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window);

const domPurifyExport = (await import('dompurify')).default;
const DOMPurify = typeof domPurifyExport.addHook === 'function'
  ? domPurifyExport
  : domPurifyExport(dom.window);
if (typeof DOMPurify.addHook !== 'function') {
  throw new Error('DOMPurify did not initialise with the JSDOM window.');
}
globalThis.DOMPurify = DOMPurify;

const { default: mermaid } = await import('mermaid');
mermaid.initialize({
  startOnLoad: false,
  securityLevel: 'strict',
  flowchart: { htmlLabels: true },
});

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else if (/\\.(?:md|mdx)$/i.test(entry.name)) files.push(fullPath);
  }
  return files.sort();
}

const pages = await walk(biologyRoot);
const diagrams = [];

for (const sourcePath of pages) {
  const source = await readFile(sourcePath, 'utf8');
  const lines = source.split(/\\r?\\n/);
  let heading = 'Unlabelled diagram';

  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
    const currentHeading = lines[lineIndex].match(/^#{1,6}\\s+(.+)$/);
    if (currentHeading) heading = currentHeading[1].trim();

    const fence = lines[lineIndex].match(/^\\s*(`{3,}|~{3,})\\s*mermaid\\s*$/i);
    if (!fence) continue;

    const marker = fence[1];
    const definition = [];
    const startLine = lineIndex + 1;
    let closed = false;

    for (lineIndex += 1; lineIndex < lines.length; lineIndex += 1) {
      if (lines[lineIndex].trim() === marker) {
        closed = true;
        break;
      }
      definition.push(lines[lineIndex]);
    }

    if (!closed) {
      throw new Error(`Unclosed Mermaid fence in ${sourcePath} at line ${startLine} (heading: ${heading}).`);
    }

    const text = definition.join('\\n').trim();
    if (!text) {
      throw new Error(`Empty Mermaid diagram in ${sourcePath} at line ${startLine} (heading: ${heading}).`);
    }
    diagrams.push({ sourcePath, heading, startLine, definition: text });
  }
}

if (diagrams.length === 0) {
  throw new Error(`No Mermaid diagrams found under ${biologyRoot}; check the scan configuration.`);
}

for (const [index, diagram] of diagrams.entries()) {
  const label = `${diagram.sourcePath}:${diagram.startLine} · ${diagram.heading}`;
  try {
    const parsed = await mermaid.parse(diagram.definition);
    if (!parsed || typeof parsed.diagramType !== 'string') {
      throw new Error('Mermaid parser returned no diagram type.');
    }

    const rendered = await mermaid.render(`biology-diagram-${index + 1}`, diagram.definition);
    if (typeof rendered.svg !== 'string' || !rendered.svg.includes('<svg')) {
      throw new Error('Mermaid did not return a rendered SVG.');
    }
    process.stdout.write(`✓ ${label} (${parsed.diagramType})\\n`);
  } catch (error) {
    throw new Error(`Mermaid validation failed for ${label}: ${error?.message ?? error}`, { cause: error });
  }
}

process.stdout.write(`Validated ${diagrams.length} Mermaid diagrams across ${pages.length} Biology pages.\\n`);
