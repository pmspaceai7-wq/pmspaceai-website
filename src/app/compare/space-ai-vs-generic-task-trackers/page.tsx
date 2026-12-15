import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Gauge,
  Radar,
  XCircle,
} from "lucide-react";

const SITE_URL = "https://pmspace.ai";
const PAGE_URL = `${SITE_URL}/compare/space-ai-vs-generic-task-trackers/`;

export const metadata: Metadata = {
  title: "PMSpace AI vs Generic Task Trackers | Delay Forecasting for Construction",
  description:
    "Generic task trackers (Jira, Asana, ClickUp) record work after it slips. PMSpace AI predicts construction delays 45 days ahead, syncs field data, and flags schedule risk before the deadline moves. See the side-by-side comparison.",
  keywords: [
    "pmspace vs jira",
    "pmspace vs asana",
    "pmspace vs clickup",
    "AI project management vs task tracker",
    "delay forecasting software",
    "construction project management vs generic PM tools",
    "predictive scheduling tool",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "PMSpace AI vs Generic Task Trackers",
    description:
      "Why generic task trackers fail on field & construction projects — and how delay forecasting fixes it.",
    url: PAGE_URL,
    type: "article",
    images: [
      {
        url: `${SITE_URL}/assets/images/og-image.jpeg`,
        width: 1200,
        height: 630,
        alt: "PMSpace AI vs generic task trackers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PMSpace AI vs Generic Task Trackers",
    description:
      "Record work after it slips, or predict the slip 45 days out. Compare PMSpace AI with Jira, Asana, and ClickUp.",
    images: [`${SITE_URL}/assets/images/og-image.jpeg`],
  },
};

const comparisonRows: {
  capability: string;
  taskTracker: string;
  pmspace: string;
  pmspaceWins: boolean;
}[] = [
  {
    capability: "Delay risk forecasting",
    taskTracker: "None — a task turns red only after it is already late.",
    pmspace:
      "AI flags schedule risk up to 45 days ahead with a risk score and a recommended recovery action.",
    pmspaceWins: true,
  },
  {
    capability: "Schedule logic (critical path)",
    taskTracker: "Flat lists and boards with manual due dates; no CPM.",
    pmspace:
      "Critical-path aware scheduling that shows which slip actually moves the handover date.",
    pmspaceWins: true,
  },
  {
    capability: "Field data capture",
    taskTracker: "Designed for office keyboards — comments and attachments.",
    pmspace:
      "Structured field capture: daily logs, photos, punch lists, and RFIs from the jobsite, synced to the plan.",
    pmspaceWins: true,
  },
  {
    capability: "Construction document workflows",
    taskTracker: "Generic files and attachments with no approval chain.",
    pmspace:
      "RFIs, submittals, and document workflows with approval states built for construction delivery.",
    pmspaceWins: true,
  },
  {
    capability: "Cross-team collaboration",
    taskTracker: "Strong for software/sprint teams; noisy for trades and site staff.",
    pmspace:
      "Role-based views for owners, GCs, subs, and field crews on the same project record.",
    pmspaceWins: true,
  },
  {
    capability: "Setting up a new project",
    taskTracker: "Easy for a 5-person team; you build the workflow yourself.",
    pmspace:
      "Import existing schedules and documents, then adapt proven construction workflows.",
    pmspaceWins: false,
  },
];

const faqs = [
  {
    question: "Why do generic task trackers fail on construction projects?",
    answer:
      "Task trackers assume work is created, estimated, and closed by the same office team. Construction work is generated in the field, depends on external inspections and trades, and is governed by schedule logic (critical path) that a to-do list does not model. The result: by the time a task looks late in Jira, Asana, or ClickUp, the handover date has already moved. PMSpace AI models schedule dependencies and flags the risk weeks before the task is due.",
  },
  {
    question: "Can PMSpace AI replace Jira, Asana, or ClickUp?",
    answer:
      "For construction and field-driven projects, yes — PMSpace AI covers scheduling, RFIs, documents, daily logs, punch lists, and delay forecasting in one platform. Many teams keep a generic tracker for internal software work and use PMSpace AI as the project record for delivery. If your work is driven by a critical path and jobsite data, PMSpace AI is the better single source of truth.",
  },
  {
    question: "How does delay forecasting work?",
    answer:
      "PMSpace AI watches schedule logic, crew allocation, inspection queues, and historical throughput on your project. When a combination of signals threatens a milestone, it raises a risk score (0–100), explains the cause in plain language, and suggests a recovery action such as re-sequencing a crew or pre-booking an inspection window — typically 30–45 days before the deadline slips.",
  },
  {
    question: "Does PMSpace AI work with field teams who do not sit at a desk?",
    answer:
      "Yes. Field staff capture daily logs, photos, and punch-list items from mobile devices; the data syncs back to the schedule and document record so planners see field reality without chasing spreadsheets and chat threads.",
  },
  {
    question: "How long does it take to migrate from a task tracker?",
    answer:
      "Most teams import their existing schedule and project documents within a few days and run PMSpace AI alongside their current tools for one sprint or one reporting cycle before switching fully.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "PMSpace AI vs Generic Task Trackers",
    url: PAGE_URL,
    description:
      "Comparison of PMSpace AI with generic task trackers (Jira, Asana, ClickUp) for construction teams that need delay forecasting and field data sync.",
    isPartOf: { "@type": "WebSite", url: `${SITE_URL}/` },
    about: { "@type": "SoftwareApplication", name: "PMSpace AI", url: `${SITE_URL}/` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE_URL}/compare/` },
      {
        "@type": "ListItem",
        position: 3,
        name: "PMSpace AI vs Generic Task Trackers",
        item: PAGE_URL,
      },
    ],
  },
];

export default function SpaceAiVsGenericTaskTrackersPage() {
  return (
    <div className="bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="container mx-auto px-4 pt-12 pb-10 sm:pt-16">
        <nav aria-label="Breadcrumb" className="text-sm text-white/50">
          <Link href="/" className="hover:text-white">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/compare/" className="hover:text-white">
            Compare
          </Link>{" "}
          / <span className="text-white/80">Generic Task Trackers</span>
        </nav>

        <div className="mt-6 max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-purple-300">
            PMSpace AI vs Generic Task Trackers
          </p>
          <h1 className="mt-3 text-3xl sm:text-5xl font-bold leading-tight">
            Why generic PM tools fail on field &amp; construction projects
            <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
              {" "}
              (and how delay forecasting fixes it)
            </span>
          </h1>
          <p className="mt-5 text-lg text-white/70">
            Jira, Asana, and ClickUp are excellent at tracking work an office team
            created. Construction work is created in the field, governed by
            critical-path logic, and punished by delays nobody logged yet. PMSpace
            AI predicts the slip — typically 45 days before the deadline moves.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/construction-software-demo/"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Book a demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/try-it-now/"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white/90 hover:border-white/40 transition-colors"
            >
              Start free
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="container mx-auto px-4 pb-14">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          <div className="hidden sm:grid grid-cols-3 gap-4 border-b border-white/10 bg-white/[0.05] px-6 py-4 text-sm font-semibold">
            <span className="text-white/70">Capability</span>
            <span className="text-white/70">Generic task trackers</span>
            <span className="text-purple-200">PMSpace AI</span>
          </div>
          {comparisonRows.map((row) => (
            <div
              key={row.capability}
              className="grid gap-3 border-b border-white/10 px-6 py-5 last:border-b-0 sm:grid-cols-3 sm:gap-4"
            >
              <div className="font-semibold text-white">{row.capability}</div>
              <div className="flex items-start gap-2 text-sm text-white/60">
                <XCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-400/80"
                  aria-hidden="true"
                />
                <span>{row.taskTracker}</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-white/90">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <span>{row.pmspace}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Failure modes */}
      <section className="border-t border-white/10 bg-gradient-to-b from-black to-[#0a0518] py-14">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-center max-w-2xl mx-auto">
            The three ways a to-do list loses a construction schedule
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Radar,
                title: "Risk appears too late",
                text: "A tracker shows a task as overdue after the damage is done. PMSpace AI scores delay risk weeks out — while the crew can still be moved.",
              },
              {
                icon: ClipboardList,
                title: "Field reality never enters the plan",
                text: "Daily logs, photos, punch lists, and RFIs live in chats and spreadsheets. PMSpace AI syncs field capture straight into the schedule and document record.",
              },
              {
                icon: Gauge,
                title: "No critical path — only due dates",
                text: "Not every late task moves the handover date. PMSpace AI works on schedule logic, so you fix the slips that actually matter.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <card.icon className="h-5 w-5 text-purple-300" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold text-white">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where PMSpace AI fits in the suite */}
      <section className="border-t border-white/10 py-14">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Complete the picture with the Space suite
          </h2>
          <p className="mt-3 text-white/70">
            PMSpace AI is the management layer. Two sister products feed it the
            planning and field data that generic trackers never see:
          </p>
          <ul className="mt-6 space-y-4">
            <li className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <a
                href="https://spacelean.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-purple-200 hover:text-purple-100 inline-flex items-center gap-1"
              >
                SpaceLean <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-1 text-sm text-white/60">
                BIM-integrated planning and scheduling: IFC/Revit models,
                auto-mapped dependencies, and crew-clash detection before work
                reaches the site.
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <a
                href="https://spacecapture.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-purple-200 hover:text-purple-100 inline-flex items-center gap-1"
              >
                SpaceCapture <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-1 text-sm text-white/60">
                Offline field inspection: snap a defect photo without signal, let
                AI tag it, and export a structured report from the jobsite.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-white/10 bg-[#0a0518] py-14">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-center">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4"
              >
                <summary className="cursor-pointer list-none font-semibold text-white marker:hidden">
                  <span className="flex items-start justify-between gap-4">
                    {faq.question}
                    <span className="mt-1 text-purple-300 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-white/70">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + related links */}
      <section className="border-t border-white/10 py-14">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Stop reacting. Start forecasting.
          </h2>
          <p className="mt-3 text-white/70">
            See how PMSpace AI flags a schedule risk on your own project data —
            or start on the free tier today.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/construction-software-demo/"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-gray-200 transition-colors"
            >
              Book a demo
            </Link>
            <Link
              href="/pricing/"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold hover:border-white/40 transition-colors"
            >
              View pricing
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/50">
            <Link href="/ai-project-management-tools/" className="hover:text-white">
              AI project management tools
            </Link>
            <Link href="/project-scheduling-software/" className="hover:text-white">
              Construction scheduling software
            </Link>
            <Link href="/how-can-ai-reduce-construction-delays/" className="hover:text-white">
              How AI reduces construction delays
            </Link>
            <Link href="/compare/" className="hover:text-white">
              All comparisons
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
