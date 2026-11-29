"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { useTrackEvent } from "@/hooks/useTrackEvent";

export function UtmTracker(): null {
  const { trackEvent } = useTrackEvent();
  const searchParams = useSearchParams();
  const trackedRef = useRef(false);

  useEffect(() => {
    if (trackedRef.current) return;
    const utmSource = searchParams.get("utm_source");
    if (!utmSource) return;
    trackEvent("utm_source_detected", { utm_source: utmSource });
    trackedRef.current = true;
  }, [searchParams, trackEvent]);

  return null;
}
