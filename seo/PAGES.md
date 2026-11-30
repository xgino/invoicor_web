# Pages we have

> **Generated, don't edit by hand.** Every live page on invoicor.com and its translations,
> with its **key** (the search it's for), its language decision and the
> date it was made. What we still want to build is in [PLAN.md](PLAN.md). The data for both is
> [pages/](pages/) (one CSV per category). After adding or removing pages: `npm run build && npm run pages`.
> Is a key taken? `npm run pages -- --check "plumbing deposit invoice"` (`--lang de` for German).
> The site test fails when this file or the CSV is behind the site.

**822 live pages** · last change 2026-11-30 · 639 more planned in [PLAN.md](PLAN.md)

## Counts

| Section | Live | Page types |
|---|---|---|
| other English pages | 41 | country 23, generator 9, legal 2, trust 2, home 1, support 1, program 1, android 1, hub 1 |
| /compare | 37 | compare 36, hub 1 |
| /guides | 11 | guide 10, hub 1 |
| /industries | 48 | industry 47, hub 1 |
| /templates | 82 | template 65, template (invoice type) 16, hub 1 |
| /tools | 17 | tool 17 |
| /da | 80 | tool 14, industry 12, template (invoice type) 11, template (trade) 10, guide 9, template 7, generator 5, hub 3, country 2, trust 2, local topic 1, home 1, support 1, program 1, android 1 |
| /de | 90 | industry 19, template 16, tool 14, template (invoice type) 12, guide 9, generator 7, hub 3, country 2, local topic 2, trust 2, home 1, support 1, program 1, android 1 |
| /es | 78 | tool 15, industry 11, template (trade) 10, template 9, template (invoice type) 8, guide 8, generator 5, hub 3, country 2, trust 2, local topic 1, home 1, support 1, program 1, android 1 |
| /fr | 90 | tool 15, template 13, template (invoice type) 12, industry 12, template (trade) 10, guide 9, generator 8, hub 3, country 2, trust 2, home 1, support 1, program 1, android 1 |
| /it | 24 | tool 14, generator 5, trust 2, home 1, support 1, android 1 |
| /nb | 52 | tool 14, template (trade) 10, guide 8, generator 4, template (invoice type) 3, hub 3, industry 2, country 2, trust 2, template 1, home 1, support 1, android 1 |
| /nl | 73 | tool 14, template (trade) 10, template (invoice type) 10, template 9, guide 9, generator 6, industry 4, hub 3, country 2, trust 2, home 1, support 1, program 1, android 1 |
| /pl | 26 | tool 14, generator 6, trust 2, home 1, support 1, program 1, android 1 |
| /pt | 20 | tool 13, trust 2, generator 1, home 1, support 1, program 1, android 1 |
| /sv | 53 | tool 14, template (invoice type) 11, guide 9, generator 5, industry 3, hub 3, country 2, trust 2, home 1, support 1, program 1, android 1 |

## Languages

Every page has a language decision in the `localize` column (roadmap R4): **yes** = written per
country in all 11 languages (local words, rules and examples, not word for word), **local** = only
in its own language, **en-only** = stays English. Which live page misses which language:
[LANGUAGES.md](LANGUAGES.md) (the gap map).

| Page type | Decision | English | Per other language | Still to write |
|---|---|---|---|---|
| template | yes | 65 | 0–16 | 595 |
| template (invoice type) | yes, en-only | 16 | 0–12 | 73 |
| industry | yes, en-only | 47 | 0–19 | 397 |
| compare | en-only | 36 | 0 |  |
| tool | yes, en-only | 17 | 13–15 | 9 |
| country | en-only, yes | 23 | 0–2 | 3 |
| generator | yes | 9 | 1–8 | 38 |
| guide | yes, en-only | 10 | 0–9 | 29 |
| home | yes | 1 | 1 |  |
| hub | yes, en-only | 5 | 0–3 | 9 |
| support | yes | 1 | 1 |  |
| program | yes | 1 | 0–1 | 2 |
| legal | en-only | 2 | 0 |  |
| android | yes | 1 | 1 |  |
| trust | yes | 2 | 2 |  |

**1155 language versions still to write** for live pages.

### invoicor.com: page type × language

| Type | en | nl | de | fr | es | it | pt | pl | sv | da | nb |
|---|---|---|---|---|---|---|---|---|---|---|---|
| template | 65 | 9 | 16 | 13 | 9 | · | · | · | · | 7 | 1 |
| template (trade) | · | 10 | · | 10 | 10 | · | · | · | · | 10 | 10 |
| template (invoice type) | 16 | 10 | 12 | 12 | 8 | · | · | · | 11 | 11 | 3 |
| industry | 47 | 4 | 19 | 12 | 11 | · | · | · | 3 | 12 | 2 |
| compare | 36 | · | · | · | · | · | · | · | · | · | · |
| tool | 17 | 14 | 14 | 15 | 15 | 14 | 13 | 14 | 14 | 14 | 14 |
| country | 23 | 2 | 2 | 2 | 2 | · | · | · | 2 | 2 | 2 |
| local topic | · | · | 2 | · | 1 | · | · | · | · | 1 | · |
| generator | 9 | 6 | 7 | 8 | 5 | 5 | 1 | 6 | 5 | 5 | 4 |
| guide | 10 | 9 | 9 | 9 | 8 | · | · | · | 9 | 9 | 8 |
| home | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| hub | 5 | 3 | 3 | 3 | 3 | · | · | · | 3 | 3 | 3 |
| support | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| program | 1 | 1 | 1 | 1 | 1 | · | 1 | 1 | 1 | 1 | · |
| legal | 2 | · | · | · | · | · | · | · | · | · | · |
| android | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| trust | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |

### Made per day

| Date | Pages | What |
|---|---|---|
| 2026-11-30 | 53 | translations 53 (9 languages: template 43, program 8, industry 2) |
| 2026-11-29 | 311 | country 16, tool 13, translations 282 (10 languages: tool 101, guide 61, industry 51, generator 42, country 14, hub 7, local topic 4, template (invoice type) 2) |
| 2026-11-28 | 197 | compare 16, template 15, guide 10, generator 8, country 7, industry 4, hub 2, translations 135 (10 languages: template (invoice type) 53, template (trade) 50, trust 20, industry 10, template 2) |
| 2026-11-27 | 54 | template (invoice type) 16, trust 2, translations 36 (7 languages: hub 14, template (invoice type) 12, template 10) |
| 2026-11-26 | 53 | template 30, industry 23 |
| 2026-11-18 | 124 | template 10, industry 10, compare 10, tool 4, hub 3, legal 2, generator 1, home 1, support 1, program 1, android 1, translations 80 (10 languages: tool 40, generator 10, home 10, support 10, android 10) |
| 2026-11-17 | 30 | template 10, industry 10, compare 10 |

## Keys that are too close

Live pages in the same language whose keys share most of their words (≥ 60%).
They may compete for the same search: merge them, or give one a clearly different key and intent.

| Alike | Page | Key | Page | Key |
|---|---|---|---|---|
| 68% | /free-invoice-generator | free invoice generator | /free-estimate-generator | free estimate generator |
| 62% | /es/guias/factura-o-recibo | diferencia entre factura y recibo | /es/guias/presupuesto-o-factura | diferencia entre presupuesto y factura |
| 62% | /sv/guider/faktura-eller-kvitto | skillnad mellan faktura och kvitto | /sv/guider/offert-eller-faktura | skillnad mellan offert och faktura |
| 62% | /da/guides/faktura-eller-kvittering | forskel på faktura og kvittering | /da/guides/tilbud-eller-faktura | forskel på tilbud og faktura |
| 62% | /nb/guider/faktura-eller-kvittering | forskjell på faktura og kvittering | /nb/guider/tilbud-eller-faktura | forskjell på tilbud og faktura |
| 62% | /templates/cleaning-services | cleaning invoice template | /templates/window-cleaning | window cleaning invoice template |
| 62% | /templates/cleaning-services | cleaning invoice template | /templates/carpet-cleaning | carpet cleaning invoice template |
| 60% | /fr/outils/calcul-taux-de-marge | calcul taux de marge | /fr/outils/calcul-taux-de-marque | calcul taux de marque |

## All pages

### other English pages (41)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| / | invoice app iphone | home | yes | 2026-11-18 |
| /about | about invoicor | trust | yes | 2026-11-27 |
| /affiliate | invoicor affiliate program | program | yes | 2026-11-18 |
| /android | invoicor for android: coming soon | android | yes | 2026-11-18 |
| /contact | contact invoicor | trust | yes | 2026-11-27 |
| /countries | invoice requirements by country | hub | en-only | 2026-11-28 |
| /free-credit-note-generator | credit note generator | generator | yes | 2026-11-28 |
| /free-delivery-note-generator | delivery note generator | generator | yes | 2026-11-28 |
| /free-estimate-generator | free estimate generator | generator | yes | 2026-11-28 |
| /free-invoice-generator | free invoice generator | generator | yes | 2026-11-18 |
| /free-proforma-invoice-generator | proforma invoice generator | generator | yes | 2026-11-28 |
| /free-purchase-order-generator | purchase order generator | generator | yes | 2026-11-28 |
| /free-receipt-generator | free receipt generator | generator | yes | 2026-11-28 |
| /free-statement-of-account-generator | statement of account generator | generator | yes | 2026-11-28 |
| /free-work-order-generator | work order generator | generator | yes | 2026-11-28 |
| /help | invoicor help | support | yes | 2026-11-18 |
| /invoice-generator-australia | tax invoice australia | country | en-only | 2026-11-28 |
| /invoice-generator-austria | invoice requirements austria | country | en-only | 2026-11-29 |
| /invoice-generator-canada | gst hst invoice canada | country | en-only | 2026-11-28 |
| /invoice-generator-cyprus | invoice requirements cyprus | country | en-only | 2026-11-29 |
| /invoice-generator-denmark | invoice requirements denmark | country | en-only | 2026-11-29 |
| /invoice-generator-finland | invoice requirements finland | country | en-only | 2026-11-29 |
| /invoice-generator-france | invoice requirements france | country | en-only | 2026-11-29 |
| /invoice-generator-germany | invoice requirements germany | country | en-only | 2026-11-29 |
| /invoice-generator-hong-kong | invoice template hong kong | country | en-only | 2026-11-29 |
| /invoice-generator-ireland | vat invoice ireland | country | en-only | 2026-11-28 |
| /invoice-generator-malta | vat invoice malta | country | en-only | 2026-11-29 |
| /invoice-generator-netherlands | invoice requirements netherlands | country | en-only | 2026-11-29 |
| /invoice-generator-new-zealand | gst invoice nz | country | en-only | 2026-11-28 |
| /invoice-generator-nigeria | vat invoice nigeria | country | en-only | 2026-11-29 |
| /invoice-generator-norway | invoice requirements norway | country | en-only | 2026-11-29 |
| /invoice-generator-singapore | gst invoice singapore | country | en-only | 2026-11-29 |
| /invoice-generator-south-africa | vat invoice south africa | country | en-only | 2026-11-28 |
| /invoice-generator-spain | invoice requirements spain | country | en-only | 2026-11-29 |
| /invoice-generator-sweden | invoice requirements sweden | country | en-only | 2026-11-29 |
| /invoice-generator-switzerland | vat invoice switzerland | country | en-only | 2026-11-29 |
| /invoice-generator-uae | tax invoice uae | country | en-only | 2026-11-29 |
| /invoice-generator-uk | uk vat invoice requirements | country | en-only | 2026-11-28 |
| /privacy | invoicor privacy policy | legal | en-only | 2026-11-18 |
| /reverse-charge-invoice | eu reverse charge invoice | country | yes | 2026-11-28 |
| /terms | invoicor terms of service | legal | en-only | 2026-11-18 |

### /compare (37)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /compare | invoice app alternatives | hub | en-only | 2026-11-18 |
| /compare/17hats | 17hats alternative | compare | en-only | 2026-11-28 |
| /compare/akaunting | akaunting alternative | compare | en-only | 2026-11-28 |
| /compare/billdu | billdu alternative | compare | en-only | 2026-11-18 |
| /compare/bonsai | bonsai alternative | compare | en-only | 2026-11-17 |
| /compare/bookipi | bookipi alternative | compare | en-only | 2026-11-18 |
| /compare/dubsado | dubsado alternative | compare | en-only | 2026-11-28 |
| /compare/fieldpulse | fieldpulse alternative | compare | en-only | 2026-11-28 |
| /compare/freshbooks | freshbooks alternative | compare | en-only | 2026-11-17 |
| /compare/harvest | harvest alternative | compare | en-only | 2026-11-18 |
| /compare/hiveage | hiveage alternative | compare | en-only | 2026-11-28 |
| /compare/honeybook | honeybook alternative | compare | en-only | 2026-11-17 |
| /compare/housecall-pro | housecall pro alternative | compare | en-only | 2026-11-18 |
| /compare/invoice-fly | invoice fly alternative | compare | en-only | 2026-11-18 |
| /compare/invoice-home | invoice home alternative | compare | en-only | 2026-11-28 |
| /compare/invoice-ninja | invoice ninja alternative | compare | en-only | 2026-11-18 |
| /compare/invoice-simple | invoice simple alternative | compare | en-only | 2026-11-28 |
| /compare/invoice2go | invoice2go alternative | compare | en-only | 2026-11-17 |
| /compare/invoiceberry | invoiceberry alternative | compare | en-only | 2026-11-28 |
| /compare/invoicely | invoicely alternative | compare | en-only | 2026-11-28 |
| /compare/invoicera | invoicera alternative | compare | en-only | 2026-11-28 |
| /compare/jobber | jobber alternative | compare | en-only | 2026-11-18 |
| /compare/joist | joist alternative | compare | en-only | 2026-11-18 |
| /compare/kashoo | kashoo alternative | compare | en-only | 2026-11-28 |
| /compare/moon-invoice | moon invoice alternative | compare | en-only | 2026-11-28 |
| /compare/paypal-invoicing | paypal invoicing alternative | compare | en-only | 2026-11-28 |
| /compare/plutio | plutio alternative | compare | en-only | 2026-11-28 |
| /compare/quickbooks | quickbooks alternative | compare | en-only | 2026-11-17 |
| /compare/servicem8 | servicem8 alternative | compare | en-only | 2026-11-18 |
| /compare/square-invoices | square invoices alternative | compare | en-only | 2026-11-17 |
| /compare/stripe-invoices | stripe invoicing alternative | compare | en-only | 2026-11-17 |
| /compare/sumup-invoices | sumup invoices alternative | compare | en-only | 2026-11-28 |
| /compare/tradify | tradify alternative | compare | en-only | 2026-11-28 |
| /compare/wave | wave alternative | compare | en-only | 2026-11-17 |
| /compare/xero | xero alternative | compare | en-only | 2026-11-17 |
| /compare/zervant | zervant alternative | compare | en-only | 2026-11-18 |
| /compare/zoho-invoice | zoho invoice alternative | compare | en-only | 2026-11-17 |

### /guides (11)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /guides | invoicing guides | hub | yes | 2026-11-28 |
| /guides/how-to-invoice-as-a-freelancer | how to invoice as a freelancer | guide | yes | 2026-11-28 |
| /guides/how-to-make-an-invoice-on-iphone | how to make an invoice on iphone | guide | yes | 2026-11-28 |
| /guides/how-to-send-an-invoice | how to send an invoice | guide | yes | 2026-11-28 |
| /guides/how-to-track-invoices | how to track invoices | guide | yes | 2026-11-28 |
| /guides/how-to-write-an-invoice | how to write an invoice | guide | yes | 2026-11-28 |
| /guides/invoice-vs-receipt | invoice vs receipt | guide | yes | 2026-11-28 |
| /guides/net-30 | net 30 payment terms | guide | yes | 2026-11-28 |
| /guides/quote-vs-invoice | quote vs invoice | guide | yes | 2026-11-28 |
| /guides/unpaid-invoice | how to follow up on an unpaid invoice | guide | en-only | 2026-11-28 |
| /guides/what-is-an-invoice | what is an invoice | guide | yes | 2026-11-28 |

### /industries (48)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /industries | invoicing software by industry | hub | yes | 2026-11-18 |
| /industries/appliance-repair | invoice app for appliance repair technicians | industry | yes | 2026-11-26 |
| /industries/auto-detailing-mechanics | invoice app for mechanics | industry | yes | 2026-11-17 |
| /industries/bookkeepers | invoice app for bookkeepers | industry | yes | 2026-11-26 |
| /industries/carpenters | invoice app for carpenters | industry | yes | 2026-11-26 |
| /industries/carpet-cleaners | invoice app for carpet cleaners | industry | yes | 2026-11-26 |
| /industries/caterers | invoice app for caterers | industry | yes | 2026-11-18 |
| /industries/cleaning-services | invoice app for cleaning business | industry | yes | 2026-11-17 |
| /industries/consultants-coaches | invoicing software for consultants | industry | yes | 2026-11-17 |
| /industries/copywriters | invoice app for copywriters | industry | yes | 2026-11-26 |
| /industries/djs | invoice app for djs | industry | yes | 2026-11-26 |
| /industries/electricians | invoice app for electricians | industry | yes | 2026-11-17 |
| /industries/event-planners | invoice app for event planners | industry | yes | 2026-11-26 |
| /industries/flooring-installers | invoice app for flooring installers | industry | yes | 2026-11-26 |
| /industries/florists | invoice app for florists | industry | yes | 2026-11-26 |
| /industries/freelance-designers | invoicing app for freelance designers | industry | yes | 2026-11-17 |
| /industries/freelancers | invoice app for freelancers | industry | yes | 2026-11-28 |
| /industries/general-contractors | invoice app for contractors | industry | yes | 2026-11-17 |
| /industries/hair-makeup-artists | invoice app for makeup artists | industry | yes | 2026-11-18 |
| /industries/home-service-businesses | invoice app for home service businesses | industry | en-only | 2026-11-28 |
| /industries/interior-designers | invoice app for interior designers | industry | yes | 2026-11-26 |
| /industries/junk-removal | invoice app for junk removal businesses | industry | yes | 2026-11-26 |
| /industries/landscaping-lawn-care | landscaping invoicing software | industry | yes | 2026-11-17 |
| /industries/locksmiths | invoice app for locksmiths | industry | yes | 2026-11-26 |
| /industries/masons | invoice app for masons | industry | yes | 2026-11-26 |
| /industries/massage-therapists | invoice app for massage therapists | industry | yes | 2026-11-26 |
| /industries/movers | invoice app for movers | industry | yes | 2026-11-18 |
| /industries/music-teachers | invoice app for music teachers | industry | yes | 2026-11-26 |
| /industries/painters | invoice app for painters | industry | yes | 2026-11-18 |
| /industries/personal-trainers | invoicing for personal trainers | industry | yes | 2026-11-17 |
| /industries/pest-control | pest control invoicing software | industry | yes | 2026-11-18 |
| /industries/pet-care | invoice app for dog walkers | industry | yes | 2026-11-18 |
| /industries/photographers-videographers | invoicing software for photographers | industry | yes | 2026-11-17 |
| /industries/plumbers-hvac | invoice app for plumbers | industry | yes | 2026-11-17 |
| /industries/pool-service | invoice app for pool service companies | industry | yes | 2026-11-26 |
| /industries/pressure-washing | invoice app for pressure washing businesses | industry | yes | 2026-11-26 |
| /industries/roofers | roofing invoice app | industry | yes | 2026-11-18 |
| /industries/self-employed | invoice app for self employed | industry | yes | 2026-11-28 |
| /industries/snow-removal | invoice app for snow removal businesses | industry | yes | 2026-11-26 |
| /industries/social-media-managers | invoice app for social media managers | industry | yes | 2026-11-26 |
| /industries/tile-installers | invoice app for tile installers | industry | yes | 2026-11-26 |
| /industries/tradespeople | invoice app for tradespeople | industry | yes | 2026-11-28 |
| /industries/translators | invoice app for translators | industry | yes | 2026-11-26 |
| /industries/tree-service | invoice app for tree service companies | industry | yes | 2026-11-26 |
| /industries/tutors | invoice app for tutors | industry | yes | 2026-11-18 |
| /industries/virtual-assistants | invoice app for virtual assistants | industry | yes | 2026-11-18 |
| /industries/web-developers | invoice app for freelance developers | industry | yes | 2026-11-18 |
| /industries/window-cleaners | invoice app for window cleaners | industry | yes | 2026-11-26 |

### /templates (82)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /templates | invoice templates | hub | yes | 2026-11-18 |
| /templates/appliance-repair | appliance repair invoice template | template | yes | 2026-11-26 |
| /templates/architect | architect invoice template | template | yes | 2026-11-28 |
| /templates/auto-body | auto body invoice template | template | yes | 2026-11-28 |
| /templates/auto-detailing | auto detailing invoice template | template | yes | 2026-11-17 |
| /templates/auto-repair | auto repair invoice template | template | yes | 2026-11-28 |
| /templates/bartending | bartending invoice template | template | yes | 2026-11-28 |
| /templates/bookkeeping | bookkeeping invoice template | template | yes | 2026-11-26 |
| /templates/carpentry | carpentry invoice template | template | yes | 2026-11-26 |
| /templates/carpet-cleaning | carpet cleaning invoice template | template | yes | 2026-11-26 |
| /templates/catering | catering invoice template | template | yes | 2026-11-18 |
| /templates/cleaning-services | cleaning invoice template | template | yes | 2026-11-17 |
| /templates/commercial-invoice | commercial invoice template | template (invoice type) | yes | 2026-11-27 |
| /templates/concrete | concrete invoice template | template | yes | 2026-11-28 |
| /templates/construction | construction invoice template | template | yes | 2026-11-18 |
| /templates/consulting | consulting invoice template | template | yes | 2026-11-17 |
| /templates/copywriting | copywriter invoice template | template | yes | 2026-11-26 |
| /templates/deposit-invoice | deposit invoice template | template (invoice type) | yes | 2026-11-27 |
| /templates/dj | dj invoice template | template | yes | 2026-11-26 |
| /templates/dog-grooming | dog grooming invoice template | template | yes | 2026-11-28 |
| /templates/drywall | drywall invoice template | template | yes | 2026-11-26 |
| /templates/electrician | electrician invoice template | template | yes | 2026-11-18 |
| /templates/equipment-rental | equipment rental invoice template | template | yes | 2026-11-28 |
| /templates/event-planning | event planner invoice template | template | yes | 2026-11-26 |
| /templates/event-venue | event venue invoice template | template | yes | 2026-11-28 |
| /templates/expense-reimbursement-invoice | reimbursement invoice template | template (invoice type) | yes | 2026-11-27 |
| /templates/fence-installation | fence installation invoice template | template | yes | 2026-11-26 |
| /templates/final-invoice | final invoice template | template (invoice type) | yes | 2026-11-27 |
| /templates/flooring | flooring invoice template | template | yes | 2026-11-26 |
| /templates/florist | florist invoice template | template | yes | 2026-11-26 |
| /templates/freelance-design | graphic design invoice template | template | yes | 2026-11-17 |
| /templates/freelance-invoice | freelance invoice template | template (invoice type) | yes | 2026-11-27 |
| /templates/garage-door-repair | garage door repair invoice template | template | yes | 2026-11-26 |
| /templates/hair-salon | hair salon invoice template | template | yes | 2026-11-28 |
| /templates/handyman | handyman invoice template | template | yes | 2026-11-17 |
| /templates/hourly-invoice | hourly invoice template | template (invoice type) | yes | 2026-11-27 |
| /templates/hvac | hvac invoice template | template | yes | 2026-11-17 |
| /templates/independent-contractor-invoice | independent contractor invoice template | template (invoice type) | en-only | 2026-11-27 |
| /templates/interior-design | interior design invoice template | template | yes | 2026-11-26 |
| /templates/junk-removal | junk removal invoice template | template | yes | 2026-11-26 |
| /templates/labor-and-materials-invoice | labor and materials invoice template | template (invoice type) | yes | 2026-11-27 |
| /templates/landscaping | landscaping invoice template | template | yes | 2026-11-17 |
| /templates/life-coaching | life coach invoice template | template | yes | 2026-11-28 |
| /templates/locksmith | locksmith invoice template | template | yes | 2026-11-26 |
| /templates/makeup-artist | makeup artist invoice template | template | yes | 2026-11-26 |
| /templates/masonry | masonry invoice template | template | yes | 2026-11-26 |
| /templates/massage-therapy | massage therapy invoice template | template | yes | 2026-11-26 |
| /templates/milestone-invoice | milestone invoice template | template (invoice type) | yes | 2026-11-27 |
| /templates/monthly-invoice | monthly invoice template | template (invoice type) | yes | 2026-11-27 |
| /templates/moving | moving company invoice template | template | yes | 2026-11-18 |
| /templates/music-lessons | music teacher invoice template | template | yes | 2026-11-26 |
| /templates/no-vat-invoice | invoice without vat template | template (invoice type) | yes | 2026-11-27 |
| /templates/painting | painting invoice template | template | yes | 2026-11-18 |
| /templates/past-due-invoice | past due invoice template | template (invoice type) | en-only | 2026-11-27 |
| /templates/personal-training | personal trainer invoice template | template | yes | 2026-11-18 |
| /templates/pest-control | pest control invoice template | template | yes | 2026-11-18 |
| /templates/pet-sitting | pet sitting invoice template | template | yes | 2026-11-26 |
| /templates/phone-repair | phone repair invoice template | template | yes | 2026-11-28 |
| /templates/photography | photography invoice template | template | yes | 2026-11-17 |
| /templates/plastering | plastering invoice template | template | yes | 2026-11-28 |
| /templates/plumbing | plumbing invoice template | template | yes | 2026-11-17 |
| /templates/pool-service | pool service invoice template | template | yes | 2026-11-26 |
| /templates/pressure-washing | pressure washing invoice template | template | yes | 2026-11-26 |
| /templates/private-investigator | private investigator invoice template | template | yes | 2026-11-28 |
| /templates/real-estate | real estate invoice template | template | yes | 2026-11-28 |
| /templates/remodeling | remodeling invoice template | template | yes | 2026-11-26 |
| /templates/retainer-invoice | retainer invoice template | template (invoice type) | yes | 2026-11-27 |
| /templates/roofing | roofing invoice template | template | yes | 2026-11-18 |
| /templates/sales-invoice | sales invoice template | template (invoice type) | yes | 2026-11-27 |
| /templates/service-invoice | service invoice template | template (invoice type) | yes | 2026-11-27 |
| /templates/snow-removal | snow removal invoice template | template | yes | 2026-11-26 |
| /templates/social-media-management | social media manager invoice template | template | yes | 2026-11-26 |
| /templates/subcontractor-invoice | subcontractor invoice template | template (invoice type) | yes | 2026-11-27 |
| /templates/tile-installation | tile installation invoice template | template | yes | 2026-11-26 |
| /templates/translation | translation invoice template | template | yes | 2026-11-26 |
| /templates/tree-service | tree service invoice template | template | yes | 2026-11-26 |
| /templates/tutoring | tutoring invoice template | template | yes | 2026-11-18 |
| /templates/upholstery | upholstery invoice template | template | yes | 2026-11-28 |
| /templates/videography | videography invoice template | template | yes | 2026-11-17 |
| /templates/virtual-assistant | virtual assistant invoice template | template | yes | 2026-11-26 |
| /templates/web-development | web development invoice template | template | yes | 2026-11-18 |
| /templates/window-cleaning | window cleaning invoice template | template | yes | 2026-11-26 |

### /tools (17)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /tools | free invoicing tools | tool | yes | 2026-11-18 |
| /tools/deposit-calculator | deposit calculator | tool | yes | 2026-11-29 |
| /tools/discount-calculator | discount calculator | tool | yes | 2026-11-29 |
| /tools/due-date-calculator | invoice due date calculator | tool | yes | 2026-11-29 |
| /tools/early-payment-discount-calculator | early payment discount calculator | tool | yes | 2026-11-29 |
| /tools/hourly-rate-calculator | freelance hourly rate calculator | tool | yes | 2026-11-18 |
| /tools/hours-calculator | hours calculator | tool | yes | 2026-11-18 |
| /tools/invoice-number-generator | invoice number generator | tool | yes | 2026-11-29 |
| /tools/markup-calculator | markup calculator | tool | yes | 2026-11-29 |
| /tools/paypal-fee-calculator | paypal fee calculator | tool | yes | 2026-11-29 |
| /tools/profit-margin-calculator | profit margin calculator | tool | yes | 2026-11-29 |
| /tools/prorated-invoice-calculator | prorated invoice calculator | tool | yes | 2026-11-29 |
| /tools/retainage-calculator | retainage calculator | tool | en-only | 2026-11-29 |
| /tools/sales-tax-calculator | sales tax calculator | tool | en-only | 2026-11-29 |
| /tools/square-fee-calculator | square fee calculator | tool | yes | 2026-11-29 |
| /tools/stripe-fee-calculator | stripe fee calculator | tool | yes | 2026-11-29 |
| /tools/vat-calculator | vat calculator | tool | yes | 2026-11-18 |

### /da (80)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /da | faktura-app til iphone | home | yes | 2026-11-18 |
| /da/affiliateprogram | affiliate program regnskabsprogram | program | yes | 2026-11-30 |
| /da/android | invoicor til android: kommer snart | android | yes | 2026-11-18 |
| /da/brancher | faktureringsprogram efter branche | hub | yes | 2026-11-27 |
| /da/brancher/fakturaprogram-haandvaerker | fakturaprogram håndværker | industry | yes | 2026-11-29 |
| /da/brancher/faktureringsprogram-elektriker | faktureringsprogram elektriker | industry | yes | 2026-11-29 |
| /da/brancher/faktureringsprogram-enkeltmandsvirksomhed | faktureringsprogram enkeltmandsvirksomhed | industry | yes | 2026-11-29 |
| /da/brancher/faktureringsprogram-fotograf | faktureringsprogram fotograf | industry | yes | 2026-11-29 |
| /da/brancher/faktureringsprogram-freelancer | faktureringsprogram freelancer | industry | yes | 2026-11-29 |
| /da/brancher/faktureringsprogram-grafisk-designer | faktureringsprogram grafisk designer | industry | yes | 2026-11-29 |
| /da/brancher/faktureringsprogram-konsulent | faktureringsprogram konsulent | industry | yes | 2026-11-29 |
| /da/brancher/faktureringsprogram-maler | faktureringsprogram maler | industry | yes | 2026-11-29 |
| /da/brancher/faktureringsprogram-rengoeringsfirma | faktureringsprogram rengøringsfirma | industry | yes | 2026-11-29 |
| /da/brancher/faktureringsprogram-toemrer | faktureringsprogram tømrer | industry | yes | 2026-11-29 |
| /da/brancher/faktureringsprogram-vinduespudser | faktura app vinduespudser | industry | yes | 2026-11-29 |
| /da/brancher/faktureringsprogram-vvs | faktureringsprogram vvs | industry | yes | 2026-11-29 |
| /da/guides | guide til fakturering | hub | yes | 2026-11-29 |
| /da/guides/faktura-eller-kvittering | forskel på faktura og kvittering | guide | yes | 2026-11-29 |
| /da/guides/fakturere-som-freelancer | fakturere som freelancer | guide | yes | 2026-11-29 |
| /da/guides/hold-styr-paa-fakturaer | holde styr på fakturaer | guide | yes | 2026-11-29 |
| /da/guides/hvad-er-en-faktura | hvad er en faktura | guide | yes | 2026-11-29 |
| /da/guides/hvordan-laver-man-en-faktura | hvordan laver man en faktura | guide | yes | 2026-11-29 |
| /da/guides/lav-faktura-paa-iphone | lav faktura på iphone | guide | yes | 2026-11-29 |
| /da/guides/netto-30-dage | netto 30 dage | guide | yes | 2026-11-29 |
| /da/guides/send-en-faktura | sende faktura på mail | guide | yes | 2026-11-29 |
| /da/guides/tilbud-eller-faktura | forskel på tilbud og faktura | guide | yes | 2026-11-29 |
| /da/haandvaerkerfradrag-faktura | håndværkerfradrag faktura | local topic | local | 2026-11-29 |
| /da/hjaelp | hjælp og ofte stillede spørgsmål | support | yes | 2026-11-18 |
| /da/kontakt | kontakt invoicor | trust | yes | 2026-11-28 |
| /da/krav-til-faktura | krav til faktura | country | local | 2026-11-29 |
| /da/lav-faktura | lav faktura | generator | yes | 2026-11-18 |
| /da/lav-kreditnota | kreditnota | generator | yes | 2026-11-29 |
| /da/lav-kvittering | lav kvittering | generator | yes | 2026-11-29 |
| /da/lav-tilbud | lav et tilbud | generator | yes | 2026-11-29 |
| /da/om-os | om invoicor | trust | yes | 2026-11-28 |
| /da/omvendt-betalingspligt-faktura | omvendt betalingspligt faktura | country | local | 2026-11-29 |
| /da/proformafaktura | proformafaktura | generator | yes | 2026-11-29 |
| /da/skabeloner | fakturaskabelon | hub | yes | 2026-11-27 |
| /da/skabeloner/abonnementsfaktura | abonnementsfaktura | template (invoice type) | yes | 2026-11-28 |
| /da/skabeloner/acontofaktura | acontofaktura | template (invoice type) | yes | 2026-11-28 |
| /da/skabeloner/delfaktura | delfaktura | template (invoice type) | yes | 2026-11-28 |
| /da/skabeloner/faktura-anlaegsgartner | faktura anlægsgartner | template (trade) | yes | 2026-11-28 |
| /da/skabeloner/faktura-arbejdsloen-og-materialer | faktura arbejdsløn og materialer | template (invoice type) | yes | 2026-11-28 |
| /da/skabeloner/faktura-arkitekt | faktura arkitekt | template | yes | 2026-11-30 |
| /da/skabeloner/faktura-elektriker | faktura elektriker | template (trade) | yes | 2026-11-28 |
| /da/skabeloner/faktura-fotograf | faktura fotograf | template | yes | 2026-11-28 |
| /da/skabeloner/faktura-grafisk-designer | faktura grafisk designer | template | yes | 2026-11-30 |
| /da/skabeloner/faktura-hvidevarereparation | faktura hvidevarereparation | template | yes | 2026-11-30 |
| /da/skabeloner/faktura-konsulent | faktura konsulent | template (trade) | yes | 2026-11-28 |
| /da/skabeloner/faktura-maler | faktura maler | template (trade) | yes | 2026-11-28 |
| /da/skabeloner/faktura-massoer | faktura massør | template | yes | 2026-11-30 |
| /da/skabeloner/faktura-murer | faktura murer | template (trade) | yes | 2026-11-28 |
| /da/skabeloner/faktura-personlig-traener | faktura personlig træner | template (trade) | yes | 2026-11-28 |
| /da/skabeloner/faktura-privatundervisning | faktura privatundervisning | template | yes | 2026-11-28 |
| /da/skabeloner/faktura-rengoering | faktura rengøring | template (trade) | yes | 2026-11-28 |
| /da/skabeloner/faktura-timer | faktura timer | template (invoice type) | yes | 2026-11-28 |
| /da/skabeloner/faktura-toemrer | faktura tømrer | template (trade) | yes | 2026-11-28 |
| /da/skabeloner/faktura-uden-moms | faktura uden moms | template (invoice type) | yes | 2026-11-28 |
| /da/skabeloner/faktura-vinduespudser | faktura vinduespudser | template (trade) | yes | 2026-11-28 |
| /da/skabeloner/faktura-vvs | faktura vvs | template (trade) | yes | 2026-11-28 |
| /da/skabeloner/faktura-webudvikler | faktura webudvikler | template | yes | 2026-11-30 |
| /da/skabeloner/faktura-ydelser | faktura for ydelser | template (invoice type) | yes | 2026-11-28 |
| /da/skabeloner/freelance-faktura | freelance faktura | template (invoice type) | yes | 2026-11-28 |
| /da/skabeloner/handelsfaktura | handelsfaktura | template (invoice type) | yes | 2026-11-28 |
| /da/skabeloner/salgsfaktura | salgsfaktura | template (invoice type) | yes | 2026-11-29 |
| /da/skabeloner/udlaeg-faktura | udlæg faktura | template (invoice type) | yes | 2026-11-28 |
| /da/vaerktoejer | gratis værktøjer: fakturagenerator og beregnere | tool | yes | 2026-11-18 |
| /da/vaerktoejer/beregn-daekningsgrad | beregn dækningsgrad | tool | yes | 2026-11-29 |
| /da/vaerktoejer/beregn-forfaldsdato | beregn forfaldsdato | tool | yes | 2026-11-29 |
| /da/vaerktoejer/beregn-forholdsmaessigt-belob | beregn forholdsmæssigt beløb | tool | yes | 2026-11-29 |
| /da/vaerktoejer/beregn-forudbetaling | beregn forudbetaling | tool | yes | 2026-11-29 |
| /da/vaerktoejer/beregn-kontantrabat | kontantrabat | tool | yes | 2026-11-29 |
| /da/vaerktoejer/beregn-paaslag | beregn påslag | tool | yes | 2026-11-29 |
| /da/vaerktoejer/beregn-rabat | beregn rabat | tool | yes | 2026-11-29 |
| /da/vaerktoejer/beregn-timepris | beregn timepris | tool | yes | 2026-11-18 |
| /da/vaerktoejer/fakturanummer-generator | fakturanummer | tool | yes | 2026-11-29 |
| /da/vaerktoejer/momsberegner | momsberegner: beregn moms online (gratis) | tool | yes | 2026-11-18 |
| /da/vaerktoejer/paypal-gebyrer | paypal gebyrer | tool | yes | 2026-11-29 |
| /da/vaerktoejer/stripe-gebyrer | stripe gebyrer | tool | yes | 2026-11-29 |
| /da/vaerktoejer/timeberegner | timeberegner: beregn timer til fakturaen | tool | yes | 2026-11-18 |

### /de (90)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /de | rechnungs-app für iphone | home | yes | 2026-11-18 |
| /de/android | invoicor für android: bald verfügbar | android | yes | 2026-11-18 |
| /de/arbeitsauftrag-erstellen | arbeitsauftrag erstellen | generator | yes | 2026-11-29 |
| /de/branchen | rechnungsprogramm branchen | hub | yes | 2026-11-27 |
| /de/branchen/rechnungsprogramm-berater-coaches | rechnungsprogramm für coaches | industry | yes | 2026-11-28 |
| /de/branchen/rechnungsprogramm-bodenleger | Rechnungsprogramm Bodenleger | industry | yes | 2026-11-29 |
| /de/branchen/rechnungsprogramm-dachdecker | Rechnungsprogramm Dachdecker | industry | yes | 2026-11-29 |
| /de/branchen/rechnungsprogramm-dj | dj rechnungsprogramm | industry | yes | 2026-11-28 |
| /de/branchen/rechnungsprogramm-elektriker | rechnungsprogramm elektriker | industry | yes | 2026-11-28 |
| /de/branchen/rechnungsprogramm-fliesenleger | rechnungsprogramm fliesenleger | industry | yes | 2026-11-28 |
| /de/branchen/rechnungsprogramm-fotografen | rechnungsprogramm für fotografen | industry | yes | 2026-11-28 |
| /de/branchen/rechnungsprogramm-garten-landschaftsbau | rechnungsprogramm garten- und landschaftsbau | industry | yes | 2026-11-28 |
| /de/branchen/rechnungsprogramm-grafikdesigner | Rechnungsprogramm Grafikdesigner | industry | yes | 2026-11-29 |
| /de/branchen/rechnungsprogramm-maler | rechnungsprogramm für maler | industry | yes | 2026-11-28 |
| /de/branchen/rechnungsprogramm-massage | Rechnungsprogramm Massage | industry | yes | 2026-11-29 |
| /de/branchen/rechnungsprogramm-maurer | Rechnungsprogramm Maurer | industry | yes | 2026-11-29 |
| /de/branchen/rechnungsprogramm-personal-trainer | rechnungsprogramm personal trainer | industry | yes | 2026-11-28 |
| /de/branchen/rechnungsprogramm-reinigungsfirma | rechnungsprogramm reinigungsfirma | industry | yes | 2026-11-28 |
| /de/branchen/rechnungsprogramm-shk | rechnungsprogramm shk | industry | yes | 2026-11-28 |
| /de/branchen/rechnungsprogramm-texter | Rechnungsprogramm Texter | industry | yes | 2026-11-29 |
| /de/branchen/rechnungsprogramm-tischler | Rechnungsprogramm Tischler | industry | yes | 2026-11-29 |
| /de/branchen/rechnungsprogramm-uebersetzer | Rechnungsprogramm Übersetzer | industry | yes | 2026-11-29 |
| /de/branchen/rechnungsprogramm-webdesigner | Rechnungsprogramm Webdesigner | industry | yes | 2026-11-29 |
| /de/gutschrift-erstellen | gutschrift erstellen | generator | yes | 2026-11-29 |
| /de/handwerkerrechnung | handwerkerrechnung steuer absetzen | local topic | local | 2026-11-29 |
| /de/hilfe | hilfe und häufige fragen | support | yes | 2026-11-18 |
| /de/kleinbetragsrechnung | kleinbetragsrechnung | local topic | local | 2026-11-29 |
| /de/kontakt | invoicor kontakt | trust | yes | 2026-11-28 |
| /de/kostenvoranschlag-erstellen | kostenvoranschlag erstellen | generator | yes | 2026-11-29 |
| /de/lieferschein-erstellen | lieferschein erstellen | generator | yes | 2026-11-29 |
| /de/partnerprogramm | partnerprogramm rechnungsprogramm | program | yes | 2026-11-30 |
| /de/proforma-rechnung-erstellen | proforma rechnung erstellen | generator | yes | 2026-11-29 |
| /de/quittung-erstellen | quittung erstellen | generator | yes | 2026-11-29 |
| /de/ratgeber | ratgeber rechnung | hub | yes | 2026-11-29 |
| /de/ratgeber/angebot-oder-rechnung | angebot oder rechnung | guide | yes | 2026-11-29 |
| /de/ratgeber/offene-rechnungen | offene rechnungen im blick behalten | guide | yes | 2026-11-29 |
| /de/ratgeber/rechnung-als-freelancer | rechnung als freelancer | guide | yes | 2026-11-29 |
| /de/ratgeber/rechnung-mit-dem-iphone | rechnung mit iphone schreiben | guide | yes | 2026-11-29 |
| /de/ratgeber/rechnung-oder-quittung | rechnung oder quittung | guide | yes | 2026-11-29 |
| /de/ratgeber/rechnung-schreiben | rechnung schreiben | guide | yes | 2026-11-29 |
| /de/ratgeber/rechnung-versenden | rechnung versenden | guide | yes | 2026-11-29 |
| /de/ratgeber/was-ist-eine-rechnung | was ist eine rechnung | guide | yes | 2026-11-29 |
| /de/ratgeber/zahlungsziel-30-tage | zahlungsziel 30 tage | guide | yes | 2026-11-29 |
| /de/rechnung-erstellen | rechnung erstellen | generator | yes | 2026-11-18 |
| /de/rechnung-pflichtangaben | pflichtangaben rechnung | country | local | 2026-11-29 |
| /de/reverse-charge-rechnung | reverse charge rechnung | country | local | 2026-11-29 |
| /de/tools | kostenlose tools: rechnung, mwst-rechner & mehr | tool | yes | 2026-11-18 |
| /de/tools/anteilig-berechnen | anteilig berechnen | tool | yes | 2026-11-29 |
| /de/tools/anzahlung-berechnen | anzahlung berechnen | tool | yes | 2026-11-29 |
| /de/tools/aufschlag-rechner | aufschlag berechnen | tool | yes | 2026-11-29 |
| /de/tools/margenrechner | gewinnmarge berechnen | tool | yes | 2026-11-29 |
| /de/tools/mehrwertsteuer-rechner | mehrwertsteuer rechner | tool | yes | 2026-11-18 |
| /de/tools/paypal-gebuehrenrechner | paypal gebührenrechner | tool | yes | 2026-11-29 |
| /de/tools/rabattrechner | rabattrechner | tool | yes | 2026-11-29 |
| /de/tools/rechnungsnummer-generator | rechnungsnummer generator | tool | yes | 2026-11-29 |
| /de/tools/skonto-rechner | skonto rechner | tool | yes | 2026-11-29 |
| /de/tools/stripe-gebuehrenrechner | stripe gebühren rechner | tool | yes | 2026-11-29 |
| /de/tools/stundenrechner | stundenrechner: arbeitsstunden für die rechnung | tool | yes | 2026-11-18 |
| /de/tools/stundensatz-rechner | stundensatz rechner | tool | yes | 2026-11-18 |
| /de/tools/zahlungsziel-rechner | zahlungsziel rechner | tool | yes | 2026-11-29 |
| /de/ueber-uns | über invoicor | trust | yes | 2026-11-28 |
| /de/vorlagen | rechnungsvorlagen | hub | yes | 2026-11-27 |
| /de/vorlagen/anzahlungsrechnung | anzahlungsrechnung | template (invoice type) | yes | 2026-11-27 |
| /de/vorlagen/auslagen-weiterberechnen | auslagen weiterberechnen | template (invoice type) | yes | 2026-11-27 |
| /de/vorlagen/dauerrechnung | dauerrechnung | template (invoice type) | yes | 2026-11-27 |
| /de/vorlagen/handelsrechnung | handelsrechnung | template (invoice type) | yes | 2026-11-27 |
| /de/vorlagen/kleinunternehmer-rechnung | kleinunternehmer rechnung | template (invoice type) | yes | 2026-11-27 |
| /de/vorlagen/rechnung-coaching | rechnung coaching | template | yes | 2026-11-30 |
| /de/vorlagen/rechnung-dienstleistung | rechnung dienstleistung | template (invoice type) | yes | 2026-11-27 |
| /de/vorlagen/rechnung-dj | rechnung dj | template | yes | 2026-11-30 |
| /de/vorlagen/rechnung-fliesenleger | rechnung fliesenleger | template | yes | 2026-11-27 |
| /de/vorlagen/rechnung-fotograf | rechnung fotograf | template | yes | 2026-11-27 |
| /de/vorlagen/rechnung-freiberufler | rechnung freiberufler | template (invoice type) | yes | 2026-11-27 |
| /de/vorlagen/rechnung-gebaeudereinigung | rechnung gebäudereinigung | template | yes | 2026-11-27 |
| /de/vorlagen/rechnung-grafikdesigner | rechnung grafikdesigner | template | yes | 2026-11-27 |
| /de/vorlagen/rechnung-hausmeisterservice | rechnung hausmeisterservice | template | yes | 2026-11-30 |
| /de/vorlagen/rechnung-heizung-sanitaer | rechnung heizung sanitär | template | yes | 2026-11-27 |
| /de/vorlagen/rechnung-kfz-werkstatt | rechnung kfz werkstatt | template | yes | 2026-11-30 |
| /de/vorlagen/rechnung-lohn-und-material | rechnung lohn und material | template (invoice type) | yes | 2026-11-27 |
| /de/vorlagen/rechnung-maler | rechnung maler | template | yes | 2026-11-27 |
| /de/vorlagen/rechnung-maurer | rechnung maurer | template | yes | 2026-11-30 |
| /de/vorlagen/rechnung-musikunterricht | rechnung musikunterricht | template | yes | 2026-11-27 |
| /de/vorlagen/rechnung-trockenbau | rechnung trockenbau | template | yes | 2026-11-30 |
| /de/vorlagen/rechnung-uebersetzer | rechnung übersetzer | template | yes | 2026-11-27 |
| /de/vorlagen/rechnung-unternehmensberatung | rechnung unternehmensberatung | template | yes | 2026-11-27 |
| /de/vorlagen/rechnung-webdesigner | rechnung webdesigner | template | yes | 2026-11-27 |
| /de/vorlagen/schlussrechnung | schlussrechnung | template (invoice type) | yes | 2026-11-27 |
| /de/vorlagen/stundenrechnung | stundenrechnung | template (invoice type) | yes | 2026-11-27 |
| /de/vorlagen/subunternehmer-rechnung | subunternehmer rechnung | template (invoice type) | yes | 2026-11-27 |
| /de/vorlagen/teilrechnung | teilrechnung | template (invoice type) | yes | 2026-11-27 |

### /es (78)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /es | app para hacer facturas gratis en iphone | home | yes | 2026-11-18 |
| /es/android | invoicor para android: muy pronto | android | yes | 2026-11-18 |
| /es/ayuda | ayuda y preguntas frecuentes | support | yes | 2026-11-18 |
| /es/contacto | contacto invoicor | trust | yes | 2026-11-28 |
| /es/crear-factura | crear factura | generator | yes | 2026-11-18 |
| /es/factura-inversion-sujeto-pasivo | factura intracomunitaria | country | local | 2026-11-29 |
| /es/factura-proforma | factura proforma | generator | yes | 2026-11-29 |
| /es/factura-simplificada | factura simplificada | local topic | local | 2026-11-29 |
| /es/guias | guía de facturación | hub | yes | 2026-11-29 |
| /es/guias/como-hacer-una-factura | cómo hacer una factura | guide | yes | 2026-11-29 |
| /es/guias/control-de-facturas | control de facturas | guide | yes | 2026-11-29 |
| /es/guias/enviar-una-factura | enviar factura por email | guide | yes | 2026-11-29 |
| /es/guias/factura-o-recibo | diferencia entre factura y recibo | guide | yes | 2026-11-29 |
| /es/guias/hacer-facturas-desde-el-iphone | hacer facturas desde el iphone | guide | yes | 2026-11-29 |
| /es/guias/pago-a-30-dias | pago a 30 días | guide | yes | 2026-11-29 |
| /es/guias/presupuesto-o-factura | diferencia entre presupuesto y factura | guide | yes | 2026-11-29 |
| /es/guias/que-es-una-factura | qué es una factura | guide | yes | 2026-11-29 |
| /es/hacer-albaran | hacer albaran | generator | yes | 2026-11-29 |
| /es/hacer-presupuesto | hacer presupuesto | generator | yes | 2026-11-29 |
| /es/hacer-recibo | hacer recibo de pago | generator | yes | 2026-11-29 |
| /es/herramientas | herramientas gratis para facturar | tool | yes | 2026-11-18 |
| /es/herramientas/calculadora-comisiones-paypal | comisiones paypal | tool | yes | 2026-11-29 |
| /es/herramientas/calculadora-comisiones-square | comisiones square | tool | yes | 2026-11-29 |
| /es/herramientas/calculadora-comisiones-stripe | comisiones stripe | tool | yes | 2026-11-29 |
| /es/herramientas/calculadora-descuento | calculadora descuento | tool | yes | 2026-11-29 |
| /es/herramientas/calculadora-horas | calculadora horas | tool | yes | 2026-11-18 |
| /es/herramientas/calculadora-iva | calculadora iva | tool | yes | 2026-11-18 |
| /es/herramientas/calcular-anticipo | calcular anticipo | tool | yes | 2026-11-29 |
| /es/herramientas/calcular-margen-beneficio | calcular margen de beneficio | tool | yes | 2026-11-29 |
| /es/herramientas/calcular-margen-sobre-coste | calcular markup | tool | yes | 2026-11-29 |
| /es/herramientas/calcular-precio-hora | calcular precio hora | tool | yes | 2026-11-18 |
| /es/herramientas/calcular-prorrateo | calcular prorrateo | tool | yes | 2026-11-29 |
| /es/herramientas/calcular-vencimiento-factura | calcular vencimiento factura | tool | yes | 2026-11-29 |
| /es/herramientas/descuento-pronto-pago | descuento pronto pago | tool | yes | 2026-11-29 |
| /es/herramientas/generador-numero-factura | numeración facturas | tool | yes | 2026-11-29 |
| /es/plantillas | plantillas de factura | hub | yes | 2026-11-27 |
| /es/plantillas/factura-albanil | factura albañil | template | yes | 2026-11-30 |
| /es/plantillas/factura-carpintero | factura carpintero | template (trade) | yes | 2026-11-28 |
| /es/plantillas/factura-cerrajero | factura cerrajero | template | yes | 2026-11-30 |
| /es/plantillas/factura-clases-particulares | factura clases particulares | template (trade) | yes | 2026-11-28 |
| /es/plantillas/factura-comercial-exportacion | factura comercial exportación | template (invoice type) | yes | 2026-11-28 |
| /es/plantillas/factura-con-suplidos | suplidos en factura | template (invoice type) | yes | 2026-11-28 |
| /es/plantillas/factura-de-anticipo | factura de anticipo | template (invoice type) | yes | 2026-11-28 |
| /es/plantillas/factura-de-venta | factura de venta | template (invoice type) | yes | 2026-11-28 |
| /es/plantillas/factura-electricista | factura electricista | template (trade) | yes | 2026-11-28 |
| /es/plantillas/factura-fontanero | factura fontanero | template (trade) | yes | 2026-11-28 |
| /es/plantillas/factura-fotografo | factura fotógrafo | template (trade) | yes | 2026-11-28 |
| /es/plantillas/factura-inmobiliaria | factura inmobiliaria honorarios | template | yes | 2026-11-30 |
| /es/plantillas/factura-instalador-climatizacion | factura instalador aire acondicionado | template | yes | 2026-11-30 |
| /es/plantillas/factura-interiorista | factura interiorista | template | yes | 2026-11-30 |
| /es/plantillas/factura-jardinero | factura jardinero | template (trade) | yes | 2026-11-28 |
| /es/plantillas/factura-limpieza | factura limpieza | template (trade) | yes | 2026-11-28 |
| /es/plantillas/factura-mano-de-obra-y-materiales | factura mano de obra y materiales | template (invoice type) | yes | 2026-11-28 |
| /es/plantillas/factura-maquilladora | factura maquilladora | template | yes | 2026-11-30 |
| /es/plantillas/factura-masajista | factura masajista | template | yes | 2026-11-30 |
| /es/plantillas/factura-mudanza | factura mudanza | template | yes | 2026-11-30 |
| /es/plantillas/factura-pintor | factura pintor | template (trade) | yes | 2026-11-28 |
| /es/plantillas/factura-recurrente | factura recurrente | template (invoice type) | yes | 2026-11-28 |
| /es/plantillas/factura-reformas | factura reformas | template (trade) | yes | 2026-11-28 |
| /es/plantillas/factura-reparacion-electrodomesticos | factura reparación electrodomésticos | template | yes | 2026-11-30 |
| /es/plantillas/factura-sin-iva | factura sin iva | template (invoice type) | yes | 2026-11-28 |
| /es/plantillas/factura-subcontratista | factura inversión del sujeto pasivo | template (invoice type) | yes | 2026-11-28 |
| /es/plantillas/factura-taller-mecanico | factura taller mecánico | template (trade) | yes | 2026-11-28 |
| /es/programa-de-afiliados | programa de afiliados software facturación | program | yes | 2026-11-30 |
| /es/requisitos-factura | requisitos de una factura | country | local | 2026-11-29 |
| /es/sectores | programa de facturación por sector | hub | yes | 2026-11-27 |
| /es/sectores/programa-facturacion-carpinteros | programa facturación carpintería | industry | yes | 2026-11-29 |
| /es/sectores/programa-facturacion-cerrajeros | programa facturación cerrajeros | industry | yes | 2026-11-29 |
| /es/sectores/programa-facturacion-clases-particulares | programa facturación clases particulares | industry | yes | 2026-11-29 |
| /es/sectores/programa-facturacion-electricistas | programa facturación electricistas | industry | yes | 2026-11-29 |
| /es/sectores/programa-facturacion-empresas-limpieza | programa facturación empresas de limpieza | industry | yes | 2026-11-29 |
| /es/sectores/programa-facturacion-fontaneros | programa facturación fontaneros | industry | yes | 2026-11-29 |
| /es/sectores/programa-facturacion-fotografos | programa facturación fotógrafos | industry | yes | 2026-11-29 |
| /es/sectores/programa-facturacion-interioristas | programa facturación interiorista | industry | yes | 2026-11-29 |
| /es/sectores/programa-facturacion-jardineros | programa facturación jardinería | industry | yes | 2026-11-29 |
| /es/sectores/programa-facturacion-pintores | programa facturación pintores | industry | yes | 2026-11-29 |
| /es/sectores/programa-facturacion-reformas | programa facturación reformas | industry | yes | 2026-11-29 |
| /es/sobre-nosotros | quiénes somos invoicor | trust | yes | 2026-11-28 |

### /fr (90)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /fr | application facture iphone | home | yes | 2026-11-18 |
| /fr/a-propos | à propos d'invoicor | trust | yes | 2026-11-28 |
| /fr/affiliation | programme d'affiliation logiciel de facturation | program | yes | 2026-11-30 |
| /fr/aide | aide et questions fréquentes | support | yes | 2026-11-18 |
| /fr/android | invoicor pour android : bientôt disponible | android | yes | 2026-11-18 |
| /fr/bon-d-intervention | bon d'intervention | generator | yes | 2026-11-29 |
| /fr/bon-de-commande | bon de commande | generator | yes | 2026-11-29 |
| /fr/bon-de-livraison | bon de livraison | generator | yes | 2026-11-29 |
| /fr/contact | contacter invoicor | trust | yes | 2026-11-28 |
| /fr/creer-un-recu | créer un reçu | generator | yes | 2026-11-29 |
| /fr/creer-une-facture | creer une facture | generator | yes | 2026-11-18 |
| /fr/facture-autoliquidation | facture autoliquidation | country | local | 2026-11-29 |
| /fr/facture-d-avoir | facture d'avoir | generator | yes | 2026-11-29 |
| /fr/facture-proforma | facture proforma | generator | yes | 2026-11-29 |
| /fr/faire-un-devis | faire un devis gratuit | generator | yes | 2026-11-29 |
| /fr/guides | guide facturation | hub | yes | 2026-11-29 |
| /fr/guides/comment-faire-une-facture | comment faire une facture | guide | yes | 2026-11-29 |
| /fr/guides/devis-ou-facture | différence devis et facture | guide | yes | 2026-11-29 |
| /fr/guides/envoyer-une-facture | envoyer une facture | guide | yes | 2026-11-29 |
| /fr/guides/facture-ou-recu | différence facture et reçu | guide | yes | 2026-11-29 |
| /fr/guides/facturer-en-freelance | comment facturer en freelance | guide | yes | 2026-11-29 |
| /fr/guides/faire-une-facture-sur-iphone | faire une facture sur iphone | guide | yes | 2026-11-29 |
| /fr/guides/paiement-a-30-jours | paiement à 30 jours | guide | yes | 2026-11-29 |
| /fr/guides/qu-est-ce-qu-une-facture | qu'est-ce qu'une facture | guide | yes | 2026-11-29 |
| /fr/guides/suivi-des-factures | suivi des factures clients | guide | yes | 2026-11-29 |
| /fr/mentions-obligatoires-facture | mentions obligatoires facture | country | local | 2026-11-29 |
| /fr/metiers | logiciel de facturation par métier | hub | yes | 2026-11-27 |
| /fr/metiers/logiciel-facturation-architecte-interieur | logiciel facturation architecte d'intérieur | industry | yes | 2026-11-29 |
| /fr/metiers/logiciel-facturation-carreleur | logiciel facturation carreleur | industry | yes | 2026-11-29 |
| /fr/metiers/logiciel-facturation-couvreur | logiciel facturation couvreur | industry | yes | 2026-11-29 |
| /fr/metiers/logiciel-facturation-electricien | logiciel facturation électricien | industry | yes | 2026-11-29 |
| /fr/metiers/logiciel-facturation-macon | logiciel facturation maçon | industry | yes | 2026-11-29 |
| /fr/metiers/logiciel-facturation-menuisier | logiciel facturation menuisier | industry | yes | 2026-11-29 |
| /fr/metiers/logiciel-facturation-paysagiste | logiciel facturation paysagiste | industry | yes | 2026-11-29 |
| /fr/metiers/logiciel-facturation-peintre | logiciel facturation peintre en bâtiment | industry | yes | 2026-11-29 |
| /fr/metiers/logiciel-facturation-photographe | logiciel facturation photographe | industry | yes | 2026-11-29 |
| /fr/metiers/logiciel-facturation-plombier | logiciel facturation plombier | industry | yes | 2026-11-29 |
| /fr/metiers/logiciel-facturation-traducteur | logiciel facturation traducteur | industry | yes | 2026-11-29 |
| /fr/metiers/logiciel-facturation-wedding-planner | logiciel facturation wedding planner | industry | yes | 2026-11-29 |
| /fr/modeles | modèles de facture | hub | yes | 2026-11-27 |
| /fr/modeles/facture-acompte | facture d'acompte | template (invoice type) | yes | 2026-11-28 |
| /fr/modeles/facture-architecte | facture architecte | template | yes | 2026-11-30 |
| /fr/modeles/facture-architecte-interieur | facture architecte d'intérieur | template | yes | 2026-11-30 |
| /fr/modeles/facture-carreleur | facture carreleur | template (trade) | yes | 2026-11-28 |
| /fr/modeles/facture-chauffagiste | facture chauffagiste | template | yes | 2026-11-30 |
| /fr/modeles/facture-coach-sportif | facture coach sportif | template | yes | 2026-11-30 |
| /fr/modeles/facture-coaching | facture coaching | template | yes | 2026-11-30 |
| /fr/modeles/facture-commerciale | facture commerciale | template (invoice type) | yes | 2026-11-28 |
| /fr/modeles/facture-consultant | facture consultant | template (trade) | yes | 2026-11-28 |
| /fr/modeles/facture-cours-particuliers | facture cours particuliers | template (trade) | yes | 2026-11-28 |
| /fr/modeles/facture-couvreur | facture couvreur | template | yes | 2026-11-30 |
| /fr/modeles/facture-electricien | facture électricien | template (trade) | yes | 2026-11-28 |
| /fr/modeles/facture-freelance | facture freelance | template (invoice type) | yes | 2026-11-28 |
| /fr/modeles/facture-garage | facture garage | template | yes | 2026-11-30 |
| /fr/modeles/facture-graphiste | facture graphiste | template (trade) | yes | 2026-11-28 |
| /fr/modeles/facture-macon | facture maçon | template (trade) | yes | 2026-11-28 |
| /fr/modeles/facture-menuisier | facture menuisier | template (trade) | yes | 2026-11-28 |
| /fr/modeles/facture-multiservices | facture petit bricolage | template | yes | 2026-11-30 |
| /fr/modeles/facture-nettoyage | facture nettoyage | template (trade) | yes | 2026-11-28 |
| /fr/modeles/facture-paysagiste | facture paysagiste | template | yes | 2026-11-30 |
| /fr/modeles/facture-peintre | facture peintre | template (trade) | yes | 2026-11-28 |
| /fr/modeles/facture-photographe | facture photographe | template | yes | 2026-11-30 |
| /fr/modeles/facture-plaquiste | facture plaquiste | template | yes | 2026-11-30 |
| /fr/modeles/facture-plombier | facture plombier | template (trade) | yes | 2026-11-28 |
| /fr/modeles/facture-prestation-de-services | facture de prestation de services | template (invoice type) | yes | 2026-11-28 |
| /fr/modeles/facture-recurrente | facture récurrente | template (invoice type) | yes | 2026-11-28 |
| /fr/modeles/facture-sans-tva | facture sans tva | template (invoice type) | yes | 2026-11-28 |
| /fr/modeles/facture-serrurier | facture serrurier | template | yes | 2026-11-30 |
| /fr/modeles/facture-situation | facture de situation | template (invoice type) | yes | 2026-11-28 |
| /fr/modeles/facture-solde | facture de solde | template (invoice type) | yes | 2026-11-28 |
| /fr/modeles/facture-sous-traitant | facture sous-traitant | template (invoice type) | yes | 2026-11-28 |
| /fr/modeles/facture-traducteur | facture traducteur | template | yes | 2026-11-30 |
| /fr/modeles/facture-travaux | facture travaux | template (invoice type) | yes | 2026-11-28 |
| /fr/modeles/facture-vente | facture de vente | template (invoice type) | yes | 2026-11-28 |
| /fr/modeles/refacturation-frais | refacturation de frais | template (invoice type) | yes | 2026-11-28 |
| /fr/outils | outils gratuits : facture, calcul tva, heures | tool | yes | 2026-11-18 |
| /fr/outils/calcul-acompte | calcul acompte | tool | yes | 2026-11-29 |
| /fr/outils/calcul-date-echeance | calcul date d'échéance facture | tool | yes | 2026-11-29 |
| /fr/outils/calcul-escompte | calcul escompte | tool | yes | 2026-11-29 |
| /fr/outils/calcul-frais-paypal | calcul frais paypal | tool | yes | 2026-11-29 |
| /fr/outils/calcul-frais-square | frais square | tool | yes | 2026-11-29 |
| /fr/outils/calcul-frais-stripe | calcul frais stripe | tool | yes | 2026-11-29 |
| /fr/outils/calcul-heures | calcul heures | tool | yes | 2026-11-18 |
| /fr/outils/calcul-prorata-temporis | calcul prorata temporis | tool | yes | 2026-11-29 |
| /fr/outils/calcul-remise | calcul remise | tool | yes | 2026-11-29 |
| /fr/outils/calcul-taux-de-marge | calcul taux de marge | tool | yes | 2026-11-29 |
| /fr/outils/calcul-taux-de-marque | calcul taux de marque | tool | yes | 2026-11-29 |
| /fr/outils/calcul-taux-horaire | calcul taux horaire | tool | yes | 2026-11-18 |
| /fr/outils/calcul-tva | calcul tva | tool | yes | 2026-11-18 |
| /fr/outils/generateur-numero-facture | numérotation facture | tool | yes | 2026-11-29 |

### /it (24)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /it | app per fatture su iphone, gratis per iniziare | home | yes | 2026-11-18 |
| /it/aiuto | centro assistenza e aiuto | support | yes | 2026-11-18 |
| /it/android | invoicor per android: in arrivo | android | yes | 2026-11-18 |
| /it/chi-siamo | chi siamo invoicor | trust | yes | 2026-11-28 |
| /it/contatti | contatti invoicor | trust | yes | 2026-11-28 |
| /it/crea-fattura | crea fattura | generator | yes | 2026-11-18 |
| /it/documento-di-trasporto | documento di trasporto | generator | yes | 2026-11-29 |
| /it/fattura-proforma | fattura proforma | generator | yes | 2026-11-29 |
| /it/ordine-di-acquisto | ordine di acquisto | generator | yes | 2026-11-29 |
| /it/preventivo | preventivo | generator | yes | 2026-11-29 |
| /it/strumenti | strumenti gratuiti: fattura, calcolo iva e ore | tool | yes | 2026-11-18 |
| /it/strumenti/calcolo-acconto | calcolo acconto | tool | yes | 2026-11-29 |
| /it/strumenti/calcolo-commissioni-paypal | calcolo commissioni paypal | tool | yes | 2026-11-29 |
| /it/strumenti/calcolo-commissioni-stripe | commissioni stripe | tool | yes | 2026-11-29 |
| /it/strumenti/calcolo-iva | calcolo iva | tool | yes | 2026-11-18 |
| /it/strumenti/calcolo-margine | calcolo margine | tool | yes | 2026-11-29 |
| /it/strumenti/calcolo-ore | calcolo ore | tool | yes | 2026-11-18 |
| /it/strumenti/calcolo-pro-rata | calcolo pro rata | tool | yes | 2026-11-29 |
| /it/strumenti/calcolo-ricarico | calcolo ricarico | tool | yes | 2026-11-29 |
| /it/strumenti/calcolo-scadenza-fattura | calcolo scadenza fattura | tool | yes | 2026-11-29 |
| /it/strumenti/calcolo-sconto | calcolo sconto | tool | yes | 2026-11-29 |
| /it/strumenti/calcolo-tariffa-oraria | calcolo tariffa oraria | tool | yes | 2026-11-18 |
| /it/strumenti/generatore-numero-fattura | numerazione fatture | tool | yes | 2026-11-29 |
| /it/strumenti/sconto-pagamento-anticipato | sconto pagamento anticipato | tool | yes | 2026-11-29 |

### /nb (52)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /nb | faktura-app for iphone | home | yes | 2026-11-18 |
| /nb/android | invoicor for android: kommer snart | android | yes | 2026-11-18 |
| /nb/bransjer | faktureringsprogram etter bransje | hub | yes | 2026-11-27 |
| /nb/bransjer/faktura-app-enkeltpersonforetak | faktura app enkeltpersonforetak | industry | yes | 2026-11-30 |
| /nb/bransjer/fakturaprogram-handverker | fakturaprogram håndverker | industry | yes | 2026-11-30 |
| /nb/faktura-uten-mva-til-utlandet | faktura til utlandet uten mva | country | local | 2026-11-29 |
| /nb/guider | guide fakturering | hub | yes | 2026-11-29 |
| /nb/guider/betalingsfrist-faktura | betalingsfrist faktura | guide | yes | 2026-11-29 |
| /nb/guider/faktura-eller-kvittering | forskjell på faktura og kvittering | guide | yes | 2026-11-29 |
| /nb/guider/hold-oversikt-over-fakturaer | holde oversikt over fakturaer | guide | yes | 2026-11-29 |
| /nb/guider/hva-er-en-faktura | hva er en faktura | guide | yes | 2026-11-29 |
| /nb/guider/hvordan-lage-en-faktura | hvordan lage en faktura | guide | yes | 2026-11-29 |
| /nb/guider/lage-faktura-pa-iphone | lage faktura på iphone | guide | yes | 2026-11-29 |
| /nb/guider/sende-faktura | sende faktura på e-post | guide | yes | 2026-11-29 |
| /nb/guider/tilbud-eller-faktura | forskjell på tilbud og faktura | guide | yes | 2026-11-29 |
| /nb/hjelp | hjelp og vanlige spørsmål | support | yes | 2026-11-18 |
| /nb/kontakt | kontakt invoicor | trust | yes | 2026-11-28 |
| /nb/krav-til-faktura | krav til faktura | country | local | 2026-11-29 |
| /nb/lag-faktura | lag faktura | generator | yes | 2026-11-18 |
| /nb/lage-kreditnota | kreditnota | generator | yes | 2026-11-29 |
| /nb/lage-tilbud | lage tilbud | generator | yes | 2026-11-29 |
| /nb/maler | fakturamal | hub | yes | 2026-11-27 |
| /nb/maler/faktura-arbeid-og-materialer | faktura arbeid og materialer | template (invoice type) | yes | 2026-11-28 |
| /nb/maler/faktura-bilverksted | faktura bilverksted | template (trade) | yes | 2026-11-28 |
| /nb/maler/faktura-elektriker | faktura elektriker | template (trade) | yes | 2026-11-28 |
| /nb/maler/faktura-fotograf | faktura fotograf | template (trade) | yes | 2026-11-28 |
| /nb/maler/faktura-malerfirma | faktura malerfirma | template (trade) | yes | 2026-11-28 |
| /nb/maler/faktura-musikklaerer | faktura musikklærer | template (trade) | yes | 2026-11-28 |
| /nb/maler/faktura-personlig-trener | faktura personlig trener | template (trade) | yes | 2026-11-28 |
| /nb/maler/faktura-privatundervisning | faktura privatundervisning | template (trade) | yes | 2026-11-28 |
| /nb/maler/faktura-rorlegger | faktura rørlegger | template (trade) | yes | 2026-11-28 |
| /nb/maler/faktura-snekker | faktura snekker | template (trade) | yes | 2026-11-28 |
| /nb/maler/faktura-uten-mva | faktura uten mva | template (invoice type) | yes | 2026-11-28 |
| /nb/maler/faktura-vaskehjelp | faktura vaskehjelp | template (trade) | yes | 2026-11-28 |
| /nb/maler/faktura-videograf | faktura videograf | template | yes | 2026-11-30 |
| /nb/maler/handelsfaktura | handelsfaktura | template (invoice type) | yes | 2026-11-28 |
| /nb/om-oss | om invoicor | trust | yes | 2026-11-28 |
| /nb/proformafaktura | proformafaktura | generator | yes | 2026-11-29 |
| /nb/verktoy | gratis verktøy: faktura, mva og timepris | tool | yes | 2026-11-18 |
| /nb/verktoy/beregn-dekningsgrad | beregn dekningsgrad | tool | yes | 2026-11-29 |
| /nb/verktoy/beregn-forfallsdato | beregn forfallsdato | tool | yes | 2026-11-29 |
| /nb/verktoy/beregn-forholdsmessig-belop | beregn forholdsmessig beløp | tool | yes | 2026-11-29 |
| /nb/verktoy/beregn-forskudd | beregn forskudd | tool | yes | 2026-11-29 |
| /nb/verktoy/beregn-kontantrabatt | kontantrabatt | tool | yes | 2026-11-29 |
| /nb/verktoy/beregn-paslag | beregn påslag | tool | yes | 2026-11-29 |
| /nb/verktoy/beregn-rabatt | beregn rabatt | tool | yes | 2026-11-29 |
| /nb/verktoy/beregn-timepris | beregn timepris | tool | yes | 2026-11-18 |
| /nb/verktoy/fakturanummer-generator | fakturanummer | tool | yes | 2026-11-29 |
| /nb/verktoy/mva-kalkulator | mva kalkulator | tool | yes | 2026-11-18 |
| /nb/verktoy/paypal-gebyrer | paypal gebyrer | tool | yes | 2026-11-29 |
| /nb/verktoy/stripe-gebyrer | stripe gebyrer | tool | yes | 2026-11-29 |
| /nb/verktoy/timekalkulator | timekalkulator: regne ut timer til fakturaen | tool | yes | 2026-11-18 |

### /nl (73)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /nl | factuur app voor iphone | home | yes | 2026-11-18 |
| /nl/affiliate-programma | affiliate programma boekhoudsoftware | program | yes | 2026-11-30 |
| /nl/android | invoicor voor android: binnenkort | android | yes | 2026-11-18 |
| /nl/branches | factuursoftware per branche | hub | yes | 2026-11-27 |
| /nl/branches/factuur-app-vakman | factuur app vakman | industry | yes | 2026-11-29 |
| /nl/branches/factuur-app-zzp | factuur app zzp | industry | yes | 2026-11-29 |
| /nl/branches/factuurprogramma-aannemer | factuurprogramma aannemer | industry | yes | 2026-11-29 |
| /nl/branches/factuurprogramma-grafisch-ontwerper | factuurprogramma grafisch ontwerper | industry | yes | 2026-11-29 |
| /nl/btw-verlegd-factuur | btw verlegd factuur | country | local | 2026-11-29 |
| /nl/contact | invoicor contact | trust | yes | 2026-11-28 |
| /nl/creditnota-maken | creditnota maken | generator | yes | 2026-11-29 |
| /nl/factuureisen | factuureisen | country | local | 2026-11-29 |
| /nl/gidsen | factureren uitgelegd | hub | yes | 2026-11-29 |
| /nl/gidsen/betalingstermijn-30-dagen | betalingstermijn 30 dagen | guide | yes | 2026-11-29 |
| /nl/gidsen/facturen-bijhouden | facturen bijhouden | guide | yes | 2026-11-29 |
| /nl/gidsen/factureren-als-zzper | factureren als zzp'er | guide | yes | 2026-11-29 |
| /nl/gidsen/factuur-maken-op-iphone | factuur maken op iphone | guide | yes | 2026-11-29 |
| /nl/gidsen/factuur-of-kwitantie | verschil factuur en kwitantie | guide | yes | 2026-11-29 |
| /nl/gidsen/factuur-versturen | factuur versturen per mail | guide | yes | 2026-11-29 |
| /nl/gidsen/hoe-maak-je-een-factuur | hoe maak je een factuur | guide | yes | 2026-11-29 |
| /nl/gidsen/offerte-of-factuur | verschil offerte en factuur | guide | yes | 2026-11-29 |
| /nl/gidsen/wat-is-een-factuur | wat is een factuur | guide | yes | 2026-11-29 |
| /nl/gratis-factuur-maken | gratis factuur maken | generator | yes | 2026-11-18 |
| /nl/help | help en veelgestelde vragen | support | yes | 2026-11-18 |
| /nl/kwitantie-maken | kwitantie maken | generator | yes | 2026-11-29 |
| /nl/offerte-maken | offerte maken | generator | yes | 2026-11-29 |
| /nl/over-ons | over invoicor | trust | yes | 2026-11-28 |
| /nl/pakbon-maken | pakbon maken | generator | yes | 2026-11-29 |
| /nl/proforma-factuur-maken | proforma factuur maken | generator | yes | 2026-11-29 |
| /nl/templates | factuur templates | hub | yes | 2026-11-27 |
| /nl/templates/aanbetalingsfactuur | aanbetalingsfactuur | template (invoice type) | yes | 2026-11-28 |
| /nl/templates/commerciele-factuur | commerciële factuur | template (invoice type) | yes | 2026-11-28 |
| /nl/templates/eindfactuur | eindfactuur | template (invoice type) | yes | 2026-11-28 |
| /nl/templates/factuur-aannemer | factuur aannemer | template (trade) | yes | 2026-11-28 |
| /nl/templates/factuur-bijles | factuur bijles | template (trade) | yes | 2026-11-28 |
| /nl/templates/factuur-consultant | factuur consultant | template | yes | 2026-11-30 |
| /nl/templates/factuur-dj | factuur dj | template | yes | 2026-11-30 |
| /nl/templates/factuur-elektricien | factuur elektricien | template | yes | 2026-11-30 |
| /nl/templates/factuur-fotograaf | factuur fotograaf | template (trade) | yes | 2026-11-28 |
| /nl/templates/factuur-garage | factuur garage | template | yes | 2026-11-30 |
| /nl/templates/factuur-glazenwasser | factuur glazenwasser | template | yes | 2026-11-30 |
| /nl/templates/factuur-grafisch-ontwerper | factuur grafisch ontwerper | template (trade) | yes | 2026-11-28 |
| /nl/templates/factuur-hovenier | factuur hovenier | template (trade) | yes | 2026-11-28 |
| /nl/templates/factuur-installateur | factuur installateur | template | yes | 2026-11-30 |
| /nl/templates/factuur-loodgieter | factuur loodgieter | template (trade) | yes | 2026-11-28 |
| /nl/templates/factuur-masseur | factuur masseur | template | yes | 2026-11-30 |
| /nl/templates/factuur-muziekles | factuur muziekles | template (trade) | yes | 2026-11-28 |
| /nl/templates/factuur-onderaannemer | factuur onderaannemer | template (invoice type) | yes | 2026-11-28 |
| /nl/templates/factuur-personal-trainer | factuur personal trainer | template (trade) | yes | 2026-11-28 |
| /nl/templates/factuur-schilder | factuur schilder | template (trade) | yes | 2026-11-28 |
| /nl/templates/factuur-schoonmaakbedrijf | factuur schoonmaakbedrijf | template (trade) | yes | 2026-11-28 |
| /nl/templates/factuur-stukadoor | factuur stukadoor | template | yes | 2026-11-30 |
| /nl/templates/factuur-webdesigner | factuur webdesigner | template | yes | 2026-11-30 |
| /nl/templates/factuur-zonder-btw | factuur zonder btw | template (invoice type) | yes | 2026-11-28 |
| /nl/templates/kosten-doorberekenen | kosten doorberekenen | template (invoice type) | yes | 2026-11-28 |
| /nl/templates/periodieke-factuur | periodieke factuur | template (invoice type) | yes | 2026-11-28 |
| /nl/templates/termijnfactuur | termijnfactuur | template (invoice type) | yes | 2026-11-28 |
| /nl/templates/verkoopfactuur | verkoopfactuur | template (invoice type) | yes | 2026-11-28 |
| /nl/templates/zzp-factuur | zzp factuur | template (invoice type) | yes | 2026-11-28 |
| /nl/tools | gratis tools voor zzp'ers: factuur en btw | tool | yes | 2026-11-18 |
| /nl/tools/aanbetaling-berekenen | aanbetaling berekenen | tool | yes | 2026-11-29 |
| /nl/tools/betalingskorting-berekenen | betalingskorting | tool | yes | 2026-11-29 |
| /nl/tools/btw-berekenen | btw berekenen | tool | yes | 2026-11-18 |
| /nl/tools/factuurnummer-generator | factuurnummer | tool | yes | 2026-11-29 |
| /nl/tools/korting-berekenen | korting berekenen | tool | yes | 2026-11-29 |
| /nl/tools/marge-berekenen | marge berekenen | tool | yes | 2026-11-29 |
| /nl/tools/naar-rato-berekenen | naar rato berekenen | tool | yes | 2026-11-29 |
| /nl/tools/opslag-berekenen | opslag berekenen | tool | yes | 2026-11-29 |
| /nl/tools/paypal-kosten-berekenen | paypal kosten berekenen | tool | yes | 2026-11-29 |
| /nl/tools/stripe-kosten-berekenen | stripe kosten | tool | yes | 2026-11-29 |
| /nl/tools/uren-berekenen | uren berekenen | tool | yes | 2026-11-18 |
| /nl/tools/uurtarief-berekenen | uurtarief berekenen | tool | yes | 2026-11-18 |
| /nl/tools/vervaldatum-berekenen | vervaldatum factuur berekenen | tool | yes | 2026-11-29 |

### /pl (26)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /pl | darmowa aplikacja do faktur na iphone'a | home | yes | 2026-11-18 |
| /pl/android | invoicor na androida: już wkrótce | android | yes | 2026-11-18 |
| /pl/dowod-dostawy | dokument wz / dowód dostawy | generator | yes | 2026-11-29 |
| /pl/faktura-proforma | faktura proforma | generator | yes | 2026-11-29 |
| /pl/kontakt | invoicor kontakt | trust | yes | 2026-11-28 |
| /pl/kosztorys | kosztorys | generator | yes | 2026-11-29 |
| /pl/narzedzia | darmowe narzędzia: generator faktur i kalkulatory | tool | yes | 2026-11-18 |
| /pl/narzedzia/generator-numerow-faktur | numeracja faktur | tool | yes | 2026-11-29 |
| /pl/narzedzia/kalkulator-godzin | kalkulator godzin | tool | yes | 2026-11-18 |
| /pl/narzedzia/kalkulator-marzy | kalkulator marży | tool | yes | 2026-11-29 |
| /pl/narzedzia/kalkulator-narzutu | kalkulator narzutu | tool | yes | 2026-11-29 |
| /pl/narzedzia/kalkulator-proporcjonalny | kalkulator proporcjonalny | tool | yes | 2026-11-29 |
| /pl/narzedzia/kalkulator-prowizji-paypal | prowizja paypal | tool | yes | 2026-11-29 |
| /pl/narzedzia/kalkulator-prowizji-stripe | prowizja stripe | tool | yes | 2026-11-29 |
| /pl/narzedzia/kalkulator-rabatu | kalkulator rabatu | tool | yes | 2026-11-29 |
| /pl/narzedzia/kalkulator-skonta | skonto | tool | yes | 2026-11-29 |
| /pl/narzedzia/kalkulator-stawki-godzinowej | kalkulator stawki godzinowej | tool | yes | 2026-11-18 |
| /pl/narzedzia/kalkulator-terminu-platnosci | termin płatności faktury | tool | yes | 2026-11-29 |
| /pl/narzedzia/kalkulator-vat | kalkulator vat | tool | yes | 2026-11-18 |
| /pl/narzedzia/kalkulator-zaliczki | kalkulator zaliczki | tool | yes | 2026-11-29 |
| /pl/o-nas | invoicor o nas | trust | yes | 2026-11-28 |
| /pl/pokwitowanie | pokwitowanie | generator | yes | 2026-11-29 |
| /pl/pomoc | pomoc i najczęstsze pytania | support | yes | 2026-11-18 |
| /pl/program-partnerski | program partnerski program do faktur | program | yes | 2026-11-30 |
| /pl/wystaw-fakture | wystaw fakture | generator | yes | 2026-11-18 |
| /pl/zamowienie | zamówienie do dostawcy | generator | yes | 2026-11-29 |

### /pt (20)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /pt | app de faturas para iphone | home | yes | 2026-11-18 |
| /pt/ajuda | ajuda e perguntas frequentes | support | yes | 2026-11-18 |
| /pt/android | invoicor para android: em breve | android | yes | 2026-11-18 |
| /pt/contacto | contactos invoicor | trust | yes | 2026-11-28 |
| /pt/criar-fatura | criar fatura | generator | yes | 2026-11-18 |
| /pt/ferramentas | ferramentas grátis: faturas, iva e horas | tool | yes | 2026-11-18 |
| /pt/ferramentas/calculadora-horas | calculadora horas | tool | yes | 2026-11-18 |
| /pt/ferramentas/calcular-adiantamento | calcular adiantamento | tool | yes | 2026-11-29 |
| /pt/ferramentas/calcular-comissoes-paypal | comissões paypal | tool | yes | 2026-11-29 |
| /pt/ferramentas/calcular-comissoes-stripe | comissões stripe | tool | yes | 2026-11-29 |
| /pt/ferramentas/calcular-data-vencimento | calcular data de vencimento fatura | tool | yes | 2026-11-29 |
| /pt/ferramentas/calcular-desconto | calcular desconto | tool | yes | 2026-11-29 |
| /pt/ferramentas/calcular-iva | calcular iva | tool | yes | 2026-11-18 |
| /pt/ferramentas/calcular-margem-lucro | calcular margem de lucro | tool | yes | 2026-11-29 |
| /pt/ferramentas/calcular-markup | calcular markup | tool | yes | 2026-11-29 |
| /pt/ferramentas/calcular-preco-hora | calcular preco hora | tool | yes | 2026-11-18 |
| /pt/ferramentas/calculo-proporcional | cálculo proporcional | tool | yes | 2026-11-29 |
| /pt/ferramentas/desconto-pronto-pagamento | desconto de pronto pagamento | tool | yes | 2026-11-29 |
| /pt/programa-de-afiliados | programa de afiliados software faturação | program | yes | 2026-11-30 |
| /pt/sobre-nos | sobre o invoicor | trust | yes | 2026-11-28 |

### /sv (53)

| URL | Key | Type | Languages | Made |
|---|---|---|---|---|
| /sv | fakturaapp för iphone | home | yes | 2026-11-18 |
| /sv/affiliateprogram | affiliateprogram bokföringsprogram | program | yes | 2026-11-30 |
| /sv/android | invoicor för android: kommer snart | android | yes | 2026-11-18 |
| /sv/arbetsorder | arbetsorder mall | generator | yes | 2026-11-29 |
| /sv/branscher | fakturering per bransch | hub | yes | 2026-11-27 |
| /sv/branscher/faktureringsprogram-enskild-firma | faktureringsprogram enskild firma | industry | yes | 2026-11-29 |
| /sv/branscher/faktureringsprogram-frilansare | faktureringsprogram frilansare | industry | yes | 2026-11-29 |
| /sv/branscher/faktureringsprogram-konsult | faktureringsprogram konsult | industry | yes | 2026-11-29 |
| /sv/guider | guide fakturering | hub | yes | 2026-11-29 |
| /sv/guider/30-dagar-netto | 30 dagar netto | guide | yes | 2026-11-29 |
| /sv/guider/faktura-eller-kvitto | skillnad mellan faktura och kvitto | guide | yes | 2026-11-29 |
| /sv/guider/fakturera-som-frilansare | fakturera som frilansare | guide | yes | 2026-11-29 |
| /sv/guider/hall-koll-pa-fakturor | hålla koll på fakturor | guide | yes | 2026-11-29 |
| /sv/guider/hur-skriver-man-en-faktura | hur skriver man en faktura | guide | yes | 2026-11-29 |
| /sv/guider/offert-eller-faktura | skillnad mellan offert och faktura | guide | yes | 2026-11-29 |
| /sv/guider/skapa-faktura-i-iphone | skapa faktura i iphone | guide | yes | 2026-11-29 |
| /sv/guider/skicka-faktura | skicka faktura via mejl | guide | yes | 2026-11-29 |
| /sv/guider/vad-ar-en-faktura | vad är en faktura | guide | yes | 2026-11-29 |
| /sv/hjalp | hjälp och vanliga frågor | support | yes | 2026-11-18 |
| /sv/kontakt | kontakta invoicor | trust | yes | 2026-11-28 |
| /sv/kreditfaktura | kreditfaktura | generator | yes | 2026-11-29 |
| /sv/mallar | fakturamall | hub | yes | 2026-11-27 |
| /sv/mallar/aterkommande-faktura | återkommande faktura | template (invoice type) | yes | 2026-11-28 |
| /sv/mallar/delfaktura | delfaktura | template (invoice type) | yes | 2026-11-28 |
| /sv/mallar/faktura-arbete-och-material | faktura arbete och material | template (invoice type) | yes | 2026-11-28 |
| /sv/mallar/faktura-frilans | faktura frilans | template (invoice type) | yes | 2026-11-28 |
| /sv/mallar/faktura-tjanster | faktura tjänster | template (invoice type) | yes | 2026-11-29 |
| /sv/mallar/faktura-utan-moms | faktura utan moms | template (invoice type) | yes | 2026-11-28 |
| /sv/mallar/forskottsfaktura | förskottsfaktura | template (invoice type) | yes | 2026-11-28 |
| /sv/mallar/handelsfaktura | handelsfaktura | template (invoice type) | yes | 2026-11-28 |
| /sv/mallar/omvand-byggmoms-faktura | omvänd byggmoms faktura | template (invoice type) | yes | 2026-11-28 |
| /sv/mallar/slutfaktura | slutfaktura | template (invoice type) | yes | 2026-11-28 |
| /sv/mallar/vidarefakturering-utlagg | utlägg och vidarefakturering | template (invoice type) | yes | 2026-11-28 |
| /sv/om-oss | om invoicor | trust | yes | 2026-11-28 |
| /sv/omvand-betalningsskyldighet-faktura | omvänd betalningsskyldighet faktura | country | local | 2026-11-29 |
| /sv/skapa-faktura | skapa faktura | generator | yes | 2026-11-18 |
| /sv/skapa-kvitto | skapa kvitto | generator | yes | 2026-11-29 |
| /sv/skriva-offert | skriva offert | generator | yes | 2026-11-29 |
| /sv/vad-ska-sta-pa-en-faktura | vad ska stå på en faktura | country | local | 2026-11-29 |
| /sv/verktyg | gratis verktyg: faktura, momsräknare, timpris | tool | yes | 2026-11-18 |
| /sv/verktyg/fakturanummer-generator | fakturanummer | tool | yes | 2026-11-29 |
| /sv/verktyg/momsraknare | momsräknare: räkna ut moms online gratis | tool | yes | 2026-11-18 |
| /sv/verktyg/paypal-avgifter | paypal avgifter | tool | yes | 2026-11-29 |
| /sv/verktyg/rakna-ut-forfallodatum | räkna ut förfallodatum | tool | yes | 2026-11-29 |
| /sv/verktyg/rakna-ut-forskott | räkna ut förskott | tool | yes | 2026-11-29 |
| /sv/verktyg/rakna-ut-kassarabatt | kassarabatt | tool | yes | 2026-11-29 |
| /sv/verktyg/rakna-ut-marginal | räkna ut marginal | tool | yes | 2026-11-29 |
| /sv/verktyg/rakna-ut-paslag | räkna ut påslag | tool | yes | 2026-11-29 |
| /sv/verktyg/rakna-ut-pro-rata | räkna ut pro rata | tool | yes | 2026-11-29 |
| /sv/verktyg/rakna-ut-rabatt | räkna ut rabatt | tool | yes | 2026-11-29 |
| /sv/verktyg/rakna-ut-timpris | rakna ut timpris | tool | yes | 2026-11-18 |
| /sv/verktyg/stripe-avgifter | stripe avgifter | tool | yes | 2026-11-29 |
| /sv/verktyg/timraknare | räkna timmar: gratis timräknare för fakturan | tool | yes | 2026-11-18 |
