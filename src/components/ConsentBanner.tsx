"use client";

/**
 * Minimal, privacy-respecting consent banner for analytics.
 * Rendered only when NEXT_PUBLIC_CONSENT_BANNER === "true" and the visitor
 * has not made a choice yet. Choice is stored by src/lib/analytics.ts.
 */
import { useEffect, useState } from "react";
import { getAnalyticsConsent, setAnalyticsConsent } from "@/lib/analytics";

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_CONSENT_BANNER !== "true") return;
    if (getAnalyticsConsent() === null) setVisible(true);
  }, []);

  if (!visible) return null;

  const decide = (value: "granted" | "denied") => {
    setAnalyticsConsent(value);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Analytics consent"
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-white/10 bg-[#0f0f17]/95 backdrop-blur px-4 py-4 sm:px-6"
    >
      <div className="mx-auto max-w-4xl flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6">
        <p className="text-sm text-white/80 flex-1">
          We use privacy-friendly analytics (Google Tag Manager / Clarity / PostHog)
          to understand which pages help you most. No ad pixels, no data selling.{" "}
          <a href="/cookie-policy/" className="underline text-white/60 hover:text-white">
            Cookie policy
          </a>
        </p>
        <div className="flex gap-3 shrink-0">
          <button
            type="button"
            onClick={() => decide("denied")}
            className="px-4 py-2 text-sm rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => decide("granted")}
            className="px-4 py-2 text-sm rounded-md bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium hover:opacity-90 transition-opacity"
          >
            Accept analytics
          </button>
        </div>
      </div>
    </div>
  );
}
