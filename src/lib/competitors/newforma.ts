// src/lib/competitors/newforma.ts
// TASK 5: Competitor dossier — Newforma
// PDF task 44: Create or improve Newforma comparisons
import { Dossier } from "../competitorTypes";

const newforma: Dossier = {
  slug: "newforma",
  name: "Newforma",
  category: "general-pm",
  positioning:
    "Project information management for architects and engineers. Strong email, RFI and submittal tracking, but a desktop-era product with limited cloud, mobile and AI capability.",
  targetAudience: [
    "Architecture and engineering firms",
    "Design practices managing RFIs and submittals",
    "Consultants coordinating with contractors",
    "Mid-size AEC practices on Windows-centric networks",
  ],
  pricing: {
    model: "Per-user perpetual or subscription licence",
    startingPrice: "Custom quote (typically $40–80/user/month)",
    enterpriseCost: "$60,000+ annually for larger practices",
    freeOption: "No free tier",
    contract: "Annual or multi-year agreements",
  },
  featureRatings: [
    { name: "RFI & Submittal Tracking", rating: 4 },
    { name: "Email Filing", rating: 4 },
    { name: "Cloud & Mobile", rating: 2 },
    { name: "AI / Automation", rating: 0 },
    { name: "Cost Management", rating: 1 },
    { name: "Scheduling", rating: 1 },
    { name: "Ease of Use", rating: 2 },
    { name: "Value for Money", rating: 2 },
  ],
  strengths: [
    "Purpose-built for design-practice information management",
    "Solid RFI, submittal and action-item tracking",
    "Strong email auto-filing into project records",
    "Familiar to long-standing AEC design customers",
    "Reasonable entry pricing for small firms",
  ],
  weaknesses: [
    "Desktop and server-centric deployment model",
    "No AI document intelligence or extraction",
    "Weak mobile experience for field teams",
    "Limited scheduling, cost and project controls",
    "Reporting is basic and largely manual",
  ],
  bestFor: [
    "Architecture and engineering practices",
    "Teams whose core need is RFI and submittal tracking",
    "Organisations with heavy email-based coordination",
    "Windows-based design firm environments",
  ],
  notIdealFor: [
    "General contractors needing full project controls",
    "Teams wanting AI-assisted document review",
    "Firms requiring strong mobile field capability",
    "Organisations needing cost and schedule integration",
  ],
  commonComplaints: [
    "Feels dated compared with cloud-native tools",
    "Deployment and upgrades are operationally heavy",
    "No AI or automation features",
    "Mobile app is limited",
    "Reporting needs manual work",
  ],
  migrationNotes: [
    "Export RFIs, submittals and action items to CSV",
    "Email archives migrate as PST or MSG files",
    "Plan 3–6 weeks for a clean information handover",
    "Map custom fields before export to avoid data loss",
  ],
  keywordCount: 22,
  summedVolume: 1650,
  hasPage: true,
  pagePath: "/alternatives/newforma-alternative",
  recommendedFormats: ["singular-alternative", "plural-alternatives", "vs"],
};

export default newforma;
