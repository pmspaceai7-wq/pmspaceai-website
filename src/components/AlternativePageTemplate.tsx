"use client";

// src/components/AlternativePageTemplate.tsx
// Generic, dossier-driven alternative page used by all /alternatives/* routes.
// PDF task 39–45: competitor comparison pages built from the central dossier registry.

import { motion } from "framer-motion";
import {
  CheckCircle,
  XCircle,
  ArrowRight,
  Zap,
  DollarSign,
  Users,
  Building,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";
import AlternativeFAQ from "@/components/AlternativeFAQ";
import { getDossier } from "@/lib/competitorDossiers";
import { getCompetitorFAQs } from "@/lib/competitor-faqs";
import { pageStats } from "@/lib/page-stats";
import { pageQuotes } from "@/lib/page-quotes";
import MigrationCta from "@/components/MigrationCta";
import SwitcherTestimonials from "@/components/SwitcherTestimonials";
import PageLastUpdated from "@/components/PageLastUpdated";

interface AlternativePageTemplateProps {
  slug: string;
}

const ratingLabel = (rating: number) =>
  rating >= 4 ? "Strong" : rating === 3 ? "Partial" : rating >= 1 ? "Limited" : "None";

export default function AlternativePageTemplate({ slug }: AlternativePageTemplateProps) {
  const dossier = getDossier(slug);

  if (!dossier) {
    return (
      <div className="bg-black text-white min-h-screen flex items-center justify-center">
        <p className="text-white/60">Comparison page coming soon.</p>
      </div>
    );
  }

  const name = dossier.name;
  const stats = pageStats[`/alternatives/${slug}-alternative`] ?? [];
  const quotes = pageQuotes[`/alternatives/${slug}-alternative`] ?? [];
  const faqs = getCompetitorFAQs(slug);

  const comparisonData = dossier.featureRatings.map((f) => ({
    feature: f.name,
    pmspace: f.rating >= 4 ? (true as const) : (f.rating >= 2 ? "Partial" : (false as const)),
    competitor: f.rating <= 1 ? (false as const) : (f.rating === 2 ? "Limited" : (true as const)),
  }));

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero */}
      <section className="container mx-auto px-4 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-4xl mx-auto"
        >
          <span className="inline-block px-3 py-1.5 bg-green-500/20 border border-green-500/30 rounded-full text-green-300 text-xs font-medium mb-4">
            Smarter Construction Management
          </span>
          <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-4">
            Best {name} Alternative: A Smarter Way to Manage Construction Projects
          </h1>
          <p className="text-base md:text-lg text-white/70 font-light mb-6 max-w-3xl mx-auto">
            {name} is a well-known name in construction management software. However, as projects
            grow in complexity, many teams start to feel its limitations. Gaps in real-time cost
            visibility, limited flexibility, and fragmented workflows often lead to inefficiencies
            that slow down execution and impact profitability.
          </p>
          <p className="text-base md:text-lg text-white/70 font-light mb-8 max-w-3xl mx-auto">
            If you are searching for a {name} alternative, you are likely looking for better
            visibility, stronger cost control, and more scalable workflows. This page breaks down
            where {name} falls short and how a modern solution like Space AI can help you manage
            projects more efficiently and deliver better outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/construction-software-demo/">
              <button className="bg-white text-black font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <Link href="/compare/">
              <button className="bg-white/10 border border-white/30 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-colors">
                See Full Comparison
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Why look for an alternative */}
      <section className="container mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Why Look for a {name} Alternative
          </h2>
          <div className="space-y-4 text-white/70">
            <p>
              {name} works well for certain use cases, but it may not meet the needs of teams
              handling complex or large-scale projects. As construction projects become more
              data-driven and fast-paced, limitations in flexibility, integration, and real-time
              insights become more apparent.
            </p>
            <p>{dossier.positioning}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            {dossier.commonComplaints.map((complaint, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex items-start gap-3 bg-gray-900/50 border border-red-500/20 rounded-xl p-4"
              >
                <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/80">{complaint}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Common limitations */}
      <section className="container mx-auto px-4 py-10">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl md:text-3xl font-bold text-white mb-6"
          >
            Common Limitations of {name}
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            {dossier.weaknesses.map((weakness, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-900/50 border border-red-500/20 rounded-xl p-6"
              >
                <AlertCircle className="w-8 h-8 text-red-400 mb-3" />
                <h3 className="text-lg font-semibold text-white mb-2">{weakness}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Snapshot stats */}
      <section className="container mx-auto px-4 py-10">
        <div className="grid md:grid-cols-4 gap-4">
          {[
            { icon: Building, label: "Category", value: name, subtext: dossier.category.replace("-", " ") },
            { icon: Zap, label: "AI Automation", value: "Space AI: Yes", subtext: `${name}: ${ratingLabel(dossier.featureRatings.find((f) => f.name.includes("AI"))?.rating ?? 0)}` },
            { icon: DollarSign, label: "Entry Pricing", value: dossier.pricing.startingPrice, subtext: dossier.pricing.freeOption },
            { icon: Users, label: "Best For", value: `${dossier.bestFor.length} segments`, subtext: "See full breakdown below" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-900/50 border border-white/10 rounded-xl p-5 text-center"
            >
              <stat.icon className="w-6 h-6 text-purple-400 mx-auto mb-2" />
              <p className="text-lg font-bold text-white break-words">{stat.value}</p>
              <p className="text-sm text-white/60">{stat.label}</p>
              <p className="text-xs text-green-400">{stat.subtext}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quick comparison table */}
      <section className="container mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Space AI vs {name} Feature Comparison
          </h2>
        </motion.div>

        <div className="bg-gray-900/50 border border-white/10 rounded-xl overflow-hidden">
          <div className="grid grid-cols-3 gap-4 p-4 bg-gray-800/50 border-b border-white/10">
            <div className="text-sm font-medium text-white/80">Capability</div>
            <div className="text-center">
              <span className="text-purple-400 font-semibold">Space AI</span>
            </div>
            <div className="text-center">
              <span className="text-white/60">{name}</span>
            </div>
          </div>
          {comparisonData.map((row, index) => (
            <div
              key={index}
              className={`grid grid-cols-3 gap-4 p-4 ${
                index !== comparisonData.length - 1 ? "border-b border-white/5" : ""
              }`}
            >
              <div className="text-sm text-white/80">{row.feature}</div>
              <div className="text-center">
                {row.pmspace === true ? (
                  <CheckCircle className="w-5 h-5 text-green-400 mx-auto" />
                ) : (
                  <span className="text-yellow-400 text-xs">{row.pmspace}</span>
                )}
              </div>
              <div className="text-center">
                {row.competitor === true ? (
                  <CheckCircle className="w-5 h-5 text-green-400 mx-auto" />
                ) : row.competitor === false ? (
                  <XCircle className="w-5 h-5 text-red-400 mx-auto" />
                ) : (
                  <span className="text-yellow-400 text-xs">{row.competitor}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed comparison */}
      <section className="container mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Space AI vs {name} — Detailed Comparison
          </h2>
        </motion.div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] bg-gray-900/50 border border-white/10 rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-gray-800/50 border-b border-white/10">
                <th className="p-4 text-left text-sm font-medium text-white/80">Feature</th>
                <th className="p-4 text-center text-sm font-medium text-purple-400">Space AI</th>
                <th className="p-4 text-center text-sm font-medium text-white/60">{name}</th>
              </tr>
            </thead>
            <tbody>
              {[
                { feature: "Pricing model", spaceai: "Transparent per-user pricing, all features included", competitor: dossier.pricing.model },
                { feature: "Starting price", spaceai: "Free tier available for evaluation", competitor: dossier.pricing.startingPrice },
                { feature: "Enterprise cost", spaceai: "Quoted per organisation", competitor: dossier.pricing.enterpriseCost },
                { feature: "Free option", spaceai: "Yes — free tier", competitor: dossier.pricing.freeOption },
                { feature: "Contract", spaceai: "See pricing page for current terms", competitor: dossier.pricing.contract },
                ...dossier.featureRatings.map((f) => ({
                  feature: f.name,
                  spaceai: ratingLabel(5),
                  competitor: ratingLabel(f.rating),
                })),
              ].map((row, i, arr) => (
                <tr key={i} className={i !== arr.length - 1 ? "border-b border-white/5" : ""}>
                  <td className="p-4 text-sm text-white/80">{row.feature}</td>
                  <td className="p-4 text-sm text-white/70 text-center">{row.spaceai}</td>
                  <td className="p-4 text-sm text-white/60 text-center">{row.competitor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-center text-sm text-white/50 mt-4 max-w-2xl mx-auto">
          <strong>Bottom line:</strong> {name} rates strongest on{" "}
          {dossier.featureRatings
            .filter((f) => f.rating >= 4)
            .map((f) => f.name)
            .join(", ") || "its core capabilities"}
          . Space AI targets the same job with AI-native document, scheduling
          and cost workflows — verify both against independent reviews and a
          hands-on trial.
        </p>
      </section>

      {/* Who should / shouldn't switch */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8"
        >
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Who Should Switch from {name}
            </h2>
            <div className="space-y-3">
              {dossier.bestFor.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-white/80">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Who Shouldn&apos;t Switch
            </h2>
            <div className="space-y-3">
              {dossier.notIdealFor.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-white/80">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Migration path */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Migration Path from {name} to Space AI
          </h2>
          <div className="space-y-4">
            {dossier.migrationNotes.map((note, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-gray-900/50 border border-white/10 rounded-xl p-4"
              >
                <ArrowRight className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/80">{note}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Why Space AI — dossier-specific */}
      <section className="container mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Why Space AI Is a Strong {name} Alternative
          </h2>
          <p className="text-white/70 mb-5 max-w-3xl">
            {dossier.positioning} Space AI approaches the same job differently:
            connected documents, cost, schedule and field workflows on one
            platform, with AI assistance built in rather than added on.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {dossier.strengths.slice(0, 3).map((strength) => (
              <div
                key={strength}
                className="bg-gray-900/50 border border-green-500/20 rounded-xl p-5"
              >
                <p className="text-sm text-white/80">{strength}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-white/60 mt-5">
            These are Space AI&apos;s own published strengths — evaluate them
            against independent reviews and a hands-on trial before deciding.
          </p>
        </motion.div>
      </section>

      <SwitcherTestimonials competitor={name} />
      <MigrationCta competitor={name} />

      {/* Cited statistics */}
      {stats.length > 0 && (
        <section className="container mx-auto px-4 py-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">
              Why Industry Data Supports Switching
            </h2>
            <div className="space-y-4">
              {stats.map((stat, i) => (
                <p
                  key={i}
                  className="text-sm leading-relaxed text-white/70 bg-gray-900/30 border border-white/5 rounded-xl p-5"
                >
                  <strong className="text-white/90">{stat.claim}.</strong> According to{" "}
                  {stat.source}, {stat.statistic}. {stat.context}
                </p>
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* Expert quotes */}
      {quotes.length > 0 && (
        <section className="container mx-auto px-4 py-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">
              What Industry Experts Say
            </h2>
            <div className="space-y-6">
              {quotes.map((q, i) => (
                <div key={i} className="bg-gray-900/30 border border-white/5 rounded-xl p-6">
                  <p className="text-sm leading-relaxed text-white/80 italic">
                    &ldquo;{q.quote},&rdquo; says {q.name}, {q.title} at {q.organization}.
                  </p>
                  <p className="text-sm text-white/60 mt-3">{q.context}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* Sources, dates and limitations (task 48) */}
      <section className="container mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto rounded-xl border border-white/10 bg-white/5 p-6"
        >
          <h2 className="text-xl md:text-2xl font-bold text-white">
            Sources, dates and limitations
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li>
              <strong className="text-white/90">Review date:</strong> last
              reviewed December 2026. Product capabilities and pricing change —
              verify current details with each vendor before purchase.
            </li>
            <li>
              <strong className="text-white/90">Sources:</strong> feature
              ratings, strengths, weaknesses and pricing context are based on
              publicly available vendor information, published product
              documentation and public pricing pages at the time of review.
              Figures are not vendor-supplied and have not been independently
              audited.
            </li>
            <li>
              <strong className="text-white/90">Pricing:</strong> all pricing
              figures are indicative list prices. Actual cost varies by vendor,
              region, contract length, module selection and negotiation —
              confirm directly with the vendor.
            </li>
            <li>
              <strong className="text-white/90">Migration notes:</strong> effort
              ranges are general guidance based on typical projects, not a
              guarantee of timeline or outcome for any specific migration.
            </li>
            <li>
              <strong className="text-white/90">Authorship:</strong> this page is
              published by Space AI, a vendor in this market. Read it alongside
              independent reviews and reference calls before making a decision.
            </li>
          </ul>
          <div className="mt-5">
            <PageLastUpdated />
          </div>
        </motion.div>
      </section>

      {/* FAQ */}
      <AlternativeFAQ competitorName={name} faqs={faqs} />

      {/* Final CTA */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-500/30 rounded-2xl p-8 md:p-12 text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Upgrade to a Smarter Construction Platform with Space AI
          </h2>
          <p className="text-white/70 mb-6 max-w-2xl mx-auto">
            If you are looking for a {name} alternative that offers better visibility, stronger cost
            control, and seamless workflows, Space AI is built for you.
          </p>
          <Link href="/construction-software-demo/">
            <button className="bg-white text-black font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
              Take Control of Your Projects Today
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
