// src/components/KeyFacts.tsx
// Citation-ready, first-party product facts + matching visible FAQ.
//
// Why this exists: the AI visibility audit scored "Extractable facts &
// statistics" as Partial and "FAQPage" schema as failing on ~half the site.
// AI answer engines quote concrete, self-contained facts, and FAQPage markup
// must mirror content that is actually visible on the page — so the facts and
// the schema are rendered together here.
//
// Every value below is first-party and corroborated elsewhere in this repo:
// public/pricing.md, the Organization/SoftwareApplication JSON-LD in
// src/app/layout.tsx, and llms.txt. Do not add claims here that cannot be
// substantiated (see the audit's E-E-A-T guidance).

import { FAQSchema } from "@/components/SEOSchemas";

const SITE_URL = "https://pmspace.ai";

interface Fact {
  label: string;
  value: string;
  detail: string;
}

const FACTS: Fact[] = [
  {
    label: "Free plan",
    value: "$0 / month",
    detail: "1 user, 3 projects, 100 AI requests per month",
  },
  {
    label: "Professional plan",
    value: "$99 / month",
    detail: "Billed annually — 10 users, unlimited projects, 10,000 AI requests/month",
  },
  {
    label: "Free trial",
    value: "14 days",
    detail: "No setup fees, cancel anytime",
  },
  {
    label: "Platforms",
    value: "Web, iOS, Android",
    detail: "Browser plus native mobile apps for field and office",
  },
  {
    label: "AI answers",
    value: "Every answer is cited",
    detail: "Grounded in a construction knowledge graph with a verifiable source and reasoning path",
  },
  {
    label: "Regions served",
    value: "US, UK, SG, UAE, IN, AU",
    detail: "Sales and customer support coverage",
  },
];

const FAQS = [
  {
    question: "How much does Space AI cost?",
    answer:
      "Space AI has a free plan at $0 per month for 1 user, 3 projects, and 100 AI requests per month. The Professional plan is $99 per month billed annually ($119 billed monthly) for 10 users, unlimited projects, and 10,000 AI requests per month. Enterprise pricing is custom — contact sales@pmspace.ai.",
  },
  {
    question: "Is there a free trial of Space AI?",
    answer:
      "Yes. All plans include a 14-day free trial with no setup fees. You can cancel at any time.",
  },
  {
    question: "Which platforms does Space AI run on?",
    answer:
      "Space AI runs on the web plus native iOS and Android apps, so field teams and office teams work from the same project data.",
  },
  {
    question: "Are Space AI's AI answers verifiable?",
    answer:
      "Yes. Space AI's answers are grounded in a structured construction knowledge graph rather than similarity matching, and every answer includes a verifiable citation and reasoning path.",
  },
];

interface KeyFactsProps {
  /** Visible heading; keep it descriptive for topic extraction. */
  heading?: string;
}

export default function KeyFacts({ heading = "Space AI at a glance" }: KeyFactsProps) {
  return (
    <section aria-labelledby="key-facts-heading" className="border-t border-white/10 bg-white/[0.02]">
      <div className="container mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        <h2
          id="key-facts-heading"
          className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
        >
          {heading}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-white/60">
          Concrete, verifiable facts about Space AI — pricing, platforms, and how its AI answers
          are produced.
        </p>

        <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {FACTS.map((fact) => (
            <div key={fact.label} className="bg-black p-5">
              <dt className="text-xs font-medium uppercase tracking-wider text-white/50">
                {fact.label}
              </dt>
              <dd className="mt-2 text-lg font-semibold text-white">{fact.value}</dd>
              <dd className="mt-1 text-sm leading-6 text-white/60">{fact.detail}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold text-white">Pricing and platform facts</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-white/70">
              <li>
                <span className="font-medium text-white">Free plan:</span> $0/month — 1 user, 3
                projects, 100 AI requests/month.
              </li>
              <li>
                <span className="font-medium text-white">Professional:</span> $99/month billed
                annually ($119 monthly) — 10 users, unlimited projects.
              </li>
              <li>
                <span className="font-medium text-white">Annual billing:</span> saves 17% versus
                monthly billing.
              </li>
              <li>
                <span className="font-medium text-white">Trial:</span> 14 days on all plans, no
                setup fees, cancel anytime.
              </li>
              <li>
                <span className="font-medium text-white">Availability:</span> Web, iOS, and
                Android.
              </li>
            </ul>
            <p className="mt-4 text-sm text-white/50">
              Full plan details:{" "}
              <a
                href={`${SITE_URL}/pricing/`}
                className="text-cyan-300 underline-offset-4 hover:underline"
              >
                construction software pricing
              </a>
              .
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Frequently asked questions</h3>
            <div className="mt-4 space-y-5">
              {FAQS.map((faq) => (
                <div key={faq.question}>
                  <h4 className="text-sm font-semibold text-white">{faq.question}</h4>
                  <p className="mt-1 text-sm leading-6 text-white/65">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQPage markup mirrors the visible questions above */}
      <FAQSchema faqs={FAQS} />
    </section>
  );
}
