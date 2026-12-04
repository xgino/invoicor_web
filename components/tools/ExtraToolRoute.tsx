import type { Metadata } from "next";
import { extraToolVersions, getExtraTool } from "@/lib/tools/extra";
import { buildMetadata } from "@/lib/seo";

export { ExtraToolPage } from "./ToolPage";

/**
 * A TL tool's route file (app/(en)/tools/{slug}/page.tsx; tests/unit/tools-extra.test.ts):
 *   export const metadata = extraToolMetadata("{slug}");
 *   export default function Page() { return <ExtraToolPage slug="{slug}" />; }
 */
export function extraToolMetadata(slug: string): Metadata {
  const t = getExtraTool(slug);
  if (!t) throw new Error(`content/tools.json has no "${slug}"`);
  return buildMetadata({
    title: t.title,
    description: t.meta_description,
    path: `/tools/${t.slug}`,
    languages: extraToolVersions(t.key),
  });
}
