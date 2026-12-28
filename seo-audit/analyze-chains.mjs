// analyze-chains.mjs — find true rule->rule redirect chains (A -> B -> C) from crawl data
// and classify every hop as slash-normalization vs config-rule.
import fs from 'node:fs';

const config = fs.readFileSync('next.config.mjs', 'utf8');
const start = config.indexOf('async redirects()');
const end = config.indexOf('async ', start + 20);
const block = config.slice(start, end > start ? end : undefined);

// Active sources only (skip commented-out lines)
const activeSources = new Set();
const srcRegex = /^\s*\{?\s*source:\s*["'`]([^"'`]+)["'`]/gm;
let m;
while ((m = srcRegex.exec(block)) !== null) {
  const lineStart = block.lastIndexOf('\n', m.index) + 1;
  const line = block.slice(lineStart, block.indexOf('\n', m.index));
  if (/^\s*\/\//.test(line)) continue;           // commented-out rule
  if (!m[1].startsWith('/')) continue;
  activeSources.add(m[1].replace(/\/$/, '') || '/');
}
console.log('active redirect sources parsed:', activeSources.size);

const norm = (u) => {
  try {
    const p = new URL(u);
    let path = p.pathname.toLowerCase();
    if (path.length > 1) path = path.replace(/\/+$/, '');
    return path || '/';
  } catch { return null; }
};

// Resolve a Location value (may be relative) against the URL it came from
const resolveLoc = (loc, base) => {
  try { return new URL(loc, base).href; } catch { return loc; }
};

const isRuleSource = (path) => {
  if (activeSources.has(path)) return true;
  for (const s of activeSources) {
    if (s.includes(':')) {
      // param source: /career/:slug* etc.
      const rx = new RegExp('^' + s.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/:\w+\*/g, '.*').replace(/:\w+/g, '[^/]+') + '$');
      if (rx.test(path)) return true;
    }
  }
  return false;
};

const lines = fs.readFileSync('seo-audit/crawl-raw.jsonl', 'utf8').split(/\r?\n/).filter(Boolean);
const chains = [];
let hopStats = { slash: 0, rule: 0, other: 0 };
const ruleToRule = [];

for (const line of lines) {
  let r;
  try { r = JSON.parse(line); } catch { continue; }
  if (!r.locations) continue;
  const rawLocs = r.locations.split('>').filter(Boolean);
  if (rawLocs.length === 0) continue;
  // Resolve relative Location headers against the preceding URL
  const seq = [r.source_url];
  for (const loc of rawLocs) seq.push(resolveLoc(loc, seq[seq.length - 1]));
  const hops = [];
  for (let i = 1; i < seq.length; i++) {
    const from = norm(seq[i - 1]);
    const to = norm(seq[i]);
    let kind = 'other';
    if (from && to) {
      if (from === to) kind = 'slash';                    // same path, slash/case only
      else if (isRuleSource(from)) kind = 'rule';         // config redirect rule fired
      else kind = 'other';
    }
    hops.push({ from, to, kind, raw: seq[i] });
    hopStats[kind] = (hopStats[kind] || 0) + 1;
  }
  const ruleHops = hops.filter(h => h.kind === 'rule');
  if (ruleHops.length >= 2) {
    ruleToRule.push({ source: r.source_url, chain: seq.join('  ->  '), ruleHops: ruleHops.length });
  }
  if (hops.length > 1) chains.push({ source: r.source_url, hops });
}

console.log('hop kinds:', JSON.stringify(hopStats));
console.log('');
console.log('=== TRUE RULE->RULE CHAINS (need collapse A->B->C => A->C): ' + ruleToRule.length + ' ===');
ruleToRule.forEach(c => console.log('  ' + c.source + '\n     ' + c.chain));

// Also: chains whose LAST hop is slash-normalization of a rule destination
// (fixable by adding trailing slash to the rule destination in next.config.mjs)
let fixableByDestSlash = 0;
for (const c of chains) {
  const last = c.hops[c.hops.length - 1];
  if (last.kind === 'slash' && c.hops.length >= 2 && c.hops[c.hops.length - 2].kind === 'rule') fixableByDestSlash++;
}
console.log('');
console.log('chains ending rule->slash-dest (fixed by adding trailing slash to destination): ' + fixableByDestSlash);
console.log('total multi-hop chains: ' + chains.length);
