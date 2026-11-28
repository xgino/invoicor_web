# Core pages, hubs, trust and legal

> **Generated, don't edit by hand.** Rules: [RULES.md](../RULES.md); pages and briefs:
> `seo/pages/`; then `npm run pages`. Back to the [plan](../PLAN.md).

**11 done · 9 planned**

## Direction

URL, key, sections, what these pages can and can't do, links and languages: [RULES.md § P · Core pages, hubs, trust and legal](../RULES.md#p--core-pages-hubs-trust-and-legal).

## Done (11): don't build these again

**P1** `/` invoice app iphone · **P2** `/templates` invoice templates · **P3** `/industries` invoicing software by industry · **P4** `/compare` invoice app alternatives · **P5** `/help` invoicor help · **P6** `/affiliate` invoicor affiliate program · **P7** `/terms` invoicor terms of service · **P8** `/privacy` invoicor privacy policy · **P9** `/android` invoicor for android: coming soon · **P10** `/about` about invoicor · **P11** `/contact` contact invoicor

## Planned (9)

### P12–P15: Features, security, the countries hub and the German Impressum (4)

#### P12 · /features

- **Key:** invoicor features · also: what invoicor can do; invoice app features
- **Group:** P12–P15 · **Score:** not scored · **Intent:** product · **Languages:** yes
- **Write about:** Needs page code. Everything the app does, straight from the BRAND.md §10 'does' column (templates, 11 invoice languages, 38 currencies, payment link field, saved clients and products, duplicate, statuses, dashboard, business profiles, data in Germany), each with a screenshot, and a short honest 'what it doesn't do' list from the 'does not' column (no payments, no recurring invoices, no estimates, no team logins). Re-check §10 before publishing.
- **Don't write about:** Prices (the home page's pricing section, /#pricing: link it); per-trade pitches (the industry pages).

#### P13 · /security

- **Key:** invoicor data security · also: where is my invoice data stored; gdpr invoice app
- **Group:** P12–P15 · **Score:** not scored · **Intent:** trust · **Languages:** yes
- **Write about:** Needs page code. Where the data lives (servers in Germany: BRAND.md), that Invoicor never handles payments (you paste your own payment link), how to export or delete your data and account (check the app and the privacy policy), who can see it. Only what's true today; no certificates or audits unless we have them.
- **Don't write about:** The privacy policy text (/privacy: link it, don't repeat it).

#### P14 · /countries

- **Key:** invoice requirements by country · also: invoice rules by country
- **Group:** P12–P15 · **Score:** not scored · **Intent:** hub · **Languages:** en-only
- **Write about:** Needs task S3 (the country page type) and the first country pages. The hub of the country pages (CT): grouped by region, each with the currency and the one rule that matters most, plus the reverse-charge and cross-border pages. Links to each language's local country page where one exists.
- **Don't write about:** The rules themselves (each country page owns its own).

#### P15 · /de/impressum

- **Key:** impressum
- **Group:** P12–P15 · **Score:** not scored · **Intent:** legal · **Languages:** local (written in de)
- **Write about:** Needs your details first (roadmap H7): the legal notice German law requires for business sites aimed at Germany (§5 DDG: name and address of the operator, email, register and VAT ID if any: check). Linked from the footer of every page; noindex is fine.

### P16–P19: Invoice templates as files: Word, Excel, Google Docs, PDF (4)

#### P16 · /templates/invoice-template-word

- **Key:** invoice template word
- **Group:** P16–P19 · **Score:** 4 (search results 2026-11-28: many dedicated pages (freshbooks.com, smartsheet.com, wise.com); people want a real .docx: needs S5) · **Intent:** download · **Languages:** en-only
- **Write about:** On hold: we don't offer a Word download (S1-n). Only build this when there's a real .docx file to download (chunk 53).
- **Notes:** Big-volume quick wins

#### P17 · /templates/invoice-template-excel

- **Key:** invoice template excel
- **Group:** P16–P19 · **Score:** 4 (search results 2026-11-28: many dedicated pages (vertex42.com, smartsheet.com, create.microsoft.com); Microsoft and Vertex42 rank: needs a real .xlsx (S5)) · **Intent:** download · **Languages:** en-only
- **Write about:** On hold: we don't offer an Excel download (S1-n). Only with a real .xlsx file (chunk 53).
- **Notes:** Big-volume quick wins

#### P18 · /templates/invoice-template-google-docs

- **Key:** invoice template google docs
- **Group:** P16–P19 · **Score:** 4 (search results 2026-11-28: many dedicated pages (freshbooks.com, waveapps.com, smartsheet.com); Google Docs has no built-in invoice template; vendors fill the gap) · **Intent:** download · **Languages:** en-only
- **Write about:** On hold: needs a real Google Docs copy link (chunk 53).
- **Notes:** Big-volume quick wins

#### P19 · /templates/invoice-template-pdf

- **Key:** invoice template pdf
- **Group:** P16–P19 · **Score:** 4 (search results 2026-11-28: many dedicated pages (wise.com, xero.com, smartsheet.com); people want a fillable or editable PDF) · **Intent:** download · **Languages:** en-only
- **Write about:** On hold: the generator already makes PDFs; check for overlap before building (chunk 53).
- **Don't write about:** The free generator (/free-invoice-generator).
- **Notes:** Big-volume quick wins

### P20–P20: The guides hub (1)

#### P20 · /guides

- **Key:** invoicing guides · also: how to invoice; invoice guide
- **Group:** P20–P20 · **Score:** not scored · **Intent:** hub · **Languages:** yes
- **Write about:** Page type ready (task S7): write it in content/guides.json (guideSchema in lib/content.ts); the first guide also adds the route file (tests/unit/guides.test.ts). The hub of the GU guides (RULES.md §5 P, hubs): H1, a 2–3 sentence intro, a card per guide (from the data), a short explainer that walks an invoice from quote to payment and links each guide at its step, FAQ (3–5), one CTA. JSON-LD CollectionPage with an ItemList.
- **Don't write about:** The templates hub (/templates) and the tools hub (/tools): link them.
- **Notes:** a language version once that language has guides
