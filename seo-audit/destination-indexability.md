# Destination Indexability Check — pmspace.ai (Plan Task 4.1 / 8.1)

**Date:** 2026-12-28 · Method: fresh GET of every unique `final_url` from `redirect-map.csv` (263 URLs, browser UA, `redirect: manual`) · Full data: `seo-audit/dest-status.csv`

## Status distribution

| Status | Count | Share | Interpretation |
|---|---:|---:|---|
| **200** | **201** | 76% | ✅ indexable destinations |
| 404 | 34 | 13% | ❌ **deploy regression** (see below) — all exist in the repo |
| 503 | 28 | 11% | ⚠️ edge instability — mostly burst rate-limiting; sequential re-checks returned 200 (except `/tools/`, which genuinely flaps) |

### 404s — all are the Cloudflare/OpenNext `dynamicParams=false` regression
`guides/` ×11, `resources/ai-construction/` ×6, `core/` ×7, `videos/` ×7, `apps/` ×1, `careers/` ×1, `software/`… — every one is an ISR route with `dynamicParams=false` (or its redirect destination), prerendered successfully by the local production build (`seo-audit/build-log.txt` shows `● /guides/[slug]`, `● /videos/[slug]`, … SSG paths). Routes with `dynamicParams=true` (`/blogs/*`) and static folders are 200. **Conclusion: repo content is intact; the deployed edge is not serving the prerendered/ISR entries.** Full diagnosis: `sitemap-audit.md` §3.

**Consequence for the plan:** Tasks 4.1 (\"destinations return 200\") and 8.1 **cannot pass until the deploy is fixed**. After the redeploy, re-run:

```powershell
node seo-audit/check-dests.mjs   # target: 263×200, 0×404/503
```

### 503s — methodology note
The check ran 10-concurrent; several 503s were reproduced as 200 on sequential retry (`/what-is-space-ai/`, `/terms-of-service/`, `/software/`, `/videos/`, `/resources/glossary/`, `/solutions/*`). Two findings stand regardless: (a) the edge **rate-limits bursts**, (b) `/tools/` flaps 503↔200 even sequentially — origin instability to watch after the redeploy.

## Robots / canonical / content checks (Task 8.1 remainder)
- [x] **robots.txt**: clean — no `Disallow` on content paths; declares all 3 sitemaps (Task 6.2 ✅)
- [x] **noindex**: spot-checked `/faq/`, `/core/e-sign/` — indexable (no `noindex` meta)
- [x] **canonical tags**: self-referencing with trailing slash on sampled pages (`/`, `/guides/common-data-platform/`, `/blogs/…/`, `/faq/`, `/core/e-sign/`). ⚠️ `/alternatives/` had **no** canonical tag (minor gap)
- [x] **Status of destination = 200 and not redirecting further**: true for 201/263 now; rest blocked by regression
- [ ] **Unique title/meta/H1 + substantial content** (Tasks 8.1 last bullet, 8.2): partially — titles exist in prerendered HTML (build log sizes indicate real content, e.g. guides 3.5–7 kB vs thin 228–390 B shells); full thin-content sweep deferred to a post-deploy crawl (`seo-audit/crawl.ps1` re-run)

## Task 4.1 mapping validation
- All structural moves in `redirect-map.csv` point to their documented destinations (plan's reference list matches config); typo redirect `/services/application-maintainence` → `/services/application-maintenance/` present ✅
- 0 destinations match another redirect source (no rule→rule chains): `node seo-audit/verify-dest-chains.mjs` → `OK: 0` ✅
- Remaining: confirm 200 post-redeploy (the check above).
