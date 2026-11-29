import type { PostHog } from "posthog-js";

type Properties = Record<string, unknown>;

const pending: Array<[string, Properties | undefined]> = [];

let client: PostHog | null = null;

/** Downloads posthog-js on demand so it never ships in the initial bundle. */
export async function loadPostHog(): Promise<PostHog> {
  if (client) return client;
  const { default: posthog } = await import("posthog-js");
  client = posthog;
  return posthog;
}

export function capture(eventName: string, properties?: Properties): void {
  if (client?.__loaded) {
    client.capture(eventName, properties);
    return;
  }
  pending.push([eventName, properties]);
}

export function flushPendingEvents(): void {
  if (!client) return;
  for (const [eventName, properties] of pending.splice(0)) {
    client.capture(eventName, properties);
  }
}
