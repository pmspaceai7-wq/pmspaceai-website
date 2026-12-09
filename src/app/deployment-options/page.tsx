import type { Metadata } from "next";
import Link from "next/link";
import { FAQSchema } from "@/components/SEOSchemas";
import PageLastUpdated from "@/components/PageLastUpdated";

export const metadata: Metadata = {
  title: "Deployment Options — SaaS, Private Cloud, On-Premise | Space AI",
  description:
    "Space AI deployment options: multi-tenant SaaS, private cloud and full on-premise deployment with zero data egress, plus data residency choices for regulated and sovereign environments.",
  keywords: [
    "construction software deployment options",
    "on-premise construction management software",
    "private cloud construction software",
    "construction software data residency",
    "sovereign construction AI",
    "SaaS vs on-premise construction",
  ],
  alternates: {
    canonical: "https://pmspace.ai/deployment-options/",
  },
  openGraph: {
    title: "Deployment Options — SaaS, Private Cloud, On-Premise | Space AI",
    description:
      "Compare Space AI deployment models: multi-tenant SaaS, private cloud and on-premise with zero data egress.",
    url: "https://pmspace.ai/deployment-options/",
    type: "website",
  },
};

const faqs = [
  {
    question: "What deployment options does Space AI offer?",
    answer:
      "Space AI is offered as multi-tenant SaaS by default, with private cloud and full on-premise deployment available for organisations with data sovereignty, regulatory or network requirements. The right option depends on your security policy and integration landscape.",
  },
  {
    question: "Can Space AI run fully on-premise?",
    answer:
      "Yes. Space AI supports on-premise deployment for sovereign clients, and its VeritasGraph knowledge-graph layer runs on-premise with zero data egress, which makes it suitable for regulated and government environments where data governance is critical.",
  },
  {
    question: "What is the difference between private cloud and on-premise?",
    answer:
      "Private cloud runs Space AI in infrastructure dedicated to your organisation but operated by a cloud provider or partner. On-premise runs it inside your own network and data centre, giving you full control over hardware, network boundaries and data location.",
  },
  {
    question: "Does deployment choice affect which features I get?",
    answer:
      "Most core capabilities are available across deployment options, but some integrations, update cadences and support models differ. Confirm exact inclusions, upgrade paths and support terms with the sales team for your chosen deployment.",
  },
  {
    question: "How does on-premise connectivity to our ERP work?",
    answer:
      "Space Connectors reaches on-premise ERP and finance systems through secure VPN tunnels and agent-based connectors, alongside HTTPS/TLS 1.3, WebSocket real-time push and SFTP for batch file transfers.",
  },
  {
    question: "Can we choose where our data is stored?",
    answer:
      "Yes. Data residency options are available for organisations with geographic or regulatory requirements, independent of whether you choose SaaS, private cloud or on-premise deployment.",
  },
];

const options = [
  {
    title: "Multi-tenant SaaS",
    best: "Most teams that want fast onboarding and automatic updates",
    points: [
      "Hosted and operated by Space AI",
      "Fastest path to production — no infrastructure to stand up",
      "Automatic upgrades and maintenance",
      "Data residency options available for geographic requirements",
      "Standard support model",
    ],
  },
  {
    title: "Private cloud",
    best: "Enterprises that need dedicated infrastructure without running a data centre",
    points: [
      "Infrastructure dedicated to your organisation",
      "Operated by a cloud provider or partner under your policy",
      "Network isolation and custom access controls",
      "Data residency in your chosen region",
      "Coordinated upgrade window agreed with your team",
    ],
  },
  {
    title: "On-premise",
    best: "Sovereign, government and regulated environments with strict data governance",
    points: [
      "Runs inside your own network and data centre",
      "Zero data egress for the VeritasGraph AI layer",
      "Full control over hardware, network boundaries and backups",
      "Integrates with on-premise ERP via secure VPN tunnels",
      "You control the upgrade schedule",
    ],
  },
];

const considerations = [
  {
    title: "Data sovereignty and residency",
    question:
      "Must project data stay inside a specific country or region? Data residency options exist across deployment models — confirm the region list for your agreement.",
  },
  {
    title: "Network boundaries",
    question:
      "Do security policies restrict outbound traffic or third-party SaaS? On-premise and private cloud keep traffic inside controlled boundaries.",
  },
  {
    title: "Integration landscape",
    question:
      "Which ERP, finance and file systems must Space AI reach? On-premise systems connect through VPN tunnels and agent-based connectors.",
  },
  {
    title: "Update cadence",
    question:
      "Do you need continuous automatic updates or a scheduled, tested upgrade window? SaaS updates continuously; on-premise upgrades are coordinated with you.",
  },
  {
    title: "Operational ownership",
    question:
      "Who runs backups, monitoring and patching? SaaS puts this on Space AI; on-premise puts it on your infrastructure team, or a partner under contract.",
  },
  {
    title: "Procurement and compliance review",
    question:
      "Regulated buyers should request the current security documentation, sub-processor list and data processing terms during vendor review.",
  },
];

export default function DeploymentOptionsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <FAQSchema faqs={faqs} />
      <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <p className="mb-4 text-sm uppercase tracking-[0.24em] text-cyan-300/80">
          Product
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Deployment Options
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          Space AI can be delivered as multi-tenant SaaS, private cloud or full
          on-premise deployment. This page explains what each option means in
          practice and which factors should drive your choice.
        </p>

        {/* Three options */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {options.map((option) => (
            <section
              key={option.title}
              className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-7"
            >
              <h2 className="text-2xl font-semibold">{option.title}</h2>
              <p className="mt-3 text-sm text-cyan-200/80">{option.best}</p>
              <ul className="mt-5 flex-1 space-y-3 text-sm text-white/75">
                {option.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Comparison table */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">Side-by-side comparison</h2>
          <div className="mt-6 overflow-x-auto rounded-3xl border border-white/10">
            <table className="w-full min-w-[640px] text-left">
              <thead className="bg-white/5">
                <tr className="border-b border-white/10">
                  <th className="p-4 text-sm font-medium text-white/80">
                    Factor
                  </th>
                  <th className="p-4 text-sm font-medium text-white/80">
                    SaaS
                  </th>
                  <th className="p-4 text-sm font-medium text-white/80">
                    Private cloud
                  </th>
                  <th className="p-4 text-sm font-medium text-white/80">
                    On-premise
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm text-white/75">
                {[
                  ["Where data resides", "Space AI operated, residency options", "Dedicated cloud region", "Your data centre"],
                  ["Setup time", "Days", "Weeks", "Weeks to months"],
                  ["Upgrades", "Automatic", "Scheduled", "You control the schedule"],
                  ["Infrastructure ownership", "Space AI", "Provider / partner", "Your team"],
                  ["Outbound data egress (AI layer)", "Managed in cloud", "Managed in your tenancy", "Zero egress supported"],
                  ["ERP connectivity", "Secure tunnels", "Secure tunnels", "VPN tunnel + agents"],
                  ["Best fit", "Fast-moving teams", "Regulated enterprises", "Sovereign / government"],
                ].map((row) => (
                  <tr key={row[0]} className="border-b border-white/5 last:border-b-0">
                    <td className="p-4 font-medium text-white/90">{row[0]}</td>
                    <td className="p-4">{row[1]}</td>
                    <td className="p-4">{row[2]}</td>
                    <td className="p-4">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Decision factors */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">
            How to choose the right option
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {considerations.map((item) => (
              <section
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm text-white/70">{item.question}</p>
              </section>
            ))}
          </div>
        </section>

        {/* Related */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 p-8">
          <h2 className="text-2xl font-semibold">Next steps</h2>
          <div className="mt-5 grid gap-4 text-white/75 md:grid-cols-2">
            <Link href="/security/" className="hover:text-white">
              Security and data privacy practices →
            </Link>
            <Link href="/features/" className="hover:text-white">
              Features and capability matrix →
            </Link>
            <Link href="/product-limitations/" className="hover:text-white">
              Product limitations and unsupported workflows →
            </Link>
            <Link href="/contact-sales/" className="hover:text-white">
              Talk to sales about deployment →
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/60">
            Deployment availability, regions and terms vary by agreement.
            Confirm current options, pricing and support terms directly with
            Space AI before making a procurement decision.
          </p>
        </section>

        <PageLastUpdated />
      </div>
    </main>
  );
}
