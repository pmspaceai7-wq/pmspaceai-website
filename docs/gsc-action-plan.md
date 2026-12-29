# GSC Validation & Action Plan — pmspace.ai (Plan Phase 9)

**Date:** 2026-12-28 · Requires **your Google Search Console access** (owner/verified property for `pmspace.ai`). The audit side is complete; these are the human-in-the-loop actions.

## 0. Prerequisites (before touching GSC) — deploy owner
1. **Fix the Cloudflare/OpenNext 404/503 regression** (all `dynamicParams=false` routes 404 — diagnosis in `seo-audit/sitemap-audit.md` §3). Nothing downstream works until destinations are 200.
2. Deploy the pending repo changes (committed locally on branch `ai`, commit `8875314` + link-fix commit): destination-slash fix, sitemap generator trailing slashes, internal-link rewrites.
3. Verify post-deploy:
   ```powershell
   node seo-audit/check-dests.mjs          # target 263×200
   node seo-audit/verify-dest-chains.mjs   # target: OK: 0 chains
   # re-capture live sitemap over seo-audit/sitemap.xml, then:
   node seo-audit/test-sitemap-filter.mjs  # target: LEAK 0
   node seo-audit/internal-links.mjs       # target: 0 redirect-source links
   ```
4. Add HSTS + subdomain noindex headers (`docs/seo-redirect-policy.md` §7, `docs/subdomain-decisions.md`).

## 1. Sitemap (Task 9.2a)
1. GSC → **Sitemaps** → remove any stale submission → submit `https://pmspace.ai/sitemap.xml`.
2. Expected: **Success**, URL count ≈ live 200 pages, **0** "couldn't fetch"/redirect entries.
3. Also submitted: `image-sitemap.xml`, `video-sitemap.xml` (declared in robots.txt; now emit slashed `<loc>`s).

## 2. Request indexing (Task 9.2b) — top 20 priority destinations
Use **URL Inspection → Request Indexing** for (highest-traffic money pages first):

```
/alternatives/procore-alternative/     /project-management-software/
/core/e-sign/                          /construction-project-management-system/
/core/space-bim/                       /guides/common-data-platform/
/guides/email-integration/             /guides/ai-construction-management-complete-guide/
/usecases/                             /faq/
/services/data-management-services/    /solutions/construction-software-for-enterprises/
/blog/… (top 4 by sessions)            /trust/ai-claims/
/careers/                              /core/custom-workstreams/
/resources/glossary/                   /what-is-construction-ai/
```

Rate limit: ~10–12 requests/day per property — spread over ~2 days.

## 3. The 432 "Page with redirect" URLs (Task 9.2c)
- **No manual action needed per URL.** They leave the report when Google re-crawls and sees (a) the sitemap no longer lists them, (b) internal links no longer point at them, (c) each still resolves in ≤2 hops to a 200 page.
- Expect the count to fall over 2–6 weeks after the sitemap resubmission. **Do not** request indexing *for* the redirecting URLs (pointless — they can't be indexed by definition).

## 4. Monitoring (Task 9.3)
- Weekly: GSC → **Pages** (indexing report): `Page with redirect` → target **0**; `Indexed` → month-over-month ↑; `404` → should stay near 0 after the regression fix (currently inflated by it).
- Monthly: re-export the Coverage drilldown to `docs/drilldown-YYYY-MM/` and diff against `seo-audit/redirect-map.csv` (baseline 432 @ 2026-12-17).
- Optional automation: schedule a monthly job that runs `seo-audit/crawl.ps1` + `classify.ps1` and opens the diff.
- Alert trigger: any increase in "Page with redirect" vs prior week, or `check-dests.mjs` reporting non-200.

## 5. Success criteria (plan's table, updated with baseline)
| Metric | 2026-12-17 | Post-deploy target |
|---|---:|---|
| Page with redirect (not indexed) | 432 | 0 |
| Sitemap URLs that redirect | 13 (+49 slash-only in image/video) | 0 |
| Internal links to redirect sources | 1,584 | 0 |
| Destinations returning 200 | 201/263 (76%) | 263/263 |
| Internal redirect chains >2 hops | 170 chains | 0 (>2 hops) |
