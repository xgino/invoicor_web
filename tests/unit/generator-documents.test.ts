import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { reducer } from "@/components/generator/reducer";
import {
  DOCUMENT_TYPES,
  documentName,
  documentWords,
  isDocumentType,
  renumber,
} from "@/lib/generator/documents";
import { newDraft, toPayload } from "@/lib/generator/draft";
import { type FillData, fillHtml } from "@/lib/generator/fill";

/** Document modes of the free generator (ROADMAP task S6). */
const data = JSON.parse(readFileSync("public/generator/data.json", "utf8")) as FillData;
const template = (slug: string) =>
  (JSON.parse(readFileSync(`public/generator/templates/${slug}.json`, "utf8")) as { html: string })
    .html;

function filled(type: (typeof DOCUMENT_TYPES)[number], language = "en", slug = "classic") {
  const d = newDraft(new Date("2026-11-28T12:00:00Z"));
  d.document_type = type;
  d.language = language;
  d.payment_url = "https://pay.example.com/abc";
  d.items = [{ id: "a", name: "Work", description: "", quantity: "2", unit_price: "50" }];
  return fillHtml(template(slug), toPayload(d), data);
}

describe("generator document modes", () => {
  it("leaves an invoice exactly as before", () => {
    const d = newDraft(new Date("2026-11-28T12:00:00Z"));
    const without: Partial<ReturnType<typeof toPayload>> = toPayload(d);
    delete without.document_type;
    const withType = fillHtml(template("classic"), toPayload(d), data);
    const old = fillHtml(template("classic"), without as ReturnType<typeof toPayload>, data);
    expect(withType).toBe(old);
    expect(withType).toContain(">Invoice<");
  });

  it("names every document in every language", () => {
    for (const lang of Object.keys(data.labels))
      for (const type of DOCUMENT_TYPES) expect(documentName(type, lang).length).toBeGreaterThan(2);
  });

  it("changes the heading, the number and the due-date labels", () => {
    const receipt = filled("receipt");
    expect(receipt).toContain(">Receipt<");
    expect(receipt).toContain("Receipt Number");
    expect(receipt).toContain("Payment Date");
    expect(receipt).toContain("Amount Paid");
    const estimate = filled("estimate");
    expect(estimate).toContain(">Estimate<");
    expect(estimate).toContain("Estimate No.");
    expect(estimate).toContain("Valid Until");
    expect(filled("estimate", "fr")).toContain(">Devis<");
    expect(filled("credit_note", "de")).toContain(">Gutschrift<");
  });

  it("shows the pay-online link only on documents that ask for payment", () => {
    expect(filled("invoice")).toContain("https://pay.example.com/abc");
    expect(filled("proforma")).toContain("https://pay.example.com/abc");
    for (const type of ["receipt", "estimate", "credit_note"] as const)
      expect(filled(type)).not.toContain("https://pay.example.com/abc");
  });

  it("hides the due date on a credit note", () => {
    expect(documentWords("credit_note", "en")?.due).toBeNull();
    expect(filled("credit_note")).not.toContain("12/12/2026");
    expect(filled("invoice")).toContain("12/12/2026");
  });

  it("renumbers only the default prefix when switching", () => {
    expect(renumber("INV-0007", "invoice", "receipt")).toBe("REC-0007");
    expect(renumber("2026-14", "invoice", "receipt")).toBe("2026-14");
    const d = reducer(newDraft(), { type: "documentType", value: "estimate" });
    expect(d.document_type).toBe("estimate");
    expect(d.invoice_number).toBe("EST-0001");
  });

  it("gives the S8 documents their own behaviour", () => {
    const po = filled("purchase_order");
    expect(po).toContain(">Purchase Order<");
    expect(po).toContain("Supplier");
    expect(po).toContain("Delivery Date");
    expect(po).not.toContain("https://pay.example.com/abc");
    const dn = filled("delivery_note");
    expect(dn).toContain(">Delivery Note<");
    expect(dn).toContain("Deliver To");
    expect(dn).toContain(".zone_totals{display:none!important}");
    expect(filled("invoice")).not.toContain("zone_totals{display:none");
    const st = filled("statement");
    expect(st).toContain("Balance Due");
    expect(st).toContain("https://pay.example.com/abc");
    expect(filled("debit_note")).toContain("https://pay.example.com/abc");
    expect(filled("work_order")).toContain("Completion Date");
    expect(filled("delivery_note", "de")).toContain(">Lieferschein<");
    expect(renumber("INV-0003", "invoice", "purchase_order")).toBe("PO-0003");
  });

  it("hides prices with classes every template has", () => {
    for (const slug of data.templates) {
      const html = template(slug);
      expect(html, slug).toContain("items_table");
      expect(html, slug).toContain("zone_totals");
    }
  });

  it("accepts only known types (saved drafts and ?doc= links)", () => {
    expect(isDocumentType("receipt")).toBe(true);
    expect(isDocumentType("contract")).toBe(false);
    expect(isDocumentType(null)).toBe(false);
  });
});
