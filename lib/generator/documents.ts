/**
 * Document modes of the free web generator (ROADMAP task S6, chunk 44): the same form and
 * templates make an invoice, a receipt, an estimate (quote), a proforma invoice or a credit note.
 * A mode only changes words on the document (the heading, the number label, the due-date label,
 * the total label) and hides what doesn't belong (the due date on a credit note, the pay-online
 * button on anything that isn't asking for payment). The invoice is left exactly as the API fills
 * it, so the parity test (tests/unit/generator-fill.test.ts) still holds.
 *
 * The app itself makes invoices only (BRAND.md §10): the other modes exist in the web generator.
 *
 * Words are written per language here rather than taken from the API's label set, which names a
 * French estimate "Estimation" (people say "devis") and has a typo in the Dutch receipt number.
 */
export const DOCUMENT_TYPES = [
  "invoice",
  "receipt",
  "estimate",
  "proforma",
  "credit_note",
] as const;
export type DocumentType = (typeof DOCUMENT_TYPES)[number];

export const isDocumentType = (v: unknown): v is DocumentType =>
  typeof v === "string" && (DOCUMENT_TYPES as readonly string[]).includes(v);

/** The number prefix a fresh document of this type starts with. */
export const DOCUMENT_PREFIX: Record<DocumentType, string> = {
  invoice: "INV",
  receipt: "REC",
  estimate: "EST",
  proforma: "PRO",
  credit_note: "CN",
};

type Words = {
  /** Document names, as the heading. */
  names: Record<DocumentType, string>;
  /** "No." in this language, after a document name ("Estimate No.", "Angebot Nr."). */
  no: string;
  receiptNumber: string;
  validUntil: string;
  paymentDate: string;
  amountPaid: string;
};

const WORDS: Record<string, Words> = {
  en: {
    names: {
      invoice: "Invoice",
      receipt: "Receipt",
      estimate: "Estimate",
      proforma: "Proforma Invoice",
      credit_note: "Credit Note",
    },
    no: "No.",
    receiptNumber: "Receipt Number",
    validUntil: "Valid Until",
    paymentDate: "Payment Date",
    amountPaid: "Amount Paid",
  },
  de: {
    names: {
      invoice: "Rechnung",
      receipt: "Quittung",
      estimate: "Kostenvoranschlag",
      proforma: "Proforma-Rechnung",
      credit_note: "Gutschrift",
    },
    no: "Nr.",
    receiptNumber: "Quittungsnummer",
    validUntil: "Gültig bis",
    paymentDate: "Zahlungsdatum",
    amountPaid: "Bezahlt",
  },
  es: {
    names: {
      invoice: "Factura",
      receipt: "Recibo",
      estimate: "Presupuesto",
      proforma: "Factura proforma",
      credit_note: "Nota de crédito",
    },
    no: "n.º",
    receiptNumber: "Número de recibo",
    validUntil: "Válido hasta",
    paymentDate: "Fecha de pago",
    amountPaid: "Importe pagado",
  },
  fr: {
    names: {
      invoice: "Facture",
      receipt: "Reçu",
      estimate: "Devis",
      proforma: "Facture proforma",
      credit_note: "Avoir",
    },
    no: "n°",
    receiptNumber: "Numéro de reçu",
    validUntil: "Valable jusqu'au",
    paymentDate: "Date de paiement",
    amountPaid: "Montant payé",
  },
  nl: {
    names: {
      invoice: "Factuur",
      receipt: "Kwitantie",
      estimate: "Offerte",
      proforma: "Proforma factuur",
      credit_note: "Creditnota",
    },
    no: "nr.",
    receiptNumber: "Kwitantienummer",
    validUntil: "Geldig tot",
    paymentDate: "Betaaldatum",
    amountPaid: "Betaald",
  },
  sv: {
    names: {
      invoice: "Faktura",
      receipt: "Kvitto",
      estimate: "Offert",
      proforma: "Proformafaktura",
      credit_note: "Kreditfaktura",
    },
    no: "nr",
    receiptNumber: "Kvittonummer",
    validUntil: "Giltig till",
    paymentDate: "Betalningsdatum",
    amountPaid: "Betalt belopp",
  },
  da: {
    names: {
      invoice: "Faktura",
      receipt: "Kvittering",
      estimate: "Tilbud",
      proforma: "Proformafaktura",
      credit_note: "Kreditnota",
    },
    no: "nr.",
    receiptNumber: "Kvitteringsnummer",
    validUntil: "Gyldig til",
    paymentDate: "Betalingsdato",
    amountPaid: "Betalt beløb",
  },
  nb: {
    names: {
      invoice: "Faktura",
      receipt: "Kvittering",
      estimate: "Tilbud",
      proforma: "Proformafaktura",
      credit_note: "Kreditnota",
    },
    no: "nr.",
    receiptNumber: "Kvitteringsnummer",
    validUntil: "Gyldig til",
    paymentDate: "Betalingsdato",
    amountPaid: "Betalt beløp",
  },
  it: {
    names: {
      invoice: "Fattura",
      receipt: "Ricevuta",
      estimate: "Preventivo",
      proforma: "Fattura proforma",
      credit_note: "Nota di credito",
    },
    no: "n.",
    receiptNumber: "Numero ricevuta",
    validUntil: "Valido fino al",
    paymentDate: "Data di pagamento",
    amountPaid: "Importo pagato",
  },
  pt: {
    names: {
      invoice: "Fatura",
      receipt: "Recibo",
      estimate: "Orçamento",
      proforma: "Fatura pró-forma",
      credit_note: "Nota de crédito",
    },
    no: "n.º",
    receiptNumber: "Número do recibo",
    validUntil: "Válido até",
    paymentDate: "Data de pagamento",
    amountPaid: "Valor pago",
  },
  pl: {
    names: {
      invoice: "Faktura",
      receipt: "Pokwitowanie",
      estimate: "Kosztorys",
      proforma: "Faktura proforma",
      credit_note: "Nota kredytowa",
    },
    no: "nr",
    receiptNumber: "Numer pokwitowania",
    validUntil: "Ważne do",
    paymentDate: "Data płatności",
    amountPaid: "Zapłacono",
  },
};

const wordsFor = (lang: string): Words => WORDS[lang] ?? WORDS[lang.slice(0, 2)] ?? WORDS.en!;

/** The document's name in a language ("Estimate", "Devis"). */
export const documentName = (type: DocumentType, lang: string) => wordsFor(lang).names[type];

/**
 * What a mode changes on the document, in the invoice's language; null for an invoice (nothing
 * changes). `due` null = hide the due date; `total` null = keep the template's own label.
 */
export function documentWords(type: DocumentType, lang: string) {
  if (type === "invoice") return null;
  const w = wordsFor(lang);
  const name = w.names[type];
  return {
    title: name,
    number: type === "receipt" ? w.receiptNumber : `${name} ${w.no}`,
    due:
      type === "receipt"
        ? w.paymentDate
        : type === "estimate"
          ? w.validUntil
          : type === "credit_note"
            ? null
            : undefined,
    total: type === "receipt" ? w.amountPaid : null,
    /** A pay-online button only on documents that ask for payment. */
    payment: type === "proforma",
  };
}

/** Field labels for the form in the page's language (the number and due-date inputs). */
export function formWords(type: DocumentType, lang: string) {
  const d = documentWords(type, lang);
  return d ? { number: d.number, due: d.due } : null;
}

/** "INV-0007" → "REC-0007" when switching modes; numbers people typed themselves stay. */
export function renumber(current: string, from: DocumentType, to: DocumentType): string {
  const old = `${DOCUMENT_PREFIX[from]}-`;
  return current.startsWith(old) ? `${DOCUMENT_PREFIX[to]}-${current.slice(old.length)}` : current;
}
