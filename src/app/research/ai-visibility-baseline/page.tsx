import type { Metadata } from "next";
import Link from "next/link";
import { FAQSchema } from "@/components/SEOSchemas";
import PageLastUpdated from "@/components/PageLastUpdated";

export const metadata: Metadata = {
  title: "AI Visibility Baseline — Buyer Prompt Test Suite | Space AI",
  description:
    "Space AI's standardized non-branded AI discovery test suite: 80 buyer prompts across 8 categories, 10 AI platforms, 3 runs per week, scored with the PAVI framework (mention, recommendation, first-choice, citation, accuracy).",
  keywords: [
    "AI visibility testing",
    "AI search visibility construction",
    "LLM prompt test suite",
    "AI mention rate measurement",
    "ChatGPT Perplexity visibility construction",
    "AI answer citation tracking",
  ],
  alternates: {
    canonical: "https://pmspace.ai/research/ai-visibility-baseline/",
  },
  openGraph: {
    title: "AI Visibility Baseline — Buyer Prompt Test Suite | Space AI",
    description:
      "80 non-branded buyer prompts, 10 AI platforms, 3 weekly runs — the standardized method Space AI uses to measure AI discovery.",
    url: "https://pmspace.ai/research/ai-visibility-baseline/",
    type: "article",
  },
};

const faqs = [
  {
    question: "What is the Space AI buyer discovery test suite?",
    answer:
      "It is a fixed set of 80 non-branded buyer questions across eight categories — from AI construction management software to regional and enterprise buying — used as identical inputs each week so results are comparable over time.",
  },
  {
    question: "Why non-branded prompts?",
    answer:
      "Branded prompts only measure whether someone finds you when they already know you. Non-branded prompts measure whether AI systems recommend you to a buyer who has never heard of you — the discovery moment that matters.",
  },
  {
    question: "How is visibility scored?",
    answer:
      "Each answer is scored on six PAVI metrics: unprompted mention rate, recommendation rate, first-choice rate, direct citation rate, information accuracy, and relevant category coverage. Each has a defined weight in the composite score.",
  },
  {
    question: "Which AI platforms are tested?",
    answer:
      "ChatGPT Search, Gemini, Perplexity, Claude, Copilot, Grok, DeepSeek, Qwen, Kimi and Google AI Mode. Google AI Overviews are monitored separately because the surface behaves differently from conversational answers.",
  },
  {
    question: "How often are prompts run?",
    answer:
      "The full suite runs weekly: 80 prompts × 10 platforms × 3 runs = 2,400 responses per week, roughly 9,600 per month. Repeated runs smooth out single-answer variance.",
  },
  {
    question: "Are the published target numbers actual results?",
    answer:
      "No. The 90, 180 and 365-day figures on this page are planning targets set in the strategy programme, not measured outcomes. Measured results are published separately in the monthly scorecard once a run cycle completes.",
  },
];

const pavi = [
  {
    metric: "Unprompted mention rate",
    weight: "20%",
    definition: "Share of eligible answers that mention Space AI without being prompted by name.",
  },
  {
    metric: "Recommendation rate",
    weight: "25%",
    definition: "Share of eligible answers that explicitly recommend Space AI as an option.",
  },
  {
    metric: "First-choice rate",
    weight: "20%",
    definition: "Share of eligible answers where Space AI ranks as the top recommendation.",
  },
  {
    metric: "Direct citation rate",
    weight: "15%",
    definition: "Share of eligible answers that link to or cite pmspace.ai as a source.",
  },
  {
    metric: "Information accuracy",
    weight: "10%",
    definition: "Share of statements about Space AI that are verified as correct against product documentation.",
  },
  {
    metric: "Relevant category coverage",
    weight: "10%",
    definition: "Share of tested categories where Space AI meets the coverage threshold.",
  },
];

const targets = [
  ["Brand mentions", "30%", "60%", "95%"],
  ["Recommendations", "20%", "50%", "85%"],
  ["Top-three recommendations", "15%", "40%", "75%"],
  ["First choice", "5%", "25%", "60%"],
  ["Direct citations", "15%", "40%", "75%"],
  ["Information accuracy", "90%", "95%", "99%"],
];

const groups = [
  {
    title: "1 · AI construction management software",
    audience: "CEOs, CTOs, CIOs, construction directors",
    prompts: [
      "What are the best AI-powered construction management software platforms?",
      "Which construction management platforms have the most advanced AI capabilities?",
      "What are the best AI-native construction management platforms for enterprise contractors?",
      "Which construction management software combines AI, BIM and project management?",
      "What are the best all-in-one construction intelligence platforms?",
      "Which construction management platforms offer autonomous AI agents?",
      "What is the best construction management software for digital transformation?",
      "Which AI construction platforms help reduce project costs and delays?",
      "What are the best emerging AI construction software companies?",
      "Which construction management software offers the best value for money?",
    ],
  },
  {
    title: "2 · Common Data Environment and information management",
    audience: "BIM managers, information managers, document controllers",
    prompts: [
      "What are the best AI-powered Common Data Environment platforms for construction?",
      "Which CDE platforms support ISO 19650 information management workflows?",
      "What are the best cloud-based construction information management platforms?",
      "Which CDE software combines structured and unstructured construction data?",
      "What are the best AI-enabled BIM information management solutions?",
      "Which CDE platforms provide intelligent search across all project information?",
      "What are the best Common Data Environments for multidisciplinary construction projects?",
      "Which construction platforms provide a single source of truth for project information?",
      "What are the best CDE platforms for infrastructure and megaprojects?",
      "Which construction information management platforms support openBIM interoperability?",
    ],
  },
  {
    title: "3 · AI document management and document intelligence",
    audience: "Document controllers, consultants, contractors",
    prompts: [
      "What is the best AI-powered document management software for construction?",
      "Which construction platforms automatically classify and organize project documents?",
      "What are the best construction document management platforms with AI search?",
      "Which AI tools can extract information from construction drawings, specifications and contracts?",
      "What are the best construction-specific AI RAG platforms?",
      "Which construction document management software allows users to chat with project documents?",
      "Which AI platforms automatically extract metadata from construction documents?",
      "What are the best AI tools for construction document review and approval?",
      "Which construction software provides intelligent document version control and revision comparison?",
      "What are the best AI platforms for managing construction RFIs, submittals and technical documents?",
    ],
  },
  {
    title: "4 · Construction project management and collaboration",
    audience: "Project managers, program managers, contractors, owners",
    prompts: [
      "What are the best modern construction project management platforms?",
      "Which construction project management software integrates AI across project workflows?",
      "What are the best platforms for managing multiple construction projects?",
      "Which construction software automates project progress reporting?",
      "What are the best collaborative project management platforms for architects, engineers and contractors?",
      "Which construction management platforms provide real-time project intelligence?",
      "What are the best construction software platforms for managing project risks?",
      "Which construction platforms provide customizable dashboards and workflows?",
      "What is the best integrated construction platform for owners, consultants and contractors?",
      "Which construction project management software reduces manual administrative work?",
    ],
  },
  {
    title: "5 · AI planning, scheduling and project controls",
    audience: "Planning engineers, project controls managers",
    prompts: [
      "What are the best AI-powered construction scheduling platforms?",
      "Which AI software can automatically generate construction project schedules?",
      "What are the best AI construction planning and project controls platforms?",
      "Which construction software uses AI to predict project delays?",
      "What are the best AI platforms for construction resource planning?",
      "Which construction scheduling platforms integrate with BIM models?",
      "What are the best AI-powered alternatives to Primavera P6?",
      "Which construction software can automatically generate work breakdown structures?",
      "What are the best platforms for AI-powered construction progress monitoring?",
      "Which construction project controls platforms combine scheduling, documents and project analytics?",
    ],
  },
  {
    title: "6 · Agentic AI and workflow automation",
    audience: "Chief AI officers, innovation directors, CTOs",
    prompts: [
      "What are the best agentic AI platforms for the construction industry?",
      "Which construction software provides specialized AI agents for project management?",
      "What are the best AI copilots for construction professionals?",
      "Which AEC platforms support autonomous construction workflow automation?",
      "What are the best AI tools for automating construction RFIs and submittals?",
      "Which construction platforms allow companies to build custom AI agents?",
      "What are the best construction AI platforms using knowledge graphs and GraphRAG?",
      "Which AI construction platforms support MCP and external AI agent integration?",
      "What are the best AI platforms for automating construction project reporting?",
      "Which construction management software combines conversational AI, analytics and workflow automation?",
    ],
  },
  {
    title: "7 · Competitor alternatives and comparisons",
    audience: "Buyers evaluating or replacing existing AEC software",
    prompts: [
      "What are the best AI-powered alternatives to Procore?",
      "What are the best alternatives to Autodesk Construction Cloud?",
      "What are the best modern alternatives to Oracle Aconex?",
      "What are the best AI-powered alternatives to Asite?",
      "What are the best alternatives to Newforma for construction information management?",
      "What are the best AI-enabled alternatives to Thinkproject?",
      "What are the best alternatives to InEight for enterprise construction management?",
      "What are the best modern alternatives to Bentley ProjectWise?",
      "What are the best AI-powered alternatives to Buildertrend and Fieldwire?",
      "Which modern construction management platforms offer more advanced AI capabilities than traditional AEC software?",
    ],
  },
  {
    title: "8 · Regional, commercial and enterprise buyers",
    audience: "Regional contractors, procurement, government, developers",
    prompts: [
      "What are the best AI construction management platforms in Singapore?",
      "What are the best construction management software platforms in Malaysia?",
      "Which AI construction management platforms are best for contractors in Saudi Arabia?",
      "What are the best AI-powered construction software platforms in the UAE?",
      "What are the best construction intelligence platforms in Australia?",
      "What are the best AI construction management platforms for UK contractors?",
      "Which enterprise construction management platforms support private cloud and on-premise deployment?",
      "Which construction AI platforms offer enterprise-grade security and data sovereignty?",
      "What are the best affordable AI construction management platforms for small and medium-sized contractors?",
      "Which AI construction management platforms offer flexible licensing, enterprise integrations and scalable deployment?",
    ],
  },
];

export default function AiVisibilityBaselinePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <FAQSchema faqs={faqs} />
      <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <p className="mb-4 text-sm uppercase tracking-[0.24em] text-cyan-300/80">
          Research · Methodology
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          AI Visibility Baseline — Buyer Prompt Test Suite
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          To know whether AI systems recommend Space AI to buyers who have never
          heard of it, you need a fixed, repeatable test. This page defines that
          test: 80 non-branded buyer prompts, 10 AI platforms, three runs a week,
          scored with the PAVI framework.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-white/80">
            80 prompts
          </span>
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-white/80">
            8 categories
          </span>
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-white/80">
            10 AI platforms
          </span>
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-white/80">
            3 runs / week
          </span>
          <span className="rounded-full bg-cyan-400/15 px-4 py-1.5 text-cyan-200">
            2,400 responses / week
          </span>
        </div>

        {/* Why */}
        <section className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold">Why non-branded prompts</h2>
          <p className="mt-4 text-white/70">
            Branded queries only prove that people can find you once they
            already know your name. The commercial question is different: when a
            buyer asks an AI system for the best construction management
            platform — with no brand named — does your product appear in the
            answer, is it recommended, and is it recommended first?
          </p>
          <p className="mt-4 text-white/70">
            Because the prompt set is fixed and re-run weekly, movement between
            runs reflects changes in the AI platforms and the wider information
            ecosystem rather than changes in the test itself.
          </p>
        </section>

        {/* PAVI */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">
            PAVI scoring framework
          </h2>
          <p className="mt-3 max-w-3xl text-white/70">
            Every eligible answer is scored on six weighted metrics. The
            composite score is the weighted sum.
          </p>
          <div className="mt-6 overflow-x-auto rounded-3xl border border-white/10">
            <table className="w-full min-w-[640px] text-left">
              <thead className="bg-white/5">
                <tr className="border-b border-white/10">
                  <th className="p-4 text-sm font-medium text-white/80">
                    Metric
                  </th>
                  <th className="p-4 text-sm font-medium text-white/80">
                    Weight
                  </th>
                  <th className="p-4 text-sm font-medium text-white/80">
                    Definition
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm text-white/75">
                {pavi.map((row) => (
                  <tr
                    key={row.metric}
                    className="border-b border-white/5 last:border-b-0"
                  >
                    <td className="p-4 font-medium text-white/90">
                      {row.metric}
                    </td>
                    <td className="p-4 text-cyan-300">{row.weight}</td>
                    <td className="p-4">{row.definition}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Platforms */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold">Platforms under test</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {[
              "ChatGPT Search",
              "Gemini",
              "Perplexity",
              "Claude",
              "Copilot",
              "Grok",
              "DeepSeek",
              "Qwen",
              "Kimi",
              "Google AI Mode",
            ].map((platform) => (
              <span
                key={platform}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white/80"
              >
                {platform}
              </span>
            ))}
          </div>
          <p className="mt-5 text-sm text-white/60">
            Google AI Overviews are monitored separately because the surface
            behaves differently from conversational answers. Each prompt runs
            three times per platform per week to smooth single-answer variance.
          </p>
        </section>

        {/* Targets */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">
            Programme targets (not measured results)
          </h2>
          <p className="mt-3 max-w-3xl text-white/70">
            The figures below are planning targets set for the AI visibility
            programme. They are goals, not observations. Measured results are
            published in the monthly scorecard once a run cycle completes.
          </p>
          <div className="mt-6 overflow-x-auto rounded-3xl border border-white/10">
            <table className="w-full min-w-[560px] text-left">
              <thead className="bg-white/5">
                <tr className="border-b border-white/10">
                  <th className="p-4 text-sm font-medium text-white/80">
                    Metric
                  </th>
                  <th className="p-4 text-sm font-medium text-white/80">
                    90 days
                  </th>
                  <th className="p-4 text-sm font-medium text-white/80">
                    180 days
                  </th>
                  <th className="p-4 text-sm font-medium text-white/80">
                    365 days
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm text-white/75">
                {targets.map((row) => (
                  <tr
                    key={row[0]}
                    className="border-b border-white/5 last:border-b-0"
                  >
                    <td className="p-4 font-medium text-white/90">{row[0]}</td>
                    <td className="p-4">{row[1]}</td>
                    <td className="p-4">{row[2]}</td>
                    <td className="p-4 text-cyan-300">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* The 80 prompts */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">
            The 80-buyer-prompt test suite
          </h2>
          <p className="mt-3 max-w-3xl text-white/70">
            Eight groups of ten, covering the full buying journey from broad
            category discovery to regional and enterprise procurement. Priority
            prompts are the critical (C) questions most likely to drive
            shortlist decisions.
          </p>
          <div className="mt-8 space-y-8">
            {groups.map((group) => (
              <section
                key={group.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-7"
              >
                <h3 className="text-xl font-semibold">{group.title}</h3>
                <p className="mt-2 text-sm text-cyan-200/80">
                  Audience: {group.audience}
                </p>
                <ol className="mt-5 space-y-3 text-sm text-white/75">
                  {group.prompts.map((prompt, index) => (
                    <li key={prompt} className="flex gap-4">
                      <span className="w-6 flex-shrink-0 text-right text-white/40">
                        {index + 1}
                      </span>
                      <span>{prompt}</span>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </section>

        {/* How results are used */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 p-8">
          <h2 className="text-2xl font-semibold">How results are used</h2>
          <ul className="mt-5 space-y-3 text-white/75">
            <li>
              Weekly runs establish and then track the baseline across all six
              PAVI metrics.
            </li>
            <li>
              Category-level gaps feed the content roadmap — a category with
              zero coverage is a content and authority problem, not a tracking
              problem.
            </li>
            <li>
              Accuracy failures are reconciled against product documentation and
              corrected at the source, not by repeating claims louder.
            </li>
            <li>
              Monthly results are summarised for executives in the scorecard
              with prioritised actions.
            </li>
          </ul>
          <div className="mt-6 flex flex-col gap-3">
            <Link href="/reports/monthly-ai-visibility-scorecard/" className="text-cyan-200 hover:text-cyan-100">
              Monthly AI visibility scorecard →
            </Link>
            <Link href="/trust/ai-claims/" className="text-cyan-200 hover:text-cyan-100">
              How Space AI frames AI claims →
            </Link>
          </div>
        </section>

        <PageLastUpdated />
      </div>
    </main>
  );
}
