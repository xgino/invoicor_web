/**
 * Payment details for the TL tools: IBAN checks (ISO 13616, mod 97-10 of ISO 7064), the SEPA
 * payment QR code (EPC069-12) and the Swiss QR-bill code (SIX Implementation Guidelines).
 * Pure functions, unit-tested in tests/unit/payments.test.ts. Nothing here leaves the browser.
 */

/** Letters and digits only, upper case ("nl91 abna 0417 1643 00" → "NL91ABNA0417164300"). */
export const compact = (s: string) => s.replace(/[\s-]/g, "").toUpperCase();

/** The remainder of a long number written with letters (A = 10 … Z = 35), mod 97. */
export function mod97(s: string): number {
  let rest = 0;
  for (const ch of s) {
    const code = ch.charCodeAt(0);
    const digits = code >= 65 && code <= 90 ? String(code - 55) : ch;
    for (const d of digits) rest = (rest * 10 + Number(d)) % 97;
  }
  return rest;
}

/** IBAN check digits are right when the rearranged number mod 97 is 1. */
export const ibanChecksumOk = (iban: string) => mod97(iban.slice(4) + iban.slice(0, 4)) === 1;

/** The IBAN in groups of four, as printed on invoices. */
export const groupIban = (iban: string) =>
  compact(iban)
    .replace(/(.{4})/g, "$1 ")
    .trim();

export interface IbanCountry {
  code: string;
  name: string;
  length: number;
  /** The bank identifier's position in the IBAN, 1-based, inclusive (none: not defined). */
  bank?: [number, number];
  sepa?: boolean;
}

export type IbanResult =
  | { ok: true; iban: string; country: IbanCountry; bankCode?: string }
  | {
      ok: false;
      reason: "empty" | "characters" | "country" | "length" | "checksum";
      country?: IbanCountry;
      length?: number;
    };

export function checkIban(input: string, countries: readonly IbanCountry[]): IbanResult {
  const iban = compact(input);
  if (!iban) return { ok: false, reason: "empty" };
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(iban)) return { ok: false, reason: "characters" };
  const country = countries.find((c) => c.code === iban.slice(0, 2));
  if (!country) return { ok: false, reason: "country" };
  if (iban.length !== country.length)
    return { ok: false, reason: "length", country, length: iban.length };
  if (!ibanChecksumOk(iban)) return { ok: false, reason: "checksum", country };
  return {
    ok: true,
    iban,
    country,
    bankCode: country.bank ? iban.slice(country.bank[0] - 1, country.bank[1]) : undefined,
  };
}

// ── Creditor references ───────────────────────────────────────────────────────

/** ISO 11649 creditor reference (RF18 5390 0754 7034): check digits valid. */
export function rfOk(input: string): boolean {
  const r = compact(input);
  if (!/^RF\d{2}[A-Z0-9]{1,21}$/.test(r)) return false;
  return mod97(r.slice(4) + r.slice(0, 4)) === 1;
}

/** Make an RF reference from your own reference (letters and digits, up to 21). */
export function makeRf(ref: string): string | null {
  const r = compact(ref);
  if (!/^[A-Z0-9]{1,21}$/.test(r)) return null;
  const check = 98 - mod97(`${r}RF00`);
  return `RF${String(check).padStart(2, "0")}${r}`;
}

/** The Swiss QR reference's check digit: recursive mod 10 over the first 26 digits. */
export function qrrCheckDigit(digits: string): number {
  const table = [0, 9, 4, 6, 8, 2, 7, 1, 3, 5];
  let carry = 0;
  for (const d of digits) carry = table[(carry + Number(d)) % 10]!;
  return (10 - carry) % 10;
}

/** A 27-digit Swiss QR reference with a valid check digit. */
export function qrrOk(input: string): boolean {
  const r = input.replace(/\s/g, "");
  return /^\d{27}$/.test(r) && qrrCheckDigit(r.slice(0, 26)) === Number(r[26]);
}

/** Make a QR reference from your own number (up to 26 digits, zero-padded on the left). */
export function makeQrr(ref: string): string | null {
  const r = ref.replace(/\s/g, "");
  if (!/^\d{1,26}$/.test(r)) return null;
  const body = r.padStart(26, "0");
  return body + String(qrrCheckDigit(body));
}

/** A QR-IBAN has an institution ID (positions 5–9) from 30000 to 31999. */
export const isQrIban = (iban: string) => {
  const iid = Number(compact(iban).slice(4, 9));
  return iid >= 30000 && iid <= 31999;
};

// ── SEPA QR code (EPC069-12) ──────────────────────────────────────────────────

export interface EpcInput {
  name: string;
  iban: string;
  bic?: string;
  /** In euros; 0 or empty leaves the amount out (the payer fills it in). */
  amount?: number;
  /** A structured creditor reference (RF…) or free text for the payment (max 140). */
  reference?: string;
}

/**
 * The text inside a SEPA payment QR code, version 002 (BIC optional in the EEA), UTF-8, SEPA
 * credit transfer. A structured RF reference goes in its own line, anything else as remittance
 * text. Returns an error message when a field breaks the guideline.
 */
export function epcPayload(i: EpcInput): { text: string } | { error: string } {
  const iban = compact(i.iban);
  const bic = compact(i.bic ?? "");
  const name = i.name.trim();
  const ref = (i.reference ?? "").trim();
  if (!name) return { error: "name" };
  if (name.length > 70) return { error: "name_long" };
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(iban) || !ibanChecksumOk(iban))
    return { error: "iban" };
  if (bic && !/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(bic)) return { error: "bic" };
  const a = i.amount ?? 0;
  if (a < 0 || a > 999_999_999.99) return { error: "amount" };
  const structured = rfOk(ref);
  if (!structured && ref.length > 140) return { error: "reference" };
  const lines = [
    "BCD",
    "002",
    "1",
    "SCT",
    bic,
    name,
    iban,
    a > 0 ? `EUR${a.toFixed(2)}` : "",
    "",
    structured ? compact(ref) : "",
    structured ? "" : ref,
  ];
  // Trailing empty lines may be left out.
  while (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  const text = lines.join("\n");
  if (new TextEncoder().encode(text).length > 331) return { error: "too_long" };
  return { text };
}

// ── Swiss QR-bill (Swiss QR Code) ─────────────────────────────────────────────

export interface SwissAddress {
  name: string;
  street: string;
  number: string;
  postcode: string;
  town: string;
  /** ISO 3166-1 alpha-2. */
  country: string;
}

export interface SwissInput {
  iban: string;
  creditor: SwissAddress;
  currency: "CHF" | "EUR";
  /** Empty: the payer fills in the amount. */
  amount?: number;
  debtor?: SwissAddress;
  referenceType: "QRR" | "SCOR" | "NON";
  reference?: string;
  message?: string;
}

const addressLines = (a?: SwissAddress) =>
  a
    ? [
        "S",
        a.name.trim(),
        a.street.trim(),
        a.number.trim(),
        a.postcode.trim(),
        a.town.trim(),
        a.country.trim().toUpperCase(),
      ]
    : ["", "", "", "", "", "", ""];

/**
 * The data of a Swiss QR Code (QR-bill payment part), version 0200, structured addresses ("S").
 * The reference type must fit the IBAN: a QR-IBAN needs a QR reference; a normal IBAN takes a
 * creditor reference (SCOR) or none.
 */
export function swissPayload(i: SwissInput): { text: string } | { error: string } {
  const iban = compact(i.iban);
  if (!/^(CH|LI)\d{19}$/.test(iban) || !ibanChecksumOk(iban)) return { error: "iban" };
  const c = i.creditor;
  if (
    !c.name.trim() ||
    !c.postcode.trim() ||
    !c.town.trim() ||
    !/^[A-Za-z]{2}$/.test(c.country.trim())
  )
    return { error: "creditor" };
  if (
    c.name.length > 70 ||
    c.street.length > 70 ||
    c.number.length > 16 ||
    c.postcode.length > 16 ||
    c.town.length > 35
  )
    return { error: "creditor_long" };
  const qrIban = isQrIban(iban);
  const ref = (i.reference ?? "").replace(/\s/g, "");
  if (qrIban && i.referenceType !== "QRR") return { error: "needs_qrr" };
  if (!qrIban && i.referenceType === "QRR") return { error: "qrr_needs_qr_iban" };
  if (i.referenceType === "QRR" && !qrrOk(ref)) return { error: "qrr" };
  if (i.referenceType === "SCOR" && !rfOk(ref)) return { error: "scor" };
  const a = i.amount ?? 0;
  if (a < 0 || a > 999_999_999.99) return { error: "amount" };
  const message = (i.message ?? "").trim();
  if (message.length > 140) return { error: "message" };
  const lines = [
    "SPC",
    "0200",
    "1",
    iban,
    ...addressLines(c),
    // Ultimate creditor: reserved, always empty.
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    a > 0 ? a.toFixed(2) : "",
    i.currency,
    ...addressLines(i.debtor && i.debtor.name.trim() ? i.debtor : undefined),
    i.referenceType,
    i.referenceType === "NON" ? "" : ref,
    message,
    "EPD",
  ];
  return { text: lines.join("\n") };
}
