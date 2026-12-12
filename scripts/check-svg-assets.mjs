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
      if ([".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif", ".bmp", ".tif", ".tiff"].includes(extension)) {
        errors.push(relative(topicsRoot, file) + ": chapter illustrations must be SVG, not raster images");
      }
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

    const rendered = new RegExp("<ThemeSvg\\s+svg=\\{" + escapeRegExp(alias) + "\\}\\s*\\/>").test(codeFree);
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
  const label = relative(topicsRoot, asset);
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
