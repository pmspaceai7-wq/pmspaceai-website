"use client";

/**
 * Loads free, env-configured analytics providers after interactive and only
 * when the visitor's consent allows it. See src/lib/analytics.ts.
 *
 * Every provider is opt-in via env var — with no env vars set, this component
 * loads nothing and the site behaves exactly as before.
 *   NEXT_PUBLIC_GA4_ID            e.g. G-XXXXXXXXXX
 *   NEXT_PUBLIC_CLARITY_ID        Microsoft Clarity project id (heatmaps/recordings)
 *   NEXT_PUBLIC_POSTHOG_KEY       PostHog project API key (funnels/activation)
 *   NEXT_PUBLIC_POSTHOG_HOST      defaults to https://us.i.posthog.com
 *   NEXT_PUBLIC_UMAMI_SCRIPT_URL  e.g. https://cloud.umami.is/script.js
 *   NEXT_PUBLIC_UMAMI_WEBSITE_ID  Umami website id
 */

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  hasAnalyticsConsent,
  onAnalyticsConsentGranted,
  trackPageView,
} from "@/lib/analytics";

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

let providersInitialized = false;

function loadScript(src: string, id?: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (id && document.getElementById(id)) return resolve();
    const existing = Array.from(document.scripts).find((s) => s.src === src);
    if (existing) return resolve();
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    if (id) script.id = id;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });
}

async function initProviders(): Promise<void> {
  if (providersInitialized || typeof window === "undefined") return;
  providersInitialized = true;

  // GA4 (optional — GTM may already contain GA4; set this only for direct gtag loading)
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID;
  if (ga4Id) {
    try {
      await loadScript(`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`, "ga4-src");
      window.dataLayer = window.dataLayer || [];
      const w = window as Window & { gtag?: (...args: unknown[]) => void };
      if (typeof w.gtag !== "function") {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).gtag = function () {
          // eslint-disable-next-line prefer-rest-params
          (window as any).dataLayer.push(arguments);
        };
      }
      window.gtag!("js", new Date());
      window.gtag!("config", ga4Id, { send_page_view: false });
    } catch {
      // ignore — never break the page for analytics
    }
  }

  // Microsoft Clarity (free heatmaps & session recordings)
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;
  if (clarityId) {
    try {
      // Official Clarity stub snippet, consent-gated.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const w = window as any;
      w.clarity =
        w.clarity ||
        function (...args: unknown[]) {
          (w.clarity.q = w.clarity.q || []).push(args);
        };
      await loadScript(`https://www.clarity.ms/tag/${clarityId}`, "ms-clarity");
    } catch {
      // ignore
    }
  }

  // PostHog (funnels & activation — free tier)
  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (posthogKey) {
    try {
      const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";
      await loadScript(`${host.replace(/\/$/, "")}/static/array.js`, "posthog-src");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const ph = (window as any).posthog;
      if (ph && typeof ph.init === "function" && !ph.__loaded) {
        ph.init(posthogKey, {
          api_host: host,
          capture_pageview: false,
          capture_pageleave: true,
          person_profiles: "identified_only",
        });
        ph.__loaded = true;
        trackPageView();
      }
    } catch {
      // ignore
    }
  }

  // Umami (cookieless, privacy-first pageviews)
  const umamiScript = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL;
  const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  if (umamiScript && umamiWebsiteId) {
    try {
      const script = document.createElement("script");
      script.src = umamiScript;
      script.defer = true;
      script.setAttribute("data-website-id", umamiWebsiteId);
      document.head.appendChild(script);
    } catch {
      // ignore
    }
  }
}

export default function AnalyticsScripts() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  // Load providers once consent allows (immediately in opt-out mode).
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (hasAnalyticsConsent()) {
      void initProviders();
      return;
    }
    return onAnalyticsConsentGranted(() => {
      void initProviders();
    });
  }, []);

  // Fire a page view on every client-side navigation.
  useEffect(() => {
    if (lastPath.current === pathname) return;
    const isFirst = lastPath.current === null;
    lastPath.current = pathname;
    if (isFirst && process.env.NODE_ENV === "production") return; // initial view handled by initProviders
    trackPageView(pathname);
  }, [pathname]);

  return null;
}
