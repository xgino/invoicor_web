# Danish (da): language versions

> **Generated, don't edit by hand.** Every page planned in Danish, per group, with what each
> version must do. A version's ID is its English page's ID + `-da` ("do D4-da"; a whole
> group: "do D1–D20 in Danish"). Back to the [plan](../../PLAN.md#languages). Data:
> `seo/pages/`; then `npm run pages`.

## Writing for Denmark

- **Money:** DKK · **numbers:** 1.234,56 kr. · **VAT:** 25%
- **Tax words:** moms; CVR number
- **Watch out:** Public sector needs e-invoices (NemHandel/OIOUBL); the bookkeeping law sets rules for digital systems (hedge).
- **Search words** usually look like: template "fakturaskabelon {trade}", app page "faktureringsprogram til {trade}", tool "beregn {tool}". Research the real local words first (the demand gate): Google in Danish (autocomplete, "People also ask"), Search Console for the da pages.
- **Every page:** written for the country, not word for word; slug, title, H1 and examples in
  Danish; links to the English page (hreflang) and to the other da pages; the same depth and
  honesty rules as the English page ([RULES.md](../../RULES.md)).
- **Where:** a template or industry page goes in `content/da/templates.json` or `industries.json`: the English entry's fields written for the country, `translation_of` (the English slug) and its own headings (RULES.md §4, "Where a version is written"). Its URL: the Danish base in `lib/i18n/routes.ts` + a local slug.
- **Skip a page** that has no Danish search or doesn't fit the country: a `parked` row in
  `da` with `translation_of` = the English URL and the reason in `notes`.

## T1–T20 in Danish

[ ] Trade templates 1–20 (built) · 7/12 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T1-da · /templates/photography → Danish

- [ ] **Live in da**: /da/skabeloner/faktura-fotograf
- **English page:** [photography invoice template](https://invoicor.com/templates/photography) (live: use it as the source)
- **Search words:** "fakturaskabelon [photography, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### T2-da · /templates/plumbing → Danish

- [x] **Live in da**: /da/skabeloner/faktura-vvs
- **English page:** [plumbing invoice template](https://invoicor.com/templates/plumbing) (live: use it as the source)
- **Search words:** "fakturaskabelon [plumbing, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

- ~~**T3-da** /templates/hvac~~ skipped in da: parked 2026-11-28 (demand gate, da): covered by faktura-vvs (VVS = plumbing and heating)

### T4-da · /templates/freelance-design → Danish

- [ ] **Live in da**: /da/skabeloner/faktura-grafisk-designer
- **English page:** [graphic design invoice template](https://invoicor.com/templates/freelance-design) (live: use it as the source)
- **Search words:** "fakturaskabelon [graphic design, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

- ~~**T5-da** /templates/handyman~~ skipped in da: parked 2026-11-28 (demand gate, da): weak (handyhand only); most jobs give no fradrag

- ~~**T6-da** /templates/videography~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

### T7-da · /templates/landscaping → Danish

- [x] **Live in da**: /da/skabeloner/faktura-anlaegsgartner
- **English page:** [landscaping invoice template](https://invoicor.com/templates/landscaping) (live: use it as the source)
- **Search words:** "fakturaskabelon [landscaping, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### T8-da · /templates/consulting → Danish

- [x] **Live in da**: /da/skabeloner/faktura-konsulent
- **English page:** [consulting invoice template](https://invoicor.com/templates/consulting) (live: use it as the source)
- **Search words:** "fakturaskabelon [consulting, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### T9-da · /templates/cleaning-services → Danish

- [x] **Live in da**: /da/skabeloner/faktura-rengoering
- **English page:** [cleaning invoice template](https://invoicor.com/templates/cleaning-services) (live: use it as the source)
- **Search words:** "fakturaskabelon [cleaning, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

- ~~**T10-da** /templates/auto-detailing~~ skipped in da: parked 2026-11-28 (demand gate, da): weak to some (FDM only)

### T11-da · /templates/electrician → Danish

- [x] **Live in da**: /da/skabeloner/faktura-elektriker
- **English page:** [electrician invoice template](https://invoicor.com/templates/electrician) (live: use it as the source)
- **Search words:** "fakturaskabelon [electrician, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### T12-da · /templates/construction → Danish

- [ ] **Live in da**: /da/skabeloner/faktura-entreprenoer
- **English page:** [construction invoice template](https://invoicor.com/templates/construction) (live: use it as the source)
- **Search words:** "fakturaskabelon [construction, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

- ~~**T13-da** /templates/roofing~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

### T14-da · /templates/painting → Danish

- [x] **Live in da**: /da/skabeloner/faktura-maler
- **English page:** [painting invoice template](https://invoicor.com/templates/painting) (live: use it as the source)
- **Search words:** "fakturaskabelon [painting, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### T15-da · /templates/web-development → Danish

- [ ] **Live in da**: /da/skabeloner/faktura-webudvikler
- **English page:** [web development invoice template](https://invoicor.com/templates/web-development) (live: use it as the source)
- **Search words:** "fakturaskabelon [web development, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### T16-da · /templates/personal-training → Danish

- [x] **Live in da**: /da/skabeloner/faktura-personlig-traener
- **English page:** [personal trainer invoice template](https://invoicor.com/templates/personal-training) (live: use it as the source)
- **Search words:** "fakturaskabelon [personal trainer, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### T17-da · /templates/tutoring → Danish

- [ ] **Live in da**: /da/skabeloner/faktura-privatundervisning
- **English page:** [tutoring invoice template](https://invoicor.com/templates/tutoring) (live: use it as the source)
- **Search words:** "fakturaskabelon [tutoring, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

- ~~**T18-da** /templates/catering~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

- ~~**T19-da** /templates/moving~~ skipped in da: parked 2026-11-28 (demand gate, da): weak; moving isn't on the servicefradrag list

- ~~**T20-da** /templates/pest-control~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

## T21–T35 in Danish

[x] Trade templates 21–35 (built) · 3/3 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

- ~~**T21-da** /templates/virtual-assistant~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

- ~~**T22-da** /templates/pet-sitting~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

- ~~**T23-da** /templates/makeup-artist~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

### T24-da · /templates/carpentry → Danish

- [x] **Live in da**: /da/skabeloner/faktura-toemrer
- **English page:** [carpentry invoice template](https://invoicor.com/templates/carpentry) (live: use it as the source)
- **Search words:** "fakturaskabelon [carpentry, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

- ~~**T25-da** /templates/flooring~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

- ~~**T26-da** /templates/tile-installation~~ skipped in da: parked 2026-11-28 (demand gate, da): covered by faktura-murer (tiling is murer work in Denmark)

- ~~**T27-da** /templates/drywall~~ skipped in da: parked 2026-11-28 (demand gate, da): covered by faktura-toemrer

### T28-da · /templates/masonry → Danish

- [x] **Live in da**: /da/skabeloner/faktura-murer
- **English page:** [masonry invoice template](https://invoicor.com/templates/masonry) (live: use it as the source)
- **Search words:** "fakturaskabelon [masonry, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

- ~~**T29-da** /templates/fence-installation~~ skipped in da: parked 2026-11-28 (demand gate, da): weak, no Danish angle

- ~~**T30-da** /templates/pool-service~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

### T31-da · /templates/window-cleaning → Danish

- [x] **Live in da**: /da/skabeloner/faktura-vinduespudser
- **English page:** [window cleaning invoice template](https://invoicor.com/templates/window-cleaning) (live: use it as the source)
- **Search words:** "fakturaskabelon [window cleaning, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

- ~~**T32-da** /templates/pressure-washing~~ skipped in da: parked 2026-11-28 (demand gate, da): covered by faktura-anlaegsgartner

- ~~**T33-da** /templates/tree-service~~ skipped in da: parked 2026-11-28 (demand gate, da): covered by faktura-anlaegsgartner

- ~~**T34-da** /templates/snow-removal~~ skipped in da: parked 2026-11-28 (demand gate, da): covered by faktura-anlaegsgartner

- ~~**T35-da** /templates/locksmith~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

## T36–T50 in Danish

[ ] Trade templates 36–50 (built) · 0/4 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T36-da · /templates/appliance-repair → Danish

- [ ] **Live in da**: /da/skabeloner/faktura-hvidevarereparation
- **English page:** [appliance repair invoice template](https://invoicor.com/templates/appliance-repair) (live: use it as the source)
- **Search words:** "fakturaskabelon [appliance repair, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

- ~~**T37-da** /templates/junk-removal~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

- ~~**T38-da** /templates/carpet-cleaning~~ skipped in da: parked 2026-11-28 (demand gate, da): covered by faktura-rengoering

- ~~**T39-da** /templates/interior-design~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

- ~~**T40-da** /templates/remodeling~~ skipped in da: parked 2026-11-28 (demand gate, da): covered by the planned faktura-entreprenoer

- ~~**T41-da** /templates/garage-door-repair~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

### T42-da · /templates/dj → Danish

- [ ] **Live in da**: /da/skabeloner/faktura-dj
- **English page:** [dj invoice template](https://invoicor.com/templates/dj) (live: use it as the source)
- **Search words:** "fakturaskabelon [dj, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

- ~~**T43-da** /templates/event-planning~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

- ~~**T44-da** /templates/florist~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

### T45-da · /templates/massage-therapy → Danish

- [ ] **Live in da**: /da/skabeloner/faktura-massoer
- **English page:** [massage therapy invoice template](https://invoicor.com/templates/massage-therapy) (live: use it as the source)
- **Search words:** "fakturaskabelon [massage therapy, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

- ~~**T46-da** /templates/translation~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

- ~~**T47-da** /templates/copywriting~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

- ~~**T48-da** /templates/social-media-management~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

### T49-da · /templates/music-lessons → Danish

- [ ] **Live in da**: /da/skabeloner/faktura-musiklaerer
- **English page:** [music teacher invoice template](https://invoicor.com/templates/music-lessons) (live: use it as the source)
- **Search words:** "fakturaskabelon [music teacher, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

- ~~**T50-da** /templates/bookkeeping~~ skipped in da: parked 2026-11-28 (demand gate, da): weak

## T51–T60 in Danish

[ ] 10 trades: notary, home inspection, IT services … · 0/9 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T52-da · /templates/home-inspection → Danish

- [ ] **Live in da**
- **English page:** [home inspection invoice template](../templates.md#t52--templateshome-inspection) (planned: write the English page first)
- **Search words:** "fakturaskabelon [home inspection, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Home inspectors: the base fee by square footage and age, add-ons (radon, sewer scope, mold, wood-destroying insects), re-inspection fees, payment due at or before the inspection, buyer vs agent paying, report delivery terms. Sample: a 2,400 sq ft inspection with radon and a sewer scope.
- **Don't:** Pest treatment itself (owned by /templates/pest-control): a wood-destroying insect report is mentioned, not explained.

### T53-da · /templates/it-services → Danish

- [ ] **Live in da**
- **English page:** [it services invoice template](../templates.md#t53--templatesit-services) (planned: write the English page first)
- **Search words:** "fakturaskabelon [it services, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): IT support and computer repair: hourly support (remote vs on-site, minimum charge), managed services per device or user per month, hardware and licenses resold (with markup, warranty), project work. Sample: a small-office month with 12 managed devices, an on-site visit and a laptop.
- **Don't:** Websites and web projects (owned by /templates/web-development).

### T54-da · /templates/drone-services → Danish

- [ ] **Live in da**
- **English page:** [drone services invoice template](../templates.md#t54--templatesdrone-services) (planned: write the English page first)
- **Search words:** "fakturaskabelon [drone services, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Drone pilots: flight time or per project, the FAA Part 107 certificate number on the invoice (US commercial pilots need it; verify), editing and deliverables (photos, video, maps), licensing and usage, travel, weather reschedules. Sample: a real-estate aerial package.
- **Don't:** Photo usage rights in general (owned by /templates/photography).

### T55-da · /templates/tattoo → Danish

- [ ] **Live in da**
- **English page:** [tattoo invoice template](../templates.md#t55--templatestattoo) (planned: write the English page first)
- **Search words:** "fakturaskabelon [tattoo, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Tattoo artists and studios: hourly vs a set price per piece, the booking deposit (non-refundable, applied to the final price), touch-up policy, design fees for custom work, multi-session pieces, cash tips. Sample: a two-session half sleeve with a deposit applied.
- **Don't:** Makeup and beauty services (owned by /templates/makeup-artist).

### T56-da · /templates/personal-chef → Danish

- [ ] **Live in da**
- **English page:** [personal chef invoice template](../templates.md#t56--templatespersonal-chef) (planned: write the English page first)
- **Search words:** "fakturaskabelon [personal chef, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Personal and private chefs: service fee per day or per person, groceries at cost (with receipts) on their own lines, weekly meal-prep packages, dinner parties, travel, cleanup. Sample: a weekly meal-prep week with groceries.
- **Don't:** Event catering for big groups (owned by /templates/catering).

### T57-da · /templates/bakery → Danish

- [ ] **Live in da**
- **English page:** [bakery invoice template](../templates.md#t57--templatesbakery) (planned: write the English page first)
- **Search words:** "fakturaskabelon [bakery, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Home and small bakeries: custom cake orders (tiers, servings, design), the order deposit, delivery and setup, tastings, wholesale orders to cafés on account; sales tax on food differs by state (hedge). Sample: a wedding cake order with delivery.
- **Don't:** Full event catering (owned by /templates/catering).

### T58-da · /templates/dog-training → Danish

- [ ] **Live in da**
- **English page:** [dog training invoice template](../templates.md#t58--templatesdog-training) (planned: write the English page first)
- **Search words:** "fakturaskabelon [dog training, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Dog trainers: session packages (6 sessions paid up front), private vs group classes, board-and-train programs, behavior consults, travel. Sample: a 6-session package plus an evaluation.
- **Don't:** Walks, sitting and grooming (owned by /templates/pet-sitting).

### T59-da · /templates/musician → Danish

- [ ] **Live in da**
- **English page:** [musician invoice template](../templates.md#t59--templatesmusician) (planned: write the English page first)
- **Search words:** "fakturaskabelon [musician, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Musicians and bands: performance fee per set or per event, the deposit to hold the date, travel and accommodation, backline and sound, overtime, splitting between band members (who invoices). Sample: a wedding ceremony and reception gig.
- **Don't:** DJ services (owned by /templates/dj).

### T60-da · /templates/voice-over → Danish

- [ ] **Live in da**
- **English page:** [voice over invoice template](../templates.md#t60--templatesvoice-over) (planned: write the English page first)
- **Search words:** "fakturaskabelon [voice over, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Voice actors: session fee plus usage (broadcast, online, internal; term and territory), pickups and revisions, studio fees, rush fees. Sample: an online ad with a 1-year usage line.
- **Don't:** Copywriting (owned by /templates/copywriting).

## T61–T80 in Danish

[ ] Home and property services · 0/20 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T61-da · /templates/chimney-sweep → Danish

- [ ] **Live in da**
- **English page:** [chimney sweep invoice template](../templates.md#t61--templateschimney-sweep) (planned: write the English page first)
- **Search words:** "fakturaskabelon [chimney sweep, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Inspection levels (Level 1/2/3 per NFPA 211; check), cleaning per flue, creosote removal, cap and crown repair, a camera inspection report.

### T62-da · /templates/gutter-cleaning → Danish

- [ ] **Live in da**
- **English page:** [gutter cleaning invoice template](../templates.md#t62--templatesgutter-cleaning) (planned: write the English page first)
- **Search words:** "fakturaskabelon [gutter cleaning, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Price per linear foot and by number of stories, downspout flushing, gutter guard installs, seasonal repeat visits.

### T63-da · /templates/septic-service → Danish

- [ ] **Live in da**
- **English page:** [septic pumping invoice template](../templates.md#t63--templatesseptic-service) (planned: write the English page first)
- **Search words:** "fakturaskabelon [septic pumping, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Pumping by tank size or gallons, disposal fees, locating and digging up lids, inspections for home sales, baffle and filter repairs.

### T64-da · /templates/irrigation → Danish

- [ ] **Live in da**
- **English page:** [irrigation invoice template](../templates.md#t64--templatesirrigation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [irrigation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Spring startups and fall winterization (blowouts), zones, heads and valves as parts, backflow testing (licensed in many states; hedge).

### T65-da · /templates/deck-building → Danish

- [ ] **Live in da**
- **English page:** [deck building invoice template](../templates.md#t65--templatesdeck-building) (planned: write the English page first)
- **Search words:** "fakturaskabelon [deck building, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Price per square foot, wood vs composite materials, railings and stairs, permits, the deposit and progress payments.
- **Don't:** Staining and painting a deck (owned by /templates/painting).

### T66-da · /templates/cabinet-installation → Danish

- [ ] **Live in da**
- **English page:** [cabinet installation invoice template](../templates.md#t66--templatescabinet-installation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [cabinet installation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per linear foot or per box, removal of old cabinets, hardware, crown molding, who supplies the cabinets.
- **Don't:** Full remodels (owned by /templates/remodeling).

### T67-da · /templates/countertop-installation → Danish

- [ ] **Live in da**
- **English page:** [countertop installation invoice template](../templates.md#t67--templatescountertop-installation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [countertop installation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Price per square foot of slab, templating visit, sink and cooktop cutouts, edge profiles, the deposit at templating, removal of old tops.

### T68-da · /templates/insulation → Danish

- [ ] **Live in da**
- **English page:** [insulation invoice template](../templates.md#t68--templatesinsulation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [insulation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Square feet and R-value, blown-in vs batts vs spray foam, removal of old insulation, air sealing; energy rebates change (hedge, check current programs).

### T69-da · /templates/siding → Danish

- [ ] **Live in da**
- **English page:** [siding installation invoice template](../templates.md#t69--templatessiding) (planned: write the English page first)
- **Search words:** "fakturaskabelon [siding installation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Price per square (100 sq ft), material (vinyl, fiber cement, wood), trim and wrap, tear-off and disposal.

### T70-da · /templates/window-installation → Danish

- [ ] **Live in da**
- **English page:** [window installation invoice template](../templates.md#t70--templateswindow-installation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [window installation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Price per window by size and type, removal and disposal, capping and trim, glass options, permits where needed.
- **Don't:** Window cleaning (owned by /templates/window-cleaning).

### T71-da · /templates/asphalt-paving → Danish

- [ ] **Live in da**
- **English page:** [asphalt paving invoice template](../templates.md#t71--templatesasphalt-paving) (planned: write the English page first)
- **Search words:** "fakturaskabelon [asphalt paving, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Square feet or tons, base preparation, sealcoating and crack filling, striping, the deposit for materials.

### T72-da · /templates/excavation → Danish

- [ ] **Live in da**
- **English page:** [excavation invoice template](../templates.md#t72--templatesexcavation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [excavation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Machine hours by machine, operator, trucking and haul-off per load, trenching, mobilization fee.

### T73-da · /templates/demolition → Danish

- [ ] **Live in da**
- **English page:** [demolition invoice template](../templates.md#t73--templatesdemolition) (planned: write the English page first)
- **Search words:** "fakturaskabelon [demolition, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Labor, dumpster and disposal by ton, permits, hazardous material testing by licensed specialists (asbestos: hedge, never DIY advice).

### T74-da · /templates/solar-installation → Danish

- [ ] **Live in da**
- **English page:** [solar installation invoice template](../templates.md#t74--templatessolar-installation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [solar installation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): System size in kW, panels and inverter, racking, permits and interconnection, progress payments; incentives change (hedge, check the current rules).
- **Don't:** Electrical work in general (owned by /templates/electrician).

### T75-da · /templates/home-staging → Danish

- [ ] **Live in da**
- **English page:** [home staging invoice template](../templates.md#t75--templateshome-staging) (planned: write the English page first)
- **Search words:** "fakturaskabelon [home staging, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Consultation fee, furniture and decor rental per month, install and de-stage, extending the rental when a house doesn't sell.

### T76-da · /templates/security-system-installation → Danish

- [ ] **Live in da**
- **English page:** [security system installation invoice template](../templates.md#t76--templatessecurity-system-installation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [security system installation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Equipment (cameras, panels, sensors), install labor, monitoring per month (in the app: duplicate monthly), licensing in some states (hedge).

### T77-da · /templates/home-theater-installation → Danish

- [ ] **Live in da**
- **English page:** [home theater installation invoice template](../templates.md#t77--templateshome-theater-installation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [home theater installation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): TV mounting, in-wall wiring, speakers, calibration, equipment supplied or resold.

### T78-da · /templates/mold-remediation → Danish

- [ ] **Live in da**
- **English page:** [mold remediation invoice template](../templates.md#t78--templatesmold-remediation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [mold remediation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Containment, square feet treated, HEPA cleanup, third-party testing as its own line, insurance claims (hedge).

### T79-da · /templates/water-damage-restoration → Danish

- [ ] **Live in da**
- **English page:** [water damage restoration invoice template](../templates.md#t79--templateswater-damage-restoration) (planned: write the English page first)
- **Search words:** "fakturaskabelon [water damage restoration, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Extraction, drying equipment per day (air movers, dehumidifiers), moisture logs, insurance-claim pricing (many insurers use Xactimate; mention, don't explain).

### T80-da · /templates/air-duct-cleaning → Danish

- [ ] **Live in da**
- **English page:** [air duct cleaning invoice template](../templates.md#t80--templatesair-duct-cleaning) (planned: write the English page first)
- **Search words:** "fakturaskabelon [air duct cleaning, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per system or per vent, dryer vent add-on, sanitizing, before/after photos sent with the invoice (not attached in the app).
- **Don't:** HVAC repair (owned by /templates/hvac).

## T81–T100 in Danish

[ ] Makers, repair, transport, events · 0/20 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T81-da · /templates/welding → Danish

- [ ] **Live in da**
- **English page:** [welding invoice template](../templates.md#t81--templateswelding) (planned: write the English page first)
- **Search words:** "fakturaskabelon [welding, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hourly plus rig time, materials by the foot or pound, mobile trip charge, certified welds (hedge).

### T82-da · /templates/sign-making → Danish

- [ ] **Live in da**
- **English page:** [sign invoice template](../templates.md#t82--templatessign-making) (planned: write the English page first)
- **Search words:** "fakturaskabelon [sign, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Design, materials and size, installation, permits for outdoor signs, the deposit.

### T83-da · /templates/screen-printing → Danish

- [ ] **Live in da**
- **English page:** [screen printing invoice template](../templates.md#t83--templatesscreen-printing) (planned: write the English page first)
- **Search words:** "fakturaskabelon [screen printing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Price per piece by quantity break, screen setup per color, garments supplied or bought, rush fees.

### T84-da · /templates/embroidery → Danish

- [ ] **Live in da**
- **English page:** [embroidery invoice template](../templates.md#t84--templatesembroidery) (planned: write the English page first)
- **Search words:** "fakturaskabelon [embroidery, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Stitch count, the digitizing fee, per piece by quantity, customer-supplied garments.

### T85-da · /templates/alterations → Danish

- [ ] **Live in da**
- **English page:** [alterations invoice template](../templates.md#t85--templatesalterations) (planned: write the English page first)
- **Search words:** "fakturaskabelon [alterations, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per garment and alteration (hem, take in, zipper), rush, wedding dress fittings in stages.

### T86-da · /templates/jewelry-repair → Danish

- [ ] **Live in da**
- **English page:** [jewelry repair invoice template](../templates.md#t86--templatesjewelry-repair) (planned: write the English page first)
- **Search words:** "fakturaskabelon [jewelry repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Sizing, stone setting, soldering, cleaning, the item's description and insured value on the invoice (hedge appraisals).

### T87-da · /templates/bike-repair → Danish

- [ ] **Live in da**
- **English page:** [bike repair invoice template](../templates.md#t87--templatesbike-repair) (planned: write the English page first)
- **Search words:** "fakturaskabelon [bike repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Tune-up levels, parts and labor, e-bike work, pickup and delivery.

### T88-da · /templates/small-engine-repair → Danish

- [ ] **Live in da**
- **English page:** [small engine repair invoice template](../templates.md#t88--templatessmall-engine-repair) (planned: write the English page first)
- **Search words:** "fakturaskabelon [small engine repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Diagnostic fee, parts, labor, seasonal tune-ups, pickup fees.

### T89-da · /templates/boat-repair → Danish

- [ ] **Live in da**
- **English page:** [boat repair invoice template](../templates.md#t89--templatesboat-repair) (planned: write the English page first)
- **Search words:** "fakturaskabelon [boat repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Haul-out and launch, engine hours, bottom paint, winterization, storage per month.

### T90-da · /templates/rv-repair → Danish

- [ ] **Live in da**
- **English page:** [rv repair invoice template](../templates.md#t90--templatesrv-repair) (planned: write the English page first)
- **Search words:** "fakturaskabelon [rv repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Mobile trip charge, roof sealing, appliances, parts with lead times.

### T91-da · /templates/towing → Danish

- [ ] **Live in da**
- **English page:** [towing invoice template](../templates.md#t91--templatestowing) (planned: write the English page first)
- **Search words:** "fakturaskabelon [towing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hook-up fee, per mile, storage per day, after-hours and winching; rates are capped in some cities and states (hedge).

### T92-da · /templates/courier → Danish

- [ ] **Live in da**
- **English page:** [courier invoice template](../templates.md#t92--templatescourier) (planned: write the English page first)
- **Search words:** "fakturaskabelon [courier, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per delivery or zone, mileage, waiting time, rush and after-hours, monthly statements for business clients.

### T93-da · /templates/trucking → Danish

- [ ] **Live in da**
- **English page:** [trucking invoice template](../templates.md#t93--templatestrucking) (planned: write the English page first)
- **Search words:** "fakturaskabelon [trucking, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Rate confirmation and load number, detention, lumper fees, fuel surcharge, the bill of lading number; factoring companies (mention).

### T94-da · /templates/limousine-service → Danish

- [ ] **Live in da**
- **English page:** [limousine service invoice template](../templates.md#t94--templateslimousine-service) (planned: write the English page first)
- **Search words:** "fakturaskabelon [limousine service, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hourly with a minimum, gratuity, tolls and parking, waiting time, airport transfers.

### T95-da · /templates/photo-booth-rental → Danish

- [ ] **Live in da**
- **English page:** [photo booth rental invoice template](../templates.md#t95--templatesphoto-booth-rental) (planned: write the English page first)
- **Search words:** "fakturaskabelon [photo booth rental, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hours, prints, props and backdrops, setup and travel, the date-hold deposit.

### T96-da · /templates/party-rentals → Danish

- [ ] **Live in da**
- **English page:** [party rental invoice template](../templates.md#t96--templatesparty-rentals) (planned: write the English page first)
- **Search words:** "fakturaskabelon [party rental, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Items per day (tents, tables, chairs), delivery and setup, a damage deposit, late returns.

### T97-da · /templates/wedding-officiant → Danish

- [ ] **Live in da**
- **English page:** [wedding officiant invoice template](../templates.md#t97--templateswedding-officiant) (planned: write the English page first)
- **Search words:** "fakturaskabelon [wedding officiant, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Ceremony fee, rehearsal, travel, custom ceremony writing, filing the license (rules vary).

### T98-da · /templates/illustration → Danish

- [ ] **Live in da**
- **English page:** [illustration invoice template](../templates.md#t98--templatesillustration) (planned: write the English page first)
- **Search words:** "fakturaskabelon [illustration, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per piece, the usage license, revision rounds, the kill fee.
- **Don't:** Graphic design (owned by /templates/freelance-design).

### T99-da · /templates/video-editing → Danish

- [ ] **Live in da**
- **English page:** [video editing invoice template](../templates.md#t99--templatesvideo-editing) (planned: write the English page first)
- **Search words:** "fakturaskabelon [video editing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per hour or per finished minute, revision rounds, footage storage, rush delivery.
- **Don't:** Filming and production (owned by /templates/videography).

### T100-da · /templates/podcast-production → Danish

- [ ] **Live in da**
- **English page:** [podcast production invoice template](../templates.md#t100--templatespodcast-production) (planned: write the English page first)
- **Search words:** "fakturaskabelon [podcast production, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per episode, editing and mixing, show notes, hosting passed through.

## T101–T120 in Danish

[ ] Professional, wellness, care · 0/19 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T101-da · /templates/seo-services → Danish

- [ ] **Live in da**
- **English page:** [seo invoice template](../templates.md#t101--templatesseo-services) (planned: write the English page first)
- **Search words:** "fakturaskabelon [seo, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Monthly retainer, audits, content and links as lines; never promise rankings.

### T102-da · /templates/marketing-agency → Danish

- [ ] **Live in da**
- **English page:** [marketing agency invoice template](../templates.md#t102--templatesmarketing-agency) (planned: write the English page first)
- **Search words:** "fakturaskabelon [marketing agency, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Retainer plus campaigns, ad spend passed through, creative production.
- **Don't:** Social media management (owned by /templates/social-media-management).

### T103-da · /templates/ux-design → Danish

- [ ] **Live in da**
- **English page:** [ux design invoice template](../templates.md#t103--templatesux-design) (planned: write the English page first)
- **Search words:** "fakturaskabelon [ux design, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Research, wireframes, prototypes and testing by phase or sprint.
- **Don't:** Graphic design (owned by /templates/freelance-design).

### T104-da · /templates/app-development → Danish

- [ ] **Live in da**
- **English page:** [app development invoice template](../templates.md#t104--templatesapp-development) (planned: write the English page first)
- **Search words:** "fakturaskabelon [app development, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Milestones, app store fees passed through, maintenance after launch.
- **Don't:** Websites (owned by /templates/web-development).

### T105-da · /templates/data-analysis → Danish

- [ ] **Live in da**
- **English page:** [data analysis invoice template](../templates.md#t105--templatesdata-analysis) (planned: write the English page first)
- **Search words:** "fakturaskabelon [data analysis, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hourly or per project, dashboards and reports as deliverables, data access terms.

### T107-da · /templates/attorney → Danish

- [ ] **Live in da**
- **English page:** [attorney invoice template](../templates.md#t107--templatesattorney) (planned: write the English page first)
- **Search words:** "fakturaskabelon [attorney, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hourly in tenths of an hour, costs advanced, flat-fee matters; client trust (IOLTA) accounting is not something Invoicor does: say so; ethics rules vary by state.

### T108-da · /templates/property-management → Danish

- [ ] **Live in da**
- **English page:** [property management invoice template](../templates.md#t108--templatesproperty-management) (planned: write the English page first)
- **Search words:** "fakturaskabelon [property management, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Management fee as a % of rent, leasing fees, maintenance passed through, owner statements.

### T109-da · /templates/rent → Danish

- [ ] **Live in da**
- **English page:** [rent invoice template](../templates.md#t109--templatesrent) (planned: write the English page first)
- **Search words:** "fakturaskabelon [rent, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Monthly rent, utilities, late fees (state caps; hedge), deposits; in the app, duplicate each month.
- **Don't:** Property management fees (owned by /templates/property-management).

### T110-da · /templates/security-guard → Danish

- [ ] **Live in da**
- **English page:** [security guard invoice template](../templates.md#t110--templatessecurity-guard) (planned: write the English page first)
- **Search words:** "fakturaskabelon [security guard, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hourly per guard, armed or unarmed, overtime and holidays, event security.

### T111-da · /templates/therapy → Danish

- [ ] **Live in da**
- **English page:** [therapist invoice template](../templates.md#t111--templatestherapy) (planned: write the English page first)
- **Search words:** "fakturaskabelon [therapist, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Session fees, a superbill for out-of-network clients (diagnosis and procedure codes; hedge), minimal health details; never claim HIPAA compliance.

### T112-da · /templates/nutrition → Danish

- [ ] **Live in da**
- **English page:** [nutritionist invoice template](../templates.md#t112--templatesnutrition) (planned: write the English page first)
- **Search words:** "fakturaskabelon [nutritionist, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Consults, packages, meal plans, follow-ups.

### T113-da · /templates/yoga → Danish

- [ ] **Live in da**
- **English page:** [yoga instructor invoice template](../templates.md#t113--templatesyoga) (planned: write the English page first)
- **Search words:** "fakturaskabelon [yoga instructor, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Classes taught for studios, private sessions, workshops and retreats.

### T114-da · /templates/dance-lessons → Danish

- [ ] **Live in da**
- **English page:** [dance teacher invoice template](../templates.md#t114--templatesdance-lessons) (planned: write the English page first)
- **Search words:** "fakturaskabelon [dance teacher, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Monthly tuition, private lessons, costume and recital fees.

### T115-da · /templates/swim-lessons → Danish

- [ ] **Live in da**
- **English page:** [swim lessons invoice template](../templates.md#t115--templatesswim-lessons) (planned: write the English page first)
- **Search words:** "fakturaskabelon [swim lessons, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per lesson and packages, pool rental, group vs private.

### T116-da · /templates/sports-coaching → Danish

- [ ] **Live in da**
- **English page:** [sports coach invoice template](../templates.md#t116--templatessports-coaching) (planned: write the English page first)
- **Search words:** "fakturaskabelon [sports coach, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Private sessions, camps and clinics, team fees.
- **Don't:** Personal training (owned by /templates/personal-training).

### T117-da · /templates/babysitting → Danish

- [ ] **Live in da**
- **English page:** [babysitting invoice template](../templates.md#t117--templatesbabysitting) (planned: write the English page first)
- **Search words:** "fakturaskabelon [babysitting, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hourly, extra children, late nights; a nanny working regularly for one family may be a household employee (hedge: check the tax rules).

### T118-da · /templates/caregiving → Danish

- [ ] **Live in da**
- **English page:** [caregiver invoice template](../templates.md#t118--templatescaregiving) (planned: write the English page first)
- **Search words:** "fakturaskabelon [caregiver, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Non-medical home care by the hour, overnights, mileage, errands; no medical claims.

### T119-da · /templates/doula → Danish

- [ ] **Live in da**
- **English page:** [doula invoice template](../templates.md#t119--templatesdoula) (planned: write the English page first)
- **Search words:** "fakturaskabelon [doula, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The birth package, the deposit, on-call period, postpartum hours.

### T120-da · /templates/barber → Danish

- [ ] **Live in da**
- **English page:** [barber invoice template](../templates.md#t120--templatesbarber) (planned: write the English page first)
- **Search words:** "fakturaskabelon [barber, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Chair rental vs commission, house calls and events, products.
- **Don't:** Hair and makeup for events (owned by /templates/makeup-artist).

## T121–T140 in Danish

[ ] Beauty, creative, specialist · 0/20 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T121-da · /templates/nail-technician → Danish

- [ ] **Live in da**
- **English page:** [nail technician invoice template](../templates.md#t121--templatesnail-technician) (planned: write the English page first)
- **Search words:** "fakturaskabelon [nail technician, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Services and add-ons, booth rental, mobile appointments.

### T122-da · /templates/esthetician → Danish

- [ ] **Live in da**
- **English page:** [esthetician invoice template](../templates.md#t122--templatesesthetician) (planned: write the English page first)
- **Search words:** "fakturaskabelon [esthetician, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Facials and treatments, packages, products sold.

### T123-da · /templates/lash-extensions → Danish

- [ ] **Live in da**
- **English page:** [lash tech invoice template](../templates.md#t123--templateslash-extensions) (planned: write the English page first)
- **Search words:** "fakturaskabelon [lash tech, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Full sets and fills, removal, deposits for bookings.

### T124-da · /templates/art-commission → Danish

- [ ] **Live in da**
- **English page:** [art commission invoice template](../templates.md#t124--templatesart-commission) (planned: write the English page first)
- **Search words:** "fakturaskabelon [art commission, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The commission price, deposit, sizes and materials, shipping, reproduction rights.
- **Don't:** Illustration for clients (owned by /templates/illustration).

### T125-da · /templates/music-production → Danish

- [ ] **Live in da**
- **English page:** [music producer invoice template](../templates.md#t125--templatesmusic-production) (planned: write the English page first)
- **Search words:** "fakturaskabelon [music producer, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per track, mixing and mastering, beat leases vs exclusive rights, studio time.

### T126-da · /templates/recording-studio → Danish

- [ ] **Live in da**
- **English page:** [recording studio invoice template](../templates.md#t126--templatesrecording-studio) (planned: write the English page first)
- **Search words:** "fakturaskabelon [recording studio, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hourly or day rates, engineer, mixing, file delivery.

### T127-da · /templates/sound-engineering → Danish

- [ ] **Live in da**
- **English page:** [sound engineer invoice template](../templates.md#t127--templatessound-engineering) (planned: write the English page first)
- **Search words:** "fakturaskabelon [sound engineer, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Day rates for events, equipment, load-in and overtime.

### T128-da · /templates/content-creator → Danish

- [ ] **Live in da**
- **English page:** [content creator invoice template](../templates.md#t128--templatescontent-creator) (planned: write the English page first)
- **Search words:** "fakturaskabelon [content creator, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Deliverables per post or video, usage rights and term, exclusivity, whitelisting.

### T129-da · /templates/proofreading → Danish

- [ ] **Live in da**
- **English page:** [proofreading invoice template](../templates.md#t129--templatesproofreading) (planned: write the English page first)
- **Search words:** "fakturaskabelon [proofreading, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per word or per page, levels of editing, turnaround.
- **Don't:** Copywriting (owned by /templates/copywriting).

### T130-da · /templates/driving-instructor → Danish

- [ ] **Live in da**
- **English page:** [driving instructor invoice template](../templates.md#t130--templatesdriving-instructor) (planned: write the English page first)
- **Search words:** "fakturaskabelon [driving instructor, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per lesson and packages, test day fees, car use.

### T131-da · /templates/farm → Danish

- [ ] **Live in da**
- **English page:** [farm invoice template](../templates.md#t131--templatesfarm) (planned: write the English page first)
- **Search words:** "fakturaskabelon [farm, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Wholesale orders by unit (case, pound), delivery, standing weekly orders; food sales tax rules vary.

### T132-da · /templates/print-shop → Danish

- [ ] **Live in da**
- **English page:** [print shop invoice template](../templates.md#t132--templatesprint-shop) (planned: write the English page first)
- **Search words:** "fakturaskabelon [print shop, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Quantities and paper, design and proofs, finishing, delivery.

### T133-da · /templates/3d-printing → Danish

- [ ] **Live in da**
- **English page:** [3d printing invoice template](../templates.md#t133--templates3d-printing) (planned: write the English page first)
- **Search words:** "fakturaskabelon [3d printing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per part by material and hours, design or modeling, setup.

### T134-da · /templates/laser-engraving → Danish

- [ ] **Live in da**
- **English page:** [laser engraving invoice template](../templates.md#t134--templateslaser-engraving) (planned: write the English page first)
- **Search words:** "fakturaskabelon [laser engraving, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per item, setup and artwork, materials supplied or not.

### T135-da · /templates/custom-furniture → Danish

- [ ] **Live in da**
- **English page:** [custom furniture invoice template](../templates.md#t135--templatescustom-furniture) (planned: write the English page first)
- **Search words:** "fakturaskabelon [custom furniture, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The design, the deposit, materials, finishing, delivery.
- **Don't:** Carpentry on site (owned by /templates/carpentry).

### T136-da · /templates/glazier → Danish

- [ ] **Live in da**
- **English page:** [glass repair invoice template](../templates.md#t136--templatesglazier) (planned: write the English page first)
- **Search words:** "fakturaskabelon [glass repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Glass by size and type, labor, board-ups and emergencies.
- **Don't:** Window installation (owned by /templates/window-installation).

### T137-da · /templates/wildlife-removal → Danish

- [ ] **Live in da**
- **English page:** [wildlife removal invoice template](../templates.md#t137--templateswildlife-removal) (planned: write the English page first)
- **Search words:** "fakturaskabelon [wildlife removal, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Inspection, trapping per visit, exclusion work, cleanup; local wildlife rules (hedge).
- **Don't:** Insects and rodents (owned by /templates/pest-control).

### T138-da · /templates/aquarium-maintenance → Danish

- [ ] **Live in da**
- **English page:** [aquarium maintenance invoice template](../templates.md#t138--templatesaquarium-maintenance) (planned: write the English page first)
- **Search words:** "fakturaskabelon [aquarium maintenance, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Monthly service visits, livestock and equipment, setups.

### T139-da · /templates/land-surveying → Danish

- [ ] **Live in da**
- **English page:** [land surveying invoice template](../templates.md#t139--templatesland-surveying) (planned: write the English page first)
- **Search words:** "fakturaskabelon [land surveying, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Boundary, topographic and ALTA surveys, field crew hours, recording fees.

### T140-da · /templates/professional-organizing → Danish

- [ ] **Live in da**
- **English page:** [professional organizer invoice template](../templates.md#t140--templatesprofessional-organizing) (planned: write the English page first)
- **Search words:** "fakturaskabelon [professional organizer, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hourly or per project, products bought, donation runs.

## T141–T156 in Danish

[ ] Trades with demand of their own: auto repair, auto body, architect … · 0/16 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T141-da · /templates/auto-repair → Danish

- [ ] **Live in da**
- **English page:** [auto repair invoice template](../templates.md#t141--templatesauto-repair) (planned: write the English page first)
- **Search words:** "fakturaskabelon [auto repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Shop or mobile mechanic: parts with part numbers (new, used, OEM or aftermarket), labor by book hours vs actual hours, diagnostic fee, shop supplies fee, the vehicle (year, make, model, VIN, odometer in and out), parts and labor warranty, old parts returned; some states require itemized repair invoices (hedge; e.g. California BAR: cite and date). When it goes live, move the mechanic content off /templates/auto-detailing.
- **Don't:** Detailing (/templates/auto-detailing); body and paint (/templates/auto-body).

### T142-da · /templates/auto-body → Danish

- [ ] **Live in da**
- **English page:** [auto body invoice template](../templates.md#t142--templatesauto-body) (planned: write the English page first)
- **Search words:** "fakturaskabelon [auto body, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Collision and paint: the insurance claim number and adjuster, the estimate vs supplements, the deductible the customer pays vs the insurer's share, paint and materials per hour, frame time, sublet work (glass, alignment), refinish hours. Sample: an insured repair with a $500 deductible.
- **Don't:** Mechanical repair (/templates/auto-repair); detailing (/templates/auto-detailing).

### T143-da · /templates/dog-grooming → Danish

- [ ] **Live in da**
- **English page:** [dog grooming invoice template](../templates.md#t143--templatesdog-grooming) (planned: write the English page first)
- **Search words:** "fakturaskabelon [dog grooming, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per dog by size and coat (bath, full groom, hand strip), add-ons (nails, teeth, de-shedding, flea bath), matting and behaviour surcharges, the mobile van fee, no-show policy, a multi-dog discount. Sample: two dogs.
- **Don't:** Pet sitting and walking (/templates/pet-sitting); training (/templates/dog-training).

### T144-da · /templates/hair-salon → Danish

- [ ] **Live in da**
- **English page:** [hair salon invoice template](../templates.md#t144--templateshair-salon) (planned: write the English page first)
- **Search words:** "fakturaskabelon [hair salon, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): When a salon or stylist invoices instead of ringing up at the till: bridal and event hair on location, B2B work (shoots, theatre), weekly booth or chair rent the owner invoices to renters, product sales taxed apart. Say plainly that everyday salon sales are till receipts. Sample: 4 weeks of booth rent + a wedding party.
- **Don't:** Makeup (/templates/makeup-artist); barbering (/templates/barber).

### T145-da · /templates/architect → Danish

- [ ] **Live in da**
- **English page:** [architect invoice template](../templates.md#t145--templatesarchitect) (planned: write the English page first)
- **Search words:** "fakturaskabelon [architect, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Fees by phase (schematic design, design development, construction documents, bidding, construction administration) as a % of a fixed fee or of construction cost, or hourly; reimbursables at cost or with a multiplier; additional services by agreement. Sample: phase 2 at 40% of a $30,000 fee. Fee rules vary by country (Germany's HOAI: the local version; hedge).
- **Don't:** Interior design (/templates/interior-design); construction billing (/templates/construction-progress-invoice).

### T146-da · /templates/real-estate → Danish

- [ ] **Live in da**
- **English page:** [real estate invoice template](../templates.md#t146--templatesreal-estate) (planned: write the English page first)
- **Search words:** "fakturaskabelon [real estate, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Agents and brokers invoicing a brokerage, a seller or a developer: the property, sale price, commission rate and split (agent and brokerage, co-op), referral fees, closing date; or flat-fee services. Who pays and how much is negotiated and varies by state and country (US: buyer-agent pay since the 2024 NAR settlement: cite and date). Sample: a 2.5% side on a $400,000 sale, a 70/30 split.
- **Don't:** Property management (/templates/property-management); rent (/templates/rent); the math (the commission calculator).

### T147-da · /templates/equipment-rental → Danish

- [ ] **Live in da**
- **English page:** [equipment rental invoice template](../templates.md#t147--templatesequipment-rental) (planned: write the English page first)
- **Search words:** "fakturaskabelon [equipment rental, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Construction and tool rental: day, week and 4-week rates (and when the cheaper rate applies), delivery and pickup, fuel and cleaning charges, damage waiver, hour meter in and out, the deposit, late returns. Sample: a mini excavator for 9 days (a week + 2 days).
- **Don't:** Party and event rentals (/templates/party-rentals); photo booths (/templates/photo-booth-rental).

### T148-da · /templates/private-investigator → Danish

- [ ] **Live in da**
- **English page:** [private investigator invoice template](../templates.md#t148--templatesprivate-investigator) (planned: write the English page first)
- **Search words:** "fakturaskabelon [private investigator, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): A retainer, then hourly: surveillance hours, report writing, mileage, database search fees, court time; the licence number many US states require on documents (hedge per state); describe the work without exposing the subject. Sample: 12 h surveillance, 2 h report, 140 miles, database fees.
- **Don't:** Security guards (/templates/security-guard).

### T149-da · /templates/phone-repair → Danish

- [ ] **Live in da**
- **English page:** [phone repair invoice template](../templates.md#t149--templatesphone-repair) (planned: write the English page first)
- **Search words:** "fakturaskabelon [phone repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per repair: the device (model, IMEI or serial), the fault, parts (OEM or aftermarket screen, battery), labor or a flat price, a diagnostic fee if not repaired, the part's warranty, data-loss and water-damage disclaimers. Sample: a screen + battery.
- **Don't:** IT support for businesses (/templates/it-services); appliance repair (/templates/appliance-repair).

### T150-da · /templates/furniture-assembly → Danish

- [ ] **Live in da**
- **English page:** [furniture assembly invoice template](../templates.md#t150--templatesfurniture-assembly) (planned: write the English page first)
- **Search words:** "fakturaskabelon [furniture assembly, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per item (bed, wardrobe, desk: the box's piece count as a guide) or hourly with a minimum, wall anchoring, packaging removal, travel; client-supplied items and missing parts in the terms. Sample: 4 items for a move-in.
- **Don't:** Handyman work in general (/templates/handyman); custom furniture making (/templates/custom-furniture).

### T151-da · /templates/upholstery → Danish

- [ ] **Live in da**
- **English page:** [upholstery invoice template](../templates.md#t151--templatesupholstery) (planned: write the English page first)
- **Search words:** "fakturaskabelon [upholstery, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Labor per piece by type (dining seat, armchair, sofa), fabric by the yard or metre (supplied, or the customer's own with a COM fee), foam and webbing, pickup and delivery, a deposit for the fabric. Sample: a sofa + 6 dining seats.
- **Don't:** Furniture making (/templates/custom-furniture).

### T152-da · /templates/life-coaching → Danish

- [ ] **Live in da**
- **English page:** [life coach invoice template](../templates.md#t152--templateslife-coaching) (planned: write the English page first)
- **Search words:** "fakturaskabelon [life coach, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Packages (6 or 12 sessions), single sessions, programmes paid in instalments, cancellation and no-show rules, VAT on coaching (hedge). Not therapy: no health claims. Sample: a 6-session package in 2 instalments.
- **Don't:** Business consulting (/templates/consulting); therapy (/templates/therapy); sports coaching (/templates/sports-coaching).

### T153-da · /templates/bartending → Danish

- [ ] **Live in da**
- **English page:** [bartending invoice template](../templates.md#t153--templatesbartending) (planned: write the English page first)
- **Search words:** "fakturaskabelon [bartending, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Event bartending: hours × bartenders with a minimum, setup and breakdown, a bar package per guest when the bartender supplies the drinks (licensing rules vary: hedge), mixers and ice, glassware rental, travel, a gratuity line. Sample: a 120-guest wedding, 2 bartenders, 5 hours.
- **Don't:** Catering food service (/templates/catering).

### T154-da · /templates/plastering → Danish

- [ ] **Live in da**
- **English page:** [plastering invoice template](../templates.md#t154--templatesplastering) (planned: write the English page first)
- **Search words:** "fakturaskabelon [plastering, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Skim coat vs full replaster by area, patching per item, ceilings and coving, drying time between coats, materials (bags, beads), access and scaffolding; UK and EU plastering, US stucco and veneer plaster. Sample: replaster a room and skim the ceiling.
- **Don't:** Drywall hanging and taping (/templates/drywall).

### T155-da · /templates/concrete → Danish

- [ ] **Live in da**
- **English page:** [concrete invoice template](../templates.md#t155--templatesconcrete) (planned: write the English page first)
- **Search words:** "fakturaskabelon [concrete, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Flatwork: slab or driveway by square foot and thickness, cubic yards poured, rebar or mesh, forms, finish (broom, stamped, exposed aggregate), removing the old slab, pump-truck and short-load fees, curing time. Sample: a 600 sq ft driveway.
- **Don't:** Brick, block and stone (/templates/masonry); the volume math (/tools/concrete-cost-calculator).

### T156-da · /templates/event-venue → Danish

- [ ] **Live in da**
- **English page:** [event venue invoice template](../templates.md#t156--templatesevent-venue) (planned: write the English page first)
- **Search words:** "fakturaskabelon [event venue, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Venue hire: date and hours (setup and breakdown time), the fee by day or hour, a food and beverage minimum, service charge vs gratuity, security and cleaning fees, the damage deposit, the payment schedule (deposit at booking, balance before the event). Sample: a Saturday wedding.
- **Don't:** Event planning (/templates/event-planning); party rentals (/templates/party-rentals).

## T157–T174 in Danish

[ ] Home systems and specialist contractors · 0/16 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T157-da · /templates/well-drilling → Danish

- [ ] **Live in da**
- **English page:** [well drilling invoice template](../templates.md#t157--templateswell-drilling) (planned: write the English page first)
- **Search words:** "fakturaskabelon [well drilling, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Drilling per foot (rate by rock or soil), casing per foot, the pump and pressure tank, the permit and water test, a dry-hole clause; deposits are common (link D1). Sample: a 220 ft residential well.
- **Don't:** Plumbing repairs (/templates/plumbing).

### T158-da · /templates/drain-cleaning → Danish

- [ ] **Live in da**
- **English page:** [drain cleaning invoice template](../templates.md#t158--templatesdrain-cleaning) (planned: write the English page first)
- **Search words:** "fakturaskabelon [drain cleaning, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per drain or per hour, snaking vs hydro jetting, camera inspection with the video as a deliverable, cleanout access, after-hours rates, the no-guarantee note on root intrusion. Sample: main line jetting + camera.
- **Don't:** General plumbing (/templates/plumbing); septic pumping (/templates/septic-service).

### T159-da · /templates/gas-engineer → Danish

- [ ] **Live in da**
- **English page:** [gas engineer invoice template](../templates.md#t159--templatesgas-engineer) (planned: write the English page first)
- **Search words:** "fakturaskabelon [gas engineer, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): UK and EU heating engineers: boiler service and repair, the gas safety record (CP12) for landlords, parts, call-out fee; the registration number on the invoice (Gas Safe in the UK: cite and date). Sample: annual service + landlord certificate.
- **Don't:** HVAC in the US sense (/templates/hvac); plumbing (/templates/plumbing).

### T160-da · /templates/foundation-repair → Danish

- [ ] **Live in da**
- **English page:** [foundation repair invoice template](../templates.md#t160--templatesfoundation-repair) (planned: write the English page first)
- **Search words:** "fakturaskabelon [foundation repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Piers per unit (push, helical), crack repair per linear foot, engineer's report, permits, the transferable warranty, progress or deposit billing on big jobs (link B items). Sample: 8 helical piers.
- **Don't:** Waterproofing (/templates/basement-waterproofing); concrete flatwork (/templates/concrete).

### T161-da · /templates/basement-waterproofing → Danish

- [ ] **Live in da**
- **English page:** [basement waterproofing invoice template](../templates.md#t161--templatesbasement-waterproofing) (planned: write the English page first)
- **Search words:** "fakturaskabelon [basement waterproofing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Interior drain tile per linear foot, sump pump and battery backup, wall membrane, exterior excavation if any, crawl space encapsulation, warranty terms. Sample: 60 ft drain tile + sump.
- **Don't:** Foundation repair (/templates/foundation-repair); water damage cleanup (/templates/water-damage-restoration).

### T162-da · /templates/radon-mitigation → Danish

- [ ] **Live in da**
- **English page:** [radon mitigation invoice template](../templates.md#t162--templatesradon-mitigation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [radon mitigation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Testing (short-term kit vs continuous monitor), the sub-slab system (fan, piping, sealing), post-mitigation test, the licence or certification many states and countries require (hedge; e.g. US EPA guidance, Sweden's radon rules: cite and date). Sample: test + system + retest.
- **Don't:** Home inspection (/templates/home-inspection).

### T163-da · /templates/asbestos-removal → Danish

- [ ] **Live in da**
- **English page:** [asbestos removal invoice template](../templates.md#t163--templatesasbestos-removal) (planned: write the English page first)
- **Search words:** "fakturaskabelon [asbestos removal, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Survey and sampling (lab fees per sample), containment, removal per square foot, licensed disposal with the waste consignment note, air clearance testing; licensing and notification rules (hedge, cite the regulator). Sample: survey + removal of a ceiling.
- **Don't:** Demolition (/templates/demolition); mold (/templates/mold-remediation).

### T164-da · /templates/wallpaper-installation → Danish

- [ ] **Live in da**
- **English page:** [wallpaper installation invoice template](../templates.md#t164--templateswallpaper-installation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [wallpaper installation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per roll or per wall, removal of old paper, wall prep and primer, pattern matching (more waste on large repeats), murals as a fixed price, client-supplied paper. Sample: a feature wall + a bathroom.
- **Don't:** Painting (/templates/painting).

### T165-da · /templates/epoxy-flooring → Danish

- [ ] **Live in da**
- **English page:** [epoxy flooring invoice template](../templates.md#t165--templatesepoxy-flooring) (planned: write the English page first)
- **Search words:** "fakturaskabelon [epoxy flooring, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per square foot by system (single coat, flake, metallic), grinding and crack repair, moisture testing, cure time before use, the coating warranty. Sample: a 2-car garage with flake.
- **Don't:** Flooring installation (/templates/flooring); concrete pouring (/templates/concrete).

### T166-da · /templates/window-treatments → Danish

- [ ] **Live in da**
- **English page:** [window treatment invoice template](../templates.md#t166--templateswindow-treatments) (planned: write the English page first)
- **Search words:** "fakturaskabelon [window treatment, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per window: measuring, the product (blinds, shades, shutters, curtains with rods), installation per unit, motorisation, the deposit when ordering custom products (link D1). Sample: 9 windows, 2 motorised.
- **Don't:** Window installation (/templates/window-installation); interior design (/templates/interior-design).

### T168-da · /templates/fire-protection → Danish

- [ ] **Live in da**
- **English page:** [fire protection invoice template](../templates.md#t168--templatesfire-protection) (planned: write the English page first)
- **Search words:** "fakturaskabelon [fire protection, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Inspections by schedule (sprinklers, alarms, extinguishers, hoods), deficiencies found and quoted separately, the inspection report as a deliverable, the licence number, code references (hedge, NFPA or the local code: cite). Sample: annual sprinkler + alarm inspection.
- **Don't:** Security systems (/templates/security-system-installation); hood cleaning (/templates/hood-cleaning).

### T169-da · /templates/low-voltage-cabling → Danish

- [ ] **Live in da**
- **English page:** [low voltage cabling invoice template](../templates.md#t169--templateslow-voltage-cabling) (planned: write the English page first)
- **Search words:** "fakturaskabelon [low voltage cabling, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per drop (Cat6, fibre), patch panel and rack work, testing and certification report, labelling, after-hours work in offices. Sample: 24 drops + a rack.
- **Don't:** IT support (/templates/it-services); electrical work (/templates/electrician).

### T170-da · /templates/gutter-installation → Danish

- [ ] **Live in da**
- **English page:** [gutter installation invoice template](../templates.md#t170--templatesgutter-installation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [gutter installation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per linear foot by material (aluminium, copper, steel), downspouts per unit, guards, removal of old gutters, fascia repair as found. Sample: 140 ft seamless + 4 downspouts.
- **Don't:** Gutter cleaning (/templates/gutter-cleaning); roofing (/templates/roofing).

### T171-da · /templates/fireplace-installation → Danish

- [ ] **Live in da**
- **English page:** [fireplace installation invoice template](../templates.md#t171--templatesfireplace-installation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [fireplace installation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The unit, the flue liner, hearth and surround, gas line or electrical by a licensed trade, the permit and inspection, commissioning. Sample: a wood stove with liner.
- **Don't:** Chimney cleaning (/templates/chimney-sweep); masonry (/templates/masonry).

### T172-da · /templates/home-energy-audit → Danish

- [ ] **Live in da**
- **English page:** [home energy audit invoice template](../templates.md#t172--templateshome-energy-audit) (planned: write the English page first)
- **Search words:** "fakturaskabelon [home energy audit, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The audit fee by home size, blower door and thermal imaging, the report with recommendations, rebate paperwork (programmes vary: hedge, cite); in the EU the energy certificate (Energieausweis, energielabel) as a local angle. Sample: a full audit + report.
- **Don't:** Insulation work (/templates/insulation); home inspection (/templates/home-inspection).

### T174-da · /templates/parking-lot-striping → Danish

- [ ] **Live in da**
- **English page:** [parking lot striping invoice template](../templates.md#t174--templatesparking-lot-striping) (planned: write the English page first)
- **Search words:** "fakturaskabelon [parking lot striping, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per stall or per linear foot, accessible stalls and signage (ADA in the US: hedge), stencils, arrows, curb painting, night work. Sample: a 60-stall lot restripe.
- **Don't:** Sealcoating (/templates/sealcoating); paving (/templates/asphalt-paving).

## T175–T192 in Danish

[ ] Property, waste and household services · 0/14 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T175-da · /templates/janitorial → Danish

- [ ] **Live in da**
- **English page:** [janitorial invoice template](../templates.md#t175--templatesjanitorial) (planned: write the English page first)
- **Search words:** "fakturaskabelon [janitorial, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Contract cleaning for businesses: the monthly contract price by square footage and frequency, supplies included or billed, extra services (carpets, windows, floor stripping) as lines, the service period. Repeat monthly by duplicating the invoice. Sample: an office, 5 nights a week.
- **Don't:** House cleaning (/templates/cleaning-services); the monthly invoice in general (/templates/monthly-invoice).

### T176-da · /templates/hood-cleaning → Danish

- [ ] **Live in da**
- **English page:** [hood cleaning invoice template](../templates.md#t176--templateshood-cleaning) (planned: write the English page first)
- **Search words:** "fakturaskabelon [hood cleaning, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per hood system by size, ducts and fans, filters exchange, access panels installed, before-and-after photos and the certificate sticker, frequency by cooking type (NFPA 96 in the US: hedge, cite). Sample: a restaurant, 2 hoods.
- **Don't:** Fire protection inspections (/templates/fire-protection); general cleaning (/templates/cleaning-services).

### T177-da · /templates/biohazard-cleanup → Danish

- [ ] **Live in da**
- **English page:** [biohazard cleanup invoice template](../templates.md#t177--templatesbiohazard-cleanup) (planned: write the English page first)
- **Search words:** "fakturaskabelon [biohazard cleanup, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hours by technician, PPE and disposal of regulated waste, odour treatment, materials removed, insurance billing (the claim number, the policyholder's share), discreet descriptions. Sample: an insured cleanup, 2 technicians.
- **Don't:** Mold (/templates/mold-remediation); water damage (/templates/water-damage-restoration).

### T178-da · /templates/laundry-service → Danish

- [ ] **Live in da**
- **English page:** [laundry service invoice template](../templates.md#t178--templateslaundry-service) (planned: write the English page first)
- **Search words:** "fakturaskabelon [laundry service, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per pound or kilo, per item for dry cleaning and linens, pickup and delivery, B2B accounts (salons, Airbnb hosts, gyms) billed monthly. Sample: a host's monthly linens.
- **Don't:** Alterations (/templates/alterations).

### T179-da · /templates/dumpster-rental → Danish

- [ ] **Live in da**
- **English page:** [dumpster rental invoice template](../templates.md#t179--templatesdumpster-rental) (planned: write the English page first)
- **Search words:** "fakturaskabelon [dumpster rental, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): By container size and rental period, tonnage included and overage per ton, prohibited items fees, extra days, the permit for street placement (UK: skip permit). Sample: a 20-yard for 7 days, 1.4 tons over.
- **Don't:** Junk removal (/templates/junk-removal); equipment rental (/templates/equipment-rental).

### T180-da · /templates/portable-toilet-rental → Danish

- [ ] **Live in da**
- **English page:** [portable toilet rental invoice template](../templates.md#t180--templatesportable-toilet-rental) (planned: write the English page first)
- **Search words:** "fakturaskabelon [portable toilet rental, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Units per event or per month for job sites, servicing frequency, handwash stations, delivery and pickup, damage. Sample: a construction site, 2 units, weekly service.
- **Don't:** Septic pumping (/templates/septic-service); party rentals (/templates/party-rentals).

### T183-da · /templates/self-storage → Danish

- [ ] **Live in da**
- **English page:** [self storage invoice template](../templates.md#t183--templatesself-storage) (planned: write the English page first)
- **Search words:** "fakturaskabelon [self storage, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Unit size and monthly rate, the rental period, insurance or protection plan, late fees per the lease (hedge: lien laws vary), a deposit; monthly by duplicating the invoice. Sample: a 10×10 unit for 3 months.
- **Don't:** Rent (/templates/rent); equipment rental (/templates/equipment-rental).

### T184-da · /templates/vacation-rental → Danish

- [ ] **Live in da**
- **English page:** [vacation rental invoice template](../templates.md#t184--templatesvacation-rental) (planned: write the English page first)
- **Search words:** "fakturaskabelon [vacation rental, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hosts billing guests directly (repeat guests, company stays): nights × rate, cleaning fee, deposit, tourist or occupancy tax as its own line (rules vary by city: hedge), the cancellation terms. Sample: 5 nights + cleaning + city tax.
- **Don't:** Long-term rent (/templates/rent); property management fees (/templates/property-management).

### T185-da · /templates/graffiti-removal → Danish

- [ ] **Live in da**
- **English page:** [graffiti removal invoice template](../templates.md#t185--templatesgraffiti-removal) (planned: write the English page first)
- **Search words:** "fakturaskabelon [graffiti removal, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per square foot by surface, the method (chemical, soda blasting, paint-out with colour match), anti-graffiti coating, recurring removal contracts for businesses and councils. Sample: a shopfront + coating.
- **Don't:** Pressure washing (/templates/pressure-washing).

### T187-da · /templates/auctioneer → Danish

- [ ] **Live in da**
- **English page:** [auctioneer invoice template](../templates.md#t187--templatesauctioneer) (planned: write the English page first)
- **Search words:** "fakturaskabelon [auctioneer, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The seller's commission, the buyer's premium (who pays what), lotting and cataloguing fees, advertising, the settlement to the seller after the sale; the licence where required (hedge). Sample: an equipment auction settlement.
- **Don't:** Estate sales (/templates/estate-sale).

### T188-da · /templates/appraisal → Danish

- [ ] **Live in da**
- **English page:** [appraisal invoice template](../templates.md#t188--templatesappraisal) (planned: write the English page first)
- **Search words:** "fakturaskabelon [appraisal, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The appraisal fee by property type and report form, rush fee, travel, the licence number, who ordered it (lender, AMC, private client); the fee must not depend on the value (hedge). Sample: a private single-family appraisal.
- **Don't:** Home inspection (/templates/home-inspection); real estate agents (/templates/real-estate).

### T189-da · /templates/concierge → Danish

- [ ] **Live in da**
- **English page:** [concierge invoice template](../templates.md#t189--templatesconcierge) (planned: write the English page first)
- **Search words:** "fakturaskabelon [concierge, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): A monthly membership or hourly, errands and bookings as lines, purchases passed on at cost (receipts; link the reimbursement invoice), a markup only by agreement. Sample: a monthly retainer + 4 errands.
- **Don't:** Virtual assistants (/templates/virtual-assistant); personal shopping (/templates/personal-shopper).

### T190-da · /templates/personal-shopper → Danish

- [ ] **Live in da**
- **English page:** [personal shopper invoice template](../templates.md#t190--templatespersonal-shopper) (planned: write the English page first)
- **Search words:** "fakturaskabelon [personal shopper, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hourly or per session, purchases on the client's card vs paid by you and rebilled, the wardrobe edit, returns handled. Sample: a 3-hour shopping session + items rebilled.
- **Don't:** Fashion styling for shoots (/templates/stylist); concierge (/templates/concierge).

### T191-da · /templates/house-sitting → Danish

- [ ] **Live in da**
- **English page:** [house sitting invoice template](../templates.md#t191--templateshouse-sitting) (planned: write the English page first)
- **Search words:** "fakturaskabelon [house sitting, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per night or per day, overnight vs drop-in, pets and plants, mail and bins, the key handover; holiday rates. Sample: 10 nights with one dog.
- **Don't:** Pet sitting and dog walking (/templates/pet-sitting); home watch (/templates/home-watch).

## T193–T207 in Danish

[ ] Auto, transport and heavy equipment · 0/14 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T193-da · /templates/window-tinting → Danish

- [ ] **Live in da**
- **English page:** [window tinting invoice template](../templates.md#t193--templateswindow-tinting) (planned: write the English page first)
- **Search words:** "fakturaskabelon [window tinting, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per window or per vehicle by film type (ceramic, carbon), windshield strips, removal of old tint, home and office film per square foot; legal tint limits vary by state and country (hedge). Sample: a sedan, ceramic.
- **Don't:** Auto glass replacement (/templates/auto-glass); detailing (/templates/auto-detailing).

### T194-da · /templates/auto-glass → Danish

- [ ] **Live in da**
- **English page:** [auto glass invoice template](../templates.md#t194--templatesauto-glass) (planned: write the English page first)
- **Search words:** "fakturaskabelon [auto glass, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Windshield replacement or chip repair, the glass part (OEM or aftermarket), moulding and adhesive, ADAS camera calibration, mobile service, insurance claim and deductible. Sample: a windshield with calibration, insured.
- **Don't:** Window tint (/templates/window-tinting); body shop (/templates/auto-body).

### T195-da · /templates/paintless-dent-repair → Danish

- [ ] **Live in da**
- **English page:** [paintless dent repair invoice template](../templates.md#t195--templatespaintless-dent-repair) (planned: write the English page first)
- **Search words:** "fakturaskabelon [paintless dent repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per dent by size and location, hail damage per panel from a dent matrix, R&I of trims, insurance claims (supplements). Sample: a hail claim, 4 panels.
- **Don't:** Body and paint (/templates/auto-body).

### T196-da · /templates/tire-service → Danish

- [ ] **Live in da**
- **English page:** [tire shop invoice template](../templates.md#t196--templatestire-service) (planned: write the English page first)
- **Search words:** "fakturaskabelon [tire shop, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Tyres by size and brand, mounting and balancing per tyre, valve stems, disposal fees (often required by law: hedge), alignment, seasonal changeover and storage (EU). Sample: 4 tyres + alignment + disposal.
- **Don't:** Mechanical repair (/templates/auto-repair).

### T197-da · /templates/car-hauling → Danish

- [ ] **Live in da**
- **English page:** [car hauling invoice template](../templates.md#t197--templatescar-hauling) (planned: write the English page first)
- **Search words:** "fakturaskabelon [car hauling, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per vehicle by distance, open vs enclosed, the bill of lading and inspection, inoperable surcharge, terminal vs door-to-door, the carrier's authority number (US: hedge). Sample: 2 cars, 900 miles, open trailer.
- **Don't:** Towing (/templates/towing); trucking freight (/templates/trucking).

### T198-da · /templates/motorcycle-repair → Danish

- [ ] **Live in da**
- **English page:** [motorcycle repair invoice template](../templates.md#t198--templatesmotorcycle-repair) (planned: write the English page first)
- **Search words:** "fakturaskabelon [motorcycle repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Labor by the hour or by book time, parts, tyres, scheduled service by mileage, storage fees, pickup. Sample: a major service + tyres.
- **Don't:** Car repair (/templates/auto-repair); small engines (/templates/small-engine-repair).

### T199-da · /templates/heavy-equipment-repair → Danish

- [ ] **Live in da**
- **English page:** [heavy equipment repair invoice template](../templates.md#t199--templatesheavy-equipment-repair) (planned: write the English page first)
- **Search words:** "fakturaskabelon [heavy equipment repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Field service: travel time and mileage to the site, labor per hour (shop vs field rate), parts, fluids and filters, the machine's serial number and hour meter, diagnostic time. Sample: an excavator hydraulic repair in the field.
- **Don't:** Small engines (/templates/small-engine-repair); equipment rental (/templates/equipment-rental).

### T200-da · /templates/freight-broker → Danish

- [ ] **Live in da**
- **English page:** [freight broker invoice template](../templates.md#t200--templatesfreight-broker) (planned: write the English page first)
- **Search words:** "fakturaskabelon [freight broker, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The broker billing the shipper: load number, pickup and delivery, the rate confirmation, accessorials (detention, lumper, layover), the proof of delivery; the broker's authority number (US: hedge). Sample: one FTL load with detention.
- **Don't:** The carrier's own invoice (/templates/trucking); dispatch fees (/templates/truck-dispatch).

### T202-da · /templates/flight-instruction → Danish

- [ ] **Live in da**
- **English page:** [flight instruction invoice template](../templates.md#t202--templatesflight-instruction) (planned: write the English page first)
- **Search words:** "fakturaskabelon [flight instruction, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Instruction hours (flight and ground), aircraft rental per Hobbs or tach hour (wet or dry), fuel surcharge, checkride prep, the instructor's certificate number. Sample: 3 lessons, 4.2 flight hours.
- **Don't:** Driving lessons (/templates/driving-instructor).

### T203-da · /templates/valet-parking → Danish

- [ ] **Live in da**
- **English page:** [valet parking invoice template](../templates.md#t203--templatesvalet-parking) (planned: write the English page first)
- **Search words:** "fakturaskabelon [valet parking, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Events: attendants × hours with a minimum, the supervisor, signage and podium, insurance certificate, hosted vs guest-paid, gratuity line. Sample: a wedding, 4 attendants, 6 hours.
- **Don't:** Event venue (/templates/event-venue); security (/templates/security-guard).

### T204-da · /templates/bus-charter → Danish

- [ ] **Live in da**
- **English page:** [bus charter invoice template](../templates.md#t204--templatesbus-charter) (planned: write the English page first)
- **Search words:** "fakturaskabelon [bus charter, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per hour or per day with a minimum, mileage over the allowance, driver hours and overnight costs, tolls and parking, the deposit and cancellation terms. Sample: a day trip, 56-seat coach.
- **Don't:** Limousines and chauffeurs (/templates/limousine-service).

### T205-da · /templates/car-audio-installation → Danish

- [ ] **Live in da**
- **English page:** [car audio installation invoice template](../templates.md#t205--templatescar-audio-installation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [car audio installation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Equipment (head unit, amp, speakers, wiring kits), labor per install, dash kits and harnesses, remote starters, the warranty on labor. Sample: head unit + amp + sub.
- **Don't:** Repair (/templates/auto-repair).

### T206-da · /templates/aircraft-maintenance → Danish

- [ ] **Live in da**
- **English page:** [aircraft maintenance invoice template](../templates.md#t206--templatesaircraft-maintenance) (planned: write the English page first)
- **Search words:** "fakturaskabelon [aircraft maintenance, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Annual or 100-hour inspections, squawks found and fixed, parts with traceability, labor hours, the logbook entry and the mechanic's certificate number (hedge on regulations). Sample: an annual + 3 squawks.
- **Don't:** Flight lessons (/templates/flight-instruction).

### T207-da · /templates/crane-services → Danish

- [ ] **Live in da**
- **English page:** [crane service invoice template](../templates.md#t207--templatescrane-services) (planned: write the English page first)
- **Search words:** "fakturaskabelon [crane service, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per hour with a minimum (portal to portal), the operator and rigger, travel and setup time, permits, lift plans, overtime. Sample: a 4-hour minimum lift with rigger.
- **Don't:** Equipment rental without an operator (/templates/equipment-rental).

## T208–T222 in Danish

[ ] Workshops, repair and industrial trades · 0/14 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T208-da · /templates/machining → Danish

- [ ] **Live in da**
- **English page:** [machining invoice template](../templates.md#t208--templatesmachining) (planned: write the English page first)
- **Search words:** "fakturaskabelon [machining, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per part or per job: setup charge, machine hours, material, finishing and heat treat (outsourced), quantity breaks, the customer PO and drawing revision, inspection reports. Sample: 50 parts with setup.
- **Don't:** Welding (/templates/welding); 3D printing (/templates/3d-printing).

### T209-da · /templates/sandblasting → Danish

- [ ] **Live in da**
- **English page:** [sandblasting invoice template](../templates.md#t209--templatessandblasting) (planned: write the English page first)
- **Search words:** "fakturaskabelon [sandblasting, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per square foot or per hour by media, masking, containment and disposal, mobile vs shop, primer coat after blasting. Sample: a trailer frame, shop job.
- **Don't:** Powder coating (/templates/powder-coating); pressure washing (/templates/pressure-washing).

### T210-da · /templates/powder-coating → Danish

- [ ] **Live in da**
- **English page:** [powder coating invoice template](../templates.md#t210--templatespowder-coating) (planned: write the English page first)
- **Search words:** "fakturaskabelon [powder coating, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per part or per batch, stripping and blasting, colour changes, masking, multi-coat finishes, rush orders. Sample: a set of 4 wheels, two-tone.
- **Don't:** Sandblasting (/templates/sandblasting).

### T211-da · /templates/scaffolding → Danish

- [ ] **Live in da**
- **English page:** [scaffolding invoice template](../templates.md#t211--templatesscaffolding) (planned: write the English page first)
- **Search words:** "fakturaskabelon [scaffolding, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Erect and dismantle as a fixed price, hire per week after the included period, inspections (the inspection record: hedge per country), alterations, adaptations, transport. Sample: a house front, 6 weeks.
- **Don't:** Equipment rental (/templates/equipment-rental); roofing (/templates/roofing).

### T212-da · /templates/millwright → Danish

- [ ] **Live in da**
- **English page:** [millwright invoice template](../templates.md#t212--templatesmillwright) (planned: write the English page first)
- **Search words:** "fakturaskabelon [millwright, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Machinery moving and installation, alignment (laser), shutdown work at overtime rates, crew hours, rigging equipment, per diem on travel jobs. Sample: a conveyor install during a weekend shutdown.
- **Don't:** Heavy equipment repair (/templates/heavy-equipment-repair); crane services (/templates/crane-services).

### T213-da · /templates/concrete-cutting → Danish

- [ ] **Live in da**
- **English page:** [concrete cutting invoice template](../templates.md#t213--templatesconcrete-cutting) (planned: write the English page first)
- **Search words:** "fakturaskabelon [concrete cutting, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per linear foot by depth (wall sawing, flat sawing), core holes per diameter, water and slurry management, a minimum charge, scanning for rebar first. Sample: 3 cores + 20 ft of slab cut.
- **Don't:** Pouring and flatwork (/templates/concrete); demolition (/templates/demolition).

### T214-da · /templates/environmental-consulting → Danish

- [ ] **Live in da**
- **English page:** [environmental consulting invoice template](../templates.md#t214--templatesenvironmental-consulting) (planned: write the English page first)
- **Search words:** "fakturaskabelon [environmental consulting, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Phase I/II site assessments as a fixed fee, sampling and lab costs passed through, field hours, reports, regulator meetings; project numbers for the client's lender. Sample: a Phase I report + 2 samples.
- **Don't:** General consulting (/templates/consulting); asbestos surveys (/templates/asbestos-removal).

### T215-da · /templates/commercial-refrigeration → Danish

- [ ] **Live in da**
- **English page:** [commercial refrigeration invoice template](../templates.md#t215--templatescommercial-refrigeration) (planned: write the English page first)
- **Search words:** "fakturaskabelon [commercial refrigeration, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Service calls for restaurants and shops: emergency rates, refrigerant by the pound (the certification and logs where required: hedge), parts, preventive maintenance contracts. Sample: a walk-in cooler compressor repair, after hours.
- **Don't:** Residential HVAC (/templates/hvac); kitchen equipment repair (/templates/restaurant-equipment-repair).

### T216-da · /templates/restaurant-equipment-repair → Danish

- [ ] **Live in da**
- **English page:** [restaurant equipment repair invoice template](../templates.md#t216--templatesrestaurant-equipment-repair) (planned: write the English page first)
- **Search words:** "fakturaskabelon [restaurant equipment repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Ovens, fryers, dishwashers, ice machines: trip charge, labor per hour, parts, after-hours rates, the asset's model and serial, a maintenance agreement. Sample: a fryer and an ice machine.
- **Don't:** Home appliances (/templates/appliance-repair); refrigeration (/templates/commercial-refrigeration).

### T217-da · /templates/shoe-repair → Danish

- [ ] **Live in da**
- **English page:** [shoe repair invoice template](../templates.md#t217--templatesshoe-repair) (planned: write the English page first)
- **Search words:** "fakturaskabelon [shoe repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per job (heels, soles, stitching, stretching, polishing), boots and bags, the claim ticket number, pickup date and unclaimed-item policy, B2B work for shops. Sample: soles + heels on 2 pairs.
- **Don't:** Alterations (/templates/alterations); leather furniture (/templates/upholstery).

### T218-da · /templates/piano-tuning → Danish

- [ ] **Live in da**
- **English page:** [piano tuning invoice template](../templates.md#t218--templatespiano-tuning) (planned: write the English page first)
- **Search words:** "fakturaskabelon [piano tuning, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Tuning per visit, pitch raise, repairs and regulation per hour, travel zones, schools and venues on contract. Sample: a pitch raise + tuning.
- **Don't:** Lessons (/templates/music-lessons); instrument repair (/templates/instrument-repair).

### T219-da · /templates/instrument-repair → Danish

- [ ] **Live in da**
- **English page:** [instrument repair invoice template](../templates.md#t219--templatesinstrument-repair) (planned: write the English page first)
- **Search words:** "fakturaskabelon [instrument repair, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Setups, fretwork, electronics, brass and woodwind repad, parts, the instrument's make and serial, rush fees. Sample: a guitar setup + refret.
- **Don't:** Piano tuning (/templates/piano-tuning).

### T220-da · /templates/furniture-refinishing → Danish

- [ ] **Live in da**
- **English page:** [furniture refinishing invoice template](../templates.md#t220--templatesfurniture-refinishing) (planned: write the English page first)
- **Search words:** "fakturaskabelon [furniture refinishing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per piece: stripping, repairs, stain and finish, hardware, veneer work, pickup and delivery; deposits on large pieces. Sample: a dining table + 6 chairs.
- **Don't:** Upholstery (/templates/upholstery); new furniture (/templates/custom-furniture).

### T222-da · /templates/knife-sharpening → Danish

- [ ] **Live in da**
- **English page:** [knife sharpening invoice template](../templates.md#t222--templatesknife-sharpening) (planned: write the English page first)
- **Search words:** "fakturaskabelon [knife sharpening, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per blade by type (kitchen, serrated, scissors, tools), restaurant routes on a rotation (knife rental vs sharpening), repairs of tips and chips. Sample: a restaurant's weekly rotation.
- **Don't:** Restaurant equipment (/templates/restaurant-equipment-repair).

## T223–T237 in Danish

[ ] Events, food, travel and entertainment · 0/15 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T223-da · /templates/balloon-decor → Danish

- [ ] **Live in da**
- **English page:** [balloon decor invoice template](../templates.md#t223--templatesballoon-decor) (planned: write the English page first)
- **Search words:** "fakturaskabelon [balloon decor, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per piece (garland per foot, arches, columns), setup and teardown time, delivery, venue restrictions, the deposit on booking. Sample: a 20 ft garland + 2 columns.
- **Don't:** Event decor in general (/templates/event-decor); party rentals (/templates/party-rentals).

### T224-da · /templates/face-painting → Danish

- [ ] **Live in da**
- **English page:** [face painting invoice template](../templates.md#t224--templatesface-painting) (planned: write the English page first)
- **Search words:** "fakturaskabelon [face painting, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per hour with a minimum (faces per hour as a guide), travel, glitter tattoos as add-on, public events vs private parties, the deposit. Sample: a 2-hour birthday.
- **Don't:** Henna (/templates/henna); entertainers (/templates/entertainer).

### T225-da · /templates/entertainer → Danish

- [ ] **Live in da**
- **English page:** [entertainer invoice template](../templates.md#t225--templatesentertainer) (planned: write the English page first)
- **Search words:** "fakturaskabelon [entertainer, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per show or per hour, travel, sound equipment, the performance agreement (date, length, audience), the deposit and cancellation. Sample: a corporate magic show.
- **Don't:** DJs (/templates/dj); musicians (/templates/musician).

### T226-da · /templates/audio-visual → Danish

- [ ] **Live in da**
- **English page:** [audio visual invoice template](../templates.md#t226--templatesaudio-visual) (planned: write the English page first)
- **Search words:** "fakturaskabelon [audio visual, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Event AV: equipment by day (projectors, screens, mics, LED walls), technicians by hour, setup and strike, labor overtime, the venue's in-house AV fee. Sample: a 1-day conference.
- **Don't:** Home theater installs (/templates/home-theater-installation); DJ (/templates/dj).

### T227-da · /templates/calligraphy → Danish

- [ ] **Live in da**
- **English page:** [calligraphy invoice template](../templates.md#t227--templatescalligraphy) (planned: write the English page first)
- **Search words:** "fakturaskabelon [calligraphy, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per envelope or per piece, place cards, signage, live event calligraphy per hour, proof rounds, rush fees, client-supplied materials. Sample: 120 envelopes + 8 signs.
- **Don't:** Wedding invitations (/templates/wedding-invitations); illustration (/templates/illustration).

### T228-da · /templates/wedding-invitations → Danish

- [ ] **Live in da**
- **English page:** [wedding invitation invoice template](../templates.md#t228--templateswedding-invitations) (planned: write the English page first)
- **Search words:** "fakturaskabelon [wedding invitation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Design fee, printing per piece by method (digital, letterpress, foil), envelopes, proofs, rush, postage; the deposit on ordering. Sample: 100 invitations + RSVP cards.
- **Don't:** Graphic design (/templates/freelance-design); printing (/templates/print-shop).

### T229-da · /templates/henna → Danish

- [ ] **Live in da**
- **English page:** [henna invoice template](../templates.md#t229--templateshenna) (planned: write the English page first)
- **Search words:** "fakturaskabelon [henna, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Bridal henna per hands and feet, guests per hour, travel, aftercare, the deposit. Sample: bridal + 2 hours of guests.
- **Don't:** Face painting (/templates/face-painting); tattoos (/templates/tattoo).

### T230-da · /templates/event-decor → Danish

- [ ] **Live in da**
- **English page:** [event decor invoice template](../templates.md#t230--templatesevent-decor) (planned: write the English page first)
- **Search words:** "fakturaskabelon [event decor, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Design fee, rentals from your stock (linens, centrepieces, backdrops) per item, florals bought in, setup and teardown, damage and loss. Sample: a wedding reception for 120.
- **Don't:** Event planning (/templates/event-planning); balloons (/templates/balloon-decor); florists (/templates/florist).

### T231-da · /templates/food-truck → Danish

- [ ] **Live in da**
- **English page:** [food truck invoice template](../templates.md#t231--templatesfood-truck) (planned: write the English page first)
- **Search words:** "fakturaskabelon [food truck, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Private events: a guaranteed minimum, per guest or per item menus, travel, service hours, the permit at the venue (hedge), gratuity. Sample: a company lunch, 80 guests.
- **Don't:** Full-service catering (/templates/catering).

### T232-da · /templates/cooking-classes → Danish

- [ ] **Live in da**
- **English page:** [cooking class invoice template](../templates.md#t232--templatescooking-classes) (planned: write the English page first)
- **Search words:** "fakturaskabelon [cooking class, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per person or per group, ingredients included, private and corporate team-building classes, the venue, cancellation. Sample: a corporate class for 12.
- **Don't:** Private chef dinners (/templates/personal-chef).

### T233-da · /templates/meal-prep → Danish

- [ ] **Live in da**
- **English page:** [meal prep invoice template](../templates.md#t233--templatesmeal-prep) (planned: write the English page first)
- **Search words:** "fakturaskabelon [meal prep, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Weekly plans by meals, ingredients at cost or included, containers, delivery, dietary plans; weekly by duplicating the invoice. Sample: 10 meals a week for a month.
- **Don't:** Private chef (/templates/personal-chef); catering (/templates/catering).

### T234-da · /templates/meat-processing → Danish

- [ ] **Live in da**
- **English page:** [meat processing invoice template](../templates.md#t234--templatesmeat-processing) (planned: write the English page first)
- **Search words:** "fakturaskabelon [meat processing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per pound hanging weight, kill fee, cut and wrap, sausage and jerky per pound, smoking, the animal's tag number; game vs livestock rules (hedge). Sample: a deer with 10 lb of sausage.
- **Don't:** Farm sales (/templates/farm).

### T235-da · /templates/referee → Danish

- [ ] **Live in da**
- **English page:** [referee invoice template](../templates.md#t235--templatesreferee) (planned: write the English page first)
- **Search words:** "fakturaskabelon [referee, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per game by level, mileage, tournaments per day, the assigner's fee, the league or school's vendor details. Sample: 6 youth games in a weekend.
- **Don't:** Coaching (/templates/sports-coaching).

### T236-da · /templates/tour-guide → Danish

- [ ] **Live in da**
- **English page:** [tour guide invoice template](../templates.md#t236--templatestour-guide) (planned: write the English page first)
- **Search words:** "fakturaskabelon [tour guide, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per tour or per day, group size tiers, entrance fees passed on, transport, the guide's licence where required (hedge), deposits from agencies. Sample: a full-day private tour for 6.
- **Don't:** Travel agency fees (/templates/travel-agent).

### T237-da · /templates/travel-agent → Danish

- [ ] **Live in da**
- **English page:** [travel agent invoice template](../templates.md#t237--templatestravel-agent) (planned: write the English page first)
- **Search words:** "fakturaskabelon [travel agent, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Planning fees, bookings passed on at cost vs commission from suppliers, service fees per ticket, deposits and final payment dates; seller of travel rules where they exist (hedge). Sample: a planning fee + a booked trip.
- **Don't:** Tour guiding (/templates/tour-guide).

## T238–T252 in Danish

[ ] Professional services II · 0/12 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T238-da · /templates/accounting → Danish

- [ ] **Live in da**
- **English page:** [accounting invoice template](../templates.md#t238--templatesaccounting) (planned: write the English page first)
- **Search words:** "fakturaskabelon [accounting, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Accountants and CPA firms: year-end accounts, tax returns, advisory by the hour or fixed fee, monthly packages, engagement letter reference, out-of-scope work billed apart. Sample: a year-end package + 3 advisory hours.
- **Don't:** Bookkeeping (/templates/bookkeeping); tax preparation (/templates/tax-preparation).

### T239-da · /templates/financial-advisor → Danish

- [ ] **Live in da**
- **English page:** [financial advisor invoice template](../templates.md#t239--templatesfinancial-advisor) (planned: write the English page first)
- **Search words:** "fakturaskabelon [financial advisor, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Fee-only planners: a flat planning fee, hourly, or a retainer; the advisory fee as % of assets billed quarterly (often deducted from the account: say so); registration disclosures (hedge). Sample: a financial plan + quarterly fee.
- **Don't:** Accounting (/templates/accounting); consulting (/templates/consulting).

### T240-da · /templates/recruitment → Danish

- [ ] **Live in da**
- **English page:** [recruitment invoice template](../templates.md#t240--templatesrecruitment) (planned: write the English page first)
- **Search words:** "fakturaskabelon [recruitment, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Placement fees as % of first-year salary, retained search in stages, the guarantee or rebate period, the candidate and start date, VAT on fees. Sample: a 20% placement on a €60,000 role.
- **Don't:** Temp staffing (/templates/staffing-agency).

### T241-da · /templates/staffing-agency → Danish

- [ ] **Live in da**
- **English page:** [staffing agency invoice template](../templates.md#t241--templatesstaffing-agency) (planned: write the English page first)
- **Search words:** "fakturaskabelon [staffing agency, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Temp workers billed weekly: hours per worker from approved timesheets × bill rate, overtime rates, the markup inside the bill rate, the PO, temp-to-hire conversion fees. Sample: a week of 3 temps.
- **Don't:** Permanent placement (/templates/recruitment); security staff (/templates/security-guard).

### T242-da · /templates/grant-writing → Danish

- [ ] **Live in da**
- **English page:** [grant writing invoice template](../templates.md#t242--templatesgrant-writing) (planned: write the English page first)
- **Search words:** "fakturaskabelon [grant writing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per proposal or hourly, research phase, budget preparation, rounds of edits; professional standards generally discourage commission on the award (hedge, cite the Grant Professionals Association). Sample: one federal proposal, fixed fee.
- **Don't:** Copywriting (/templates/copywriting); technical writing (/templates/technical-writing).

### T243-da · /templates/resume-writing → Danish

- [ ] **Live in da**
- **English page:** [resume writing invoice template](../templates.md#t243--templatesresume-writing) (planned: write the English page first)
- **Search words:** "fakturaskabelon [resume writing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Packages (CV, cover letter, LinkedIn), per level (entry, executive), rush, revisions included. Sample: an executive package.
- **Don't:** Copywriting (/templates/copywriting); coaching (/templates/life-coaching).

### T244-da · /templates/technical-writing → Danish

- [ ] **Live in da**
- **English page:** [technical writing invoice template](../templates.md#t244--templatestechnical-writing) (planned: write the English page first)
- **Search words:** "fakturaskabelon [technical writing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hourly or per deliverable (manuals, API docs, SOPs), research and SME interviews, revision cycles, tools and licences. Sample: a user manual by milestone.
- **Don't:** Marketing copy (/templates/copywriting); proofreading (/templates/proofreading).

### T245-da · /templates/transcription → Danish

- [ ] **Live in da**
- **English page:** [transcription invoice template](../templates.md#t245--templatestranscription) (planned: write the English page first)
- **Search words:** "fakturaskabelon [transcription, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per audio minute by turnaround and quality (clean vs verbatim), speakers, timestamps, difficult audio surcharge, legal and medical specialisms. Sample: 140 audio minutes, verbatim.
- **Don't:** Court reporting (/templates/court-reporter); translation (/templates/translation).

### T247-da · /templates/interpreter → Danish

- [ ] **Live in da**
- **English page:** [interpreter invoice template](../templates.md#t247--templatesinterpreter) (planned: write the English page first)
- **Search words:** "fakturaskabelon [interpreter, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per hour with a 2-hour minimum or half/full day, travel time, cancellation fees, conference vs court vs medical settings. Sample: a half-day medical appointment + travel.
- **Don't:** Written translation (/templates/translation).

### T249-da · /templates/mediation → Danish

- [ ] **Live in da**
- **English page:** [mediation invoice template](../templates.md#t249--templatesmediation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [mediation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per session or per hour, split between the parties (who pays what share), prep time, the agreement drafting, cancellation. Sample: a full-day mediation split 50/50.
- **Don't:** Attorneys (/templates/attorney).

### T250-da · /templates/expert-witness → Danish

- [ ] **Live in da**
- **English page:** [expert witness invoice template](../templates.md#t250--templatesexpert-witness) (planned: write the English page first)
- **Search words:** "fakturaskabelon [expert witness, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The retainer, review hours, report writing, deposition and trial time at different rates, travel, the case caption. Sample: a retainer drawdown + 10 review hours.
- **Don't:** Consulting (/templates/consulting).

### T252-da · /templates/engineering → Danish

- [ ] **Live in da**
- **English page:** [engineering invoice template](../templates.md#t252--templatesengineering) (planned: write the English page first)
- **Search words:** "fakturaskabelon [engineering, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Consulting engineers: inspections and calculations as fixed fees, hourly design work, site visits, stamped drawings, reimbursables, project numbers. Sample: a structural inspection + beam calculation.
- **Don't:** Architects (/templates/architect); land surveying (/templates/land-surveying).

## T253–T262 in Danish

[ ] Digital and tech services · 0/10 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T253-da · /templates/cybersecurity → Danish

- [ ] **Live in da**
- **English page:** [cybersecurity invoice template](../templates.md#t253--templatescybersecurity) (planned: write the English page first)
- **Search words:** "fakturaskabelon [cybersecurity, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Fixed-fee assessments (pen test, audit) by scope, retainers for incident response, hours, the report as a deliverable, confidentiality in the descriptions. Sample: an external pen test + retest.
- **Don't:** IT support (/templates/it-services).

### T254-da · /templates/data-entry → Danish

- [ ] **Live in da**
- **English page:** [data entry invoice template](../templates.md#t254--templatesdata-entry) (planned: write the English page first)
- **Search words:** "fakturaskabelon [data entry, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per record, per page or per hour, accuracy checks, file formats delivered, rush work, data protection note. Sample: 4,000 records at a per-record rate.
- **Don't:** Virtual assistants (/templates/virtual-assistant); data analysis (/templates/data-analysis).

### T255-da · /templates/ppc-management → Danish

- [ ] **Live in da**
- **English page:** [ppc management invoice template](../templates.md#t255--templatesppc-management) (planned: write the English page first)
- **Search words:** "fakturaskabelon [ppc management, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): A management fee (flat, or % of ad spend with a minimum), setup fee, the ad spend billed by the platform or passed through, reporting period. Sample: a month at 12% of $8,000 spend.
- **Don't:** SEO (/templates/seo-services); social media management (/templates/social-media-management).

### T256-da · /templates/web-hosting → Danish

- [ ] **Live in da**
- **English page:** [web hosting invoice template](../templates.md#t256--templatesweb-hosting) (planned: write the English page first)
- **Search words:** "fakturaskabelon [web hosting, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hosting plans per month or year, domains, SSL, backups, care plans with included hours, the service period; annual renewals by duplicating last year's invoice. Sample: a yearly plan for 3 sites.
- **Don't:** Building websites (/templates/web-development); retainers (/templates/web-development-retainer-invoice).

### T257-da · /templates/game-development → Danish

- [ ] **Live in da**
- **English page:** [game development invoice template](../templates.md#t257--templatesgame-development) (planned: write the English page first)
- **Search words:** "fakturaskabelon [game development, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Milestones (prototype, vertical slice, alpha), art assets per piece, hourly contract work, licences and engines, publisher advances. Sample: a milestone + 12 asset pieces.
- **Don't:** Apps (/templates/app-development); illustration (/templates/illustration).

### T258-da · /templates/animation → Danish

- [ ] **Live in da**
- **English page:** [animation invoice template](../templates.md#t258--templatesanimation) (planned: write the English page first)
- **Search words:** "fakturaskabelon [animation, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per second of finished animation or per project, storyboards and animatics, revision rounds, voice and music licences passed through, usage rights. Sample: a 60-second explainer.
- **Don't:** Video editing (/templates/video-editing); illustration (/templates/illustration).

### T259-da · /templates/3d-rendering → Danish

- [ ] **Live in da**
- **English page:** [3d rendering invoice template](../templates.md#t259--templates3d-rendering) (planned: write the English page first)
- **Search words:** "fakturaskabelon [3d rendering, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per image by view and resolution, animations per second, modelling from plans, revision rounds, rush. Sample: 4 exterior + 2 interior renders.
- **Don't:** 3D printing (/templates/3d-printing); architects (/templates/architect).

### T260-da · /templates/photo-retouching → Danish

- [ ] **Live in da**
- **English page:** [photo retouching invoice template](../templates.md#t260--templatesphoto-retouching) (planned: write the English page first)
- **Search words:** "fakturaskabelon [photo retouching, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per image by level (basic, high-end), batch pricing, culling, rush, the photographer or brand as the client. Sample: 40 basic + 6 high-end edits.
- **Don't:** Photography sessions (/templates/photography).

### T261-da · /templates/livestream-production → Danish

- [ ] **Live in da**
- **English page:** [livestream production invoice template](../templates.md#t261--templateslivestream-production) (planned: write the English page first)
- **Search words:** "fakturaskabelon [livestream production, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per event: crew and cameras, the streaming platform, graphics, rehearsal, internet backup, the recording delivered after. Sample: a 3-camera church or conference stream.
- **Don't:** Video production (/templates/videography); event AV (/templates/audio-visual).

### T262-da · /templates/virtual-tours → Danish

- [ ] **Live in da**
- **English page:** [virtual tour invoice template](../templates.md#t262--templatesvirtual-tours) (planned: write the English page first)
- **Search words:** "fakturaskabelon [virtual tour, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per property by square footage, hosting per month or year, floor plans, extra photos, travel. Sample: a 2,500 sq ft listing + hosting.
- **Don't:** Real estate photography in general (/templates/photography); drones (/templates/drone-services).

## T263–T274 in Danish

[ ] Creative, fashion and crafts · 0/12 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T263-da · /templates/film-production → Danish

- [ ] **Live in da**
- **English page:** [film production invoice template](../templates.md#t263--templatesfilm-production) (planned: write the English page first)
- **Search words:** "fakturaskabelon [film production, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Production companies and crews: pre-production, shoot days by crew role, equipment packages, post-production, expenses and per diems, the production's PO and job number. Sample: a 2-day commercial shoot.
- **Don't:** Small video jobs (/templates/videography); editing only (/templates/video-editing).

### T264-da · /templates/actor → Danish

- [ ] **Live in da**
- **English page:** [actor invoice template](../templates.md#t264--templatesactor) (planned: write the English page first)
- **Search words:** "fakturaskabelon [actor, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Self-employed actors: day rate or session fee, usage and buyout, fittings and rehearsals, the agent's commission (who invoices whom), expenses. Sample: a 2-day commercial with a buyout.
- **Don't:** Voice-over (/templates/voice-over); modelling (/templates/model).

### T265-da · /templates/model → Danish

- [ ] **Live in da**
- **English page:** [model invoice template](../templates.md#t265--templatesmodel) (planned: write the English page first)
- **Search words:** "fakturaskabelon [model, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Day or half-day rate, usage rights by media and period, overtime, fittings, travel, the agency's commission and VAT. Sample: a half-day e-commerce shoot.
- **Don't:** Acting (/templates/actor); stylists (/templates/stylist).

### T266-da · /templates/fashion-design → Danish

- [ ] **Live in da**
- **English page:** [fashion design invoice template](../templates.md#t266--templatesfashion-design) (planned: write the English page first)
- **Search words:** "fakturaskabelon [fashion design, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Design fees, pattern making, samples, production per unit with quantity breaks, fabric deposits, tech packs. Sample: a design + 3 samples + 50 units.
- **Don't:** Alterations (/templates/alterations); embroidery (/templates/embroidery).

### T267-da · /templates/stylist → Danish

- [ ] **Live in da**
- **English page:** [stylist invoice template](../templates.md#t267--templatesstylist) (planned: write the English page first)
- **Search words:** "fakturaskabelon [stylist, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Shoots and clients: day rate, prep and shopping days, the wardrobe budget passed on with receipts, returns, kit fee. Sample: a 1-day editorial + a prep day.
- **Don't:** Hair styling (/templates/hair-salon); personal shopping (/templates/personal-shopper).

### T268-da · /templates/muralist → Danish

- [ ] **Live in da**
- **English page:** [muralist invoice template](../templates.md#t268--templatesmuralist) (planned: write the English page first)
- **Search words:** "fakturaskabelon [muralist, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per square foot or a project fee, the design fee and sketch rounds, materials and lifts, anti-graffiti coat, deposit and stage payments. Sample: a 300 sq ft exterior mural.
- **Don't:** Commissions on canvas (/templates/art-commission); house painting (/templates/painting).

### T269-da · /templates/pottery → Danish

- [ ] **Live in da**
- **English page:** [pottery invoice template](../templates.md#t269--templatespottery) (planned: write the English page first)
- **Search words:** "fakturaskabelon [pottery, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Wholesale orders to shops and restaurants (minimums, per-piece prices, lead times), custom commissions, classes, shipping and breakage terms. Sample: a restaurant order of 60 plates.
- **Don't:** Selling goods in general (/templates/sales-invoice).

### T270-da · /templates/jewelry-making → Danish

- [ ] **Live in da**
- **English page:** [jewelry making invoice template](../templates.md#t270--templatesjewelry-making) (planned: write the English page first)
- **Search words:** "fakturaskabelon [jewelry making, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Custom pieces: design fee, metal by weight at the day's price, stones with certificates, labour, a deposit for materials, wholesale to shops. Sample: a custom ring with a client's stone.
- **Don't:** Repairs (/templates/jewelry-repair).

### T271-da · /templates/picture-framing → Danish

- [ ] **Live in da**
- **English page:** [picture framing invoice template](../templates.md#t271--templatespicture-framing) (planned: write the English page first)
- **Search words:** "fakturaskabelon [picture framing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Moulding per foot, mats, glazing (standard, UV, museum), mounting, hardware, art hanging, corporate orders. Sample: 3 pieces with museum glass.
- **Don't:** Art commissions (/templates/art-commission).

### T272-da · /templates/crafts → Danish

- [ ] **Live in da**
- **English page:** [craft invoice template](../templates.md#t272--templatescrafts) (planned: write the English page first)
- **Search words:** "fakturaskabelon [craft, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Makers selling to shops, markets and custom clients: per item, wholesale vs retail price, custom orders with deposits, shipping, sales tax or VAT on goods. Sample: a wholesale order to a gift shop.
- **Don't:** Goods in general (/templates/sales-invoice); pottery (/templates/pottery).

### T273-da · /templates/studio-rental → Danish

- [ ] **Live in da**
- **English page:** [studio rental invoice template](../templates.md#t273--templatesstudio-rental) (planned: write the English page first)
- **Search words:** "fakturaskabelon [studio rental, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per hour with a minimum, equipment add-ons (lights, backdrops), overtime, cleaning fee, the damage deposit. Sample: a 4-hour shoot with lighting.
- **Don't:** Recording studios (/templates/recording-studio); event venues (/templates/event-venue).

### T274-da · /templates/stained-glass → Danish

- [ ] **Live in da**
- **English page:** [stained glass invoice template](../templates.md#t274--templatesstained-glass) (planned: write the English page first)
- **Search words:** "fakturaskabelon [stained glass, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Commissions per square foot, design drawings, restoration (releading) of old windows, installation and protective glazing, deposits. Sample: a restored church panel.
- **Don't:** Window glass (/templates/glazier).

## T275–T289 in Danish

[ ] Health and wellness II · 0/15 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T275-da · /templates/acupuncture → Danish

- [ ] **Live in da**
- **English page:** [acupuncture invoice template](../templates.md#t275--templatesacupuncture) (planned: write the English page first)
- **Search words:** "fakturaskabelon [acupuncture, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per session (initial vs follow-up), packages, herbs as products, the licence number; for insurance reimbursement clients often need a superbill (link /templates/therapy). Sample: an initial + 3 follow-ups.
- **Don't:** The superbill in depth (/templates/therapy); massage (/templates/massage-therapy).

### T276-da · /templates/chiropractic → Danish

- [ ] **Live in da**
- **English page:** [chiropractic invoice template](../templates.md#t276--templateschiropractic) (planned: write the English page first)
- **Search words:** "fakturaskabelon [chiropractic, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Cash-pay visits: exams, adjustments, X-rays, packages and memberships, the provider's licence; insurance codes only on a superbill (hedge). Sample: an exam + X-ray + 2 adjustments.
- **Don't:** The superbill (/templates/therapy); physical therapy (/templates/physiotherapy).

### T277-da · /templates/physiotherapy → Danish

- [ ] **Live in da**
- **English page:** [physical therapy invoice template](../templates.md#t277--templatesphysiotherapy) (planned: write the English page first)
- **Search words:** "fakturaskabelon [physical therapy, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Private practice: assessment and treatment sessions, home visits, packages, the therapist's registration; insurance or health-fund billing details vary by country (hedge). Sample: assessment + 4 sessions.
- **Don't:** The superbill (/templates/therapy); occupational therapy (/templates/occupational-therapy).

### T278-da · /templates/speech-therapy → Danish

- [ ] **Live in da**
- **English page:** [speech therapy invoice template](../templates.md#t278--templatesspeech-therapy) (planned: write the English page first)
- **Search words:** "fakturaskabelon [speech therapy, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Private clients and schools: sessions, evaluations and reports, contract hours for schools, teletherapy, cancellations. Sample: an evaluation + 8 sessions.
- **Don't:** The superbill (/templates/therapy).

### T279-da · /templates/occupational-therapy → Danish

- [ ] **Live in da**
- **English page:** [occupational therapy invoice template](../templates.md#t279--templatesoccupational-therapy) (planned: write the English page first)
- **Search words:** "fakturaskabelon [occupational therapy, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Assessments, home or school visits, equipment recommendations, reports for funders, mileage. Sample: a home assessment + report.
- **Don't:** Physiotherapy (/templates/physiotherapy).

### T280-da · /templates/reiki → Danish

- [ ] **Live in da**
- **English page:** [reiki invoice template](../templates.md#t280--templatesreiki) (planned: write the English page first)
- **Search words:** "fakturaskabelon [reiki, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Sessions, distance sessions, packages, classes and attunements; wording without health claims. Sample: 3 sessions + a level 1 class.
- **Don't:** Massage (/templates/massage-therapy); coaching (/templates/life-coaching).

### T281-da · /templates/spray-tanning → Danish

- [ ] **Live in da**
- **English page:** [spray tan invoice template](../templates.md#t281--templatesspray-tanning) (planned: write the English page first)
- **Search words:** "fakturaskabelon [spray tan, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per session, mobile fee, bridal parties, packages, the patch-test note. Sample: a bridal party of 6, mobile.
- **Don't:** Skin care (/templates/esthetician).

### T282-da · /templates/microblading → Danish

- [ ] **Live in da**
- **English page:** [microblading invoice template](../templates.md#t282--templatesmicroblading) (planned: write the English page first)
- **Search words:** "fakturaskabelon [microblading, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The procedure, the touch-up included or later, the deposit to book, consent forms, licensing (hedge per state or country). Sample: microblading + a 6-week touch-up.
- **Don't:** Lashes (/templates/lash-extensions); makeup (/templates/makeup-artist).

### T283-da · /templates/hair-braiding → Danish

- [ ] **Live in da**
- **English page:** [hair braiding invoice template](../templates.md#t283--templateshair-braiding) (planned: write the English page first)
- **Search words:** "fakturaskabelon [hair braiding, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per style by length and size, hair included or brought, take-down, the booking deposit, late and no-show policy. Sample: medium knotless + hair.
- **Don't:** Salon services (/templates/hair-salon).

### T284-da · /templates/locum → Danish

- [ ] **Live in da**
- **English page:** [locum invoice template](../templates.md#t284--templateslocum) (planned: write the English page first)
- **Search words:** "fakturaskabelon [locum, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Self-employed doctors, pharmacists or vets covering shifts: sessions or hours by date, the practice, travel, the registration number; pension and tax notes (UK: hedge, cite NHS guidance). Sample: 6 sessions in a month.
- **Don't:** Nursing (/templates/nursing).

### T285-da · /templates/nursing → Danish

- [ ] **Live in da**
- **English page:** [nursing invoice template](../templates.md#t285--templatesnursing) (planned: write the English page first)
- **Search words:** "fakturaskabelon [nursing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Independent and agency nurses billing per shift or hour, the patient or facility, mileage, the licence number; private duty vs facility contracts. Sample: 4 private-duty shifts.
- **Don't:** Home care (/templates/caregiving); locums (/templates/locum).

### T286-da · /templates/midwife → Danish

- [ ] **Live in da**
- **English page:** [midwife invoice template](../templates.md#t286--templatesmidwife) (planned: write the English page first)
- **Search words:** "fakturaskabelon [midwife, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): A global fee for prenatal, birth and postnatal care in stages, birth supplies, lab fees passed on, the licence; health-insurance billing differs by country (hedge). Sample: a home-birth package in 3 payments.
- **Don't:** Doulas (/templates/doula).

### T287-da · /templates/lactation-consultant → Danish

- [ ] **Live in da**
- **English page:** [lactation consultant invoice template](../templates.md#t287--templateslactation-consultant) (planned: write the English page first)
- **Search words:** "fakturaskabelon [lactation consultant, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Home or virtual consults, follow-ups, pump rentals, the certification; a superbill for insurance where it applies (link /templates/therapy). Sample: a home visit + a virtual follow-up.
- **Don't:** Doulas (/templates/doula).

### T288-da · /templates/sleep-consultant → Danish

- [ ] **Live in da**
- **English page:** [sleep consultant invoice template](../templates.md#t288--templatessleep-consultant) (planned: write the English page first)
- **Search words:** "fakturaskabelon [sleep consultant, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Packages (plan + 2 weeks of support), virtual or in-home, follow-up calls, extra weeks. Sample: a 2-week package.
- **Don't:** Coaching (/templates/life-coaching).

### T289-da · /templates/hypnotherapy → Danish

- [ ] **Live in da**
- **English page:** [hypnotherapy invoice template](../templates.md#t289--templateshypnotherapy) (planned: write the English page first)
- **Search words:** "fakturaskabelon [hypnotherapy, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Sessions, programmes (smoking, weight) as packages, recordings, cancellations; no medical claims. Sample: a 4-session programme.
- **Don't:** Counselling (/templates/therapy).

## T290–T301 in Danish

[ ] Education and childcare · 0/11 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T290-da · /templates/daycare → Danish

- [ ] **Live in da**
- **English page:** [daycare invoice template](../templates.md#t290--templatesdaycare) (planned: write the English page first)
- **Search words:** "fakturaskabelon [daycare, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Weekly or monthly tuition, registration fee, late pickup fees, meals, holidays and closures, the provider's licence and tax ID for the parents' tax credit or childcare subsidy (hedge per country). Sample: a month for 2 children.
- **Don't:** Babysitting and nannies (/templates/babysitting).

### T291-da · /templates/after-school-program → Danish

- [ ] **Live in da**
- **English page:** [after school program invoice template](../templates.md#t291--templatesafter-school-program) (planned: write the English page first)
- **Search words:** "fakturaskabelon [after school program, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per term or month, days per week, pickup from school, activities, late fees, sibling discount. Sample: a term, 3 days a week.
- **Don't:** Daycare (/templates/daycare); tutoring (/templates/tutoring).

### T292-da · /templates/summer-camp → Danish

- [ ] **Live in da**
- **English page:** [summer camp invoice template](../templates.md#t292--templatessummer-camp) (planned: write the English page first)
- **Search words:** "fakturaskabelon [summer camp, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per week per child, deposit on registration, extended care, trips, the refund policy, sibling discounts. Sample: 3 weeks for 2 children.
- **Don't:** After-school care (/templates/after-school-program).

### T293-da · /templates/language-lessons → Danish

- [ ] **Live in da**
- **English page:** [language lessons invoice template](../templates.md#t293--templateslanguage-lessons) (planned: write the English page first)
- **Search words:** "fakturaskabelon [language lessons, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per lesson or package, online vs in person, group classes, exam preparation, materials, company language training. Sample: 10 lessons + a business course.
- **Don't:** Tutoring in school subjects (/templates/tutoring); translation (/templates/translation).

### T294-da · /templates/art-lessons → Danish

- [ ] **Live in da**
- **English page:** [art lessons invoice template](../templates.md#t294--templatesart-lessons) (planned: write the English page first)
- **Search words:** "fakturaskabelon [art lessons, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per class or term, materials fee, private lessons, workshops and parties. Sample: a 6-week term + materials.
- **Don't:** Music lessons (/templates/music-lessons).

### T295-da · /templates/corporate-training → Danish

- [ ] **Live in da**
- **English page:** [corporate training invoice template](../templates.md#t295--templatescorporate-training) (planned: write the English page first)
- **Search words:** "fakturaskabelon [corporate training, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per day or per participant, design and preparation, materials and certificates, travel, online vs on site, the client's PO. Sample: a 2-day workshop for 15.
- **Don't:** Consulting (/templates/consulting); public speaking (/templates/public-speaking).

### T296-da · /templates/public-speaking → Danish

- [ ] **Live in da**
- **English page:** [speaker invoice template](../templates.md#t296--templatespublic-speaking) (planned: write the English page first)
- **Search words:** "fakturaskabelon [speaker, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The speaking fee, travel and accommodation (or a flat travel fee), book sales, recording rights, the deposit and balance; speakers' bureau commission. Sample: a keynote + travel.
- **Don't:** Training workshops (/templates/corporate-training).

### T297-da · /templates/horse-riding-lessons → Danish

- [ ] **Live in da**
- **English page:** [riding lessons invoice template](../templates.md#t297--templateshorse-riding-lessons) (planned: write the English page first)
- **Search words:** "fakturaskabelon [riding lessons, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per lesson (private, group), packages, horse use vs own horse, arena fees, shows and coaching at events. Sample: 8 lessons, school horse.
- **Don't:** Boarding (/templates/horse-boarding).

### T298-da · /templates/martial-arts → Danish

- [ ] **Live in da**
- **English page:** [martial arts invoice template](../templates.md#t298--templatesmartial-arts) (planned: write the English page first)
- **Search words:** "fakturaskabelon [martial arts, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Memberships per month, belt test fees, uniforms and gear, private lessons, family plans; monthly by duplicating the invoice. Sample: a family plan + a belt test.
- **Don't:** Personal training (/templates/personal-training).

### T300-da · /templates/cpr-training → Danish

- [ ] **Live in da**
- **English page:** [cpr training invoice template](../templates.md#t300--templatescpr-training) (planned: write the English page first)
- **Search words:** "fakturaskabelon [cpr training, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per participant with a class minimum, certification cards and the issuing body's fees, on-site group classes, equipment. Sample: a workplace class for 12.
- **Don't:** Corporate training (/templates/corporate-training).

### T301-da · /templates/music-therapy → Danish

- [ ] **Live in da**
- **English page:** [music therapy invoice template](../templates.md#t301--templatesmusic-therapy) (planned: write the English page first)
- **Search words:** "fakturaskabelon [music therapy, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Sessions (individual, group), facility contracts per hour, assessments and reports, the credential (MT-BC in the US: hedge), funding or insurance notes. Sample: a care home's monthly group sessions.
- **Don't:** Music lessons (/templates/music-lessons); counselling (/templates/therapy).

## T302–T313 in Danish

[ ] Animals, farms and outdoors · 0/12 live in da

- **For every template page:** A sample invoice in the local currency and number format with the local VAT line (or the small-business note), local trade words, prices and habits of that market; the local hub and generator links.

### T302-da · /templates/pet-boarding → Danish

- [ ] **Live in da**
- **English page:** [pet boarding invoice template](../templates.md#t302--templatespet-boarding) (planned: write the English page first)
- **Search words:** "fakturaskabelon [pet boarding, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per night by size, holiday surcharges, multiple pets, daycare days, bathing on checkout, medications, vaccination requirements in the terms. Sample: 6 nights for 2 dogs over a holiday.
- **Don't:** Pet sitting in the owner's home (/templates/pet-sitting); grooming (/templates/dog-grooming).

### T303-da · /templates/horse-boarding → Danish

- [ ] **Live in da**
- **English page:** [horse boarding invoice template](../templates.md#t303--templateshorse-boarding) (planned: write the English page first)
- **Search words:** "fakturaskabelon [horse boarding, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Monthly board by type (full, partial, pasture), feed and bedding extras, turnout, blanketing, farrier and vet visits passed on, the board agreement. Sample: a month of full board + farrier.
- **Don't:** Farriers (/templates/farrier); lessons (/templates/horse-riding-lessons).

### T304-da · /templates/farrier → Danish

- [ ] **Live in da**
- **English page:** [farrier invoice template](../templates.md#t304--templatesfarrier) (planned: write the English page first)
- **Search words:** "fakturaskabelon [farrier, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per horse: trim, front shoes, full set, specialty shoes, pads, a barn call fee shared across horses, missed appointments. Sample: 4 horses at one barn.
- **Don't:** Horse boarding (/templates/horse-boarding).

### T305-da · /templates/pet-waste-removal → Danish

- [ ] **Live in da**
- **English page:** [pet waste removal invoice template](../templates.md#t305--templatespet-waste-removal) (planned: write the English page first)
- **Search words:** "fakturaskabelon [pet waste removal, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Weekly or twice-weekly service by number of dogs, initial cleanup fee, deodorising, commercial sites (HOAs, apartments); monthly by duplicating the invoice. Sample: a month, weekly, 2 dogs.
- **Don't:** Pet sitting (/templates/pet-sitting); lawn care (/templates/landscaping).

### T306-da · /templates/hunting-guide → Danish

- [ ] **Live in da**
- **English page:** [hunting guide invoice template](../templates.md#t306--templateshunting-guide) (planned: write the English page first)
- **Search words:** "fakturaskabelon [hunting guide, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Guided hunts per day or package, lodging and meals, trophy fees, processing passed on, licences and tags (the client buys them: hedge), the deposit and cancellation. Sample: a 3-day guided hunt.
- **Don't:** Meat processing (/templates/meat-processing); fishing charters (/templates/fishing-charter).

### T307-da · /templates/fishing-charter → Danish

- [ ] **Live in da**
- **English page:** [fishing charter invoice template](../templates.md#t307--templatesfishing-charter) (planned: write the English page first)
- **Search words:** "fakturaskabelon [fishing charter, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Half or full day, per person or per boat, bait and tackle, fish cleaning, the fuel surcharge, licences, the captain's licence, gratuity line. Sample: a full-day trip for 4.
- **Don't:** Hunting guides (/templates/hunting-guide); boat repair (/templates/boat-repair).

### T308-da · /templates/custom-harvesting → Danish

- [ ] **Live in da**
- **English page:** [custom harvesting invoice template](../templates.md#t308--templatescustom-harvesting) (planned: write the English page first)
- **Search words:** "fakturaskabelon [custom harvesting, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per acre by crop, per bushel or tonne hauling, fuel surcharge, the field names and acres, combine and trucks; contractor work for farms (Lohnunternehmer, loonwerker in local versions). Sample: 300 acres of wheat + hauling.
- **Don't:** Farm sales (/templates/farm); land clearing (/templates/land-clearing).

### T309-da · /templates/land-clearing → Danish

- [ ] **Live in da**
- **English page:** [land clearing invoice template](../templates.md#t309--templatesland-clearing) (planned: write the English page first)
- **Search words:** "fakturaskabelon [land clearing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per acre or per hour by density, forestry mulching vs removal, stump grinding, hauling, permits and protected species (hedge). Sample: 2 acres of mulching.
- **Don't:** Tree removal (/templates/tree-service); excavation (/templates/excavation).

### T310-da · /templates/logging → Danish

- [ ] **Live in da**
- **English page:** [logging invoice template](../templates.md#t310--templateslogging) (planned: write the English page first)
- **Search words:** "fakturaskabelon [logging, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per tonne or per cord, stumpage paid to the owner vs cutting and hauling fees, scale tickets, the harvest plan. Sample: a timber sale settlement.
- **Don't:** Tree service (/templates/tree-service); firewood (/templates/firewood).

### T311-da · /templates/firewood → Danish

- [ ] **Live in da**
- **English page:** [firewood invoice template](../templates.md#t311--templatesfirewood) (planned: write the English page first)
- **Search words:** "fakturaskabelon [firewood, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per cord or cubic metre (face cord vs full cord: define it), seasoned vs green, delivery and stacking, kiln-dried. Sample: 2 cords delivered and stacked.
- **Don't:** Logging (/templates/logging).

### T312-da · /templates/pond-maintenance → Danish

- [ ] **Live in da**
- **English page:** [pond maintenance invoice template](../templates.md#t312--templatespond-maintenance) (planned: write the English page first)
- **Search words:** "fakturaskabelon [pond maintenance, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Spring and autumn cleanouts, monthly service, pumps and filters, plants and fish, algae treatment. Sample: a spring cleanout + monthly service.
- **Don't:** Aquariums (/templates/aquarium-maintenance); pool service (/templates/pool-service).

### T313-da · /templates/taxidermy → Danish

- [ ] **Live in da**
- **English page:** [taxidermy invoice template](../templates.md#t313--templatestaxidermy) (planned: write the English page first)
- **Search words:** "fakturaskabelon [taxidermy, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per mount type (shoulder, full body, European, fish per inch), the deposit at drop-off, tanning, shipping, the tag or permit number (hedge: wildlife rules), pickup policy. Sample: a shoulder mount with deposit.
- **Don't:** Meat processing (/templates/meat-processing).

## I1–I20 in Danish

[ ] Industry pages 1–20 (built) · 0/20 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I1-da · /industries/plumbers-hvac → Danish

- [ ] **Live in da**
- **English page:** [invoice app for plumbers](https://invoicor.com/industries/plumbers-hvac) (live: use it as the source)
- **Search words:** "faktureringsprogram til [plumbers, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I2-da · /industries/freelance-designers → Danish

- [ ] **Live in da**
- **English page:** [invoicing app for freelance designers](https://invoicor.com/industries/freelance-designers) (live: use it as the source)
- **Search words:** "faktureringsprogram til [invoicing app for freelance designers, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I3-da · /industries/landscaping-lawn-care → Danish

- [ ] **Live in da**
- **English page:** [landscaping invoicing software](https://invoicor.com/industries/landscaping-lawn-care) (live: use it as the source)
- **Search words:** "faktureringsprogram til [landscaping invoicing software, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I4-da · /industries/electricians → Danish

- [ ] **Live in da**
- **English page:** [invoice app for electricians](https://invoicor.com/industries/electricians) (live: use it as the source)
- **Search words:** "faktureringsprogram til [electricians, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I5-da · /industries/general-contractors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for contractors](https://invoicor.com/industries/general-contractors) (live: use it as the source)
- **Search words:** "faktureringsprogram til [contractors, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I6-da · /industries/photographers-videographers → Danish

- [ ] **Live in da**
- **English page:** [invoicing software for photographers](https://invoicor.com/industries/photographers-videographers) (live: use it as the source)
- **Search words:** "faktureringsprogram til [invoicing software for photographers, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I7-da · /industries/consultants-coaches → Danish

- [ ] **Live in da**
- **English page:** [invoicing software for consultants](https://invoicor.com/industries/consultants-coaches) (live: use it as the source)
- **Search words:** "faktureringsprogram til [invoicing software for consultants, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I8-da · /industries/cleaning-services → Danish

- [ ] **Live in da**
- **English page:** [invoice app for cleaning business](https://invoicor.com/industries/cleaning-services) (live: use it as the source)
- **Search words:** "faktureringsprogram til [cleaning business, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I9-da · /industries/personal-trainers → Danish

- [ ] **Live in da**
- **English page:** [invoicing for personal trainers](https://invoicor.com/industries/personal-trainers) (live: use it as the source)
- **Search words:** "faktureringsprogram til [invoicing for personal trainers, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I10-da · /industries/auto-detailing-mechanics → Danish

- [ ] **Live in da**
- **English page:** [invoice app for mechanics](https://invoicor.com/industries/auto-detailing-mechanics) (live: use it as the source)
- **Search words:** "faktureringsprogram til [mechanics, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I11-da · /industries/roofers → Danish

- [ ] **Live in da**
- **English page:** [roofing invoice app](https://invoicor.com/industries/roofers) (live: use it as the source)
- **Search words:** "faktureringsprogram til [roofing invoice app, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I12-da · /industries/painters → Danish

- [ ] **Live in da**
- **English page:** [invoice app for painters](https://invoicor.com/industries/painters) (live: use it as the source)
- **Search words:** "faktureringsprogram til [painters, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I13-da · /industries/web-developers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for freelance developers](https://invoicor.com/industries/web-developers) (live: use it as the source)
- **Search words:** "faktureringsprogram til [freelance developers, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I14-da · /industries/tutors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for tutors](https://invoicor.com/industries/tutors) (live: use it as the source)
- **Search words:** "faktureringsprogram til [tutors, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I15-da · /industries/caterers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for caterers](https://invoicor.com/industries/caterers) (live: use it as the source)
- **Search words:** "faktureringsprogram til [caterers, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I16-da · /industries/movers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for movers](https://invoicor.com/industries/movers) (live: use it as the source)
- **Search words:** "faktureringsprogram til [movers, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I17-da · /industries/pest-control → Danish

- [ ] **Live in da**
- **English page:** [pest control invoicing software](https://invoicor.com/industries/pest-control) (live: use it as the source)
- **Search words:** "faktureringsprogram til [pest control invoicing software, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I18-da · /industries/virtual-assistants → Danish

- [ ] **Live in da**
- **English page:** [invoice app for virtual assistants](https://invoicor.com/industries/virtual-assistants) (live: use it as the source)
- **Search words:** "faktureringsprogram til [virtual assistants, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I19-da · /industries/pet-care → Danish

- [ ] **Live in da**
- **English page:** [invoice app for dog walkers](https://invoicor.com/industries/pet-care) (live: use it as the source)
- **Search words:** "faktureringsprogram til [dog walkers, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I20-da · /industries/hair-makeup-artists → Danish

- [ ] **Live in da**
- **English page:** [invoice app for makeup artists](https://invoicor.com/industries/hair-makeup-artists) (live: use it as the source)
- **Search words:** "faktureringsprogram til [makeup artists, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

## I21–I32 in Danish

[ ] Industry pages 21–32 (built) · 0/12 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I21-da · /industries/carpenters → Danish

- [ ] **Live in da**
- **English page:** [invoice app for carpenters](https://invoicor.com/industries/carpenters) (live: use it as the source)
- **Search words:** "faktureringsprogram til [carpenters, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I22-da · /industries/flooring-installers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for flooring installers](https://invoicor.com/industries/flooring-installers) (live: use it as the source)
- **Search words:** "faktureringsprogram til [flooring installers, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I23-da · /industries/tile-installers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for tile installers](https://invoicor.com/industries/tile-installers) (live: use it as the source)
- **Search words:** "faktureringsprogram til [tile installers, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I24-da · /industries/masons → Danish

- [ ] **Live in da**
- **English page:** [invoice app for masons](https://invoicor.com/industries/masons) (live: use it as the source)
- **Search words:** "faktureringsprogram til [masons, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I25-da · /industries/pool-service → Danish

- [ ] **Live in da**
- **English page:** [invoice app for pool service companies](https://invoicor.com/industries/pool-service) (live: use it as the source)
- **Search words:** "faktureringsprogram til [pool service companies, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I26-da · /industries/window-cleaners → Danish

- [ ] **Live in da**
- **English page:** [invoice app for window cleaners](https://invoicor.com/industries/window-cleaners) (live: use it as the source)
- **Search words:** "faktureringsprogram til [window cleaners, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I27-da · /industries/pressure-washing → Danish

- [ ] **Live in da**
- **English page:** [invoice app for pressure washing businesses](https://invoicor.com/industries/pressure-washing) (live: use it as the source)
- **Search words:** "faktureringsprogram til [pressure washing businesses, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I28-da · /industries/tree-service → Danish

- [ ] **Live in da**
- **English page:** [invoice app for tree service companies](https://invoicor.com/industries/tree-service) (live: use it as the source)
- **Search words:** "faktureringsprogram til [tree service companies, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I29-da · /industries/snow-removal → Danish

- [ ] **Live in da**
- **English page:** [invoice app for snow removal businesses](https://invoicor.com/industries/snow-removal) (live: use it as the source)
- **Search words:** "faktureringsprogram til [snow removal businesses, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I30-da · /industries/locksmiths → Danish

- [ ] **Live in da**
- **English page:** [invoice app for locksmiths](https://invoicor.com/industries/locksmiths) (live: use it as the source)
- **Search words:** "faktureringsprogram til [locksmiths, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I31-da · /industries/appliance-repair → Danish

- [ ] **Live in da**
- **English page:** [invoice app for appliance repair technicians](https://invoicor.com/industries/appliance-repair) (live: use it as the source)
- **Search words:** "faktureringsprogram til [appliance repair technicians, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I32-da · /industries/junk-removal → Danish

- [ ] **Live in da**
- **English page:** [invoice app for junk removal businesses](https://invoicor.com/industries/junk-removal) (live: use it as the source)
- **Search words:** "faktureringsprogram til [junk removal businesses, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

## I33–I43 in Danish

[ ] Industry pages 33–43 (built) · 0/11 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I33-da · /industries/carpet-cleaners → Danish

- [ ] **Live in da**
- **English page:** [invoice app for carpet cleaners](https://invoicor.com/industries/carpet-cleaners) (live: use it as the source)
- **Search words:** "faktureringsprogram til [carpet cleaners, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I34-da · /industries/interior-designers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for interior designers](https://invoicor.com/industries/interior-designers) (live: use it as the source)
- **Search words:** "faktureringsprogram til [interior designers, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I35-da · /industries/djs → Danish

- [ ] **Live in da**
- **English page:** [invoice app for djs](https://invoicor.com/industries/djs) (live: use it as the source)
- **Search words:** "faktureringsprogram til [djs, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I36-da · /industries/event-planners → Danish

- [ ] **Live in da**
- **English page:** [invoice app for event planners](https://invoicor.com/industries/event-planners) (live: use it as the source)
- **Search words:** "faktureringsprogram til [event planners, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I37-da · /industries/florists → Danish

- [ ] **Live in da**
- **English page:** [invoice app for florists](https://invoicor.com/industries/florists) (live: use it as the source)
- **Search words:** "faktureringsprogram til [florists, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I38-da · /industries/massage-therapists → Danish

- [ ] **Live in da**
- **English page:** [invoice app for massage therapists](https://invoicor.com/industries/massage-therapists) (live: use it as the source)
- **Search words:** "faktureringsprogram til [massage therapists, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I39-da · /industries/translators → Danish

- [ ] **Live in da**
- **English page:** [invoice app for translators](https://invoicor.com/industries/translators) (live: use it as the source)
- **Search words:** "faktureringsprogram til [translators, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I40-da · /industries/copywriters → Danish

- [ ] **Live in da**
- **English page:** [invoice app for copywriters](https://invoicor.com/industries/copywriters) (live: use it as the source)
- **Search words:** "faktureringsprogram til [copywriters, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I41-da · /industries/social-media-managers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for social media managers](https://invoicor.com/industries/social-media-managers) (live: use it as the source)
- **Search words:** "faktureringsprogram til [social media managers, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I42-da · /industries/music-teachers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for music teachers](https://invoicor.com/industries/music-teachers) (live: use it as the source)
- **Search words:** "faktureringsprogram til [music teachers, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### I43-da · /industries/bookkeepers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for bookkeepers](https://invoicor.com/industries/bookkeepers) (live: use it as the source)
- **Search words:** "faktureringsprogram til [bookkeepers, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

## I44–I53 in Danish

[ ] Industry pages for T51–T60's trades · 0/9 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I45-da · /industries/home-inspectors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for home inspectors](../industries.md#i45--industrieshome-inspectors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [home inspectors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Invoicing at the inspection: saved inspection packages and add-ons, sending the invoice before the report, buyer or agent as the client.

### I46-da · /industries/it-technicians → Danish

- [ ] **Live in da**
- **English page:** [invoice app for it technicians](../industries.md#i46--industriesit-technicians) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [it technicians, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): IT support and repair: monthly managed-service invoices by duplicating last month's, on-site visits, hardware lines, several business clients.

### I47-da · /industries/drone-pilots → Danish

- [ ] **Live in da**
- **English page:** [invoice app for drone pilots](../industries.md#i47--industriesdrone-pilots) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [drone pilots, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Drone businesses: per-project packages saved as products, real-estate agents as repeat clients, travel and reshoot lines, the Part 107 number in the notes.

### I48-da · /industries/tattoo-artists → Danish

- [ ] **Live in da**
- **English page:** [invoice app for tattoo artists](../industries.md#i48--industriestattoo-artists) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [tattoo artists, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Tattoo artists: deposits as their own invoice, multi-session pieces, studio vs guest artists, paid status at the end of the session.

### I49-da · /industries/personal-chefs → Danish

- [ ] **Live in da**
- **English page:** [invoice app for personal chefs](../industries.md#i49--industriespersonal-chefs) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [personal chefs, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Personal chefs: weekly clients (duplicate last week's invoice), groceries at cost, dinner-party quotes turned into invoices.

### I50-da · /industries/bakers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for bakers](../industries.md#i50--industriesbakers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [bakers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Home and small bakeries: custom orders, deposits, café accounts invoiced weekly, delivery fees; cottage food rules vary by state (hedge).

### I51-da · /industries/dog-trainers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for dog trainers](../industries.md#i51--industriesdog-trainers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [dog trainers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Dog trainers: packages paid up front, group classes, board-and-train, invoicing after the evaluation.

### I52-da · /industries/musicians → Danish

- [ ] **Live in da**
- **English page:** [invoice app for musicians](../industries.md#i52--industriesmusicians) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [musicians, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Musicians and bands: gig invoices from the venue parking lot, deposits, venues vs private clients, one member invoicing for the band.

### I53-da · /industries/voice-actors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for voice actors](../industries.md#i53--industriesvoice-actors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [voice actors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Voice actors: session plus usage lines, agencies and direct clients, pickups invoiced later, currencies for clients abroad (38 currencies).

## I54–I73 in Danish

[ ] Industry pages for T61–T80's trades · 0/17 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I54-da · /industries/chimney-sweeps → Danish

- [ ] **Live in da**
- **English page:** [invoice app for chimney sweeps](../industries.md#i54--industrieschimney-sweeps) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [chimney sweeps, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: inspection levels (Level 1/2/3 per NFPA 211; check), cleaning per flue, creosote removal, cap and crown repair, a camera inspection report. Show it as their real week of invoicing from the iPhone.

### I55-da · /industries/gutter-cleaners → Danish

- [ ] **Live in da**
- **English page:** [invoice app for gutter cleaners](../industries.md#i55--industriesgutter-cleaners) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [gutter cleaners, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: price per linear foot and by number of stories, downspout flushing, gutter guard installs, seasonal repeat visits. Show it as their real week of invoicing from the iPhone.

### I56-da · /industries/septic-companies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for septic companies](../industries.md#i56--industriesseptic-companies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [septic companies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: pumping by tank size or gallons, disposal fees, locating and digging up lids, inspections for home sales, baffle and filter repairs. Show it as their real week of invoicing from the iPhone.

### I57-da · /industries/irrigation-contractors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for irrigation contractors](../industries.md#i57--industriesirrigation-contractors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [irrigation contractors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: spring startups and fall winterization (blowouts), zones, heads and valves as parts, backflow testing (licensed in many states; hedge). Show it as their real week of invoicing from the iPhone.

### I58-da · /industries/deck-builders → Danish

- [ ] **Live in da**
- **English page:** [invoice app for deck builders](../industries.md#i58--industriesdeck-builders) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [deck builders, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: price per square foot, wood vs composite materials, railings and stairs, permits, the deposit and progress payments. Show it as their real week of invoicing from the iPhone.

### I59-da · /industries/cabinet-installers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for cabinet installers](../industries.md#i59--industriescabinet-installers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [cabinet installers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: per linear foot or per box, removal of old cabinets, hardware, crown molding, who supplies the cabinets. Show it as their real week of invoicing from the iPhone.

### I60-da · /industries/countertop-installers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for countertop installers](../industries.md#i60--industriescountertop-installers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [countertop installers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: price per square foot of slab, templating visit, sink and cooktop cutouts, edge profiles, the deposit at templating, removal of old tops. Show it as their real week of invoicing from the iPhone.

### I61-da · /industries/insulation-contractors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for insulation contractors](../industries.md#i61--industriesinsulation-contractors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [insulation contractors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: square feet and R-value, blown-in vs batts vs spray foam, removal of old insulation, air sealing; energy rebates change (hedge, check current programs). Show it as their real week of invoicing from the iPhone.

### I62-da · /industries/siding-contractors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for siding contractors](../industries.md#i62--industriessiding-contractors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [siding contractors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: price per square (100 sq ft), material (vinyl, fiber cement, wood), trim and wrap, tear-off and disposal. Show it as their real week of invoicing from the iPhone.

### I63-da · /industries/window-installers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for window installers](../industries.md#i63--industrieswindow-installers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [window installers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: price per window by size and type, removal and disposal, capping and trim, glass options, permits where needed. Show it as their real week of invoicing from the iPhone.

### I64-da · /industries/paving-contractors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for paving contractors](../industries.md#i64--industriespaving-contractors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [paving contractors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: square feet or tons, base preparation, sealcoating and crack filling, striping, the deposit for materials. Show it as their real week of invoicing from the iPhone.

### I65-da · /industries/excavation-contractors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for excavation contractors](../industries.md#i65--industriesexcavation-contractors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [excavation contractors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: machine hours by machine, operator, trucking and haul-off per load, trenching, mobilization fee. Show it as their real week of invoicing from the iPhone.

### I66-da · /industries/demolition-contractors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for demolition contractors](../industries.md#i66--industriesdemolition-contractors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [demolition contractors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: labor, dumpster and disposal by ton, permits, hazardous material testing by licensed specialists (asbestos: hedge, never DIY advice). Show it as their real week of invoicing from the iPhone.

### I67-da · /industries/solar-installers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for solar installers](../industries.md#i67--industriessolar-installers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [solar installers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: system size in kW, panels and inverter, racking, permits and interconnection, progress payments; incentives change (hedge, check the current rules). Show it as their real week of invoicing from the iPhone.

### I69-da · /industries/security-system-installers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for security system installers](../industries.md#i69--industriessecurity-system-installers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [security system installers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: equipment (cameras, panels, sensors), install labor, monitoring per month (in the app: duplicate monthly), licensing in some states (hedge). Show it as their real week of invoicing from the iPhone.

### I71-da · /industries/mold-remediation-companies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for mold remediation companies](../industries.md#i71--industriesmold-remediation-companies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [mold remediation companies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: containment, square feet treated, HEPA cleanup, third-party testing as its own line, insurance claims (hedge). Show it as their real week of invoicing from the iPhone.

### I72-da · /industries/restoration-companies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for restoration companies](../industries.md#i72--industriesrestoration-companies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [restoration companies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: extraction, drying equipment per day (air movers, dehumidifiers), moisture logs, insurance-claim pricing (many insurers use Xactimate; mention, don't explain). Show it as their real week of invoicing from the iPhone.

## I74–I93 in Danish

[ ] Industry pages for T81–T100's trades · 0/10 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I74-da · /industries/welders → Danish

- [ ] **Live in da**
- **English page:** [invoice app for welders](../industries.md#i74--industrieswelders) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [welders, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: hourly plus rig time, materials by the foot or pound, mobile trip charge, certified welds (hedge). Show it as their real week of invoicing from the iPhone.

### I75-da · /industries/sign-makers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for sign makers](../industries.md#i75--industriessign-makers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [sign makers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: design, materials and size, installation, permits for outdoor signs, the deposit. Show it as their real week of invoicing from the iPhone.

### I76-da · /industries/screen-printers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for screen printers](../industries.md#i76--industriesscreen-printers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [screen printers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: price per piece by quantity break, screen setup per color, garments supplied or bought, rush fees. Show it as their real week of invoicing from the iPhone.

### I78-da · /industries/tailors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for tailors](../industries.md#i78--industriestailors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [tailors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: per garment and alteration (hem, take in, zipper), rush, wedding dress fittings in stages. Show it as their real week of invoicing from the iPhone.

### I84-da · /industries/towing-companies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for towing companies](../industries.md#i84--industriestowing-companies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [towing companies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: hook-up fee, per mile, storage per day, after-hours and winching; rates are capped in some cities and states (hedge). Show it as their real week of invoicing from the iPhone.

### I85-da · /industries/couriers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for couriers](../industries.md#i85--industriescouriers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [couriers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: per delivery or zone, mileage, waiting time, rush and after-hours, monthly statements for business clients. Show it as their real week of invoicing from the iPhone.

### I86-da · /industries/owner-operators → Danish

- [ ] **Live in da**
- **English page:** [invoice app for owner operators](../industries.md#i86--industriesowner-operators) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [owner operators, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: rate confirmation and load number, detention, lumper fees, fuel surcharge, the bill of lading number; factoring companies (mention). Show it as their real week of invoicing from the iPhone.

### I89-da · /industries/party-rental-companies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for party rental companies](../industries.md#i89--industriesparty-rental-companies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [party rental companies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: items per day (tents, tables, chairs), delivery and setup, a damage deposit, late returns. Show it as their real week of invoicing from the iPhone.

### I91-da · /industries/illustrators → Danish

- [ ] **Live in da**
- **English page:** [invoice app for illustrators](../industries.md#i91--industriesillustrators) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [illustrators, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: per piece, the usage license, revision rounds, the kill fee. Show it as their real week of invoicing from the iPhone.

### I92-da · /industries/video-editors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for video editors](../industries.md#i92--industriesvideo-editors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [video editors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: per hour or per finished minute, revision rounds, footage storage, rush delivery. Show it as their real week of invoicing from the iPhone.

## I94–I113 in Danish

[ ] Industry pages for T101–T120's trades · 0/15 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I94-da · /industries/seo-consultants → Danish

- [ ] **Live in da**
- **English page:** [invoice app for seo consultants](../industries.md#i94--industriesseo-consultants) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [seo consultants, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: monthly retainer, audits, content and links as lines; never promise rankings. Show it as their real week of invoicing from the iPhone.

### I95-da · /industries/marketing-agencies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for marketing agencies](../industries.md#i95--industriesmarketing-agencies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [marketing agencies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: retainer plus campaigns, ad spend passed through, creative production. Show it as their real week of invoicing from the iPhone.

### I97-da · /industries/app-developers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for app developers](../industries.md#i97--industriesapp-developers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [app developers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: milestones, app store fees passed through, maintenance after launch. Show it as their real week of invoicing from the iPhone.

### I100-da · /industries/lawyers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for lawyers](../industries.md#i100--industrieslawyers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [lawyers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: hourly in tenths of an hour, costs advanced, flat-fee matters; client trust (IOLTA) accounting is not something Invoicor does: say so; ethics rules vary by state. Show it as their real week of invoicing from the iPhone.

### I101-da · /industries/property-managers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for property managers](../industries.md#i101--industriesproperty-managers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [property managers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: management fee as a % of rent, leasing fees, maintenance passed through, owner statements. Show it as their real week of invoicing from the iPhone.

### I102-da · /industries/landlords → Danish

- [ ] **Live in da**
- **English page:** [invoice app for landlords](../industries.md#i102--industrieslandlords) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [landlords, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: monthly rent, utilities, late fees (state caps; hedge), deposits; in the app, duplicate each month. Show it as their real week of invoicing from the iPhone.

### I103-da · /industries/security-companies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for security companies](../industries.md#i103--industriessecurity-companies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [security companies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: hourly per guard, armed or unarmed, overtime and holidays, event security. Show it as their real week of invoicing from the iPhone.

### I104-da · /industries/therapists → Danish

- [ ] **Live in da**
- **English page:** [invoice app for therapists](../industries.md#i104--industriestherapists) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [therapists, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: session fees, a superbill for out-of-network clients (diagnosis and procedure codes; hedge), minimal health details; never claim HIPAA compliance. Show it as their real week of invoicing from the iPhone.

### I105-da · /industries/nutritionists → Danish

- [ ] **Live in da**
- **English page:** [invoice app for nutritionists](../industries.md#i105--industriesnutritionists) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [nutritionists, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: consults, packages, meal plans, follow-ups. Show it as their real week of invoicing from the iPhone.

### I106-da · /industries/yoga-teachers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for yoga teachers](../industries.md#i106--industriesyoga-teachers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [yoga teachers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: classes taught for studios, private sessions, workshops and retreats. Show it as their real week of invoicing from the iPhone.

### I107-da · /industries/dance-teachers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for dance teachers](../industries.md#i107--industriesdance-teachers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [dance teachers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: monthly tuition, private lessons, costume and recital fees. Show it as their real week of invoicing from the iPhone.

### I109-da · /industries/sports-coaches → Danish

- [ ] **Live in da**
- **English page:** [invoice app for sports coaches](../industries.md#i109--industriessports-coaches) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [sports coaches, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: private sessions, camps and clinics, team fees. Show it as their real week of invoicing from the iPhone.

### I110-da · /industries/babysitters → Danish

- [ ] **Live in da**
- **English page:** [invoice app for babysitters](../industries.md#i110--industriesbabysitters) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [babysitters, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: hourly, extra children, late nights; a nanny working regularly for one family may be a household employee (hedge: check the tax rules). Show it as their real week of invoicing from the iPhone.

### I111-da · /industries/caregivers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for caregivers](../industries.md#i111--industriescaregivers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [caregivers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: non-medical home care by the hour, overnights, mileage, errands; no medical claims. Show it as their real week of invoicing from the iPhone.

### I113-da · /industries/barbers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for barbers](../industries.md#i113--industriesbarbers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [barbers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: chair rental vs commission, house calls and events, products. Show it as their real week of invoicing from the iPhone.

## I114–I133 in Danish

[ ] Industry pages for T121–T140's trades · 0/10 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I114-da · /industries/nail-technicians → Danish

- [ ] **Live in da**
- **English page:** [invoice app for nail technicians](../industries.md#i114--industriesnail-technicians) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [nail technicians, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: services and add-ons, booth rental, mobile appointments. Show it as their real week of invoicing from the iPhone.

### I115-da · /industries/estheticians → Danish

- [ ] **Live in da**
- **English page:** [invoice app for estheticians](../industries.md#i115--industriesestheticians) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [estheticians, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: facials and treatments, packages, products sold. Show it as their real week of invoicing from the iPhone.

### I117-da · /industries/artists → Danish

- [ ] **Live in da**
- **English page:** [invoice app for visual artists](../industries.md#i117--industriesartists) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [visual artists, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: the commission price, deposit, sizes and materials, shipping, reproduction rights. Show it as their real week of invoicing from the iPhone.

### I118-da · /industries/music-producers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for music producers](../industries.md#i118--industriesmusic-producers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [music producers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: per track, mixing and mastering, beat leases vs exclusive rights, studio time. Show it as their real week of invoicing from the iPhone.

### I121-da · /industries/content-creators → Danish

- [ ] **Live in da**
- **English page:** [invoice app for content creators](../industries.md#i121--industriescontent-creators) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [content creators, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: deliverables per post or video, usage rights and term, exclusivity, whitelisting. Show it as their real week of invoicing from the iPhone.

### I123-da · /industries/driving-instructors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for driving instructors](../industries.md#i123--industriesdriving-instructors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [driving instructors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: per lesson and packages, test day fees, car use. Show it as their real week of invoicing from the iPhone.

### I124-da · /industries/farmers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for farmers](../industries.md#i124--industriesfarmers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [farmers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: wholesale orders by unit (case, pound), delivery, standing weekly orders; food sales tax rules vary. Show it as their real week of invoicing from the iPhone.

### I125-da · /industries/print-shops → Danish

- [ ] **Live in da**
- **English page:** [invoice app for print shops](../industries.md#i125--industriesprint-shops) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [print shops, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: quantities and paper, design and proofs, finishing, delivery. Show it as their real week of invoicing from the iPhone.

### I128-da · /industries/furniture-makers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for furniture makers](../industries.md#i128--industriesfurniture-makers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [furniture makers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: the design, the deposit, materials, finishing, delivery. Show it as their real week of invoicing from the iPhone.

### I132-da · /industries/surveyors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for surveyors](../industries.md#i132--industriessurveyors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [surveyors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Their day and billing: boundary, topographic and ALTA surveys, field crew hours, recording fees. Show it as their real week of invoicing from the iPhone.

## I134–I137 in Danish

[ ] Architects, real estate agents, private investigators, equipment rental · 0/4 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I134-da · /industries/architects → Danish

- [ ] **Live in da**
- **English page:** [invoice app for architects](../industries.md#i134--industriesarchitects) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [architects, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Solo architects and small practices: phase billing, reimbursables, invoicing after a site visit from the iPhone. Honest: no time tracking or project accounting (link the Harvest and QuickBooks compares).
- **Don't:** The template's content (/templates/architect).

### I135-da · /industries/real-estate-agents → Danish

- [ ] **Live in da**
- **English page:** [invoice app for real estate agents](../industries.md#i135--industriesreal-estate-agents) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [real estate agents, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Commission invoices to the brokerage, referral fees to other agents, flat-fee services. The app makes the invoice; it isn't a transaction or CRM tool.
- **Don't:** The template's content (/templates/real-estate).

### I136-da · /industries/private-investigators → Danish

- [ ] **Live in da**
- **English page:** [invoice app for private investigators](../industries.md#i136--industriesprivate-investigators) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [private investigators, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Invoicing from the field after a surveillance shift; a retainer invoice, then hourly; discreet line descriptions.
- **Don't:** The template's content (/templates/private-investigator).

### I137-da · /industries/equipment-rental-companies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for equipment rental companies](../industries.md#i137--industriesequipment-rental-companies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [equipment rental companies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Small rental yards and owner-operators with a few machines: day, week and month rates, delivery. Honest: no booking calendar, inventory or availability tracking.
- **Don't:** The template's content (/templates/equipment-rental).

## I138–I143 in Danish

[ ] One trade per page: split the combined industry pages · 0/6 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I138-da · /industries/hvac-companies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for hvac companies](../industries.md#i138--industrieshvac-companies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [hvac companies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Split from /industries/plumbers-hvac (one trade per page): service calls with diagnostic fees, equipment and refrigerant lines, maintenance plans billed by duplicating the last invoice, invoicing in the driveway after a repair. When live, narrow plumbers-hvac to plumbers and move its 'hvac invoicing software' key here.
- **Don't:** The template's content (/templates/hvac, /templates/hvac-labor-and-materials-invoice, /templates/hvac-maintenance-plan-invoice): link it, don't repeat it; features outside BRAND.md §10.

### I139-da · /industries/auto-detailers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for auto detailers](../industries.md#i139--industriesauto-detailers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [auto detailers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Split from /industries/auto-detailing-mechanics: packages by vehicle size, ceramic coating with a deposit, mobile detailing with a travel fee, fleet accounts invoiced monthly. When live, narrow that page to mechanics.
- **Don't:** The template's content (/templates/auto-detailing): link it, don't repeat it; features outside BRAND.md §10.

### I140-da · /industries/videographers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for videographers](../industries.md#i140--industriesvideographers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [videographers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Split from /industries/photographers-videographers: shoot days, edit rounds, deposits and milestones, licensing, invoicing on set after a wrap. When live, narrow that page to photographers.
- **Don't:** The template's content (/templates/videography, /templates/video-production-milestone-invoice, /templates/videography-deposit-invoice): link it, don't repeat it; features outside BRAND.md §10.

### I141-da · /industries/lawn-care-companies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for lawn care companies](../industries.md#i141--industrieslawn-care-companies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [lawn care companies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Split from /industries/landscaping-lawn-care: route work (mowing per cut, weekly or biweekly), seasonal treatments, monthly invoices by duplicating, invoicing between stops. Landscaping projects stay on the landscaping page; move 'lawn care invoice app' here.
- **Don't:** The template's content (/templates/landscaping, /templates/monthly-lawn-care-invoice): link it, don't repeat it; features outside BRAND.md §10.

### I142-da · /industries/life-coaches → Danish

- [ ] **Live in da**
- **English page:** [invoice app for life coaches](../industries.md#i142--industrieslife-coaches) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [life coaches, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Split from /industries/consultants-coaches: session packages, programmes in instalments, VAT on coaching (hedge), invoicing after a call from the phone. Move 'coaching invoice app' here; consultants keep the other page.
- **Don't:** The template's content (/templates/life-coaching): link it, don't repeat it; features outside BRAND.md §10.

### I143-da · /industries/hair-stylists → Danish

- [ ] **Live in da**
- **English page:** [invoice app for hair stylists](../industries.md#i143--industrieshair-stylists) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [hair stylists, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Split from /industries/hair-makeup-artists: booth-renting stylists invoicing salon owners, bridal and on-location hair, product sales; the till handles everyday clients. Move 'hair stylist invoice app' here.
- **Don't:** The template's content (/templates/hair-salon, /templates/hair-braiding): link it, don't repeat it; features outside BRAND.md §10.

## I144–I152 in Danish

[ ] Who invoices: self-employed, freelancers, sellers · 0/7 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I144-da · /industries/self-employed → Danish

- [ ] **Live in da**
- **English page:** [invoice app for self employed](../industries.md#i144--industriesself-employed) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [self employed, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The self-employed and UK/AU sole traders in any trade: a professional invoice from the phone, the no-VAT note below the threshold, numbering that survives a tax inspection, invoices in the client's currency. Honest: no bookkeeping or tax returns (link accounting compares).
- **Don't:** The template's content (/templates/freelance-invoice, /templates/no-vat-invoice): link it, don't repeat it; features outside BRAND.md §10.

### I145-da · /industries/freelancers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for freelancers](../industries.md#i145--industriesfreelancers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [freelancers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Freelancers across fields: foreign clients (currencies, languages, reverse charge), project, hourly and day-rate invoices, chasing payment by re-sending the PDF. Parent of the field pages (designers, developers, writers): link them.
- **Don't:** The template's content (/templates/freelance-invoice, /templates/hourly-invoice, /templates/day-rate-invoice): link it, don't repeat it; features outside BRAND.md §10.

### I147-da · /industries/tradespeople → Danish

- [ ] **Live in da**
- **English page:** [invoice app for tradespeople](../industries.md#i147--industriestradespeople) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [tradespeople, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): UK, Irish, Australian and NZ tradespeople (the word they search): labour and materials, CIS or GST notes (hedge, link the country pages), invoicing on site before leaving. Link the trade pages (plumbers, electricians, carpenters).
- **Don't:** The template's content (/templates/labor-and-materials-invoice): link it, don't repeat it; features outside BRAND.md §10.

### I149-da · /industries/gig-workers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for gig workers](../industries.md#i149--industriesgig-workers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [gig workers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Side jobs and gig work (deliveries, odd jobs, tutoring, events): when an invoice is needed at all, a simple free one, and when side income must be registered (hedge per country).
- **Don't:** The template's content (/templates/personal-invoice, /templates/freelance-invoice): link it, don't repeat it; features outside BRAND.md §10.

### I150-da · /industries/crafters → Danish

- [ ] **Live in da**
- **English page:** [invoice app for crafters](../industries.md#i150--industriescrafters) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [crafters, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Makers and crafters selling wholesale to shops, at markets and on commission: per-item lines, deposits on custom work, shipping, VAT on goods. Honest: no inventory or shop integration.
- **Don't:** The template's content (/templates/crafts, /templates/pottery, /templates/sales-invoice): link it, don't repeat it; features outside BRAND.md §10.

### I151-da · /industries/online-sellers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for online sellers](../industries.md#i151--industriesonline-sellers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [online sellers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): When a marketplace order needs a proper invoice (a business buyer asks for one, VAT invoice for EU buyers, a B2B order outside the platform). Honest: no store integration; each invoice is made by hand.
- **Don't:** The template's content (/templates/sales-invoice, /templates/commercial-invoice): link it, don't repeat it; features outside BRAND.md §10.

### I152-da · /industries/wholesalers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for wholesalers](../industries.md#i152--industrieswholesalers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [wholesalers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Small wholesalers and distributors: price lists by customer, case quantities, delivery dates, net terms, B2B VAT. Honest: no inventory, price lists or EDI.
- **Don't:** The template's content (/templates/sales-invoice): link it, don't repeat it; features outside BRAND.md §10.

## I153–I162 in Danish

[ ] Specialist contractors · 0/4 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I153-da · /industries/handymen → Danish

- [ ] **Live in da**
- **English page:** [invoice app for handymen](../industries.md#i153--industrieshandymen) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [handymen, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Split from /industries/general-contractors, which lists 'handyman invoice app' as a second key: small jobs by the hour with a minimum, materials picked up on the way, several jobs per day, invoicing before leaving. Move that key here.
- **Don't:** The template's content (/templates/handyman, /templates/handyman-hourly-invoice, /templates/handyman-labor-and-materials-invoice): link it, don't repeat it; features outside BRAND.md §10.

### I154-da · /industries/garage-door-companies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for garage door companies](../industries.md#i154--industriesgarage-door-companies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [garage door companies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Springs, openers and panels, service calls and emergency rates, parts warranties, invoicing in the driveway.
- **Don't:** The template's content (/templates/garage-door-repair): link it, don't repeat it; features outside BRAND.md §10.

### I155-da · /industries/gas-engineers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for gas engineers](../industries.md#i155--industriesgas-engineers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [gas engineers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): UK and EU heating engineers: boiler services, landlord safety certificates, parts and call-out fees, the registration number on every invoice (hedge). Honest: the app doesn't make gas safety certificates.
- **Don't:** The template's content (/templates/gas-engineer): link it, don't repeat it; features outside BRAND.md §10.

### I157-da · /industries/concrete-contractors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for concrete contractors](../industries.md#i157--industriesconcrete-contractors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [concrete contractors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Flatwork by square foot, yards poured, pump and short-load fees passed on, deposits before the pour, progress billing on larger jobs.
- **Don't:** The template's content (/templates/concrete, /templates/concrete-cutting): link it, don't repeat it; features outside BRAND.md §10.

## I163–I169 in Danish

[ ] Cleaning, waste and property services · 0/2 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I163-da · /industries/janitorial-companies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for janitorial companies](../industries.md#i163--industriesjanitorial-companies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [janitorial companies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Contract cleaning for offices and sites: monthly invoices per contract (duplicate the last), extra work as lines, POs. Distinct from house cleaning (/industries/cleaning-services: link it).
- **Don't:** The template's content (/templates/janitorial, /templates/commercial-cleaning-monthly-invoice): link it, don't repeat it; features outside BRAND.md §10.

### I164-da · /industries/dumpster-rental-companies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for dumpster rental companies](../industries.md#i164--industriesdumpster-rental-companies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [dumpster rental companies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per haul, tonnage overages, extra days, prohibited items, invoicing after the dump ticket comes back. Honest: no dispatch or container tracking.
- **Don't:** The template's content (/templates/dumpster-rental): link it, don't repeat it; features outside BRAND.md §10.

## I170–I179 in Danish

[ ] Auto shops and transport · 0/3 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I170-da · /industries/auto-body-shops → Danish

- [ ] **Live in da**
- **English page:** [invoice app for auto body shops](../industries.md#i170--industriesauto-body-shops) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [auto body shops, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Insurance jobs with deductibles and supplements, customer-pay work, sublets, invoicing at pickup. Honest: no estimating software (CCC, Mitchell).
- **Don't:** The template's content (/templates/auto-body, /templates/paintless-dent-repair): link it, don't repeat it; features outside BRAND.md §10.

### I172-da · /industries/tire-shops → Danish

- [ ] **Live in da**
- **English page:** [invoice app for tire shops](../industries.md#i172--industriestire-shops) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [tire shops, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Tyres, mounting, disposal fees, seasonal changeovers and storage (EU), fleet accounts monthly.
- **Don't:** The template's content (/templates/tire-service): link it, don't repeat it; features outside BRAND.md §10.

### I177-da · /industries/freight-brokers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for freight brokers](../industries.md#i177--industriesfreight-brokers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [freight brokers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Invoicing shippers per load with accessorials, after the POD. Honest: no TMS, load board or carrier payments.
- **Don't:** The template's content (/templates/freight-broker): link it, don't repeat it; features outside BRAND.md §10.

## I180–I190 in Danish

[ ] Professional services · 0/6 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I180-da · /industries/accountants → Danish

- [ ] **Live in da**
- **English page:** [invoice app for accountants](../industries.md#i180--industriesaccountants) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [accountants, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Small practices and solo accountants: fixed-fee packages, year-end work, advisory hours. Honest: they already have practice software; the angle is quick one-off invoices and foreign clients.
- **Don't:** The template's content (/templates/accounting): link it, don't repeat it; features outside BRAND.md §10.

### I181-da · /industries/financial-advisors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for financial advisors](../industries.md#i181--industriesfinancial-advisors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [financial advisors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Fee-only planners: plan fees, hourly, quarterly retainers by duplicating the invoice; disclosures hedged.
- **Don't:** The template's content (/templates/financial-advisor): link it, don't repeat it; features outside BRAND.md §10.

### I182-da · /industries/recruiters → Danish

- [ ] **Live in da**
- **English page:** [invoice app for recruiters](../industries.md#i182--industriesrecruiters) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [recruiters, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Placement fees on the start date, retained search stages, guarantee periods, VAT on fees.
- **Don't:** The template's content (/templates/recruitment): link it, don't repeat it; features outside BRAND.md §10.

### I183-da · /industries/staffing-agencies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for staffing agencies](../industries.md#i183--industriesstaffing-agencies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [staffing agencies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Weekly invoices from approved timesheets per client. Honest: no timesheets or payroll; small agencies with a few clients.
- **Don't:** The template's content (/templates/staffing-agency): link it, don't repeat it; features outside BRAND.md §10.

### I188-da · /industries/msps → Danish

- [ ] **Live in da**
- **English page:** [invoice app for msps](../industries.md#i188--industriesmsps) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [msps, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Small MSPs: monthly per-user or per-device plans (duplicate monthly), project work, hardware resale. Honest: no PSA or RMM integration.
- **Don't:** The template's content (/templates/managed-it-services-invoice, /templates/it-services): link it, don't repeat it; features outside BRAND.md §10.

### I189-da · /industries/engineering-firms → Danish

- [ ] **Live in da**
- **English page:** [invoice app for engineering firms](../industries.md#i189--industriesengineering-firms) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [engineering firms, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Small consulting engineers: inspection fees, project phases, stamped drawings, reimbursables.
- **Don't:** The template's content (/templates/engineering): link it, don't repeat it; features outside BRAND.md §10.

## I191–I200 in Danish

[ ] Events, food and travel · 0/5 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I193-da · /industries/travel-agents → Danish

- [ ] **Live in da**
- **English page:** [invoice app for travel agents](../industries.md#i193--industriestravel-agents) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [travel agents, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Planning fees, service fees, deposits and final payments; supplier bookings stay in the booking tools.
- **Don't:** The template's content (/templates/travel-agent): link it, don't repeat it; features outside BRAND.md §10.

### I194-da · /industries/tour-operators → Danish

- [ ] **Live in da**
- **English page:** [invoice app for tour operators](../industries.md#i194--industriestour-operators) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [tour operators, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Private tours and agency bookings, group tiers, entrance fees passed on. Honest: no booking system.
- **Don't:** The template's content (/templates/tour-guide): link it, don't repeat it; features outside BRAND.md §10.

### I196-da · /industries/food-trucks → Danish

- [ ] **Live in da**
- **English page:** [invoice app for food trucks](../industries.md#i196--industriesfood-trucks) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [food trucks, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Private events with minimums and deposits; the POS handles walk-up sales.
- **Don't:** The template's content (/templates/food-truck): link it, don't repeat it; features outside BRAND.md §10.

### I198-da · /industries/wedding-vendors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for wedding vendors](../industries.md#i198--industrieswedding-vendors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [wedding vendors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The umbrella page for wedding businesses (planners, florists, DJs, photographers, decorators): deposit at booking, balance before the date, a final invoice that subtracts the deposit. Link each trade's page.
- **Don't:** The template's content (/templates/deposit-invoice, /templates/final-invoice): link it, don't repeat it; features outside BRAND.md §10.

### I200-da · /industries/event-venues → Danish

- [ ] **Live in da**
- **English page:** [invoice app for event venues](../industries.md#i200--industriesevent-venues) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [event venues, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Small venues: hire fees, F&B minimums, damage deposits, payment schedules. Honest: no booking calendar.
- **Don't:** The template's content (/templates/event-venue): link it, don't repeat it; features outside BRAND.md §10.

## I201–I209 in Danish

[ ] Creative and media · 0/2 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I201-da · /industries/production-companies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for production companies](../industries.md#i201--industriesproduction-companies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [production companies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Small production companies: shoot days, crew and kit, post-production milestones, POs and job numbers.
- **Don't:** The template's content (/templates/film-production): link it, don't repeat it; features outside BRAND.md §10.

### I208-da · /industries/creative-agencies → Danish

- [ ] **Live in da**
- **English page:** [invoice app for creative agencies](../industries.md#i208--industriescreative-agencies) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [creative agencies, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Small branding and design studios: project milestones, retainers, third-party costs. Distinct from marketing agencies (/industries/marketing-agencies: link).
- **Don't:** The template's content (/templates/milestone-invoice, /templates/retainer-invoice): link it, don't repeat it; features outside BRAND.md §10.

## I210–I220 in Danish

[ ] Health, wellness and beauty · 0/2 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I210-da · /industries/physiotherapists → Danish

- [ ] **Live in da**
- **English page:** [invoice app for physiotherapists](../industries.md#i210--industriesphysiotherapists) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [physiotherapists, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Private practice and home visits: per session, packages, health-insurance details on the invoice where clients claim (hedge per country). Honest: no clinical notes or booking.
- **Don't:** The template's content (/templates/physiotherapy): link it, don't repeat it; features outside BRAND.md §10.

### I211-da · /industries/chiropractors → Danish

- [ ] **Live in da**
- **English page:** [invoice app for chiropractors](../industries.md#i211--industrieschiropractors) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [chiropractors, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Cash-pay practices, packages, superbills for insurance (link /templates/therapy).
- **Don't:** The template's content (/templates/chiropractic): link it, don't repeat it; features outside BRAND.md §10.

## I221–I230 in Danish

[ ] Education and childcare · 0/3 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I221-da · /industries/daycare-providers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for daycare providers](../industries.md#i221--industriesdaycare-providers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [daycare providers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Home and small centre daycares: weekly or monthly tuition (duplicate each period), late fees, the tax ID parents need for credits or subsidies (hedge). Honest: no attendance or parent portal.
- **Don't:** The template's content (/templates/daycare): link it, don't repeat it; features outside BRAND.md §10.

### I222-da · /industries/childminders → Danish

- [ ] **Live in da**
- **English page:** [invoice app for childminders](../industries.md#i222--industrieschildminders) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [childminders, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): UK and EU home-based childminders: hours per child, funded hours vs paid hours (hedge), meals and outings.
- **Don't:** The template's content (/templates/daycare, /templates/after-school-program): link it, don't repeat it; features outside BRAND.md §10.

### I225-da · /industries/language-teachers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for language teachers](../industries.md#i225--industrieslanguage-teachers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [language teachers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Lesson packages, company classes, online students abroad (currencies).
- **Don't:** The template's content (/templates/language-lessons): link it, don't repeat it; features outside BRAND.md §10.

## I231–I239 in Danish

[ ] Animals, farms and outdoors · 0/1 live in da

- **For every industry page:** A day in the job in that country, local line items and prices, local tax and licensing notes (hedged); "invoices in your language", never "the app in your language".

### I231-da · /industries/dog-groomers → Danish

- [ ] **Live in da**
- **English page:** [invoice app for dog groomers](../industries.md#i231--industriesdog-groomers) (planned: write the English page first)
- **Search words:** "faktureringsprogram til [dog groomers, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Takes 'dog grooming invoice' from /industries/pet-care (dog walkers and sitters stay there): per dog by size and coat, add-ons, mobile vans invoicing in the driveway.
- **Don't:** The template's content (/templates/dog-grooming): link it, don't repeat it; features outside BRAND.md §10.

## B1–B20 in Danish

[ ] Billing types I · 0/17 live in da

- **For every template (billing type) page:** How this billing type works there (deposit and final invoice rules, VAT on deposits), a sample in the local currency; link the local trade template.

### B2-da · /templates/catering-deposit-invoice → Danish

- [ ] **Live in da**
- **English page:** [catering deposit invoice](../billing.md#b2--templatescatering-deposit-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "catering deposit invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The deposit that locks a catering date: deposit size, the final headcount deadline and how the final invoice adjusts to the guaranteed count, a tasting fee credited against the deposit, cancellation windows. Sample: a 120-guest wedding deposit.
- **Don't:** Per-head menu pricing, service charge vs gratuity, staffing lines (owned by /templates/catering).

### B3-da · /templates/contractor-deposit-invoice → Danish

- [ ] **Live in da**
- **English page:** [contractor deposit invoice](../billing.md#b3--templatescontractor-deposit-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "contractor deposit invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The down payment a contractor takes before starting: what it pays for (materials, scheduling), how big it may be (some states cap home-improvement down payments, e.g. California: $1,000 or 10% of the contract price, whichever is less, Business and Professions Code §7159.5; verify and date it), a materials deposit vs a booking deposit, what the contract should say. Sample: a kitchen job deposit.
- **Don't:** Progress billing and retainage (owned by /templates/construction-progress-invoice); general construction fields (/templates/construction).

### B4-da · /templates/roofing-deposit-invoice → Danish

- [ ] **Live in da**
- **English page:** [roofing deposit invoice](../billing.md#b4--templatesroofing-deposit-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "roofing deposit invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The deposit before a roof job: ordering shingles and materials, scheduling around weather, insurance-claim jobs (homeowner deductible, insurer's first and final checks, hedged), what happens to the deposit if the job is delayed. Sample: a full re-roof materials deposit.
- **Don't:** Roofing line items per square, tear-off and disposal (owned by /templates/roofing).

### B5-da · /templates/painting-deposit-invoice → Danish

- [ ] **Live in da**
- **English page:** [painting deposit invoice](../billing.md#b5--templatespainting-deposit-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "painting deposit invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The deposit a painter takes for paint and the booked days: color selection before ordering, change orders after the deposit, interior vs exterior weather terms. Sample: an exterior repaint deposit.
- **Don't:** Per-room and per-square-foot pricing, prep lines (owned by /templates/painting).

### B7-da · /templates/construction-progress-invoice → Danish

- [ ] **Live in da**
- **English page:** [construction progress invoice](../billing.md#b7--templatesconstruction-progress-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "construction progress invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Progress billing: invoicing by percentage complete or by milestone against a schedule of values, retainage (often 5–10% held until completion), change orders on their own lines, lien waivers (hedged, state rules vary); the AIA G702/G703 forms exist as an industry standard, but this is a plain invoice. Sample: the 3rd progress invoice of a home addition with previous payments shown.
- **Don't:** Deposits and down payments (owned by /templates/contractor-deposit-invoice); general construction fields (/templates/construction).

### B8-da · /templates/web-development-milestone-invoice → Danish

- [ ] **Live in da**
- **English page:** [web development milestone invoice](../billing.md#b8--templatesweb-development-milestone-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "web development milestone invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Billing a website project in milestones (discovery, design, build, launch): what counts as done (acceptance), revision rounds, scope changes as new lines, deposit at the start. Sample: milestone 2 of 4.
- **Don't:** Monthly maintenance retainers (owned by /templates/web-development-retainer-invoice); general web development fields (/templates/web-development).

### B9-da · /templates/video-production-milestone-invoice → Danish

- [ ] **Live in da**
- **English page:** [video production milestone invoice](../billing.md#b9--templatesvideo-production-milestone-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "video production milestone invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Billing a video project in stages: pre-production, shoot days, edit and revision rounds, delivery; what each milestone includes, extra revision rounds as lines, usage terms per stage. Sample: the post-production milestone.
- **Don't:** Day rates, crew and usage rights (owned by /templates/videography).

### B10-da · /templates/consulting-hourly-invoice → Danish

- [ ] **Live in da**
- **English page:** [consulting hourly invoice](../billing.md#b10--templatesconsulting-hourly-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "consulting hourly invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hourly consulting invoices: hours × rate, billing increments (e.g. 0.25 h), how much detail per entry, minimum billing, travel time; hours come from your own timesheet (the app doesn't track time); link the free hours calculator. Sample: a month of advisory hours.
- **Don't:** Retainers (owned by /templates/consulting-retainer-invoice); setting your rate (the rate calculator in /tools); general consulting fields (/templates/consulting).

### B11-da · /templates/virtual-assistant-hourly-invoice → Danish

- [ ] **Live in da**
- **English page:** [virtual assistant hourly invoice](../billing.md#b11--templatesvirtual-assistant-hourly-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "virtual assistant hourly invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hourly VA invoices: hours by task category, pre-paid blocks of hours vs billing after, time zones and response times, tools and subscriptions passed through. Sample: a two-week period for one client.
- **Don't:** General VA fields (owned by /templates/virtual-assistant); the app pitch for VAs (/industries/virtual-assistants).

### B12-da · /templates/handyman-hourly-invoice → Danish

- [ ] **Live in da**
- **English page:** [handyman hourly invoice](../billing.md#b12--templateshandyman-hourly-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "handyman hourly invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hourly handyman billing: hourly vs flat per job, minimum charge (often 1–2 hours), trip charge, materials at cost or with a markup, rounding. Sample: a half-day of small repairs.
- **Don't:** General handyman invoice fields (owned by /templates/handyman).

### B13-da · /templates/bookkeeping-hourly-invoice → Danish

- [ ] **Live in da**
- **English page:** [bookkeeping hourly invoice](../billing.md#b13--templatesbookkeeping-hourly-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "bookkeeping hourly invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hourly bookkeeping: catch-up and clean-up work billed by the hour vs the usual monthly fixed fee, what to list per entry, year-end extras. Sample: a catch-up project of 3 months of books.
- **Don't:** The monthly fixed-fee bookkeeping invoice (owned by /templates/bookkeeping).

### B15-da · /templates/electrical-labor-and-materials-invoice → Danish

- [ ] **Live in da**
- **English page:** [electrical labor and materials invoice](../billing.md#b15--templateselectrical-labor-and-materials-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "electrical labor and materials invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Labor and materials for electricians: wire by the foot, devices and fixtures (supplied by you or the customer), permit fees as a pass-through line, labor hours; tax on materials vs labor (state rules, one tax rate per invoice). Sample: a panel upgrade.
- **Don't:** General electrician invoice fields (owned by /templates/electrician).

### B16-da · /templates/hvac-labor-and-materials-invoice → Danish

- [ ] **Live in da**
- **English page:** [hvac labor and materials invoice](../billing.md#b16--templateshvac-labor-and-materials-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "hvac labor and materials invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Labor and materials for HVAC: equipment, refrigerant by the pound, parts, labor hours, warranty registration, disposal of old units; tax rules hedged. Sample: an AC condenser replacement.
- **Don't:** General HVAC invoice fields and maintenance plans (owned by /templates/hvac).

### B17-da · /templates/landscaping-labor-and-materials-invoice → Danish

- [ ] **Live in da**
- **English page:** [landscaping labor and materials invoice](../billing.md#b17--templateslandscaping-labor-and-materials-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "landscaping labor and materials invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Labor and materials for landscaping projects: plants, soil and mulch by the cubic yard, stone by the ton, crew hours, equipment and disposal fees. Sample: a new front-yard bed install.
- **Don't:** Recurring lawn care visits and general landscaping fields (owned by /templates/landscaping).

### B18-da · /templates/consulting-retainer-invoice → Danish

- [ ] **Live in da**
- **English page:** [consulting retainer invoice](../billing.md#b18--templatesconsulting-retainer-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "consulting retainer invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Monthly consulting retainers: paying for availability vs a block of hours, invoicing at the start of the month, unused hours (roll over or not), the overage rate; in the app, duplicate last month's invoice. Sample: a monthly advisory retainer with an overage line.
- **Don't:** Hourly billing (owned by /templates/consulting-hourly-invoice); general consulting fields (/templates/consulting).

### B19-da · /templates/social-media-retainer-invoice → Danish

- [ ] **Live in da**
- **English page:** [social media retainer invoice](../billing.md#b19--templatessocial-media-retainer-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "social media retainer invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Monthly social media retainers: the management fee, what's included (posts, platforms, reports), ad spend billed separately as a pass-through, extras (shoots, campaigns). Sample: a monthly retainer with ad spend on its own line.
- **Don't:** General social media manager invoice fields (owned by /templates/social-media-management).

### B20-da · /templates/web-development-retainer-invoice → Danish

- [ ] **Live in da**
- **English page:** [website maintenance retainer invoice](../billing.md#b20--templatesweb-development-retainer-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "website maintenance retainer invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Website maintenance retainers: hosting, updates and backups, a number of support hours, response times, extra hours at a set rate; billed monthly by duplicating the last invoice. Sample: a monthly care plan.
- **Don't:** Project milestones (owned by /templates/web-development-milestone-invoice); general web development fields (/templates/web-development).

## B21–B40 in Danish

[ ] Billing types II · 0/20 live in da

- **For every template (billing type) page:** How this billing type works there (deposit and final invoice rules, VAT on deposits), a sample in the local currency; link the local trade template.

### B21-da · /templates/tattoo-deposit-invoice → Danish

- [ ] **Live in da**
- **English page:** [tattoo deposit invoice](../billing.md#b21--templatestattoo-deposit-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "tattoo deposit invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The booking deposit, non-refundable terms, applied to the final session.
- **Don't:** General fields of the trade (owned by /templates/tattoo): one sentence and a link.

### B22-da · /templates/cake-deposit-invoice → Danish

- [ ] **Live in da**
- **English page:** [cake deposit invoice](../billing.md#b22--templatescake-deposit-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "cake deposit invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The order deposit, the final design date, delivery balance.
- **Don't:** General fields of the trade (owned by /templates/bakery): one sentence and a link.

### B23-da · /templates/band-deposit-invoice → Danish

- [ ] **Live in da**
- **English page:** [band deposit invoice](../billing.md#b23--templatesband-deposit-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "band deposit invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Holding the date, the balance before the gig, cancellation.
- **Don't:** General fields of the trade (owned by /templates/musician): one sentence and a link.

### B24-da · /templates/event-planner-deposit-invoice → Danish

- [ ] **Live in da**
- **English page:** [event planner deposit invoice](../billing.md#b24--templatesevent-planner-deposit-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "event planner deposit invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The retainer at booking, payment schedule to the event.
- **Don't:** General fields of the trade (owned by /templates/event-planning): one sentence and a link.

### B25-da · /templates/florist-deposit-invoice → Danish

- [ ] **Live in da**
- **English page:** [wedding florist deposit invoice](../billing.md#b25--templatesflorist-deposit-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "wedding florist deposit invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The deposit, final counts, price changes for seasonal flowers.
- **Don't:** General fields of the trade (owned by /templates/florist): one sentence and a link.

### B26-da · /templates/makeup-artist-deposit-invoice → Danish

- [ ] **Live in da**
- **English page:** [makeup artist deposit invoice](../billing.md#b26--templatesmakeup-artist-deposit-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "makeup artist deposit invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The bridal booking deposit, trial, balance on the day.
- **Don't:** General fields of the trade (owned by /templates/makeup-artist): one sentence and a link.

### B27-da · /templates/interior-design-retainer-invoice → Danish

- [ ] **Live in da**
- **English page:** [interior design retainer invoice](../billing.md#b27--templatesinterior-design-retainer-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "interior design retainer invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The retainer applied to hours, procurement deposits.
- **Don't:** General fields of the trade (owned by /templates/interior-design): one sentence and a link.

### B28-da · /templates/app-development-milestone-invoice → Danish

- [ ] **Live in da**
- **English page:** [app development milestone invoice](../billing.md#b28--templatesapp-development-milestone-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "app development milestone invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Milestones by build stage, acceptance, app store launch.
- **Don't:** General fields of the trade (owned by /templates/app-development): one sentence and a link.

### B29-da · /templates/remodeling-progress-invoice → Danish

- [ ] **Live in da**
- **English page:** [remodeling progress invoice](../billing.md#b29--templatesremodeling-progress-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "remodeling progress invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Stages (demo, rough-in, finishes), change orders, retainage.
- **Don't:** General fields of the trade (owned by /templates/remodeling): one sentence and a link.

### B30-da · /templates/change-order-invoice → Danish

- [ ] **Live in da**
- **English page:** [construction change order invoice](../billing.md#b30--templateschange-order-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "construction change order invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): What changed, the price and time impact, signed approval before work.
- **Don't:** General fields of the trade (owned by /templates/construction): one sentence and a link.

### B31-da · /templates/managed-it-services-invoice → Danish

- [ ] **Live in da**
- **English page:** [managed it services invoice](../billing.md#b31--templatesmanaged-it-services-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "managed it services invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per device or user per month, included hours, projects extra; duplicate monthly.
- **Don't:** General fields of the trade (owned by /templates/it-services): one sentence and a link.

### B32-da · /templates/tutoring-package-invoice → Danish

- [ ] **Live in da**
- **English page:** [tutoring package invoice](../billing.md#b32--templatestutoring-package-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "tutoring package invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Prepaid packages, sessions used, expiry.
- **Don't:** General fields of the trade (owned by /templates/tutoring): one sentence and a link.

### B33-da · /templates/house-cleaning-hourly-invoice → Danish

- [ ] **Live in da**
- **English page:** [house cleaning hourly invoice](../billing.md#b33--templateshouse-cleaning-hourly-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "house cleaning hourly invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hours per cleaner, minimums, supplies.
- **Don't:** General fields of the trade (owned by /templates/cleaning-services): one sentence and a link.

### B34-da · /templates/translation-per-word-invoice → Danish

- [ ] **Live in da**
- **English page:** [translation per word invoice](../billing.md#b34--templatestranslation-per-word-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "translation per word invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Word counts (source or target), minimum fee, rush.
- **Don't:** General fields of the trade (owned by /templates/translation): one sentence and a link.

### B35-da · /templates/copywriting-per-word-invoice → Danish

- [ ] **Live in da**
- **English page:** [copywriting per word invoice](../billing.md#b35--templatescopywriting-per-word-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "copywriting per word invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Per word vs per piece, revisions, kill fee.
- **Don't:** General fields of the trade (owned by /templates/copywriting): one sentence and a link.

### B36-da · /templates/roofing-labor-and-materials-invoice → Danish

- [ ] **Live in da**
- **English page:** [roofing labor and materials invoice](../billing.md#b36--templatesroofing-labor-and-materials-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "roofing labor and materials invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Squares, underlayment, flashing, labor, disposal.
- **Don't:** General fields of the trade (owned by /templates/roofing): one sentence and a link.

### B37-da · /templates/flooring-labor-and-materials-invoice → Danish

- [ ] **Live in da**
- **English page:** [flooring labor and materials invoice](../billing.md#b37--templatesflooring-labor-and-materials-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "flooring labor and materials invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Square feet of material plus waste, underlayment, labor per sq ft.
- **Don't:** General fields of the trade (owned by /templates/flooring): one sentence and a link.

### B38-da · /templates/carpentry-labor-and-materials-invoice → Danish

- [ ] **Live in da**
- **English page:** [carpentry labor and materials invoice](../billing.md#b38--templatescarpentry-labor-and-materials-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "carpentry labor and materials invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Lumber and hardware, labor hours, finish work.
- **Don't:** General fields of the trade (owned by /templates/carpentry): one sentence and a link.

### B39-da · /templates/painting-labor-and-materials-invoice → Danish

- [ ] **Live in da**
- **English page:** [painting labor and materials invoice](../billing.md#b39--templatespainting-labor-and-materials-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "painting labor and materials invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Gallons and supplies, labor per room or hour, prep.
- **Don't:** General fields of the trade (owned by /templates/painting): one sentence and a link.

### B40-da · /templates/monthly-pool-service-invoice → Danish

- [ ] **Live in da**
- **English page:** [monthly pool service invoice](../billing.md#b40--templatesmonthly-pool-service-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "monthly pool service invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Weekly visits per month, chemicals, repairs extra; duplicate monthly.
- **Don't:** General fields of the trade (owned by /templates/pool-service): one sentence and a link.

## D1–D20 in Danish

[ ] Invoice types: the general documents · 10/11 live in da

- **For every template (invoice type) page:** This document under that country's rules (the local terms list): what it must show there, the law or tax office as the source with the date checked.

### D1-da · /templates/deposit-invoice → Danish

- [x] **Live in da**: /da/skabeloner/acontofaktura
- **English page:** [deposit invoice template](https://invoicor.com/templates/deposit-invoice) (live: use it as the source)
- **Search words:** the Danish term for "deposit invoice template"; known local terms: Anzahlungsrechnung (de), aanbetalingsfactuur (nl), facture d'acompte (fr), factura de anticipo (es)
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The general deposit invoice: part of the price before work starts. What it must show (that it's a deposit, the full job price, the share asked, what it secures, when the rest is due, refundable or not), its own invoice number, and how the final invoice subtracts it (a negative line: 'Less deposit, invoice #…'). In many VAT countries VAT is due on the deposit when it's paid (hedge; check the local rule). Sample: 30% of a $4,000 job. A 'by trade' section links the trade deposit pages.
- **Don't:** Trade specifics (the *-deposit-invoice pages); how much to ask (the deposit calculator); any claim that the app tracks deposits (it doesn't).

- ~~**D2-da** /templates/final-invoice~~ skipped in da: parked 2026-11-28 (demand gate, da): weak: no Danish templates, only an ERP help page and the AB 18 rules; the acontofaktura page explains the final invoice

### D3-da · /templates/milestone-invoice → Danish

- [x] **Live in da**: /da/skabeloner/delfaktura
- **English page:** [milestone invoice template](https://invoicor.com/templates/milestone-invoice) (live: use it as the source)
- **Search words:** the Danish term for "milestone invoice template"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): A project billed in agreed stages (design 30%, build 50%, launch 20%): the milestone and the contract it's from, what was delivered and accepted, its share of the total, what's been paid so far. Milestones are deliverables; progress billing is % complete (construction, its own page). Sample: milestone 2 of 3 on a $9,000 project.
- **Don't:** Construction progress and retainage (/templates/construction-progress-invoice); the web, app and video milestone pages (trade specifics).

### D4-da · /templates/hourly-invoice → Danish

- [x] **Live in da**: /da/skabeloner/faktura-timer
- **English page:** [hourly invoice template](https://invoicor.com/templates/hourly-invoice) (live: use it as the source)
- **Search words:** the Danish term for "hourly invoice template"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Hours × rate for any work: hours by day or by task (a timesheet summary on the invoice), rounding and minimum increments, different rates (standard, rush, travel), a cap agreed upfront. The app has no timer: you enter the hours you tracked; the hours calculator adds up times. Sample: 3 dates at 2 rates.
- **Don't:** The trade hourly pages (consulting, handyman, VA, bookkeeping, cleaning, moving); setting your rate (the hourly rate calculator).

- ~~**D6-da** /templates/retainer-invoice~~ skipped in da: parked 2026-11-28 (demand gate, da): no Danish term; results are English blogs

### D7-da · /templates/monthly-invoice → Danish

- [x] **Live in da**: /da/skabeloner/abonnementsfaktura
- **English page:** [monthly invoice template](https://invoicor.com/templates/monthly-invoice) (live: use it as the source)
- **Search words:** the Danish term for "monthly invoice template"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): One invoice a month for ongoing service (cleaning, lawn care, pools, lessons, equipment): the service period, visits or units that month, a flat fee or per visit, skipped visits credited, the due date. With the app: duplicate last month's invoice, change the period and the number. Sample: October, 4 weekly visits, 1 skipped and credited.
- **Don't:** Retainers (/templates/retainer-invoice); the trade monthly pages (lawn care, pool, cleaning, music lessons); any promise of automatic recurring invoices (the app doesn't send them).

### D8-da · /templates/labor-and-materials-invoice → Danish

- [x] **Live in da**: /da/skabeloner/faktura-arbejdsloen-og-materialer
- **English page:** [labor and materials invoice template](https://invoicor.com/templates/labor-and-materials-invoice) (live: use it as the source)
- **Search words:** the Danish term for "labor and materials invoice template"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The general labor + materials invoice for any trade: labor lines (hours × rate or a flat price), material lines (quantity, unit, unit price), markup on materials (shown or built in), trip and disposal fees, and where tax applies (in many US states materials are taxed and labor isn't: hedge). Time and materials vs a fixed price. Sample: a repair with 3 labor hours and 5 material lines. A 'by trade' section links the trade versions.
- **Don't:** Trade materials in depth (the plumbing, electrical, HVAC … labor and materials pages); markup math (the markup calculator).

### D9-da · /templates/service-invoice → Danish

- [x] **Live in da**: /da/skabeloner/faktura-ydelser
- **English page:** [service invoice template](https://invoicor.com/templates/service-invoice) (live: use it as the source)
- **Search words:** the Danish term for "service invoice template"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Invoicing services rather than goods, for any business: a description the client recognises (what, when, for whom), service date vs invoice date, hours, visits or a flat fee, tax on services (often different from goods: hedge), payment terms. Sample: 3 service lines. 'Find your trade' links to the templates hub.
- **Don't:** Any trade's specifics (the trade templates); selling goods (/templates/sales-invoice).

### D10-da · /templates/sales-invoice → Danish

- [ ] **Live in da**: /da/skabeloner/salgsfaktura
- **English page:** [sales invoice template](https://invoicor.com/templates/sales-invoice) (live: use it as the source)
- **Search words:** the Danish term for "sales invoice template"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Selling goods: item and SKU, quantity, unit price, discount, shipping, sales tax or VAT on goods, delivery date and address, returns terms. How it differs from a receipt (already paid) and a commercial invoice (export). Sample: 4 products + shipping, for makers, resellers and B2B orders.
- **Don't:** Export and customs (/templates/commercial-invoice); receipts (the receipt generator).

### D11-da · /templates/commercial-invoice → Danish

- [x] **Live in da**: /da/skabeloner/handelsfaktura
- **English page:** [commercial invoice template](https://invoicor.com/templates/commercial-invoice) (live: use it as the source)
- **Search words:** the Danish term for "commercial invoice template"; known local terms: Handelsrechnung (de), handelsfactuur (nl), facture commerciale (fr), factura comercial (es)
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The invoice that travels with goods across a border: seller, buyer and consignee, a precise description per item, HS code, country of origin, quantity, weight, value and currency, Incoterms, reason for export, a signed declaration. Honest: Invoicor makes the invoice PDF; HS codes and origin go in the item lines or notes; carriers and customs may want their own forms too. Sample: 3 items shipped from the UK to the US (duties hedged).
- **Don't:** Customs advice beyond the fields (link the customs authority); the EU reverse charge (/reverse-charge-invoice).

### D14-da · /templates/expense-reimbursement-invoice → Danish

- [x] **Live in da**: /da/skabeloner/udlaeg-faktura
- **English page:** [reimbursement invoice template](https://invoicor.com/templates/expense-reimbursement-invoice) (live: use it as the source)
- **Search words:** the Danish term for "reimbursement invoice template"; known local terms: Auslagen / durchlaufende Posten (de), doorbelasten kosten (nl), débours (fr)
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Passing costs on to a client: what you paid (travel, materials, fees), at cost or with a markup (per the contract), receipts kept and listed, and the tax difference between a disbursement paid in the client's name (often outside VAT) and a rebilled cost (part of your price): hedge, with the HMRC guidance as the English example (cite and date).
- **Don't:** Mileage (/templates/mileage-invoice); employee expense reports.

### D15-da · /templates/no-vat-invoice → Danish

- [x] **Live in da**: /da/skabeloner/faktura-uden-moms
- **English page:** [invoice without vat template](https://invoicor.com/templates/no-vat-invoice) (live: use it as the source)
- **Search words:** the Danish term for "invoice without vat template"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): For sellers below the VAT threshold or exempt: what an invoice without VAT must and mustn't show (no VAT line, no VAT number, the wording a country requires), why the client can't reclaim VAT on it, what changes when you cross the threshold. English examples: the UK (not VAT registered: cite HMRC, date it) and Australia (not registered for GST, so it isn't a 'tax invoice'). Sample with the note and no tax line.
- **Don't:** Exempt services by country in detail (the local versions); VAT numbers in general (the country pages).

### D16-da · /templates/freelance-invoice → Danish

- [x] **Live in da**: /da/skabeloner/freelance-faktura
- **English page:** [freelance invoice template](https://invoicor.com/templates/freelance-invoice) (live: use it as the source)
- **Search words:** the Danish term for "freelance invoice template"; known local terms: Rechnung Freiberufler / Selbstständige (de), factuur zzp (nl), facture auto-entrepreneur (fr), factura autónomo (es)
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Freelancers in any field: what the client's accounts team needs (your legal name, address, tax ID or UTR where asked, their PO number, bank details), project, hourly or day-rate lines, usage rights when you sell creative work, VAT if registered or the no-VAT note, payment terms from the contract. UK sole traders and the self-employed use the same document. Sample: a project fee + 2 extra hours. A 'by field' section links the trade templates.
- **Don't:** Field specifics (freelance design, copywriting, web development, translation …); US 1099 detail (/templates/independent-contractor-invoice).

- ~~**D18-da** /templates/subcontractor-invoice~~ skipped in da: parked 2026-11-28 (demand gate, da): weak, and Denmark has no domestic reverse charge for building (momsloven § 46): a Danish subcontractor invoices with 25 % moms, so the page would add nothing over the other pages

## D21–D30 in Danish

[ ] Invoice types II: special cases (self-billing, revised, paid, PO …) · 0/8 live in da

- **For every template (invoice type) page:** This document under that country's rules (the local terms list): what it must show there, the law or tax office as the source with the date checked.

### D21-da · /templates/self-billing-invoice → Danish

- [ ] **Live in da**
- **English page:** [self billing invoice template](../types.md#d21--templatesself-billing-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "self billing invoice template"; known local terms: Gutschrift im Sinne des UStG (de), self-billing / autofacturation (fr): check the local word
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The customer writes the invoice for the supplier (common with subcontractors, couriers, growers, platforms): the self-billing agreement it needs, the words 'self-billing' on the invoice (UK: HMRC VAT Notice 700/62; EU: Art. 224 VAT Directive: cite and date), the supplier's VAT number, who keeps what. Be honest: Invoicor has no 'self-billing' document type; say what to write in the notes. Sample: a courier firm self-billing a driver for a month of drops.
- **Don't:** The subcontractor invoice (/templates/subcontractor-invoice: link it); the reverse charge (/reverse-charge-invoice); credit notes (/free-credit-note-generator).

### D22-da · /templates/itemized-invoice → Danish

- [ ] **Live in da**
- **English page:** [itemized invoice template](../types.md#d22--templatesitemized-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "itemized invoice template"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Every part, hour and fee on its own line with quantity, unit and unit price: when clients, insurers or the tax office ask for it, how to group lines so it stays readable, discounts per line vs on the total (the app has one discount on the total and one tax rate per invoice: say so), line limits (Free 10, Starter 25, Pro 50: BRAND.md). Sample: a 14-line appliance repair for an insurance claim.
- **Don't:** Labor and materials split (/templates/labor-and-materials-invoice: link it); trade templates' own line items.

### D23-da · /templates/paid-invoice → Danish

- [ ] **Live in da**
- **English page:** [paid invoice template](../types.md#d23--templatespaid-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "paid invoice template"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): An invoice that shows it's settled: 'PAID' with the date and method, amount paid and balance zero, when a client wants a paid invoice instead of a receipt (expense claims, warranties), cash sales. The app has a paid status (BRAND.md; check whether the PDF shows it before claiming). Sample: a $640 job paid by card on the day.
- **Don't:** The receipt (/free-receipt-generator: link it, and say the difference in two lines); the final invoice after a deposit (/templates/final-invoice).

### D24-da · /templates/revised-invoice → Danish

- [ ] **Live in da**
- **English page:** [revised invoice template](../types.md#d24--templatesrevised-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "revised invoice template"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Fixing an invoice already sent: when a new version with a note is fine and when the rules want a credit note plus a new invoice (VAT-registered sellers: cite and date, hedge per country), keeping the number trail, 'This replaces invoice 1042'. In Invoicor a sent invoice is locked: duplicate it, fix it, send it (BRAND.md). Sample: a wrong hourly rate corrected on a consulting invoice.
- **Don't:** Credit notes in depth (/free-credit-note-generator: link it); invoice numbering (/tools/invoice-number-generator).

### D25-da · /templates/cancellation-fee-invoice → Danish

- [ ] **Live in da**
- **English page:** [cancellation fee invoice template](../types.md#d25--templatescancellation-fee-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "cancellation fee invoice template"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Billing a client who cancels late or doesn't show: the clause it rests on (quote it on the invoice), kept deposits vs a new fee, whether VAT or sales tax applies to cancellation fees (EU: often yes since the 2021 CJEU rulings: hedge, check per country), reasonable amounts. Sample: a photographer's 50% fee for a wedding cancelled 3 weeks out.
- **Don't:** Deposits (/templates/deposit-invoice: link it); past due invoices (/templates/past-due-invoice).

### D27-da · /templates/purchase-order-invoice → Danish

- [ ] **Live in da**
- **English page:** [purchase order invoice template](../types.md#d27--templatespurchase-order-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "purchase order invoice template"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Billing a company that issued a purchase order: the PO number where their accounts team looks for it, the same item descriptions and prices as the PO, partial deliveries against one PO, why invoices without a PO get stuck (three-way match: hedge). Where to put the PO number in Invoicor (check: a reference field or the notes). Sample: a print job delivered in two parts against one PO.
- **Don't:** Purchase orders themselves (not an Invoicor document); net terms (/tools/due-date-calculator: link it).

### D29-da · /templates/pro-bono-invoice → Danish

- [ ] **Live in da**
- **English page:** [pro bono invoice template](../types.md#d29--templatespro-bono-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "pro bono invoice template"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Showing the value of free work: the normal price per line, a 100% discount, a total of 0, why (the client sees the value; some charities want it for their records; your own records). Tax: donated services are usually not deductible as a gift (US IRS: hedge, cite); VAT on free services varies (hedge). Sample: a designer's free logo for a local food bank.
- **Don't:** Nonprofit invoices (/templates/nonprofit-invoice: link it); discounts in general (/tools/discount-calculator).

### D30-da · /templates/royalty-invoice → Danish

- [ ] **Live in da**
- **English page:** [royalty invoice template](../types.md#d30--templatesroyalty-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "royalty invoice template"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Billing for use rather than work: the licence (what, where, how long), the royalty basis (a fixed fee, per unit sold, or a percentage of a reported amount, with the period and the statement it rests on), withholding tax on cross-border royalties (hedge, treaties), VAT on licences (a service: reverse charge B2B in the EU). Sample: a photographer's licence for a year of web use plus a quarterly royalty.
- **Don't:** Photography templates (link /templates/photography); international invoices (/templates/international-invoice).

## TL1–TL4 in Danish

[x] Free tools built before the plan (hub, VAT, hours, hourly rate) · 4/4 live in da

- **For every tool page:** The local rates and presets (number format, currency, VAT), local units (metric), the local slug in the route table.

### TL1-da · /tools → Danish

- [x] **Live in da**: /da/vaerktoejer
- **English page:** [free invoicing tools](https://invoicor.com/tools) (live: use it as the source)
- **Search words:** "beregn [free invoicing tools, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### TL2-da · /tools/vat-calculator → Danish

- [x] **Live in da**: /da/vaerktoejer/momsberegner
- **English page:** [vat calculator](https://invoicor.com/tools/vat-calculator) (live: use it as the source)
- **Search words:** "beregn [vat, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### TL3-da · /tools/hours-calculator → Danish

- [x] **Live in da**: /da/vaerktoejer/timeberegner
- **English page:** [hours calculator](https://invoicor.com/tools/hours-calculator) (live: use it as the source)
- **Search words:** "beregn [hours, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### TL4-da · /tools/hourly-rate-calculator → Danish

- [x] **Live in da**: /da/vaerktoejer/beregn-timepris
- **English page:** [freelance hourly rate calculator](https://invoicor.com/tools/hourly-rate-calculator) (live: use it as the source)
- **Search words:** "beregn [freelance hourly rate, in Danish]"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

## TL5–TL15 in Danish

[ ] Free tools I · 0/9 live in da

- **For every tool page:** The local rates and presets (number format, currency, VAT), local units (metric), the local slug in the route table.

### TL5-da · /tools/iban-checker → Danish

- [ ] **Live in da**
- **English page:** [iban checker](../tools.md#tl5--toolsiban-checker) (planned: write the English page first)
- **Search words:** "beregn [iban, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Roadmap T3. Check an IBAN in the browser: length per country and the ISO 13616 mod-97 check digits; show the country and the bank code. Say plainly: it catches typos, it doesn't prove who owns the account (since October 2025 EU banks check the name for SEPA transfers: Verification of Payee).

### TL6-da · /tools/late-payment-interest-calculator → Danish

- [ ] **Live in da**
- **English page:** [late payment interest calculator](../tools.md#tl6--toolslate-payment-interest-calculator) (planned: write the English page first)
- **Search words:** "beregn [late payment interest, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Roadmap T7. Business-to-business late payment interest per country: EU statutory interest (the ECB reference rate + 8 points; + 9 in Germany) and the fixed €40 compensation per invoice; the UK's Late Payment Act (base rate + 8%, fixed sums by debt size); consumer rules differ (e.g. the Dutch WIK scale). Every rate with its source and date; re-check every half year. The result goes onto a reminder invoice in the generator.

### TL7-da · /tools/due-date-calculator → Danish

- [ ] **Live in da**
- **English page:** [invoice due date calculator](../tools.md#tl7--toolsdue-date-calculator) (planned: write the English page first)
- **Search words:** "beregn [invoice due date, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Roadmap T8. Invoice date + terms (due on receipt, Net 7/15/30/60, end of month, end of month + 30) = the due date, with the weekday; explain each term in one line.
- **Don't:** What payment terms mean in depth (not this page's topic).

### TL8-da · /tools/invoice-number-generator → Danish

- [ ] **Live in da**
- **English page:** [invoice number generator](../tools.md#tl8--toolsinvoice-number-generator) (planned: write the English page first)
- **Search words:** "beregn [invoice number, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Roadmap T8. Build an invoice number format (prefix, year, client code, sequence) and show the next 5 numbers; the rules in one paragraph (unique, sequential; in the EU no gaps). Copy to the generator.
- **Don't:** How to number invoices in general (/tools/invoice-number-generator: link it).

### TL9-da · /tools/discount-calculator → Danish

- [ ] **Live in da**
- **English page:** [discount calculator](../tools.md#tl9--toolsdiscount-calculator) (planned: write the English page first)
- **Search words:** "beregn [discount, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Roadmap T8. A discount as a percentage or an amount, before or after tax, with the new total; explain early-payment discounts (e.g. 2/10 net 30).

### TL10-da · /tools/markup-calculator → Danish

- [ ] **Live in da**
- **English page:** [markup calculator](../tools.md#tl10--toolsmarkup-calculator) (planned: write the English page first)
- **Search words:** "beregn [markup, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Roadmap T8. Cost + markup % = price, and the margin that gives; the difference between markup and margin in plain words (link the margin calculator). Useful for parts and materials on trade invoices.

### TL11-da · /tools/profit-margin-calculator → Danish

- [ ] **Live in da**
- **English page:** [profit margin calculator](../tools.md#tl11--toolsprofit-margin-calculator) (planned: write the English page first)
- **Search words:** "beregn [profit margin, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Roadmap T8. Price and cost = margin % and profit; or cost and target margin = price. Link the markup calculator both ways.

### TL12-da · /tools/deposit-calculator → Danish

- [ ] **Live in da**
- **English page:** [deposit calculator](../tools.md#tl12--toolsdeposit-calculator) (planned: write the English page first)
- **Search words:** "beregn [deposit, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The deposit (% or amount) of a job total, the balance due, and both as invoice lines: the deposit invoice and the final invoice with the deposit subtracted, each one click into the generator. Link the deposit templates.

### TL15-da · /tools/vat-number-checker → Danish

- [ ] **Live in da**
- **English page:** [eu vat number checker](../tools.md#tl15--toolsvat-number-checker) (planned: write the English page first)
- **Search words:** "beregn [eu vat number, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Roadmap T5. Checks an EU VAT number with the European Commission's VIES service (and often returns the company name). Needs a small server proxy in invoicor_api with caching and rate limits (browsers can't call VIES directly): a decision first.

## TL16–TL25 in Danish

[ ] Free tools II · 0/5 live in da

- **For every tool page:** The local rates and presets (number format, currency, VAT), local units (metric), the local slug in the route table.

### TL18-da · /tools/day-rate-calculator → Danish

- [ ] **Live in da**
- **English page:** [day rate calculator](../tools.md#tl18--toolsday-rate-calculator) (planned: write the English page first)
- **Search words:** "beregn [day rate, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): A day rate from an hourly rate or a yearly target; half days; link the hourly rate calculator.

### TL21-da · /tools/break-even-calculator → Danish

- [ ] **Live in da**
- **English page:** [break even calculator](../tools.md#tl21--toolsbreak-even-calculator) (planned: write the English page first)
- **Search words:** "beregn [break even, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Fixed costs, price and variable cost = the break-even units and revenue, in plain words.

### TL23-da · /tools/price-increase-calculator → Danish

- [ ] **Live in da**
- **English page:** [price increase calculator](../tools.md#tl23--toolsprice-increase-calculator) (planned: write the English page first)
- **Search words:** "beregn [price increase, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Old and new price = the % change, or a % raise = the new price; a short template line to tell clients.

### TL24-da · /tools/commission-calculator → Danish

- [ ] **Live in da**
- **English page:** [commission calculator](../tools.md#tl24--toolscommission-calculator) (planned: write the English page first)
- **Search words:** "beregn [commission, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Sales × rate (flat or tiered) = the commission to invoice.

### TL25-da · /tools/utilization-rate-calculator → Danish

- [ ] **Live in da**
- **English page:** [utilization rate calculator](../tools.md#tl25--toolsutilization-rate-calculator) (planned: write the English page first)
- **Search words:** "beregn [utilization rate, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Billable vs total hours = utilization, and the income at a rate; link the hours calculator.

## TL26–TL45 in Danish

[ ] Pricing calculators for trades · 0/14 live in da

- **For every tool page:** The local rates and presets (number format, currency, VAT), local units (metric), the local slug in the route table.

### TL26-da · /tools/house-cleaning-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [house cleaning pricing calculator](../tools.md#tl26--toolshouse-cleaning-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [house cleaning pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); the steps in plain words; 'Put on an invoice' fills the generator. By hours (home size → hours × rate × cleaners) or by square feet; extras (oven, fridge, inside windows) as add-ons; first deep clean vs regular visit; supplies. Price per visit and per month.
- **Don't:** The cleaning-services template's content (link it: /templates/cleaning-services); price-per-square-foot math in general (/tools/price-per-square-foot-calculator).

### TL27-da · /tools/lawn-mowing-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [lawn mowing pricing calculator](../tools.md#tl27--toolslawn-mowing-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [lawn mowing pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); the steps in plain words; 'Put on an invoice' fills the generator. Lot size minus house and drive → mowing time per 1,000 sq ft × rate, trimming and edging, travel, a minimum charge; per cut and per month (weekly or every two weeks).
- **Don't:** The landscaping template's content (link it: /templates/landscaping); price-per-square-foot math in general (/tools/price-per-square-foot-calculator).

### TL28-da · /tools/pressure-washing-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [pressure washing pricing calculator](../tools.md#tl28--toolspressure-washing-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [pressure washing pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); the steps in plain words; 'Put on an invoice' fills the generator. Per square foot by surface (driveway, deck, siding, roof soft wash) at the pro's rate per surface, chemicals, a minimum job charge; total and per square foot.
- **Don't:** The pressure-washing template's content (link it: /templates/pressure-washing); price-per-square-foot math in general (/tools/price-per-square-foot-calculator).

### TL29-da · /tools/painting-cost-calculator → Danish

- [ ] **Live in da**
- **English page:** [painting cost calculator](../tools.md#tl29--toolspainting-cost-calculator) (planned: write the English page first)
- **Search words:** "beregn [painting cost, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); the steps in plain words; 'Put on an invoice' fills the generator. Wall area from room sizes minus doors and windows, coats, coverage per gallon (or litre) → paint needed and its cost, labor per square foot or hour, prep and trim, markup on paint.
- **Don't:** The painting template's content (link it: /templates/painting); price-per-square-foot math in general (/tools/price-per-square-foot-calculator).

### TL30-da · /tools/window-cleaning-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [window cleaning pricing calculator](../tools.md#tl30--toolswindow-cleaning-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [window cleaning pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); the steps in plain words; 'Put on an invoice' fills the generator. Per window or pane by type (standard, French, skylight), inside and out, height surcharge per storey, screens and tracks, a minimum charge.
- **Don't:** The window-cleaning template's content (link it: /templates/window-cleaning); price-per-square-foot math in general (/tools/price-per-square-foot-calculator).

### TL31-da · /tools/snow-removal-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [snow plowing pricing calculator](../tools.md#tl31--toolssnow-removal-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [snow plowing pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); the steps in plain words; 'Put on an invoice' fills the generator. Per push, per event or per season: driveway size, depth triggers (over 2 in, over 6 in), salt per bag, walks by hand; a season price = expected events × price per push (hedge: weather varies).
- **Don't:** The snow-removal template's content (link it: /templates/snow-removal); price-per-square-foot math in general (/tools/price-per-square-foot-calculator).

### TL32-da · /tools/carpet-cleaning-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [carpet cleaning pricing calculator](../tools.md#tl32--toolscarpet-cleaning-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [carpet cleaning pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); the steps in plain words; 'Put on an invoice' fills the generator. Per room or per square foot, stairs per step, stain and pet treatment, upholstery pieces, a minimum charge.
- **Don't:** The carpet-cleaning template's content (link it: /templates/carpet-cleaning); price-per-square-foot math in general (/tools/price-per-square-foot-calculator).

### TL33-da · /tools/moving-company-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [moving company pricing calculator](../tools.md#tl33--toolsmoving-company-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [moving company pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); the steps in plain words; 'Put on an invoice' fills the generator. Hourly crew pricing: movers × hours × rate + truck fee + travel time, stairs and long carries, packing materials; local moves only (US interstate moves are regulated: hedge, FMCSA).
- **Don't:** The moving template's content (link it: /templates/moving); price-per-square-foot math in general (/tools/price-per-square-foot-calculator).

### TL34-da · /tools/junk-removal-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [junk removal pricing calculator](../tools.md#tl34--toolsjunk-removal-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [junk removal pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); the steps in plain words; 'Put on an invoice' fills the generator. By truck volume (an eighth up to a full load × the pro's full-load price), heavy items and dump fees per ton, items with their own fees (mattresses, tires, fridges), labor for hard access.
- **Don't:** The junk-removal template's content (link it: /templates/junk-removal); price-per-square-foot math in general (/tools/price-per-square-foot-calculator).

### TL35-da · /tools/photography-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [photography pricing calculator](../tools.md#tl35--toolsphotography-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [photography pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); the steps in plain words; 'Put on an invoice' fills the generator. Cost of doing business: yearly costs (gear, software, insurance) + target income ÷ sessions a year → price per session; editing hours per session; prints and travel as extras. Link the hourly rate calculator.
- **Don't:** The photography template's content (link it: /templates/photography); price-per-square-foot math in general (/tools/price-per-square-foot-calculator).

### TL36-da · /tools/drywall-estimate-calculator → Danish

- [ ] **Live in da**
- **English page:** [drywall estimate calculator](../tools.md#tl36--toolsdrywall-estimate-calculator) (planned: write the English page first)
- **Search words:** "beregn [drywall estimate, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); the steps in plain words; 'Put on an invoice' fills the generator. Sheets from wall and ceiling area + waste, mud, tape and screws per sheet (stated assumptions), hang and finish labor per sheet or square foot, a price step per finish level.
- **Don't:** The drywall template's content (link it: /templates/drywall); price-per-square-foot math in general (/tools/price-per-square-foot-calculator).

### TL41-da · /tools/roofing-estimate-calculator → Danish

- [ ] **Live in da**
- **English page:** [roofing estimate calculator](../tools.md#tl41--toolsroofing-estimate-calculator) (planned: write the English page first)
- **Search words:** "beregn [roofing estimate, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); the steps in plain words; 'Put on an invoice' fills the generator. Footprint × pitch factor → squares, waste by roof complexity, bundles per square, underlayment, tear-off layers, flashing and ridge, labor per square.
- **Don't:** The roofing template's content (link it: /templates/roofing); price-per-square-foot math in general (/tools/price-per-square-foot-calculator).

### TL43-da · /tools/pool-cleaning-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [pool cleaning pricing calculator](../tools.md#tl43--toolspool-cleaning-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [pool cleaning pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); the steps in plain words; 'Put on an invoice' fills the generator. A monthly route price: visits a month × time per visit × rate, chemicals included or billed, pool size and screen enclosure, travel; a green-to-clean as its own price.
- **Don't:** The pool-service template's content (link it: /templates/pool-service); price-per-square-foot math in general (/tools/price-per-square-foot-calculator).

### TL45-da · /tools/cake-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [cake pricing calculator](../tools.md#tl45--toolscake-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [cake pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); the steps in plain words; 'Put on an invoice' fills the generator. Ingredients per recipe (the baker's costs), boxes and boards, decorating hours × hourly rate, overhead per order, margin → price per cake and per serving; cottage-food rules vary (hedge).
- **Don't:** The bakery template's content (link it: /templates/bakery); price-per-square-foot math in general (/tools/price-per-square-foot-calculator).

## TL55–TL62 in Danish

[ ] Tax tools for the self-employed · 0/3 live in da

- **For every tool page:** The local rates and presets (number format, currency, VAT), local units (metric), the local slug in the route table.

### TL58-da · /tools/vat-threshold-checker → Danish

- [ ] **Live in da**
- **English page:** [vat threshold calculator](../tools.md#tl58--toolsvat-threshold-checker) (planned: write the English page first)
- **Search words:** "beregn [vat threshold, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. Rolling 12-month turnover against the threshold (UK first; each language version with its country's threshold and test), the date you'd cross it, what to do next. Source per country, dated.
- **Don't:** What /templates/no-vat-invoice already explains (link it); rates without a source and date.

### TL61-da · /tools/reverse-charge-checker → Danish

- [ ] **Live in da**
- **English page:** [reverse charge checker](../tools.md#tl61--toolsreverse-charge-checker) (planned: write the English page first)
- **Search words:** "beregn [reverse charge, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. A few questions (both businesses VAT-registered? in different EU countries? goods or services? B2B?) → whether the reverse charge applies and the wording to put on the invoice. Source: EU VAT Directive and the national tax offices.
- **Don't:** What /reverse-charge-invoice already explains (link it); rates without a source and date.

### TL62-da · /tools/invoice-requirements-checker → Danish

- [ ] **Live in da**
- **English page:** [invoice requirements checker](../tools.md#tl62--toolsinvoice-requirements-checker) (planned: write the English page first)
- **Search words:** "beregn [invoice requirements, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. Pick your country and situation (VAT registered or not, B2B or B2C, abroad) → the checklist of what your invoice must show, each item with its source; links to that country's page.
- **Don't:** What /templates/no-vat-invoice already explains (link it); rates without a source and date.

## TL63–TL75 in Danish

[ ] Payment fees, terms and payment details · 0/13 live in da

- **For every tool page:** The local rates and presets (number format, currency, VAT), local units (metric), the local slug in the route table.

### TL63-da · /tools/paypal-fee-calculator → Danish

- [ ] **Live in da**
- **English page:** [paypal fee calculator](../tools.md#tl63--toolspaypal-fee-calculator) (planned: write the English page first)
- **Search words:** "beregn [paypal fee, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. PayPal's fees by country and payment type (invoices, goods and services, international, currency conversion), and the reverse: how much to invoice to receive X. Fees from PayPal's own fee page with the date.
- **Don't:** Rates without a source and date; claims the tool can't back up.

### TL64-da · /tools/stripe-fee-calculator → Danish

- [ ] **Live in da**
- **English page:** [stripe fee calculator](../tools.md#tl64--toolsstripe-fee-calculator) (planned: write the English page first)
- **Search words:** "beregn [stripe fee, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. Stripe's card fees by country, international and currency surcharges, invoicing fees, the gross-up. From Stripe's pricing page, dated.
- **Don't:** What /compare/stripe-invoices already explains (link it); rates without a source and date.

### TL65-da · /tools/square-fee-calculator → Danish

- [ ] **Live in da**
- **English page:** [square fee calculator](../tools.md#tl65--toolssquare-fee-calculator) (planned: write the English page first)
- **Search words:** "beregn [square fee, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. Square's fees for invoices, card-present and online, by country, the gross-up. From Square's pricing page, dated.
- **Don't:** What /compare/square-invoices already explains (link it); rates without a source and date.

### TL66-da · /tools/credit-card-surcharge-calculator → Danish

- [ ] **Live in da**
- **English page:** [credit card surcharge calculator](../tools.md#tl66--toolscredit-card-surcharge-calculator) (planned: write the English page first)
- **Search words:** "beregn [credit card surcharge, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. The surcharge to cover a card fee, capped at the actual cost, and where surcharges are banned or capped (EU consumer cards, some US states: hedge, cite).
- **Don't:** What /tools/stripe-fee-calculator already explains (link it); rates without a source and date.

### TL67-da · /tools/early-payment-discount-calculator → Danish

- [ ] **Live in da**
- **English page:** [early payment discount calculator](../tools.md#tl67--toolsearly-payment-discount-calculator) (planned: write the English page first)
- **Search words:** "beregn [early payment discount, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. Terms like 2/10 net 30: the discounted amount, the last discount date, and the effective annual cost of not taking it.
- **Don't:** What /tools/due-date-calculator already explains (link it); rates without a source and date.

### TL68-da · /tools/invoice-factoring-calculator → Danish

- [ ] **Live in da**
- **English page:** [invoice factoring calculator](../tools.md#tl68--toolsinvoice-factoring-calculator) (planned: write the English page first)
- **Search words:** "beregn [invoice factoring, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. Advance rate, factoring fee per 30 days, reserve released on payment → what you receive and the effective cost. Not advice; terms vary.
- **Don't:** What /templates/trucking already explains (link it); rates without a source and date.

### TL69-da · /tools/prorated-invoice-calculator → Danish

- [ ] **Live in da**
- **English page:** [prorated invoice calculator](../tools.md#tl69--toolsprorated-invoice-calculator) (planned: write the English page first)
- **Search words:** "beregn [prorated invoice, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. A monthly or yearly price for part of a period: by days in the month or a 30-day month, start and end dates, the amount to invoice.
- **Don't:** What /templates/monthly-invoice already explains (link it); rates without a source and date.

### TL70-da · /tools/business-days-calculator → Danish

- [ ] **Live in da**
- **English page:** [business days calculator](../tools.md#tl70--toolsbusiness-days-calculator) (planned: write the English page first)
- **Search words:** "beregn [business days, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. Business days between two dates or N business days from a date, without weekends and the public holidays of the chosen country (holiday lists sourced, per year).
- **Don't:** What /tools/due-date-calculator already explains (link it); rates without a source and date.

### TL71-da · /tools/dso-calculator → Danish

- [ ] **Live in da**
- **English page:** [days sales outstanding calculator](../tools.md#tl71--toolsdso-calculator) (planned: write the English page first)
- **Search words:** "beregn [days sales outstanding, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. Receivables ÷ credit sales × days, what it means for a small business, a target by payment terms.
- **Don't:** What /tools/late-payment-interest-calculator already explains (link it); rates without a source and date.

### TL72-da · /tools/sepa-qr-code-generator → Danish

- [ ] **Live in da**
- **English page:** [sepa qr code generator](../tools.md#tl72--toolssepa-qr-code-generator) (planned: write the English page first)
- **Search words:** "beregn [sepa qr code, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. The EPC QR code (GiroCode) for a SEPA transfer: name, IBAN, BIC, amount, reference → a QR to put on the invoice; made in the browser, nothing sent. Spec: the European Payments Council guideline.
- **Don't:** What /tools/iban-checker already explains (link it); rates without a source and date.

### TL73-da · /tools/swiss-qr-bill-generator → Danish

- [ ] **Live in da**
- **English page:** [swiss qr bill generator](../tools.md#tl73--toolsswiss-qr-bill-generator) (planned: write the English page first)
- **Search words:** "beregn [swiss qr bill, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. The Swiss QR-bill payment part: creditor, QR-IBAN or IBAN, reference, amount → the payment slip as PDF/PNG. Spec: SIX Swiss Payment Standards, dated.
- **Don't:** What /invoice-generator-switzerland already explains (link it); rates without a source and date.

### TL74-da · /tools/amount-in-words-converter → Danish

- [ ] **Live in da**
- **English page:** [amount in words converter](../tools.md#tl74--toolsamount-in-words-converter) (planned: write the English page first)
- **Search words:** "beregn [amount in words converter, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. An amount → words with the currency ('one thousand two hundred euros and 50 cents'), in the page's language, for invoices and cheques where the words are expected.
- **Don't:** Rates without a source and date; claims the tool can't back up.

### TL75-da · /tools/invoice-currency-converter → Danish

- [ ] **Live in da**
- **English page:** [invoice currency converter](../tools.md#tl75--toolsinvoice-currency-converter) (planned: write the English page first)
- **Search words:** "beregn [invoice currency converter, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Works in the browser; the steps in plain words; every rate or rule with its official source and the date checked (re-check every 6 months); 'Put on an invoice' fills the generator where the result is an amount. Needs a decision first: the rate source (ECB daily reference rates are free). An amount at the day's reference rate with the date and source, for the 'converted at' note on an invoice.
- **Don't:** What /templates/international-invoice already explains (link it); rates without a source and date.

## TL76–TL90 in Danish

[ ] Job costing and materials for contractors · 0/4 live in da

- **For every tool page:** The local rates and presets (number format, currency, VAT), local units (metric), the local slug in the route table.

### TL76-da · /tools/job-costing-calculator → Danish

- [ ] **Live in da**
- **English page:** [job costing calculator](../tools.md#tl76--toolsjob-costing-calculator) (planned: write the English page first)
- **Search words:** "beregn [job costing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Revenue minus labour (hours × burdened rate), materials, subcontractors, equipment and overhead share → profit and margin per job.
- **Don't:** What /tools/profit-margin-calculator already explains (link it); rates without a source and date.

### TL77-da · /tools/overhead-rate-calculator → Danish

- [ ] **Live in da**
- **English page:** [overhead rate calculator](../tools.md#tl77--toolsoverhead-rate-calculator) (planned: write the English page first)
- **Search words:** "beregn [overhead rate, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Yearly overhead ÷ billable hours (or direct costs) → the overhead to add per hour or per job, plus the profit target.
- **Don't:** What /tools/markup-calculator already explains (link it); rates without a source and date.

### TL78-da · /tools/labor-burden-calculator → Danish

- [ ] **Live in da**
- **English page:** [labor burden calculator](../tools.md#tl78--toolslabor-burden-calculator) (planned: write the English page first)
- **Search words:** "beregn [labor burden, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Wage + payroll taxes, insurance, benefits and paid time off ÷ productive hours → the true hourly cost of a worker (rates per country as examples, hedged).
- **Don't:** What /tools/job-costing-calculator already explains (link it); rates without a source and date.

### TL79-da · /tools/equipment-cost-per-hour-calculator → Danish

- [ ] **Live in da**
- **English page:** [equipment cost per hour calculator](../tools.md#tl79--toolsequipment-cost-per-hour-calculator) (planned: write the English page first)
- **Search words:** "beregn [equipment cost per hour, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Purchase price, life, resale, fuel, maintenance, insurance ÷ hours a year → the hourly rate to charge for a machine.
- **Don't:** What /templates/equipment-rental already explains (link it); rates without a source and date.

## TL91–TL106 in Danish

[ ] Pricing calculators II: services and transport · 0/14 live in da

- **For every tool page:** The local rates and presets (number format, currency, VAT), local units (metric), the local slug in the route table.

### TL91-da · /tools/janitorial-bidding-calculator → Danish

- [ ] **Live in da**
- **English page:** [janitorial bidding calculator](../tools.md#tl91--toolsjanitorial-bidding-calculator) (planned: write the English page first)
- **Search words:** "beregn [janitorial bidding, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Square feet ÷ production rate per hour by space type → hours per visit × visits a month × wage + burden, supplies, overhead and profit → the monthly bid.
- **Don't:** What /templates/janitorial already explains (link it); rates without a source and date.

### TL92-da · /tools/gutter-cleaning-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [gutter cleaning pricing calculator](../tools.md#tl92--toolsgutter-cleaning-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [gutter cleaning pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Linear feet by storey, downspouts, debris level, guards, a minimum.
- **Don't:** What /templates/gutter-cleaning already explains (link it); rates without a source and date.

### TL93-da · /tools/pest-control-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [pest control pricing calculator](../tools.md#tl93--toolspest-control-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [pest control pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Initial vs recurring service, home size, pest type, materials, quarterly vs monthly plans.
- **Don't:** What /templates/pest-control already explains (link it); rates without a source and date.

### TL94-da · /tools/pet-sitting-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [pet sitting pricing calculator](../tools.md#tl94--toolspet-sitting-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [pet sitting pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Visit length, pets, overnight stays, holidays and travel → per visit and per week.
- **Don't:** What /templates/pet-sitting already explains (link it); rates without a source and date.

### TL95-da · /tools/dog-grooming-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [dog grooming pricing calculator](../tools.md#tl95--toolsdog-grooming-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [dog grooming pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Size and coat → time × hourly rate, add-ons, matting and behaviour fees, mobile fee.
- **Don't:** What /templates/dog-grooming already explains (link it); rates without a source and date.

### TL96-da · /tools/auto-detailing-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [auto detailing pricing calculator](../tools.md#tl96--toolsauto-detailing-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [auto detailing pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Vehicle size and condition, package, add-ons (ceramic, odour), mobile fee → price per car.
- **Don't:** What /templates/auto-detailing already explains (link it); rates without a source and date.

### TL97-da · /tools/courier-delivery-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [courier delivery pricing calculator](../tools.md#tl97--toolscourier-delivery-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [courier delivery pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Base fee + distance × rate, weight and size, rush and waiting time, fuel surcharge.
- **Don't:** What /templates/courier already explains (link it); rates without a source and date.

### TL98-da · /tools/event-planner-fee-calculator → Danish

- [ ] **Live in da**
- **English page:** [event planner fee calculator](../tools.md#tl98--toolsevent-planner-fee-calculator) (planned: write the English page first)
- **Search words:** "beregn [event planner fee, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Flat fee vs % of the event budget vs hourly, compared side by side, with the deposit share.
- **Don't:** What /templates/event-planning already explains (link it); rates without a source and date.

### TL99-da · /tools/florist-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [florist pricing calculator](../tools.md#tl99--toolsflorist-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [florist pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Wholesale cost × the markup (e.g. 3×) + labour %, hard goods at a lower markup → the retail price per arrangement.
- **Don't:** What /templates/florist already explains (link it); rates without a source and date.

### TL100-da · /tools/translation-cost-calculator → Danish

- [ ] **Live in da**
- **English page:** [translation cost calculator](../tools.md#tl100--toolstranslation-cost-calculator) (planned: write the English page first)
- **Search words:** "beregn [translation cost, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Words × rate per word by language pair and field, minimum fee, rush and certification fees.
- **Don't:** What /templates/translation already explains (link it); rates without a source and date.

### TL101-da · /tools/transcription-cost-calculator → Danish

- [ ] **Live in da**
- **English page:** [transcription cost calculator](../tools.md#tl101--toolstranscription-cost-calculator) (planned: write the English page first)
- **Search words:** "beregn [transcription cost, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Audio minutes × rate by turnaround and quality, speaker and timestamp add-ons.
- **Don't:** What /templates/transcription already explains (link it); rates without a source and date.

### TL102-da · /tools/voice-over-rate-calculator → Danish

- [ ] **Live in da**
- **English page:** [voice over rate calculator](../tools.md#tl102--toolsvoice-over-rate-calculator) (planned: write the English page first)
- **Search words:** "beregn [voice over rate, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Per word or finished minute + usage (media, region, term) → a fee range from the pro's own base rate.
- **Don't:** What /templates/voice-over already explains (link it); rates without a source and date.

### TL103-da · /tools/copywriting-rate-calculator → Danish

- [ ] **Live in da**
- **English page:** [copywriting rate calculator](../tools.md#tl103--toolscopywriting-rate-calculator) (planned: write the English page first)
- **Search words:** "beregn [copywriting rate, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Per word vs per hour vs per project: words, research and revision time, the hourly rate behind a per-word price.
- **Don't:** What /templates/copywriting already explains (link it); rates without a source and date.

### TL104-da · /tools/trucking-cost-per-mile-calculator → Danish

- [ ] **Live in da**
- **English page:** [trucking cost per mile calculator](../tools.md#tl104--toolstrucking-cost-per-mile-calculator) (planned: write the English page first)
- **Search words:** "beregn [trucking cost per mile, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Fixed costs (truck payment, insurance, permits) + variable (fuel, maintenance, tyres) ÷ miles (km in the language versions) → cost per mile and the minimum rate.
- **Don't:** What /templates/trucking already explains (link it); rates without a source and date.

## TL107–TL113 in Danish

[ ] Pricing calculators III: makers and production · 0/7 live in da

- **For every tool page:** The local rates and presets (number format, currency, VAT), local units (metric), the local slug in the route table.

### TL107-da · /tools/3d-printing-cost-calculator → Danish

- [ ] **Live in da**
- **English page:** [3d printing cost calculator](../tools.md#tl107--tools3d-printing-cost-calculator) (planned: write the English page first)
- **Search words:** "beregn [3d printing cost, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Filament or resin grams × price, machine hours × rate, electricity, failure rate, post-processing, margin.
- **Don't:** What /templates/3d-printing already explains (link it); rates without a source and date.

### TL108-da · /tools/screen-printing-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [screen printing pricing calculator](../tools.md#tl108--toolsscreen-printing-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [screen printing pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Quantity breaks, colours per location, screens and setup, blanks, extra locations → price per shirt.
- **Don't:** What /templates/screen-printing already explains (link it); rates without a source and date.

### TL109-da · /tools/embroidery-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [embroidery pricing calculator](../tools.md#tl109--toolsembroidery-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [embroidery pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Stitch count × rate per 1,000 stitches, digitising fee, quantity breaks, garments.
- **Don't:** What /templates/embroidery already explains (link it); rates without a source and date.

### TL110-da · /tools/wholesale-price-calculator → Danish

- [ ] **Live in da**
- **English page:** [wholesale price calculator](../tools.md#tl110--toolswholesale-price-calculator) (planned: write the English page first)
- **Search words:** "beregn [wholesale price, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Cost → wholesale (× 2) → retail (× 2, keystone) or by target margin, for makers selling to shops.
- **Don't:** What /templates/crafts already explains (link it); rates without a source and date.

### TL111-da · /tools/etsy-fee-calculator → Danish

- [ ] **Live in da**
- **English page:** [etsy fee calculator](../tools.md#tl111--toolsetsy-fee-calculator) (planned: write the English page first)
- **Search words:** "beregn [etsy fee, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Listing, transaction, payment processing and offsite-ads fees by country (from Etsy's fee page, dated) → profit per sale.
- **Don't:** What /templates/crafts already explains (link it); rates without a source and date.

### TL112-da · /tools/upholstery-fabric-calculator → Danish

- [ ] **Live in da**
- **English page:** [upholstery fabric calculator](../tools.md#tl112--toolsupholstery-fabric-calculator) (planned: write the English page first)
- **Search words:** "beregn [upholstery fabric, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Yards (metres) by piece type, pattern repeat, cushions → fabric needed and its cost.
- **Don't:** What /templates/upholstery already explains (link it); rates without a source and date.

### TL113-da · /tools/laser-engraving-pricing-calculator → Danish

- [ ] **Live in da**
- **English page:** [laser engraving pricing calculator](../tools.md#tl113--toolslaser-engraving-pricing-calculator) (planned: write the English page first)
- **Search words:** "beregn [laser engraving pricing, in Danish]"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The pro enters their own rates (defaults are labelled examples, no market prices as facts); 'Put on an invoice' fills the generator. Machine minutes × rate, material, setup, quantity breaks.
- **Don't:** What /templates/laser-engraving already explains (link it); rates without a source and date.

## G1–G1 in Danish

[x] The free invoice generator (built) · 1/1 live in da

- **For every generator page:** The local document name and its rules there; the local generator presets.

### G1-da · /free-invoice-generator → Danish

- [x] **Live in da**: /da/lav-faktura
- **English page:** [free invoice generator](https://invoicor.com/free-invoice-generator) (live: use it as the source)
- **Search words:** the Danish term for "free invoice generator"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

## G2–G5 in Danish

[ ] Document generators (receipt, estimate, proforma, credit note) · 0/4 live in da

- **For every generator page:** The local document name and its rules there; the local generator presets.

### G2-da · /free-receipt-generator → Danish

- [ ] **Live in da**
- **English page:** [free receipt generator](../generators.md#g2--free-receipt-generator) (planned: write the English page first)
- **Search words:** the Danish term for "free receipt generator"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The page says plainly that the app itself makes invoices, not receipts.

### G3-da · /free-estimate-generator → Danish

- [ ] **Live in da**
- **English page:** [free estimate generator](../generators.md#g3--free-estimate-generator) (planned: write the English page first)
- **Search words:** the Danish term for "free estimate generator"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The page says plainly that the app has no estimates or quotes.

### G4-da · /free-proforma-invoice-generator → Danish

- [ ] **Live in da**
- **English page:** [proforma invoice generator](../generators.md#g4--free-proforma-invoice-generator) (planned: write the English page first)
- **Search words:** the Danish term for "proforma invoice generator"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Explain when a proforma is used (prepayment, customs, quotes for imports). The app itself makes invoices only.
- **Don't:** What a proforma invoice is in depth: link /free-proforma-invoice-generator.

### G5-da · /free-credit-note-generator → Danish

- [ ] **Live in da**
- **English page:** [credit note generator](../generators.md#g5--free-credit-note-generator) (planned: write the English page first)
- **Search words:** the Danish term for "credit note generator"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): The app has no credit notes: say so; in the app you cancel and duplicate.
- **Don't:** What a credit note is in depth: link /free-credit-note-generator.

## G6–G10 in Danish

[ ] Document generators II (purchase order, delivery note, statement, debit note, work order) · 0/5 live in da

- **For every generator page:** The local document name and its rules there; the local generator presets.

### G6-da · /free-purchase-order-generator → Danish

- [ ] **Live in da**
- **English page:** [purchase order generator](../generators.md#g6--free-purchase-order-generator) (planned: write the English page first)
- **Search words:** the Danish term for "purchase order generator"; known local terms: Bestellung (de), bon de commande (fr), inkooporder (nl): check the local word
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Same blueprint as the invoice generator page. The page says plainly that the app itself makes invoices only. A PO a small business sends to a supplier: PO number, supplier and ship-to address, items with quantities and agreed prices, delivery date, terms; no tax invoice wording. Show how the supplier's invoice then quotes the PO number (link /templates/purchase-order-invoice).
- **Don't:** Invoicing against a PO (/templates/purchase-order-invoice: link it both ways).

### G7-da · /free-delivery-note-generator → Danish

- [ ] **Live in da**
- **English page:** [delivery note generator](../generators.md#g7--free-delivery-note-generator) (planned: write the English page first)
- **Search words:** the Danish term for "delivery note generator"; known local terms: Lieferschein (de), bon de livraison (fr), pakbon (nl), albarán (es): big local searches
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Same blueprint as the invoice generator page. The page says plainly that the app itself makes invoices only. A delivery note or packing slip: what was delivered, quantities, the order or PO number, no prices (or an option to show them), a line for the receiver's signature and date (printed, not e-signed: the generator has no e-signatures). How it differs from the invoice that follows.
- **Don't:** Customs documents (/templates/commercial-invoice: link it).

### G8-da · /free-statement-of-account-generator → Danish

- [ ] **Live in da**
- **English page:** [statement of account generator](../generators.md#g8--free-statement-of-account-generator) (planned: write the English page first)
- **Search words:** the Danish term for "statement of account generator"; known local terms: Kontoauszug means a bank statement in German: use Offene-Posten-Liste / Saldenbestätigung (check)
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Same blueprint as the invoice generator page. The page says plainly that the app itself makes invoices only. A statement for one client over a period: opening balance, each invoice and payment by date and number, the balance due, an ageing line (current, 30, 60, 90+ days). The user types the invoices in (no link to the app's data: say so). When to send one (month end, before chasing).
- **Don't:** Re-sending one overdue invoice (/templates/past-due-invoice: link it); DSO math (/tools/dso-calculator).

### G9-da · /free-debit-note-generator → Danish

- [ ] **Live in da**
- **English page:** [debit note generator](../generators.md#g9--free-debit-note-generator) (planned: write the English page first)
- **Search words:** the Danish term for "debit note generator"; known local terms: note de débit (fr, Belgium), debetnota (nl), nota de débito (es)
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Same blueprint as the invoice generator page. The page says plainly that the app itself makes invoices only. A debit note: raising the amount of an earlier invoice (an extra charge, a price correction upward) or, in some countries, the buyer's note to the seller for a return (India GST: both uses, check; say which one the page means). It refers to the original invoice number. Pair it with the credit note.
- **Don't:** Credit notes (/free-credit-note-generator: link it both ways); revised invoices (/templates/revised-invoice).

### G10-da · /free-work-order-generator → Danish

- [ ] **Live in da**
- **English page:** [work order generator](../generators.md#g10--free-work-order-generator) (planned: write the English page first)
- **Search words:** the Danish term for "work order generator"; known local terms: Arbeitsauftrag / Auftragszettel (de), bon d'intervention (fr), werkbon (nl): check
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Same blueprint as the invoice generator page. The page says plainly that the app itself makes invoices only. A work order for a job: client and site, the work to do, parts and hours used, the technician, a line for the client's signature on paper; then turn it into an invoice in one click (prefill the invoice generator with the lines). For trades: plumbing, HVAC, repairs.
- **Don't:** The estimate before the job (/free-estimate-generator); labor and materials invoices (/templates/labor-and-materials-invoice: link it).

## GU1–GU10 in Danish

[ ] Guides I: writing, sending and getting paid for an invoice · 0/9 live in da

- **For every guide page:** The question as people in that country ask it (their search words), answered under that country's rules and habits (payment terms, reminders, the documents they use), with the local sources and dates; local templates and tools linked.

### GU1-da · /guides/how-to-write-an-invoice → Danish

- [ ] **Live in da**
- **English page:** [how to write an invoice](../guides.md#gu1--guideshow-to-write-an-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "how to write an invoice"; known local terms: rechnung schreiben (de), factuur maken (nl), comment faire une facture (fr), cómo hacer una factura (es)
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Needs task S7 (the guide page type). The parent guide: the things every invoice needs (seller and buyer details, invoice number, issue and due date, line items with qty × rate, subtotal, tax, total, payment details, terms), in order, with a worked example (math checked); the extra fields some clients or countries require (PO number, VAT or tax ID, supply date), hedged, linking the country pages once they exist; three ways to make one (the free generator, a template, the app on iPhone), honest about each. FAQ: can I write an invoice by hand, do I need a business to invoice, what if I make a mistake (credit note, revised invoice).
- **Don't:** Trade fields (the trade templates: link 3); each invoice type in depth (D pages: link deposit, final, freelance); country rules (CT and LO pages); numbering (/tools/invoice-number-generator).

### GU2-da · /guides/what-is-an-invoice → Danish

- [ ] **Live in da**
- **English page:** [what is an invoice](../guides.md#gu2--guideswhat-is-an-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "what is an invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Needs task S7 (the guide page type). The definition in two sentences, then: who sends one and when (after the work, before payment), how it differs from a quote, a receipt and a bill (one line each, linking the two comparison guides), the kinds of invoices (a short list linking the D pages: deposit, final, hourly, commercial …), an annotated real sample, and why it matters (the record for tax, getting paid). FAQ: is an invoice a legal document, is an invoice the same as a bill, who keeps the invoice.
- **Don't:** The step by step (/guides/how-to-write-an-invoice: link it); the comparisons in depth (/guides/invoice-vs-receipt, /guides/quote-vs-invoice); each type in depth (the D pages).

### GU3-da · /guides/invoice-vs-receipt → Danish

- [ ] **Live in da**
- **English page:** [invoice vs receipt](../guides.md#gu3--guidesinvoice-vs-receipt) (planned: write the English page first)
- **Search words:** the Danish term for "invoice vs receipt"; known local terms: Rechnung oder Quittung (de), factuur of kwitantie (nl), facture ou reçu (fr), factura o recibo (es)
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Needs task S7 (the guide page type). A side-by-side table (when it's sent, what it asks for or proves, the fields, who keeps it), the order in a real sale (quote → invoice → payment → receipt), when you need both and when a paid invoice is enough (marking an invoice paid: the app does that), the same job as an invoice and as a receipt. FAQ: can an invoice be a receipt, does a receipt need a number, which one do I need for taxes (hedged).
- **Don't:** Making a receipt (/free-receipt-generator once it exists: link it); the paid invoice document (/templates/paid-invoice).

### GU4-da · /guides/quote-vs-invoice → Danish

- [ ] **Live in da**
- **English page:** [quote vs invoice](../guides.md#gu4--guidesquote-vs-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "quote vs invoice"; known local terms: Angebot vs Rechnung (de), offerte vs factuur (nl), devis vs facture (fr), presupuesto vs factura (es)
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Needs task S7 (the guide page type). A table (before or after the work, binding or not, what it asks for), quote vs estimate in one paragraph (a fixed price vs a best guess), how a quote turns into an invoice (the same lines, the deposit, changes as change orders), the same job as a quote and as the final invoice. Honest: the app makes invoices, not quotes; the free estimate generator once it exists (G3). FAQ: is a quote binding (hedged), can I invoice more than the quote, does a quote need a number.
- **Don't:** Making an estimate (/free-estimate-generator: link it); deposits (/templates/deposit-invoice); change orders (/templates/change-order-invoice).

### GU5-da · /guides/net-30 → Danish

- [ ] **Live in da**
- **English page:** [net 30 payment terms](../guides.md#gu5--guidesnet-30) (planned: write the English page first)
- **Search words:** the Danish term for "net 30 payment terms"; known local terms: Zahlungsziel (de), betalingstermijn (nl), délai de paiement (fr: LO60–LO66 has a local page, run the key check), plazo de pago (es)
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Needs task S7 (the guide page type). Net 30 in one sentence (due 30 days after the invoice date), then the other terms (due on receipt, net 7/15/60/90, EOM, 2/10 net 30) in a table with what each means and who uses it; how to write terms on the invoice (the wording plus a real due date); choosing terms for small jobs vs business clients; legal limits where they exist (EU Late Payment Directive, sourced and dated); a worked example with dates. FAQ: does net 30 include weekends, when does it start, can I charge a late fee after it.
- **Don't:** Due date math (/tools/due-date-calculator), early-payment discounts (/tools/early-payment-discount-calculator), late fees and interest (/tools/late-fee-calculator, /tools/late-payment-interest-calculator): link them, don't compute.

### GU6-da · /guides/how-to-send-an-invoice → Danish

- [ ] **Live in da**
- **English page:** [how to send an invoice](../guides.md#gu6--guideshow-to-send-an-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "how to send an invoice"; known local terms: Rechnung per E-Mail versenden (de), factuur versturen (nl), envoyer une facture (fr), enviar una factura (es)
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Needs task S7 (the guide page type). The ways (email with a PDF, a link, a message app, post) and when each fits; three sample invoice emails with subject lines (a new client, a regular client, a large job with a deposit already paid); naming the PDF; when to send. One hedged paragraph on B2B e-invoicing coming in Europe. Honest app facts: the app shares the PDF by email or any app from the iPhone share sheet (BRAND.md §10). FAQ: should the invoice be in the email body, how do I know they got it, can I send it by WhatsApp.
- **Don't:** Reminders after the due date (/guides/unpaid-invoice); e-invoicing rules per country (the LO pages).

### GU8-da · /guides/how-to-invoice-as-a-freelancer → Danish

- [ ] **Live in da**
- **English page:** [how to invoice as a freelancer](../guides.md#gu8--guideshow-to-invoice-as-a-freelancer) (planned: write the English page first)
- **Search words:** the Danish term for "how to invoice as a freelancer"; known local terms: als Freiberufler Rechnung schreiben (de), factureren als zzp'er (nl), facturer en freelance (fr), cómo facturar como autónomo (es)
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Needs task S7 (the guide page type). The process from the first client: agree the rate and terms in writing, what to ask the client for (legal name, billing email, PO number, tax ID), how to bill (per project, hourly, day rate, deposit then final: link the D pages), send and track, set money aside for tax (hedged per country), foreign clients (currency, reverse charge: link). A worked first freelance invoice. Only what BRAND.md §10 backs up. FAQ: do I need a business to invoice, a client asks for a W-9 or a tax number, how much to charge (link /tools/hourly-rate-calculator).
- **Don't:** The freelance invoice document (/templates/freelance-invoice), the app pitch (/industries/freelancers once it exists), the field templates (design, writing, web): link them.

### GU9-da · /guides/how-to-make-an-invoice-on-iphone → Danish

- [ ] **Live in da**
- **English page:** [how to make an invoice on iphone](../guides.md#gu9--guideshow-to-make-an-invoice-on-iphone) (planned: write the English page first)
- **Search words:** the Danish term for "how to make an invoice on iphone"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Needs task S7 (the guide page type). The honest options on an iPhone: a Pages or Numbers template, a web generator in Safari (ours, free), an invoice app (Invoicor: the steps with real app screens, from a new client to sending the PDF). A comparison table (time, look, saved clients, numbering, paid status). Only what BRAND.md §10 backs up; say what the app doesn't do (no estimates, reminders or recurring invoices). FAQ: is it free, can I add my logo, can I send it by WhatsApp.
- **Don't:** The feature list (/features once it exists), pricing (/#pricing), the help pages per screen (/help).

### GU10-da · /guides/how-to-track-invoices → Danish

- [ ] **Live in da**
- **English page:** [how to track invoices](../guides.md#gu10--guideshow-to-track-invoices) (planned: write the English page first)
- **Search words:** the Danish term for "how to track invoices"; known local terms: Rechnungen im Blick behalten / offene Posten (de), facturen bijhouden (nl), suivi des factures (fr), control de facturas (es)
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Needs task S7 (the guide page type). Seller's side: the statuses an invoice goes through (draft, sent, paid, overdue, cancelled), three ways to keep track (a spreadsheet with the columns to use, accounting software, an invoice app) with what each costs in time, a weekly 10-minute routine (what's due, what's late, who to chase), numbering so nothing goes missing, what to keep for tax and for how long (hedged, link the country rules). Honest app facts: the app shows each invoice's paid status and keeps the history (BRAND.md §10); it doesn't sync with a bank or send reminders. FAQ: how long to keep invoices, spreadsheet or app, what counts as overdue.
- **Don't:** Chasing a late payment (/guides/unpaid-invoice); numbering math (/tools/invoice-number-generator); accounts payable (bills you receive): not our angle.

## CT1–CT7 in Danish

[ ] Country pages I (English-speaking countries + EU reverse charge) · 0/1 live in da

- **For every country page:** That country's own terms for the rule (the local terms list), with the local official source.

### CT7-da · /reverse-charge-invoice → Danish

- [ ] **Live in da**
- **English page:** [eu reverse charge invoice](../country.md#ct7--reverse-charge-invoice) (planned: write the English page first)
- **Search words:** the Danish term for "eu reverse charge invoice"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): A generator preset with 0% and the note filled in. Sources: the EU's Your Europe pages, dated.
- **Don't:** Country VAT rates (owned by /tools/vat-calculator); the Irish rules (/invoice-generator-ireland).

## P1–P9 in Danish

[ ] Core pages (built): home, hubs, help, affiliate, terms, privacy, Android · 4/8 live in da

- **For every home page:** The same facts (BRAND.md §10), written naturally in that language.
- **For every hub page:** The same facts (BRAND.md §10), written naturally in that language.
- **For every support page:** The same facts (BRAND.md §10), written naturally in that language.
- **For every program page:** The same facts (BRAND.md §10), written naturally in that language.
- **For every legal page:** The same facts (BRAND.md §10), written naturally in that language.
- **For every android page:** The same facts (BRAND.md §10), written naturally in that language.

### P1-da · / → Danish

- [x] **Live in da**: /da
- **English page:** [invoice app iphone](https://invoicor.com/) (live: use it as the source)
- **Search words:** the Danish term for "invoice app iphone"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### P2-da · /templates → Danish

- [x] **Live in da**: /da/skabeloner
- **English page:** [invoice templates](https://invoicor.com/templates) (live: use it as the source)
- **Search words:** the Danish term for "invoice templates"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### P3-da · /industries → Danish

- [ ] **Live in da**
- **English page:** [invoicing software by industry](https://invoicor.com/industries) (live: use it as the source)
- **Search words:** the Danish term for "invoicing software by industry"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### P5-da · /help → Danish

- [x] **Live in da**: /da/hjaelp
- **English page:** [invoicor help](https://invoicor.com/help) (live: use it as the source)
- **Search words:** the Danish term for "invoicor help"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### P6-da · /affiliate → Danish

- [ ] **Live in da**
- **English page:** [invoicor affiliate program](https://invoicor.com/affiliate) (live: use it as the source)
- **Search words:** the Danish term for "invoicor affiliate program"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### P7-da · /terms → Danish

- [ ] **Live in da**
- **English page:** [invoicor terms of service](https://invoicor.com/terms) (live: use it as the source)
- **Search words:** the Danish term for "invoicor terms of service"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### P8-da · /privacy → Danish

- [ ] **Live in da**
- **English page:** [invoicor privacy policy](https://invoicor.com/privacy) (live: use it as the source)
- **Search words:** the Danish term for "invoicor privacy policy"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

### P9-da · /android → Danish

- [x] **Live in da**: /da/android
- **English page:** [invoicor for android: coming soon](https://invoicor.com/android) (live: use it as the source)
- **Search words:** the Danish term for "invoicor for android: coming soon"
- **Write:** the live page rewritten for Denmark: keep its sections and depth, replace its prices, units, tax lines and rules with local ones (each fact checked for that country), local trade words in the examples and FAQs.

## P10–P11 in Danish

[x] Trust pages: about, contact (E-E-A-T) · 2/2 live in da

- **For every trust page:** The same facts (BRAND.md §10), written naturally in that language.

### P10-da · /about → Danish

- [x] **Live in da**: /da/om-os
- **English page:** [about invoicor](https://invoicor.com/about) (live: use it as the source)
- **Search words:** the Danish term for "about invoicor"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Who makes Invoicor and why, where the data lives (servers in Germany), how to reach us; facts only, no invented team size or numbers.

### P11-da · /contact → Danish

- [x] **Live in da**: /da/kontakt
- **English page:** [contact invoicor](https://invoicor.com/contact) (live: use it as the source)
- **Search words:** the Danish term for "contact invoicor"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): How to reach the team: email and in-app feedback, read by the team, replies can take a few days (BRAND.md §10: no live chat, no phone, no response-time promise).

## P12–P15 in Danish

[ ] Features, security, the countries hub and the German Impressum · 0/2 live in da

- **For every product page:** The same facts (BRAND.md §10), written naturally in that language.
- **For every trust page:** The same facts (BRAND.md §10), written naturally in that language.

### P12-da · /features → Danish

- [ ] **Live in da**
- **English page:** [invoicor features](../core.md#p12--features) (planned: write the English page first)
- **Search words:** the Danish term for "invoicor features"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Everything the app does, straight from the BRAND.md §10 'does' column (templates, 11 invoice languages, 38 currencies, payment link field, saved clients and products, duplicate, statuses, dashboard, business profiles, data in Germany), each with a screenshot, and a short honest 'what it doesn't do' list from the 'does not' column (no payments, no recurring invoices, no estimates, no team logins). Re-check §10 before publishing.
- **Don't:** Prices (the home page's pricing section, /#pricing: link it); per-trade pitches (the industry pages).

### P13-da · /security → Danish

- [ ] **Live in da**
- **English page:** [invoicor data security](../core.md#p13--security) (planned: write the English page first)
- **Search words:** the Danish term for "invoicor data security"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Where the data lives (servers in Germany: BRAND.md), that Invoicor never handles payments (you paste your own payment link), how to export or delete your data and account (check the app and the privacy policy), who can see it. Only what's true today; no certificates or audits unless we have them.
- **Don't:** The privacy policy text (/privacy: link it, don't repeat it).

## P20–P20 in Danish

[ ] The guides hub · 0/1 live in da

- **For every hub page:** The same facts (BRAND.md §10), written naturally in that language.

### P20-da · /guides → Danish

- [ ] **Live in da**
- **English page:** [invoicing guides](../core.md#p20--guides) (planned: write the English page first)
- **Search words:** the Danish term for "invoicing guides"
- **Write:** the English brief, adapted to the country (local rules, prices and units instead of US ones): Needs task S7 (the guide page type). The hub of the GU guides (RULES.md §5 P, hubs): H1, a 2–3 sentence intro, a card per guide (from the data), a short explainer that walks an invoice from quote to payment and links each guide at its step, FAQ (3–5), one CTA. JSON-LD CollectionPage with an ItemList.
- **Don't:** The templates hub (/templates) and the tools hub (/tools): link them.
