"use client";

import { usePathname } from "next/navigation";

const explicit: Record<string, string> = {
  "/what-is-space-ai": "July 2026",
  "/construction-management-software": "July 2026",
  "/ai-construction-management": "July 2026",
  "/best-ai-construction-software": "July 2026",
  "/ai-project-management-tools": "July 2026",
  "/construction-project-management-system": "July 2026",
  "/project-management-software": "July 2026",
  "/project-scheduling-software": "July 2026",
  "/construction-cost-management-software": "July 2026",
  "/construction-document-management-software": "July 2026",
  "/construction-rfi-management-software": "July 2026",
  "/construction-punch-list-management-software": "July 2026",
  "/free-construction-management-software": "July 2026",
  "/construction-management-software-small-business": "July 2026",
  "/predictive-analytics-construction": "July 2026",
  "/best-construction-management-software-for-small-contractors": "July 2026",
  "/commercial-construction-software": "July 2026",
  "/construction-bidding-software": "July 2026",
  "/construction-estimation-software": "July 2026",
  "/construction-safety-management-software": "July 2026",
  "/construction-software-for-general-contractors": "July 2026",
  "/mobile-construction-management-app": "July 2026",
  "/subcontractor-management-software-construction": "July 2026",
  "/residential-construction-software": "July 2026",
  "/what-is-construction-ai": "July 2026",
  "/how-can-ai-reduce-construction-delays": "July 2026",
  "/construction-newsletter": "July 2026",
  "/enterprise": "July 2026",
  "/construction-software-demo": "July 2026",
  "/about": "July 2026",
  "/space-team": "July 2026",
  "/features": "July 2026",
  "/pricing": "July 2026",
  "/pricing/freetire": "July 2026",
  "/platform": "July 2026",
  "/solutions": "July 2026",
  "/compare": "July 2026",
  "/compare/construction-software-comparison": "July 2026",
  "/alternatives": "July 2026",
  "/guides": "July 2026",
  "/blogs": "July 2026",
  "/docs": "July 2026",
  "/resources": "July 2026",
  "/resources/ai-construction": "July 2026",
  "/resources/glossary": "July 2026",
  "/resources/2026-construction-ai-trends": "July 2026",
  "/resources/construction-software-buying-checklist": "July 2026",
  "/resources/construction-project-management-best-practices": "July 2026",
  "/resources/ai-visibility-for-construction": "July 2026",
  "/case-studies": "July 2026",
  "/white-papers": "July 2026",
  "/research/construction-ai-2026": "July 2026",
  "/usecases": "July 2026",
  "/core": "July 2026",
  "/industries": "July 2026",
  "/services": "July 2026",
  "/integrations": "July 2026",
  "/tools": "July 2026",
  "/apps": "July 2026",
  "/software": "July 2026",
  "/templates": "July 2026",
  "/transform": "July 2026",
  "/locations": "July 2026",
  "/customers/success-stories": "July 2026",
  "/security": "December 2026",
  "/deployment-options": "December 2026",
  "/product-limitations": "December 2026",
  "/research/ai-visibility-baseline": "December 2026",
  "/reports/monthly-ai-visibility-scorecard": "December 2026",
  "/reports/competitor-citations": "December 2026",
  "/pricing-by-region": "December 2026",
};

const majorPrefixes = [
  "/what-is-space-ai",
  "/construction-management-software",
  "/ai-construction-management",
  "/best-ai-construction-software",
  "/ai-project-management-tools",
  "/construction-project-management-system",
  "/project-management-software",
  "/project-scheduling-software",
  "/construction-cost-management-software",
  "/construction-document-management-software",
  "/construction-rfi-management-software",
  "/construction-punch-list-management-software",
  "/free-construction-management-software",
  "/construction-management-software-small-business",
  "/predictive-analytics-construction",
  "/best-construction-management-software-for-small-contractors",
  "/commercial-construction-software",
  "/construction-bidding-software",
  "/construction-estimation-software",
  "/construction-safety-management-software",
  "/construction-software-for-general-contractors",
  "/mobile-construction-management-app",
  "/subcontractor-management-software-construction",
  "/residential-construction-software",
  "/what-is-construction-ai",
  "/how-can-ai-reduce-construction-delays",
  "/compare",
  "/alternatives",
  "/guides",
  "/blogs",
  "/docs",
  "/usecases",
  "/solutions",
  "/platform",
  "/core",
  "/resources",
  "/case-studies",
  "/white-papers",
  "/research",
  "/industries",
  "/services",
  "/integrations",
  "/tools",
  "/apps",
  "/software",
  "/transform",
  "/features",
  "/pricing",
  "/enterprise",
];

const excludedPrefixes = [
  "/privacy-policy",
  "/terms-of-service",
  "/cookie-policy",
  "/sitemap",
  "/search",
  "/careers",
  "/press",
  "/changelog",
  "/resellers",
  "/faq",
  "/contact-sales",
  "/contact-specialists",
  "/try-it-now",
  "/e-signature-demo",
  "/social-media-platforms",
  "/process-automation",
  "/trust",
  "/construction-software-pricing",
  "/locations",
];

const monthNameToIso: Record<string, string> = {
  January: "01", February: "02", March: "03", April: "04",
  May: "05", June: "06", July: "07", August: "08",
  September: "09", October: "10", November: "11", December: "12",
};

// "July 2026" -> "2026-07" so crawlers get a machine-readable freshness signal.
function toIsoDate(display: string): string | undefined {
  const [month, year] = display.split(" ");
  const monthNum = monthNameToIso[month];
  return monthNum && year ? `${year}-${monthNum}` : undefined;
}

function LastUpdatedTime({ date }: { date: string }) {
  const iso = toIsoDate(date);
  return (
    <p className="text-sm text-white/40">
      Last updated:{" "}
      {iso ? (
        <time dateTime={iso}>{date}</time>
      ) : (
        date
      )}
    </p>
  );
}

export default function PageLastUpdated() {
  const pathname = usePathname();
  if (excludedPrefixes.some((p) => pathname.startsWith(p))) return null;
  const date = explicit[pathname];
  if (date) {
    return <LastUpdatedTime date={date} />;
  }
  if (majorPrefixes.some((p) => pathname.startsWith(p))) {
    return <LastUpdatedTime date="July 2026" />;
  }
  return null;
}
