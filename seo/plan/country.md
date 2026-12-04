# Country pages (English)

> **Generated, don't edit by hand.** Rules: [RULES.md](../RULES.md); pages and briefs:
> `seo/pages/`; then `npm run pages`. Back to the [plan](../PLAN.md).

**23 done · 16 planned**

## Direction

URL, key, sections, what these pages can and can't do, links and languages: [RULES.md § CT · Country pages (English)](../RULES.md#ct--country-pages-english).

## Done (23): don't build these again

**CT1** `/invoice-generator-uk` uk vat invoice requirements · **CT2** `/invoice-generator-ireland` vat invoice ireland · **CT3** `/invoice-generator-australia` tax invoice australia · **CT4** `/invoice-generator-new-zealand` gst invoice nz · **CT5** `/invoice-generator-canada` gst hst invoice canada · **CT6** `/invoice-generator-south-africa` vat invoice south africa · **CT7** `/reverse-charge-invoice` eu reverse charge invoice · **CT8** `/invoice-generator-singapore` gst invoice singapore · **CT9** `/invoice-generator-nigeria` vat invoice nigeria · **CT10** `/invoice-generator-uae` tax invoice uae · **CT11** `/invoice-generator-malta` vat invoice malta · **CT12** `/invoice-generator-hong-kong` invoice template hong kong · **CT13** `/invoice-generator-switzerland` vat invoice switzerland · **CT14** `/invoice-generator-germany` invoice requirements germany · **CT15** `/invoice-generator-netherlands` invoice requirements netherlands · **CT16** `/invoice-generator-france` invoice requirements france · **CT17** `/invoice-generator-spain` invoice requirements spain · **CT18** `/invoice-generator-austria` invoice requirements austria · **CT19** `/invoice-generator-sweden` invoice requirements sweden · **CT20** `/invoice-generator-denmark` invoice requirements denmark · **CT21** `/invoice-generator-norway` invoice requirements norway · **CT22** `/invoice-generator-finland` invoice requirements finland · **CT23** `/invoice-generator-cyprus` invoice requirements cyprus

## Planned (16)

### CT24–CT31: More EU countries in English (none of our languages) (8)

#### CT24 · /invoice-generator-luxembourg

- **Key:** invoice requirements luxembourg · also: luxembourg vat invoice
- **Group:** CT24–CT31 · **Score:** 2 (a small English-language search for this country; build after CT1–CT23 (plan review 2026-11-28)) · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). Required fields per the AED; VAT 17% and the reduced rates (check); the small-business franchise; e-invoicing only for B2G so far (check). EUR.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

#### CT25 · /invoice-generator-estonia

- **Key:** invoice requirements estonia · also: estonia vat invoice; e-resident invoice
- **Group:** CT24–CT31 · **Score:** 2 (a small English-language search for this country; build after CT1–CT23 (plan review 2026-11-28)) · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). e-Residents and freelancers: required fields per the Tax and Customs Board, VAT 24% (raised in 2025: check), the KMKR number, B2B e-invoices on request since 2025 (check what that means for a PDF). EUR.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

#### CT26 · /invoice-generator-lithuania

- **Key:** invoice requirements lithuania · also: lithuania vat invoice
- **Group:** CT24–CT31 · **Score:** 2 (a small English-language search for this country; build after CT1–CT23 (plan review 2026-11-28)) · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). Required fields, PVM 21%, the i.SAF reporting of invoice data by VAT payers (hedge: the data is reported, the PDF stays valid: check). EUR.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

#### CT27 · /invoice-generator-latvia

- **Key:** invoice requirements latvia · also: latvia vat invoice
- **Group:** CT24–CT31 · **Score:** 2 (a small English-language search for this country; build after CT1–CT23 (plan review 2026-11-28)) · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). Required fields per the VID, PVN 21%, the planned B2B e-invoicing (dates moved: check; if it applies, say so first). EUR.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

#### CT28 · /invoice-generator-slovakia

- **Key:** invoice requirements slovakia · also: slovakia vat invoice
- **Group:** CT24–CT31 · **Score:** 2 (a small English-language search for this country; build after CT1–CT23 (plan review 2026-11-28)) · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). Required fields, DPH (rates changed in 2025: check), B2B e-invoicing planned from 2027 (check): until then a PDF is fine, say so with the date. EUR.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

#### CT29 · /invoice-generator-slovenia

- **Key:** invoice requirements slovenia · also: slovenia vat invoice
- **Group:** CT24–CT31 · **Score:** 2 (a small English-language search for this country; build after CT1–CT23 (plan review 2026-11-28)) · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). Required fields, DDV 22% and the reduced rates, B2B e-invoicing planned from 2028 (check), the fiscal cash register for cash payments (hedge: a cash sale needs a fiscally verified receipt). EUR.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

#### CT30 · /invoice-generator-bulgaria

- **Key:** invoice requirements bulgaria · also: bulgaria vat invoice
- **Group:** CT24–CT31 · **Score:** 2 (a small English-language search for this country; build after CT1–CT23 (plan review 2026-11-28)) · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). Required fields per the NRA, VAT 20%, the switch to the euro in 2026 (prices and invoices in EUR, the conversion rate: check). EUR.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

#### CT31 · /invoice-generator-czech-republic

- **Key:** invoice requirements czech republic · also: czech invoice requirements; czech vat invoice
- **Group:** CT24–CT31 · **Score:** 2 (a small English-language search for this country; build after CT1–CT23 (plan review 2026-11-28)) · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). Required fields (IČO, DIČ), DPH 21% and 12% (since 2024: check), the VAT control statement (hedge), invoices by non-VAT payers. CZK.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

### CT32–CT35: India, Japan, Thailand and Quebec (4)

#### CT32 · /invoice-generator-india

- **Key:** gst invoice format india · also: tax invoice format india; gst bill format
- **Group:** CT32–CT35 · **Score:** 2 (a small English-language search for this country; build after CT1–CT23 (plan review 2026-11-28)) · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). GST tax invoice fields (CGST Rules, rule 46: check), GSTIN, HSN/SAC codes, place of supply, CGST + SGST vs IGST; e-invoicing (IRN) is required above a turnover limit, so the page says who can still use a PDF (check the current limit). INR. Link the India GST calculator.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

#### CT33 · /invoice-generator-japan

- **Key:** qualified invoice japan · also: japan invoice system; tekikaku seikyusho
- **Group:** CT32–CT35 · **Score:** 2 (a small English-language search for this country; build after CT1–CT23 (plan review 2026-11-28)) · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). For foreigners and freelancers in Japan: the qualified invoice system since 2023 (the T + 13-digit registration number, consumption tax per rate, 10% and 8% reduced), what an unregistered seller can issue; English with the Japanese terms. JPY.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

#### CT34 · /invoice-generator-thailand

- **Key:** tax invoice thailand · also: thailand vat invoice
- **Group:** CT32–CT35 · **Score:** 2 (a small English-language search for this country; build after CT1–CT23 (plan review 2026-11-28)) · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). Full vs abbreviated tax invoices per the Revenue Department, VAT 7% (check), the 13-digit tax ID, e-Tax invoices optional (check). THB.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

#### CT35 · /invoice-generator-quebec

- **Key:** quebec invoice requirements · also: qst invoice; quebec gst qst invoice
- **Group:** CT32–CT35 · **Score:** 2 (a small English-language search for this country; build after CT1–CT23 (plan review 2026-11-28)) · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). GST 5% + QST 9.975% and both registration numbers, and the Charter of the French language: invoices to Quebec clients must be in French (another language may be added; check the 2025 rules, cite the OQLF). CAD. Link the Canada page and calculator.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

### CT36–CT39: Cross-border invoicing (UK, EU, US) (4)

#### CT36 · /eu-client-from-uk

- **Key:** invoice eu client from uk · also: invoicing eu clients after brexit; uk vat on services to eu
- **Group:** CT36–CT39 · **Score:** not scored · **Intent:** cross-border rules · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). UK businesses billing EU clients: services to EU businesses are usually outside the scope of UK VAT with the reverse charge in the EU; goods are exports (zero-rated, customs); B2C digital services and EU VAT (OSS). Each with its GOV.UK source, hedged. GBP or EUR.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

#### CT37 · /us-client-from-europe

- **Key:** invoice us client from europe · also: invoicing us clients from eu; w-8ben invoice
- **Group:** CT36–CT39 · **Score:** not scored · **Intent:** cross-border rules · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). EU and UK freelancers billing US clients: usually no VAT on B2B services exported (reverse charge or outside the scope: hedge per country), the W-8BEN or W-8BEN-E the client may ask for, USD and bank details that work from the US. Link the international invoice template.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

#### CT38 · /uk-client-from-eu

- **Key:** invoice uk client from eu · also: invoicing uk clients from europe
- **Group:** CT36–CT39 · **Score:** not scored · **Intent:** cross-border rules · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). EU businesses billing UK clients: the UK reverse charge on B2B services, the UK VAT number, goods as exports with customs, GBP vs EUR. Sources from the EU country and GOV.UK.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers

#### CT39 · /oss-invoice

- **Key:** oss invoice · also: one stop shop vat invoice; eu oss invoice requirements
- **Group:** CT36–CT39 · **Score:** not scored · **Intent:** cross-border rules · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). In English: what an invoice must show there, each rule with its official source and the date checked; the generator preset (currency, rate). EU B2C distance sales and digital services above €10,000: the VAT of the customer's country, which invoice rules apply (those of the seller's country under OSS: check), what the OSS return needs. Source: the European Commission's OSS guide.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice: link it); rules without a source and date.
- **Notes:** en-only: none of our 11 languages, or a topic for English speakers
