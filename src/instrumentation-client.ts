import { flushPendingEvents, loadPostHog } from "@/lib/analytics";
import { getPostHogUiHost } from "@/lib/posthog-region";

const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;

async function initPostHog(): Promise<void> {
  if (typeof posthogKey !== "string" || posthogKey.length === 0) return;
  const posthog = await loadPostHog();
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

// Defer download + init so analytics never competes with first paint and hydration.
if ("requestIdleCallback" in window) {
  window.requestIdleCallback(() => void initPostHog(), { timeout: 4000 });
} else {
  setTimeout(() => void initPostHog(), 2000);
}
