import type { Metadata } from "next";
import Link from "next/link";
import { ArticleSchema, FAQSchema } from "@/components/SEOSchemas";
import PageLastUpdated from "@/components/PageLastUpdated";

export const metadata: Metadata = {
  title: "Common Data Environment (CDE) for Construction | Space AI",
  description:
    "A practical hub on construction Common Data Environments: what a CDE does, ISO 19650 workflows, how AI changes document control, and guides for choosing and implementing one.",
  keywords: [
    "common data environment",
    "construction CDE",
    "ISO 19650 information management",
    "construction single source of truth",
    "CDE software construction",
    "AI document management CDE",
  ],
  alternates: {
    canonical: "https://pmspace.ai/resources/common-data-environment/",
  },
  openGraph: {
    title: "Common Data Environment (CDE) for Construction | Space AI",
    description:
      "What a construction CDE does, how ISO 19650 workflows fit in, and where AI changes document control.",
    url: "https://pmspace.ai/resources/common-data-environment/",
    type: "article",
  },
};

const faqs = [
  {
    question: "What is a Common Data Environment in construction?",
    answer:
      "A Common Data Environment (CDE) is a single, governed place where project information is created, reviewed, approved, shared and archived. It gives every party one authoritative version of each document instead of scattered email attachments and shared drives.",
  },
  {
    question: "What is ISO 19650 and does it require a CDE?",
    answer:
      "ISO 19650 is the international standard for information management using building information modelling. It defines a structured information management process — including information containers moving through work-in-progress, shared, published and archived states — which a CDE is typically used to implement.",
  },
  {
    question: "How is an AI-powered CDE different from a traditional one?",
    answer:
      "A traditional CDE stores and versions documents; people still search, classify and check them manually. An AI-powered CDE can auto-classify uploads, extract metadata, compare revisions, surface related documents through search, and flag inconsistencies — reducing manual filing and retrieval work.",
  },
  {
    question: "What should I check when choosing a CDE?",
    answer:
      "Check version control and audit trail behaviour, permission granularity, search quality across large document sets, integration with your design and field tools, migration path from your current system, mobile access, and — if AI features are offered — how they handle your data and whether answers cite their sources.",
  },
  {
    question: "How long does CDE migration take?",
    answer:
      "It depends on document volume, metadata quality and how much history you must preserve. Teams typically plan several weeks for active projects, including a cleanup phase to fix naming, duplicates and folder structures before cutover.",
  },
];

const resources = [
  {
    title: "Construction Document Management Software",
    href: "/construction-document-management-software/",
    description:
      "How modern document management works in construction, and what to evaluate when replacing folders and email chains.",
  },
  {
    title: "Common Data Platform guide",
    href: "/guides/common-data-platform/",
    description:
      "A practical guide to unifying structured and unstructured project data with governance built in.",
  },
  {
    title: "Space AI Common Data Platform module",
    href: "/core/common-data-platform/",
    description:
      "The product module: real-time data handling, automated governance, intelligent revisioning and comparison.",
  },
  {
    title: "Intelligent Document Processing",
    href: "/core/idp/",
    description:
      "AI-assisted classification, revision tracking and search for project documentation.",
  },
];

const evaluation = [
  {
    title: "Version control and audit trail",
    detail:
      "Every change to a document should be traceable — who, what, when — and preserved through approval states.",
  },
  {
    title: "Search across the whole project",
    detail:
      "Retrieval speed across thousands of documents and multiple formats separates a CDE from a shared drive.",
  },
  {
    title: "Permissions and workflows",
    detail:
      "Formal review, approval and transmittal workflows with role-based access, not folder-level guesswork.",
  },
  {
    title: "Interoperability",
    detail:
      "Open formats (IFC, common document standards) and APIs so the CDE fits your existing toolchain.",
  },
  {
    title: "AI behaviour and data handling",
    detail:
      "If AI features are included, check whether customer data trains public models, where it is processed, and whether outputs cite sources.",
  },
  {
    title: "Migration and exit",
    detail:
      "How easily can you export documents, metadata and history — during migration and at contract end?",
  },
];

export default function CommonDataEnvironmentPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <ArticleSchema
        headline="Common Data Environment (CDE) for Construction"
        description="Guide to common data environments (CDE) for construction, covering document control, version management, and ISO 19650-aligned information management."
        datePublished="2026-04-30"
        url="https://pmspace.ai/resources/common-data-environment/"
      />
      <FAQSchema faqs={faqs} />
      <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <p className="mb-4 text-sm uppercase tracking-[0.24em] text-cyan-300/80">
          Resources · Knowledge Hub
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Common Data Environments for Construction
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          A CDE is meant to be the single source of truth for project
          information. This hub explains what it actually does, how standards
          like ISO 19650 shape the workflow, and what changes when AI is added
          to document control.
        </p>

        {/* What a CDE does */}
        <section className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold">What a CDE actually does</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 text-white/75">
            <p className="text-sm leading-7">
              A Common Data Environment holds project information in defined
              states — typically work in progress, shared, published and
              archived — so everyone works from the approved version. It replaces
              attachment chaos with controlled transmittals, formal review and a
              searchable history.
            </p>
            <p className="text-sm leading-7">
              The value is governance, not storage: permissions, approval
              workflows, revision control and an audit trail that holds up when
              disputes or compliance reviews arrive. Storage alone is just a
              shared drive with extra steps.
            </p>
          </div>
        </section>

        {/* ISO 19650 */}
        <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold">
            ISO 19650 and information management
          </h2>
          <p className="mt-4 text-white/70">
            ISO 19650 defines how information should be created, checked,
            approved and shared across a project team using BIM processes. In
            practice it requires a managed information environment with clear
            states for each information container — which is what a CDE
            implements. If your contracts reference ISO 19650, verify that any
            CDE you evaluate can demonstrably support the required states,
            naming conventions and audit requirements.
          </p>
        </section>

        {/* AI angle */}
        <section className="mt-8 rounded-3xl border border-cyan-400/20 bg-cyan-400/5 p-8">
          <h2 className="text-2xl font-semibold">
            Where AI changes document control
          </h2>
          <ul className="mt-5 space-y-3 text-white/75 text-sm">
            <li>
              <strong className="text-white/90">Auto-classification:</strong>{" "}
              incoming documents sorted and tagged without manual filing.
            </li>
            <li>
              <strong className="text-white/90">Revision comparison:</strong>{" "}
              differences between versions surfaced automatically instead of
              manual mark-up.
            </li>
            <li>
              <strong className="text-white/90">Intelligent search:</strong>{" "}
              finding information by meaning, not just filename or exact match.
            </li>
            <li>
              <strong className="text-white/90">Consistency checks:</strong>{" "}
              missing documents, mismatched metadata and out-of-date revisions
              flagged early.
            </li>
          </ul>
          <p className="mt-5 text-sm text-white/60">
            Ask vendors how AI outputs are grounded and whether answers cite the
            underlying document — unsourced AI summaries are a liability in
            document control.
          </p>
        </section>

        {/* Evaluation checklist */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">CDE evaluation checklist</h2>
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

        {/* Related resources */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">Related guides and modules</h2>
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
            See an AI-powered CDE in practice
          </h2>
          <p className="mt-4 text-white/70 max-w-2xl">
            Book a demo to walk through document classification, revision
            comparison and search on your own project structure.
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
