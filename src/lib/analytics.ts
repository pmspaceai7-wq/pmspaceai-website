/**
 * Consent-aware analytics & conversion-event helper for pmspace.ai.
 *
 * $0 stack: forwards events to whichever free providers are configured via env vars
 * (Google Tag Manager dataLayer / GA4 gtag, PostHog, Umami). Nothing is hardcoded,
 * nothing blocks page load, and every call is wrapped so a missing provider can
 * never break the site.
 *
 * Usage (client components only):
 *   import { trackEvent } from "@/lib/analytics";
 *   trackEvent("cta_demo_click", { location: "header" });
 *
 * Consent model (NEXT_PUBLIC_ANALYTICS_CONSENT_MODE):
 *   - "opt-out" (default): events fire unless the visitor explicitly denied consent
 *     or has Do Not Track enabled.
 *   - "opt-in": events fire only after setAnalyticsConsent("granted").
 * Consent is stored under localStorage key `pmspace_consent` and mirrored to a
 * 1st-party cookie so middleware/SSR can read it later.
 */

export type EventProps = Record<string, string | number | boolean | undefined | null>;

const CONSENT_STORAGE_KEY = "pmspace_consent";
const CONSENT_COOKIE_NAME = "pmspace_consent";
const UTM_COOKIE_NAME = "pmspace_utm";
const CONSENT_EVENT = "pmspace:consent";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

type ConsentValue = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    posthog?: { capture: (name: string, props?: EventProps) => void };
    umami?: { track: (name: string, props?: EventProps) => void };
  }
}

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function consentMode(): "opt-in" | "opt-out" {
  const mode = process.env.NEXT_PUBLIC_ANALYTICS_CONSENT_MODE;
  return mode === "opt-in" ? "opt-in" : "opt-out";
}

function readCookie(name: string): string | null {
  if (!isBrowser()) return null;
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function writeCookie(name: string, value: string, maxAgeDays: number): void {
  if (!isBrowser()) return;
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${
    maxAgeDays * 86400
  }; samesite=lax${secure}`;
}

/** Current consent state, or null when the visitor has not decided yet. */
export function getAnalyticsConsent(): ConsentValue | null {
  if (!isBrowser()) return null;
  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === "granted" || stored === "denied") return stored;
  } catch {
    // localStorage can throw in private mode — fall through to cookie.
  }
  const cookie = readCookie(CONSENT_COOKIE_NAME);
  return cookie === "granted" || cookie === "denied" ? cookie : null;
}

/**
 * Record the visitor's analytics consent choice.
 * In "opt-in" mode no events are emitted until this is called with "granted".
 */
export function setAnalyticsConsent(value: ConsentValue): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // ignore private-mode failures; cookie below still works
  }
  writeCookie(CONSENT_COOKIE_NAME, value, 180);
  if (value === "granted") {
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT));
  }
}

/** True when the tracker is allowed to emit events for this visitor. */
export function hasAnalyticsConsent(): boolean {
  if (!isBrowser()) return false;

  // Honour the browser's Do Not Track / Global Privacy Control signal.
  const nav = navigator as Navigator & { doNotTrack?: string | null; globalPrivacyControl?: boolean };
  if (nav.globalPrivacyControl === true || nav.doNotTrack === "1") return false;

  const consent = getAnalyticsConsent();
  if (consentMode() === "opt-in") return consent === "granted";
  return consent !== "denied";
}

/** UTM attributes captured by middleware (cookie) or still present in the URL. */
export function getUtmParams(): EventProps {
  if (!isBrowser()) return {};
  const result: EventProps = {};

  const cookie = readCookie(UTM_COOKIE_NAME);
  if (cookie) {
    try {
      const parsed = JSON.parse(cookie) as EventProps;
      for (const key of Object.keys(parsed)) result[key] = parsed[key];
    } catch {
      // corrupt cookie — ignore
    }
  }

  // Fallback: params may still be in the URL (e.g. first hop before redirect).
  try {
    const params = new URLSearchParams(window.location.search);
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) result[key] = value;
    }
    const ref = params.get("ref");
    if (ref) result.ref = ref;
  } catch {
    // ignore malformed URLs
  }

  return result;
}

function enrich(props?: EventProps): EventProps {
  return {
    page_path: isBrowser() ? window.location.pathname + window.location.search : undefined,
    ...getUtmParams(),
    ...props,
  };
}

/**
 * Fire a conversion / product event on every configured free provider.
 * Never throws and never blocks the page.
 *
 * Common events used on this site:
 *   cta_demo_click, signup_start, contact_form_submit, demo_request,
 *   first_project_view, ecosystem_link_click, delay_preview_interaction
 */
export function trackEvent(name: string, props?: EventProps): void {
  if (!isBrowser() || !hasAnalyticsConsent()) return;
  const payload = enrich(props);
  try {
    // Google Tag Manager / GA4 (GTM container may map this into GA4).
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...payload });
  } catch {
    // ignore
  }
  try {
    if (typeof window.gtag === "function") window.gtag("event", name, payload);
  } catch {
    // ignore
  }
  try {
    window.posthog?.capture(name, payload);
  } catch {
    // ignore
  }
  try {
    window.umami?.track(name, payload);
  } catch {
    // ignore
  }
}

/** Track an SPA navigation as a page view (PostHog/GA4 friendly). */
export function trackPageView(path?: string): void {
  if (!isBrowser() || !hasAnalyticsConsent()) return;
  const pagePath = path || window.location.pathname + window.location.search;
  try {
    window.posthog?.capture("$pageview", { $current_url: window.location.origin + pagePath });
  } catch {
    // ignore
  }
}

/** Convenience helper for primary CTA buttons (demo / trial / contact). */
export function trackCtaClick(
  variant: "cta_demo_click" | "signup_start" | "contact_submit_click" | "ecosystem_link_click",
  location: string
): void {
  trackEvent(variant, { location });
}

/** Subscribe to consent being granted (used to lazy-load opt-in scripts). */
export function onAnalyticsConsentGranted(handler: () => void): () => void {
  if (!isBrowser()) return () => {};
  window.addEventListener(CONSENT_EVENT, handler);
  return () => window.removeEventListener(CONSENT_EVENT, handler);
}
