// src/lib/competitors/ineight.ts
// TASK 5: Competitor dossier — InEight
// PDF task 45: Create or improve InEight and Kahua comparisons
import { Dossier } from "../competitorTypes";

const ineight: Dossier = {
  slug: "ineight",
  name: "InEight",
  category: "general-pm",
  positioning:
    "Enterprise construction project controls and field platform, strong in cost, contracts and field data capture. Solid for large contractors, but heavy to configure and light on AI.",
  targetAudience: [
    "Mid-size to large general contractors",
    "Project controls and cost engineering teams",
    "Contract administration and commercial groups",
    "Organisations standardising cost and field workflows",
  ],
  pricing: {
    model: "Per-user subscription with module licensing",
    startingPrice: "Custom quote (typically $100+/user/month)",
    enterpriseCost: "$70,000+ annually for full modules",
    freeOption: "No free tier",
    contract: "Annual or multi-year agreements",
  },
  featureRatings: [
    { name: "Cost & Contract Controls", rating: 5 },
    { name: "Field Data Capture", rating: 4 },
    { name: "Document Management", rating: 4 },
    { name: "Scheduling", rating: 3 },
    { name: "AI / Automation", rating: 1 },
    { name: "Ease of Use", rating: 2 },
    { name: "Reporting & Analytics", rating: 3 },
    { name: "Value for Money", rating: 2 },
  ],
  strengths: [
    "Strong cost, contract and change management",
    "Good field data capture and daily reporting",
    "Configurable workflows for commercial teams",
    "Solid document control with formal workflows",
    "Proven with large, complex contractors",
  ],
  weaknesses: [
    "Configuration is consultant-dependent",
    "User interface lags modern cloud platforms",
    "Limited AI document intelligence or prediction",
    "Module licensing drives up total cost",
    "Reporting setup requires specialist effort",
  ],
  bestFor: [
    "Contractors with mature project controls functions",
    "Teams prioritising cost and contract management",
    "Organisations needing formal field reporting",
    "Firms replacing spreadsheets for change control",
  ],
  notIdealFor: [
    "Small contractors wanting fast onboarding",
    "Teams needing AI-assisted document review",
    "Firms wanting simple all-in-one usability",
    "Design practices needing lightweight RFIs",
  ],
  commonComplaints: [
    "Slow and expensive to configure",
    "Interface feels dated for daily users",
    "Module-based pricing gets costly",
    "No meaningful AI capabilities",
    "Reporting is hard to customise",
  ],
  migrationNotes: [
    "Export cost data, commitments and change orders to CSV",
    "Documents transfer with workflow state preserved",
    "Plan 6–10 weeks for a full commercial data migration",
    "Rebuild cost codes and structures before cutover",
  ],
  keywordCount: 20,
  summedVolume: 1500,
  hasPage: true,
  pagePath: "/alternatives/ineight-alternative",
  recommendedFormats: ["singular-alternative", "plural-alternatives", "vs"],
};

export default ineight;
