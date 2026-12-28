import fs from 'node:fs';
let raw = fs.readFileSync('seo-audit/crawl-raw.jsonl','utf8');
if (raw.charCodeAt(0) === 0xFEFF) raw = raw.slice(1);
const lines = raw.split(/\r?\n/).filter(Boolean);
const norm = (u) => { try { const p = new URL(u); let path = p.pathname.toLowerCase(); if (path.length > 1) path = path.replace(/\/+$/, ''); return path || '/'; } catch(e) { return 'ERR'; } };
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
console.log('has /career:', activeSources.has('/career'), '| sample:', [...activeSources].slice(0,10).join(', '));
let shown = 0;
for (const line of lines) {
  const r = JSON.parse(line);
  if (!r.locations) continue;
  const seq = [r.source_url, ...r.locations.split('>').filter(Boolean)];
  if (seq.length < 2) continue;
  const from = norm(seq[0]), to = norm(seq[1]);
  const kind = from === to ? 'slash' : (activeSources.has(from) ? 'rule' : 'other');
  if (kind !== 'slash' && shown < 6) { console.log(kind, '|', from, '->', to, '|', seq.join(' -> ')); shown++; }
}
