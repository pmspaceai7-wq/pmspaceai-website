"use client";

/**
 * Site-wide conversion CTA tracker (delegated — one listener catches every CTA,
 * including the ones rendered deep inside page templates).
 *
 * Fired events:
 *   cta_demo_click      -> any link to /construction-software-demo/
 *   signup_start        -> any link to /try-it-now/
 *   contact_submit_click-> /contact-sales/, /contact-specialists/, /e-signature-demo/
 *   ecosystem_link_click-> links to the sister Space products (spacecapture/spacelean)
 *
 * Every event includes `location` (anchor text + current path) and inherits UTM
 * attributes from src/lib/analytics.ts.
 */
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

const DEMO_PATHS = ["/construction-software-demo"];
const TRIAL_PATHS = ["/try-it-now"];
const CONTACT_PATHS = ["/contact-sales", "/contact-specialists", "/e-signature-demo"];
const ECOSYSTEM_HOSTS = ["spacecapture.ai", "spacelean.ai"];

function label(el: Element): string {
  const text = (el.textContent || "").replace(/\s+/g, " ").trim();
  return text.slice(0, 48) || "unnamed";
}

export default function CtaTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      try {
        const target = event.target as Element | null;
        if (!target || typeof target.closest !== "function") return;
        const anchor = target.closest("a[href]");
        if (!anchor) return;

        const href = anchor.getAttribute("href") || "";
        if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

        const isExternal = href.startsWith("http");
        let path = href;
        let host = "";
        if (isExternal) {
          try {
            const url = new URL(href);
            path = url.pathname;
            host = url.hostname.replace(/^www\./, "");
          } catch {
            return;
          }
        }

        const location = `${label(anchor)} @ ${window.location.pathname}`;
        const where = { location };

        if (isExternal) {
          if (ECOSYSTEM_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) {
            trackEvent("ecosystem_link_click", { ...where, target_host: host });
          }
          return;
        }

        const normalized = path.replace(/\/+$/, "") || "/";
        if (DEMO_PATHS.includes(normalized)) {
          trackEvent("cta_demo_click", where);
        } else if (TRIAL_PATHS.includes(normalized)) {
          trackEvent("signup_start", where);
        } else if (CONTACT_PATHS.includes(normalized)) {
          trackEvent("contact_submit_click", where);
        }
      } catch {
        // never let analytics break navigation
      }
    };

    // Capture phase: runs before React/Next router.push() updates the URL, so
    // `location`/`page_path` attribute the click to the page it happened on.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
