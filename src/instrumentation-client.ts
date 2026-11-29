import posthog from "posthog-js";
import { flushPendingEvents } from "@/lib/analytics";
import { getPostHogUiHost } from "@/lib/posthog-region";

const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;

function initPostHog(): void {
  if (typeof posthogKey !== "string" || posthogKey.length === 0) return;
  posthog.init(posthogKey, {
    api_host: "/ph",
    ui_host: getPostHogUiHost(),
    defaults: "2025-11-30",
    capture_pageview: true,
    capture_pageleave: true,
    capture_dead_clicks: true,
    person_profiles: "never",
    loaded: flushPendingEvents,
  });
}

// Defer so analytics never competes with first paint and hydration on slow connections.
if ("requestIdleCallback" in window) {
  window.requestIdleCallback(initPostHog, { timeout: 4000 });
} else {
  setTimeout(initPostHog, 2000);
}
