import type { Metadata } from "next";
import Link from "next/link";
import { FAQSchema } from "@/components/SEOSchemas";
import PageLastUpdated from "@/components/PageLastUpdated";

export const metadata: Metadata = {
  title: "Competitor Citation and Content Gap Dashboard | Space AI",
  description:
    "The framework Space AI uses to track who AI systems cite for construction software questions, where competitor content outranks ours, and which gaps to close first.",
  keywords: [
    "AI citation tracking",
    "competitor content gap analysis",
    "AI search citation dashboard",
    "construction software content gaps",
    "LLM citation monitoring",
    "AI visibility competitive analysis",
  ],
  alternates: {
    canonical: "https://pmspace.ai/reports/competitor-citations/",
  },
  openGraph: {
    title: "Competitor Citation and Content Gap Dashboard | Space AI",
    description:
      "How citation share and content gaps are tracked across AI platforms for construction software queries.",
    url: "https://pmspace.ai/reports/competitor-citations/",
    type: "article",
  },
};

const faqs = [
  {
    question: "What does this citation dashboard track?",
    answer:
      "For each buyer prompt in the test suite, it records which domains AI systems cite as sources, how often competitors are mentioned relative to Space AI, and which content formats (guides, comparisons, research) win citations in each category.",
  },
  {
    question: "Why do citations matter for AI visibility?",
    answer:
      "AI answers frequently quote or link their sources. If competitors own the cited sources for a category, they shape the answer even when your product is mentioned. Winning citations means publishing the pages that AI systems treat as authoritative for that question.",
  },
  {
    question: "How are content gaps identified?",
    answer:
      "Each prompt category is mapped to the content that would need to exist for Space AI to be a natural citation: the topic, format, depth and evidence. Gaps are ranked by how often they appear in answers and how far behind the cited competitor content is.",
  },
  {
    question: "Are results published on this page?",
    answer:
      "Not yet. The measurement framework is finalised and the underlying test suite is defined. Measured citation data will be added here once a complete run cycle has been executed — estimated or illustrative figures will not be published.",
  },
  {
    question: "How often is citation data updated?",
    answer:
      "The underlying prompt runs happen weekly; citation and gap analysis is summarised monthly alongside the AI visibility scorecard so actions stay tied to the same reporting cycle.",
  },
];

const tracked = [
  {
    title: "Citation share by prompt",
    detail:
      "Which domains appear as sources in each answer, and how often pmspace.ai appears among them.",
  },
  {
    title: "Competitor mention share",
    detail:
      "Relative frequency of each competitor's mentions across the eight buyer-prompt categories.",
  },
  {
    title: "Winning content formats",
    detail:
      "Whether guides, comparison tables, research papers or documentation win citations in each category.",
  },
  {
    title: "Third-party source dominance",
    detail:
      "Which independent sites (directories, publications, review platforms) AI systems lean on when they do not cite vendors directly.",
  },
];

const gapProcess = [
  {
    step: "1",
    title: "Map prompts to required content",
    detail:
      "Each of the 80 buyer prompts is mapped to the content that would make Space AI a natural source for that question.",
  },
  {
    step: "2",
    title: "Compare against what AI cites today",
    detail:
      "Record the actual cited pages per category — competitor and third-party — and their apparent depth and evidence.",
  },
  {
    step: "3",
    title: "Rank gaps by impact",
    detail:
      "Prioritise categories where citation share is lowest and prompt volume is highest.",
  },
  {
    step: "4",
    title: "Publish, then re-measure",
    detail:
      "Close the gap with real content, then re-run the suite to confirm whether citation behaviour changed.",
  },
];

export default function CompetitorCitationsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <FAQSchema faqs={faqs} />
      <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <p className="mb-4 text-sm uppercase tracking-[0.24em] text-cyan-300/80">
          Reports · Measurement
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Competitor Citation and Content Gap Dashboard
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          AI answers do not only mention products — they cite sources. This
          dashboard framework tracks which pages win those citations across the
          buyer-prompt categories, where competitor content is ahead, and which
          gaps to close first.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-white/80">
            80 prompts
          </span>
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-white/80">
            8 categories
          </span>
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-white/80">
            Weekly runs
          </span>
          <span className="rounded-full bg-amber-400/15 px-4 py-1.5 text-amber-200">
            Measurement cycle in progress
          </span>
        </div>

        <section className="mt-10 rounded-3xl border border-amber-400/30 bg-amber-400/10 p-7">
          <h2 className="text-xl font-semibold text-amber-200">Data status</h2>
          <p className="mt-3 text-sm leading-7 text-white/75">
            The tracking framework below is finalised. Measured citation tables
            will appear on this page once a complete run cycle has been
            executed and verified — no illustrative or estimated figures are
            published here.
          </p>
        </section>

        {/* What's tracked */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">What is tracked</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {tracked.map((item) => (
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

        {/* Gap process */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">How gaps are closed</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {gapProcess.map((item) => (
              <section
                key={item.step}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <span className="text-sm text-cyan-300">Step {item.step}</span>
                <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-white/70">{item.detail}</p>
              </section>
            ))}
          </div>
        </section>

        {/* Honesty note */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold">How to read this dashboard</h2>
          <ul className="mt-5 space-y-3 text-white/75 text-sm">
            <li>
              Every published figure will trace back to a recorded run in the
              buyer prompt test suite.
            </li>
            <li>
              Citation share describes what AI systems cited on the test dates —
              it is a measurement, not a guarantee of future behaviour.
            </li>
            <li>
              Content gaps describe missing coverage, not a promise that
              publishing a page will earn a citation.
            </li>
          </ul>
          <div className="mt-6 flex flex-col gap-3">
            <Link href="/research/ai-visibility-baseline/" className="text-cyan-200 hover:text-cyan-100">
              Buyer prompt test suite and methodology →
            </Link>
            <Link href="/reports/monthly-ai-visibility-scorecard/" className="text-cyan-200 hover:text-cyan-100">
              Monthly AI visibility scorecard →
            </Link>
          </div>
        </section>

        <PageLastUpdated />
      </div>
    </main>
  );
}
