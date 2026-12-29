// check-dests.mjs — Task 4.1/8.1: verify every unique redirect destination from
// redirect-map.csv currently returns 200. Fresh live check (post-Cloudflare-migration
// state differs from the original crawl).
import fs from 'node:fs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

// 1. Collect unique final URLs from redirect-map.csv
const csv = fs.readFileSync('seo-audit/redirect-map.csv', 'utf8').replace(/^\uFEFF/, '');
const lines = csv.split(/\r?\n/).filter(Boolean);

// minimal CSV line parser (handles quoted fields)
function parseLine(line) {
  const out = []; let cur = ''; let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) {
      if (c === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; }
      else cur += c;
    } else if (c === '"') q = true;
    else if (c === ',') { out.push(cur); cur = ''; }
    else cur += c;
  }
  out.push(cur);
  return out;
}

const header = parseLine(lines[0]);
const fi = header.indexOf('final_url');
const ci = header.indexOf('category');
if (fi < 0) { console.error('final_url column not found; header:', header); process.exit(1); }

const destCats = new Map(); // final_url -> Set(categories)
for (let i = 1; i < lines.length; i++) {
  const cols = parseLine(lines[i]);
  const dest = (cols[fi] || '').trim();
  const cat = (cols[ci] || '').trim();
  if (!dest || dest === '-') continue;
  if (!destCats.has(dest)) destCats.set(dest, new Set());
  if (cat) destCats.get(dest).add(cat);
}

const dests = [...destCats.keys()].filter(d => d.startsWith('http'));
console.log(`unique destinations: ${dests.length}`);

// 2. Fetch each with limited concurrency
async function check(url) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, { redirect: 'manual', headers: { 'user-agent': UA }, signal: AbortSignal.timeout(15000) });
      return { status: res.status, location: res.headers.get('location') || '' };
    } catch (e) {
      if (attempt === 1) return { status: 0, location: '', error: String(e.cause?.code || e.name || e.message) };
      await new Promise(r => setTimeout(r, 800));
    }
  }
}

const results = [];
let idx = 0;
const CONC = Number(process.env.CONC || 10);
const DELAY = Number(process.env.DELAY || 0);
async function worker() {
  while (idx < dests.length) {
    const i = idx++;
    const url = dests[i];
    const r = await check(url);
    results[i] = { url, ...r, cats: [...destCats.get(url)].join('|') };
    if (DELAY) await new Promise(res => setTimeout(res, DELAY));
    if ((i + 1) % 25 === 0) console.log(`  ...${i + 1}/${dests.length}`);
  }
}
await Promise.all(Array.from({ length: CONC }, worker));

// 3. Report
const byStatus = {};
for (const r of results) byStatus[r.status] = (byStatus[r.status] || 0) + 1;
console.log('status distribution:', JSON.stringify(byStatus));

const bad = results.filter(r => r.status !== 200);
const esc = s => `"${String(s).replace(/"/g, '""')}"`;
let out = 'final_url,status,location,categories\n';
for (const r of results) out += `${esc(r.url)},${r.status},${esc(r.location)},${esc(r.cats)}\n`;
fs.writeFileSync('seo-audit/dest-status.csv', out);
console.log(`wrote seo-audit/dest-status.csv — non-200: ${bad.length}`);

// Group non-200 by category
const badGroups = {};
for (const r of bad) {
  const key = `${r.status} ${(r.cats || '(none)')}`;
  badGroups[key] = (badGroups[key] || 0) + 1;
}
console.log('non-200 breakdown:');
for (const [k, v] of Object.entries(badGroups).sort((a, b) => b[1] - a[1])) console.log(`  ${v}x ${k}`);
console.log('--- non-200 list ---');
for (const r of bad.sort((a, b) => a.status - b.status)) console.log(`  ${r.status} ${r.url}${r.location ? ' -> ' + r.location : ''}`);
