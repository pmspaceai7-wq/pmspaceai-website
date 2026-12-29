# Duplicate Cluster Decisions — pmspace.ai (Plan Task 4.4)

**Date:** 2026-12-28 · Data: `seo-audit/url-classification.csv` (167 URLs, 66 convergence clusters)

Every cluster = ≥2 GSC URLs that converge on one final URL (normalization-only clustering — token-based clustering was rejected as unreliable). **All 66 clusters already 301/308 to a single canonical destination**, and the 2026-12-28 destination-slash fix guarantees each redirect lands directly on the 200 URL (no trailing hop).

## Decisions

**Default decision: Option C — consolidate (already done at redirect level).** The canonical below is the survivor; all other members 308 → it. Remaining work was only (a) chain elimination (✅ done), (b) internal links → canonical (✅ done, see `internal-links.md`).

| Cluster | Members | Canonical (200 ✓) | Notes |
|---|---:|---|---|
| C2 | 7 | `/alternatives/procore-alternative/` | `/compare/*` vs `/alternative/*` vs `/alternatives/*` families merged |
| C64 | 6 | `/usecases/` | three old usecase slugs → hub |
| C28 | 6 | `/guides/email-integration/` | e-mail integration family (also hideFromCore in core.ts) |
| C27 | 6 | `/guides/common-data-platform/` | CDE family |
| C32 | 5 | `/core/e-sign/` | e-sign family — canonical has strong content (static page) |
| C8/C4 | 5+5 | `/alternatives/plangrid-alternative/`, `/alternatives/asite-alternative/` | compare↔alternatives merges |
| C31 | 4 | `/guides/ai-construction-management-complete-guide/` | ~12 AI topic slugs consolidated here (see redirects list) |
| C33/C34/C29/C30/C25 | 4×4+4+2+2 | `/core/space-bim/`, `/core/space-connectors/`, `/core/construction-tender-management-software/`, `/core/custom-workstreams/`, `/core/ai-lean-construction-platform/` | guides→core moves; hub cards now link `/core/…` directly |
| C19/C22/C45/C61/C63/C62 | 2–4 each | topic money pages (`/construction-estimation-software/`, `/construction-rfi-management-software/`, …) | tools↔money-page merges |
| C52–C55 | 2 each | `/services/*-services/` | services slug fixes applied in `services/page.tsx` |
| C49/C48/C65/C66/C43 | 1–2 | `/resources/ai-construction/…`, `/usecases/…` | hub card slugs fixed in `AIConstructionHubPage.tsx` |
| C16/C17 | 2+2 | `/careers/`, `/careers/python-developer-ai/` | `/career`→`/careers` param rule now emits `:slug*/` |
| C1/C12/C14/C23/C24/C37/C46/C50… | 1–3 | homepage/hub destinations | slash-pairs + trivial merges |

Full member lists: `SELECT cluster_id, source_url, final_url FROM url-classification WHERE category='duplicate cluster'` (CSV).

## Content-merge follow-ups (recommendation only — editorial decision)
- **`/core/e-sign/`** is the canonical for 5 URLs — ensure unique content from retired `/core/e-signature-software/` / `/guides/e-signature-software/` was merged (page content predates this audit; content review = Plan Task 8.2).
- Cluster members' **titles/meta** must not compete: canonical pages should self-reference only their canonical URL (spot-checked ✅ for `/core/e-sign/`).
- No cluster destination 404s *in the repo* — the live 404s are the deploy regression (`destination-indexability.md`), not content problems.
