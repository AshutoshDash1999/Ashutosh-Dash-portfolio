import posthog from "posthog-js";

type Properties = Record<string, unknown>;

const pending: Array<[string, Properties | undefined]> = [];

export function capture(eventName: string, properties?: Properties): void {
  if (posthog.__loaded) {
    posthog.capture(eventName, properties);
    return;
  }
  pending.push([eventName, properties]);
}

export function flushPendingEvents(): void {
  for (const [eventName, properties] of pending.splice(0)) {
    posthog.capture(eventName, properties);
  }
}
