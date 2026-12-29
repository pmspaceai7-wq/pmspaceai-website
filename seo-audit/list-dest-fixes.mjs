// list-dest-fixes.mjs — enumerate rule-hop destinations missing trailing slash
import fs from 'node:fs';

const config = fs.readFileSync('next.config.mjs', 'utf8');
const start = config.indexOf('async redirects()');
const end = config.indexOf('async ', start + 20);
const block = config.slice(start, end > start ? end : undefined);

const activeSources = new Set();
const srcRegex = /^\s*\{?\s*source:\s*["'`]([^"'`]+)["'`]/gm;
let m;
while ((m = srcRegex.exec(block)) !== null) {
  const lineStart = block.lastIndexOf('\n', m.index) + 1;
  const line = block.slice(lineStart, block.indexOf('\n', m.index));
  if (/^\s*\/\//.test(line)) continue;
  if (!m[1].startsWith('/')) continue;
  activeSources.add(m[1].replace(/\/$/, '') || '/');
}
const isRuleSource = (path) => {
  if (activeSources.has(path)) return true;
  for (const s of activeSources) {
    if (s.includes(':')) {
      const rx = new RegExp('^' + s.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/:\w+\*/g, '.*').replace(/:\w+/g, '[^/]+') + '$');
      if (rx.test(path)) return true;
    }
  }
  return false;
};

const norm = (u) => {
  try {
    const p = new URL(u);
    let path = p.pathname.toLowerCase();
    if (path.length > 1) path = path.replace(/\/+$/, '');
    return path || '/';
  } catch { return null; }
};
const resolveLoc = (loc, base) => { try { return new URL(loc, base).href; } catch { return loc; } };

let raw = fs.readFileSync('seo-audit/crawl-raw.jsonl', 'utf8');
if (raw.charCodeAt(0) === 0xFEFF) raw = raw.slice(1);
const lines = raw.split(/\r?\n/).filter(Boolean);

const destFixes = new Map(); // destPath (no slash) -> { count, exampleSource, finalDest }
const otherHops = [];

for (const line of lines) {
  const r = JSON.parse(line);
  if (!r.locations) continue;
  const rawLocs = r.locations.split('>').filter(Boolean);
  if (rawLocs.length === 0) continue;
  const seq = [r.source_url];
  for (const loc of rawLocs) seq.push(resolveLoc(loc, seq[seq.length - 1]));
  for (let i = 1; i < seq.length; i++) {
    const from = norm(seq[i - 1]);
    const to = norm(seq[i]);
    if (!from || !to) continue;
    if (from === to) continue;              // slash hop
    if (!isRuleSource(from)) { otherHops.push({ from, to, seq: seq.join(' -> ') }); continue; }
    // This is a rule hop. Does the destination URL lack a trailing slash?
    const destUrl = seq[i];
    let destPath;
    try { destPath = new URL(destUrl).pathname; } catch { continue; }
    const isLast = i === seq.length - 1;
    const hasFinal200 = r.final_status === '200';
    if (!destPath.endsWith('/') && isLast && hasFinal200) {
      const key = destPath;
      if (!destFixes.has(key)) destFixes.set(key, { count: 0, exampleSource: seq[i - 1], finalUrl: destUrl });
      destFixes.get(key).count++;
    } else if (!destPath.endsWith('/') && !isLast) {
      // mid-chain dest without slash — this WOULD be a rule->rule chain but next hop normalizes
      const key = destPath;
      if (!destFixes.has(key)) destFixes.set(key, { count: 0, exampleSource: seq[i - 1], finalUrl: destUrl });
      destFixes.get(key).count++;
    }
  }
}

console.log('=== REDIRECT DESTINATIONS NEEDING TRAILING SLASH: ' + destFixes.size + ' unique ===');
[...destFixes.entries()].sort((a, b) => b[1].count - a[1].count).forEach(([dest, info]) => {
  console.log(`  ${dest}/   (hit ${info.count}x, e.g. ${info.exampleSource})`);
});
console.log('');
console.log('=== UNCLASSIFIED "OTHER" HOPS: ' + otherHops.length + ' ===');
otherHops.slice(0, 10).forEach(h => console.log(`  ${h.from} -> ${h.to} | ${h.seq}`));

// Also list the exact next.config.mjs destination strings that lack trailing slash

