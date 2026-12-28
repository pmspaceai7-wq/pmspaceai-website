# Subdomain Decisions — pmspace.ai (Plan Phase 7)

**Date:** 2026-12-28 · Data: `seo-audit/redirect-map.csv` (category = subdomain)

## Task 7.1 — `https://pmspace.ai` host variants + `sign.pmspace.ai/inbox`

| URL | Observed | Decision |
|---|---|---|
| `sign.pmspace.ai/inbox` | **302** → `https://pmspace.ai/signin/` | **Not indexable (app login surface).** Keep the redirect (it correctly lands users on the canonical sign-in page) but: (1) it must **never** enter the sitemap ✅ (verified absent), (2) change **302 → 301** — the destination is permanent, and 302 is the only non-permanent status in the whole export (flagged in Task 1.2), (3) optionally add `X-Robots-Tag: noindex` at the edge for `sign.pmspace.ai/*` so GSC stops revisiting. |

**Action for deploy owner:** add to `public/_headers` (Cloudflare):

```
sign.pmspace.ai/*
  X-Robots-Tag: noindex
```

…and change the `sign.pmspace.ai/inbox` rule to `permanent: true` (301/308) **or** leave the 302 and rely on noindex — either removes it from GSC; 301 + noindex is belt-and-braces.

## Task 7.2 — `agents.pmspace.ai/`

| URL | Observed | Decision |
|---|---|---|
| `agents.pmspace.ai/` | **200**, thin JS shell (no server-rendered content — flagged in Task 1.2 as the only no-redirect 200) | **Not indexable.** It's an app shell, not content. Actions: (1) add `X-Robots-Tag: noindex` (or a `noindex` meta in the shell) so Google drops it, (2) never list it in the main sitemap ✅ (verified absent), (3) if it should rank someday, it needs real SSR content first — out of scope. |

**Action for deploy owner:** add to `public/_headers`:

```
agents.pmspace.ai/*
  X-Robots-Tag: noindex
```

## Subdomain leakage check (Task 7.2 second half)
- [x] Main `sitemap.xml` contains **zero** subdomain URLs (origin is always `https://pmspace.ai`)
- [x] Canonical tags reference `https://pmspace.ai` only (spot-checked)
- [x] `robots.txt` on the apex declares only apex sitemaps
- [ ] After next deploy: confirm `https://sign.pmspace.ai/robots.txt` and `https://agents.pmspace.ai/robots.txt` don't *allow* full crawling with thin content — noindex header is the primary control either way.
