# Guides

> **Generated, don't edit by hand.** Rules: [RULES.md](../RULES.md); pages and briefs:
> `seo/pages/`; then `npm run pages`. Back to the [plan](../PLAN.md).

**0 done · 10 planned**

## Direction

URL, key, sections, what these pages can and can't do, links and languages: [RULES.md § GU · Guides](../RULES.md#gu--guides).

## Done (0): don't build these again

_None yet._

## Planned (10)

### GU1–GU10: Guides I: writing, sending and getting paid for an invoice (10)

#### GU1 · /guides/how-to-write-an-invoice

- **Key:** how to write an invoice · also: how to make an invoice; how to create an invoice; what to include on an invoice
- **Group:** GU1–GU10 · **Score:** 4 (search results 2026-11-28: many dedicated pages (adobe.com, salesforce.com, sage.com)) · **Intent:** learn (how-to) · **Languages:** yes
- **Write about:** Page type ready (task S7): write it in content/guides.json (guideSchema in lib/content.ts); the first guide also adds the route file (tests/unit/guides.test.ts). The parent guide: the things every invoice needs (seller and buyer details, invoice number, issue and due date, line items with qty × rate, subtotal, tax, total, payment details, terms), in order, with a worked example (math checked); the extra fields some clients or countries require (PO number, VAT or tax ID, supply date), hedged, linking the country pages once they exist; three ways to make one (the free generator, a template, the app on iPhone), honest about each. FAQ: can I write an invoice by hand, do I need a business to invoice, what if I make a mistake (credit note, revised invoice).
- **Don't write about:** Trade fields (the trade templates: link 3); each invoice type in depth (D pages: link deposit, final, freelance); country rules (CT and LO pages); numbering (/tools/invoice-number-generator).
- **Notes:** local: rechnung schreiben (de), factuur maken (nl), comment faire une facture (fr), cómo hacer una factura (es); the parent of every guide

#### GU2 · /guides/what-is-an-invoice

- **Key:** what is an invoice · also: invoice meaning; invoice definition; what does an invoice look like
- **Group:** GU1–GU10 · **Score:** 4 (search results 2026-11-28: many dedicated pages (sage.com, wise.com, xero.com); glossary-style definitions from accounting brands) · **Intent:** learn (how-to) · **Languages:** yes
- **Write about:** Page type ready (task S7): write it in content/guides.json (guideSchema in lib/content.ts); the first guide also adds the route file (tests/unit/guides.test.ts). The definition in two sentences, then: who sends one and when (after the work, before payment), how it differs from a quote, a receipt and a bill (one line each, linking the two comparison guides), the kinds of invoices (a short list linking the D pages: deposit, final, hourly, commercial …), an annotated real sample, and why it matters (the record for tax, getting paid). FAQ: is an invoice a legal document, is an invoice the same as a bill, who keeps the invoice.
- **Don't write about:** The step by step (/guides/how-to-write-an-invoice: link it); the comparisons in depth (/guides/invoice-vs-receipt, /guides/quote-vs-invoice); each type in depth (the D pages).
- **Already covered (link, don't repeat):** /templates (“invoice templates”)
- **Notes:** the definition page; GU1 owns the how-to

#### GU3 · /guides/invoice-vs-receipt

- **Key:** invoice vs receipt · also: difference between invoice and receipt; receipt vs invoice
- **Group:** GU1–GU10 · **Score:** 4 (search results 2026-11-28: many dedicated pages (adobe.com, quickbooks.intuit.com, wise.com); odds: very crowded) · **Intent:** learn (how-to) · **Languages:** yes
- **Write about:** Page type ready (task S7): write it in content/guides.json (guideSchema in lib/content.ts); the first guide also adds the route file (tests/unit/guides.test.ts). A side-by-side table (when it's sent, what it asks for or proves, the fields, who keeps it), the order in a real sale (quote → invoice → payment → receipt), when you need both and when a paid invoice is enough (marking an invoice paid: the app does that), the same job as an invoice and as a receipt. FAQ: can an invoice be a receipt, does a receipt need a number, which one do I need for taxes (hedged).
- **Don't write about:** Making a receipt (/free-receipt-generator once it exists: link it); the paid invoice document (/templates/paid-invoice).
- **Notes:** local: Rechnung oder Quittung (de), factuur of kwitantie (nl), facture ou reçu (fr), factura o recibo (es)

#### GU4 · /guides/quote-vs-invoice

- **Key:** quote vs invoice · also: estimate vs invoice; quote vs estimate vs invoice; difference between quote and invoice
- **Group:** GU1–GU10 · **Score:** 4 (search results 2026-11-28: many dedicated pages (shopify.com, freshbooks.com, getjobber.com)) · **Intent:** learn (how-to) · **Languages:** yes
- **Write about:** Page type ready (task S7): write it in content/guides.json (guideSchema in lib/content.ts); the first guide also adds the route file (tests/unit/guides.test.ts). A table (before or after the work, binding or not, what it asks for), quote vs estimate in one paragraph (a fixed price vs a best guess), how a quote turns into an invoice (the same lines, the deposit, changes as change orders), the same job as a quote and as the final invoice. Honest: the app makes invoices, not quotes; the free estimate generator once it exists (G3). FAQ: is a quote binding (hedged), can I invoice more than the quote, does a quote need a number.
- **Don't write about:** Making an estimate (/free-estimate-generator: link it); deposits (/templates/deposit-invoice); change orders (/templates/change-order-invoice).
- **Notes:** local: Angebot vs Rechnung (de), offerte vs factuur (nl), devis vs facture (fr), presupuesto vs factura (es)

#### GU5 · /guides/net-30

- **Key:** net 30 payment terms · also: what does net 30 mean; net 30 meaning; net 15; net 60; payment terms on an invoice
- **Group:** GU1–GU10 · **Score:** 4 (search results 2026-11-28: many dedicated pages (shopify.com, sage.com, quickbooks.intuit.com); searched as 'net 30') · **Intent:** learn (how-to) · **Languages:** yes
- **Write about:** Page type ready (task S7): write it in content/guides.json (guideSchema in lib/content.ts); the first guide also adds the route file (tests/unit/guides.test.ts). Net 30 in one sentence (due 30 days after the invoice date), then the other terms (due on receipt, net 7/15/60/90, EOM, 2/10 net 30) in a table with what each means and who uses it; how to write terms on the invoice (the wording plus a real due date); choosing terms for small jobs vs business clients; legal limits where they exist (EU Late Payment Directive, sourced and dated); a worked example with dates. FAQ: does net 30 include weekends, when does it start, can I charge a late fee after it.
- **Don't write about:** Due date math (/tools/due-date-calculator), early-payment discounts (/tools/early-payment-discount-calculator), late fees and interest (/tools/late-fee-calculator, /tools/late-payment-interest-calculator): link them, don't compute.
- **Notes:** local: Zahlungsziel (de), betalingstermijn (nl), délai de paiement (fr: LO60–LO66 has a local page, run the key check), plazo de pago (es)

#### GU6 · /guides/how-to-send-an-invoice

- **Key:** how to send an invoice · also: how to email an invoice; invoice email template; how to send an invoice pdf
- **Group:** GU1–GU10 · **Score:** 4 (search results 2026-11-28: many dedicated pages (adobe.com, shopify.com, xero.com)) · **Intent:** learn (how-to) · **Languages:** yes
- **Write about:** Page type ready (task S7): write it in content/guides.json (guideSchema in lib/content.ts); the first guide also adds the route file (tests/unit/guides.test.ts). The ways (email with a PDF, a link, a message app, post) and when each fits; three sample invoice emails with subject lines (a new client, a regular client, a large job with a deposit already paid); naming the PDF; when to send. One hedged paragraph on B2B e-invoicing coming in Europe. Honest app facts: the app shares the PDF by email or any app from the iPhone share sheet (BRAND.md §10). FAQ: should the invoice be in the email body, how do I know they got it, can I send it by WhatsApp.
- **Don't write about:** Reminders after the due date (/guides/unpaid-invoice); e-invoicing rules per country (the LO pages).
- **Notes:** local: Rechnung per E-Mail versenden (de), factuur versturen (nl), envoyer une facture (fr), enviar una factura (es); in e-invoicing countries say when a PDF by email is still fine (RULES.md §4)

#### GU7 · /guides/unpaid-invoice

- **Key:** how to follow up on an unpaid invoice · also: payment reminder email; overdue invoice email; what to do if a client doesn't pay; unpaid invoice
- **Group:** GU1–GU10 · **Score:** 4 (search results 2026-11-28: many dedicated pages (quickbooks.intuit.com, sage.com, xero.com); 'payment reminder email' strong too (stripe.com, freshbooks.com, getjobber.com)) · **Intent:** learn (how-to) · **Languages:** en-only
- **Write about:** Page type ready (task S7): write it in content/guides.json (guideSchema in lib/content.ts); the first guide also adds the route file (tests/unit/guides.test.ts). A timeline (the day after the due date, 7, 14, 30 days, the last step) with a reminder email for each step (friendly, firm, final); re-sending the invoice marked overdue; a late fee only if the terms allowed it; when nothing works (a payment plan, a collection agency, small claims in the US and UK: hedged, sourced); preventing it next time (deposits, shorter terms, clear due dates). Honest: the app has no automatic reminders, you re-send the PDF (BRAND.md §10). FAQ: how long to wait, can I charge interest, can I stop working for the client.
- **Don't write about:** The past-due invoice document (/templates/past-due-invoice: link it); late fee and interest math (the tools); country law (LO33–LO40).
- **Notes:** en-only: each language gets its own reminder page under its own law (LO33–LO40: Mahnung, betalingsherinnering, relance …)

#### GU8 · /guides/how-to-invoice-as-a-freelancer

- **Key:** how to invoice as a freelancer · also: how to invoice clients as a freelancer; first invoice as a freelancer; freelance invoicing
- **Group:** GU1–GU10 · **Score:** 4 (search results 2026-11-28: many dedicated pages (stripe.com, freshbooks.com, honeybook.com)) · **Intent:** learn (how-to) · **Languages:** yes
- **Write about:** Page type ready (task S7): write it in content/guides.json (guideSchema in lib/content.ts); the first guide also adds the route file (tests/unit/guides.test.ts). The process from the first client: agree the rate and terms in writing, what to ask the client for (legal name, billing email, PO number, tax ID), how to bill (per project, hourly, day rate, deposit then final: link the D pages), send and track, set money aside for tax (hedged per country), foreign clients (currency, reverse charge: link). A worked first freelance invoice. Only what BRAND.md §10 backs up. FAQ: do I need a business to invoice, a client asks for a W-9 or a tax number, how much to charge (link /tools/hourly-rate-calculator).
- **Don't write about:** The freelance invoice document (/templates/freelance-invoice), the app pitch (/industries/freelancers once it exists), the field templates (design, writing, web): link them.
- **Already covered (link, don't repeat):** /industries/freelancers (“invoice app for freelancers”)
- **Notes:** local: als Freiberufler Rechnung schreiben (de), factureren als zzp'er (nl), facturer en freelance (fr), cómo facturar como autónomo (es)

#### GU10 · /guides/how-to-track-invoices

- **Key:** how to track invoices · also: keep track of invoices; track unpaid invoices; invoice tracking for small business
- **Group:** GU1–GU10 · **Score:** 4 (search results 2026-11-28: many dedicated pages (quickbooks.intuit.com, paypal.com, ramp.com); mixed with accounts-payable pages (buyers)) · **Intent:** learn (how-to) · **Languages:** yes
- **Write about:** Page type ready (task S7): write it in content/guides.json (guideSchema in lib/content.ts); the first guide also adds the route file (tests/unit/guides.test.ts). Seller's side: the statuses an invoice goes through (draft, sent, paid, overdue, cancelled), three ways to keep track (a spreadsheet with the columns to use, accounting software, an invoice app) with what each costs in time, a weekly 10-minute routine (what's due, what's late, who to chase), numbering so nothing goes missing, what to keep for tax and for how long (hedged, link the country rules). Honest app facts: the app shows each invoice's paid status and keeps the history (BRAND.md §10); it doesn't sync with a bank or send reminders. FAQ: how long to keep invoices, spreadsheet or app, what counts as overdue.
- **Don't write about:** Chasing a late payment (/guides/unpaid-invoice); numbering math (/tools/invoice-number-generator); accounts payable (bills you receive): not our angle.
- **Notes:** for the seller who wants to know who paid; the results also hold accounts-payable pages (buyers): not our angle. local: Rechnungen im Blick behalten / offene Posten (de), facturen bijhouden (nl), suivi des factures (fr), control de facturas (es)

#### GU9 · /guides/how-to-make-an-invoice-on-iphone

- **Key:** how to make an invoice on iphone · also: create an invoice on iphone; invoice on phone; how to send an invoice from iphone
- **Group:** GU1–GU10 · **Score:** 3 (search results 2026-11-28: some dedicated pages (honeybook.com, hellobonsai.com, invoiceowl.com); half the page is App Store listings: searchers want an app, the best fit of all guides) · **Intent:** learn (how-to) · **Languages:** yes
- **Write about:** Page type ready (task S7): write it in content/guides.json (guideSchema in lib/content.ts); the first guide also adds the route file (tests/unit/guides.test.ts). The honest options on an iPhone: a Pages or Numbers template, a web generator in Safari (ours, free), an invoice app (Invoicor: the steps with real app screens, from a new client to sending the PDF). A comparison table (time, look, saved clients, numbering, paid status). Only what BRAND.md §10 backs up; say what the app doesn't do (no estimates, reminders or recurring invoices). FAQ: is it free, can I add my logo, can I send it by WhatsApp.
- **Don't write about:** The feature list (/features once it exists), pricing (/#pricing), the help pages per screen (/help).
- **Notes:** the one guide where the app is the answer; the home page owns 'invoice app iphone' (link it)
