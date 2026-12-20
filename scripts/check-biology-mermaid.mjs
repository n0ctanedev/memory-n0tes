// Parse and render every Mermaid fence in every Biology Markdown/MDX page.
// Rendering runs in real Chromium because Mermaid layout requires browser SVG text measurement.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const biologyRoot = 'src/content/docs/topics/biology';
const mermaidBundle = fileURLToPath(import.meta.resolve('mermaid/dist/mermaid.min.js'));

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else if (/\.(?:md|mdx)$/i.test(entry.name)) files.push(fullPath);
  }
  return files.sort();
}

const pages = await walk(biologyRoot);
const diagrams = [];

for (const sourcePath of pages) {
  const source = await readFile(sourcePath, 'utf8');
  const lines = source.split(/\r?\n/);
  let heading = 'Unlabelled diagram';

  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
    const currentHeading = lines[lineIndex].match(/^#{1,6}\s+(.+)$/);
    if (currentHeading) heading = currentHeading[1].trim();

    const fence = lines[lineIndex].match(/^\s*(\x60{3,}|~{3,})\s*mermaid\s*$/i);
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
      throw new Error('Unclosed Mermaid fence in ' + sourcePath + ' at line ' + startLine + ' (heading: ' + heading + ').');
    }

    const text = definition.join('\n').trim();
    if (!text) {
      throw new Error('Empty Mermaid diagram in ' + sourcePath + ' at line ' + startLine + ' (heading: ' + heading + ').');
    }
    diagrams.push({ sourcePath, heading, startLine, definition: text });
  }
}

if (diagrams.length === 0) {
  throw new Error('No Mermaid diagrams found under ' + biologyRoot + '; check the scan configuration.');
}

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1100 },
    deviceScaleFactor: 1,
  });
  await page.setContent('<!doctype html><html lang="en"><head><meta charset="utf-8" /><style>body{margin:0;padding:16px;font-family:Arial,sans-serif}.diagram-host{width:100%;max-width:1200px;margin:0 auto 24px;overflow:visible}.diagram-host svg{display:block;max-width:100%;height:auto}</style></head><body></body></html>');
  await page.addScriptTag({ path: mermaidBundle });
  await page.evaluate(() => {
    const api = window.mermaid?.default ?? window.mermaid;
    if (!api || typeof api.initialize !== 'function') {
      throw new Error('Mermaid browser bundle did not expose its public API.');
    }
    api.initialize({ startOnLoad: false, securityLevel: 'strict' });
  });

  const viewports = [
    { name: 'desktop', width: 1440, height: 1100 },
    { name: 'mobile', width: 390, height: 844 },
  ];

  for (const [index, diagram] of diagrams.entries()) {
    const label = diagram.sourcePath + ':' + diagram.startLine + ' · ' + diagram.heading;
    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      try {
        const result = await page.evaluate(async ({ id, definition }) => {
          const api = window.mermaid?.default ?? window.mermaid;
          const parsed = await api.parse(definition);
          if (!parsed || typeof parsed.diagramType !== 'string') {
            throw new Error('Mermaid parser returned no diagram type.');
          }

          const rendered = await api.render(id, definition);
          if (typeof rendered.svg !== 'string' || !rendered.svg.includes('<svg')) {
            throw new Error('Mermaid did not return a rendered SVG.');
          }

          const host = document.createElement('section');
          host.className = 'diagram-host';
          host.innerHTML = rendered.svg;
          document.body.append(host);
          const svg = host.querySelector('svg');
          if (!svg) throw new Error('Rendered markup contains no SVG element.');

          svg.style.maxWidth = '100%';
          svg.style.height = 'auto';
          const rect = svg.getBoundingClientRect();
          const bounds = svg.getBBox();
          const textElements = [...svg.querySelectorAll('text')];
          const unreadableText = textElements.filter((element) => {
            const textBounds = element.getBBox();
            return textBounds.width <= 0 || textBounds.height <= 0;
          }).length;
          const overflow = host.scrollWidth > host.clientWidth + 2;
          host.remove();

          if (rect.width <= 0 || rect.height <= 0 || bounds.width <= 0 || bounds.height <= 0) {
            throw new Error('Rendered SVG has an empty layout box.');
          }
          if (unreadableText > 0) {
            throw new Error(unreadableText + ' text label(s) have empty SVG bounds.');
          }
          if (overflow) {
            throw new Error('Rendered diagram causes horizontal overflow at the test viewport.');
          }

          return {
            diagramType: parsed.diagramType,
            width: Math.round(rect.width),
            height: Math.round(rect.height),
            labels: textElements.length,
          };
        }, {
          id: 'biology-mermaid-' + viewport.name + '-' + (index + 1),
          definition: diagram.definition,
        });

        process.stdout.write('✓ ' + viewport.name + ' · ' + label + ' (' +
          result.diagramType + '; ' + result.width + '×' + result.height +
          '; ' + result.labels + ' labels)\n');
      } catch (error) {
        throw new Error('Mermaid ' + viewport.name + ' validation failed for ' +
          label + ': ' + (error?.message ?? error), { cause: error });
      }
    }
  }

  process.stdout.write('Parsed and rendered ' + diagrams.length +
    ' Mermaid diagrams at desktop and mobile widths across ' + pages.length +
    ' Biology pages in Chromium.\n');
} finally {
  await browser.close();
}
