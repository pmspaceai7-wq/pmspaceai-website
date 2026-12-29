// check-hidden.mjs — properly parse core.ts tool objects for hideFromCore
import fs from 'node:fs';
const m = fs.readFileSync('src/lib/core.ts', 'utf8');

// Extract each object literal that contains a slug, using brace matching from toolsData array
const startIdx = m.indexOf('toolsData');
const arrStart = m.indexOf('[', startIdx);

let depth = 0, i = arrStart, objs = [];
let objStart = -1;
for (; i < m.length; i++) {
  const c = m[i];
  if (c === '{') { if (depth === 0) objStart = i; depth++; }
  else if (c === '}') { depth--; if (depth === 0 && objStart !== -1) { objs.push(m.slice(objStart, i + 1)); objStart = -1; } else if (depth === 0) break; }
  else if (c === ']' && depth === 0) break;
}

const targets = new Set(['custom-workstreams','construction-tender-management-software','common-data-platform','ai-workflow-orchestration','bim-data-extraction','automated-progress-tracking','smart-resource-allocation','predictive-maintenance-construction','intelligent-scheduling','automated-submittal-review','ai-site-inspection-tools','smart-contract-management','idp','space-capture','environmental-impact-analysis-ai']);
let found = 0;
for (const o of objs) {
  const sm = o.match(/slug:\s*"([^"]+)"/);
  if (!sm) continue;
  if (!targets.has(sm[1])) continue;
  found++;
  const hide = /hideFromCore:\s*true/.test(o);
  console.log(`${sm[1]}: hideFromCore=${hide}`);
}
console.log(`\nmatched ${found}/${targets.size} targets; total objects parsed: ${objs.length}`);
