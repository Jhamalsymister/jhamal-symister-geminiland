/**
 * Vercel Web Analytics integration for GeminIsland.
 * Automatically tracks page views and provides custom event tracking.
 */
import { inject } from "@vercel/analytics";

/**
 * Initialize Vercel Web Analytics.
 * This should be called once when the application starts.
 */
export function initAnalytics() {
  inject({
    mode: "auto", // auto-detect environment (production vs development)
    debug: false, // set to true for debugging in development
  });
}
