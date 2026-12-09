// src/lib/competitors/kahua.ts
// TASK 5: Competitor dossier — Kahua
// PDF task 45: Create or improve InEight and Kahua comparisons
import { Dossier } from "../competitorTypes";

const kahua: Dossier = {
  slug: "kahua",
  name: "Kahua",
  category: "general-pm",
  positioning:
    "Capital programme and project management platform for owners and programme managers. Strong for multi-project governance and cost, but limited AI and a smaller ecosystem than the majors.",
  targetAudience: [
    "Owners and programme management offices",
    "Construction managers running multi-project portfolios",
    "Government and institutional capital programmes",
    "Teams needing cost and change governance",
  ],
  pricing: {
    model: "Per-user subscription with enterprise tiers",
    startingPrice: "Custom quote (typically $80+/user/month)",
    enterpriseCost: "$50,000+ annually for enterprise deployment",
    freeOption: "No free tier",
    contract: "Annual or multi-year agreements",
  },
  featureRatings: [
    { name: "Portfolio Governance", rating: 4 },
    { name: "Cost & Change Control", rating: 4 },
    { name: "Document Management", rating: 4 },
    { name: "Ease of Use", rating: 3 },
    { name: "AI / Automation", rating: 1 },
    { name: "Ecosystem & Integrations", rating: 2 },
    { name: "Scheduling", rating: 3 },
    { name: "Value for Money", rating: 3 },
  ],
  strengths: [
    "Good multi-project and programme visibility",
    "Solid cost, change and contract workflows",
    "Configurable for owner-side governance",
    "Cleaner interface than legacy enterprise tools",
    "Reasonable value for mid-size programmes",
  ],
  weaknesses: [
    "Limited AI and automation capability",
    "Smaller integration and partner ecosystem",
    "Fewer out-of-the-box templates than larger vendors",
    "Reporting needs configuration effort",
    "Limited field and mobile tooling",
  ],
  bestFor: [
    "Owners and programme management offices",
    "Organisations running many concurrent projects",
    "Teams prioritising cost and change governance",
    "Public-sector capital programmes",
  ],
  notIdealFor: [
    "Contractors needing deep field execution tools",
    "Teams wanting AI document intelligence",
    "Firms requiring a large integration ecosystem",
    "Design practices needing lightweight RFIs",
  ],
  commonComplaints: [
    "Fewer integrations than larger platforms",
    "No AI-driven insight or automation",
    "Template library is limited",
    "Reporting requires setup work",
    "Field mobile capability is basic",
  ],
  migrationNotes: [
    "Export cost, change and project data to CSV",
    "Documents transfer with metadata and revisions",
    "Plan 4–8 weeks for portfolio-level migration",
    "Map cost structures and approval hierarchies first",
  ],
  keywordCount: 15,
  summedVolume: 1100,
  hasPage: true,
  pagePath: "/alternatives/kahua-alternative",
  recommendedFormats: ["singular-alternative", "plural-alternatives", "vs"],
};

export default kahua;
