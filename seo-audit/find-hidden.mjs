// find-hidden.mjs — determine why /core/* slugs 404 despite existing in core.ts
import fs from 'node:fs';
const m = fs.readFileSync('src/lib/core.ts', 'utf8');

const targets = ['custom-workstreams','construction-tender-management-software','common-data-platform','ai-workflow-orchestration','bim-data-extraction','automated-progress-tracking','smart-resource-allocation','predictive-maintenance-construction','intelligent-scheduling','automated-submittal-review','ai-site-inspection-tools','smart-contract-management','idp','space-capture','environmental-impact-analysis-ai'];

// Split into tool object chunks by top-level-ish "id:" boundaries inside toolsData
for (const t of targets) {
  const needle = `slug: "${t}"`;
  const idx = m.indexOf(needle);
  if (idx === -1) { console.log(t, '=> slug NOT FOUND'); continue; }
  // look back to previous object start and forward for hideFromCore within this object
  const start = m.lastIndexOf('{', idx);
  // find matching end roughly: next "\n  }," or "\n  }" after idx
  const endMatch = m.slice(idx).search(/\n\s{2}\},?\n/);
  const seg = endMatch === -1 ? m.slice(idx, idx + 3000) : m.slice(idx, idx + endMatch + 10);
  const hide = /hideFromCore:\s*true/.test(seg);
  console.log(t, '=> hideFromCore:', hide, '| segment len', seg.length);
}

// Count total tools and hidden
const all = [...m.matchAll(/slug:\s*"([^"]+)"/g)].map(x => x[1]);
console.log('\ntotal slug entries in core.ts:', all.length);
console.log('hideFromCore:true count:', (m.match(/hideFromCore:\s*true/g) || []).length);
