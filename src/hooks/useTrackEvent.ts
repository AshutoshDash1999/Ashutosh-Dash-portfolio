import { capture } from "@/lib/analytics";

export function useTrackEvent(): {
  trackEvent: (eventName: string, properties?: Record<string, unknown>) => void;
} {
  return { trackEvent: capture };
}
