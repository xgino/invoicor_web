# Core pages, hubs, trust and legal

> **Generated, don't edit by hand.** Rules: [RULES.md](../RULES.md); pages and briefs:
> `seo/pages/`; then `npm run pages`. Back to the [plan](../PLAN.md).

**13 done · 8 planned**

## Direction

URL, key, sections, what these pages can and can't do, links and languages: [RULES.md § P · Core pages, hubs, trust and legal](../RULES.md#p--core-pages-hubs-trust-and-legal).

## Done (13): don't build these again

**P1** `/` invoice app iphone · **P2** `/templates` invoice templates · **P3** `/industries` invoicing software by industry · **P4** `/compare` invoice app alternatives · **P5** `/help` invoicor help · **P6** `/affiliate` invoicor affiliate program · **P7** `/terms` invoicor terms of service · **P8** `/privacy` invoicor privacy policy · **P9** `/android` invoicor for android: coming soon · **P10** `/about` about invoicor · **P11** `/contact` contact invoicor · **P14** `/countries` invoice requirements by country · **P20** `/guides` invoicing guides

## Planned (8)

### P12–P15: Features, security, the countries hub and the German Impressum (3)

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

### Not in a group yet: unsorted (1)

#### P21 · /de/impressum

- **Key:** invoicor impressum
- **Group:** none yet · **Score:** not scored · **Intent:** legal · **Languages:** local (written in de)
- **Write about:** Already built (components/sections/trust/ImpressumPage.tsx); nothing to write. To go live: fill COMPANY in lib/config.ts (legal name, legal form, person, street, postcode, city, KvK; VAT ID and phone optional), add /de/impressum to tests/urls.txt, run npm run dates and npm run pages
- **Notes:** Built 2026-11-30 (R102): German only (§ 5 DDG, § 18 Abs. 2 MStV), not targeted. Goes live by itself once COMPANY in lib/config.ts has legal name, legal form, person, street, postcode, city and KvK (VAT ID and phone optional); then add it to tests/urls.txt and run npm run dates. Linked from every footer once live
