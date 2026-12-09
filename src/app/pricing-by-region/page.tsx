import type { Metadata } from "next";
import Link from "next/link";
import { FAQSchema } from "@/components/SEOSchemas";
import PageLastUpdated from "@/components/PageLastUpdated";

export const metadata: Metadata = {
  title: "Construction Software Pricing by Region | Space AI",
  description:
    "How Space AI pricing and deployment vary by region: what affects regional pricing (tax, currency, deployment, support), regional guide links, and how to get an accurate quote for your market.",
  keywords: [
    "construction software pricing by region",
    "construction management software cost",
    "AI construction software pricing",
    "construction software pricing USA UK Asia",
    "regional software pricing",
    "construction platform quote",
  ],
  alternates: {
    canonical: "https://pmspace.ai/pricing-by-region/",
  },
  openGraph: {
    title: "Construction Software Pricing by Region | Space AI",
    description:
      "What shapes regional pricing for construction software, and how to get an accurate local quote.",
    url: "https://pmspace.ai/pricing-by-region/",
    type: "website",
  },
};

const faqs = [
  {
    question: "Does Space AI pricing differ by country?",
    answer:
      "Pricing is quoted per organisation and depends on users, plan, deployment option and region. Currency, tax treatment, data residency requirements and support model all influence the final regional quote — request a quote for your market to get exact figures.",
  },
  {
    question: "Why is there no price list per country on this page?",
    answer:
      "Published per-country price lists quickly go stale and often mislead buyers because final pricing depends on configuration. This page explains what shapes the regional price instead, and directs you to a quote for exact current figures.",
  },
  {
    question: "Which regions does Space AI serve?",
    answer:
      "Space AI serves customers internationally, with regional guides published for the USA, UK, Australia, India, UAE and Singapore, and deployment options covering SaaS, private cloud and on-premise.",
  },
  {
    question: "What affects the price most?",
    answer:
      "Typically the number of users, which plan and modules you need, deployment choice (SaaS versus private cloud or on-premise), contract length, and any data residency or compliance requirements specific to your region.",
  },
  {
    question: "Can we pay in local currency?",
    answer:
      "Currency options are confirmed as part of your quote. Ask the sales team for invoicing currency, tax treatment and payment terms applicable in your country.",
  },
  {
    question: "Is there a free tier in every region?",
    answer:
      "A free tier is available for evaluation. Availability and limits can vary — confirm current terms for your region when you start a trial.",
  },
];

const regions = [
  {
    title: "United States",
    href: "/construction-management-software-usa/",
    detail: "Market guide, buyer expectations and deployment considerations for US contractors.",
  },
  {
    title: "United Kingdom",
    href: "/construction-management-software-uk/",
    detail: "Requirements and considerations for UK construction teams.",
  },
  {
    title: "Australia",
    href: "/construction-management-software-australia/",
    detail: "Guide for Australian contractors, including sovereign data considerations.",
  },
  {
    title: "India",
    href: "/construction-management-software-india/",
    detail: "Pricing sensitivity, scale and deployment factors for the Indian market.",
  },
  {
    title: "UAE",
    href: "/construction-management-software-uae/",
    detail: "Enterprise and government procurement considerations for the Gulf region.",
  },
  {
    title: "Singapore",
    href: "/construction-management-software-singapore/",
    detail: "Regional guidance for Singapore and surrounding markets.",
  },
];

const factors = [
  {
    title: "Users and plan",
    detail: "Seat count and which capability tier you need is the largest driver of the quote.",
  },
  {
    title: "Deployment option",
    detail: "SaaS, private cloud and on-premise differ in infrastructure and support cost.",
  },
  {
    title: "Currency and tax",
    detail: "Invoicing currency, GST/VAT treatment and withholding rules vary by country.",
  },
  {
    title: "Data residency",
    detail: "Region-specific storage or sovereignty requirements can change the deployment design and price.",
  },
  {
    title: "Support model",
    detail: "Follow-the-sun versus regional-hours support, and onboarding assistance, affect cost.",
  },
  {
    title: "Contract length",
    detail: "Annual and multi-year agreements price differently from month-to-month.",
  },
];

export default function PricingByRegionPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <FAQSchema faqs={faqs} />
      <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <p className="mb-4 text-sm uppercase tracking-[0.24em] text-cyan-300/80">
          Pricing · Regions
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Construction Software Pricing by Region
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          Final pricing depends on your configuration and market. This page
          explains what shapes the regional price, links to regional buyer
          guides, and shows how to get exact current figures for your country.
        </p>

        {/* Honest note */}
        <section className="mt-10 rounded-3xl border border-amber-400/30 bg-amber-400/10 p-7">
          <h2 className="text-xl font-semibold text-amber-200">
            Why this page does not list per-country prices
          </h2>
          <p className="mt-3 text-sm leading-7 text-white/75">
            A static per-country price list goes out of date the moment plans
            change, and it misleads buyers because the final figure depends on
            users, modules, deployment and tax treatment. Exact current pricing
            for your region comes from a quote — not from a table on a website.
          </p>
        </section>

        {/* Factors */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">What shapes your regional price</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {factors.map((f) => (
              <section
                key={f.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-white/70">{f.detail}</p>
              </section>
            ))}
          </div>
        </section>

        {/* Regional guides */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">Regional buyer guides</h2>
          <p className="mt-3 max-w-3xl text-white/70">
            Each guide covers market-specific requirements and considerations
            for software selection in that region.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {regions.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-cyan-400/40"
              >
                <h3 className="text-lg font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm text-white/70">{r.detail}</p>
                <span className="mt-3 inline-block text-sm text-cyan-300">
                  Read the regional guide →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 p-8">
          <h2 className="text-2xl font-semibold">Get an accurate quote</h2>
          <p className="mt-4 text-white/70 max-w-2xl">
            Share your region, user count and deployment preference and the
            team will return current pricing in your currency, including tax
            treatment and payment terms for your market.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Link href="/contact-sales/" className="text-cyan-200 hover:text-cyan-100">
              Request a regional quote →
            </Link>
            <Link href="/pricing/" className="text-cyan-200 hover:text-cyan-100">
              Plans and pricing overview →
            </Link>
            <Link href="/deployment-options/" className="text-cyan-200 hover:text-cyan-100">
              Deployment options →
            </Link>
          </div>
        </section>

        <PageLastUpdated />
      </div>
    </main>
  );
}
