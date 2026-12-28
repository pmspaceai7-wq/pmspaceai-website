# SEO Redirect Policy — pmspace.ai

**Task 2.1 deliverable** · Created 2026-12-28 · Applies to `next.config.mjs` redirects, `src/middleware.ts`, and all future URL changes.

## 1. Canonical trailing-slash convention: **ON (trailing slash required)**

**Decision:** every path URL ends with `/` (`https://pmspace.ai/guides/x/`), except files (`/sitemap.xml`, `/robots.txt`, assets).

**Rationale (matching plan guidance — use what the majority of indexed pages already use):**
- `next.config.mjs` sets `trailingSlash: true` → Next.js itself 308-redirects `/path` → `/path/` on every request.
- `src/app/sitemap.ts` emits slashed URLs; the live sitemap already serves slashed `<loc>`s.
- Existing canonical tags self-reference slashed URLs (verified: `/`, `/guides/common-data-platform/`, `/blogs/…/`).
- The 432-URL GSC list is dominated (~256) by unslashed duplicates — slashed form is the survivor.

## 2. Redirect rules

| Rule | Status | Where |
|---|---|---|
| `http://` → `https://` (same host/path) | 301/308, single hop | edge/Cloudflare + middleware |
| `www.pmspace.ai` → `pmspace.ai` | 301, **single hop** (verified live) | middleware |
| `/path` → `/path/` (slash normalization) | **308** (Next built-in, `trailingSlash: true`) | Next.js |
| Old → new structural moves | 301/308, **exactly 1 hop to the final slashed URL** | `next.config.mjs` `redirects()` |
| Removed pages | 410 (gone) via middleware (`/webinars/` etc.) | `src/middleware.ts` |
| UTM/noise params stripped | 301 (middleware) | `src/middleware.ts` |

**HTTP status note:** the site uses **308** for permanent redirects (Next.js `permanent: true` under this config). 308 is semantically identical to 301 for Google and for browsers — it is *not* a defect and needs no change (430/432 URLs in the GSC export use it).

## 3. Chain-free requirement (the core rule)

> **Every redirect source must point directly at a URL that returns 200 — no intermediate hops.**

Enforced by construction (2026-12-28 changes):
1. **All 255 non-file destinations in `next.config.mjs` end with `/`** — a rule's destination can therefore never trigger the slash-normalization hop (`rule → slash-dest` chains eliminated; verified: `node seo-audit/verify-dest-chains.mjs` → 0 destination→source chains).
2. **Param destinations carry the slash inside the param suffix:** `/career/:slug*` → `/careers/:slug*/`, `/transform/:path*` → `/platform/:path*/` (path-to-regexp compiles `:slug*` to `…/` when empty and `…/<value>/` when present).
3. **No rule's destination may match another rule's source** — regression test: `node seo-audit/verify-dest-chains.mjs` (must print `OK: 0 destination->source chains`).
4. **Known residual:** an *unslashed source* (e.g. `/alternative/procore`) takes 2 hops (slash-normalize → rule) because Next's slash normalization runs before `redirects()`. This is inherent to `trailingSlash: true` and is accepted — it yields max 2 hops for legacy unslashed links, 1 hop for slashed ones. New internal links must always be written slashed (see §5).

## 4. Adding or changing a URL — checklist

1. Decide the canonical form once (slashed). Add the page at that exact path.
2. Add ONE rule: `source` = old path (unslashed form is fine — slash-lenient matching), `destination` = **new path with trailing slash** (or `:param*/` suffix for params).
3. Verify no chain: `node seo-audit/verify-dest-chains.mjs`.
4. Update internal links (never rely on the redirect): `node seo-audit/internal-links.mjs`.
5. Confirm sitemap emits only the canonical URL: `node seo-audit/test-sitemap-filter.mjs`.
6. Never reuse an old source for two destinations; never point a destination at a retiring URL.

## 5. Internal links

All `<a href>` in templates, components, MDX, data files (`src/lib/*.ts`) must use the **final canonical URL with trailing slash** (`/core/e-sign/`, not `/core/e-sign` or `/alternative/procore`). Redirects exist for *external/backlink* preservation only.

## 6. Status-code conventions

- **301 or 308** — permanent move (either is fine; 308 is Next's default here).
- **302/307** — only for genuinely temporary situations; never for SEO-visible moves. (Open exception: `sign.pmspace.ai/inbox` → 302 → `/signin/` — see subdomain decisions; recommended to convert to 301 once decided.)
- **410** — intentionally removed content (middleware).
- **404** — never as a redirect destination.

## 7. Host policy

Single canonical host: **`https://pmspace.ai`** (no `www`, no `http`). Sitemap, canonicals, structured data, hreflang all use this exact origin. **HSTS not yet enabled** — add to `public/_headers` (Cloudflare) on next deploy:

```
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```
(plus verify `www`/`http` still resolve so the redirects keep firing — Task 3.2.)
