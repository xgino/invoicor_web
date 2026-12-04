import type { Metadata } from "next";
import { AffiliatePage, affiliateMeta } from "@/components/sections/affiliate/AffiliatePage";
import { alternatesFor } from "@/lib/i18n/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  ...affiliateMeta("en"),
  path: "/affiliate",
  languages: alternatesFor("affiliate"),
});

/** Affiliate program (P6), English. Text: lib/i18n/pages/affiliate/en.ts. */
export default function Page() {
  return <AffiliatePage locale="en" />;
}
