// P0.3 page audit — measures rendered pages from the local dev server.
// Output: one compact pipe-separated line per page (framework §1.5: keep output inline).
// Usage: node scripts/audit-pages.mjs <routes-file> <output-file>
import fs from "node:fs";

const routesFile = process.argv[2];
const outFile = process.argv[3];
const BASE = "http://localhost:3000";
const DELAY_MS = 150;

const routes = fs.readFileSync(routesFile, "utf8")
  .split("\n").map((s) => s.trim()).filter(Boolean);

if (fs.existsSync(outFile)) fs.unlinkSync(outFile);

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<header[\s\S]*?<\/header>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<aside[\s\S]*?<\/aside>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");
}

async function measure(route) {
  const url = BASE + route;
  let res, html;
  try {
    res = await fetch(url, { redirect: "manual" });
    if (res.status >= 300 && res.status < 400) {
      return [route, res.status, "REDIRECT:" + (res.headers.get("location") || ""), "", "", "", "", "", "", "", "", ""].join("|");
    }
    html = await res.text();
  } catch (e) {
    return [route, "ERR", String(e.message).slice(0, 60), "", "", "", "", "", "", "", "", ""].join("|");
  }

  // Body text (chrome removed)
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  const bodyHtml = bodyMatch ? stripTags(bodyMatch[1]) : stripTags(html);
  const text = bodyHtml.replace(/&[a-z]+;|&#\d+;/g, " ").replace(/\s+/g, " ").trim();
  const words = text ? text.split(" ").length : 0;

  // Headings (outside stripped chrome: count in full doc but h1 from body text region)
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)]
    .map((m) => m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()).filter(Boolean);
  const h2Count = (html.match(/<h2[\s>]/gi) || []).length;
  const h3Count = (html.match(/<h3[\s>]/gi) || []).length;

  // FAQ: heading mentioning FAQ inside body (after chrome strip) + FAQPage schema
  const faqHeading = /faq|frequently asked/i.test(bodyHtml) ? 1 : 0;
  const faqSchema = /"FAQPage"/.test(html) ? 1 : 0;

  // CTAs in body
  const ctaCount = (bodyHtml.match(/<a\b[^>]*>[^<]*(?:try|download|contact|demo|get started|start|request|book|buy)[^<]*<\/a>/gi) || []).length;

  // Internal links (in body chrome-stripped)
  const internalLinks = (bodyHtml.match(/<a\s[^>]*href=["']\/[^"']*["']/gi) || []).length;

  // Images in body
  const images = (bodyHtml.match(/<img\s/gi) || []).length;

  // Meta
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "").replace(/\s+/g, " ").trim();
  const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]
    || html.match(/<meta\s+content="([^"]*)"\s+name="description"/i)?.[1] || "").replace(/\s+/g, " ").trim();
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1]
    || html.match(/<link\s+href="([^"]+)"\s+rel="canonical"/i)?.[1] || "";
  const noindex = /noindex/i.test(html.match(/<meta\s+name="robots"[^>]*>/i)?.[0] || "");

  return [
    route, res.status, words, h1s.length, (h1s[0] || "").slice(0, 80),
    h2Count, h3Count, faqHeading, faqSchema, ctaCount, internalLinks, images,
    title.length, desc.length, canonical ? "Y" : "N", noindex ? "NOINDEX" : "",
    `"${title.slice(0, 70)}"`,
  ].join("|");
}

let done = 0;
for (const route of routes) {
  const line = await measure(route);
  fs.appendFileSync(outFile, line + "\n");
  done++;
  if (done % 25 === 0) console.log(`${done}/${routes.length}`);
  await new Promise((r) => setTimeout(r, DELAY_MS));
}
console.log(`DONE ${done}/${routes.length}`);
