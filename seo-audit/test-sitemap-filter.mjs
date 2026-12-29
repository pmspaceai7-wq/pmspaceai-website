import fs from 'node:fs';
const config = fs.readFileSync('next.config.mjs','utf8');
const redirectsStart = config.indexOf('async redirects()');
const redirectsEnd = config.indexOf('async ', redirectsStart + 20);
const block = config.slice(redirectsStart, redirectsEnd > redirectsStart ? redirectsEnd : undefined);
const matchers = [];
const regex = /source:\s*["'`]([^"'`]+)["'`]/g;
let m;
while ((m = regex.exec(block)) !== null) {
  const source = m[1];
  if (!source.startsWith('/') || source.includes('sitemap')) continue;
  if (source.includes(':')) continue;
  const pattern = source.replace(/[.+^${}()|[\]\\]/g,'\\$&').replace(/:[^/]+\*/g,'.*').replace(/:[^/]+/g,'[^/]+');
  matchers.push(new RegExp(`^${pattern}/?$`));
}
const sitemapPath = process.argv[2] || 'seo-audit/sitemap.xml';
const sm = fs.readFileSync(sitemapPath,'utf8');
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
const gsc = new Set(fs.readFileSync('seo-audit/urls.txt','utf8').split(/\r?\n/).filter(Boolean).map(u=>u.trimEnd('/').toLowerCase()));
const exactGsc = new Set(fs.readFileSync('seo-audit/urls.txt','utf8').split(/\r?\n/).filter(Boolean).map(u=>u.toLowerCase()));
let ruleLeak = [], gscExact = [];
for (const u of urls) {
  let route = u.replace('https://pmspace.ai',''); if (route.length>1) route = route.replace(/\/$/,''); if (!route) route='/';
  if (matchers.some(re=>re.test(route))) ruleLeak.push(u);
  if (exactGsc.has(u.toLowerCase())) gscExact.push(u);
}
console.log('matchers parsed:', matchers.length);
console.log('sitemap tested:', sitemapPath);
console.log('sitemap urls:', urls.length);
console.log('LEAK - sitemap URL is an active redirect source (current code would NOT filter):', ruleLeak.length);
ruleLeak.forEach(u=>console.log('   RULE-LEAK:', u));
console.log('EXACT match with GSC 432 list (known redirecting):', gscExact.length);
gscExact.slice(0,30).forEach(u=>console.log('   GSC-EXACT:', u));
