"use client";

/**
 * Lightweight analytics event helper.
 *
 * Sends named events to GA4/gtag when present, and to GTM via dataLayer.
 * Do not include PII (emails, message bodies, form values).
 */
export function trackEvent(name, params = {}) {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", name, params);
    }

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: name, ...params });
    }
  } catch {
    // Intentionally no-op: analytics must never break UI.
  }
}
