"use client";

import { useEffect } from "react";
import { adPrefix, withAdCampaign } from "@/lib/ad-campaign";

/**
 * Read once per visit, from the page the ad opened. Kept in memory only (no storage, so no consent
 * needed): links inside the site change the URL without a reload, and the utm_ part is gone by then.
 */
let prefix: string | null | undefined;

/**
 * Runs for every visitor, with or without cookie consent: just before an App Store link is followed,
 * it puts the ad network in front of the link's campaign name (lib/ad-campaign.ts).
 */
export function AdCampaign() {
  useEffect(() => {
    if (prefix === undefined) prefix = adPrefix(window.location.search);
    if (!prefix) return;
    const p = prefix;
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(
        'a[href*="apps.apple.com"]',
      );
      if (link) link.href = withAdCampaign(link.href, p);
    }
    // Capture phase: before the browser follows the link and before the Meta `Lead` reads `ct`.
    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("auxclick", onClick, { capture: true });
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("auxclick", onClick, { capture: true });
    };
  }, []);

  return null;
}
