// scripts/indexnow.mjs
// IndexNow submission scaffold — pings the IndexNow API with updated URLs so
// Bing/Yandex/Seznam (and participating AI search crawlers) discover changes
// immediately instead of waiting for the next crawl.
//
// Usage:
//   node scripts/indexnow.mjs                 # ping ALL URLs from sitemap.xml
//   node scripts/indexnow.mjs <url> [url...]  # ping specific URLs only
//   node scripts/indexnow.mjs --dry           # show what would be sent
//
// Setup (one-time, human):
//   1. Generate a key: any 32-hex-char string, e.g. `openssl rand -hex 16`
//   2. Save it as public/<key>.txt (IndexNow verifies key ownership by
//      fetching https://pmspace.ai/<key>.txt)
//   3. Set INDEXNOW_KEY env var (or edit KEY below) before running.
//
// NOTE: IndexNow is a discovery nudge, not a guarantee of indexing.
// Run after each deploy that changes meaningful content.

import fs from "node:fs";
import path from "node:path";

const SITE = "https://pmspace.ai";
const KEY = process.env.INDEXNOW_KEY || "";
const HOST = "pmspace.ai";
const DRY = process.argv.includes("--dry");

if (!KEY) {
  console.error(
    "INDEXNOW_KEY not set.\n" +
      "  Generate: openssl rand -hex 16\n" +
      "  Then:     $env:INDEXNOW_KEY='<key>'; node scripts/indexnow.mjs"
  );
  process.exit(1);
}

const keyFile = path.join(process.cwd(), "public", `${KEY}.txt`);
if (!fs.existsSync(keyFile)) {
  console.error(
    `Key file public/${KEY}.txt missing — IndexNow will reject the key.\n` +
      `Create it containing exactly: ${KEY}`
  );
  process.exit(1);
}

// Collect URLs: CLI args, or every <loc> in public/sitemap.xml
let urls = process.argv.slice(2).filter((a) => !a.startsWith("--"));
if (urls.length === 0) {
  const sitemapPath = path.join(process.cwd(), "public", "sitemap.xml");
  if (!fs.existsSync(sitemapPath)) {
    console.error("No URLs given and public/sitemap.xml not found.");
    process.exit(1);
  }
  const xml = fs.readFileSync(sitemapPath, "utf8");
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

if (urls.length === 0) {
  console.error("No URLs to submit.");
  process.exit(1);
}

const payload = { host: HOST, key: KEY, urlList: urls };

if (DRY) {
  console.log(`[dry-run] would submit ${urls.length} URLs as ${HOST}:`);
  urls.slice(0, 10).forEach((u) => console.log("  " + u));
  if (urls.length > 10) console.log(`  ... and ${urls.length - 10} more`);
  process.exit(0);
}

try {
  const res = await fetch(`https://api.indexnow.org/indexnow`, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  // 200 = OK; 202 = accepted (key verification pending)
  if (res.status === 200 || res.status === 202) {
    console.log(`IndexNow: submitted ${urls.length} URLs (HTTP ${res.status}).`);
  } else {
    console.error(`IndexNow: unexpected HTTP ${res.status} — ${await res.text()}`);
    process.exit(1);
  }
} catch (err) {
  console.error("IndexNow: request failed —", err.message);
  process.exit(1);
}
