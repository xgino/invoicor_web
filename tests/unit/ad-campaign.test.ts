import { describe, expect, it } from "vitest";
import { adPrefix, withAdCampaign } from "@/lib/ad-campaign";
import { appStoreLink } from "@/lib/config";

describe("ad campaign links (no cookies)", () => {
  it("knows Meta's sources, in any case, and nothing else", () => {
    for (const s of ["meta", "Facebook", "fb", "instagram", "IG"]) {
      expect(adPrefix(`?utm_source=${s}&utm_medium=paid`)).toBe("meta");
    }
    expect(adPrefix("?utm_source=reddit")).toBeNull();
    expect(adPrefix("?fbclid=abc")).toBeNull(); // an organic Facebook share is not an ad
    expect(adPrefix("")).toBeNull();
  });

  it("puts the network in front of the campaign, once", () => {
    const once = withAdCampaign(appStoreLink("hero"), "meta");
    expect(new URL(once).searchParams.get("ct")).toBe("meta-hero");
    expect(withAdCampaign(once, "meta")).toBe(once);
    expect(new URL(once).searchParams.get("pt")).toBe(
      new URL(appStoreLink()).searchParams.get("pt"),
    );
  });

  it("keeps Apple's 40-character limit and names a link without a campaign", () => {
    const long = withAdCampaign(appStoreLink("template-a-very-long-template-name-here"), "meta");
    expect(new URL(long).searchParams.get("ct")).toHaveLength(40);
    const plain = withAdCampaign("https://apps.apple.com/app/id6761840276", "meta");
    expect(new URL(plain).searchParams.get("ct")).toBe("meta-invoicor.com");
  });
});
