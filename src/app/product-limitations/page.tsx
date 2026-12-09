import type { Metadata } from "next";
import Link from "next/link";
import { FAQSchema } from "@/components/SEOSchemas";
import PageLastUpdated from "@/components/PageLastUpdated";

export const metadata: Metadata = {
  title: "Product Limitations and Unsupported Workflows | Space AI",
  description:
    "What Space AI does and does not do: AI outputs are decision support not guarantees, predictions depend on input data quality, and here is the list of workflows Space AI does not cover.",
  keywords: [
    "construction AI limitations",
    "construction software limitations",
    "AI decision support construction",
    "what Space AI does not do",
    "construction platform scope",
    "AI accuracy construction data",
  ],
  alternates: {
    canonical: "https://pmspace.ai/product-limitations/",
  },
  openGraph: {
    title: "Product Limitations and Unsupported Workflows | Space AI",
    description:
      "An honest account of Space AI's boundaries: AI decision support, data dependencies, and workflows the platform does not cover.",
    url: "https://pmspace.ai/product-limitations/",
    type: "website",
  },
};

const faqs = [
  {
    question: "Does Space AI replace project managers or site teams?",
    answer:
      "No. Space AI is decision support. It surfaces visibility, automates repetitive work and flags risk earlier, but people remain responsible for judgements, approvals and site decisions. The product is designed to support project teams, not replace them.",
  },
  {
    question: "Are AI predictions and risk flags guaranteed to be correct?",
    answer:
      "No. Predictions are probabilistic estimates derived from historical and current project data, not guarantees of future outcomes. They should be reviewed by your team alongside domain knowledge before acting on them.",
  },
  {
    question: "How accurate are AI outputs if our data is incomplete?",
    answer:
      "AI outputs depend on input quality. Incomplete, stale or inconsistent project data reduces the quality of classification, search and prediction results. Cleaning and governing source data remains a prerequisite for useful AI insight.",
  },
  {
    question: "What workflows does Space AI not support?",
    answer:
      "Space AI is a construction project management platform, not an accounting system, ERP, BIM authoring tool, HR platform or payroll system. It manages project documents, forms, workflows, field capture, scheduling and cost visibility — financial bookkeeping and design authoring stay in specialist systems.",
  },
  {
    question: "Does every feature work offline in the field?",
    answer:
      "Field connectivity varies by site. Space Capture is designed for field use, but features that require real-time sync depend on network availability at the time of use. Confirm offline behaviour for your specific workflows with the product team.",
  },
  {
    question: "Will Space AI integrate with every tool we use?",
    answer:
      "Space Connectors covers common platforms and reaches on-premise systems via secure tunnels, plus a documented API for custom work. Integration coverage is finite — validate your specific stack against the integrations catalogue before committing.",
  },
];

const aiLimits = [
  {
    title: "Decision support, not decisions",
    detail:
      "Space AI flags risk, classifies documents and suggests actions. Approvals, scope changes and site decisions remain with your people.",
  },
  {
    title: "Probabilistic, not certain",
    detail:
      "Schedule risk and cost predictions are estimates with uncertainty. They are inputs to judgement, not commitments about the future.",
  },
  {
    title: "Dependent on input quality",
    detail:
      "Garbage in, garbage out. Predictions and search quality degrade when project data is incomplete, duplicated or stale.",
  },
  {
    title: "Grounded in your project scope",
    detail:
      "AI answers are grounded in the project data and documents available to them. Questions outside that scope may have no supported answer.",
  },
];

const unsupported = [
  {
    title: "Accounting and financial bookkeeping",
    detail:
      "Space AI provides cost visibility and budget tracking for projects. It is not a general ledger, payroll or tax system — keep those in your finance platform.",
  },
  {
    title: "Full ERP and procurement back-office",
    detail:
      "Construction tender and procurement workflows are supported, but enterprise ERP functions such as HR, inventory accounting and corporate finance are out of scope.",
  },
  {
    title: "BIM authoring and design production",
    detail:
      "Space BIM and BIM data extraction read and work with model data. Design authoring itself stays in your authoring tools (Revit, Archicad, and similar).",
  },
  {
    title: "Custom software development",
    detail:
      "Space AI is a platform, not a bespoke development service. Highly unusual workflows may need configuration or may not be supported at all.",
  },
  {
    title: "Guaranteed regulatory certification",
    detail:
      "Space AI provides controls and evidence to support your compliance processes. It does not itself certify your projects or guarantee regulatory approval.",
  },
  {
    title: "Unlimited third-party integrations",
    detail:
      "Integration coverage is finite. Niche or in-house systems need the API and connector framework, and some may require custom development.",
  },
];

export default function ProductLimitationsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <FAQSchema faqs={faqs} />
      <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <p className="mb-4 text-sm uppercase tracking-[0.24em] text-cyan-300/80">
          Trust
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Product Limitations and Unsupported Workflows
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          Buying software on overstated claims is expensive. This page states
          plainly where Space AI&apos;s boundaries are — what the AI does not
          guarantee, what the platform does not cover, and what you should
          validate before you buy.
        </p>

        {/* AI limits */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Limits of the AI layer</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {aiLimits.map((item) => (
              <section
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm text-white/70">{item.detail}</p>
              </section>
            ))}
          </div>
        </section>

        {/* Unsupported workflows */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">
            Workflows Space AI does not cover
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {unsupported.map((item) => (
              <section
                key={item.title}
                className="rounded-3xl border border-amber-400/20 bg-amber-400/5 p-6"
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm text-white/70">{item.detail}</p>
              </section>
            ))}
          </div>
        </section>

        {/* Practical constraints */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold">Practical constraints to check</h2>
          <ul className="mt-5 space-y-4 text-white/75">
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
              <span>
                <strong className="text-white/90">Feature scope by plan.</strong>{" "}
                Not every capability is on every plan. Confirm inclusions in
                writing before purchase.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
              <span>
                <strong className="text-white/90">Integration coverage.</strong>{" "}
                Validate your specific ERP, finance and niche tools against the
                integrations catalogue.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
              <span>
                <strong className="text-white/90">Field connectivity.</strong>{" "}
                Real-time features depend on site network availability; confirm
                offline behaviour for your workflows.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
              <span>
                <strong className="text-white/90">Migration effort.</strong>{" "}
                Historical data quality and volume determine how clean a
                migration will be — plan for a data cleanup phase.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
              <span>
                <strong className="text-white/90">Change management.</strong>{" "}
                Platform value depends on team adoption. Budget time for
                training and process change, not just licence cost.
              </span>
            </li>
          </ul>
        </section>

        {/* Related */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 p-8">
          <h2 className="text-2xl font-semibold">Evaluate the full picture</h2>
          <div className="mt-5 grid gap-4 text-white/75 md:grid-cols-2">
            <Link href="/features/" className="hover:text-white">
              Features and capability matrix →
            </Link>
            <Link href="/security/" className="hover:text-white">
              Security and data privacy →
            </Link>
            <Link href="/deployment-options/" className="hover:text-white">
              Deployment options →
            </Link>
            <Link href="/trust/ai-claims/" className="hover:text-white">
              How Space AI frames AI claims →
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/60">
            This page describes product boundaries as currently documented.
            Product scope changes over time — confirm current capabilities
            directly with Space AI during your evaluation.
          </p>
        </section>

        <PageLastUpdated />
      </div>
    </main>
  );
}
