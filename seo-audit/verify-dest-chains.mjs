// verify-dest-chains.mjs — after slashing destinations, check that no rule's
// destination matches another rule's source (which would create A->B->C chains).
import fs from 'node:fs';

const config = fs.readFileSync('next.config.mjs', 'utf8');
const start = config.indexOf('async redirects()');
const end = config.indexOf('async ', start + 20);
const block = config.slice(start, end > start ? end : undefined);

const rules = [];
const re = /\{\s*source:\s*"([^"]+)"\s*,\s*destination:\s*"([^"]+)"/g;
let m;
while ((m = re.exec(block)) !== null) {
  const lineStart = block.lastIndexOf('\n', m.index) + 1;
  const line = block.slice(lineStart, block.indexOf('\n', m.index));
  if (/^\s*\/\//.test(line)) continue;
  rules.push({ source: m[1], dest: m[2] });
}
console.log('active rules parsed:', rules.length);

const norm = (p) => {
  let x = p.toLowerCase();
  if (x.length > 1) x = x.replace(/\/+$/, '');
  return x || '/';
};

// Build matcher for sources (incl. params)
const toRegex = (src) => new RegExp('^' + norm(src)
  .replace(/[.+^${}()|[\]\\]/g, '\\$&')
  .replace(/:\w+\*/g, '.*')
  .replace(/:\w+/g, '[^/]+') + '$');

const sourceRegexes = rules.map(r => ({ ...r, rx: toRegex(r.source) }));

let chains = 0;
for (const r of rules) {
  const d = norm(r.dest);
  if (d.includes(':')) continue; // param dests can't be statically checked
  for (const s of sourceRegexes) {
    if (s.rx.test(d)) {
      chains++;
      console.log(`CHAIN: ${r.source} -> ${r.dest}  matches source ${s.source} -> ${s.dest}`);
      break;
    }
  }
}
console.log(chains === 0 ? 'OK: 0 destination->source chains' : `FOUND ${chains} chains`);

// Also: any destination that would 404? Compare against known-live static check we can't do here —
// instead list destinations whose path has no corresponding page dir or data entry is out of scope.
