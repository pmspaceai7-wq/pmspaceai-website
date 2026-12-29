# Hub Page Decisions — pmspace.ai (Plan Task 5.1 / 5.2)

**Date:** 2026-12-28 · Data: `seo-audit/redirect-map.csv`, `seo-audit/dest-status.csv`

All 33 hub URLs from the plan's Phase-5 list were investigated. **No hub is a soft-404 or misconfigured redirect** — three distinct patterns emerged:

## Pattern A — Pure trailing-slash redirect (30 URLs) → decision: **no action (resolved by convention)**

`/faq`, `/templates`, `/docs`, `/tools`, `/guides`, `/compare`, `/alternatives`, `/usecases`, `/resources`, `/services`, `/industries`, `/core`, `/videos`, `/press`, `/newsroom`, `/pricing`, `/enterprise`, `/software`, `/resellers`, `/security`, `/changelog`, `/platform-features`, `/try-it-now`, `/product-limitations`, `/pricing-by-region`, `/deployment-options`, `/what-is-space-ai`, `/what-is-construction-ai`, `/construction-project-management-system`, `/project-management-software`

- Each source (`/faq`) 308s **once** to its own slashed form (`/faq/`), which returns **200** (verified in `dest-status.csv`).
- These were never "removed hubs" — GSC crawled the unslashed variant. The canonical convention (trailing slash ON, `docs/seo-redirect-policy.md`) makes this a single informational hop.
- **Decision: Option A — keep.** All destinations are live, indexable, in the sitemap. Nothing to change; they leave the GSC report as Google re-crawls the slashed canonicals (which is what the sitemap and internal links already use).

## Pattern B — Consolidation redirects (3 hubs) → decision: **keep redirect, chains already collapsed**

| Source | Destination (200 ✓) | Hops before dest-slash fix | Hops after |
|---|---|---:|---:|
| `/technology` | `/trust/ai-claims/` | 3 | ≤2 |
| `/best-project-management-software` | `/project-management-software/` | 3 | ≤2 |
| `/construction-project-management-software` | `/construction-project-management-system/` | 3 | ≤2 |

- The keyword variants were deliberately consolidated onto the money pages (same topic, one canonical).
- The 3rd hop (unslashed destination → slash) is eliminated by the 2026-12-28 destination-slash fix; remaining ≤2 hops are inherent to legacy unslashed sources (`trailingSlash: true` runs slash-normalization before `redirects()`).
- **Decision: Option B/C — retire & consolidate (keep as-is).** ⚠️ **One review item:** `/technology` → `/trust/ai-claims/` is a topic mismatch (generic "technology" → "AI claims & Trust"). Recommended: confirm with content owner whether a `/technology/` hub is wanted; if yes, restore a 200 `/technology/` page and delete the rule; if no, the redirect is harmless (single hop to a 200 page).

## Verification checklist (Task 5.3 — kept hubs)
- [x] All destinations return 200 (spot-flapping 503s on `/tools/`, `/videos/`, `/software/`, `/what-is-space-ai/` re-verified 200 sequentially — edge instability, see `destination-indexability.md`)
- [x] In sitemap (slashed, `sitemap.ts` filter excludes sources)
- [x] Internal links point at slashed canonicals (link audit fixes applied)
- [ ] ⚠️ `/alternatives/` renders **no `<link rel="canonical">`** (spot check 2026-12-28) — add self-canonical (minor)
- [ ] Request indexing in GSC after deploy (see `docs/gsc-action-plan.md`)
