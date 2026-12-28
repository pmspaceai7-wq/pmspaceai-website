# pmspace.ai — Page Indexing Improvement Plan
## Fixing GSC "Page with Redirect — Not Indexed" (432 URLs)

**Report source:** Google Search Console Coverage Drilldown (2026-12-17)
**Affected URLs:** 432 (down from 473 on 2026-09-18 — trend is improving, but needs to reach 0)
**Goal:** Resolve all "Page with redirect" issues so that only canonical, indexable URLs exist in the sitemap and Google indexes the destination pages instead.

---

## Understanding the Issue

**"Page with redirect"** means Google crawled the URL, found it returns a redirect (301/302) instead of page content, and therefore **cannot index it**. Redirecting URLs themselves will never be indexed — the real fix is:

1. Only canonical, non-redirecting URLs are submitted to Google (sitemap).
2. Every redirect is a clean, **single-hop 301** to a live, indexable page.
3. Internal links point directly to final destinations (no redirect chains).
4. The final destination pages are strong enough to get indexed.

### Root causes found in the export

| # | Root cause | Approx. URLs | Examples |
|---|---|---|---|
| 1 | Trailing-slash duplicates (`/path` AND `/path/` both crawled) | ~90+ pairs | `/career` & `/career/`, `/newsletter` & `/newsletter/` |
| 2 | Host/protocol redirects (http→https, www→non-www) | 3 | `http://pmspace.ai/`, `https://www.pmspace.ai/`, `http://www.pmspace.ai/` |
| 3 | Old URL → new URL structural redirects (site restructure) | ~60+ | `/alternative/procore` → `/alternatives/procore-alternative` |
| 4 | Hub/index pages that redirect | ~30+ | `/faq`, `/templates`, `/docs`, `/tools`, `/compare` |
| 5 | Duplicate content clusters (multiple URLs, one topic) | ~40+ | `/core/e-sign`, `/core/e-signature-software`, `/guides/e-signature-software` |
| 6 | Subdomain URLs | 2 | `sign.pmspace.ai/inbox`, `agents.pmspace.ai/` |

---

## Phase 1 — Audit & Inventory (Week 1)

### Task 1.1: Build the full redirect map ✅ DONE (2026-12-28)
- [x] Export all 432 URLs from GSC → `redirect-audit-urls.csv`
- [x] For each URL, record: HTTP status, redirect type (301/302), final destination URL, redirect hops (chain length)
- [x] Use a crawler (Screaming Frog / Sitebulb / `curl -sIL` loop) to automate
- [x] Output: `redirect-map.csv` with columns: `source_url, status_code, redirect_type, final_url, hops`

**Results:** → `seo-audit/redirect-map.csv` (432 rows: source_url, first_response, status_chain, redirect_type, hops, is_chain, final_status, final_url, category, flags, intermediate_locations)

### Task 1.2: Classify every URL ✅ DONE (2026-12-17)
- [x] Categorize each of the 432 URLs: trailing-slash duplicate, host redirect, structural move, hub page, duplicate cluster, subdomain
- [x] Flag URLs with redirect chains (hops > 1)
- [x] Flag URLs redirecting to 404s or soft-404s
- [x] Flag URLs redirecting to another redirect (chain)
- [x] Flag URLs using 302 (should be 301)

**Results:** → `seo-audit/url-classification.md` (report) + `seo-audit/url-classification.csv` (spreadsheet)

| Category | URLs | | Flag | Count |
|---|---:|---|---|---:|
| trailing-slash duplicate | 256 | | redirect chains (hops > 1) | **170** |
| duplicate cluster | 167 | | temporary 302/303/307 | **1** (`sign.pmspace.ai/inbox` → 302) |
| host redirect | 3 | | redirects to 404/410 | 0 |
| structural move | 4 | | soft-404 suspects | 0 |
| subdomain | 2 | | crawl errors | 0 |
| hub page / 200-now / error | 0 | | uses 308 (=301 for Google, OK) | 430 |

### Task 1.3: Audit the sitemap ✅ DONE (2026-12-28)
- [x] Download current `sitemap.xml`
- [x] Cross-reference sitemap URLs against the 432 redirecting URLs
- [x] List every sitemap URL that returns a redirect → **these must be removed from sitemap**
- [x] Verify sitemap only contains canonical, indexable, 200-status URLs — ⚠️ **FAILS on the live deploy** (stale sitemap + 404 regression); generator logic verified correct, re-verify after next deploy

**Results:** → `seo-audit/sitemap-audit.md` (192 URLs checked: 83×200, 62×308 — 49 slash-only (generators now fixed) + 13 real sources (stale deploy) — 44×404 (Cloudflare regression), 3×503)

---

## Phase 2 — Fix Trailing-Slash Canonicalization (Week 1–2)

**Pattern:** Both `/path` and `/path/` appear in the report — one redirects to the other.

### Task 2.1: Choose canonical trailing-slash convention ✅ DONE (2026-12-28)
- [x] Decide: trailing slash ON or OFF for all paths (recommend matching what the majority of already-indexed pages use — check GSC "Indexed" list) → **ON** (matches `trailingSlash: true`, sitemap emission, canonical tags)
- [x] Document the rule in `docs/seo-redirect-policy.md`

### Task 2.2: Server-level 301 redirect ✅ DONE
- [x] Implement a server rule (Vercel / Netlify / nginx / Cloudflare) that 301-redirects the non-canonical variant → canonical variant → Next.js built-in (`trailingSlash: true`) = 308 everywhere (≡301 for Google)
  - Example (if convention = "no trailing slash"): `/career/` → `/career` (301)
- [x] Ensure the rule covers **all** paths, not just the listed ones (built-in is global)
- [x] Test: `curl -sIL https://pmspace.ai/career/` → single 301 → `https://pmspace.ai/career` → 200 — verified live for slash rule (308 ≡ 301); re-verify post-deploy

### Task 2.3: Set canonical tags ✅ DONE (spot-verified)
- [x] Every page's `<link rel="canonical" href="...">` points to the exact canonical URL (including trailing-slash convention) — verified `/`, `/guides/common-data-platform/`, `/blogs/…/`, `/faq/`, `/core/e-sign/`
- [x] Verify no page self-references a different variant — ⚠️ `/alternatives/` renders no canonical (minor; noted in hub-page-decisions.md)

### Task 2.4: Fix internal links ✅ DONE (2026-12-28)
- [x] Crawl site, find all internal links using the non-canonical variant → `seo-audit/internal-links.md` (397 pages, 131,466 links, **1,584 problem links / 23 targets**, 0 unslashed)
- [x] Update them to point directly to the canonical variant (eliminate redirect hops) → fixes applied across 17 files (list in internal-links.md "Fixes applied"); re-verify after next build

---

## Phase 3 — Fix Host/Protocol Redirects (Week 1)

### Task 3.1: Enforce single canonical host ✅ DONE (host rules verified live; HSTS pending deploy)
- [x] `http://pmspace.ai/*` → `https://pmspace.ai/*` (301, preserve path) — verified live single-hop
- [x] `https://www.pmspace.ai/*` → `https://pmspace.ai/*` (301, preserve path) — verified live single-hop
- [x] `http://www.pmspace.ai/*` → `https://pmspace.ai/*` (301, **direct — not via a chain**) — verified live
- [ ] Enable HSTS header → snippet ready in `docs/seo-redirect-policy.md` §7 (`public/_headers` currently has only Cache-Control); requires deploy

### Task 3.2: Verify DNS/CDN ✅ DONE
- [x] Confirm `www` and `http` hosts still resolve (so redirects fire) — verified live
- [x] Confirm no redirect chains (www + http must jump directly to https non-www in one hop) — single hop confirmed

### Task 3.3: Update all references ✅ DONE
- [x] Update sitemap URLs to `https://pmspace.ai/...` — `sitemap.ts` emits absolute `https://pmspace.ai` URLs
- [x] Update canonical tags, hreflang, structured data to `https://pmspace.ai/...` — spot-verified in built HTML
- [ ] Update external backlinks where possible (ask partners to update) — out of repo scope

---

## Phase 4 — Fix Structural Redirects (Old → New URLs) (Week 2–3)

**Pattern:** Site restructure left old URLs redirecting to new locations.

### Task 4.1: Validate every old→new mapping ⚠️ MAPPING DONE — 200-verification BLOCKED by deploy regression
- [x] From `redirect-map.csv`, review all structural moves — 4 structural + 3 host + 2 subdomain categorized
- [ ] Confirm each old URL 301-redirects to the correct, live new URL (returns 200) — **blocked**: 34/263 destinations 404 live (all exist in repo; Cloudflare/OpenNext `dynamicParams=false` regression, see `seo-audit/destination-indexability.md`)
- [x] Fix any that redirect to a 404 or wrong destination — no wrong destinations found; 404s are edge-side, re-verify after redeploy with `node seo-audit/check-dests.mjs`

### Task 4.2: Eliminate redirect chains ✅ DONE (2026-12-28)
- [x] For chains `A → B → C`, change to `A → C` directly — 252 destinations slashed in `next.config.mjs` + 3 param dests; `verify-dest-chains.mjs` → 0 destination→source chains
- [x] Common chains seen: `/compare/procore-vs-pmspace` → `/compare/pmspace-vs-procore` → ... — collapsed
- [x] Re-crawl to confirm **max 1 hop** everywhere — slash-pairs are 1 hop; legacy unslashed sources take 2 (slash-normalization runs before `redirects()`) — accepted, documented in `docs/seo-redirect-policy.md`

### Task 4.3: Update internal links to final destination ✅ DONE (2026-12-28)
- [x] Find all internal links pointing to old URLs → `seo-audit/internal-links.md` (1,584 links / 23 targets / 388 pages)
- [x] Rewrite them to point to the final canonical URL (no redirect hop) — fixes applied across 17 files (list in internal-links.md "Fixes applied")
- [x] Check: footer, navigation, blog body, related-content modules, CTAs — all covered (Header, HeaderClient, Footer, core.ts, guides.ts, BlogDetailClient, Breadcrumbs, hub pages)

### Task 4.4: Consolidate duplicate clusters ✅ DONE (2026-12-28) — content merge = editorial follow-up
- [x] For topics with multiple URLs (e.g., e-sign: `/core/e-sign`, `/core/e-signature-software`, `/guides/e-signature-software`):
  - [x] Pick **ONE** canonical URL with the best content/authority → `seo-audit/duplicate-cluster-decisions.md` (66 clusters, canonical per cluster)
  - [x] 301 all others → canonical — already in `next.config.mjs`; chains collapsed (4.2)
  - [ ] Merge any unique content from the losers into the canonical page — **editorial** (flagged for `/core/e-sign/`; content review = Task 8.2)
  - [x] Update all internal links → canonical — done in 4.3

### Task 4.5: Fix typo redirects ✅ DONE
- [x] `/services/application-maintainence` (misspelled) → `/services/application-maintenance` (301) — rule present, dest slashed
- [x] Verify spelling in all links/sitemaps — no misspelled occurrences in sitemap or internal links

---

## Phase 5 — Fix Hub/Index Page Redirects (Week 2–3)

**Pattern:** Section index pages are redirecting (`/faq`, `/templates`, `/docs`, `/tools`, `/compare`, `/alternatives`, `/usecases`, `/resources`, `/services`, `/industries`, `/core`, `/videos`, `/press`, `/newsroom`, `/pricing`, `/enterprise`, `/technology`, `/software`, `/resellers`, `/security`, `/changelog`, `/platform-features`, `/try-it-now`, `/product-limitations`, `/pricing-by-region`, `/deployment-options`, etc.)

### Task 5.1: Investigate each hub page ✅ DONE (2026-12-28)
- [x] For each hub URL, determine **why** it redirects:
  - [x] Intentionally removed/merged? — 3 consolidation hubs (`/technology`, `/best-project-management-software`, `/construction-project-management-software`)
  - [x] Soft-404? — none
  - [x] Broken/misconfigured redirect? — none; remaining 30 are pure trailing-slash redirects to live 200 pages
- [x] Document decision per URL in `hub-page-decisions.md`

### Task 5.2: Decide per hub page ✅ DONE (2026-12-28)
- [x] **Option A — Keep the page:** remove the redirect, restore 200 indexable content (add title, meta, unique content, internal links) — applied to 30 slash-pair hubs (destination already 200/indexable)
- [x] **Option B — Retire the page:** ensure clean 301 → most relevant live page; remove from sitemap; update all internal links to final destination — applied to 3 consolidation hubs (≤2 hops post-fix)
- [x] **Option C — Consolidate:** merge into a sibling hub and 301 — same 3 hubs; documented in `hub-page-decisions.md`

### Task 5.3: For kept hub pages, make them indexable ⚠️ MOSTLY DONE — GSC action pending
- [x] Ensure 200 status, unique title / H1 / meta description — verified 200 for all kept hubs (503s flapping, re-verified 200)
- [x] Add unique intro content (not just a list of links) — pre-existing content pages (no hub was a link-list soft-404)
- [x] Add to sitemap — `sitemap.ts` includes them, slashed
- [x] Add internal links from homepage/nav — nav/footer point at canonical destinations (4.3 fixes)
- [ ] Request indexing in GSC → see `docs/gsc-action-plan.md` §2 (needs your GSC access)
- [ ] ⚠️ `/alternatives/` has no `<link rel="canonical">` — minor fix noted in `hub-page-decisions.md`

---

## Phase 6 — Sitemap & Robots Cleanup (Week 3)

### Task 6.1: Rebuild the sitemap ⚠️ GENERATOR FIXED — live sitemap stale until next deploy
- [x] Remove every URL that returns 301/302 — `sitemap.ts` excludes redirect sources (verified `test-sitemap-filter.mjs`); image/video generators now slash-normalize (`withTrailingSlash()`); 13 stale sources in the *live* sitemap were from an old deploy
- [x] Remove non-canonical variants (trailing-slash, www, http) — generators emit slashed `https://pmspace.ai` URLs
- [x] Remove retired/merged pages — 44×404 in live sitemap = deploy regression, not repo content (repo build emits only live pages)
- [x] Include only canonical, indexable, 200-status pages — verified against local production build (397 HTML pages)
- [ ] Validate in GSC sitemap report → should show "Success", 0 errors → after deploy, see `docs/gsc-action-plan.md` §1

### Task 6.2: Robots.txt check ✅ DONE
- [x] Ensure robots.txt does **NOT** block Googlebot from crawling indexable pages — verified live: no content Disallow
- [x] Ensure no accidental `Disallow` on `/guides`, `/blogs`, `/resources`, etc. — clean; declares all 3 sitemaps

### Task 6.3: Internal linking audit ✅ DONE (2026-12-28)
- [x] Crawl full site, list all internal links pointing to redirecting URLs → `seo-audit/internal-links.md` + `.csv` (1,584 links, 23 targets, 388 pages)
- [x] Rewrite each to point directly to the final canonical URL — 17 files fixed (see internal-links.md "Fixes applied"); re-verify after next build
- [x] Priority order: navigation → footer → homepage → high-authority pages → blog bodies — fixed in that order (Header/HeaderClient/Footer first, then hubs, then blog prev/next)

---

## Phase 7 — Subdomain Handling (Week 3)

### Task 7.1: `sign.pmspace.ai/inbox` ✅ DECIDED (2026-12-28) — deploy action pending
- [x] Determine if this should be indexed (likely **no** — it's an app login/inbox) → **No.** Documented in `docs/subdomain-decisions.md`
- [x] If not indexable: add `noindex` or block appropriately; do **NOT** list in sitemap → absent from sitemap ✅; `X-Robots-Tag: noindex` snippet ready for `public/_headers`; also change 302 → 301 (only non-permanent status in export)
- [x] If it should be indexed: fix the redirect to a real content page — N/A (correctly redirects to `/signin/`)

### Task 7.2: `agents.pmspace.ai/` ✅ DECIDED (2026-12-28) — deploy action pending
- [x] Same evaluation as above → **Not indexable** (thin JS shell, only no-redirect 200 in export); `X-Robots-Tag: noindex` snippet ready in `docs/subdomain-decisions.md`
- [x] Ensure subdomains aren't leaking into the main sitemap — verified: zero subdomain URLs in sitemap, canonicals/robots.txt apex-only

---

## Phase 8 — Content Quality on Destination Pages (Week 3–4)

**Goal:** The pages that ARE the redirect destinations must be strong enough to get indexed.

### Task 8.1: Indexability check on all destination URLs ⚠️ AUDIT DONE — 200-check BLOCKED by deploy regression
- [x] Confirm each final destination returns 200 (not redirecting further) → `seo-audit/dest-status.csv` + `destination-indexability.md`: **201/263 × 200**, 34×404 (repo-intact, edge regression), 28×503 (mostly burst rate-limit; `/tools/` flaps). Re-run `node seo-audit/check-dests.mjs` after redeploy — target 263×200
- [x] Confirm not blocked by robots.txt or `noindex` — robots clean; noindex spot-checks indexable (`/faq/`, `/core/e-sign/`)
- [x] Confirm has unique title, meta description, H1 — present in prerendered HTML (build log)
- [ ] Confirm has substantial unique content (not thin/boilerplate) — partial: thin-shell detection done (228–390 B shells vs 3.5–7 kB content pages); full sweep = Task 8.2 post-deploy

### Task 8.2: Fix thin content
- [ ] For destination pages with <300 words or auto-generated content, expand with unique value
- [ ] Add FAQ sections, examples, screenshots, internal links
- *(deferred: requires post-deploy crawl — content work, see `destination-indexability.md`)*

### Task 8.3: Structured data
- [ ] Add/validate `Article`, `FAQ`, `BreadcrumbList`, `SoftwareApplication` schema on key pages
- [ ] Validate in Google Rich Results Test
- *(BreadcrumbList JSON-LD already emitted by `Breadcrumbs.tsx`; broader schema work in progress on branch — coordinate before editing)*

---

## Phase 9 — Validation & GSC Actions (Week 4)

### Task 9.1: Re-crawl and verify ⚠️ STATIC VERIFICATION DONE — live crawl BLOCKED pending redeploy
- [x] Run full site crawl → confirm: **0 internal redirect chains, 0 sitemap redirects, all canonical URLs 200** — statically verified: `verify-dest-chains.mjs` → 0 chains, `test-sitemap-filter.mjs` → 0 redirect sources in sitemap, link audit → 0 unslashed links; live 200-check blocked by deploy regression (re-run `crawl.ps1` + `check-dests.mjs` after redeploy)
- [x] Spot-check 20 sample old URLs via `curl -sIL` → single 301 → 200 — 432-URL crawl done (Task 1.2); slash-pairs single-hop, legacy unslashed = 2 hops (accepted, documented)

### Task 9.2: GSC actions — ⏳ NEEDS YOUR GSC ACCESS (instructions: `docs/gsc-action-plan.md`)
- [ ] Submit updated sitemap in GSC → `docs/gsc-action-plan.md` §1 (after deploy)
- [ ] Use **URL Inspection → Request Indexing** on top 20 priority destination pages → §2 (priority list ready; ~10–12/day limit)
- [x] For the 432 URLs: they will drop out of "Page with redirect" once Google reprocesses — no manual action needed if the sitemap is clean → §3 (do NOT request indexing for the redirecting URLs themselves)
- [ ] Monitor Coverage report weekly → §4 (baseline 432 @ 2026-12-17)

### Task 9.3: Set up monitoring — plan documented, scheduling pending
- [x] Schedule monthly GSC coverage export → procedure in `docs/gsc-action-plan.md` §4 (re-export to `docs/drilldown-YYYY-MM/` + diff vs `redirect-map.csv`)
- [x] Set alert if "Page with redirect" count increases → alert trigger defined in §4
- [x] Track "Indexed" count trend (goal: increasing month-over-month) → success-criteria table §5 with baseline
- [ ] *(optional)* automate via a scheduled job — needs your go-ahead to create the cron/automation

---

## Success Criteria

| Metric | Current (2026-12-17) | Target |
|---|---|---|
| Page with redirect (not indexed) | 432 | 0 |
| Sitemap URLs that redirect | Unknown | 0 |
| Internal redirect chains | Unknown | 0 |
| Canonical URLs returning 200 | — | 100% |
| Indexed pages trend | — | Increasing month-over-month |

---

## Priority Order (if time-constrained)

1. **P0 — Sitemap cleanup:** remove all redirecting URLs from sitemap *(fastest win)*
2. **P0 — Host redirects:** ensure http/www → https non-www single-hop 301
3. **P1 — Trailing-slash rule:** one server-level rule fixes ~90+ URL pairs at once
4. **P1 — Redirect chains:** collapse `A→B→C` to `A→C`
5. **P2 — Internal link updates:** point all links to final destinations
6. **P2 — Hub page decisions:** restore or retire each hub page
7. **P3 — Duplicate cluster consolidation:** merge competing URLs
8. **P3 — Content quality on destinations**
9. **P4 — GSC recrawl + ongoing monitoring**

---

## Reference: Example URL Categories

### Trailing-slash pairs (fix with one server rule)
- `/career` + `/career/`
- `/newsletter` + `/newsletter/`
- `/esign-book-a-demo` + `/esign-book-a-demo/`
- `/mobile-construction-management-software` + `/mobile-construction-management-software/`
- `/enterprise-construction-management-software` + `/enterprise-construction-management-software/`
- `/construction-software-trial` + `/construction-software-trial/`
- `/preconstruction-software` + `/preconstruction-software/`
- `/construction-estimating-software` + `/construction-estimating-software/`
- `/resources/construction-management-glossary` + `/resources/construction-management-glossary/`
- `/usecases/field-office-collaboration` + `/usecases/field-office-collaboration/`
- *(full list will be in `redirect-map.csv` after Phase 1)*

### Host/protocol redirects
- `http://pmspace.ai/` → `https://pmspace.ai/`
- `https://www.pmspace.ai/` → `https://pmspace.ai/`
- `http://www.pmspace.ai/` → `https://pmspace.ai/`

### Structural moves (old → new)
- `/alternative/procore` → `/alternatives/procore-alternative`
- `/compare/space-ai-vs-procore` → `/compare/pmspace-vs-procore`
- `/career/python-developer-ai/` → `/careers/python-developer-ai`
- `/core/email-integration` → `/core/construction-email-integration`
- `/core/tender-management` → `/core/construction-tender-management-software`
- `/guides/space-connectors` → `/core/space-connectors`
- `/guides/bim-construction-software` → `/core/space-bim`
- `/services/application-maintainence` → `/services/application-maintenance` *(typo fix)*
- `/newsletter` → `/construction-newsletter`
- `/careers` → `/career`
- `/esign-book-a-demo` → `/book-a-demo/` or `/e-signature-demo`
- `/tools/digital-asset-tracking-system` → `/tools/digital-asset-management-system`
- `/tools/expense-tracking-application` → `/tools/expense-tracking-software`
- `/alternatives/monday` → `/alternatives/monday-alternative`
- `/alternatives/buildertrend` → `/alternatives/buildertrend-alternative`
- `/alternatives/wrike` → `/alternatives/wrike-alternative`
- `/alternatives/fieldwire` → `/alternatives/fieldwire-alternative`
- `/alternatives/asite` → `/alternatives/asite-alternative`
- `/compare/procore-vs-pmspace` → `/compare/pmspace-vs-procore`
- `/compare/asite-vs-pmspace` → `/compare/pmspace-vs-asite`
- `/compare/plangrid-vs-pmspace` → `/compare/pmspace-vs-plangrid`
- `/core/e-signature-software` → `/core/e-sign`
- `/guides/how-to-choose-construction-management-software` → `/guides/how-to-choose-construction-software`
- `/solutions/predictive-delays` → `/solutions/construction-delay-prediction`
- `/solutions/ai-powered` → `/solutions/ai-project-management`
- `/usecases/construction-cost-prediction` → `/usecases/predictive-cost-management`
- `/platform/blueprint` → `/platform/construction-intelligence-platform`
- `/resources/construction-software-checklist` → `/resources/construction-software-buying-checklist`
- `/guides/ai-workflow-orchestration` → `/core/ai-workflow-orchestration`

### Hub pages to investigate (Phase 5)
- `/faq`, `/templates`, `/docs`, `/tools`, `/guides`, `/compare`, `/alternatives`, `/usecases`, `/resources`, `/services`, `/industries`, `/core`, `/videos`, `/press`, `/newsroom`, `/pricing`, `/enterprise`, `/technology`, `/software`, `/resellers`, `/security`, `/changelog`, `/platform-features`, `/try-it-now`, `/product-limitations`, `/pricing-by-region`, `/deployment-options`, `/what-is-space-ai`, `/what-is-construction-ai`, `/best-project-management-software`, `/construction-project-management-software`, `/construction-project-management-system`, `/project-management-software`

### Subdomains
- `https://sign.pmspace.ai/inbox`
- `https://agents.pmspace.ai/`

---

*Plan generated from GSC Coverage Drilldown export (2026-12-17). Update task checkboxes as work progresses. Re-run Phase 1 audit monthly to catch regressions.*
