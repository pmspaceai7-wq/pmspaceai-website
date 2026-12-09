// src/lib/competitors/synchro.ts
// TASK 5: Competitor dossier — Bentley SYNCHRO
// PDF task 43: Create or improve Bentley SYNCHRO comparisons
import { Dossier } from "../competitorTypes";

const synchro: Dossier = {
  slug: "synchro",
  name: "Bentley SYNCHRO",
  category: "general-pm",
  positioning:
    "4D construction scheduling and digital twin platform from Bentley. Excellent for visual planning on complex infrastructure, but specialist, expensive and not a full project management system.",
  targetAudience: [
    "Infrastructure and heavy civil contractors",
    "4D planning and scheduling teams",
    "Bentley-connected engineering organisations",
    "Large programmes needing visual schedule coordination",
  ],
  pricing: {
    model: "Per-user subscription with enterprise tiers",
    startingPrice: "Custom quote (typically $150+/user/month)",
    enterpriseCost: "$80,000+ annually on major programmes",
    freeOption: "No free tier",
    contract: "Annual enterprise agreements",
  },
  featureRatings: [
    { name: "4D Scheduling", rating: 5 },
    { name: "Visual Planning", rating: 5 },
    { name: "BIM Integration", rating: 5 },
    { name: "Document Management", rating: 2 },
    { name: "Cost Management", rating: 2 },
    { name: "AI / Automation", rating: 1 },
    { name: "Ease of Use", rating: 2 },
    { name: "Value for Money", rating: 2 },
  ],
  strengths: [
    "Best-in-class 4D schedule visualisation",
    "Deep integration with Bentley and IFC/OpenBIM models",
    "Strong for complex infrastructure sequencing",
    "Digital twin and asset handover capability",
    "Proven on large capital programmes",
  ],
  weaknesses: [
    "Specialist tool — requires trained planners",
    "Not a complete project management or cost system",
    "High licence and implementation cost",
    "Limited document control and RFI workflows",
    "Minimal AI-driven insight or automation",
  ],
  bestFor: [
    "Infrastructure contractors with dedicated planners",
    "Teams needing 4D schedule/model coordination",
    "Bentley and OpenBIM standardised organisations",
    "Large programmes with complex sequencing risk",
  ],
  notIdealFor: [
    "Small and mid-sized contractors",
    "Teams wanting documents, cost and schedule together",
    "Organisations needing simple Gantt scheduling",
    "Firms looking for AI-assisted planning",
  ],
  commonComplaints: [
    "Steep learning curve for project teams",
    "Too expensive for mid-market contractors",
    "Does not replace a full PMIS",
    "Schedule updates take specialist effort",
    "Limited field and mobile workflows",
  ],
  migrationNotes: [
    "Export schedules in XER, MPX or CSV formats",
    "Link models via IFC for continued coordination",
    "Plan 4–8 weeks to rebuild baseline programmes",
    "Retain activity codes for historical reporting",
  ],
  keywordCount: 18,
  summedVolume: 1350,
  hasPage: true,
  pagePath: "/alternatives/synchro-alternative",
  recommendedFormats: ["singular-alternative", "plural-alternatives", "vs"],
};

export default synchro;
