// slash-dests.mjs — add trailing slash to internal, non-param, non-file redirect
// destinations in next.config.mjs so chains A -> B -> B/ collapse to A -> B/.
import fs from 'node:fs';

const file = 'next.config.mjs';
let src = fs.readFileSync(file, 'utf8');

const start = src.indexOf('async redirects()');
if (start === -1) { console.error('redirects() not found'); process.exit(1); }
const end = src.indexOf('async ', start + 20);
const blockEnd = end > start ? end : src.length;

let before = src.slice(0, start);
let block = src.slice(start, blockEnd);
let after = src.slice(blockEnd);

let changed = 0;
const skipped = [];

// 1. Plain destinations: "/foo" -> "/foo/"  (skip params, files, already-slashed, root)
block = block.replace(/destination:\s*"([^"]+)"/g, (m, dest) => {
  if (!dest.startsWith('/')) { skipped.push(dest + ' (external)'); return m; }
  if (dest === '/') return m;
  if (dest.includes(':')) { skipped.push(dest + ' (param)'); return m; }
  const last = dest.split('/').pop();
  if (last.includes('.')) { skipped.push(dest + ' (file)'); return m; }
  if (dest.endsWith('/')) return m;
  changed++;
  return `destination: "${dest}/"`;
});

fs.writeFileSync(file, before + block + after, 'utf8');
console.log(`plain destinations slashed: ${changed}`);
console.log('skipped:', skipped.length ? skipped.join(' | ') : 'none');
