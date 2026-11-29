"use client";

import { useReportWebVitals } from "next/web-vitals";
import { capture } from "@/lib/analytics";

const WEB_VITAL_NAMES = new Set(["CLS", "FCP", "FID", "INP", "LCP", "TTFB"]);

/**
 * Sends Core Web Vitals as `$web_vitals` with `$web_vitals_<METRIC>_value` properties
 * so HogQL in `getVitalsQueries` matches PostHog's web analytics shape.
 */
export function WebVitals() {
  useReportWebVitals((metric) => {
    if (!WEB_VITAL_NAMES.has(metric.name)) return;
    capture("$web_vitals", {
      [`$web_vitals_${metric.name}_value`]: metric.value,
    });
  });

  return null;
}
