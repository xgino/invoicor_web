/**
 * The only place that sends analytics events (ROADMAP chunk 14c). Components never call
 * PostHog or GA directly, so swapping tools or adding cookie consent is a change in one file.
 *
 * Event names follow `area_action`, e.g. `cta_click`, `nav_app_click`, `gen_generate`.
 */
export type EventProps = Record<string, string | number | boolean | undefined>;

export function track(event: string, props: EventProps = {}): void {
  if (typeof window === "undefined") return;
  window.posthog?.capture(event, props);
}

/**
 * A click on any App Store link (button, badge, locked template, sticky bar…), sent to Meta as a
 * `Lead`: the conversion Meta ads optimise for (ROADMAP R97). Meta can't see the install itself,
 * which happens in the App Store. PostHog already gets the same click as `cta_click`/`gen_app_click`.
 */
export function trackAppStoreClick(campaign: string): void {
  if (typeof window === "undefined") return;
  window.fbq?.("track", "Lead", { content_name: "app_store_click", content_category: campaign });
}
