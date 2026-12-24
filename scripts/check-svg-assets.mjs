import { readdir, readFile, access } from "node:fs/promises";
import { dirname, extname, resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";

const topicsRoot = fileURLToPath(new URL("../src/content/docs/topics/", import.meta.url));
const errors = [];
const pages = [];
const svgAssets = [];
const referencedSvgs = new Map();

async function walk(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    errors.push("Unable to read " + directory + ": " + error.message);
    return;
  }

  for (const entry of entries) {
    const file = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      await walk(file);
    } else if (entry.isFile()) {
      const extension = extname(entry.name).toLowerCase();
      if (extension === ".svg") svgAssets.push(file);
      if ([".md", ".mdx"].includes(extension)) pages.push(file);
      // Raster chapter assets are permitted for faithful, sourced complex figures
      // (especially anatomy / source-specific plates). The representation and
      // provenance rules live in GUIDELINES.md and guidelines/03-notes-and-reference-pages.md.
      // Only authored theme-adaptive diagrams are required to be inline ThemeSvg.
    }
  }
}

function report(file, message) {
  errors.push(relative(topicsRoot, file) + ": " + message);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

await walk(topicsRoot);

for (const page of pages) {
  const data = await readFile(page, "utf8");
  const codeFree = data
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`]*`/g, "");

  const importPattern = /import\s+([A-Za-z_$][\w$]*)\s+from\s+["']([^"']+\.svg)(\?(?:raw|url))?["']\s*;/g;
  for (const match of codeFree.matchAll(importPattern)) {
    const [, alias, importPath, query] = match;
    if (query !== "?raw") {
      report(page, alias + " imports " + importPath + " without ?raw; palette-aware SVGs must be inlined");
    }

    const assetPath = resolve(dirname(page), importPath);
    try {
      await access(assetPath);
    } catch {
      report(page, "missing SVG import target " + importPath);
      continue;
    }

    referencedSvgs.set(assetPath, (referencedSvgs.get(assetPath) ?? 0) + 1);

    const componentImport = /import\s+ThemeSvg\s+from\s+["'][^"']*ThemeSvg\.astro["']\s*;/.test(codeFree);
    if (!componentImport) report(page, "imports a chapter SVG without importing ThemeSvg.astro");

    const rendered = new RegExp("<ThemeSvg\\\\b(?=[^>]*\\\\bsvg=\\\\{" + escapeRegExp(alias) + "\\\\})[^>]*/>").test(codeFree);
    if (!rendered) report(page, alias + " is not rendered through <ThemeSvg svg={...} />");
  }

  if (/!\[[^\]]*\]\((?:\.\/|\.\.\/)[^)]*\.svg(?:[?#][^)]*)?\)/.test(codeFree)) {
    report(page, "Markdown image embeds a local SVG; import it with ?raw and use ThemeSvg instead");
  }
  if (/<img\b[^>]*\bsrc\s*=\s*["'](?:\.\/|\.\.\/)[^"']*\.svg/i.test(codeFree)) {
    report(page, "uses <img> for a local SVG; import it with ?raw and use ThemeSvg instead");
  }
  if (/\.svg\?url["']/.test(codeFree)) {
    report(page, "uses an external SVG URL import; use ?raw with ThemeSvg so palette variables inherit");
  }
}

for (const asset of svgAssets) {
  const svg = await readFile(asset, "utf8");

  if (!/<svg\b[^>]*>/i.test(svg)) report(asset, "missing <svg> root");
  if (!/<\/svg>\s*$/i.test(svg)) report(asset, "missing closing </svg>");
  if (!/\bviewBox\s*=\s*["'][^"']+["']/i.test(svg)) report(asset, "missing viewBox");
  if (!/<title\b[^>]*>[\s\S]*?<\/title>/i.test(svg)) report(asset, "missing accessible <title>");
  if (!/<desc\b[^>]*>[\s\S]*?<\/desc>/i.test(svg)) report(asset, "missing accessible <desc>");
  if (!/\baria-labelledby\s*=\s*["'][^"']+["']/i.test(svg)) report(asset, "missing aria-labelledby");

  const ids = [...svg.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].map((match) => match[1]);
  const idSet = new Set(ids);
  if (idSet.size !== ids.length) report(asset, "contains duplicate IDs");

  for (const match of svg.matchAll(/\baria-labelledby\s*=\s*["']([^"']+)["']/g)) {
    for (const id of match[1].trim().split(/\s+/)) {
      if (!idSet.has(id)) report(asset, "aria-labelledby references missing ID " + id);
    }
  }

  const fragmentRefs = [
    ...[...svg.matchAll(/url\(#([^)]+)\)/g)].map((match) => match[1]),
    ...[...svg.matchAll(/\b(?:href|xlink:href)\s*=\s*["']#([^"']+)["']/g)].map((match) => match[1]),
  ];
  for (const id of fragmentRefs) {
    if (!idSet.has(id)) report(asset, "fragment reference points to missing ID " + id);
  }

  const malformedPaletteValues = [
    ...svg.matchAll(/(?:fill|stroke|stop-color|color)\s*[:=]\s*["']?([^;"'}]+)/g),
  ].map((match) => match[1].trim()).filter((value) =>
    value.includes("var(--n0ct-") && !/^var\(--n0ct-[a-z0-9-]+\)$/.test(value)
  );
  if (malformedPaletteValues.length) {
    report(asset, "malformed N0ct palette value(s): " + [...new Set(malformedPaletteValues)].join(", "));
  }

  if (/(?:fill|stroke|stop-color|color)\s*[:=]\s*["']?#[0-9a-f]{3,8}\b/i.test(svg)) {
    report(asset, "contains hard-coded hex colors instead of N0ct palette tokens");
  }

  if (!svg.includes("var(--n0ct-")) report(asset, "does not use N0ct theme palette variables");

  const svgRoot = svg.match(/<svg\b[^>]*>/i)?.[0] ?? "";
  const rootStyle = (svgRoot.match(/\bstyle\s*=\s*(["'])([\s\S]*?)\1/i) ?? [])[2] ?? "";
  if (/--n0ct-[\w-]+\s*:/i.test(rootStyle)) {
    report(asset, "root style overrides the active N0ct theme palette; use inherited theme tokens instead");
  }

  const viewBox = (svgRoot.match(/\bviewBox\s*=\s*["']([^"']+)["']/i) ?? [])[1];
  if (viewBox) {
    const [, , viewWidth, viewHeight] = viewBox.trim().split(/[ ,]+/).map(Number);
    for (const rectMatch of svg.matchAll(/<rect\b[^>]*\/?>/gi)) {
      const rect = rectMatch[0];
      const attr = (name) => (rect.match(new RegExp("\\b" + name + "=[\"']([^\"']+)[\"']", "i")) ?? [])[1];
      const x = Number(attr("x") ?? 0);
      const y = Number(attr("y") ?? 0);
      const width = Number(attr("width"));
      const height = Number(attr("height"));
      const fill = (attr("fill") ?? "").trim();
      const coversCanvas = x === 0 && y === 0 && width === viewWidth && height === viewHeight;
      const opaqueCanvas = /^(?:var\(--n0ct-(?:base|surface|background)\)|#(?:fff|ffffff)|white)$/i.test(fill);
      if (coversCanvas && opaqueCanvas) {
        report(asset, "contains a full-canvas background rectangle; themed SVGs must remain transparent");
      }
    }
  }

  for (const textMatch of svg.matchAll(/<(?:text|tspan)\b([^>]*)>/gi)) {
    const attrs = textMatch[1];
    const fill = (attrs.match(/\bfill\s*=\s*["']([^"']+)["']/i) ?? [])[1];
    if (!["var(--n0ct-text-primary)", "var(--n0ct-text-muted)"].includes(fill)) {
      report(asset, "text/tspan must use a theme-aware text token (text-primary or text-muted)");
      break;
    }
  }

  if (!referencedSvgs.has(asset)) {
    report(asset, "orphaned SVG asset; no MD/MDX page imports it");
  }
}

if (errors.length) {
  console.error("SVG asset checks failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("SVG assets OK: " + svgAssets.length + " themed SVGs, " + pages.length + " MD/MDX pages scanned, " + referencedSvgs.size + " referenced SVG files.");
  console.log("All chapter SVGs use inline ThemeSvg rendering, valid IDs/references, accessible labels and N0ct palette colors.");
}
