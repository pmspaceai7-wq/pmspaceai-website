// src/lib/competitors/aconex.ts
// TASK 5: Competitor dossier — Oracle Aconex
// PDF task 41: Create or improve Oracle Aconex comparisons
import { Dossier } from "../competitorTypes";

const aconex: Dossier = {
  slug: "aconex",
  name: "Oracle Aconex",
  category: "enterprise-erp",
  positioning:
    "Enterprise document and project information management (CDE) from Oracle. Strong controlled-document workflows for large capital projects, but heavyweight, expensive and slow to deploy.",
  targetAudience: [
    "Large infrastructure and capital project owners",
    "Engineering, procurement and construction (EPC) contractors",
    "Government and regulated-industry project teams",
    "Organizations requiring formal document control and audit trails",
  ],
  pricing: {
    model: "Per-project or per-user enterprise licensing",
    startingPrice: "Custom quote (typically $25,000+/year)",
    enterpriseCost: "$100,000+ annually on large programmes",
    freeOption: "No free tier",
    contract: "Multi-year enterprise agreements",
  },
  featureRatings: [
    { name: "Document Control", rating: 5 },
    { name: "Audit & Compliance", rating: 5 },
    { name: "Enterprise Scale", rating: 5 },
    { name: "Ease of Use", rating: 2 },
    { name: "AI / Automation", rating: 1 },
    { name: "Scheduling", rating: 2 },
    { name: "Cost Management", rating: 2 },
    { name: "Value for Money", rating: 1 },
  ],
  strengths: [
    "Rigorous controlled-document and revision workflows",
    "Strong audit trail for regulated and public-sector projects",
    "Scales to very large, multi-party programmes",
    "Mature web and mobile access for field review",
    "Backed by Oracle enterprise support",
  ],
  weaknesses: [
    "Long, consultant-led implementation cycles",
    "High total cost of ownership with per-project fees",
    "Interface feels dated compared with modern platforms",
    "No meaningful AI or document intelligence",
    "Configuration changes require vendor involvement",
  ],
  bestFor: [
    "Owners and EPCs on regulated capital programmes",
    "Teams whose priority is formal document control",
    "Organisations with an existing Oracle relationship",
    "Projects with strict legal and compliance requirements",
  ],
  notIdealFor: [
    "Small and mid-sized contractors",
    "Teams wanting AI-assisted document review",
    "Firms needing cost, schedule and documents in one system",
    "Organisations wanting fast self-serve onboarding",
  ],
  commonComplaints: [
    "Slow to configure and change workflows",
    "Cost escalates with per-project licensing",
    "Document search is slow across large projects",
    "No AI extraction from drawings or specifications",
    "Reporting requires manual assembly",
  ],
  migrationNotes: [
    "Export controlled documents with full revision history",
    "Transmittals and correspondence exportable to CSV/PDF",
    "Plan a 4–8 week data migration for active projects",
    "Retain audit trails for legal and compliance retention",
  ],
  keywordCount: 40,
  summedVolume: 3600,
  hasPage: true,
  pagePath: "/alternatives/aconex-alternative",
  recommendedFormats: ["singular-alternative", "plural-alternatives", "vs"],
};

export default aconex;
