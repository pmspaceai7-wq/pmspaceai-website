// internal-links.mjs — Tasks 2.4/4.3/6.3: find internal links that point at
// redirect sources or non-canonical (unslashed) variants, using the locally
// prerendered HTML in .next/server/app (397 pages — no network needed).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = '.next/server/app';
const SITE = 'https://pmspace.ai';

// --- load redirect rules from next.config.mjs ---
const cfg = (await import('../next.config.mjs')).default;
const rules = await cfg.redirects();

const toRegex = (src) => {
  let s = src.toLowerCase();
  if (s.length > 1) s = s.replace(/\/+$/, '');
  return new RegExp(
    '^' + s
      .replace(/[.+^${}()|[\]\\]/g, '\\$&')
      .replace(/:\w+\*/g, '.*')
      .replace(/:\w+/g, '[^/]+') + '$'
  );
};
const compiled = rules.map(r => ({ ...r, rx: toRegex(r.source) }));

function resolveRule(p) {
  let x = p.toLowerCase();
  if (x.length > 1) x = x.replace(/\/+$/, '');
  for (const r of compiled) if (r.rx.test(x)) return r;
  return null;
}

// --- walk prerendered HTML ---
function* htmlFiles(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

const problems = []; // { page, href, kind, via }
let pages = 0, links = 0;

for (const file of htmlFiles(ROOT)) {
  pages++;
  const page = '/' + path.relative(ROOT, file).replace(/\\/g, '/').replace(/\.html$/, '').replace(/\/index$/, '');
  const html = fs.readFileSync(file, 'utf8');
  const hrefRe = /<a\s[^>]*?href="([^"]+)"/g;
  let m;
  while ((m = hrefRe.exec(html)) !== null) {
    let href = m[1].replace(/&amp;/g, '&');
    if (!href.startsWith('/') && !href.startsWith(SITE)) continue; // external / mailto / hash
    if (href.startsWith(SITE)) href = href.slice(SITE.length) || '/';
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const [pathname] = href.split(/[?#]/);
    if (!pathname || pathname === '/') continue;
    links++;

    // kind A: unslashed internal link (will trigger slash-hop 308)
    const wantsSlash = !pathname.includes('.') && !pathname.endsWith('/');
    // kind B: points at a redirect source
    const rule = resolveRule(pathname);

    if (rule) {
      problems.push({ page, href: pathname, kind: 'redirect-source', via: rule.destination });
    } else if (wantsSlash) {
      problems.push({ page, href: pathname, kind: 'unslashed', via: pathname + '/' });
    }
  }
}

// --- report ---
const byKind = {};
for (const p of problems) byKind[p.kind] = (byKind[p.kind] || 0) + 1;
console.log(`pages scanned: ${pages}, internal links: ${links}`);
console.log(`problem links: ${problems.length}`, JSON.stringify(byKind));

// worst offenders by target
const byTarget = {};
for (const p of problems) {
  const k = p.href;
  if (!byTarget[k]) byTarget[k] = { count: 0, kind: p.kind, via: p.via, pages: new Set() };
  byTarget[k].count++;
  byTarget[k].pages.add(p.page);
}
const top = Object.entries(byTarget).sort((a, b) => b[1].count - a[1].count);
console.log(`unique problem targets: ${top.length}`);
console.log('--- top 40 targets ---');
for (const [t, v] of top.slice(0, 40)) console.log(`  ${String(v.count).padStart(3)}x [${v.kind}] ${t}  -> ${v.via}  (e.g. ${[...v.pages][0]})`);

// unique pages needing fixes
const pagesSet = new Set(problems.map(p => p.page));
console.log(`pages containing problem links: ${pagesSet.size}`);

// CSV: page,href,kind,resolves_to
const esc = s => `"${String(s).replace(/"/g, '""')}"`;
let csv = 'page,href,kind,resolves_to\n';
for (const p of problems.sort((a, b) => a.page.localeCompare(b.page) || a.href.localeCompare(b.href))) {
  csv += `${esc(p.page)},${esc(p.href)},${p.kind},${esc(p.via)}\n`;
}
fs.writeFileSync('seo-audit/internal-links.csv', csv);
console.log('wrote seo-audit/internal-links.csv');

// MD summary
const md = [];
md.push('# Internal Link Audit — Tasks 2.4 / 4.3 / 6.3');
md.push('');
md.push(`Scanned **${pages} prerendered pages** in \`.next/server/app\` — **${links} internal links** total.`);
md.push('');
md.push('| Problem | Count | Meaning |');
md.push('|---|---:|---|');
md.push(`| redirect-source | ${byKind['redirect-source'] || 0} | link points at a URL that 308-redirects (adds a hop) |`);
md.push(`| unslashed | ${byKind['unslashed'] || 0} | link missing trailing slash (adds a slash-normalization hop) |`);
md.push(`| **total** | **${problems.length}** | across **${pagesSet.size} pages** |`);
md.push('');
md.push('## Unique problem targets (all)');
md.push('');
md.push('| Hits | Kind | Link | Should be |');
md.push('|---:|---|---|---|');
for (const [t, v] of top) md.push(`| ${v.count} | ${v.kind} | \`${t}\` | \`${v.via}\` |`);
md.push('');
md.push('Full per-link detail: `seo-audit/internal-links.csv`.');
fs.writeFileSync('seo-audit/internal-links.md', md.join('\n'));
console.log('wrote seo-audit/internal-links.md');
