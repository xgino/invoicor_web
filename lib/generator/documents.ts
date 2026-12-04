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
  // Task S8: documents with their own behaviour, not just their own words.
  "purchase_order",
  "delivery_note",
  "statement",
  "debit_note",
  "work_order",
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
  purchase_order: "PO",
  delivery_note: "DEL",
  statement: "STM",
  debit_note: "DEB",
  work_order: "WO",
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
  /** Task S8: the other party on a purchase order, and the dates and totals of the new documents. */
  supplier: string;
  deliverTo: string;
  deliveryDate: string;
  completionDate: string;
  balanceDue: string;
};

const WORDS: Record<string, Words> = {
  en: {
    names: {
      invoice: "Invoice",
      receipt: "Receipt",
      estimate: "Estimate",
      proforma: "Proforma Invoice",
      credit_note: "Credit Note",
      purchase_order: "Purchase Order",
      delivery_note: "Delivery Note",
      statement: "Statement",
      debit_note: "Debit Note",
      work_order: "Work Order",
    },
    no: "No.",
    receiptNumber: "Receipt Number",
    validUntil: "Valid Until",
    paymentDate: "Payment Date",
    amountPaid: "Amount Paid",
    supplier: "Supplier",
    deliverTo: "Deliver To",
    deliveryDate: "Delivery Date",
    completionDate: "Completion Date",
    balanceDue: "Balance Due",
  },
  de: {
    names: {
      invoice: "Rechnung",
      receipt: "Quittung",
      estimate: "Kostenvoranschlag",
      proforma: "Proforma-Rechnung",
      credit_note: "Gutschrift",
      purchase_order: "Bestellung",
      delivery_note: "Lieferschein",
      statement: "Kontoübersicht",
      debit_note: "Belastungsanzeige",
      work_order: "Arbeitsauftrag",
    },
    no: "Nr.",
    receiptNumber: "Quittungsnummer",
    validUntil: "Gültig bis",
    paymentDate: "Zahlungsdatum",
    amountPaid: "Bezahlt",
    supplier: "Lieferant",
    deliverTo: "Lieferadresse",
    deliveryDate: "Lieferdatum",
    completionDate: "Fertigstellung",
    balanceDue: "Offener Betrag",
  },
  es: {
    names: {
      invoice: "Factura",
      receipt: "Recibo",
      estimate: "Presupuesto",
      proforma: "Factura proforma",
      credit_note: "Nota de crédito",
      purchase_order: "Orden de compra",
      delivery_note: "Albarán",
      statement: "Estado de cuenta",
      debit_note: "Nota de débito",
      work_order: "Orden de trabajo",
    },
    no: "n.º",
    receiptNumber: "Número de recibo",
    validUntil: "Válido hasta",
    paymentDate: "Fecha de pago",
    amountPaid: "Importe pagado",
    supplier: "Proveedor",
    deliverTo: "Entregar a",
    deliveryDate: "Fecha de entrega",
    completionDate: "Fecha de finalización",
    balanceDue: "Saldo pendiente",
  },
  fr: {
    names: {
      invoice: "Facture",
      receipt: "Reçu",
      estimate: "Devis",
      proforma: "Facture proforma",
      credit_note: "Avoir",
      purchase_order: "Bon de commande",
      delivery_note: "Bon de livraison",
      statement: "Relevé de compte",
      debit_note: "Note de débit",
      work_order: "Bon d'intervention",
    },
    no: "n°",
    receiptNumber: "Numéro de reçu",
    validUntil: "Valable jusqu'au",
    paymentDate: "Date de paiement",
    amountPaid: "Montant payé",
    supplier: "Fournisseur",
    deliverTo: "Livrer à",
    deliveryDate: "Date de livraison",
    completionDate: "Date de réalisation",
    balanceDue: "Solde dû",
  },
  nl: {
    names: {
      invoice: "Factuur",
      receipt: "Kwitantie",
      estimate: "Offerte",
      proforma: "Proforma factuur",
      credit_note: "Creditnota",
      purchase_order: "Inkooporder",
      delivery_note: "Pakbon",
      statement: "Rekeningoverzicht",
      debit_note: "Debetnota",
      work_order: "Werkbon",
    },
    no: "nr.",
    receiptNumber: "Kwitantienummer",
    validUntil: "Geldig tot",
    paymentDate: "Betaaldatum",
    amountPaid: "Betaald",
    supplier: "Leverancier",
    deliverTo: "Afleveradres",
    deliveryDate: "Leverdatum",
    completionDate: "Opleverdatum",
    balanceDue: "Openstaand saldo",
  },
  sv: {
    names: {
      invoice: "Faktura",
      receipt: "Kvitto",
      estimate: "Offert",
      proforma: "Proformafaktura",
      credit_note: "Kreditfaktura",
      purchase_order: "Inköpsorder",
      delivery_note: "Följesedel",
      statement: "Kontoutdrag",
      debit_note: "Debetnota",
      work_order: "Arbetsorder",
    },
    no: "nr",
    receiptNumber: "Kvittonummer",
    validUntil: "Giltig till",
    paymentDate: "Betalningsdatum",
    amountPaid: "Betalt belopp",
    supplier: "Leverantör",
    deliverTo: "Leveransadress",
    deliveryDate: "Leveransdatum",
    completionDate: "Slutdatum",
    balanceDue: "Utestående saldo",
  },
  da: {
    names: {
      invoice: "Faktura",
      receipt: "Kvittering",
      estimate: "Tilbud",
      proforma: "Proformafaktura",
      credit_note: "Kreditnota",
      purchase_order: "Indkøbsordre",
      delivery_note: "Følgeseddel",
      statement: "Kontoudtog",
      debit_note: "Debetnota",
      work_order: "Arbejdsseddel",
    },
    no: "nr.",
    receiptNumber: "Kvitteringsnummer",
    validUntil: "Gyldig til",
    paymentDate: "Betalingsdato",
    amountPaid: "Betalt beløb",
    supplier: "Leverandør",
    deliverTo: "Leveringsadresse",
    deliveryDate: "Leveringsdato",
    completionDate: "Færdigdato",
    balanceDue: "Skyldig saldo",
  },
  nb: {
    names: {
      invoice: "Faktura",
      receipt: "Kvittering",
      estimate: "Tilbud",
      proforma: "Proformafaktura",
      credit_note: "Kreditnota",
      purchase_order: "Innkjøpsordre",
      delivery_note: "Følgeseddel",
      statement: "Kontoutskrift",
      debit_note: "Debetnota",
      work_order: "Arbeidsordre",
    },
    no: "nr.",
    receiptNumber: "Kvitteringsnummer",
    validUntil: "Gyldig til",
    paymentDate: "Betalingsdato",
    amountPaid: "Betalt beløp",
    supplier: "Leverandør",
    deliverTo: "Leveringsadresse",
    deliveryDate: "Leveringsdato",
    completionDate: "Ferdigdato",
    balanceDue: "Utestående saldo",
  },
  it: {
    names: {
      invoice: "Fattura",
      receipt: "Ricevuta",
      estimate: "Preventivo",
      proforma: "Fattura proforma",
      credit_note: "Nota di credito",
      purchase_order: "Ordine d'acquisto",
      delivery_note: "Documento di trasporto",
      statement: "Estratto conto",
      debit_note: "Nota di debito",
      work_order: "Ordine di lavoro",
    },
    no: "n.",
    receiptNumber: "Numero ricevuta",
    validUntil: "Valido fino al",
    paymentDate: "Data di pagamento",
    amountPaid: "Importo pagato",
    supplier: "Fornitore",
    deliverTo: "Consegnare a",
    deliveryDate: "Data di consegna",
    completionDate: "Data di completamento",
    balanceDue: "Saldo dovuto",
  },
  pt: {
    names: {
      invoice: "Fatura",
      receipt: "Recibo",
      estimate: "Orçamento",
      proforma: "Fatura pró-forma",
      credit_note: "Nota de crédito",
      purchase_order: "Nota de encomenda",
      delivery_note: "Guia de remessa",
      statement: "Extrato de conta",
      debit_note: "Nota de débito",
      work_order: "Ordem de trabalho",
    },
    no: "n.º",
    receiptNumber: "Número do recibo",
    validUntil: "Válido até",
    paymentDate: "Data de pagamento",
    amountPaid: "Valor pago",
    supplier: "Fornecedor",
    deliverTo: "Entregar a",
    deliveryDate: "Data de entrega",
    completionDate: "Data de conclusão",
    balanceDue: "Saldo em dívida",
  },
  pl: {
    names: {
      invoice: "Faktura",
      receipt: "Pokwitowanie",
      estimate: "Kosztorys",
      proforma: "Faktura proforma",
      credit_note: "Nota kredytowa",
      purchase_order: "Zamówienie",
      delivery_note: "Dowód dostawy",
      statement: "Zestawienie salda",
      debit_note: "Nota obciążeniowa",
      work_order: "Zlecenie pracy",
    },
    no: "nr",
    receiptNumber: "Numer pokwitowania",
    validUntil: "Ważne do",
    paymentDate: "Data płatności",
    amountPaid: "Zapłacono",
    supplier: "Dostawca",
    deliverTo: "Dostawa do",
    deliveryDate: "Data dostawy",
    completionDate: "Data wykonania",
    balanceDue: "Saldo do zapłaty",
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
  /** `due`: a label, null = hide the due date, undefined = keep the template's label. */
  const due: Partial<Record<DocumentType, string | null>> = {
    receipt: w.paymentDate,
    estimate: w.validUntil,
    credit_note: null,
    purchase_order: w.deliveryDate,
    delivery_note: w.deliveryDate,
    work_order: w.completionDate,
  };
  const total: Partial<Record<DocumentType, string>> = {
    receipt: w.amountPaid,
    statement: w.balanceDue,
  };
  return {
    title: name,
    number: type === "receipt" ? w.receiptNumber : `${name} ${w.no}`,
    due: due[type],
    total: total[type] ?? null,
    /** A pay-online button only on documents that ask for payment. */
    payment: type === "proforma" || type === "statement" || type === "debit_note",
    /** The other party's heading: a purchase order goes to a supplier, a delivery note to an address. */
    party: type === "purchase_order" ? w.supplier : type === "delivery_note" ? w.deliverTo : null,
    /** A delivery note lists what was delivered, not what it costs. */
    hidePrices: type === "delivery_note",
  };
}

/** Field labels for the form in the page's language (the number and due-date inputs). */
export function formWords(type: DocumentType, lang: string) {
  const d = documentWords(type, lang);
  return d ? { number: d.number, due: d.due, party: d.party } : null;
}

/** Hides the price columns and the totals block (the same classes in all 21 templates). */
export const HIDE_PRICES_CSS =
  ".items_table th:nth-child(n+3),.items_table td:nth-child(n+3),.zone_totals{display:none!important}";

/** "INV-0007" → "REC-0007" when switching modes; numbers people typed themselves stay. */
export function renumber(current: string, from: DocumentType, to: DocumentType): string {
  const old = `${DOCUMENT_PREFIX[from]}-`;
  return current.startsWith(old) ? `${DOCUMENT_PREFIX[to]}-${current.slice(old.length)}` : current;
}
