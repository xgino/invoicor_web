/**
 * Installs from paid ads, without cookies (ROADMAP R96). A visitor who arrives from an ad
 * (`?utm_source=meta`) gets App Store links with the ad network in front of the campaign name:
 * `ct=hero` becomes `ct=meta-hero`. App Store Connect then shows installs from Meta ads for every
 * visitor, whether or not they accepted cookies: nothing is stored in the browser and nothing is
 * sent to Meta; only the App Store link changes.
 */

/** utm_source values (lowercase) and the prefix they get. Add Google Ads, TikTok… here later. */
const AD_SOURCES: Record<string, string> = {
  meta: "meta",
  facebook: "meta",
  fb: "meta",
  instagram: "meta",
  ig: "meta",
};

/** The prefix for this visit's ad network, from the landing page's query string, or null. */
export function adPrefix(search: string): string | null {
  const source = new URLSearchParams(search).get("utm_source")?.trim().toLowerCase();
  return (source && AD_SOURCES[source]) || null;
}

/** The App Store link with `ct` prefixed, e.g. hero → meta-hero (Apple's 40-character limit kept). */
export function withAdCampaign(href: string, prefix: string): string {
  const url = new URL(href);
  const ct = url.searchParams.get("ct") || "invoicor.com";
  if (ct.startsWith(`${prefix}-`)) return href;
  url.searchParams.set("ct", `${prefix}-${ct}`.slice(0, 40));
  return url.toString();
}
