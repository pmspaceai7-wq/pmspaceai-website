# Task 1.2 - URL Classification & Redirect Audit

**Generated:** 2026-12-17 21:56  
**Source:** GSC Coverage Drilldown export (432 URLs, 2026-12-17)  
**Method:** Live crawl of every URL (curl, GET, browser UA, follows redirects, max 25s)

## 1. Summary

| Metric | Count |
|---|---:|
| URLs crawled | 432 |
| With redirect (GSC issue confirmed) | 431 |
| No redirect now - returns 200 (GSC data stale) | 1 |
| Crawl errors / no response | 0 |
| **Flagged: redirect chains (hops > 1)** | **170** |
| **Flagged: temporary redirects 302/303/307** | **1** |
| Uses 308 permanent redirect (acceptable, = 301 for Google) | 430 |
| **Flagged: redirects to 404/410** | **0** |
| **Flagged: other non-200 finals (403/500/etc.)** | **0** |
| **Flagged: soft-404 suspects (200 + 'not found' title)** | **0** |
| Thin final pages (<1KB HTML) | 1 |

### Category breakdown

| Category | URLs | Fix |
|---|---:|---|
| trailing-slash duplicate | 256 | Apply global trailing-slash 301 rule (Task 2.2) |
| host redirect | 3 | Ensure single-hop http/www -> https apex 301; drop from sitemap/links (Task 3) |
| structural move | 4 | Validate 301 -> correct live URL; update internal links (Task 4.1-4.3) |
| hub page | 0 | Decide: restore as 200 or retire with 301 (Task 5) |
| duplicate cluster | 167 | Consolidate to ONE canonical URL, 301 the rest (Task 4.4) |
| subdomain | 2 | noindex app subdomains / keep out of sitemap (Task 7) |
| no-redirect (200 now) | 0 | Returns 200 already - GSC stale; re-verify sitemap + request recrawl |
| error | 0 | Crawl failed - re-check manually |

### First-hop status distribution

| First response | URLs |
|---|---:|
| 200 | 1 |
| 302 | 1 |
| 308 | 430 |

### Top 15 final destinations (convergence points)

| Final URL | # URLs redirecting here |
|---|---:|
| https://pmspace.ai/alternatives/procore-alternative | 8 |
| https://pmspace.ai/guides/email-integration | 7 |
| https://pmspace.ai/guides/common-data-platform | 7 |
| https://pmspace.ai/usecases | 7 |
| https://pmspace.ai/core/e-sign | 6 |
| https://pmspace.ai/alternatives/plangrid-alternative | 6 |
| https://pmspace.ai/alternatives/asite-alternative | 6 |
| https://pmspace.ai/core/space-connectors | 5 |
| https://pmspace.ai/construction-estimation-software | 5 |
| https://pmspace.ai/primavera-alternatives | 5 |
| https://pmspace.ai/core/space-bim | 5 |
| https://pmspace.ai/construction-rfi-management-software | 5 |
| https://pmspace.ai/core/construction-tender-management-software | 5 |
| https://pmspace.ai/guides/ai-construction-management-complete-guide | 5 |
| https://pmspace.ai/alternatives/buildertrend-alternative | 5 |

## 2. Flagged: Redirect chains (hops > 1)

170 URLs pass through an intermediate redirect before reaching the final page (chain = slower crawling, diluted link equity).

| # | Source URL | Chain | Intermediate Location(s) | Final URL | Hops |
|---:|---|---|---|---|---:|
| 2 | http://www.pmspace.ai/ | 308>308>200 | https://www.pmspace.ai/>https://pmspace.ai/ | https://pmspace.ai/ | 2 |
| 5 | https://pmspace.ai/alternative/procore | 308>308>308>200 | /alternative/procore/>/alternatives/procore-alternative>/alternatives/procore-alternative/ | https://pmspace.ai/alternatives/procore-alternative/ | 3 |
| 6 | https://pmspace.ai/alternative/procore/ | 308>308>200 | /alternatives/procore-alternative>/alternatives/procore-alternative/ | https://pmspace.ai/alternatives/procore-alternative/ | 2 |
| 8 | https://pmspace.ai/alternatives/asite | 308>308>308>200 | /alternatives/asite/>/alternatives/asite-alternative>/alternatives/asite-alternative/ | https://pmspace.ai/alternatives/asite-alternative/ | 3 |
| 9 | https://pmspace.ai/alternatives/asite/ | 308>308>200 | /alternatives/asite-alternative>/alternatives/asite-alternative/ | https://pmspace.ai/alternatives/asite-alternative/ | 2 |
| 11 | https://pmspace.ai/alternatives/autodesk-construction-cloud | 308>308>308>200 | /alternatives/autodesk-construction-cloud/>/alternatives/autodesk-construction-cloud-alternative>/alternatives/autodesk-construction-cloud-alternative/ | https://pmspace.ai/alternatives/autodesk-construction-cloud-alternative/ | 3 |
| 12 | https://pmspace.ai/alternatives/autodesk-construction-cloud/ | 308>308>200 | /alternatives/autodesk-construction-cloud-alternative>/alternatives/autodesk-construction-cloud-alternative/ | https://pmspace.ai/alternatives/autodesk-construction-cloud-alternative/ | 2 |
| 15 | https://pmspace.ai/alternatives/buildertrend | 308>308>308>200 | /alternatives/buildertrend/>/alternatives/buildertrend-alternative>/alternatives/buildertrend-alternative/ | https://pmspace.ai/alternatives/buildertrend-alternative/ | 3 |
| 16 | https://pmspace.ai/alternatives/buildertrend/ | 308>308>200 | /alternatives/buildertrend-alternative>/alternatives/buildertrend-alternative/ | https://pmspace.ai/alternatives/buildertrend-alternative/ | 2 |
| 21 | https://pmspace.ai/alternatives/fieldwire | 308>308>308>200 | /alternatives/fieldwire/>/alternatives>/alternatives/ | https://pmspace.ai/alternatives/ | 3 |
| 22 | https://pmspace.ai/alternatives/fieldwire/ | 308>308>200 | /alternatives>/alternatives/ | https://pmspace.ai/alternatives/ | 2 |
| 24 | https://pmspace.ai/alternatives/monday | 308>308>308>200 | /alternatives/monday/>/alternatives/monday-alternative>/alternatives/monday-alternative/ | https://pmspace.ai/alternatives/monday-alternative/ | 3 |
| 25 | https://pmspace.ai/alternatives/monday/ | 308>308>200 | /alternatives/monday-alternative>/alternatives/monday-alternative/ | https://pmspace.ai/alternatives/monday-alternative/ | 2 |
| 27 | https://pmspace.ai/alternatives/plangrid | 308>308>308>200 | /alternatives/plangrid/>/alternatives/plangrid-alternative>/alternatives/plangrid-alternative/ | https://pmspace.ai/alternatives/plangrid-alternative/ | 3 |
| 28 | https://pmspace.ai/alternatives/plangrid/ | 308>308>200 | /alternatives/plangrid-alternative>/alternatives/plangrid-alternative/ | https://pmspace.ai/alternatives/plangrid-alternative/ | 2 |
| 30 | https://pmspace.ai/alternatives/primavera-alternative | 308>308>308>200 | /alternatives/primavera-alternative/>/primavera-alternatives>/primavera-alternatives/ | https://pmspace.ai/primavera-alternatives/ | 3 |
| 31 | https://pmspace.ai/alternatives/primavera-alternative/ | 308>308>200 | /primavera-alternatives>/primavera-alternatives/ | https://pmspace.ai/primavera-alternatives/ | 2 |
| 36 | https://pmspace.ai/alternatives/wrike | 308>308>308>200 | /alternatives/wrike/>/alternatives/wrike-alternative>/alternatives/wrike-alternative/ | https://pmspace.ai/alternatives/wrike-alternative/ | 3 |
| 37 | https://pmspace.ai/alternatives/wrike/ | 308>308>200 | /alternatives/wrike-alternative>/alternatives/wrike-alternative/ | https://pmspace.ai/alternatives/wrike-alternative/ | 2 |
| 41 | https://pmspace.ai/best-project-management-software | 308>308>308>200 | /best-project-management-software/>/project-management-software>/project-management-software/ | https://pmspace.ai/project-management-software/ | 3 |
| 53 | https://pmspace.ai/blogs/clinic-management-with-space-ai | 308>308>308>200 | /blogs/clinic-management-with-space-ai/>/blogs>/blogs/ | https://pmspace.ai/blogs/ | 3 |
| 54 | https://pmspace.ai/blogs/clinic-management-with-space-ai/ | 308>308>200 | /blogs>/blogs/ | https://pmspace.ai/blogs/ | 2 |
| 60 | https://pmspace.ai/blogs/construction-software-for-enterprises/ | 308>308>200 | /solutions/construction-software-for-enterprises>/solutions/construction-software-for-enterprises/ | https://pmspace.ai/solutions/construction-software-for-enterprises/ | 2 |
| 79 | https://pmspace.ai/book-a-demo/ | 308>308>200 | /construction-software-demo>/construction-software-demo/ | https://pmspace.ai/construction-software-demo/ | 2 |
| 80 | https://pmspace.ai/building-project-management-software | 308>308>308>200 | /building-project-management-software/>/construction-project-management-system>/construction-project-management-system/ | https://pmspace.ai/construction-project-management-system/ | 3 |
| 81 | https://pmspace.ai/building-project-management-software/ | 308>308>200 | /construction-project-management-system>/construction-project-management-system/ | https://pmspace.ai/construction-project-management-system/ | 2 |
| 82 | https://pmspace.ai/career | 308>308>200 | /career/>/careers/ | https://pmspace.ai/careers/ | 2 |
| 84 | https://pmspace.ai/career/python-developer-ai | 308>308>308>200 | /career/python-developer-ai/>/careers/python-developer-ai>/careers/python-developer-ai/ | https://pmspace.ai/careers/python-developer-ai/ | 3 |
| 85 | https://pmspace.ai/career/python-developer-ai/ | 308>308>200 | /careers/python-developer-ai>/careers/python-developer-ai/ | https://pmspace.ai/careers/python-developer-ai/ | 2 |
| 89 | https://pmspace.ai/case-studies/construction-delay-prediction/ | 308>308>200 | /case-studies/concrete-delay-prediction>/case-studies/concrete-delay-prediction/ | https://pmspace.ai/case-studies/concrete-delay-prediction/ | 2 |
| 92 | https://pmspace.ai/compare/asite-vs-pmspace | 308>308>308>200 | /compare/asite-vs-pmspace/>/alternatives/asite-alternative>/alternatives/asite-alternative/ | https://pmspace.ai/alternatives/asite-alternative/ | 3 |
| 93 | https://pmspace.ai/compare/asite-vs-pmspace/ | 308>308>200 | /alternatives/asite-alternative>/alternatives/asite-alternative/ | https://pmspace.ai/alternatives/asite-alternative/ | 2 |
| 95 | https://pmspace.ai/compare/plangrid-vs-pmspace | 308>308>308>200 | /compare/plangrid-vs-pmspace/>/alternatives/plangrid-alternative>/alternatives/plangrid-alternative/ | https://pmspace.ai/alternatives/plangrid-alternative/ | 3 |
| 96 | https://pmspace.ai/compare/plangrid-vs-pmspace/ | 308>308>200 | /alternatives/plangrid-alternative>/alternatives/plangrid-alternative/ | https://pmspace.ai/alternatives/plangrid-alternative/ | 2 |
| 97 | https://pmspace.ai/compare/pmspace-vs-asite/ | 308>308>200 | /alternatives/asite-alternative>/alternatives/asite-alternative/ | https://pmspace.ai/alternatives/asite-alternative/ | 2 |
| 98 | https://pmspace.ai/compare/pmspace-vs-buildertrend | 308>308>308>200 | /compare/pmspace-vs-buildertrend/>/alternatives/buildertrend-alternative>/alternatives/buildertrend-alternative/ | https://pmspace.ai/alternatives/buildertrend-alternative/ | 3 |
| 99 | https://pmspace.ai/compare/pmspace-vs-buildertrend/ | 308>308>200 | /alternatives/buildertrend-alternative>/alternatives/buildertrend-alternative/ | https://pmspace.ai/alternatives/buildertrend-alternative/ | 2 |
| 100 | https://pmspace.ai/compare/pmspace-vs-plangrid/ | 308>308>200 | /alternatives/plangrid-alternative>/alternatives/plangrid-alternative/ | https://pmspace.ai/alternatives/plangrid-alternative/ | 2 |
| 101 | https://pmspace.ai/compare/pmspace-vs-procore/ | 308>308>200 | /alternatives/procore-alternative>/alternatives/procore-alternative/ | https://pmspace.ai/alternatives/procore-alternative/ | 2 |
| 102 | https://pmspace.ai/compare/primavera-vs-pmspace | 308>308>308>200 | /compare/primavera-vs-pmspace/>/primavera-alternatives>/primavera-alternatives/ | https://pmspace.ai/primavera-alternatives/ | 3 |
| 103 | https://pmspace.ai/compare/primavera-vs-pmspace/ | 308>308>200 | /primavera-alternatives>/primavera-alternatives/ | https://pmspace.ai/primavera-alternatives/ | 2 |
| 104 | https://pmspace.ai/compare/procore-alternatives | 308>308>308>200 | /compare/procore-alternatives/>/alternatives/procore-alternative>/alternatives/procore-alternative/ | https://pmspace.ai/alternatives/procore-alternative/ | 3 |
| 105 | https://pmspace.ai/compare/procore-alternatives/ | 308>308>200 | /alternatives/procore-alternative>/alternatives/procore-alternative/ | https://pmspace.ai/alternatives/procore-alternative/ | 2 |
| 108 | https://pmspace.ai/compare/procore-vs-pmspace | 308>308>308>200 | /compare/procore-vs-pmspace/>/alternatives/procore-alternative>/alternatives/procore-alternative/ | https://pmspace.ai/alternatives/procore-alternative/ | 3 |
| 109 | https://pmspace.ai/compare/procore-vs-pmspace/ | 308>308>200 | /alternatives/procore-alternative>/alternatives/procore-alternative/ | https://pmspace.ai/alternatives/procore-alternative/ | 2 |
| 113 | https://pmspace.ai/construction-estimating-software | 308>308>308>200 | /construction-estimating-software/>/construction-estimation-software>/construction-estimation-software/ | https://pmspace.ai/construction-estimation-software/ | 3 |
| 114 | https://pmspace.ai/construction-estimating-software/ | 308>308>200 | /construction-estimation-software>/construction-estimation-software/ | https://pmspace.ai/construction-estimation-software/ | 2 |
| 122 | https://pmspace.ai/construction-project-management-software | 308>308>308>200 | /construction-project-management-software/>/construction-project-management-system>/construction-project-management-system/ | https://pmspace.ai/construction-project-management-system/ | 3 |
| 125 | https://pmspace.ai/construction-punch-list-software | 308>308>308>200 | /construction-punch-list-software/>/construction-punch-list-management-software>/construction-punch-list-management-software/ | https://pmspace.ai/construction-punch-list-management-software/ | 3 |
| 126 | https://pmspace.ai/construction-punch-list-software/ | 308>308>200 | /construction-punch-list-management-software>/construction-punch-list-management-software/ | https://pmspace.ai/construction-punch-list-management-software/ | 2 |
| 127 | https://pmspace.ai/construction-rfi-management | 308>308>308>200 | /construction-rfi-management/>/construction-rfi-management-software>/construction-rfi-management-software/ | https://pmspace.ai/construction-rfi-management-software/ | 3 |
| 128 | https://pmspace.ai/construction-rfi-management/ | 308>308>200 | /construction-rfi-management-software>/construction-rfi-management-software/ | https://pmspace.ai/construction-rfi-management-software/ | 2 |
| 133 | https://pmspace.ai/construction-software-pricing | 308>308>308>200 | /construction-software-pricing/>/pricing>/pricing/ | https://pmspace.ai/pricing/ | 3 |
| 134 | https://pmspace.ai/construction-software-pricing/ | 308>308>200 | /pricing>/pricing/ | https://pmspace.ai/pricing/ | 2 |
| 135 | https://pmspace.ai/construction-software-trial | 308>308>308>200 | /construction-software-trial/>/try-it-now>/try-it-now/ | https://pmspace.ai/try-it-now/ | 3 |
| 136 | https://pmspace.ai/construction-software-trial/ | 308>308>200 | /try-it-now>/try-it-now/ | https://pmspace.ai/try-it-now/ | 2 |
| 143 | https://pmspace.ai/core/bim-data-extraction/ | 308>308>200 | /guides/bim-data-extraction>/guides/bim-data-extraction/ | https://pmspace.ai/guides/bim-data-extraction/ | 2 |
| 144 | https://pmspace.ai/core/common-data-environment-platform | 308>308>308>200 | /core/common-data-environment-platform/>/guides/common-data-platform>/guides/common-data-platform/ | https://pmspace.ai/guides/common-data-platform/ | 3 |
| 145 | https://pmspace.ai/core/common-data-environment-platform/ | 308>308>200 | /guides/common-data-platform>/guides/common-data-platform/ | https://pmspace.ai/guides/common-data-platform/ | 2 |
| 147 | https://pmspace.ai/core/construction-email-integration | 308>308>308>200 | /core/construction-email-integration/>/guides/email-integration>/guides/email-integration/ | https://pmspace.ai/guides/email-integration/ | 3 |
| 148 | https://pmspace.ai/core/construction-email-integration/ | 308>308>200 | /guides/email-integration>/guides/email-integration/ | https://pmspace.ai/guides/email-integration/ | 2 |
| 151 | https://pmspace.ai/core/email-integration | 308>308>308>200 | /core/email-integration/>/guides/email-integration>/guides/email-integration/ | https://pmspace.ai/guides/email-integration/ | 3 |
| 152 | https://pmspace.ai/core/email-integration/ | 308>308>200 | /guides/email-integration>/guides/email-integration/ | https://pmspace.ai/guides/email-integration/ | 2 |
| 153 | https://pmspace.ai/core/environmental-impact-analysis-ai/ | 308>308>200 | /guides/ai-construction-management-complete-guide>/guides/ai-construction-management-complete-guide/ | https://pmspace.ai/guides/ai-construction-management-complete-guide/ | 2 |
| 155 | https://pmspace.ai/core/e-signature-software | 308>308>308>200 | /core/e-signature-software/>/core/e-sign>/core/e-sign/ | https://pmspace.ai/core/e-sign/ | 3 |
| 156 | https://pmspace.ai/core/e-signature-software/ | 308>308>200 | /core/e-sign>/core/e-sign/ | https://pmspace.ai/core/e-sign/ | 2 |
| 160 | https://pmspace.ai/core/space-mcp | 308>308>308>200 | /core/space-mcp/>/core/space-connectors>/core/space-connectors/ | https://pmspace.ai/core/space-connectors/ | 3 |
| 161 | https://pmspace.ai/core/space-mcp/ | 308>308>200 | /core/space-connectors>/core/space-connectors/ | https://pmspace.ai/core/space-connectors/ | 2 |
| 162 | https://pmspace.ai/core/space-vision/ | 308>308>200 | /guides/space-vision>/guides/space-vision/ | https://pmspace.ai/guides/space-vision/ | 2 |
| 163 | https://pmspace.ai/core/tender-management | 308>308>308>200 | /core/tender-management/>/core/construction-tender-management-software>/core/construction-tender-management-software/ | https://pmspace.ai/core/construction-tender-management-software/ | 3 |
| 164 | https://pmspace.ai/core/tender-management/ | 308>308>200 | /core/construction-tender-management-software>/core/construction-tender-management-software/ | https://pmspace.ai/core/construction-tender-management-software/ | 2 |
| 167 | https://pmspace.ai/designer/ | 308>308>200 | /guides/designer>/guides/designer/ | https://pmspace.ai/guides/designer/ | 2 |
| 188 | https://pmspace.ai/enterprise-construction-management-software | 308>308>308>200 | /enterprise-construction-management-software/>/enterprise>/enterprise/ | https://pmspace.ai/enterprise/ | 3 |
| 189 | https://pmspace.ai/enterprise-construction-management-software/ | 308>308>200 | /enterprise>/enterprise/ | https://pmspace.ai/enterprise/ | 2 |
| 190 | https://pmspace.ai/enterprise-construction-software/ | 308>308>200 | /enterprise>/enterprise/ | https://pmspace.ai/enterprise/ | 2 |
| 192 | https://pmspace.ai/esign-book-a-demo | 308>308>308>200 | /esign-book-a-demo/>/e-signature-demo>/e-signature-demo/ | https://pmspace.ai/e-signature-demo/ | 3 |
| 193 | https://pmspace.ai/esign-book-a-demo/ | 308>308>200 | /e-signature-demo>/e-signature-demo/ | https://pmspace.ai/e-signature-demo/ | 2 |
| 201 | https://pmspace.ai/guides/ai-bim-workflow | 308>308>308>200 | /guides/ai-bim-workflow/>/guides/ai-construction-management-complete-guide>/guides/ai-construction-management-complete-guide/ | https://pmspace.ai/guides/ai-construction-management-complete-guide/ | 3 |
| 202 | https://pmspace.ai/guides/ai-bim-workflow/ | 308>308>200 | /guides/ai-construction-management-complete-guide>/guides/ai-construction-management-complete-guide/ | https://pmspace.ai/guides/ai-construction-management-complete-guide/ | 2 |
| 205 | https://pmspace.ai/guides/ai-lean-construction-platform | 308>308>308>200 | /guides/ai-lean-construction-platform/>/core/ai-lean-construction-platform>/core/ai-lean-construction-platform/ | https://pmspace.ai/core/ai-lean-construction-platform/ | 3 |
| 206 | https://pmspace.ai/guides/ai-lean-construction-platform/ | 308>308>200 | /core/ai-lean-construction-platform>/core/ai-lean-construction-platform/ | https://pmspace.ai/core/ai-lean-construction-platform/ | 2 |
| 212 | https://pmspace.ai/guides/bim-construction-software | 308>308>308>200 | /guides/bim-construction-software/>/core/space-bim>/core/space-bim/ | https://pmspace.ai/core/space-bim/ | 3 |
| 213 | https://pmspace.ai/guides/bim-construction-software/ | 308>308>200 | /core/space-bim>/core/space-bim/ | https://pmspace.ai/core/space-bim/ | 2 |
| 215 | https://pmspace.ai/guides/commercial-construction-management | 308>308>308>200 | /guides/commercial-construction-management/>/guides/commercial-real-estate-construction>/guides/commercial-real-estate-construction/ | https://pmspace.ai/guides/commercial-real-estate-construction/ | 3 |
| 216 | https://pmspace.ai/guides/commercial-construction-management/ | 308>308>200 | /guides/commercial-real-estate-construction>/guides/commercial-real-estate-construction/ | https://pmspace.ai/guides/commercial-real-estate-construction/ | 2 |
| 218 | https://pmspace.ai/guides/common-data-environment-construction | 308>308>308>200 | /guides/common-data-environment-construction/>/guides/common-data-platform>/guides/common-data-platform/ | https://pmspace.ai/guides/common-data-platform/ | 3 |
| 219 | https://pmspace.ai/guides/common-data-environment-construction/ | 308>308>200 | /guides/common-data-platform>/guides/common-data-platform/ | https://pmspace.ai/guides/common-data-platform/ | 2 |
| 220 | https://pmspace.ai/guides/common-data-environment-platform | 308>308>308>200 | /guides/common-data-environment-platform/>/guides/common-data-platform>/guides/common-data-platform/ | https://pmspace.ai/guides/common-data-platform/ | 3 |
| 221 | https://pmspace.ai/guides/common-data-environment-platform/ | 308>308>200 | /guides/common-data-platform>/guides/common-data-platform/ | https://pmspace.ai/guides/common-data-platform/ | 2 |
| 223 | https://pmspace.ai/guides/construction-email-integration | 308>308>308>200 | /guides/construction-email-integration/>/guides/email-integration>/guides/email-integration/ | https://pmspace.ai/guides/email-integration/ | 3 |
| 224 | https://pmspace.ai/guides/construction-email-integration/ | 308>308>200 | /guides/email-integration>/guides/email-integration/ | https://pmspace.ai/guides/email-integration/ | 2 |
| 225 | https://pmspace.ai/guides/construction-management-guide | 308>308>308>200 | /guides/construction-management-guide/>/guides/ultimate-construction-management-guide>/guides/ultimate-construction-management-guide/ | https://pmspace.ai/guides/ultimate-construction-management-guide/ | 3 |
| 226 | https://pmspace.ai/guides/construction-management-guide/ | 308>308>200 | /guides/ultimate-construction-management-guide>/guides/ultimate-construction-management-guide/ | https://pmspace.ai/guides/ultimate-construction-management-guide/ | 2 |
| 227 | https://pmspace.ai/guides/construction-tender-management-software | 308>308>308>200 | /guides/construction-tender-management-software/>/core/construction-tender-management-software>/core/construction-tender-management-software/ | https://pmspace.ai/core/construction-tender-management-software/ | 3 |
| 228 | https://pmspace.ai/guides/construction-tender-management-software/ | 308>308>200 | /core/construction-tender-management-software>/core/construction-tender-management-software/ | https://pmspace.ai/core/construction-tender-management-software/ | 2 |
| 229 | https://pmspace.ai/guides/custom-workstreams | 308>308>308>200 | /guides/custom-workstreams/>/core/custom-workstreams>/core/custom-workstreams/ | https://pmspace.ai/core/custom-workstreams/ | 3 |
| 230 | https://pmspace.ai/guides/custom-workstreams/ | 308>308>200 | /core/custom-workstreams>/core/custom-workstreams/ | https://pmspace.ai/core/custom-workstreams/ | 2 |
| 232 | https://pmspace.ai/guides/designer-workspace | 308>308>308>200 | /guides/designer-workspace/>/guides/designer>/guides/designer/ | https://pmspace.ai/guides/designer/ | 3 |
| 233 | https://pmspace.ai/guides/designer-workspace/ | 308>308>200 | /guides/designer>/guides/designer/ | https://pmspace.ai/guides/designer/ | 2 |
| 235 | https://pmspace.ai/guides/e-sign/ | 308>308>200 | /core/e-sign>/core/e-sign/ | https://pmspace.ai/core/e-sign/ | 2 |
| 236 | https://pmspace.ai/guides/e-signature-software | 308>308>308>200 | /guides/e-signature-software/>/core/e-sign>/core/e-sign/ | https://pmspace.ai/core/e-sign/ | 3 |
| 237 | https://pmspace.ai/guides/e-signature-software/ | 308>308>200 | /core/e-sign>/core/e-sign/ | https://pmspace.ai/core/e-sign/ | 2 |
| 241 | https://pmspace.ai/guides/how-to-choose-construction-management-software | 308>308>308>200 | /guides/how-to-choose-construction-management-software/>/guides/how-to-choose-construction-software>/guides/how-to-choose-construction-software/ | https://pmspace.ai/guides/how-to-choose-construction-software/ | 3 |
| 242 | https://pmspace.ai/guides/how-to-choose-construction-management-software/ | 308>308>200 | /guides/how-to-choose-construction-software>/guides/how-to-choose-construction-software/ | https://pmspace.ai/guides/how-to-choose-construction-software/ | 2 |
| 246 | https://pmspace.ai/guides/intelligent-document-processing | 308>308>308>200 | /guides/intelligent-document-processing/>/guides/idp>/guides/idp/ | https://pmspace.ai/guides/idp/ | 3 |
| 247 | https://pmspace.ai/guides/intelligent-document-processing/ | 308>308>200 | /guides/idp>/guides/idp/ | https://pmspace.ai/guides/idp/ | 2 |
| 250 | https://pmspace.ai/guides/reduce-rfi-cycles-ai | 308>308>308>200 | /guides/reduce-rfi-cycles-ai/>/usecases/reduce-construction-rfi-delays>/usecases/reduce-construction-rfi-delays/ | https://pmspace.ai/usecases/reduce-construction-rfi-delays/ | 3 |
| 251 | https://pmspace.ai/guides/reduce-rfi-delays-construction/ | 308>308>200 | /guides/ai-construction-management-complete-guide>/guides/ai-construction-management-complete-guide/ | https://pmspace.ai/guides/ai-construction-management-complete-guide/ | 2 |
| 253 | https://pmspace.ai/guides/space-bim | 308>308>308>200 | /guides/space-bim/>/core/space-bim>/core/space-bim/ | https://pmspace.ai/core/space-bim/ | 3 |
| 254 | https://pmspace.ai/guides/space-bim/ | 308>308>200 | /core/space-bim>/core/space-bim/ | https://pmspace.ai/core/space-bim/ | 2 |
| 256 | https://pmspace.ai/guides/space-connectors | 308>308>308>200 | /guides/space-connectors/>/core/space-connectors>/core/space-connectors/ | https://pmspace.ai/core/space-connectors/ | 3 |
| 257 | https://pmspace.ai/guides/space-connectors/ | 308>308>200 | /core/space-connectors>/core/space-connectors/ | https://pmspace.ai/core/space-connectors/ | 2 |
| 260 | https://pmspace.ai/guides/ultimate-construction-project-management-guide/ | 308>308>200 | /guides/ultimate-construction-management-guide>/guides/ultimate-construction-management-guide/ | https://pmspace.ai/guides/ultimate-construction-management-guide/ | 2 |
| 262 | https://pmspace.ai/industries/commercial-construction/ | 308>308>200 | /industries/commercial-high-rise>/industries/commercial-high-rise/ | https://pmspace.ai/industries/commercial-high-rise/ | 2 |
| 272 | https://pmspace.ai/locations/dubai-construction-projects | 308>308>308>200 | /locations/dubai-construction-projects/>/locations/dubai-mega-projects>/locations/dubai-mega-projects/ | https://pmspace.ai/locations/dubai-mega-projects/ | 3 |
| 273 | https://pmspace.ai/locations/dubai-construction-projects/ | 308>308>200 | /locations/dubai-mega-projects>/locations/dubai-mega-projects/ | https://pmspace.ai/locations/dubai-mega-projects/ | 2 |
| 276 | https://pmspace.ai/mobile-construction-management-software | 308>308>308>200 | /mobile-construction-management-software/>/mobile-construction-management-app>/mobile-construction-management-app/ | https://pmspace.ai/mobile-construction-management-app/ | 3 |
| 277 | https://pmspace.ai/mobile-construction-management-software/ | 308>308>200 | /mobile-construction-management-app>/mobile-construction-management-app/ | https://pmspace.ai/mobile-construction-management-app/ | 2 |
| 278 | https://pmspace.ai/newsletter | 308>308>308>200 | /newsletter/>/construction-newsletter>/construction-newsletter/ | https://pmspace.ai/construction-newsletter/ | 3 |
| 279 | https://pmspace.ai/newsletter/ | 308>308>200 | /construction-newsletter>/construction-newsletter/ | https://pmspace.ai/construction-newsletter/ | 2 |
| 282 | https://pmspace.ai/platform/construction-intelligence-platform | 308>308>308>200 | /platform/construction-intelligence-platform/>/platform/system-of-intelligence>/platform/system-of-intelligence/ | https://pmspace.ai/platform/system-of-intelligence/ | 3 |
| 283 | https://pmspace.ai/platform/construction-intelligence-platform/ | 308>308>200 | /platform/system-of-intelligence>/platform/system-of-intelligence/ | https://pmspace.ai/platform/system-of-intelligence/ | 2 |
| 287 | https://pmspace.ai/preconstruction-software | 308>308>308>200 | /preconstruction-software/>/construction-estimation-software>/construction-estimation-software/ | https://pmspace.ai/construction-estimation-software/ | 3 |
| 288 | https://pmspace.ai/preconstruction-software/ | 308>308>200 | /construction-estimation-software>/construction-estimation-software/ | https://pmspace.ai/construction-estimation-software/ | 2 |
| 312 | https://pmspace.ai/resources/ai-construction/ai-roi-construction | 308>308>308>200 | /resources/ai-construction/ai-roi-construction/>/resources/ai-construction/roi-ai-construction>/resources/ai-construction/roi-ai-construction/ | https://pmspace.ai/resources/ai-construction/roi-ai-construction/ | 3 |
| 313 | https://pmspace.ai/resources/ai-construction/digital-twin-ai-integration | 308>308>308>200 | /resources/ai-construction/digital-twin-ai-integration/>/resources/ai-construction/digital-twin-construction>/resources/ai-construction/digital-twin-construction/ | https://pmspace.ai/resources/ai-construction/digital-twin-construction/ | 3 |
| 314 | https://pmspace.ai/resources/ai-construction/digital-twin-ai-integration/ | 308>308>200 | /resources/ai-construction/digital-twin-construction>/resources/ai-construction/digital-twin-construction/ | https://pmspace.ai/resources/ai-construction/digital-twin-construction/ | 2 |
| 319 | https://pmspace.ai/resources/construction-management-glossary | 308>308>308>200 | /resources/construction-management-glossary/>/resources/glossary>/resources/glossary/ | https://pmspace.ai/resources/glossary/ | 3 |
| 320 | https://pmspace.ai/resources/construction-management-glossary/ | 308>308>200 | /resources/glossary>/resources/glossary/ | https://pmspace.ai/resources/glossary/ | 2 |
| 323 | https://pmspace.ai/resources/construction-software-checklist/ | 308>308>200 | /resources/construction-software-buying-checklist>/resources/construction-software-buying-checklist/ | https://pmspace.ai/resources/construction-software-buying-checklist/ | 2 |
| 325 | https://pmspace.ai/resources/infographics | 308>308>308>200 | /resources/infographics/>/resources/construction-infographics>/resources/construction-infographics/ | https://pmspace.ai/resources/construction-infographics/ | 3 |
| 330 | https://pmspace.ai/services/application-maintainence | 308>308>308>200 | /services/application-maintainence/>/services/application-maintenance>/services/application-maintenance/ | https://pmspace.ai/services/application-maintenance/ | 3 |
| 331 | https://pmspace.ai/services/application-maintainence/ | 308>308>200 | /services/application-maintenance>/services/application-maintenance/ | https://pmspace.ai/services/application-maintenance/ | 2 |
| 333 | https://pmspace.ai/services/data-management-service | 308>308>308>200 | /services/data-management-service/>/services/data-management-services>/services/data-management-services/ | https://pmspace.ai/services/data-management-services/ | 3 |
| 334 | https://pmspace.ai/services/data-management-service/ | 308>308>200 | /services/data-management-services>/services/data-management-services/ | https://pmspace.ai/services/data-management-services/ | 2 |
| 336 | https://pmspace.ai/services/digital-transformation/ | 308>308>200 | /services/digital-transformation-services>/services/digital-transformation-services/ | https://pmspace.ai/services/digital-transformation-services/ | 2 |
| 338 | https://pmspace.ai/services/software-injection | 308>308>308>200 | /services/software-injection/>/services/software-integration-services>/services/software-integration-services/ | https://pmspace.ai/services/software-integration-services/ | 3 |
| 339 | https://pmspace.ai/services/software-injection/ | 308>308>200 | /services/software-integration-services>/services/software-integration-services/ | https://pmspace.ai/services/software-integration-services/ | 2 |
| 342 | https://pmspace.ai/solutions/ai-construction-solutions | 308>308>308>200 | /solutions/ai-construction-solutions/>/solutions/construction-solutions>/solutions/construction-solutions/ | https://pmspace.ai/solutions/construction-solutions/ | 3 |
| 343 | https://pmspace.ai/solutions/ai-construction-solutions/ | 308>308>200 | /solutions/construction-solutions>/solutions/construction-solutions/ | https://pmspace.ai/solutions/construction-solutions/ | 2 |
| 345 | https://pmspace.ai/solutions/ai-project-management | 308>308>308>200 | /solutions/ai-project-management/>/solutions/smart-project-management>/solutions/smart-project-management/ | https://pmspace.ai/solutions/smart-project-management/ | 3 |
| 346 | https://pmspace.ai/solutions/ai-project-management/ | 308>308>200 | /solutions/smart-project-management>/solutions/smart-project-management/ | https://pmspace.ai/solutions/smart-project-management/ | 2 |
| 351 | https://pmspace.ai/solutions/construction-data-management | 308>308>308>200 | /solutions/construction-data-management/>/solutions/data-management>/solutions/data-management/ | https://pmspace.ai/solutions/data-management/ | 3 |
| 352 | https://pmspace.ai/solutions/construction-data-management/ | 308>308>200 | /solutions/data-management>/solutions/data-management/ | https://pmspace.ai/solutions/data-management/ | 2 |
| 353 | https://pmspace.ai/solutions/construction-delay-prediction | 308>308>308>200 | /solutions/construction-delay-prediction/>/solutions/predictive-delays>/solutions/predictive-delays/ | https://pmspace.ai/solutions/predictive-delays/ | 3 |
| 354 | https://pmspace.ai/solutions/construction-delay-prediction/ | 308>308>200 | /solutions/predictive-delays>/solutions/predictive-delays/ | https://pmspace.ai/solutions/predictive-delays/ | 2 |
| 357 | https://pmspace.ai/solutions/construction-project-management | 308>308>308>200 | /solutions/construction-project-management/>/solutions/project-management>/solutions/project-management/ | https://pmspace.ai/solutions/project-management/ | 3 |
| 362 | https://pmspace.ai/solutions/enterprise-construction-software | 308>308>308>200 | /solutions/enterprise-construction-software/>/solutions/construction-software-for-enterprises>/solutions/construction-software-for-enterprises/ | https://pmspace.ai/solutions/construction-software-for-enterprises/ | 3 |
| 363 | https://pmspace.ai/solutions/enterprise-construction-software/ | 308>308>200 | /solutions/construction-software-for-enterprises>/solutions/construction-software-for-enterprises/ | https://pmspace.ai/solutions/construction-software-for-enterprises/ | 2 |
| 374 | https://pmspace.ai/subcontractor-management-software | 308>308>308>200 | /subcontractor-management-software/>/subcontractor-management-software-construction>/subcontractor-management-software-construction/ | https://pmspace.ai/subcontractor-management-software-construction/ | 3 |
| 375 | https://pmspace.ai/subcontractor-management-software/ | 308>308>200 | /subcontractor-management-software-construction>/subcontractor-management-software-construction/ | https://pmspace.ai/subcontractor-management-software-construction/ | 2 |
| 377 | https://pmspace.ai/technology | 308>308>308>200 | /technology/>/trust/ai-claims>/trust/ai-claims/ | https://pmspace.ai/trust/ai-claims/ | 3 |
| 389 | https://pmspace.ai/tools/construction-rfis-software | 308>308>308>200 | /tools/construction-rfis-software/>/construction-rfi-management-software>/construction-rfi-management-software/ | https://pmspace.ai/construction-rfi-management-software/ | 3 |
| 390 | https://pmspace.ai/tools/construction-rfis-software/ | 308>308>200 | /construction-rfi-management-software>/construction-rfi-management-software/ | https://pmspace.ai/construction-rfi-management-software/ | 2 |
| 392 | https://pmspace.ai/tools/custom-crm | 308>308>308>200 | /tools/custom-crm/>/tools/construction-crm-software>/tools/construction-crm-software/ | https://pmspace.ai/tools/construction-crm-software/ | 3 |
| 394 | https://pmspace.ai/tools/digital-asset-tracking-system | 308>308>308>200 | /tools/digital-asset-tracking-system/>/tools/construction-asset-tracking-software>/tools/construction-asset-tracking-software/ | https://pmspace.ai/tools/construction-asset-tracking-software/ | 3 |
| 395 | https://pmspace.ai/tools/digital-asset-tracking-system/ | 308>308>200 | /tools/construction-asset-tracking-software>/tools/construction-asset-tracking-software/ | https://pmspace.ai/tools/construction-asset-tracking-software/ | 2 |
| 396 | https://pmspace.ai/tools/employee-scheduling-software/ | 308>308>200 | /project-scheduling-software>/project-scheduling-software/ | https://pmspace.ai/project-scheduling-software/ | 2 |
| 397 | https://pmspace.ai/tools/expense-tracking-application | 308>308>308>200 | /tools/expense-tracking-application/>/tools/construction-expense-management-software>/tools/construction-expense-management-software/ | https://pmspace.ai/tools/construction-expense-management-software/ | 3 |
| 398 | https://pmspace.ai/tools/expense-tracking-application/ | 308>308>200 | /tools/construction-expense-management-software>/tools/construction-expense-management-software/ | https://pmspace.ai/tools/construction-expense-management-software/ | 2 |
| 404 | https://pmspace.ai/usecases/ai-schedule-optimization | 308>308>308>200 | /usecases/ai-schedule-optimization/>/usecases/ai-construction-scheduling>/usecases/ai-construction-scheduling/ | https://pmspace.ai/usecases/ai-construction-scheduling/ | 3 |
| 406 | https://pmspace.ai/usecases/field-office-collaboration | 308>308>308>200 | /usecases/field-office-collaboration/>/usecases>/usecases/ | https://pmspace.ai/usecases/ | 3 |
| 407 | https://pmspace.ai/usecases/field-office-collaboration/ | 308>308>200 | /usecases>/usecases/ | https://pmspace.ai/usecases/ | 2 |
| 408 | https://pmspace.ai/usecases/predictive-cost-management | 308>308>308>200 | /usecases/predictive-cost-management/>/usecases/construction-cost-prediction>/usecases/construction-cost-prediction/ | https://pmspace.ai/usecases/construction-cost-prediction/ | 3 |
| 409 | https://pmspace.ai/usecases/predictive-cost-management/ | 308>308>200 | /usecases/construction-cost-prediction>/usecases/construction-cost-prediction/ | https://pmspace.ai/usecases/construction-cost-prediction/ | 2 |
| 410 | https://pmspace.ai/usecases/reduce-change-order-disputes | 308>308>308>200 | /usecases/reduce-change-order-disputes/>/usecases>/usecases/ | https://pmspace.ai/usecases/ | 3 |
| 411 | https://pmspace.ai/usecases/reduce-change-order-disputes/ | 308>308>200 | /usecases>/usecases/ | https://pmspace.ai/usecases/ | 2 |
| 413 | https://pmspace.ai/usecases/safety-incident-prevention | 308>308>308>200 | /usecases/safety-incident-prevention/>/usecases>/usecases/ | https://pmspace.ai/usecases/ | 3 |
| 414 | https://pmspace.ai/usecases/safety-incident-prevention/ | 308>308>200 | /usecases>/usecases/ | https://pmspace.ai/usecases/ | 2 |
| 427 | https://pmspace.ai/visa-immigration-services | 308>308>200 | /visa-immigration-services/>/ | https://pmspace.ai/ | 2 |

## 3. Flagged: Temporary redirects (302/303/307 - should be 301/308)

1 URLs use a temporary redirect. Google may not pass full equity and may keep re-crawling them.

| # | Source URL | Chain | Final URL |
|---:|---|---|---|
| 431 | https://sign.pmspace.ai/inbox | 302>200 | https://sign.pmspace.ai/signin |

## 4. Flagged: Redirects to 404/410 or other non-200

_None - all chains end at 200._

## 5. Flagged: Soft-404 suspects (200 OK but 'not found' title)

_None found._

## 6. Crawl errors (re-check manually)

_None - all 432 URLs responded._

## 7. URLs returning 200 with no redirect (GSC data may be stale)

1 URLs no longer redirect. Google may just need to reprocess them; verify canonical tag + sitemap entry, then request indexing.

| # | Source URL | Title | Also in list as trailing pair? |
|---:|---|---|---|
| 3 | https://agents.pmspace.ai/ | Space AI Agent | no |

## 8. Full classification - all 432 URLs

| # | Source URL | Category | Hops | Status chain | Final URL | Flags | Cluster |
|---:|---|---|---:|---|---|---|---|
| 1 | http://pmspace.ai/ | host redirect | 1 | 308>200 | https://pmspace.ai/ | TRAILING-PAIR | C1 |
| 2 | http://www.pmspace.ai/ | host redirect | 2 | 308>308>200 | https://pmspace.ai/ | CHAIN, TRAILING-PAIR | C1 |
| 3 | https://agents.pmspace.ai/ | subdomain | 0 | 200 | https://agents.pmspace.ai/ | THIN, NO-REDIRECT-200 |  |
| 4 | https://pmspace.ai/ai-construction-management | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/ai-construction-management/ |  |  |
| 5 | https://pmspace.ai/alternative/procore | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/alternatives/procore-alternative/ | CHAIN, TRAILING-PAIR | C2 |
| 6 | https://pmspace.ai/alternative/procore/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/procore-alternative/ | CHAIN, TRAILING-PAIR | C2 |
| 7 | https://pmspace.ai/alternatives | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/ | HUB | C3 |
| 8 | https://pmspace.ai/alternatives/asite | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/alternatives/asite-alternative/ | CHAIN, TRAILING-PAIR | C4 |
| 9 | https://pmspace.ai/alternatives/asite/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/asite-alternative/ | CHAIN, TRAILING-PAIR | C4 |
| 10 | https://pmspace.ai/alternatives/asite-alternative | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/asite-alternative/ |  | C4 |
| 11 | https://pmspace.ai/alternatives/autodesk-construction-cloud | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/alternatives/autodesk-construction-cloud-alternative/ | CHAIN, TRAILING-PAIR | C5 |
| 12 | https://pmspace.ai/alternatives/autodesk-construction-cloud/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/autodesk-construction-cloud-alternative/ | CHAIN, TRAILING-PAIR | C5 |
| 13 | https://pmspace.ai/alternatives/autodesk-construction-cloud-alternative | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/autodesk-construction-cloud-alternative/ |  | C5 |
| 14 | https://pmspace.ai/alternatives/autodesk-construction-cloud-alternatives | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/autodesk-construction-cloud-alternatives/ |  |  |
| 15 | https://pmspace.ai/alternatives/buildertrend | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/alternatives/buildertrend-alternative/ | CHAIN, TRAILING-PAIR | C6 |
| 16 | https://pmspace.ai/alternatives/buildertrend/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/buildertrend-alternative/ | CHAIN, TRAILING-PAIR | C6 |
| 17 | https://pmspace.ai/alternatives/buildertrend-alternative | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/buildertrend-alternative/ |  | C6 |
| 18 | https://pmspace.ai/alternatives/buildertrend-alternatives | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/buildertrend-alternatives/ |  |  |
| 19 | https://pmspace.ai/alternatives/clickup | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/clickup/ |  |  |
| 20 | https://pmspace.ai/alternatives/coconstruct-alternative | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/coconstruct-alternative/ |  |  |
| 21 | https://pmspace.ai/alternatives/fieldwire | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/alternatives/ | CHAIN, TRAILING-PAIR | C3 |
| 22 | https://pmspace.ai/alternatives/fieldwire/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/ | CHAIN, TRAILING-PAIR | C3 |
| 23 | https://pmspace.ai/alternatives/fieldwire-alternative | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/fieldwire-alternative/ |  |  |
| 24 | https://pmspace.ai/alternatives/monday | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/alternatives/monday-alternative/ | CHAIN, TRAILING-PAIR | C7 |
| 25 | https://pmspace.ai/alternatives/monday/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/monday-alternative/ | CHAIN, TRAILING-PAIR | C7 |
| 26 | https://pmspace.ai/alternatives/monday-alternative | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/monday-alternative/ |  | C7 |
| 27 | https://pmspace.ai/alternatives/plangrid | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/alternatives/plangrid-alternative/ | CHAIN, TRAILING-PAIR | C8 |
| 28 | https://pmspace.ai/alternatives/plangrid/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/plangrid-alternative/ | CHAIN, TRAILING-PAIR | C8 |
| 29 | https://pmspace.ai/alternatives/plangrid-alternative | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/plangrid-alternative/ |  | C8 |
| 30 | https://pmspace.ai/alternatives/primavera-alternative | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/primavera-alternatives/ | CHAIN, TRAILING-PAIR | C9 |
| 31 | https://pmspace.ai/alternatives/primavera-alternative/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/primavera-alternatives/ | CHAIN, TRAILING-PAIR | C9 |
| 32 | https://pmspace.ai/alternatives/primavera-p6-alternative | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/primavera-p6-alternative/ |  |  |
| 33 | https://pmspace.ai/alternatives/procore-alternative | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/procore-alternative/ |  | C2 |
| 34 | https://pmspace.ai/alternatives/procore-alternatives | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/procore-alternatives/ |  |  |
| 35 | https://pmspace.ai/alternatives/smartsheet-alternative | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/smartsheet-alternative/ |  |  |
| 36 | https://pmspace.ai/alternatives/wrike | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/alternatives/wrike-alternative/ | CHAIN, TRAILING-PAIR | C10 |
| 37 | https://pmspace.ai/alternatives/wrike/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/wrike-alternative/ | CHAIN, TRAILING-PAIR | C10 |
| 38 | https://pmspace.ai/alternatives/wrike-alternative | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/alternatives/wrike-alternative/ |  | C10 |
| 39 | https://pmspace.ai/apps/employee-checkin | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/apps/employee-checkin/ |  |  |
| 40 | https://pmspace.ai/best-construction-management-software-for-small-contractors | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/best-construction-management-software-for-small-contractors/ |  |  |
| 41 | https://pmspace.ai/best-project-management-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/project-management-software/ | CHAIN | C11 |
| 42 | https://pmspace.ai/blogs | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/ | HUB | C12 |
| 43 | https://pmspace.ai/blogs/5-ways-ai-transforming-project-scheduling | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/5-ways-ai-transforming-project-scheduling/ |  |  |
| 44 | https://pmspace.ai/blogs/ai-driven-procurement-for-modern-enterprises | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/ai-driven-procurement-for-modern-enterprises/ |  |  |
| 45 | https://pmspace.ai/blogs/ai-forecasting-in-construction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/ai-forecasting-in-construction/ |  |  |
| 46 | https://pmspace.ai/blogs/ai-form-builder-for-construction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/ai-form-builder-for-construction/ |  |  |
| 47 | https://pmspace.ai/blogs/ai-in-construction-management-aec-intelligence | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/ai-in-construction-management-aec-intelligence/ |  |  |
| 48 | https://pmspace.ai/blogs/ai-in-construction-safety | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/ai-in-construction-safety/ |  |  |
| 49 | https://pmspace.ai/blogs/ai-powered-small-builders-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/ai-powered-small-builders-software/ |  |  |
| 50 | https://pmspace.ai/blogs/best-construction-software-for-general-contractors | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/best-construction-software-for-general-contractors/ |  |  |
| 51 | https://pmspace.ai/blogs/best-free-construction-project-management-software-tools-2026 | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/best-free-construction-project-management-software-tools-2026/ |  |  |
| 52 | https://pmspace.ai/blogs/best-software-for-construction-business | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/best-software-for-construction-business/ |  |  |
| 53 | https://pmspace.ai/blogs/clinic-management-with-space-ai | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/blogs/ | CHAIN, TRAILING-PAIR | C12 |
| 54 | https://pmspace.ai/blogs/clinic-management-with-space-ai/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/blogs/ | CHAIN, TRAILING-PAIR | C12 |
| 55 | https://pmspace.ai/blogs/construction-cost-overruns-guide | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/construction-cost-overruns-guide/ |  |  |
| 56 | https://pmspace.ai/blogs/construction-document-management-complete-guide | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/construction-document-management-complete-guide/ |  |  |
| 57 | https://pmspace.ai/blogs/construction-management-software-online | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/construction-management-software-online/ |  |  |
| 58 | https://pmspace.ai/blogs/construction-project-management | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/construction-project-management/ |  |  |
| 59 | https://pmspace.ai/blogs/construction-query-engine-faster-answers | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/construction-query-engine-faster-answers/ |  |  |
| 60 | https://pmspace.ai/blogs/construction-software-for-enterprises/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/solutions/construction-software-for-enterprises/ | CHAIN | C13 |
| 61 | https://pmspace.ai/blogs/construction-software-for-small-builders | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/construction-software-for-small-builders/ |  |  |
| 62 | https://pmspace.ai/blogs/contextual-layer-learns-continuously-construction-ai | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/contextual-layer-learns-continuously-construction-ai/ |  |  |
| 63 | https://pmspace.ai/blogs/enterprise-project-management-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/enterprise-project-management-software/ |  |  |
| 64 | https://pmspace.ai/blogs/free-tier-construction-management-software-launch | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/free-tier-construction-management-software-launch/ |  |  |
| 65 | https://pmspace.ai/blogs/how-ai-predicts-construction-delays | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/how-ai-predicts-construction-delays/ |  |  |
| 66 | https://pmspace.ai/blogs/how-knowledge-graph-powers-construction-ai | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/how-knowledge-graph-powers-construction-ai/ |  |  |
| 67 | https://pmspace.ai/blogs/kill-ontology-bottleneck-construction-ai | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/kill-ontology-bottleneck-construction-ai/ |  |  |
| 68 | https://pmspace.ai/blogs/legacy-data-strategic-intelligence | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/legacy-data-strategic-intelligence/ |  |  |
| 69 | https://pmspace.ai/blogs/project-management-software-for-small-business | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/project-management-software-for-small-business/ |  |  |
| 70 | https://pmspace.ai/blogs/site-progress-reporting-ai-bim-automation | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/site-progress-reporting-ai-bim-automation/ |  |  |
| 71 | https://pmspace.ai/blogs/space-ai-context-driven-intelligence | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/space-ai-context-driven-intelligence/ |  |  |
| 72 | https://pmspace.ai/blogs/space-ai-free-tier-youtube-demo | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/space-ai-free-tier-youtube-demo/ |  |  |
| 73 | https://pmspace.ai/blogs/submittal-review-agents | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/submittal-review-agents/ |  |  |
| 74 | https://pmspace.ai/blogs/technology-driven-hierarchy-construction-intelligence | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/technology-driven-hierarchy-construction-intelligence/ |  |  |
| 75 | https://pmspace.ai/blogs/think-construction-space-ai-decision-intelligence-platform | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/think-construction-space-ai-decision-intelligence-platform/ |  |  |
| 76 | https://pmspace.ai/blogs/welcome-pmspace-ai-construction-intelligence | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/welcome-pmspace-ai-construction-intelligence/ |  |  |
| 77 | https://pmspace.ai/blogs/where-construction-meets-intelligence | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/where-construction-meets-intelligence/ |  |  |
| 78 | https://pmspace.ai/blogs/why-general-contractors-switching-to-ai | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/blogs/why-general-contractors-switching-to-ai/ |  |  |
| 79 | https://pmspace.ai/book-a-demo/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/construction-software-demo/ | CHAIN | C14 |
| 80 | https://pmspace.ai/building-project-management-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/construction-project-management-system/ | CHAIN, TRAILING-PAIR | C15 |
| 81 | https://pmspace.ai/building-project-management-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/construction-project-management-system/ | CHAIN, TRAILING-PAIR | C15 |
| 82 | https://pmspace.ai/career | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/careers/ | CHAIN, TRAILING-PAIR | C16 |
| 83 | https://pmspace.ai/career/ | duplicate cluster | 1 | 308>200 | https://pmspace.ai/careers/ | TRAILING-PAIR | C16 |
| 84 | https://pmspace.ai/career/python-developer-ai | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/careers/python-developer-ai/ | CHAIN, TRAILING-PAIR | C17 |
| 85 | https://pmspace.ai/career/python-developer-ai/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/careers/python-developer-ai/ | CHAIN, TRAILING-PAIR | C17 |
| 86 | https://pmspace.ai/careers | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/careers/ |  | C16 |
| 87 | https://pmspace.ai/careers/python-developer-ai | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/careers/python-developer-ai/ |  | C17 |
| 88 | https://pmspace.ai/case-studies/concrete-delay-prediction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/case-studies/concrete-delay-prediction/ |  | C18 |
| 89 | https://pmspace.ai/case-studies/construction-delay-prediction/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/case-studies/concrete-delay-prediction/ | CHAIN | C18 |
| 90 | https://pmspace.ai/changelog | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/changelog/ |  |  |
| 91 | https://pmspace.ai/compare | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/compare/ | HUB |  |
| 92 | https://pmspace.ai/compare/asite-vs-pmspace | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/alternatives/asite-alternative/ | CHAIN, TRAILING-PAIR | C4 |
| 93 | https://pmspace.ai/compare/asite-vs-pmspace/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/asite-alternative/ | CHAIN, TRAILING-PAIR | C4 |
| 94 | https://pmspace.ai/compare/construction-software-comparison | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/compare/construction-software-comparison/ |  |  |
| 95 | https://pmspace.ai/compare/plangrid-vs-pmspace | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/alternatives/plangrid-alternative/ | CHAIN, TRAILING-PAIR | C8 |
| 96 | https://pmspace.ai/compare/plangrid-vs-pmspace/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/plangrid-alternative/ | CHAIN, TRAILING-PAIR | C8 |
| 97 | https://pmspace.ai/compare/pmspace-vs-asite/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/asite-alternative/ | CHAIN | C4 |
| 98 | https://pmspace.ai/compare/pmspace-vs-buildertrend | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/alternatives/buildertrend-alternative/ | CHAIN, TRAILING-PAIR | C6 |
| 99 | https://pmspace.ai/compare/pmspace-vs-buildertrend/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/buildertrend-alternative/ | CHAIN, TRAILING-PAIR | C6 |
| 100 | https://pmspace.ai/compare/pmspace-vs-plangrid/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/plangrid-alternative/ | CHAIN | C8 |
| 101 | https://pmspace.ai/compare/pmspace-vs-procore/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/procore-alternative/ | CHAIN | C2 |
| 102 | https://pmspace.ai/compare/primavera-vs-pmspace | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/primavera-alternatives/ | CHAIN, TRAILING-PAIR | C9 |
| 103 | https://pmspace.ai/compare/primavera-vs-pmspace/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/primavera-alternatives/ | CHAIN, TRAILING-PAIR | C9 |
| 104 | https://pmspace.ai/compare/procore-alternatives | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/alternatives/procore-alternative/ | CHAIN, TRAILING-PAIR | C2 |
| 105 | https://pmspace.ai/compare/procore-alternatives/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/procore-alternative/ | CHAIN, TRAILING-PAIR | C2 |
| 106 | https://pmspace.ai/compare/procore-pricing | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/compare/procore-pricing/ |  |  |
| 107 | https://pmspace.ai/compare/procore-vs-buildertrend | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/compare/procore-vs-buildertrend/ |  |  |
| 108 | https://pmspace.ai/compare/procore-vs-pmspace | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/alternatives/procore-alternative/ | CHAIN, TRAILING-PAIR | C2 |
| 109 | https://pmspace.ai/compare/procore-vs-pmspace/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/alternatives/procore-alternative/ | CHAIN, TRAILING-PAIR | C2 |
| 110 | https://pmspace.ai/compare/space-ai-vs-procore | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/compare/space-ai-vs-procore/ |  |  |
| 111 | https://pmspace.ai/construction-bidding-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-bidding-software/ |  |  |
| 112 | https://pmspace.ai/construction-document-management-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-document-management-software/ |  |  |
| 113 | https://pmspace.ai/construction-estimating-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/construction-estimation-software/ | CHAIN, TRAILING-PAIR | C19 |
| 114 | https://pmspace.ai/construction-estimating-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/construction-estimation-software/ | CHAIN, TRAILING-PAIR | C19 |
| 115 | https://pmspace.ai/construction-estimation-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-estimation-software/ |  | C19 |
| 116 | https://pmspace.ai/construction-management-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-management-software/ |  |  |
| 117 | https://pmspace.ai/construction-management-software-india | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-management-software-india/ |  |  |
| 118 | https://pmspace.ai/construction-management-software-small-business | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-management-software-small-business/ |  |  |
| 119 | https://pmspace.ai/construction-management-software-uae | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-management-software-uae/ |  |  |
| 120 | https://pmspace.ai/construction-management-software-uk | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-management-software-uk/ |  |  |
| 121 | https://pmspace.ai/construction-newsletter | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-newsletter/ |  | C20 |
| 122 | https://pmspace.ai/construction-project-management-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/construction-project-management-system/ | CHAIN | C15 |
| 123 | https://pmspace.ai/construction-project-management-system | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-project-management-system/ |  | C15 |
| 124 | https://pmspace.ai/construction-punch-list-management-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-punch-list-management-software/ |  | C21 |
| 125 | https://pmspace.ai/construction-punch-list-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/construction-punch-list-management-software/ | CHAIN, TRAILING-PAIR | C21 |
| 126 | https://pmspace.ai/construction-punch-list-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/construction-punch-list-management-software/ | CHAIN, TRAILING-PAIR | C21 |
| 127 | https://pmspace.ai/construction-rfi-management | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/construction-rfi-management-software/ | CHAIN, TRAILING-PAIR | C22 |
| 128 | https://pmspace.ai/construction-rfi-management/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/construction-rfi-management-software/ | CHAIN, TRAILING-PAIR | C22 |
| 129 | https://pmspace.ai/construction-rfi-management-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-rfi-management-software/ |  | C22 |
| 130 | https://pmspace.ai/construction-safety-management-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-safety-management-software/ |  |  |
| 131 | https://pmspace.ai/construction-software-demo | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-software-demo/ |  | C14 |
| 132 | https://pmspace.ai/construction-software-for-general-contractors | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/construction-software-for-general-contractors/ |  |  |
| 133 | https://pmspace.ai/construction-software-pricing | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/pricing/ | CHAIN, TRAILING-PAIR | C23 |
| 134 | https://pmspace.ai/construction-software-pricing/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/pricing/ | CHAIN, TRAILING-PAIR | C23 |
| 135 | https://pmspace.ai/construction-software-trial | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/try-it-now/ | CHAIN, TRAILING-PAIR | C24 |
| 136 | https://pmspace.ai/construction-software-trial/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/try-it-now/ | CHAIN, TRAILING-PAIR | C24 |
| 137 | https://pmspace.ai/contact-sales | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/contact-sales/ |  |  |
| 138 | https://pmspace.ai/cookie-policy | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/cookie-policy/ |  |  |
| 139 | https://pmspace.ai/core | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/core/ | HUB |  |
| 140 | https://pmspace.ai/core/admin | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/core/admin/ |  |  |
| 141 | https://pmspace.ai/core/ai-lean-construction-platform | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/core/ai-lean-construction-platform/ |  | C25 |
| 142 | https://pmspace.ai/core/ai-workflow-orchestration | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/core/ai-workflow-orchestration/ |  |  |
| 143 | https://pmspace.ai/core/bim-data-extraction/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/bim-data-extraction/ | CHAIN | C26 |
| 144 | https://pmspace.ai/core/common-data-environment-platform | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/guides/common-data-platform/ | CHAIN, TRAILING-PAIR | C27 |
| 145 | https://pmspace.ai/core/common-data-environment-platform/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/common-data-platform/ | CHAIN, TRAILING-PAIR | C27 |
| 146 | https://pmspace.ai/core/common-data-platform | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/core/common-data-platform/ |  |  |
| 147 | https://pmspace.ai/core/construction-email-integration | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/guides/email-integration/ | CHAIN, TRAILING-PAIR | C28 |
| 148 | https://pmspace.ai/core/construction-email-integration/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/email-integration/ | CHAIN, TRAILING-PAIR | C28 |
| 149 | https://pmspace.ai/core/construction-tender-management-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/core/construction-tender-management-software/ |  | C29 |
| 150 | https://pmspace.ai/core/custom-workstreams | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/core/custom-workstreams/ |  | C30 |
| 151 | https://pmspace.ai/core/email-integration | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/guides/email-integration/ | CHAIN, TRAILING-PAIR | C28 |
| 152 | https://pmspace.ai/core/email-integration/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/email-integration/ | CHAIN, TRAILING-PAIR | C28 |
| 153 | https://pmspace.ai/core/environmental-impact-analysis-ai/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/ai-construction-management-complete-guide/ | CHAIN | C31 |
| 154 | https://pmspace.ai/core/e-sign | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/core/e-sign/ |  | C32 |
| 155 | https://pmspace.ai/core/e-signature-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/core/e-sign/ | CHAIN, TRAILING-PAIR | C32 |
| 156 | https://pmspace.ai/core/e-signature-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/core/e-sign/ | CHAIN, TRAILING-PAIR | C32 |
| 157 | https://pmspace.ai/core/space-bim | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/core/space-bim/ |  | C33 |
| 158 | https://pmspace.ai/core/space-capture | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/core/space-capture/ |  |  |
| 159 | https://pmspace.ai/core/space-connectors | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/core/space-connectors/ |  | C34 |
| 160 | https://pmspace.ai/core/space-mcp | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/core/space-connectors/ | CHAIN, TRAILING-PAIR | C34 |
| 161 | https://pmspace.ai/core/space-mcp/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/core/space-connectors/ | CHAIN, TRAILING-PAIR | C34 |
| 162 | https://pmspace.ai/core/space-vision/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/space-vision/ | CHAIN | C35 |
| 163 | https://pmspace.ai/core/tender-management | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/core/construction-tender-management-software/ | CHAIN, TRAILING-PAIR | C29 |
| 164 | https://pmspace.ai/core/tender-management/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/core/construction-tender-management-software/ | CHAIN, TRAILING-PAIR | C29 |
| 165 | https://pmspace.ai/customers/success-stories | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/customers/success-stories/ |  |  |
| 166 | https://pmspace.ai/deployment-options | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/deployment-options/ |  |  |
| 167 | https://pmspace.ai/designer/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/designer/ | CHAIN | C36 |
| 168 | https://pmspace.ai/docs | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/ | HUB |  |
| 169 | https://pmspace.ai/docs/ai-systems | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/ai-systems/ |  |  |
| 170 | https://pmspace.ai/docs/comparison-methodology | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/comparison-methodology/ |  |  |
| 171 | https://pmspace.ai/docs/comparisons | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/comparisons/ | HUB |  |
| 172 | https://pmspace.ai/docs/getting-started | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/getting-started/ |  |  |
| 173 | https://pmspace.ai/docs/how-space-ai-works | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/how-space-ai-works/ |  |  |
| 174 | https://pmspace.ai/docs/integrations | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/integrations/ | HUB |  |
| 175 | https://pmspace.ai/docs/integrations/autodesk-revit | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/integrations/autodesk-revit/ |  |  |
| 176 | https://pmspace.ai/docs/integrations/microsoft-365 | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/integrations/microsoft-365/ |  |  |
| 177 | https://pmspace.ai/docs/integrations/quickbooks | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/integrations/quickbooks/ |  |  |
| 178 | https://pmspace.ai/docs/integrations/sage | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/integrations/sage/ |  |  |
| 179 | https://pmspace.ai/docs/problems-space-ai-solves | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/problems-space-ai-solves/ |  |  |
| 180 | https://pmspace.ai/docs/who-space-ai-is-for | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/who-space-ai-is-for/ |  |  |
| 181 | https://pmspace.ai/docs/workflows | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/workflows/ | HUB |  |
| 182 | https://pmspace.ai/docs/workflows/cost-control | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/workflows/cost-control/ |  |  |
| 183 | https://pmspace.ai/docs/workflows/document-management | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/workflows/document-management/ |  |  |
| 184 | https://pmspace.ai/docs/workflows/punch-lists-and-closeout | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/workflows/punch-lists-and-closeout/ |  |  |
| 185 | https://pmspace.ai/docs/workflows/rfi-and-submittals | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/workflows/rfi-and-submittals/ |  |  |
| 186 | https://pmspace.ai/docs/workflows/scheduling | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/docs/workflows/scheduling/ |  |  |
| 187 | https://pmspace.ai/enterprise | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/enterprise/ |  | C37 |
| 188 | https://pmspace.ai/enterprise-construction-management-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/enterprise/ | CHAIN, TRAILING-PAIR | C37 |
| 189 | https://pmspace.ai/enterprise-construction-management-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/enterprise/ | CHAIN, TRAILING-PAIR | C37 |
| 190 | https://pmspace.ai/enterprise-construction-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/enterprise/ | CHAIN | C37 |
| 191 | https://pmspace.ai/e-signature-demo | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/e-signature-demo/ |  | C38 |
| 192 | https://pmspace.ai/esign-book-a-demo | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/e-signature-demo/ | CHAIN, TRAILING-PAIR | C38 |
| 193 | https://pmspace.ai/esign-book-a-demo/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/e-signature-demo/ | CHAIN, TRAILING-PAIR | C38 |
| 194 | https://pmspace.ai/faq | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/faq/ | HUB |  |
| 195 | https://pmspace.ai/features/communication | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/features/communication/ |  |  |
| 196 | https://pmspace.ai/free-construction-management-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/free-construction-management-software/ |  |  |
| 197 | https://pmspace.ai/guides | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/ | HUB |  |
| 198 | https://pmspace.ai/guides/action-items | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/action-items/ |  |  |
| 199 | https://pmspace.ai/guides/admin-module | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/admin-module/ |  |  |
| 200 | https://pmspace.ai/guides/ai-bim-level-2-workflow | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/ai-bim-level-2-workflow/ |  |  |
| 201 | https://pmspace.ai/guides/ai-bim-workflow | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/guides/ai-construction-management-complete-guide/ | CHAIN, TRAILING-PAIR | C31 |
| 202 | https://pmspace.ai/guides/ai-bim-workflow/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/ai-construction-management-complete-guide/ | CHAIN, TRAILING-PAIR | C31 |
| 203 | https://pmspace.ai/guides/ai-construction-management-complete-guide | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/ai-construction-management-complete-guide/ |  | C31 |
| 204 | https://pmspace.ai/guides/ai-in-construction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/ai-in-construction/ |  |  |
| 205 | https://pmspace.ai/guides/ai-lean-construction-platform | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/core/ai-lean-construction-platform/ | CHAIN, TRAILING-PAIR | C25 |
| 206 | https://pmspace.ai/guides/ai-lean-construction-platform/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/core/ai-lean-construction-platform/ | CHAIN, TRAILING-PAIR | C25 |
| 207 | https://pmspace.ai/guides/ai-powered-form-automation | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/ai-powered-form-automation/ |  |  |
| 208 | https://pmspace.ai/guides/ai-site-inspection-tools | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/ai-site-inspection-tools/ |  |  |
| 209 | https://pmspace.ai/guides/ai-workflow-orchestration | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/ai-workflow-orchestration/ |  |  |
| 210 | https://pmspace.ai/guides/automated-progress-tracking | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/automated-progress-tracking/ |  |  |
| 211 | https://pmspace.ai/guides/automated-submittal-review | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/automated-submittal-review/ |  |  |
| 212 | https://pmspace.ai/guides/bim-construction-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/core/space-bim/ | CHAIN, TRAILING-PAIR | C33 |
| 213 | https://pmspace.ai/guides/bim-construction-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/core/space-bim/ | CHAIN, TRAILING-PAIR | C33 |
| 214 | https://pmspace.ai/guides/bim-data-extraction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/bim-data-extraction/ |  | C26 |
| 215 | https://pmspace.ai/guides/commercial-construction-management | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/guides/commercial-real-estate-construction/ | CHAIN, TRAILING-PAIR | C39 |
| 216 | https://pmspace.ai/guides/commercial-construction-management/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/commercial-real-estate-construction/ | CHAIN, TRAILING-PAIR | C39 |
| 217 | https://pmspace.ai/guides/commercial-real-estate-construction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/commercial-real-estate-construction/ |  | C39 |
| 218 | https://pmspace.ai/guides/common-data-environment-construction | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/guides/common-data-platform/ | CHAIN, TRAILING-PAIR | C27 |
| 219 | https://pmspace.ai/guides/common-data-environment-construction/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/common-data-platform/ | CHAIN, TRAILING-PAIR | C27 |
| 220 | https://pmspace.ai/guides/common-data-environment-platform | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/guides/common-data-platform/ | CHAIN, TRAILING-PAIR | C27 |
| 221 | https://pmspace.ai/guides/common-data-environment-platform/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/common-data-platform/ | CHAIN, TRAILING-PAIR | C27 |
| 222 | https://pmspace.ai/guides/common-data-platform | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/common-data-platform/ |  | C27 |
| 223 | https://pmspace.ai/guides/construction-email-integration | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/guides/email-integration/ | CHAIN, TRAILING-PAIR | C28 |
| 224 | https://pmspace.ai/guides/construction-email-integration/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/email-integration/ | CHAIN, TRAILING-PAIR | C28 |
| 225 | https://pmspace.ai/guides/construction-management-guide | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/guides/ultimate-construction-management-guide/ | CHAIN, TRAILING-PAIR | C40 |
| 226 | https://pmspace.ai/guides/construction-management-guide/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/ultimate-construction-management-guide/ | CHAIN, TRAILING-PAIR | C40 |
| 227 | https://pmspace.ai/guides/construction-tender-management-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/core/construction-tender-management-software/ | CHAIN, TRAILING-PAIR | C29 |
| 228 | https://pmspace.ai/guides/construction-tender-management-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/core/construction-tender-management-software/ | CHAIN, TRAILING-PAIR | C29 |
| 229 | https://pmspace.ai/guides/custom-workstreams | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/core/custom-workstreams/ | CHAIN, TRAILING-PAIR | C30 |
| 230 | https://pmspace.ai/guides/custom-workstreams/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/core/custom-workstreams/ | CHAIN, TRAILING-PAIR | C30 |
| 231 | https://pmspace.ai/guides/designer | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/designer/ |  | C36 |
| 232 | https://pmspace.ai/guides/designer-workspace | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/guides/designer/ | CHAIN, TRAILING-PAIR | C36 |
| 233 | https://pmspace.ai/guides/designer-workspace/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/designer/ | CHAIN, TRAILING-PAIR | C36 |
| 234 | https://pmspace.ai/guides/email-integration | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/email-integration/ |  | C28 |
| 235 | https://pmspace.ai/guides/e-sign/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/core/e-sign/ | CHAIN | C32 |
| 236 | https://pmspace.ai/guides/e-signature-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/core/e-sign/ | CHAIN, TRAILING-PAIR | C32 |
| 237 | https://pmspace.ai/guides/e-signature-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/core/e-sign/ | CHAIN, TRAILING-PAIR | C32 |
| 238 | https://pmspace.ai/guides/generative-engine-optimization-for-construction-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/generative-engine-optimization-for-construction-software/ |  |  |
| 239 | https://pmspace.ai/guides/getting-started-pmspace | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/getting-started-pmspace/ |  |  |
| 240 | https://pmspace.ai/guides/healthcare-construction-management | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/healthcare-construction-management/ |  |  |
| 241 | https://pmspace.ai/guides/how-to-choose-construction-management-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/guides/how-to-choose-construction-software/ | CHAIN, TRAILING-PAIR | C41 |
| 242 | https://pmspace.ai/guides/how-to-choose-construction-management-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/how-to-choose-construction-software/ | CHAIN, TRAILING-PAIR | C41 |
| 243 | https://pmspace.ai/guides/how-to-choose-construction-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/how-to-choose-construction-software/ |  | C41 |
| 244 | https://pmspace.ai/guides/how-we-migrate-you | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/how-we-migrate-you/ |  |  |
| 245 | https://pmspace.ai/guides/idp | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/idp/ |  | C42 |
| 246 | https://pmspace.ai/guides/intelligent-document-processing | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/guides/idp/ | CHAIN, TRAILING-PAIR | C42 |
| 247 | https://pmspace.ai/guides/intelligent-document-processing/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/idp/ | CHAIN, TRAILING-PAIR | C42 |
| 248 | https://pmspace.ai/guides/intelligent-scheduling | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/intelligent-scheduling/ |  |  |
| 249 | https://pmspace.ai/guides/predictive-maintenance-construction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/predictive-maintenance-construction/ |  |  |
| 250 | https://pmspace.ai/guides/reduce-rfi-cycles-ai | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/usecases/reduce-construction-rfi-delays/ | CHAIN | C43 |
| 251 | https://pmspace.ai/guides/reduce-rfi-delays-construction/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/ai-construction-management-complete-guide/ | CHAIN | C31 |
| 252 | https://pmspace.ai/guides/smart-resource-allocation | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/smart-resource-allocation/ |  |  |
| 253 | https://pmspace.ai/guides/space-bim | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/core/space-bim/ | CHAIN, TRAILING-PAIR | C33 |
| 254 | https://pmspace.ai/guides/space-bim/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/core/space-bim/ | CHAIN, TRAILING-PAIR | C33 |
| 255 | https://pmspace.ai/guides/space-capture | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/space-capture/ |  |  |
| 256 | https://pmspace.ai/guides/space-connectors | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/core/space-connectors/ | CHAIN, TRAILING-PAIR | C34 |
| 257 | https://pmspace.ai/guides/space-connectors/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/core/space-connectors/ | CHAIN, TRAILING-PAIR | C34 |
| 258 | https://pmspace.ai/guides/space-vision | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/space-vision/ |  | C35 |
| 259 | https://pmspace.ai/guides/ultimate-construction-management-guide | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/guides/ultimate-construction-management-guide/ |  | C40 |
| 260 | https://pmspace.ai/guides/ultimate-construction-project-management-guide/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/guides/ultimate-construction-management-guide/ | CHAIN | C40 |
| 261 | https://pmspace.ai/industries | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/industries/ | HUB |  |
| 262 | https://pmspace.ai/industries/commercial-construction/ | structural move | 2 | 308>308>200 | https://pmspace.ai/industries/commercial-high-rise/ | CHAIN |  |
| 263 | https://pmspace.ai/industries/defense | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/industries/defense/ |  |  |
| 264 | https://pmspace.ai/industries/general-contractors | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/industries/general-contractors/ |  |  |
| 265 | https://pmspace.ai/industries/government | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/industries/government/ |  |  |
| 266 | https://pmspace.ai/industries/infrastructure | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/industries/infrastructure/ |  |  |
| 267 | https://pmspace.ai/industries/marine | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/industries/marine/ |  |  |
| 268 | https://pmspace.ai/integrations | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/integrations/ | HUB |  |
| 269 | https://pmspace.ai/integrations/spacelean | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/integrations/spacelean/ |  |  |
| 270 | https://pmspace.ai/integrations/spacenexus | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/integrations/spacenexus/ |  |  |
| 271 | https://pmspace.ai/integrations/space-sign | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/integrations/space-sign/ |  |  |
| 272 | https://pmspace.ai/locations/dubai-construction-projects | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/locations/dubai-mega-projects/ | CHAIN, TRAILING-PAIR | C44 |
| 273 | https://pmspace.ai/locations/dubai-construction-projects/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/locations/dubai-mega-projects/ | CHAIN, TRAILING-PAIR | C44 |
| 274 | https://pmspace.ai/locations/dubai-mega-projects | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/locations/dubai-mega-projects/ |  | C44 |
| 275 | https://pmspace.ai/mobile-construction-management-app | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/mobile-construction-management-app/ |  | C45 |
| 276 | https://pmspace.ai/mobile-construction-management-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/mobile-construction-management-app/ | CHAIN, TRAILING-PAIR | C45 |
| 277 | https://pmspace.ai/mobile-construction-management-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/mobile-construction-management-app/ | CHAIN, TRAILING-PAIR | C45 |
| 278 | https://pmspace.ai/newsletter | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/construction-newsletter/ | CHAIN, TRAILING-PAIR | C20 |
| 279 | https://pmspace.ai/newsletter/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/construction-newsletter/ | CHAIN, TRAILING-PAIR | C20 |
| 280 | https://pmspace.ai/newsroom | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/newsroom/ | HUB |  |
| 281 | https://pmspace.ai/platform/blueprint | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/platform/blueprint/ |  |  |
| 282 | https://pmspace.ai/platform/construction-intelligence-platform | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/platform/system-of-intelligence/ | CHAIN, TRAILING-PAIR | C46 |
| 283 | https://pmspace.ai/platform/construction-intelligence-platform/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/platform/system-of-intelligence/ | CHAIN, TRAILING-PAIR | C46 |
| 284 | https://pmspace.ai/platform/cracks-in-foundation | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/platform/cracks-in-foundation/ |  |  |
| 285 | https://pmspace.ai/platform/system-of-intelligence | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/platform/system-of-intelligence/ |  | C46 |
| 286 | https://pmspace.ai/platform-features | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/platform-features/ |  |  |
| 287 | https://pmspace.ai/preconstruction-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/construction-estimation-software/ | CHAIN, TRAILING-PAIR | C19 |
| 288 | https://pmspace.ai/preconstruction-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/construction-estimation-software/ | CHAIN, TRAILING-PAIR | C19 |
| 289 | https://pmspace.ai/press | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/press/ | HUB |  |
| 290 | https://pmspace.ai/press/ai-copilot-beta | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/press/ai-copilot-beta/ |  |  |
| 291 | https://pmspace.ai/press/dubai-office-opening | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/press/dubai-office-opening/ |  |  |
| 292 | https://pmspace.ai/press/security-certifications-2024 | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/press/security-certifications-2024/ |  |  |
| 293 | https://pmspace.ai/pricing | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/pricing/ |  | C23 |
| 294 | https://pmspace.ai/pricing-by-region | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/pricing-by-region/ |  |  |
| 295 | https://pmspace.ai/primavera-alternatives | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/primavera-alternatives/ |  | C9 |
| 296 | https://pmspace.ai/privacy-policy | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/privacy-policy/ |  |  |
| 297 | https://pmspace.ai/process-automation | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/process-automation/ |  |  |
| 298 | https://pmspace.ai/product-limitations | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/product-limitations/ |  |  |
| 299 | https://pmspace.ai/project-management-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/project-management-software/ |  | C11 |
| 300 | https://pmspace.ai/project-scheduling-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/project-scheduling-software/ |  | C47 |
| 301 | https://pmspace.ai/reports/competitor-citations | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/reports/competitor-citations/ |  |  |
| 302 | https://pmspace.ai/research/ai-visibility-baseline | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/research/ai-visibility-baseline/ |  |  |
| 303 | https://pmspace.ai/resellers | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resellers/ |  |  |
| 304 | https://pmspace.ai/residential-construction-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/residential-construction-software/ |  |  |
| 305 | https://pmspace.ai/resources | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resources/ | HUB |  |
| 306 | https://pmspace.ai/resources/2026-construction-ai-trends | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resources/2026-construction-ai-trends/ |  |  |
| 307 | https://pmspace.ai/resources/ai-construction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resources/ai-construction/ |  |  |
| 308 | https://pmspace.ai/resources/ai-construction/agentic-ai-construction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resources/ai-construction/agentic-ai-construction/ |  |  |
| 309 | https://pmspace.ai/resources/ai-construction/ai-construction-safety | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resources/ai-construction/ai-construction-safety/ |  |  |
| 310 | https://pmspace.ai/resources/ai-construction/ai-driven-construction-scheduling | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resources/ai-construction/ai-driven-construction-scheduling/ |  |  |
| 311 | https://pmspace.ai/resources/ai-construction/ai-resource-optimization-construction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resources/ai-construction/ai-resource-optimization-construction/ |  |  |
| 312 | https://pmspace.ai/resources/ai-construction/ai-roi-construction | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/resources/ai-construction/roi-ai-construction/ | CHAIN | C48 |
| 313 | https://pmspace.ai/resources/ai-construction/digital-twin-ai-integration | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/resources/ai-construction/digital-twin-construction/ | CHAIN, TRAILING-PAIR | C49 |
| 314 | https://pmspace.ai/resources/ai-construction/digital-twin-ai-integration/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/resources/ai-construction/digital-twin-construction/ | CHAIN, TRAILING-PAIR | C49 |
| 315 | https://pmspace.ai/resources/ai-construction/digital-twin-construction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resources/ai-construction/digital-twin-construction/ |  | C49 |
| 316 | https://pmspace.ai/resources/ai-construction/machine-learning-risk-management | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resources/ai-construction/machine-learning-risk-management/ |  |  |
| 317 | https://pmspace.ai/resources/ai-construction/roi-ai-construction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resources/ai-construction/roi-ai-construction/ |  | C48 |
| 318 | https://pmspace.ai/resources/ai-visibility-for-construction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resources/ai-visibility-for-construction/ |  |  |
| 319 | https://pmspace.ai/resources/construction-management-glossary | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/resources/glossary/ | CHAIN, TRAILING-PAIR | C50 |
| 320 | https://pmspace.ai/resources/construction-management-glossary/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/resources/glossary/ | CHAIN, TRAILING-PAIR | C50 |
| 321 | https://pmspace.ai/resources/construction-project-management-best-practices | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resources/construction-project-management-best-practices/ |  |  |
| 322 | https://pmspace.ai/resources/construction-software-buying-checklist | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resources/construction-software-buying-checklist/ |  | C51 |
| 323 | https://pmspace.ai/resources/construction-software-checklist/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/resources/construction-software-buying-checklist/ | CHAIN | C51 |
| 324 | https://pmspace.ai/resources/glossary | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/resources/glossary/ |  | C50 |
| 325 | https://pmspace.ai/resources/infographics | structural move | 3 | 308>308>308>200 | https://pmspace.ai/resources/construction-infographics/ | CHAIN |  |
| 326 | https://pmspace.ai/security | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/security/ |  |  |
| 327 | https://pmspace.ai/services | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/services/ | HUB |  |
| 328 | https://pmspace.ai/services/ai-app-development | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/services/ai-app-development/ |  |  |
| 329 | https://pmspace.ai/services/api-development | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/services/api-development/ |  |  |
| 330 | https://pmspace.ai/services/application-maintainence | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/services/application-maintenance/ | CHAIN, TRAILING-PAIR | C52 |
| 331 | https://pmspace.ai/services/application-maintainence/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/services/application-maintenance/ | CHAIN, TRAILING-PAIR | C52 |
| 332 | https://pmspace.ai/services/application-maintenance | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/services/application-maintenance/ |  | C52 |
| 333 | https://pmspace.ai/services/data-management-service | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/services/data-management-services/ | CHAIN, TRAILING-PAIR | C53 |
| 334 | https://pmspace.ai/services/data-management-service/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/services/data-management-services/ | CHAIN, TRAILING-PAIR | C53 |
| 335 | https://pmspace.ai/services/data-management-services | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/services/data-management-services/ |  | C53 |
| 336 | https://pmspace.ai/services/digital-transformation/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/services/digital-transformation-services/ | CHAIN | C54 |
| 337 | https://pmspace.ai/services/digital-transformation-services | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/services/digital-transformation-services/ |  | C54 |
| 338 | https://pmspace.ai/services/software-injection | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/services/software-integration-services/ | CHAIN, TRAILING-PAIR | C55 |
| 339 | https://pmspace.ai/services/software-injection/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/services/software-integration-services/ | CHAIN, TRAILING-PAIR | C55 |
| 340 | https://pmspace.ai/services/software-integration-services | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/services/software-integration-services/ |  | C55 |
| 341 | https://pmspace.ai/software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/software/ |  |  |
| 342 | https://pmspace.ai/solutions/ai-construction-solutions | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/solutions/construction-solutions/ | CHAIN, TRAILING-PAIR | C56 |
| 343 | https://pmspace.ai/solutions/ai-construction-solutions/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/solutions/construction-solutions/ | CHAIN, TRAILING-PAIR | C56 |
| 344 | https://pmspace.ai/solutions/ai-powered | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/ai-powered/ |  |  |
| 345 | https://pmspace.ai/solutions/ai-project-management | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/solutions/smart-project-management/ | CHAIN, TRAILING-PAIR | C57 |
| 346 | https://pmspace.ai/solutions/ai-project-management/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/solutions/smart-project-management/ | CHAIN, TRAILING-PAIR | C57 |
| 347 | https://pmspace.ai/solutions/all-in-one-construction-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/all-in-one-construction-software/ |  |  |
| 348 | https://pmspace.ai/solutions/best-construction-software-for-general-contractors | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/best-construction-software-for-general-contractors/ |  |  |
| 349 | https://pmspace.ai/solutions/best-software-for-construction-business | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/best-software-for-construction-business/ |  |  |
| 350 | https://pmspace.ai/solutions/commercial-managers | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/commercial-managers/ |  |  |
| 351 | https://pmspace.ai/solutions/construction-data-management | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/solutions/data-management/ | CHAIN, TRAILING-PAIR | C58 |
| 352 | https://pmspace.ai/solutions/construction-data-management/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/solutions/data-management/ | CHAIN, TRAILING-PAIR | C58 |
| 353 | https://pmspace.ai/solutions/construction-delay-prediction | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/solutions/predictive-delays/ | CHAIN, TRAILING-PAIR | C59 |
| 354 | https://pmspace.ai/solutions/construction-delay-prediction/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/solutions/predictive-delays/ | CHAIN, TRAILING-PAIR | C59 |
| 355 | https://pmspace.ai/solutions/construction-management | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/construction-management/ |  |  |
| 356 | https://pmspace.ai/solutions/construction-management-online | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/construction-management-online/ |  |  |
| 357 | https://pmspace.ai/solutions/construction-project-management | structural move | 3 | 308>308>308>200 | https://pmspace.ai/solutions/project-management/ | CHAIN |  |
| 358 | https://pmspace.ai/solutions/construction-software-for-enterprises | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/construction-software-for-enterprises/ |  | C13 |
| 359 | https://pmspace.ai/solutions/construction-software-for-small-builders | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/construction-software-for-small-builders/ |  |  |
| 360 | https://pmspace.ai/solutions/construction-solutions | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/construction-solutions/ |  | C56 |
| 361 | https://pmspace.ai/solutions/data-management | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/data-management/ |  | C58 |
| 362 | https://pmspace.ai/solutions/enterprise-construction-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/solutions/construction-software-for-enterprises/ | CHAIN, TRAILING-PAIR | C13 |
| 363 | https://pmspace.ai/solutions/enterprise-construction-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/solutions/construction-software-for-enterprises/ | CHAIN, TRAILING-PAIR | C13 |
| 364 | https://pmspace.ai/solutions/hseq-managers | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/hseq-managers/ |  |  |
| 365 | https://pmspace.ai/solutions/innovative-solutions | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/innovative-solutions/ |  |  |
| 366 | https://pmspace.ai/solutions/owner-directors | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/owner-directors/ |  |  |
| 367 | https://pmspace.ai/solutions/predictive-delays | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/predictive-delays/ |  | C59 |
| 368 | https://pmspace.ai/solutions/project-management-for-building-construction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/project-management-for-building-construction/ |  |  |
| 369 | https://pmspace.ai/solutions/project-management-software-for-enterprises | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/project-management-software-for-enterprises/ |  |  |
| 370 | https://pmspace.ai/solutions/project-management-software-for-small-business | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/project-management-software-for-small-business/ |  |  |
| 371 | https://pmspace.ai/solutions/project-managers | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/project-managers/ |  |  |
| 372 | https://pmspace.ai/solutions/smart-project-management | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/solutions/smart-project-management/ |  | C57 |
| 373 | https://pmspace.ai/space-team | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/space-team/ |  |  |
| 374 | https://pmspace.ai/subcontractor-management-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/subcontractor-management-software-construction/ | CHAIN, TRAILING-PAIR | C60 |
| 375 | https://pmspace.ai/subcontractor-management-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/subcontractor-management-software-construction/ | CHAIN, TRAILING-PAIR | C60 |
| 376 | https://pmspace.ai/subcontractor-management-software-construction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/subcontractor-management-software-construction/ |  | C60 |
| 377 | https://pmspace.ai/technology | structural move | 3 | 308>308>308>200 | https://pmspace.ai/trust/ai-claims/ | CHAIN |  |
| 378 | https://pmspace.ai/templates | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/templates/ | HUB |  |
| 379 | https://pmspace.ai/terms-of-service | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/terms-of-service/ |  |  |
| 380 | https://pmspace.ai/tools | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/tools/ | HUB |  |
| 381 | https://pmspace.ai/tools/admin-panels | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/tools/admin-panels/ |  |  |
| 382 | https://pmspace.ai/tools/backoffice-apps | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/tools/backoffice-apps/ |  |  |
| 383 | https://pmspace.ai/tools/construction-analytics-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/tools/construction-analytics-software/ |  |  |
| 384 | https://pmspace.ai/tools/construction-asset-tracking-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/tools/construction-asset-tracking-software/ |  | C61 |
| 385 | https://pmspace.ai/tools/construction-change-order-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/tools/construction-change-order-software/ |  |  |
| 386 | https://pmspace.ai/tools/construction-crm-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/tools/construction-crm-software/ |  | C62 |
| 387 | https://pmspace.ai/tools/construction-daily-log-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/tools/construction-daily-log-software/ |  |  |
| 388 | https://pmspace.ai/tools/construction-expense-management-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/tools/construction-expense-management-software/ |  | C63 |
| 389 | https://pmspace.ai/tools/construction-rfis-software | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/construction-rfi-management-software/ | CHAIN, TRAILING-PAIR | C22 |
| 390 | https://pmspace.ai/tools/construction-rfis-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/construction-rfi-management-software/ | CHAIN, TRAILING-PAIR | C22 |
| 391 | https://pmspace.ai/tools/construction-submittals-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/tools/construction-submittals-software/ |  |  |
| 392 | https://pmspace.ai/tools/custom-crm | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/tools/construction-crm-software/ | CHAIN | C62 |
| 393 | https://pmspace.ai/tools/digital-asset-management-system | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/tools/digital-asset-management-system/ |  |  |
| 394 | https://pmspace.ai/tools/digital-asset-tracking-system | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/tools/construction-asset-tracking-software/ | CHAIN, TRAILING-PAIR | C61 |
| 395 | https://pmspace.ai/tools/digital-asset-tracking-system/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/tools/construction-asset-tracking-software/ | CHAIN, TRAILING-PAIR | C61 |
| 396 | https://pmspace.ai/tools/employee-scheduling-software/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/project-scheduling-software/ | CHAIN | C47 |
| 397 | https://pmspace.ai/tools/expense-tracking-application | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/tools/construction-expense-management-software/ | CHAIN, TRAILING-PAIR | C63 |
| 398 | https://pmspace.ai/tools/expense-tracking-application/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/tools/construction-expense-management-software/ | CHAIN, TRAILING-PAIR | C63 |
| 399 | https://pmspace.ai/tools/expense-tracking-software | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/tools/expense-tracking-software/ |  |  |
| 400 | https://pmspace.ai/tools/inventory-management | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/tools/inventory-management/ |  |  |
| 401 | https://pmspace.ai/try-it-now | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/try-it-now/ |  | C24 |
| 402 | https://pmspace.ai/usecases | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/usecases/ | HUB | C64 |
| 403 | https://pmspace.ai/usecases/ai-construction-scheduling | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/usecases/ai-construction-scheduling/ |  | C65 |
| 404 | https://pmspace.ai/usecases/ai-schedule-optimization | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/usecases/ai-construction-scheduling/ | CHAIN | C65 |
| 405 | https://pmspace.ai/usecases/construction-cost-prediction | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/usecases/construction-cost-prediction/ |  | C66 |
| 406 | https://pmspace.ai/usecases/field-office-collaboration | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/usecases/ | CHAIN, TRAILING-PAIR | C64 |
| 407 | https://pmspace.ai/usecases/field-office-collaboration/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/usecases/ | CHAIN, TRAILING-PAIR | C64 |
| 408 | https://pmspace.ai/usecases/predictive-cost-management | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/usecases/construction-cost-prediction/ | CHAIN, TRAILING-PAIR | C66 |
| 409 | https://pmspace.ai/usecases/predictive-cost-management/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/usecases/construction-cost-prediction/ | CHAIN, TRAILING-PAIR | C66 |
| 410 | https://pmspace.ai/usecases/reduce-change-order-disputes | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/usecases/ | CHAIN, TRAILING-PAIR | C64 |
| 411 | https://pmspace.ai/usecases/reduce-change-order-disputes/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/usecases/ | CHAIN, TRAILING-PAIR | C64 |
| 412 | https://pmspace.ai/usecases/reduce-construction-rfi-delays | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/usecases/reduce-construction-rfi-delays/ |  | C43 |
| 413 | https://pmspace.ai/usecases/safety-incident-prevention | duplicate cluster | 3 | 308>308>308>200 | https://pmspace.ai/usecases/ | CHAIN, TRAILING-PAIR | C64 |
| 414 | https://pmspace.ai/usecases/safety-incident-prevention/ | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/usecases/ | CHAIN, TRAILING-PAIR | C64 |
| 415 | https://pmspace.ai/videos | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/videos/ | HUB |  |
| 416 | https://pmspace.ai/videos/ai-invoice-management-software-with-automation-space-ai | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/videos/ai-invoice-management-software-with-automation-space-ai/ |  |  |
| 417 | https://pmspace.ai/videos/building-next-gen-enterprise-ai | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/videos/building-next-gen-enterprise-ai/ |  |  |
| 418 | https://pmspace.ai/videos/cost-estimation-tool | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/videos/cost-estimation-tool/ |  |  |
| 419 | https://pmspace.ai/videos/explore-pmspace-ai-dashboard-full-feature-demo | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/videos/explore-pmspace-ai-dashboard-full-feature-demo/ |  |  |
| 420 | https://pmspace.ai/videos/how-to-create-ai-powered-form-seconds | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/videos/how-to-create-ai-powered-form-seconds/ |  |  |
| 421 | https://pmspace.ai/videos/how-to-revise-version-control-project-files | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/videos/how-to-revise-version-control-project-files/ |  |  |
| 422 | https://pmspace.ai/videos/how-to-submit-view-form-data | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/videos/how-to-submit-view-form-data/ |  |  |
| 423 | https://pmspace.ai/videos/how-to-upload-project-files | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/videos/how-to-upload-project-files/ |  |  |
| 424 | https://pmspace.ai/videos/project-management-dashboard-demo | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/videos/project-management-dashboard-demo/ |  |  |
| 425 | https://pmspace.ai/videos/space-ai-tutorial-forms-files-user-management-explained | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/videos/space-ai-tutorial-forms-files-user-management-explained/ |  |  |
| 426 | https://pmspace.ai/videos/space-ai-youtube-launch-video | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/videos/space-ai-youtube-launch-video/ |  |  |
| 427 | https://pmspace.ai/visa-immigration-services | duplicate cluster | 2 | 308>308>200 | https://pmspace.ai/ | CHAIN, TRAILING-PAIR | C1 |
| 428 | https://pmspace.ai/visa-immigration-services/ | duplicate cluster | 1 | 308>200 | https://pmspace.ai/ | TRAILING-PAIR | C1 |
| 429 | https://pmspace.ai/what-is-construction-ai | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/what-is-construction-ai/ |  |  |
| 430 | https://pmspace.ai/what-is-space-ai | trailing-slash duplicate | 1 | 308>200 | https://pmspace.ai/what-is-space-ai/ |  |  |
| 431 | https://sign.pmspace.ai/inbox | subdomain | 1 | 302>200 | https://sign.pmspace.ai/signin | TEMP-302 |  |
| 432 | https://www.pmspace.ai/ | host redirect | 1 | 308>200 | https://pmspace.ai/ | TRAILING-PAIR | C1 |

## 9. Methodology & flag legend

- **Crawl:** curl -sL (GET, follows redirects), browser User-Agent, 25s timeout, run 10-wide. Status chain = every HTTP status seen; Hops = number of redirects followed.
- **Category priority:** error > subdomain > no-redirect(200) > host redirect > trailing-slash duplicate > hub page > duplicate cluster > structural move.
  - *trailing-slash duplicate* = final URL identical to source except trailing slash (fix: one global 301 rule).
  - *host redirect* = only scheme/host changed (http->https, www->apex), path identical.
  - *hub page* = single-segment section index (/guides, /compare, ...) redirecting somewhere other than its own trailing variant. In this crawl every bare hub was a pure trailing-slash redirect, so they carry the HUB flag under *trailing-slash duplicate* instead.
  - *duplicate cluster* = 2+ URLs from this list converge on the SAME final destination (same page reached via multiple old/alias URLs). Cluster ID groups them (C1, C2, ...). This is an objective test: identical normalized final URL, no fuzzy matching.
  - *structural move* = 1:1 redirect to a unique destination (old URL moved; no other listed URL shares the destination).
- **Flags:** CHAIN = 2+ redirects (redirects to a URL that itself redirects) - **TEMP-302** = 302/303/307 used - FINAL-404 = ends at 404/410 - FINAL-xxx = ends at other non-200 - SOFT-404? = 200 but title says not-found - THIN = final HTML < 1KB - NO-REDIRECT-200 = no redirect at all - TRAILING-PAIR = both slash variants present in this list - HUB = section index page - ERROR = no response.
- **308 note:** this site uses HTTP 308 (Permanent Redirect) instead of 301. Google treats 308 as a permanent redirect equivalent to 301 - not a defect, but flagged here for visibility.

*Companion file: url-classification.csv (same data, spreadsheet-ready, includes titles and intermediate locations).*
