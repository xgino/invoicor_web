import { describe, expect, it } from "vitest";
import {
  checkIban,
  epcPayload,
  groupIban,
  isQrIban,
  makeQrr,
  makeRf,
  qrrOk,
  rfOk,
  swissPayload,
} from "@/lib/tools/payments";

const COUNTRIES = [
  { code: "NL", name: "Netherlands", length: 18, bank: [5, 8] as [number, number] },
  { code: "GB", name: "United Kingdom", length: 22, bank: [5, 8] as [number, number] },
  { code: "DE", name: "Germany", length: 22, bank: [5, 12] as [number, number] },
];

describe("payment details (lib/tools/payments.ts)", () => {
  it("checks IBANs: characters, country, length and check digits", () => {
    const ok = checkIban("nl91 abna 0417 1643 00", COUNTRIES);
    expect(ok).toMatchObject({ ok: true, iban: "NL91ABNA0417164300", bankCode: "ABNA" });
    expect(checkIban("GB82WEST12345698765432", COUNTRIES)).toMatchObject({
      ok: true,
      bankCode: "WEST",
    });
    expect(checkIban("DE89370400440532013000", COUNTRIES)).toMatchObject({
      ok: true,
      bankCode: "37040044",
    });
    expect(checkIban("NL91ABNA0417164301", COUNTRIES)).toMatchObject({
      ok: false,
      reason: "checksum",
    });
    expect(checkIban("NL91ABNA041716430", COUNTRIES)).toMatchObject({
      ok: false,
      reason: "length",
      length: 17,
    });
    expect(checkIban("XX91ABNA0417164300", COUNTRIES)).toMatchObject({
      ok: false,
      reason: "country",
    });
    expect(checkIban("NL91 ABNA 0417 1643 0!", COUNTRIES)).toMatchObject({
      ok: false,
      reason: "characters",
    });
    expect(checkIban("  ", COUNTRIES)).toMatchObject({ ok: false, reason: "empty" });
    expect(groupIban("NL91ABNA0417164300")).toBe("NL91 ABNA 0417 1643 00");
  });

  it("checks and makes ISO 11649 creditor references", () => {
    expect(rfOk("RF18 5390 0754 7034")).toBe(true);
    expect(rfOk("RF19 5390 0754 7034")).toBe(false);
    expect(makeRf("539007547034")).toBe("RF18539007547034");
  });

  it("checks and makes Swiss QR references", () => {
    expect(qrrOk("21 00000 00003 13947 14300 09017")).toBe(true);
    expect(qrrOk("210000000003139471430009018")).toBe(false);
    expect(makeQrr("21000000000313947143000901")).toBe("210000000003139471430009017");
    expect(isQrIban("CH44 3199 9123 0008 8901 2")).toBe(true);
    expect(isQrIban("CH93 0076 2011 6238 5295 7")).toBe(false);
  });

  it("writes the SEPA QR code text (EPC069-12, version 002)", () => {
    const r = epcPayload({
      name: "Red Cross of Belgium",
      iban: "BE72 0000 0000 1616",
      bic: "BPOTBEB1",
      amount: 1,
      reference: "Urgency fund",
    });
    expect(r).toEqual({
      text: "BCD\n002\n1\nSCT\nBPOTBEB1\nRed Cross of Belgium\nBE72000000001616\nEUR1.00\n\n\nUrgency fund",
    });
    const rf = epcPayload({ name: "A", iban: "NL91ABNA0417164300", reference: "RF18539007547034" });
    expect(rf).toEqual({ text: "BCD\n002\n1\nSCT\n\nA\nNL91ABNA0417164300\n\n\nRF18539007547034" });
    expect(epcPayload({ name: "A", iban: "NL91ABNA0417164301" })).toEqual({ error: "iban" });
    expect(epcPayload({ name: "", iban: "NL91ABNA0417164300" })).toEqual({ error: "name" });
  });

  it("writes the Swiss QR Code data and matches the reference type to the IBAN", () => {
    const creditor = {
      name: "Robert Schneider AG",
      street: "Rue du Lac",
      number: "1268",
      postcode: "2501",
      town: "Biel",
      country: "CH",
    };
    const r = swissPayload({
      iban: "CH44 3199 9123 0008 8901 2",
      creditor,
      currency: "CHF",
      amount: 1949.75,
      referenceType: "QRR",
      reference: "210000000003139471430009017",
      message: "Order of 15 June 2026",
    });
    expect("text" in r && r.text.split("\n")).toEqual([
      "SPC",
      "0200",
      "1",
      "CH4431999123000889012",
      "S",
      "Robert Schneider AG",
      "Rue du Lac",
      "1268",
      "2501",
      "Biel",
      "CH",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "1949.75",
      "CHF",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "QRR",
      "210000000003139471430009017",
      "Order of 15 June 2026",
      "EPD",
    ]);
    const base = { creditor, currency: "CHF" as const };
    expect(swissPayload({ ...base, iban: "CH4431999123000889012", referenceType: "NON" })).toEqual({
      error: "needs_qrr",
    });
    expect(
      swissPayload({
        ...base,
        iban: "CH9300762011623852957",
        referenceType: "QRR",
        reference: "210000000003139471430009017",
      }),
    ).toEqual({ error: "qrr_needs_qr_iban" });
    expect(
      swissPayload({
        ...base,
        iban: "CH9300762011623852957",
        referenceType: "SCOR",
        reference: "RF18539007547034",
      }),
    ).toHaveProperty("text");
  });
});
