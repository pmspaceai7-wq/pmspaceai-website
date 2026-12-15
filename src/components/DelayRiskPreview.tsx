"use client";

/**
 * Interactive delay-risk preview (guide: "Show a clean visual preview on the
 * homepage of how pmspace.ai flags a schedule risk before a deadline slips").
 * Pure client-side — no APIs, no backend, $0 to run.
 *
 * Fires `delay_preview_interaction` so we can measure engagement with the
 * proof widget (see src/lib/analytics.ts).
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, CalendarClock, CheckCircle2, TrendingUp } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

type RiskLevel = "low" | "warning" | "critical";

interface Scenario {
  id: RiskLevel;
  label: string;
  riskScore: number;
  forecast: string;
  status: RiskLevel;
  flag: string;
  action: string;
  recoveredDays: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: "low",
    label: "On track",
    riskScore: 18,
    forecast: "Handover: 14 Mar 2026 — on schedule",
    status: "low",
    flag: "No schedule risk detected",
    action: "Continue current sequence — no replanning needed.",
    recoveredDays: "0 days at risk",
  },
  {
    id: "warning",
    label: "Risk emerging",
    riskScore: 61,
    forecast: "Handover: 21 Mar 2026 — 7 days late",
    status: "warning",
    flag: "Concrete pour crew under-allocated for week 11",
    action: "Shift 1 crew from Block B and pull the pour forward 3 days.",
    recoveredDays: "5 of 7 days recoverable",
  },
  {
    id: "critical",
    label: "Deadline slipping",
    riskScore: 88,
    forecast: "Handover: 02 Apr 2026 — 19 days late",
    status: "critical",
    flag: "Inspection sign-off queued behind MEP delay on critical path",
    action: "Pre-book the inspection window and re-sequence MEP handover.",
    recoveredDays: "12 of 19 days recoverable",
  },
];

const STATUS_STYLES: Record<RiskLevel, { ring: string; text: string; badge: string; icon: typeof CheckCircle2 }> = {
  low: {
    ring: "border-emerald-500/40",
    text: "text-emerald-400",
    badge: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
    icon: CheckCircle2,
  },
  warning: {
    ring: "border-amber-500/40",
    text: "text-amber-400",
    badge: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    icon: AlertTriangle,
  },
  critical: {
    ring: "border-red-500/50",
    text: "text-red-400",
    badge: "bg-red-500/10 text-red-300 border-red-500/40",
    icon: AlertTriangle,
  },
};

export default function DelayRiskPreview() {
  const [selected, setSelected] = useState<RiskLevel>("warning");
  const scenario = SCENARIOS.find((s) => s.id === selected)!;
  const styles = STATUS_STYLES[scenario.status];
  const StatusIcon = styles.icon;

  const select = (level: RiskLevel) => {
    setSelected(level);
    trackEvent("delay_preview_interaction", { risk_level: level });
  };

  return (
    <section
      aria-labelledby="delay-risk-preview-heading"
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-black via-[#0a0518] to-black py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-purple-300">
            Delay forecasting preview
          </p>
          <h2
            id="delay-risk-preview-heading"
            className="mt-3 text-3xl sm:text-4xl font-bold text-white"
          >
            See a schedule risk flagged{" "}
            <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
              before the deadline slips
            </span>
          </h2>
          <p className="mt-4 text-white/70">
            Space AI watches crew allocation, inspections, and critical-path logic —
            then tells you what to change, not just what went wrong. Pick a scenario:
          </p>
        </div>

        {/* Scenario switcher */}
        <div
          role="tablist"
          aria-label="Delay scenarios"
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {SCENARIOS.map((s) => {
            const active = s.id === selected;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => select(s.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  active
                    ? "border-purple-400/60 bg-purple-500/20 text-white"
                    : "border-white/15 bg-white/5 text-white/70 hover:text-white hover:border-white/30"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Preview card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={scenario.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className={`mt-8 mx-auto max-w-4xl rounded-2xl border bg-white/[0.04] p-6 sm:p-8 ${styles.ring}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${styles.badge}`}>
                  <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  {scenario.status === "low"
                    ? "LOW RISK"
                    : scenario.status === "warning"
                      ? "MEDIUM RISK"
                      : "HIGH RISK"}
                </span>
                <span className="text-xs text-white/50">Tower B — Structural frame</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <CalendarClock className="h-4 w-4 text-purple-300" aria-hidden="true" />
                {scenario.forecast}
              </div>
            </div>

            {/* Risk score bar */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/60">AI delay-risk score</span>
                <span className={`font-semibold ${styles.text}`}>{scenario.riskScore} / 100</span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={scenario.riskScore}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Delay risk score"
                className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10"
              >
                <motion.div
                  key={`bar-${scenario.id}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${scenario.riskScore}%` }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className={`h-full rounded-full ${
                    scenario.status === "low"
                      ? "bg-emerald-400"
                      : scenario.status === "warning"
                        ? "bg-amber-400"
                        : "bg-red-500"
                  }`}
                />
              </div>
            </div>

            {/* Flag + prescribed action */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                  What the AI flags
                </p>
                <p className={`mt-2 flex items-start gap-2 text-sm ${styles.text}`}>
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-white/90">{scenario.flag}</span>
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                  Recommended action
                </p>
                <p className="mt-2 flex items-start gap-2 text-sm text-white/90">
                  <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-purple-300" aria-hidden="true" />
                  {scenario.action}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <p className="text-sm text-white/60">
                <span className={`font-semibold ${styles.text}`}>{scenario.recoveredDays}</span>{" "}
                — recovered by acting on the forecast, not the retrospective.
              </p>
              <a
                href="/construction-software-demo/"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              >
                See it on your schedule
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="mt-6 text-center text-xs text-white/40">
          Illustrative preview based on typical critical-path signals. Actual forecasts
          depend on your schedule data and project setup.
        </p>
      </div>
    </section>
  );
}
