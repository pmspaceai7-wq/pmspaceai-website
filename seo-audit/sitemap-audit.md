# Sitemap Audit — pmspace.ai (Plan Task 1.3)

**Date:** 2026-12-28 (reconstructed from `seo-audit/sitemap-live-check.tsv`, 192 rows, original crawl 2026-12-17/22)

## Method
1. Fetched the live `sitemap.xml` (plus `image-sitemap.xml` / `video-sitemap.xml` declared in robots.txt).
2. Cross-referenced every sitemap URL against the 432 GSC redirecting URLs (`redirect-map.csv`).
3. Live GET (browser UA) each sitemap URL; recorded final status.

## Results — 192 sitemap URLs

| Status | Count | Meaning |
|---|---:|---|
| 200 | 83 | ✅ indexable, fine |
| 308 | 62 | ⚠️ sitemap lists a redirecting URL — **49 slash-only + 13 real redirect sources** |
| 404 | 44 | ❌ **deploy regression** (§3) — all pages exist and prerender in the repo build |
| 503 | 3 | ⚠️ flapping edge: `/core/automated-submittal-review/`, `/solutions/commercial-managers/`, `/solutions/schedulers/` |

### The 62 redirects, split
**49 slash-only (normalization)** — unslashed `<loc>`s. Two causes, both fixed 2026-12-28:
- `scripts/generate-image-sitemap.js` + `generate-video-sitemap.js` emitted unslashed URLs (repeated `/features` etc.) → `withTrailingSlash()` added; `public/image-sitemap.xml` regenerated (slashed).
- A handful of unslashed hub/tool URLs already covered by `trailingSlash: true`.

**13 real redirect sources — stale deploy** (live sitemap generated before the redirect rules existed):

| Sitemap URL (308) | Final destination |
|---|---|
| `/guides/space-bim/` (+ unslashed `/guides/space-bim`) | `/core/space-bim/` |
| `/guides/e-sign/` | `/core/e-sign/` |
| `/guides/ai-lean-construction-platform/` | `/core/ai-lean-construction-platform/` |
| `/guides/custom-workstreams/` | `/core/custom-workstreams/` |
| `/guides/construction-tender-management-software/` | `/core/construction-tender-management-software/` |
| `/guides/space-connectors/` | `/core/space-connectors/` |
| `/guides/designer-workspace/` | `/guides/designer/` |
| `/guides/ultimate-construction-project-management-guide/` | `/guides/ultimate-construction-management-guide/` |
| `/guides/environmental-impact-analysis-ai/` | `/guides/ai-construction-management-complete-guide/` |
| `/core/bim-data-extraction/` | `/guides/bim-data-extraction/` |
| `/core/environmental-impact-analysis-ai/` | `/guides/ai-construction-management-complete-guide/` |
| `/blogs/clinic-management-with-space-ai/` | `/blogs/` |
| `/blogs/construction-software-for-enterprises/` | `/solutions/construction-software-for-enterprises/` |

The current repo generator (`src/app/sitemap.ts`) already **excludes redirect sources**: `getRedirectSourceMatchers()` parses every `source:` from `next.config.mjs` `redirects()` and both static (line 127) and dynamic (line 177) routes are dropped via `isRedirectSource()`. 

`node seo-audit/test-sitemap-filter.mjs` run against the **stale live capture** (`seo-audit/sitemap.xml`, 2026-12-22) shows exactly the problem it exists to catch: **21 rule-matching URLs, 12 exact GSC-432 matches** — i.e. the deployed sitemap predates the filter. It corrects itself on the next deploy. **Post-deploy gate:** capture the new `sitemap.xml` over `seo-audit/sitemap.xml` and re-run the test → expect **0 LEAK** (the test now accepts a sitemap path argument: `node seo-audit/test-sitemap-filter.mjs [path]`).

## §3 — The 404s: deploy-side `dynamicParams=false` regression

**Pattern:** every 404 is an ISR/SSG route with `dynamicParams=false` (or the destination of one):

- `/videos/*` ×12, `/guides/*` ×15, `/core/*` ×11, `/resources/ai-construction/*` ×4 (subset flapping), `/apps/*` ×2, `/software/*` ×2, `/white-papers/*` ×1, `/careers/python-developer-ai/`…

**Repo is intact — proven:**
1. `src/lib` data unchanged since the initial commit; `generateStaticParams` sources contain all these slugs.
2. Local production build (`seo-audit/build-log.txt`) SSG-prerenders them: `● /guides/[slug]` (29 paths), `● /videos/[slug]`, `● /white-papers/[slug]`, `● /apps/[slug]`, `● /software/[slug]`, … — 397 HTML files.
3. Routes with `dynamicParams=true` (`/blogs/*`) and plain static folders return 200 live.

**Conclusion:** the deployed Cloudflare/OpenNext edge is not serving the prerendered/ISR entries — a deploy-side bug introduced around the 2026-12-21 Netlify→OpenNext migration, not a content or config problem in this repo.

**Escalation checklist (deploy owner):**
1. Compare local vs deployed `.next/prerender-manifest.json` / `.open-next` ISR output.
2. Check the OpenNext/Cloudflare adapter version for known `dynamicParams=false` + ISR/prerender bugs; upgrade if patched.
3. Redeploy from CI, then re-verify:
   ```powershell
   node seo-audit/check-dests.mjs     # target: 263×200
   node seo-audit/test-sitemap-filter.mjs
   ```
4. Until fixed: Tasks 4.1/8.1 "destinations 200" cannot pass; ~44 sitemap URLs + the careers/tools/resources trees stay out of the index.

## Verdict (Task 1.3 checkboxes)
- [x] Download current `sitemap.xml` ✅
- [x] Cross-reference against the 432 redirecting URLs ✅ (13 overlap)
- [x] List every sitemap URL that returns a redirect ✅ (62 above — remove on next deploy)
- [ ] Verify sitemap only contains canonical, indexable, 200-status URLs — **generator logic now verified correct; live sitemap fails until redeploy** (stale sitemap + 404 regression)
