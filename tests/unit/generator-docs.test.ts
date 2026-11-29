import { describe, expect, it } from "vitest";
import { LOCALES } from "@/lib/i18n/config";
import { DOC_KEYS, docText } from "@/lib/i18n/pages/generator/documents";
import { ROUTES } from "@/lib/i18n/routes";

/** The document generator pages (G2–G10): a local URL exactly when its text is written. */
describe("document generator pages per language", () => {
  it("has a URL in ROUTES for every written page, and text for every URL", () => {
    const bad = LOCALES.flatMap((l) =>
      DOC_KEYS.filter((k) => Boolean(ROUTES[k][l]) !== Boolean(docText(l, k))).map(
        (k) => `${l}:${k}`,
      ),
    );
    expect(bad).toEqual([]);
  });

  it("keeps titles and descriptions within what Google shows, and unique", () => {
    const metas = LOCALES.flatMap((l) =>
      DOC_KEYS.flatMap((k) => (docText(l, k) ? [docText(l, k)!.meta] : [])),
    );
    expect(metas.filter((m) => m.title.length > 60 || m.description.length > 155)).toEqual([]);
    expect(new Set(metas.map((m) => m.title)).size).toBe(metas.length);
  });
});
