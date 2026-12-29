import type { Metadata } from "next";
import Link from "next/link";
import { ArticleSchema, FAQSchema } from "@/components/SEOSchemas";
import PageLastUpdated from "@/components/PageLastUpdated";

export const metadata: Metadata = {
  title: "Construction Data Intelligence and Analytics Hub | Space AI",
  description:
    "A hub on construction data intelligence: how project data becomes predictive insight, what good construction analytics covers, and guides for scheduling, cost and reporting.",
  keywords: [
    "construction data intelligence",
    "construction analytics software",
    "construction business intelligence",
    "project controls analytics",
    "construction predictive analytics",
    "construction reporting software",
  ],
  alternates: {
    canonical: "https://pmspace.ai/resources/construction-data-intelligence/",
  },
  openGraph: {
    title: "Construction Data Intelligence and Analytics Hub | Space AI",
    description:
      "How construction project data becomes predictive insight — capabilities, evaluation criteria and related guides.",
    url: "https://pmspace.ai/resources/construction-data-intelligence/",
    type: "article",
  },
};

const faqs = [
  {
    question: "What is construction data intelligence?",
    answer:
      "Construction data intelligence is the practice of turning project data — schedule progress, costs, documents, field reports and resource usage — into decisions. It spans descriptive reporting (what happened), diagnostics (why), prediction (what is likely to happen) and prescription (what to do about it).",
  },
  {
    question: "How is data intelligence different from standard reporting?",
    answer:
      "Standard reporting tells you what was recorded, usually after the fact. Data intelligence connects data across systems so trends, variances and risks surface earlier — for example flagging that a slipping activity pattern historically preceded delays on similar work packages.",
  },
  {
    question: "What data does construction analytics need?",
    answer:
      "At minimum: schedule data, cost and commitment data, document and RFI status, field progress captures, and resource assignments. Quality matters more than volume — inconsistent coding, stale updates and duplicate records degrade every downstream prediction.",
  },
  {
    question: "Which KPIs should a construction analytics platform track?",
    answer:
      "Common ones include schedule variance and cost variance, RFI and submittal turnaround times, change order exposure, forecast accuracy at completion, productivity per work package, and safety observations closed. Choose KPIs tied to decisions you actually make.",
  },
  {
    question: "Is predictive analytics reliable on construction projects?",
    answer:
      "Predictions are estimates with uncertainty, not guarantees. Their usefulness depends on data quality, how similar past projects are to current ones, and whether your team reviews outputs against domain knowledge before acting. Treat them as earlier warning signals.",
  },
];

const capabilities = [
  {
    title: "Descriptive",
    detail:
      "Dashboards and reports on cost, schedule, documents and field status — the baseline every team needs.",
  },
  {
    title: "Diagnostic",
    detail:
      "Variance analysis that explains why a number moved: which work packages, which trades, which documents.",
  },
  {
    title: "Predictive",
    detail:
      "Delay risk, cost-at-completion estimates and RFI backlog trends derived from historical and live project data.",
  },
  {
    title: "Prescriptive",
    detail:
      "Recommended next actions — resequencing, resource shifts, escalation — with the reasoning shown.",
  },
];

const evaluation = [
  {
    title: "Data connectivity",
    detail:
      "Can it ingest from scheduling, cost, ERP and field systems without manual exports every week?",
  },
  {
    title: "Freshness",
    detail:
      "Analytics on month-old data is reporting, not intelligence. Check update cadence end to end.",
  },
  {
    title: "Traceability",
    detail:
      "Every figure should drill back to source records — no orphaned numbers on executive dashboards.",
  },
  {
    title: "Prediction transparency",
    detail:
      "Models should show the drivers behind a risk score. Black-box predictions rarely get acted on.",
  },
  {
    title: "Role-based views",
    detail:
      "Executives, project controls and site teams need different views of the same underlying data.",
  },
  {
    title: "Export and ownership",
    detail:
      "Your data should be exportable in open formats — during the contract and when you leave it.",
  },
];

const resources = [
  {
    title: "Construction analytics software tool",
    href: "/tools/construction-analytics-software/",
    description:
      "Interactive tool page covering analytics capabilities for construction project teams.",
  },
  {
    title: "Predictive analytics in construction",
    href: "/predictive-analytics-construction/",
    description:
      "How predictive models are applied to schedule and cost risk on real projects.",
  },
  {
    title: "Intelligent scheduling module",
    href: "/core/intelligent-scheduling/",
    description:
      "AI-assisted planning and delay prediction as part of the platform.",
  },
  {
    title: "State of Construction AI 2026",
    href: "/research/construction-ai-2026/",
    description:
      "Published research on where AI is actually being applied in construction today.",
  },
];

export default function ConstructionDataIntelligencePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <ArticleSchema
        headline="Construction Data Intelligence and Analytics Hub"
        description="Hub on construction data intelligence and analytics, covering project data platforms, reporting, and AI-driven insights for construction teams."
        datePublished="2026-04-30"
        url="https://pmspace.ai/resources/construction-data-intelligence/"
      />
      <FAQSchema faqs={faqs} />
      <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <p className="mb-4 text-sm uppercase tracking-[0.24em] text-cyan-300/80">
          Resources · Knowledge Hub
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Construction Data Intelligence and Analytics
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          Construction projects produce enormous volumes of data — schedules,
          costs, documents, field reports. This hub covers how that data turns
          into decisions: from basic dashboards to prediction, and what to
          demand when evaluating an analytics platform.
        </p>

        {/* Maturity model */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">
            The four levels of construction analytics
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {capabilities.map((item, i) => (
              <section
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <span className="text-sm text-cyan-300">Level {i + 1}</span>
                <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-white/70">{item.detail}</p>
              </section>
            ))}
          </div>
          <p className="mt-5 text-sm text-white/60">
            Most teams are still climbing from level 1 to level 2. Buying a
            level-4 platform without level-1 data discipline is how analytics
            projects fail.
          </p>
        </section>

        {/* Evaluation */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">What to demand from a platform</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {evaluation.map((item) => (
              <section
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-white/70">{item.detail}</p>
              </section>
            ))}
          </div>
        </section>

        {/* Related */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">Related tools and research</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {resources.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-cyan-400/40"
              >
                <h3 className="text-lg font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm text-white/70">{r.description}</p>
                <span className="mt-3 inline-block text-sm text-cyan-300">
                  Read more →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 p-8">
          <h2 className="text-2xl font-semibold">
            See project intelligence on your data
          </h2>
          <p className="mt-4 text-white/70 max-w-2xl">
            A demo walks through dashboards, variance analysis and risk
            prediction using realistic construction scenarios.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Link href="/construction-software-demo/" className="text-cyan-200 hover:text-cyan-100">
              Book a demo →
            </Link>
            <Link href="/features/" className="text-cyan-200 hover:text-cyan-100">
              Features and capability matrix →
            </Link>
          </div>
        </section>

        <PageLastUpdated />
      </div>
    </main>
  );
}
