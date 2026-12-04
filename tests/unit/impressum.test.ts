import { describe, expect, it } from "vitest";
import { COMPANY, impressumReady } from "@/lib/config";
import { IMPRESSUM } from "@/lib/i18n/pages/impressum";
import { ROUTES } from "@/lib/i18n/routes";

const FILLED = {
  ...COMPANY,
  legalName: "Invoicor",
  legalForm: "eenmanszaak" as const,
  person: "Vorname Nachname",
  street: "Straat 1",
  postcode: "1234 AB",
  city: "Stad",
  kvk: "12345678",
};

describe("German Impressum (ROADMAP H7)", () => {
  it("is only built once every required detail is filled", () => {
    expect(impressumReady(FILLED)).toBe(true);
    for (const k of ["legalName", "legalForm", "person", "street", "postcode", "city", "kvk"]) {
      expect(impressumReady({ ...FILLED, [k]: "" }), k).toBe(false);
    }
    expect(impressumReady({ ...FILLED, vat: "", phone: "" })).toBe(true);
  });

  it("has a route exactly when the details are there, and only in German", () => {
    expect(Boolean(ROUTES.impressum.de)).toBe(impressumReady());
    expect(Object.keys(ROUTES.impressum).filter((l) => l !== "de")).toEqual([]);
  });

  it("keeps the title and description within search-result length", () => {
    expect(IMPRESSUM.meta.title.length).toBeLessThanOrEqual(62);
    expect(IMPRESSUM.meta.description.length).toBeLessThanOrEqual(160);
  });
});
