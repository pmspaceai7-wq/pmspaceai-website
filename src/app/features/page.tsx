import type { Metadata } from "next";
import Link from "next/link";
import { FAQSchema } from "@/components/SEOSchemas";
import PageLastUpdated from "@/components/PageLastUpdated";

export const metadata: Metadata = {
  title: "Features and Capability Matrix | Space AI",
  description:
    "The verified Space AI feature and capability matrix: intelligent document processing, AI form automation, connectors, field capture, intelligent workstreams, scheduling, cost and analytics — with links to module documentation.",
  keywords: [
    "Space AI features",
    "construction management software features",
    "AI construction platform capabilities",
    "construction software feature matrix",
    "construction document automation features",
    "construction workflow automation",
  ],
  alternates: {
    canonical: "https://pmspace.ai/features/",
  },
  openGraph: {
    title: "Features and Capability Matrix | Space AI",
    description:
      "A single verified matrix of Space AI modules and capabilities, with links to full documentation for each.",
    url: "https://pmspace.ai/features/",
    type: "website",
  },
};

const faqs = [
  {
    question: "What are the core modules of Space AI?",
    answer:
      "Space AI is organised around five core modules: Intelligent Document Processing, AI-Powered Form Automation, Space Connectors, Space Capture for field work, and Intelligent Workstreams. Each module has its own documentation page in the product docs hub.",
  },
  {
    question: "Does Space AI include scheduling and cost management?",
    answer:
      "Yes. Space AI includes intelligent scheduling with AI-assisted planning, cost visibility and budget tracking, RFI and submittal workflows, and real-time analytics, alongside the document and automation modules.",
  },
  {
    question: "Does Space AI offer a free tier?",
    answer:
      "Space AI offers a free tier so teams can evaluate the platform before committing. Current plan and pricing details are published on the pricing page.",
  },
  {
    question: "How do I know which features are available on my plan?",
    answer:
      "Feature availability can vary by plan and deployment option. The pricing page lists current plans, and the sales team can confirm exactly which capabilities are included for your organisation, region and deployment choice.",
  },
  {
    question: "Where can I see the product in action?",
    answer:
      "The videos library contains recorded walkthroughs of individual modules, the resources section carries practical templates and guides, and a live demo can be booked through the demo page.",
  },
  {
    question: "Does Space AI integrate with the tools we already use?",
    answer:
      "Space Connectors provides pre-built integrations, automation and real-time sync between Space AI and existing tools. The integrations catalogue lists current connectors, and the API documentation covers programmatic access.",
  },
];

const modules = [
  {
    title: "Intelligent Document Processing",
    href: "/core/idp/",
    description:
      "Central hub for project documentation with AI-assisted classification, revision and comparison.",
    capabilities: [
      "Document management and storage",
      "Intelligent data processing",
      "Revision tracking and comparison",
      "AI-assisted classification and search",
    ],
  },
  {
    title: "AI-Powered Form Automation",
    href: "/core/ai-workflow-orchestration/",
    description:
      "Build, validate and automate dynamic forms that connect to workflows and data sources.",
    capabilities: [
      "Form creation and templates",
      "Validation rules",
      "Integration with project data",
      "Distribution and routing",
    ],
  },
  {
    title: "Space Connectors",
    href: "/core/space-connectors/",
    description:
      "Pre-built connectors that unify data flow between Space AI and your existing tool ecosystem.",
    capabilities: [
      "Pre-built integrations",
      "Workflow automation",
      "Security controls",
      "Real-time sync",
    ],
  },
  {
    title: "Space Capture",
    href: "/core/space-capture/",
    description:
      "Field module for site teams: inspections, coordination and defect capture from mobile devices.",
    capabilities: [
      "Inspection capture",
      "Mobile app for field use",
      "Team coordination",
      "Defect detection records",
    ],
  },
  {
    title: "Intelligent Workstreams",
    href: "/core/custom-workstreams/",
    description:
      "AI-driven workflow automation for complex processes, with tracking and optimisation.",
    capabilities: [
      "Process automation",
      "Team collaboration",
      "Status tracking",
      "Workflow optimisation",
    ],
  },
  {
    title: "Common Data Platform",
    href: "/core/common-data-platform/",
    description:
      "Single source of truth for structured and unstructured project data with built-in governance.",
    capabilities: [
      "Real-time multi-format data handling",
      "Automated data management",
      "Governance and compliance controls",
      "Intelligent revisioning and comparison",
    ],
  },
];

const capabilityMatrix = [
  { area: "Documents & CDE", supported: "Core", detail: "Intelligent Document Processing, revision comparison, common data platform" },
  { area: "Forms & automation", supported: "Core", detail: "AI-powered form creation, validation and routing" },
  { area: "Workflows", supported: "Core", detail: "Intelligent Workstreams with AI-assisted orchestration" },
  { area: "Field capture", supported: "Core", detail: "Space Capture mobile app for inspections and defects" },
  { area: "Integrations", supported: "Core", detail: "Space Connectors plus documented API access" },
  { area: "Scheduling", supported: "Core", detail: "Intelligent scheduling and AI-assisted planning" },
  { area: "Cost visibility", supported: "Core", detail: "Budget tracking and real-time cost visibility" },
  { area: "RFIs & submittals", supported: "Core", detail: "RFI and submittal workflow management" },
  { area: "Analytics & reporting", supported: "Core", detail: "Real-time dashboards and project reporting" },
  { area: "E-signature", supported: "Core", detail: "E-Sign module for document approval" },
  { area: "BIM", supported: "Core", detail: "Space BIM and BIM data extraction" },
  { area: "Admin & governance", supported: "Core", detail: "Admin module for users, roles and configuration" },
  { area: "Deployment choice", supported: "Plan / contract dependent", detail: "SaaS, private cloud and on-premise options — see deployment page" },
  { area: "Data residency", supported: "Plan / contract dependent", detail: "Available for organisations with geographic requirements" },
];

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <FAQSchema faqs={faqs} />
      <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <p className="mb-4 text-sm uppercase tracking-[0.24em] text-cyan-300/80">
          Product
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Features and Capability Matrix
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          One page that lists what Space AI actually does. Every module below
          links to its own documentation, so you can verify capability by
          capability rather than relying on a marketing summary.
        </p>

        {/* Core modules */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Core modules</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {modules.map((module) => (
              <section
                key={module.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-7"
              >
                <h3 className="text-xl font-semibold">{module.title}</h3>
                <p className="mt-3 text-white/70">{module.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-white/75">
                  {module.capabilities.map((capability) => (
                    <li key={capability} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={module.href}
                  className="mt-4 inline-block text-cyan-300 hover:text-cyan-200"
                >
                  Read module documentation →
                </Link>
              </section>
            ))}
          </div>
        </section>

        {/* Capability matrix */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">Capability matrix</h2>
          <p className="mt-3 max-w-3xl text-white/70">
            Availability that depends on plan, contract or deployment is marked
            explicitly. Confirm current inclusions with the sales team for your
            specific agreement.
          </p>
          <div className="mt-6 overflow-x-auto rounded-3xl border border-white/10">
            <table className="w-full min-w-[640px] text-left">
              <thead className="bg-white/5">
                <tr className="border-b border-white/10">
                  <th className="p-4 text-sm font-medium text-white/80">
                    Capability area
                  </th>
                  <th className="p-4 text-sm font-medium text-white/80">
                    Availability
                  </th>
                  <th className="p-4 text-sm font-medium text-white/80">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody>
                {capabilityMatrix.map((row) => (
                  <tr
                    key={row.area}
                    className="border-b border-white/5 last:border-b-0"
                  >
                    <td className="p-4 text-sm text-white/90">{row.area}</td>
                    <td className="p-4 text-sm">
                      <span
                        className={
                          row.supported === "Core"
                            ? "rounded-full bg-emerald-400/10 px-3 py-1 text-emerald-300"
                            : "rounded-full bg-amber-400/10 px-3 py-1 text-amber-300"
                        }
                      >
                        {row.supported}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-white/70">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Related pages */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold">Evaluate Space AI properly</h2>
          <div className="mt-5 grid gap-4 text-white/75 md:grid-cols-2">
            <Link href="/deployment-options/" className="hover:text-white">
              Deployment options — SaaS, private cloud, on-premise →
            </Link>
            <Link href="/product-limitations/" className="hover:text-white">
              Product limitations and unsupported workflows →
            </Link>
            <Link href="/security/" className="hover:text-white">
              Security and data privacy →
            </Link>
            <Link href="/pricing/" className="hover:text-white">
              Plans and pricing →
            </Link>
            <Link href="/docs/" className="hover:text-white">
              Product documentation hub →
            </Link>
            <Link href="/integrations/" className="hover:text-white">
              Integrations catalogue →
            </Link>
          </div>
        </section>

        <PageLastUpdated />
      </div>
    </main>
  );
}
