import { readdir, readFile } from "node:fs/promises";
import { resolve, relative } from "node:path";

const root = resolve("src/content/docs/topics");
const cssPath = resolve("src/styles/custom.css");
const errors = [];
const pages = [];
let videoEmbeds = 0;

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const file = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      await walk(file);
    } else if (entry.isFile() && /\.(?:md|mdx)$/i.test(entry.name)) {
      pages.push(file);
    }
  }
}

function attribute(tag, name) {
  const match = tag.match(new RegExp("\\b" + name + "\\s*=\\s*([\"'])(.*?)\\1", "i"));
  return match?.[2] ?? null;
}

await walk(root);

for (const page of pages) {
  const source = await readFile(page, "utf8");
  for (const match of source.matchAll(/<iframe\b[^>]*>/gi)) {
    const tag = match[0];
    const src = attribute(tag, "src") ?? "";
    if (!/(?:youtube-nocookie\.com|youtube\.com)\/embed\//i.test(src)) continue;

    videoEmbeds++;
    const label = relative(root, page) + ": revision-video iframe";

    if (attribute(tag, "width") !== "100%") {
      errors.push(label + " must declare width=\"100%\"");
    }
    if (attribute(tag, "height") !== null) {
      errors.push(label + " must not declare a fixed height attribute");
    }
    if (!(attribute(tag, "class") ?? "").split(/\s+/).includes("revision-video-embed")) {
      errors.push(label + " must use the revision-video-embed class");
    }
  }
}

const css = await readFile(cssPath, "utf8");
const playerRule = css.match(/\.sl-markdown-content\s+iframe\.revision-video-embed\s*\{([^}]*)\}/i)?.[1] ?? "";

if (!playerRule) {
  errors.push("custom.css: missing the shared revision-video iframe rule");
} else {
  if (!/\bwidth\s*:\s*100%\s*;/i.test(playerRule)) {
    errors.push("custom.css: revision-video iframe width must be 100%");
  }
  if (!/\bheight\s*:\s*auto\s*!important\s*;/i.test(playerRule)) {
    errors.push("custom.css: revision-video iframe height must remain automatic");
  }
  if (!/\baspect-ratio\s*:\s*16\s*\/\s*9\s*;/i.test(playerRule)) {
    errors.push("custom.css: revision-video iframe must preserve a 16:9 aspect ratio");
  }
}

if (errors.length) {
  console.error("Revision-video embed checks failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("Revision-video embeds OK: " + videoEmbeds + " YouTube iframes across " + pages.length + " topic pages use responsive 16:9 markup.");
}
