# Internal Link Audit — Tasks 2.4 / 4.3 / 6.3

Scanned **397 prerendered pages** in `.next/server/app` — **131491 internal links** total.

| Problem | Count | Meaning |
|---|---:|---|
| redirect-source | 24 | link points at a URL that 308-redirects (adds a hop) |
| unslashed | 0 | link missing trailing slash (adds a slash-normalization hop) |
| **total** | **24** | across **13 pages** |

## Unique problem targets (all)

| Hits | Kind | Link | Should be |
|---:|---|---|---|
| 3 | redirect-source | `/construction-software-pricing/` | `/pricing/` |
| 2 | redirect-source | `/blogs/clinic-management-with-space-ai/` | `/blogs/` |
| 2 | redirect-source | `/blogs/construction-software-for-enterprises/` | `/solutions/construction-software-for-enterprises/` |
| 1 | redirect-source | `/customers/` | `/customers/success-stories/` |
| 1 | redirect-source | `/designer/` | `/guides/designer/` |
| 1 | redirect-source | `/guides/space-bim/` | `/core/space-bim/` |
| 1 | redirect-source | `/guides/e-sign/` | `/core/e-sign/` |
| 1 | redirect-source | `/guides/ai-lean-construction-platform/` | `/core/ai-lean-construction-platform/` |
| 1 | redirect-source | `/guides/designer-workspace/` | `/guides/designer/` |
| 1 | redirect-source | `/guides/custom-workstreams/` | `/core/custom-workstreams/` |
| 1 | redirect-source | `/guides/construction-tender-management-software/` | `/core/construction-tender-management-software/` |
| 1 | redirect-source | `/guides/space-connectors/` | `/core/space-connectors/` |
| 1 | redirect-source | `/guides/environmental-impact-analysis-ai/` | `/guides/ai-construction-management-complete-guide/` |
| 1 | redirect-source | `/guides/ultimate-construction-project-management-guide/` | `/guides/ultimate-construction-management-guide/` |
| 1 | redirect-source | `/resources/ai-construction/ai-resource-optimization/` | `/resources/ai-construction/ai-resource-optimization-construction/` |
| 1 | redirect-source | `/resources/ai-construction/digital-twin-ai-integration/` | `/resources/ai-construction/digital-twin-construction/` |
| 1 | redirect-source | `/services/digital-transformation/` | `/services/digital-transformation-services/` |
| 1 | redirect-source | `/services/data-management-service/` | `/services/data-management-services/` |
| 1 | redirect-source | `/services/software-injection/` | `/services/software-integration-services/` |
| 1 | redirect-source | `/trust/` | `/trust/ai-claims/` |

Full per-link detail: `seo-audit/internal-links.csv`.

---

## Fixes applied (2026-12-28)

| Problem links | Fix | Files |
|---:|---|---|
| 1,164 × `/core/space-vision/` | → `/guides/space-vision/` | `src/sections/Header.tsx`, `HeaderClient.tsx`, `Footer.tsx`, `src/lib/core.ts` |
| 389 × `/core/environmental-impact-analysis-ai/` | → `/guides/ai-construction-management-complete-guide/` | same 4 files |
| 9 × `/tools/project-scheduling-software/` | → `/project-scheduling-software/` | `lib/resources.ts`, `what-is-space-ai`, `tools/*` ×5, `construction-management-software`, `DemoRequestForm` |
| 9 × `/guides/<moved-slug>/` hub cards | `HREF_OVERRIDES` map → canonical `/core/…` or `/guides/…` | `src/lib/guides.ts` |
| 3 × `/services/<old-slug>` cards | slug → `*-services` canonical | `src/app/services/page.tsx` |
| 2 × `/resources/ai-construction/<old-slug>` cards | slug → canonical | `AIConstructionHubPage.tsx` |
| 4 × blog prev/next to retired posts | use `post.href` (canonical) | `src/components/BlogDetailClient.tsx` |
| 1 × `/core/bim-data-extraction/` | → `/guides/bim-data-extraction/` | `src/lib/core.ts` |
| 1 × `/designer/` access CTA | → `https://pmspace.ai/guides/designer/` | `src/app/guides/designer/page.tsx` |
| 2 × breadcrumb parents (`/customers/`, `/trust/`) | omit dead-parent crumbs | `src/components/Breadcrumbs.tsx` |
| 3 × `/construction-software-pricing/` | → `/pricing/` | `src/components/KeyFacts.tsx` (1 line; shared with schema sprint) |
| 1 × blog href `/blogs` (unslashed hub) | → `/blogs/` | `src/lib/blogs.ts` (clinic-management entry) |

**Re-verification (2026-12-28, against then-current `.next` HTML):** 1,584 → **24 problem links / 13 pages**, of which 22 were stale-HTML instances of fixes already in source (guides hub cards, hub slugs, breadcrumbs, prev/next) — the 2 real leftovers (`KeyFacts` pricing link, clinic blog `href`) are now fixed above.

**Expected result on next build: 0 redirect-source internal links.** Re-verify with `node seo-audit/internal-links.mjs` after the next production build (the audit runs against prerendered HTML in `.next/server/app`).