import type { Metadata } from "next";
import Link from "next/link";
import { FAQSchema } from "@/components/SEOSchemas";
import PageLastUpdated from "@/components/PageLastUpdated";

export const metadata: Metadata = {
  title: "Security and Data Privacy | Space AI",
  description:
    "How Space AI protects construction project data: encryption in transit and at rest, role-based access control, isolated AI processing, data residency options, and a responsible disclosure process.",
  keywords: [
    "construction software security",
    "construction data privacy",
    "AI data security",
    "construction platform security practices",
    "data residency construction",
    "SOC 2 construction software",
  ],
  alternates: {
    canonical: "https://pmspace.ai/security/",
  },
  openGraph: {
    title: "Security and Data Privacy | Space AI",
    description:
      "Encryption, access control, isolated AI processing and data residency options for construction project data.",
    url: "https://pmspace.ai/security/",
    type: "website",
  },
};

const faqs = [
  {
    question: "Is Space AI SOC 2 compliant?",
    answer:
      "Space AI is stated as SOC 2 Type II certified in its product documentation. Buyers evaluating the platform for enterprise procurement should request the current report and scope directly from the Space AI team as part of their vendor review.",
  },
  {
    question: "Is my project data used to train public AI models?",
    answer:
      "No. Space AI states that customer data is never shared with other customers and is never used to train public AI models. AI processing happens in secure, isolated environments.",
  },
  {
    question: "How is data encrypted?",
    answer:
      "Data is encrypted in transit using HTTPS with TLS 1.3 and encrypted at rest. Batch file transfers use SFTP and real-time push uses WebSocket over the same protected transport.",
  },
  {
    question: "Who can access my project data inside Space AI?",
    answer:
      "Access is governed by role-based access controls, so users only see the projects and records their role permits. Authentication and authorisation are enforced at the application and route level rather than relying on robots.txt or client-side checks.",
  },
  {
    question: "Can we choose where our data is stored?",
    answer:
      "Yes. Space AI offers data residency options for organisations with geographic or regulatory requirements, alongside SaaS, private cloud and on-premise deployment choices.",
  },
  {
    question: "How do I report a security vulnerability?",
    answer:
      "Report security issues through the contact channels on the contact page with the subject line SECURITY. Please include reproduction steps and the affected endpoint, and allow reasonable time for investigation before public disclosure.",
  },
];

const practices = [
  {
    title: "Encryption",
    points: [
      "TLS 1.3 for all data in transit over HTTPS",
      "Encryption at rest for stored project data",
      "SFTP for scheduled batch file transfers",
    ],
  },
  {
    title: "Access control",
    points: [
      "Role-based access control across projects and records",
      "Authentication and authorisation enforced server-side",
      "Private project data protected by application routes, not robots.txt",
    ],
  },
  {
    title: "AI data handling",
    points: [
      "AI processing in secure, isolated environments",
      "Customer data never used to train public AI models",
      "Customer data never shared between customers",
      "Verifiable citation and reasoning path on AI answers",
    ],
  },
  {
    title: "Data residency and deployment",
    points: [
      "Data residency options for geographic requirements",
      "SaaS, private cloud and on-premise deployment",
      "VPN tunnel options for on-premise ERP connectivity",
    ],
  },
];

export default function SecurityPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <FAQSchema faqs={faqs} />
      <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <p className="mb-4 text-sm uppercase tracking-[0.24em] text-cyan-300/80">
          Trust
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Security and Data Privacy
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          Construction projects generate sensitive commercial, contractual and
          personal data. This page explains how Space AI protects that data —
          encryption, access control, isolated AI processing, deployment choices
          and how to report a vulnerability.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {practices.map((practice) => (
            <section
              key={practice.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-7"
            >
              <h2 className="text-2xl font-semibold">{practice.title}</h2>
              <ul className="mt-4 space-y-3 text-white/75">
                {practice.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 p-8">
          <h2 className="text-2xl font-semibold">
            What buyers should verify during procurement
          </h2>
          <p className="mt-4 text-white/70">
            Security claims should be checked against current records rather than
            marketing copy. When evaluating Space AI, ask for:
          </p>
          <ul className="mt-5 space-y-3 text-white/75">
            <li>
              The current SOC 2 Type II report and its scope, including any
              exclusions.
            </li>
            <li>
              Sub-processor list and the data processing agreement that governs
              it.
            </li>
            <li>
              Data residency, retention and deletion terms for your region.
            </li>
            <li>
              Penetration test summary and the date of the most recent test.
            </li>
            <li>
              Incident notification commitments and the escalation path your
              team would use.
            </li>
          </ul>
          <p className="mt-5 text-sm text-white/60">
            Certifications and claims change over time. Confirm the current
            status directly with Space AI as part of your vendor review.
          </p>
        </section>

        <section className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold">Responsible disclosure</h2>
          <p className="mt-4 text-white/70">
            If you believe you have found a vulnerability in Space AI, contact us
            through the contact page with the subject line SECURITY. Include the
            affected endpoint, reproduction steps and impact. Please allow
            reasonable time for investigation before any public disclosure.
          </p>
          <div className="mt-6 flex flex-col gap-3 text-white/75">
            <Link href="/contact-sales/" className="hover:text-white">
              Contact the Space AI team →
            </Link>
            <Link href="/privacy-policy/" className="hover:text-white">
              Privacy Policy →
            </Link>
            <Link href="/terms-of-service/" className="hover:text-white">
              Terms of Service →
            </Link>
            <Link href="/trust/ai-claims/" className="hover:text-white">
              AI Claims and Product Trust →
            </Link>
          </div>
        </section>

        <PageLastUpdated />
      </div>
    </main>
  );
}
