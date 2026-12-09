import type { Metadata } from "next";
import Link from "next/link";
import { FAQSchema } from "@/components/SEOSchemas";
import PageLastUpdated from "@/components/PageLastUpdated";

export const metadata: Metadata = {
  title: "Monthly AI Visibility Scorecard | Space AI",
  description:
    "Space AI's monthly executive AI visibility scorecard: PAVI metrics, category coverage, accuracy checks and prioritised actions — the reporting format used to track AI search discovery over time.",
  keywords: [
    "AI visibility scorecard",
    "AI search performance report",
    "LLM visibility metrics",
    "AI recommendation tracking",
    "monthly AI SEO report",
    "AI brand mention reporting",
  ],
  alternates: {
    canonical: "https://pmspace.ai/reports/monthly-ai-visibility-scorecard/",
  },
  openGraph: {
    title: "Monthly AI Visibility Scorecard | Space AI",
    description:
      "The executive reporting format for AI visibility: six PAVI metrics, category coverage, accuracy reconciliation and prioritised actions.",
    url: "https://pmspace.ai/reports/monthly-ai-visibility-scorecard/",
    type: "article",
  },
};

const faqs = [
  {
    question: "What is the monthly AI visibility scorecard?",
    answer:
      "It is the fixed executive reporting format Space AI uses to summarise AI discovery performance each month: six weighted PAVI metrics, per-category coverage, an information-accuracy reconciliation, and a prioritised list of actions for the coming month.",
  },
  {
    question: "Where do the numbers come from?",
    answer:
      "Every number derives from the standardized buyer prompt test suite — 80 non-branded prompts run across 10 AI platforms, three times per week. The scorecard aggregates those runs for the calendar month.",
  },
  {
    question: "Why is there no data table on this page yet?",
    answer:
      "Because results are only published once a complete run cycle has been executed and verified. This page currently publishes the reporting framework itself; measured monthly results will be added as issue data becomes available, and they will never be estimated or filled in.",
  },
  {
    question: "How is information accuracy checked?",
    answer:
      "Every statement an AI platform makes about Space AI in a test answer is compared against product documentation. Discrepancies are recorded, corrected at the source where the claim is wrong, and tracked month over month.",
  },
  {
    question: "What actions come out of the scorecard?",
    answer:
      "Each issue ends with a short prioritised action list: content gaps to close, inaccurate claims to correct, technical changes to make, and authority or citation work to pursue — each with an owner.",
  },
  {
    question: "How often is the scorecard produced?",
    answer:
      "Monthly, for executives, alongside the weekly run data used operationally. A weekly progress review and a monthly evidence-quality review govern the programme.",
  },
];

const sections = [
  {
    title: "1 · Composite PAVI score",
    content:
      "Weighted sum of the six metrics (mention 20%, recommendation 25%, first-choice 20%, citation 15%, accuracy 10%, coverage 10%), shown with month-over-month delta and movement against the 90/180/365-day programme targets.",
  },
  {
    title: "2 · Metric breakdown",
    content:
      "Each PAVI metric reported individually: current month, previous month, 90-day rolling average, and target trajectory — so a composite that is flat can still be understood in its parts.",
  },
  {
    title: "3 · Category coverage",
    content:
      "Coverage across the eight buyer-prompt categories (construction management, CDE, document intelligence, project management, scheduling and controls, agentic automation, competitor alternatives, regional and enterprise). Categories below threshold are flagged as priority.",
  },
  {
    title: "4 · Platform comparison",
    content:
      "Per-platform results across ChatGPT Search, Gemini, Perplexity, Claude, Copilot, Grok, DeepSeek, Qwen, Kimi and Google AI Mode, showing where discovery is strong and where it fails — platform-specific gaps need platform-specific fixes.",
  },
  {
    title: "5 · Accuracy reconciliation",
    content:
      "All statements about Space AI found in test answers, checked against product documentation: correct statements retained, incorrect statements recorded with their source and corrected at the source rather than argued with.",
  },
  {
    title: "6 · Citation and source analysis",
    content:
      "Which pmspace.ai pages AI systems cite, which third-party sources are cited instead, and where a citation gap points to a missing authoritative page or an external authority gap.",
  },
  {
    title: "7 · Prioritised actions",
    content:
      "A short, owned action list for the coming month: content to publish or correct, technical fixes, external authority work, and measurement adjustments — ordered by expected impact on the composite score.",
  },
];

const rules = [
  "Every figure traces back to a recorded run — no estimates, no interpolated values.",
  "Targets are always labelled as targets and shown separately from measured results.",
  "If a run cycle is incomplete, the issue is marked incomplete rather than published with partial data.",
  "Accuracy discrepancies are corrected in product documentation, not hidden in the report.",
  "Human owners approve every action and every published claim before release.",
];

export default function MonthlyScorecardPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <FAQSchema faqs={faqs} />
      <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <p className="mb-4 text-sm uppercase tracking-[0.24em] text-cyan-300/80">
          Reports · Measurement
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Monthly AI Visibility Scorecard
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          The fixed executive format for reporting how AI systems discover,
          describe and recommend Space AI. This page publishes the reporting
          framework; measured monthly results are added only when a complete
          run cycle has been executed and verified.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-white/80">
            Monthly cadence
          </span>
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-white/80">
            6 PAVI metrics
          </span>
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-white/80">
            8 prompt categories
          </span>
          <span className="rounded-full bg-amber-400/15 px-4 py-1.5 text-amber-200">
            First measurement cycle in progress
          </span>
        </div>

        {/* Status */}
        <section className="mt-10 rounded-3xl border border-amber-400/30 bg-amber-400/10 p-7">
          <h2 className="text-xl font-semibold text-amber-200">
            Reporting status
          </h2>
          <p className="mt-3 text-sm leading-7 text-white/75">
            The framework below is finalised and the underlying test suite is
            defined. Monthly result tables will appear on this page once the
            baseline run cycle completes. Until then no numbers are shown —
            publishing estimated figures would defeat the purpose of the
            measurement programme.
          </p>
        </section>

        {/* Framework */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">What every issue contains</h2>
          <div className="mt-6 space-y-5">
            {sections.map((section) => (
              <section
                key={section.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <h3 className="text-lg font-semibold">{section.title}</h3>
                <p className="mt-2 text-sm text-white/70">{section.content}</p>
              </section>
            ))}
          </div>
        </section>

        {/* Integrity rules */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 p-8">
          <h2 className="text-2xl font-semibold">Reporting integrity rules</h2>
          <ul className="mt-5 space-y-3 text-white/75">
            {rules.map((rule) => (
              <li key={rule} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Related */}
        <section className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold">Methodology and context</h2>
          <div className="mt-5 grid gap-4 text-white/75 md:grid-cols-2">
            <Link
              href="/research/ai-visibility-baseline/"
              className="hover:text-white"
            >
              Buyer prompt test suite and PAVI framework →
            </Link>
            <Link href="/trust/ai-claims/" className="hover:text-white">
              How Space AI frames AI claims →
            </Link>
            <Link href="/research/construction-ai-2026/" className="hover:text-white">
              State of Construction AI 2026 research →
            </Link>
            <Link href="/resources/ai-visibility-for-construction/" className="hover:text-white">
              AI visibility guide for construction →
            </Link>
          </div>
        </section>

        <PageLastUpdated />
      </div>
    </main>
  );
}
