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

### Task 1.1: Build the full redirect map
- [ ] Export all 432 URLs from GSC → `redirect-audit-urls.csv`
- [ ] For each URL, record: HTTP status, redirect type (301/302), final destination URL, redirect hops (chain length)
- [ ] Use a crawler (Screaming Frog / Sitebulb / `curl -sIL` loop) to automate
- [ ] Output: `redirect-map.csv` with columns: `source_url, status_code, redirect_type, final_url, hops`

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

### Task 1.3: Audit the sitemap
- [ ] Download current `sitemap.xml`
- [ ] Cross-reference sitemap URLs against the 432 redirecting URLs
- [ ] List every sitemap URL that returns a redirect → **these must be removed from sitemap**
- [ ] Verify sitemap only contains canonical, indexable, 200-status URLs

---

## Phase 2 — Fix Trailing-Slash Canonicalization (Week 1–2)

**Pattern:** Both `/path` and `/path/` appear in the report — one redirects to the other.

### Task 2.1: Choose canonical trailing-slash convention
- [ ] Decide: trailing slash ON or OFF for all paths (recommend matching what the majority of already-indexed pages use — check GSC "Indexed" list)
- [ ] Document the rule in `docs/seo-redirect-policy.md`

### Task 2.2: Server-level 301 redirect
- [ ] Implement a server rule (Vercel / Netlify / nginx / Cloudflare) that 301-redirects the non-canonical variant → canonical variant
  - Example (if convention = "no trailing slash"): `/career/` → `/career` (301)
- [ ] Ensure the rule covers **all** paths, not just the listed ones
- [ ] Test: `curl -sIL https://pmspace.ai/career/` → single 301 → `https://pmspace.ai/career` → 200

### Task 2.3: Set canonical tags
- [ ] Every page's `<link rel="canonical" href="...">` points to the exact canonical URL (including trailing-slash convention)
- [ ] Verify no page self-references a different variant

### Task 2.4: Fix internal links
- [ ] Crawl site, find all internal links using the non-canonical variant
- [ ] Update them to point directly to the canonical variant (eliminate redirect hops)

---

## Phase 3 — Fix Host/Protocol Redirects (Week 1)

### Task 3.1: Enforce single canonical host
- [ ] `http://pmspace.ai/*` → `https://pmspace.ai/*` (301, preserve path)
- [ ] `https://www.pmspace.ai/*` → `https://pmspace.ai/*` (301, preserve path)
- [ ] `http://www.pmspace.ai/*` → `https://pmspace.ai/*` (301, **direct — not via a chain**)
- [ ] Enable HSTS header

### Task 3.2: Verify DNS/CDN
- [ ] Confirm `www` and `http` hosts still resolve (so redirects fire)
- [ ] Confirm no redirect chains (www + http must jump directly to https non-www in one hop)

### Task 3.3: Update all references
- [ ] Update sitemap URLs to `https://pmspace.ai/...`
- [ ] Update canonical tags, hreflang, structured data to `https://pmspace.ai/...`
- [ ] Update external backlinks where possible (ask partners to update)

---

## Phase 4 — Fix Structural Redirects (Old → New URLs) (Week 2–3)

**Pattern:** Site restructure left old URLs redirecting to new locations.

### Task 4.1: Validate every old→new mapping
- [ ] From `redirect-map.csv`, review all structural moves
- [ ] Confirm each old URL 301-redirects to the correct, live new URL (returns 200)
- [ ] Fix any that redirect to a 404 or wrong destination

### Task 4.2: Eliminate redirect chains
- [ ] For chains `A → B → C`, change to `A → C` directly
- [ ] Common chains seen: `/compare/procore-vs-pmspace` → `/compare/pmspace-vs-procore` → ...
- [ ] Re-crawl to confirm **max 1 hop** everywhere

### Task 4.3: Update internal links to final destination
- [ ] Find all internal links pointing to old URLs
- [ ] Rewrite them to point to the final canonical URL (no redirect hop)
- [ ] Check: footer, navigation, blog body, related-content modules, CTAs

### Task 4.4: Consolidate duplicate clusters
- [ ] For topics with multiple URLs (e.g., e-sign: `/core/e-sign`, `/core/e-signature-software`, `/guides/e-signature-software`):
  - [ ] Pick **ONE** canonical URL with the best content/authority
  - [ ] 301 all others → canonical
  - [ ] Merge any unique content from the losers into the canonical page
  - [ ] Update all internal links → canonical

### Task 4.5: Fix typo redirects
- [ ] `/services/application-maintainence` (misspelled) → `/services/application-maintenance` (301)
- [ ] Verify spelling in all links/sitemaps

---

## Phase 5 — Fix Hub/Index Page Redirects (Week 2–3)

**Pattern:** Section index pages are redirecting (`/faq`, `/templates`, `/docs`, `/tools`, `/compare`, `/alternatives`, `/usecases`, `/resources`, `/services`, `/industries`, `/core`, `/videos`, `/press`, `/newsroom`, `/pricing`, `/enterprise`, `/technology`, `/software`, `/resellers`, `/security`, `/changelog`, `/platform-features`, `/try-it-now`, `/product-limitations`, `/pricing-by-region`, `/deployment-options`, etc.)

### Task 5.1: Investigate each hub page
- [ ] For each hub URL, determine **why** it redirects:
  - [ ] Intentionally removed/merged?
  - [ ] Soft-404?
  - [ ] Broken/misconfigured redirect?
- [ ] Document decision per URL in `hub-page-decisions.md`

### Task 5.2: Decide per hub page
- [ ] **Option A — Keep the page:** remove the redirect, restore 200 indexable content (add title, meta, unique content, internal links)
- [ ] **Option B — Retire the page:** ensure clean 301 → most relevant live page; remove from sitemap; update all internal links to final destination
- [ ] **Option C — Consolidate:** merge into a sibling hub and 301

### Task 5.3: For kept hub pages, make them indexable
- [ ] Ensure 200 status, unique title / H1 / meta description
- [ ] Add unique intro content (not just a list of links)
- [ ] Add to sitemap
- [ ] Add internal links from homepage/nav
- [ ] Request indexing in GSC

---

## Phase 6 — Sitemap & Robots Cleanup (Week 3)

### Task 6.1: Rebuild the sitemap
- [ ] Remove every URL that returns 301/302
- [ ] Remove non-canonical variants (trailing-slash, www, http)
- [ ] Remove retired/merged pages
- [ ] Include only canonical, indexable, 200-status pages
- [ ] Validate in GSC sitemap report → should show "Success", 0 errors

### Task 6.2: Robots.txt check
- [ ] Ensure robots.txt does **NOT** block Googlebot from crawling indexable pages
- [ ] Ensure no accidental `Disallow` on `/guides`, `/blogs`, `/resources`, etc.

### Task 6.3: Internal linking audit
- [ ] Crawl full site, list all internal links pointing to redirecting URLs
- [ ] Rewrite each to point directly to the final canonical URL
- [ ] Priority order: navigation → footer → homepage → high-authority pages → blog bodies

---

## Phase 7 — Subdomain Handling (Week 3)

### Task 7.1: `sign.pmspace.ai/inbox`
- [ ] Determine if this should be indexed (likely **no** — it's an app login/inbox)
- [ ] If not indexable: add `noindex` or block appropriately; do **NOT** list in sitemap
- [ ] If it should be indexed: fix the redirect to a real content page

### Task 7.2: `agents.pmspace.ai/`
- [ ] Same evaluation as above
- [ ] Ensure subdomains aren't leaking into the main sitemap

---

## Phase 8 — Content Quality on Destination Pages (Week 3–4)

**Goal:** The pages that ARE the redirect destinations must be strong enough to get indexed.

### Task 8.1: Indexability check on all destination URLs
- [ ] Confirm each final destination returns 200 (not redirecting further)
- [ ] Confirm not blocked by robots.txt or `noindex`
- [ ] Confirm has unique title, meta description, H1
- [ ] Confirm has substantial unique content (not thin/boilerplate)

### Task 8.2: Fix thin content
- [ ] For destination pages with <300 words or auto-generated content, expand with unique value
- [ ] Add FAQ sections, examples, screenshots, internal links

### Task 8.3: Structured data
- [ ] Add/validate `Article`, `FAQ`, `BreadcrumbList`, `SoftwareApplication` schema on key pages
- [ ] Validate in Google Rich Results Test

---

## Phase 9 — Validation & GSC Actions (Week 4)

### Task 9.1: Re-crawl and verify
- [ ] Run full site crawl → confirm: **0 internal redirect chains, 0 sitemap redirects, all canonical URLs 200**
- [ ] Spot-check 20 sample old URLs via `curl -sIL` → single 301 → 200

### Task 9.2: GSC actions
- [ ] Submit updated sitemap in GSC
- [ ] Use **URL Inspection → Request Indexing** on top 20 priority destination pages
- [ ] For the 432 URLs: they will drop out of "Page with redirect" once Google reprocesses — no manual action needed if the sitemap is clean
- [ ] Monitor Coverage report weekly

### Task 9.3: Set up monitoring
- [ ] Schedule monthly GSC coverage export
- [ ] Set alert if "Page with redirect" count increases
- [ ] Track "Indexed" count trend (goal: increasing month-over-month)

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
