// list-guides-rules.mjs — print every redirect rule whose source is under /guides/
const cfg = (await import('../next.config.mjs')).default;
const r = await cfg.redirects();
const g = r.filter(x => x.source.startsWith('/guides/'));
console.log('guides-source rules:', g.length);
for (const x of g) console.log(`  ${x.source} -> ${x.destination}`);
