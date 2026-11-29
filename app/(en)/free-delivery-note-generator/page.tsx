import type { Metadata } from "next";
import { GeneratorPage } from "@/components/sections/generator/GeneratorPage";
import { DOC_PAGES } from "@/lib/i18n/pages/generator/documents-en";
import { alternatesFor } from "@/lib/i18n/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  ...DOC_PAGES.delivery_note.meta,
  path: "/free-delivery-note-generator",
  image: "/og-generator.png",
  locale: "en",
  languages: alternatesFor("delivery_note"),
});

/** The free delivery note generator (G page, task S8 mode "delivery_note"). English only for now. */
export default function Page() {
  return <GeneratorPage locale="en" doc="delivery_note" />;
}
