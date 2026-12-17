import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

test("LICENSE exists with exact Asdale Dynamics, LLC copyright", () => {
  const licensePath = path.join(rootDir, "LICENSE");
  const content = fs.readFileSync(licensePath, "utf8");
  assert.ok(
    content.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE must contain exact copyright line"
  );
});

test("README.md has Usage section and credits Asdale Dynamics, LLC", () => {
  const readmePath = path.join(rootDir, "README.md");
  const content = fs.readFileSync(readmePath, "utf8");
  assert.match(content, /^## Usage/m, "README.md must have a ## Usage section");
  assert.ok(
    content.includes("Asdale Dynamics, LLC"),
    "README.md must credit Asdale Dynamics, LLC"
  );
});

test("site/datasets.json is valid and has required fields", () => {
  const jsonPath = path.join(rootDir, "site", "datasets.json");
  const datasets = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  assert.ok(Array.isArray(datasets), "datasets.json must be an array");
  assert.ok(datasets.length >= 10, "Expected at least 10 curated datasets");

  const validCategories = new Set([
    "Public-Domain Books",
    "Open QA",
    "Tabular CSVs",
  ]);
  const validFormats = new Set(["TXT", "Markdown", "JSONL", "CSV"]);
  const validSizes = new Set(["tiny", "small", "medium"]);
  const seenIds = new Set();

  for (const item of datasets) {
    assert.ok(item.id && !seenIds.has(item.id), `Duplicate or missing id: ${item.id}`);
    seenIds.add(item.id);
    assert.ok(item.title, "Missing title");
    assert.ok(validCategories.has(item.category), `Invalid category: ${item.category}`);
    assert.ok(validFormats.has(item.format), `Invalid format: ${item.format}`);
    assert.ok(validSizes.has(item.sizeBucket), `Invalid sizeBucket: ${item.sizeBucket}`);
    assert.ok(item.sizeLabel, "Missing sizeLabel");
    assert.ok(item.license, "Missing license");
    assert.ok(item.sourceUrl?.startsWith("https://"), `Invalid sourceUrl: ${item.sourceUrl}`);
    assert.ok(item.description, "Missing description");
    assert.ok(item.bestFor, "Missing bestFor");
    assert.ok(item.samplePrompt, "Missing samplePrompt");
  }
});

test("docs/ has 3+ markdown guides, 3000+ words total, and working local links", () => {
  const docsDir = path.join(rootDir, "docs");
  const files = fs
    .readdirSync(docsDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => path.join(docsDir, f));

  assert.ok(files.length >= 3, `Expected 3+ docs, found ${files.length}`);

  let totalWords = 0;
  const linkRegex = /\[[^\]]+\]\(([^)]+)\)/g;

  for (const filePath of [...files, path.join(rootDir, "README.md")]) {
    const content = fs.readFileSync(filePath, "utf8");
    if (filePath.startsWith(docsDir)) {
      const words = content.trim().split(/\s+/).filter(Boolean).length;
      totalWords += words;
    }

    for (const match of content.matchAll(linkRegex)) {
      const target = match[1];
      if (
        target.startsWith("http://") ||
        target.startsWith("https://") ||
        target.startsWith("#")
      ) {
        continue;
      }
      const cleanTarget = target.split("#")[0];
      const resolved = path.resolve(path.dirname(filePath), cleanTarget);
      assert.ok(
        fs.existsSync(resolved),
        `Broken local link in ${path.basename(filePath)}: ${target}`
      );
    }
  }

  assert.ok(
    totalWords >= 3000,
    `Expected 3000+ words across docs/, found ${totalWords}`
  );
});
