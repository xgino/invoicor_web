# Country pages (English)

> **Generated, don't edit by hand.** Rules: [RULES.md](../RULES.md); pages and briefs:
> `seo/pages/`; then `npm run pages`. Back to the [plan](../PLAN.md).

**7 done · 32 planned**

## Direction

URL, key, sections, what these pages can and can't do, links and languages: [RULES.md § CT · Country pages (English)](../RULES.md#ct--country-pages-english).

## Done (7): don't build these again

**CT1** `/invoice-generator-uk` uk vat invoice requirements · **CT2** `/invoice-generator-ireland` vat invoice ireland · **CT3** `/invoice-generator-australia` tax invoice australia · **CT4** `/invoice-generator-new-zealand` gst invoice nz · **CT5** `/invoice-generator-canada` gst hst invoice canada · **CT6** `/invoice-generator-south-africa` vat invoice south africa · **CT7** `/reverse-charge-invoice` eu reverse charge invoice

## Planned (32)

### CT8–CT13: Country pages II (6)

#### CT8 · /invoice-generator-singapore

- **Key:** gst invoice singapore · also: tax invoice singapore; iras invoice requirements
- **Group:** CT8–CT13 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub): the generator preset (SGD, 9% GST) plus IRAS tax invoice rules: the GST registration number, the words 'tax invoice', simplified tax invoices under the threshold, not registered = no GST. Sources: iras.gov.sg, dated.
- **Don't write about:** General invoice fields (not this page's topic).

#### CT9 · /invoice-generator-nigeria

- **Key:** vat invoice nigeria · also: invoice template nigeria; firs invoice requirements
- **Group:** CT8–CT13 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub): the generator preset (NGN, 7.5% VAT) plus what an invoice must show (TIN, VAT), the current e-invoicing plans of the tax authority (check: if e-invoicing becomes mandatory for a business size, say so plainly). Sources: the tax authority's site, dated.
- **Don't write about:** General invoice fields (not this page's topic).

#### CT10 · /invoice-generator-uae

- **Key:** tax invoice uae · also: vat invoice uae; fta invoice requirements
- **Group:** CT8–CT13 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub): the generator preset (AED, 5% VAT) plus FTA tax invoice rules: the TRN, the words 'tax invoice', simplified tax invoices, the coming e-invoicing rollout (check dates and say plainly whether a PDF still counts). Sources: tax.gov.ae, dated.
- **Don't write about:** General invoice fields (not this page's topic).

#### CT11 · /invoice-generator-malta

- **Key:** vat invoice malta · also: malta invoice requirements
- **Group:** CT8–CT13 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub): EUR, VAT rates (check), the VAT number; Malta's rules from the CFR. Sources dated.
- **Don't write about:** General invoice fields (not this page's topic).

#### CT12 · /invoice-generator-hong-kong

- **Key:** invoice template hong kong · also: hong kong invoice requirements
- **Group:** CT8–CT13 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub): HKD, no VAT or GST in Hong Kong; what businesses usually show (business registration number) and record-keeping rules. Sources dated.
- **Don't write about:** General invoice fields (not this page's topic).

#### CT13 · /invoice-generator-switzerland

- **Key:** vat invoice switzerland · also: mwst invoice switzerland
- **Group:** CT8–CT13 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub): CHF, MWST/TVA rates (8.1/2.6/3.8% since 2024; check), the UID with 'MWST', the QR-bill (Swiss payment slip: Invoicor doesn't make QR-bills: say so). Sources: estv.admin.ch, dated.
- **Don't write about:** General invoice fields (not this page's topic).

### CT14–CT23: European countries in English (for foreign freelancers) (10)

#### CT14 · /invoice-generator-germany

- **Key:** invoice requirements germany · also: german invoice requirements; freelance invoice germany
- **Group:** CT14–CT23 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). For foreign freelancers and small businesses there who search in English: what an invoice must show, with each rule's official source and the date checked; the generator preset. §14 UStG fields; Steuernummer vs USt-IdNr.; the Kleinunternehmer note (§19 UStG, the thresholds changed in 2025: check); EUR, 19% / 7%; e-invoicing (receiving since 2025, sending phased in from 2027: check and date).
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice).
- **Notes:** pairs with /de/rechnung-pflichtangaben (same rules, in the local language) via hreflang once both exist

#### CT15 · /invoice-generator-netherlands

- **Key:** invoice requirements netherlands · also: dutch invoice requirements; zzp invoice netherlands
- **Group:** CT14–CT23 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). For foreign freelancers and small businesses there who search in English: what an invoice must show, with each rule's official source and the date checked; the generator preset. The Belastingdienst's required fields; KvK and btw-id; the KOR (small-business scheme); 'btw verlegd'; EUR, 21% / 9%.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice).
- **Notes:** pairs with /nl/factuureisen (same rules, in the local language) via hreflang once both exist

#### CT16 · /invoice-generator-france

- **Key:** invoice requirements france · also: french invoice requirements; auto entrepreneur invoice france
- **Group:** CT14–CT23 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). For foreign freelancers and small businesses there who search in English: what an invoice must show, with each rule's official source and the date checked; the generator preset. Mentions obligatoires (SIREN/SIRET, the late-payment penalty and the €40 recovery fee); 'TVA non applicable, art. 293 B du CGI'; EUR, 20% / 10% / 5.5% / 2.1%; B2B e-invoicing: receiving from 2026, sending for small businesses from 2027 (check and date).
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice).
- **Notes:** pairs with /fr/mentions-obligatoires-facture (same rules, in the local language) via hreflang once both exist

#### CT17 · /invoice-generator-spain

- **Key:** invoice requirements spain · also: spanish invoice requirements; autonomo invoice spain
- **Group:** CT14–CT23 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). For foreign freelancers and small businesses there who search in English: what an invoice must show, with each rule's official source and the date checked; the generator preset. Required fields (Real Decreto 1619/2012); NIF/NIE; IRPF withholding on professional invoices (15%, 7% for new autónomos: check); EUR, 21% / 10% / 4%; Verifactu and B2B e-invoicing (dates moved: check and date).
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice).
- **Notes:** pairs with /es/requisitos-factura (same rules, in the local language) via hreflang once both exist

#### CT18 · /invoice-generator-austria

- **Key:** invoice requirements austria · also: austrian invoice requirements
- **Group:** CT14–CT23 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). For foreign freelancers and small businesses there who search in English: what an invoice must show, with each rule's official source and the date checked; the generator preset. §11 UStG (AT) fields, extra details above €10,000 and the small-invoice rule up to €400; UID number; Kleinunternehmer (threshold changed in 2025: check); EUR, 20% / 13% / 10%.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice).
- **Notes:** no local page planned (Austria: the German page covers the language)

#### CT19 · /invoice-generator-sweden

- **Key:** invoice requirements sweden · also: swedish invoice requirements
- **Group:** CT14–CT23 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). For foreign freelancers and small businesses there who search in English: what an invoice must show, with each rule's official source and the date checked; the generator preset. Skatteverket's required fields; momsregistreringsnummer; F-skatt on the invoice; the small-business VAT exemption (2025: check); SEK, 25% / 12% / 6%.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice).
- **Notes:** pairs with /sv/vad-ska-sta-pa-en-faktura (same rules, in the local language) via hreflang once both exist

#### CT20 · /invoice-generator-denmark

- **Key:** invoice requirements denmark · also: danish invoice requirements
- **Group:** CT14–CT23 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). For foreign freelancers and small businesses there who search in English: what an invoice must show, with each rule's official source and the date checked; the generator preset. Skattestyrelsen's required fields; CVR number; registration below DKK 50,000 (check); DKK, 25%; the bookkeeping law's rules for digital systems (hedge).
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice).
- **Notes:** pairs with /da/krav-til-faktura (same rules, in the local language) via hreflang once both exist

#### CT21 · /invoice-generator-norway

- **Key:** invoice requirements norway · also: norwegian invoice requirements
- **Group:** CT14–CT23 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). For foreign freelancers and small businesses there who search in English: what an invoice must show, with each rule's official source and the date checked; the generator preset. The bookkeeping regulation's fields; organisasjonsnummer + 'MVA'; registration from NOK 50,000 (check); NOK, 25% / 15% / 12%; not in the EU: no EU reverse charge (hedge).
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice).
- **Notes:** pairs with /nb/krav-til-faktura (same rules, in the local language) via hreflang once both exist

#### CT22 · /invoice-generator-finland

- **Key:** invoice requirements finland · also: finnish invoice requirements
- **Group:** CT14–CT23 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). For foreign freelancers and small businesses there who search in English: what an invoice must show, with each rule's official source and the date checked; the generator preset. Vero.fi's required fields; Y-tunnus and VAT number; the small-business threshold (raised in 2025: check); EUR, the standard rate 25.5% since 2024 and the reduced rates (check 2026 changes).
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice).
- **Notes:** no local page planned (Austria: the German page covers the language)

#### CT23 · /invoice-generator-cyprus

- **Key:** invoice requirements cyprus · also: cyprus vat invoice
- **Group:** CT14–CT23 · **Score:** not scored · **Intent:** country rules + generator preset · **Languages:** en-only
- **Write about:** Page type ready (task S3): write it in content/countries.json (countrySchema in lib/content-countries.ts, a dated source for every rule) and add its route file (tests/unit/countries.test.ts says what goes in it; the first one also adds the /countries hub). For foreign freelancers and small businesses there who search in English: what an invoice must show, with each rule's official source and the date checked; the generator preset. The Tax Department's required fields; TIC and VAT number; the registration threshold (check); EUR, the standard and reduced rates (check). Many businesses work in English.
- **Don't write about:** The general 'what goes on an invoice' (not this page's topic); the EU reverse charge in depth (/reverse-charge-invoice).
- **Notes:** no local page planned (Austria: the German page covers the language)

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
