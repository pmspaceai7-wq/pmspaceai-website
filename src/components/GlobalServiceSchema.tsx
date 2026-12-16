"use client";

import { usePathname } from "next/navigation";
import { ServiceJsonLd } from "@/components/JsonLd";

// Sitewide Service schema for high-intent landing pages, mirroring the
// GlobalFAQSchema pattern. Path -> service name + one-sentence description
// that matches the page's own positioning (no invented claims).
const pageServices: Record<string, { name: string; description: string }> = {
  "/construction-management-software": {
    name: "Construction Management Software",
    description:
      "AI-native construction management software unifying scheduling, cost control, document workflows, and predictive project controls for construction teams.",
  },
  "/ai-construction-management": {
    name: "AI Construction Management",
    description:
      "AI-powered construction management with predictive delay detection, intelligent document processing, and automated coordination workflows.",
  },
  "/best-ai-construction-software": {
    name: "Best AI Construction Software",
    description:
      "Space AI is an AI construction platform combining scheduling, documents, cost tracking, and predictive analytics in one system for project delivery teams.",
  },
  "/ai-project-management-tools": {
    name: "AI Project Management Tools",
    description:
      "AI project management tools for construction that surface risk early, automate routine coordination, and keep project data connected in one place.",
  },
  "/construction-project-management-system": {
    name: "Construction Project Management System",
    description:
      "A connected construction project management system for scheduling, RFIs, documents, budget tracking, and AI-assisted project reporting.",
  },
  "/project-management-software": {
    name: "Project Management Software",
    description:
      "Project management software for construction teams with AI-assisted planning, task coordination, document control, and live project status.",
  },
  "/project-scheduling-software": {
    name: "Construction Project Scheduling Software",
    description:
      "Construction scheduling software with AI-assisted planning, dependency tracking, and early warning signals for schedule slippage.",
  },
  "/construction-cost-management-software": {
    name: "Construction Cost Management Software",
    description:
      "Construction cost management software for budget tracking, cost reporting, and forward-looking project controls across the delivery lifecycle.",
  },
  "/construction-document-management-software": {
    name: "Construction Document Management Software",
    description:
      "Construction document management software with structured storage, fast retrieval, version control, and connected project knowledge.",
  },
  "/construction-rfi-management-software": {
    name: "Construction RFI Management Software",
    description:
      "Construction RFI management software that centralizes requests, routes approvals, and tracks response status to keep coordination moving.",
  },
  "/construction-punch-list-management-software": {
    name: "Construction Punch List Management Software",
    description:
      "Construction punch list software for creating, assigning, and closing out completion items with clear ownership and audit trails.",
  },
  "/free-construction-management-software": {
    name: "Free Construction Management Software",
    description:
      "A free tier of Space AI construction management software for teams evaluating AI-assisted scheduling, documents, and project workflows.",
  },
  "/construction-management-software-small-business": {
    name: "Construction Management Software for Small Business",
    description:
      "Construction management software sized for small contractors, with fast onboarding, connected project data, and AI-assisted daily workflows.",
  },
  "/predictive-analytics-construction": {
    name: "Predictive Analytics for Construction",
    description:
      "Predictive analytics for construction projects that forecast schedule risk, cost pressure, and coordination bottlenecks from project data.",
  },
  "/commercial-construction-software": {
    name: "Commercial Construction Software",
    description:
      "Commercial construction software for managing schedules, documents, subcontractor coordination, and project finances across commercial builds.",
  },
  "/construction-bidding-software": {
    name: "Construction Bidding Software",
    description:
      "Construction bidding software for organizing bid packages, evaluating proposals, and keeping procurement decisions connected to project data.",
  },
  "/construction-estimation-software": {
    name: "Construction Estimation Software",
    description:
      "Construction estimation software for preparing cost estimates, tracking assumptions, and carrying estimate data into project controls.",
  },
  "/construction-safety-management-software": {
    name: "Construction Safety Management Software",
    description:
      "Construction safety management software for inspections, observations, corrective actions, and auditable safety records on site.",
  },
  "/construction-software-for-general-contractors": {
    name: "Construction Software for General Contractors",
    description:
      "Construction software for general contractors covering scheduling, documents, subcontractor coordination, and AI-assisted project oversight.",
  },
  "/mobile-construction-management-app": {
    name: "Mobile Construction Management App",
    description:
      "A mobile construction management app for field teams to capture progress, complete forms, and access project information on site.",
  },
  "/subcontractor-management-software-construction": {
    name: "Subcontractor Management Software",
    description:
      "Subcontractor management software for coordinating trades, tracking commitments, and keeping subcontractor documentation in one place.",
  },
  "/residential-construction-software": {
    name: "Residential Construction Software",
    description:
      "Residential construction software for home builders and remodelers managing schedules, selections, documents, and project communication.",
  },
  "/enterprise": {
    name: "Enterprise Construction Management Platform",
    description:
      "An enterprise construction management platform with connected project data, governance controls, and AI-assisted reporting for large organizations.",
  },
  "/platform": {
    name: "Construction Intelligence Platform",
    description:
      "A construction intelligence platform that turns project data into early warnings, decision support, and measurable delivery outcomes.",
  },
  "/construction-software-demo": {
    name: "Construction Software Demo",
    description:
      "A guided construction software demonstration showing Space AI scheduling, document, RFI, and analytics workflows on real project scenarios.",
  },
  "/alternatives/procore-alternative": {
    name: "Procore Alternative",
    description:
      "An AI-native alternative to Procore for teams that want predictive scheduling, intelligent documents, and connected project data with faster onboarding.",
  },
  "/alternatives/asite-alternative": {
    name: "Asite Alternative",
    description:
      "An AI-native alternative to Asite combining common data environment workflows with construction intelligence and predictive project controls.",
  },
};

export default function GlobalServiceSchema() {
  const pathname = usePathname();
  if (!pathname) return null;

  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const service = pageServices[normalized];
  if (!service) return null;

  return (
    <ServiceJsonLd
      serviceName={service.name}
      description={service.description}
      areaServed={["Worldwide"]}
    />
  );
}
