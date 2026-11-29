import type { Metadata } from "next";
import { GeneratorPage } from "@/components/sections/generator/GeneratorPage";
import { DOC_PAGES } from "@/lib/i18n/pages/generator/documents-en";
import { alternatesFor } from "@/lib/i18n/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  ...DOC_PAGES.work_order.meta,
  path: "/free-work-order-generator",
  image: "/og-generator.png",
  locale: "en",
  languages: alternatesFor("work_order"),
});

/** The free work order generator (G page, task S8 mode "work_order"). English only for now. */
export default function Page() {
  return <GeneratorPage locale="en" doc="work_order" />;
}
