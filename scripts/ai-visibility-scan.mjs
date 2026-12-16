// scripts/ai-visibility-scan.mjs
// Scans the built HTML in .next/server/app and reports structured-data /
// E-E-A-T / freshness signals per page, mirroring the Aibizmod audit checks.
//
// Usage: node scripts/ai-visibility-scan.mjs [--json]

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd(), ".next/server/app");
const SITE = "https://pmspace.ai";

if (!fs.existsSync(ROOT)) {
  console.error("Build output not found. Run `npm run build` first.");
  process.exit(1);
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

function urlFromFile(file) {
  let rel = path.relative(ROOT, file).replace(/\\/g, "/");
  if (rel.endsWith("/index.html")) rel = rel.slice(0, -"/index.html".length);
  else if (rel === "index.html") rel = "";
  else if (rel.endsWith(".html")) rel = rel.slice(0, -".html".length);
  return rel === "" ? "/" : `/${rel}`;
}

function extractJsonLd(html) {
  const blocks = [];
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    try {
      const parsed = JSON.parse(m[1]);
      if (Array.isArray(parsed)) blocks.push(...parsed);
      else blocks.push(parsed);
    } catch {
      blocks.push({ _parseError: true });
    }
  }
  return blocks;
}

function topLevelTypes(blocks) {
  return new Set(blocks.map((b) => b?.["@type"]).filter(Boolean));
}

function hasType(blocks, type) {
  // top-level or nested occurrence (e.g. author Person nested in Article)
  return blocks.some(function contains(node) {
    if (!node || typeof node !== "object") return false;
    if (Array.isArray(node)) return node.some(contains);
    if (node["@type"] === type) return true;
    return Object.values(node).some(contains);
  });
}

const files = walk(ROOT);
const rows = [];
const faqFixCandidates = [];
const missingH1 = [];
const headingSkips = [];
const brokenTemplate = [];

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const url = urlFromFile(file);
  const blocks = extractJsonLd(html);
  const top = topLevelTypes(blocks);

  const row = {
    url,
    types: [...top],
    Organization: top.has("Organization"),
    Person: top.has("Person"),
    WebSite: top.has("WebSite"),
    FAQPage: top.has("FAQPage"),
    Article: top.has("Article") || top.has("BlogPosting") || top.has("TechArticle") || top.has("NewsArticle"),
    Service: top.has("Service"),
    BreadcrumbList: top.has("BreadcrumbList"),
    VideoObject: top.has("VideoObject"),
    Product: hasType(blocks, "Product"),
    canonical: /rel=["']canonical["']/.test(html),
    // FAQ visibility: check rendered HTML only — strip <script> blocks so RSC
    // flight payloads (serialized post content) don't create false positives.
    faqVisible: /frequently\s+asked\s+questions|<h[12][^>]*>\s*FAQs?\s*<\//i.test(
      html.replace(/<script[\s\S]*?<\/script>/gi, "")
    ),
    dateModified: hasType(blocks, "Article") && /"dateModified"/.test(html),
    lastUpdatedVisible: /Last updated:/i.test(html),
    h1Count: (html.match(/<h1[\s>]/g) || []).length,
    parseErrors: blocks.filter((b) => b && b._parseError).length,
  };

  rows.push(row);

  if (row.faqVisible && !row.FAQPage) faqFixCandidates.push(url);
  if (row.h1Count === 0) missingH1.push(url);
  if (row.h1Count > 1) headingSkips.push(`${url} (${row.h1Count} h1)`);

  // "broken template" = page missing the sitewide Organization/WebSite/canonical
  if (!row.Organization || !row.WebSite || !row.canonical) {
    brokenTemplate.push(
      `${url} [org=${row.Organization} website=${row.WebSite} canonical=${row.canonical}]`
    );
  }
}

const total = rows.length;
const pct = (n) => `${n}/${total} (${((n / total) * 100).toFixed(1)}%)`;
const count = (key) => rows.filter((r) => r[key]).length;

const summary = {
  pages: total,
  Organization: pct(count("Organization")),
  Person: pct(count("Person")),
  WebSite: pct(count("WebSite")),
  FAQPage: pct(count("FAQPage")),
  Article: pct(count("Article")),
  Service: pct(count("Service")),
  BreadcrumbList: pct(count("BreadcrumbList")),
  VideoObject: pct(count("VideoObject")),
  Product: pct(count("Product")),
  canonical: pct(count("canonical")),
  faqVisibleButNoSchema: faqFixCandidates.length,
  missingH1: missingH1.length,
  multipleH1: headingSkips.length,
  brokenTemplate: brokenTemplate.length,
  pagesWithParseErrors: rows.filter((r) => r.parseErrors > 0).length,
};

const serviceUrls = rows.filter((r) => r.Service).map((r) => r.url);

if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ summary, serviceUrls, faqFixCandidates, missingH1, headingSkips, brokenTemplate }, null, 2));
} else {
  console.log("=== AI visibility scan (built HTML) ===");
  for (const [k, v] of Object.entries(summary)) console.log(`${k.padEnd(28)} ${v}`);
  console.log("\n--- Pages WITH Service schema ---");
  serviceUrls.forEach((u) => console.log("  " + u));
  console.log("\n--- FAQ visible but NO FAQPage schema (fix candidates) ---");
  faqFixCandidates.slice(0, 60).forEach((u) => console.log("  " + u));
  if (faqFixCandidates.length > 60) console.log(`  ... and ${faqFixCandidates.length - 60} more`);
  console.log("\n--- Missing h1 ---");
  missingH1.forEach((u) => console.log("  " + u));
  console.log("\n--- Multiple h1 ---");
  headingSkips.forEach((u) => console.log("  " + u));
  console.log("\n--- Missing Organization/WebSite/canonical (broken template?) ---");
  brokenTemplate.forEach((u) => console.log("  " + u));
}
