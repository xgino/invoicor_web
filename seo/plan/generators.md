# Generators

> **Generated, don't edit by hand.** Rules: [RULES.md](../RULES.md); pages and briefs:
> `seo/pages/`; then `npm run pages`. Back to the [plan](../PLAN.md).

**5 done · 5 planned**

## Direction

URL, key, sections, what these pages can and can't do, links and languages: [RULES.md § G · Generators](../RULES.md#g--generators).

## Done (5): don't build these again

**G1** `/free-invoice-generator` free invoice generator · **G2** `/free-receipt-generator` free receipt generator · **G3** `/free-estimate-generator` free estimate generator · **G4** `/free-proforma-invoice-generator` proforma invoice generator · **G5** `/free-credit-note-generator` credit note generator

## Planned (5)

### G6–G10: Document generators II (purchase order, delivery note, statement, debit note, work order) (5)

#### G6 · /free-purchase-order-generator

- **Key:** purchase order generator · also: purchase order template; po generator
- **Group:** G6–G10 · **Score:** not scored · **Intent:** generator · **Languages:** yes
- **Write about:** The generator's purchase order mode exists (task S8, lib/generator/documents.ts: the supplier box replaces Bill to, a delivery date replaces the due date, no pay-online button); the page opens /free-invoice-generator in it like G2–G5 (GeneratorPage doc prop, lib/i18n/pages/generator/documents-en.ts). Same blueprint as the invoice generator page. The page says plainly that the app itself makes invoices only. A PO a small business sends to a supplier: PO number, supplier and ship-to address, items with quantities and agreed prices, delivery date, terms; no tax invoice wording. Show how the supplier's invoice then quotes the PO number (link /templates/purchase-order-invoice).
- **Don't write about:** Invoicing against a PO (/templates/purchase-order-invoice: link it both ways).
- **Notes:** local: Bestellung (de), bon de commande (fr), inkooporder (nl): check the local word

#### G7 · /free-delivery-note-generator

- **Key:** delivery note generator · also: packing slip generator; delivery note template
- **Group:** G6–G10 · **Score:** not scored · **Intent:** generator · **Languages:** yes
- **Write about:** The generator's delivery note mode exists (task S8, lib/generator/documents.ts: prices and totals are hidden, Deliver to replaces Bill to, a delivery date replaces the due date); the page opens /free-invoice-generator in it like G2–G5 (GeneratorPage doc prop, lib/i18n/pages/generator/documents-en.ts). Same blueprint as the invoice generator page. The page says plainly that the app itself makes invoices only. A delivery note or packing slip: what was delivered, quantities, the order or PO number, no prices (or an option to show them), a line for the receiver's signature and date (printed, not e-signed: the generator has no e-signatures). How it differs from the invoice that follows.
- **Don't write about:** Customs documents (/templates/commercial-invoice: link it).
- **Already covered (link, don't repeat):** /free-credit-note-generator (“credit note generator”)
- **Notes:** local: Lieferschein (de), bon de livraison (fr), pakbon (nl), albarán (es): big local searches

#### G8 · /free-statement-of-account-generator

- **Key:** statement of account generator · also: customer statement template; account statement generator
- **Group:** G6–G10 · **Score:** not scored · **Intent:** generator · **Languages:** yes
- **Write about:** The generator's statement mode exists (task S8, lib/generator/documents.ts: list each invoice and each payment (as a negative line) and the total reads Balance Due); the page opens /free-invoice-generator in it like G2–G5 (GeneratorPage doc prop, lib/i18n/pages/generator/documents-en.ts). Same blueprint as the invoice generator page. The page says plainly that the app itself makes invoices only. A statement for one client over a period: opening balance, each invoice and payment by date and number, the balance due, an ageing line (current, 30, 60, 90+ days). The user types the invoices in (no link to the app's data: say so). When to send one (month end, before chasing).
- **Don't write about:** Re-sending one overdue invoice (/templates/past-due-invoice: link it); DSO math (/tools/dso-calculator).
- **Notes:** local: Kontoauszug means a bank statement in German: use Offene-Posten-Liste / Saldenbestätigung (check); relevé de compte (fr): check

#### G9 · /free-debit-note-generator

- **Key:** debit note generator · also: debit note template; debit memo
- **Group:** G6–G10 · **Score:** not scored · **Intent:** generator · **Languages:** yes
- **Write about:** The generator's debit note mode exists (task S8, lib/generator/documents.ts: an extra charge on an earlier invoice: name it in the notes; due date and payment link stay); the page opens /free-invoice-generator in it like G2–G5 (GeneratorPage doc prop, lib/i18n/pages/generator/documents-en.ts). Same blueprint as the invoice generator page. The page says plainly that the app itself makes invoices only. A debit note: raising the amount of an earlier invoice (an extra charge, a price correction upward) or, in some countries, the buyer's note to the seller for a return (India GST: both uses, check; say which one the page means). It refers to the original invoice number. Pair it with the credit note.
- **Don't write about:** Credit notes (/free-credit-note-generator: link it both ways); revised invoices (/templates/revised-invoice).
- **Already covered (link, don't repeat):** /free-credit-note-generator (“credit note generator”)
- **Notes:** local: note de débit (fr, Belgium), debetnota (nl), nota de débito (es); rare in de and the Nordics: park there if no search

#### G10 · /free-work-order-generator

- **Key:** work order generator · also: work order template; job sheet template
- **Group:** G6–G10 · **Score:** not scored · **Intent:** generator · **Languages:** yes
- **Write about:** The generator's work order mode exists (task S8, lib/generator/documents.ts: a completion date replaces the due date, no pay-online button; switch the same draft to Invoice when the job is done); the page opens /free-invoice-generator in it like G2–G5 (GeneratorPage doc prop, lib/i18n/pages/generator/documents-en.ts). Same blueprint as the invoice generator page. The page says plainly that the app itself makes invoices only. A work order for a job: client and site, the work to do, parts and hours used, the technician, a line for the client's signature on paper; then turn it into an invoice in one click (prefill the invoice generator with the lines). For trades: plumbing, HVAC, repairs.
- **Don't write about:** The estimate before the job (/free-estimate-generator); labor and materials invoices (/templates/labor-and-materials-invoice: link it).
- **Notes:** local: Arbeitsauftrag / Auftragszettel (de), bon d'intervention (fr), werkbon (nl): check
