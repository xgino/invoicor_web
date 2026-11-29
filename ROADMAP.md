# Invoicor Web Roadmap

_Last updated: 2026-11-18 (revision 6: split into **Planned** and **Done**)_

Goal: make invoicor.com **look premium and on-brand**, **rank well in search (Google, Bing and AI
assistants)**, and turn visitors into app users through the **free invoice generator**.

## How this file works

- **Two parts.** [Part 1: Planned](#part-1-planned) is everything still open, in the order to do
  it. [Part 2: Done](#part-2-done) is one line per finished item. When something is finished, move
  its line from Planned to Done, with the date.
- **One ID per item, kept forever** (code comments and commits point to them):
  chunks `1–60` · `P` polish · `X` your steps · `S` Search Console rounds · `L` learn.invoicor.com ·
  `W` web app · `D` decisions.
- **Who:** 👤 you (accounts, server, App Store, opinions) · 🤖 Claude · 👥 both.
  **Priority:** 🔴 essential · 🟠 important, soon · 🟢 when there's time.
- **The full step-by-step history** of everything finished (and the old Y-numbers) is in
  [docs/roadmap-archive-2026-11-18.md](docs/roadmap-archive-2026-11-18.md), unchanged.
- Background (API, design, languages, SEO rules, growth model) is in [Reference](#reference) at the end.

## Where things live

| What | Where | Notes |
|---|---|---|
| **invoicor.com** (marketing site, free generator, templates, industries, compares) | this repo, Next.js static export | Built on `dev`; `main` = what's deployed. Deploy by hand: [DEPLOY.md](DEPLOY.md) |
| **learn.invoicor.com** (blog: 34 how-to articles about the iPhone app on 2026-11-26, about 2 new per day) | a separate site, not in this repo | Own sitemap (`/sitemap.xml`). Plans in [L](#l-learninvoicorcom-the-blog) |
| **The API** (accounts, invoices, templates, PDFs, subscriptions) | `invoicor_api` (Django), servers in Germany | Reference: [R2](#r2-the-api) |
| **The iPhone app** | `invoicor_ios` + App Store | Facts the site may claim: [BRAND.md §10](BRAND.md#10-fact-sheet-what-the-app-does-check-every-claim-against-this) |
| Page content (113 SEO pages) · keyword plan · **what we have** · **what to build next** | `content/*.json` · [seo/pages/](seo/pages/) (one CSV per category) · [seo/PAGES.md](seo/PAGES.md) · [seo/PLAN.md](seo/PLAN.md) | How to edit: [CONTENT.md](CONTENT.md). PAGES.md = every live page (site, translations, blog) with its key, languages and date. PLAN.md = the instructions and a brief per planned page (what to write, what's already covered). Both from the CSV: `npm run pages` |

## Now (2026-11-18)

- **The new site is live since 2026-11-18** (X5). Old note: invoicor.com still runs the old site, so the
  rankings in Search Console are the old pages. Everything built since (redesign, free generator,
  the S1 SEO upgrade) only reaches Google after the launch: **X1–X6 are the one real blocker.**
- **Built and tested on `dev`:** Stages A–F, polish P1–P20, the free invoice generator (Stage G,
  fully in the browser), the Android "coming soon" page, and the S1 upgrade of all 30 SEO pages.
- **Next, in order:** 👤 launch (X1 → X6) · 👤 Search Console exports (X2) so 🤖 can do X9 and S1-k ·
  🤖 S1 leftovers and the L items · later: languages (Stage H) and growth (Stages I–J).

---

# Part 1: Planned

## 1. Your steps 👤 (in this order)

_Only you can do these: they need your accounts, your server, your company details or your opinion.
Claude prepares everything around them. The old "Your steps" (Y) and open decisions are merged in
here; the old number is in brackets._

**Before and at launch** (do these together):

| ID | Step | Time | Why / how |
|---|---|---|---|
| X1 | ✅ Search Console verified by DNS (domain property; covers learn.invoicor.com too). Done, 2026-11-18 | n/a | Nothing left to do. |
| X2 | 🔴 Export the SEO baseline [Y1] | 20 min | Before the launch, so we can prove what changed. Step by step in [seo/baseline/README.md](seo/baseline/README.md): Search Console Performance (3 and 16 months, CSV), Pages report, Links report; Bing Webmaster Tools the same. Files go in `seo/baseline/2026-11/`. |
| X22 | ✅ Automatic deploys set up (2026-11-18) | 10 min | DEPLOY.md F: `deploy/.env` with `SERVER_IP`, then `bash deploy/setup.sh` (makes the server user and its key, fills in the GitHub secrets, like your other projects). No `.env` on the VPS. After that `bash deploy/deploy.sh` is the only command: dev → main, all checks and tests, then the upload into `/var/www/invoicor.com/web/current` (the website's own folder inside the API folder; its deploy user can write nothing else). |
| X3 | ✅ nginx details sent (2026-11-18) | n/a | Claude wrote the new file: `deploy/nginx/invoicor.com.conf` (from `sites-available/invoicor`, the enabled one; keeps the certificates, `/api/`, `/admin/`, `/static/`, `/media/`). Put `NGINX_SITE=/etc/nginx/sites-available/invoicor` in `deploy/.env`. Unused leftover on the server: `sites-available/invoicor.com` (not enabled; can be deleted). |
| X4 | 🟠 QA on a local preview [Y17] | 30 min | `npm run build && npm run preview` → http://localhost:4173, then [docs/QA.md](docs/QA.md) and `node scripts/parity-check.mjs --new http://localhost:4173`. Replaces staging. |
| X5 | ✅ Launched 2026-11-18 | n/a | The new site is live from `/var/www/invoicor.com/web/current`, deployed through GitHub (PR #1). Checked after launch: pages 200, unknown page 404, www and http → https://invoicor.com, `/pricing` redirect, API (`/api/…`, `/admin/`, `/static/`) all fine, the other sites on the VPS unchanged. `PRODUCTION_LIVE` = true: every deploy is now checked and rolled back by itself. Found on the side: **hoverlab.co** has no DNS record and an expired certificate (not caused by this launch). |
| X6 | 🔴 Tell Google and Bing [Y3] | 15 min | Submit `sitemap.xml` in both. URL Inspection → **Request indexing** for the home page, the generator and the 6 pages from S1 (plumbing, HVAC, freelance design templates; lawn care, electricians industries; Invoice2go compare). |
| X13 | 🔴 Post-launch watch, 4 weeks | 10 min/week | Week 1 daily: server 404s (`grep '" 404 ' /var/log/nginx/access.log \| tail -50`). Weekly: Search Console vs X2. Send Claude the 404s and exports. |
| X23 | 🟢 Remove the old site, ~2 weeks after launch | 1 min | `bash deploy/setup.sh cleanup`: deletes `dist/` (the old Vite site), the unused nginx copy and the launch backup. Then only `web/` and the API are in `/var/www/invoicor.com`. |

**Trust and legal** (soon after launch):

| ID | Step | Why / how |
|---|---|---|
| X7 | 🟠 Company details + your story [D6, Y4] | A Dutch business must show its KvK number. Send: legal name, KvK, (VAT), city, 3–5 sentences about you. Claude builds `/about`, `/contact` and the footer line. **Pages built 2026-11-27 (R17):** fill `COMPANY` in `lib/config.ts` (or send the details) and they appear. |
| X15 | 🟠 Lawyer review of Terms and Privacy | They now cover payments, fraud, US analytics and the Android counter. A fixed-price review is enough. |
| X16 | 🟠 Fix 2 claims in the App Store screenshots | Screenshot 2 says "Estimates" (doesn't exist) and "Trusted by businesses worldwide" (no proof). Apple guideline 2.3. |
| X11 | 🟠 OK the competitor facts [Y16] | Invoice2go and Wave are now sourced (S1). The other 8 compares are S1-l; confirm Claude's sourced drafts before promoting them. |

**When you have time:**

| ID | Step | Why / how |
|---|---|---|
| X8 | 🟢 Approve the brand draft [D7, Y5] | Read [BRAND.md](BRAND.md) §1–6, change what doesn't sound like you, mark it "Approved". |
| X10 | ✅ App Store campaign links everywhere (2026-11-18) | n/a | Every App Store button, badge and QR code uses Apple's campaign link (`pt=128750110`, in `lib/config.ts`) with its own `ct` per button (`hero`, `template-plumbing`, `gen_success`, `footer_de`…; `invoicor.com` when none). A built-site test fails if a link loses it. See App Store Connect → App Analytics → Acquisition → Campaigns, 1–2 days later; Apple hides very small campaigns. Structured data and llms.txt keep the plain address on purpose. |
| X12 | 🟢 Check 4 competitors by hand | Invoice Fly, Bookipi and Joist are live (E1). **Invoice Simple and PayPal block automated reading, Moon Invoice and Invoice Home show no prices in their page text**, so they can't be sourced by Claude. Open their pricing pages in a browser and send the plans and prices (or screenshots); Claude writes the pages. |
| X14 | 🟢 Small decisions that change page text [Y14, Y15] | D12 (time a real invoice: "5 seconds"?) and D14 (prices). See [Decisions](#3-decisions-still-open). |
| X17 | 🟢 Fresh app screenshots | Dashboard, new invoice, template picker, preview, share sheet → `assets/app-screens/`. |
| X18 | 🟡 Deploy the API template fixes | Branch `feature/public-generator` in `invoicor_api`: VAT ID, registration number, client email/phone, item details on their own line, 2-decimal money **in the app's PDFs**. Merge, `createcachetable`, restart, check one app PDF. The website doesn't need it. |
| X20 | 🟢 Move PostHog to its EU cloud [Y12] | New project on eu.posthog.com, send Claude the key; then only GA4 leaves the EU. |
| X21 | 🟢 iOS: brand accent color + rating prompt [D11, Y7] | `AccentColor` = `#E95D05`; the review prompt from chunk 50a; the generator → app hand-off from 34d (opening a draft in the app). |

_Your parts of the growth chunks (ASO listing 48–49 [Y8], profiles 51 [Y9], outreach 45/52/57 [Y10])
are listed inside those chunks: Claude drafts, you post or submit._

## 2. Next up for Claude 🤖

- [x] **PL2** 🤖 **Plan with briefs** (2026-11-26, your request): [seo/PLAN.md](seo/PLAN.md) is the to-do list and the instructions for the next pages: how to build a batch, the rules learned in batch A, and a brief per planned page (key, type with its blueprint, languages, what to write, what not to write, the existing pages that already cover nearby topics: filled in automatically by the key check). [seo/PAGES.md](seo/PAGES.md) now shows only what we have. Briefs live in the `brief` and `avoid` columns of `seo/keyword-map.csv`; the site test fails when a planned page has no brief or either file is behind. New blueprints: billing-type template and country page (seo/BLUEPRINTS.md (now [seo/RULES.md](seo/RULES.md))).
- [ ] **R1** 🤖 **The road to 4,000 pages** (2026-11-26, your request): [seo/PLAN.md](seo/PLAN.md) is now a checklist in 5 chunks (1–5), each with items of ~20 pages of one category (1B, 2A …) and, for every translated item, one language item per language (1B-de, 1B-es …). Say "do 1B" or "do 1B, 1B-de". Boxes tick themselves when the pages are live (`npm run pages`). Totals when done: chunk 1 ≈ 1,190 pages, 2 ≈ 1,960, 3 ≈ 2,870, 4 ≈ 3,670, 5 ≈ 4,100. 243 new pages planned for it (80 trades with their industry pages, 40 billing types, 10 tools, 10 compares, 20 local compares in their own language, 3 countries), every one with a brief in [seo/plan/](seo/plan/) (one file per category: direction, done, planned). Rules for new chunks and per-language rules (markets, currency, tax words, e-invoicing warnings) are in PLAN.md. Chunk 1 starts with task **1A**: the language setup for templates and industry pages (H4), which every language item needs. W1-B → item 1B, W2-A → 1C, W2-B → 1D, W1-C → 1E, W2-C → 2D, W2-D → 2C.
- [ ] **R2** 🤖 **SEO review of the plan + chunk 6** (2026-11-26, your request). Review: the structure is sound (one key per page, briefs, honest claims, similarity check, indexing check between chunks), but most of the 4,000 were language versions of niche pages, and some planned types were thin by design. Fixed: **demand gate** (every page needs evidence of searches before it's written; otherwise `status: parked` with the reason, the item completes without it, the key stays reserved; per language too); rules "value of its own", "release in waves (~150 URLs per deploy)", "parents before children", "bigger searches first"; niche industry pages and trade billing types must pass the gate (the general page covers them otherwise); `/templates/auto-detailing` no longer owns "auto repair" (two trades on one page; `/templates/auto-repair` planned); consulting's 3rd billing type parked (max 2 rule); notary and tax preparation en-only (different professions abroad); reverse charge localized; sitemap per page type added to task 1A. New: **1F** 20 invoice types (deposit, final, hourly, retainer, commercial, freelance, no-VAT …: the parents of the billing types, and the big local searches like Anzahlungsrechnung), **1G** trust pages, task **2E** hubs at scale, chunk **6**: 6A 20 pricing calculators, 6B 16 trades with real demand + 4 industry pages, 6C 10 European countries in English, 6D 5 local tax-rule pages (Kleinbetragsrechnung, §35a, factura simplificada, ROT/RUT, håndværkerfradrag). Plan total now ≈ 4,700 before parking; expect fewer after the demand gate, which is the point. Blueprints: invoice type, pricing calculator. PLAN.md is now grouped per category: each category, its items by letter (1B, 3A, 4D …), and under each item its pages and its language items; the chunk table at the top gives the order.
- [ ] **R3** 🤖 **PLAN.md without chunks** (2026-11-26, your request): items per category with a letter and a number, the pages below each item: **T1–T9** trade templates, **I1–I9** industry pages, **B1–B3** billing types, **D1** invoice types, **C1–C2** compares, **TL1–TL3** tools, **G1** generators, **CT1–CT3** country pages, **LO1–LO2** local pages, **P1** trust pages; tasks **S1–S4** (code: language setup, hubs at scale, country page type, calculator engine). Every language version is its own item: **L1–L280** (L1 = T1 in German, L2 = T1 in Spanish …), each with instructions per page (search words, what to write for that country, what not to) in [seo/plan/languages/](seo/plan/languages/), one file per language. A suggested order replaces the chunks (S1 → D1 → B1 → T4 …). Say "do T5" or "do L1, L2". Old → new: 1A → S1, 2E → S2, 1B → B1, 1C → T4 + I4, 1D → TL1, 1E → CT1 + LO1, 1F → D1, 1G → P1, 2A/2B → T5/I5, 2C → C2, 2D → CT2 + LO1, 3A → B2, 3B/3C → T6/I6, 3D → LO2, 4A → TL2 + G1, 4B/4C → T7/I7, 4D → B3, 5A/5B → T8/I8, 6A → TL3, 6B → T9 + I9, 6C → CT3, 6D → LO1. Config: `scripts/pages-items.mjs` (was pages-chunks.mjs). Every live page is in an item and ticked: the pages built before the plan are **TL0** (4 tools), **G0** (the generator), **P0** (home, hubs, help, affiliate, legal, Android) and **BL1–BL2** (the 34 blog articles); their existing translations tick L281–L310 (tools and generator done in all 10 languages, P0 3/8 per language).
- [ ] **R4** 🤖 **Trade templates T10–T20** (2026-11-26, your request): 157 more trade templates in 11 items (home systems and specialist contractors 18, property and household services 18, auto and transport 15, workshops and industrial 15, events and food 15, professional services 15, digital and tech 10, creative and crafts 12, health and wellness 15, education and childcare 12, animals and farms 12), each with a brief, the nearest existing industry page and what not to repeat; their language items are L311–L420. Every key checked against the 400+ existing ones: software development (too close to app development), nanny (owned by babysitting) and computer repair (owned by IT services) left out; items are smaller where filling them to 20 would have meant sub-niches. Plan total if everything is built: ≈ 6,400, before the demand gate parks the weak ones.
- [ ] **R5** 🤖 **Industry pages I10–I20** (2026-11-27, your request): 102 more "invoice app for …" pages in 11 items. **I10** splits 6 live pages that cover two trades (HVAC from plumbers, auto detailers from mechanics, videographers from photographers, lawn care from landscaping, life coaches from consultants, hair stylists from makeup artists): one trade per page, and the old page is narrowed when the new one is live. **I11** the big audience searches (self-employed and sole traders, freelancers, independent contractors, tradespeople, home service businesses, gig workers, crafters, online sellers, wholesalers). I12–I20: specialist contractors (incl. handymen, split from contractors), cleaning and waste, auto shops and transport, professional services, events and food, creative, health and beauty, education and childcare, animals and farms. Only professions with their own "invoice app / software for …" search, each linked to its template(s) both ways; niche trades from T10–T20 without that (shoe repair, knife sharpening …) get no industry page. Ambiguous keys made precise (life coaches, crafters, fashion stylists). Items are 6–11 pages: smaller on purpose. I10 and I11 are early in the suggested order; their language items follow L420.
- [ ] **R6** 🤖 **Billing types B4–B15** (2026-11-27, your request for B20): 118 more trade × billing-type pages in 12 items grouped by billing type, so each links up to its general page from D1 (deposits for events, custom work and contractors; progress; monthly and seasonal; retainers; hourly; packages; service calls, emergencies and insurance jobs; milestones; final invoices; per-unit). Within the category's rules: at most 2 billing types per trade (the script refuses a third), only habits the trade really bills by. **Stopped at B15, not B20:** after these, almost every trade has its 2 billing types, and more would mean pages that repeat the trade's template with another noun (doorway risk). B16–B20 can be added when Search Console shows demand for specific combinations, or if you lift the 2-per-trade rule. Ambiguous key made precise: graphic design retainer.
- [ ] **R7** 🤖 **Free tools TL4–TL9** (2026-11-27, your request for TL20): 68 more tools in 6 items: VAT/GST calculators per English-speaking country (UK, Ireland, South Africa, UAE, Australia, NZ, Singapore, India, Canada), tax tools for the self-employed (US SE tax and quarterly estimates, 1099 vs W2, VAT threshold, UK flat rate and CIS, reverse-charge checker, invoice requirements checker), payment fees and details (PayPal, Stripe, Square, surcharges, 2/10 net 30, factoring, proration, business days, DSO, SEPA/GiroCode QR, Swiss QR-bill, amount in words, currency converter), job costing and materials for contractors, and two more sets of pricing calculators (services and transport; makers). Each has its own math or rules and a source per rate; each links to its template or country page (paired in the key check). **Stopped at TL9, not TL20:** every tool needs code, and the next ideas were generic (percentage, unit converters) or near-copies (a VAT calculator per US state); TL10+ when the first tools prove they bring visitors. Task S4 now covers TL3 and TL7–TL9.
- [ ] **R8** 🤖 **Country pages CT4–CT6** (2026-11-27, your request for CT20): 16 more, all English: 8 EU countries none of our languages covers (Luxembourg, Estonia, Lithuania, Latvia, Slovakia, Slovenia, Bulgaria, Czech Republic), India, Japan, Thailand and Quebec (French on invoices), and 4 cross-border pages (EU client from the UK, US client from Europe, UK client from the EU, OSS). **Stopped at CT6, not CT20:** a country page needs a currency the API supports (38, checked live) and a country where a PDF invoice is still valid. That rules out Mexico, Brazil, Argentina, Chile, Colombia, Turkey, Saudi Arabia, Egypt, Kenya, Ghana, South Korea, China, Taiwan, the Philippines, Malaysia, Indonesia, Israel, Romania, Hungary, Croatia, Greece, Italy, Portugal, Poland and Belgium (e-invoicing, certified software or tax-office numbering). Slovakia, Slovenia and Latvia carry their coming e-invoicing dates. More when the API adds currencies or the app supports e-invoicing (Peppol would open Belgium first).
- [ ] **R9** 🤖 **Local pages LO3–LO8** (2026-11-27, your request for LO20): 39 more, each written in its own language: **LO3** payment reminders and the fees the law allows (Mahnung, betalingsherinnering + incassokosten calculator, relance, reclamar, påminnelse, rykker, purring), **LO4** e-invoicing deadlines (Germany, France, Spain's Verifactu, Belgium in Dutch and French), each saying plainly that Invoicor makes PDFs, **LO5** business numbers on the invoice (Steuernummer, KvK, SIRET, F-skatt, Foretaksregisteret, CVR), **LO6** other countries that share a language (Austria, Honorarnote, Switzerland in German, French and Italian, Quebec in French, Luxembourg), **LO7** more local rules (Leistungsdatum, the 2-year notice, Rechnung korrigieren, décennale, délai de paiement, IRPF, recargo de equivalencia), **LO8** payment reference tools (OCR, KID, FIK, Belgian structured communication). **Stopped at LO8, not LO20:** the other local topics are already owned by a translation (no-VAT, credit note, late interest, invoicing as a private person, subcontractor reverse charge, deposit and progress invoices), and Italy, Portugal, Brazil, Poland and Belgian B2B need e-invoices Invoicor can't send (Italian only for Switzerland). More when the app supports e-invoicing or a language is added.
- [x] **R10** 🤖 **Blog out of the plan** (2026-11-27, your request): the blog category, items BL1–BL2 (34 live articles on learn.invoicor.com) and the 12 planned blog guides (L4) are gone from the page log and PLAN.md; `npm run pages` no longer reads the blog's sitemap. 47 briefs that said "the blog owns this" now say what they leave out without pointing to the blog. Site links removed too (2026-11-27, your request): the nav item, both footer links, the `Blog` JSON-LD on the home page, the `llms.txt` lines and `BLOG_URL`. Still yours: the live blog itself (redirect its articles with a 301 to the closest invoicor.com page if you close it).
- [ ] **R11** 🤖 **Compare pages C3–C11** (2026-11-27, your request for C20): 57 more, all English (HL8): **C3** UK (FreeAgent, KashFlow, Crunch, Pandle, Tide, Countingup, ANNA, QuickFile), **C4** Australia and New Zealand (MYOB, Reckon, Hnry, Fergus, Rounded, simPRO), **C5** India (Vyapar, Refrens, myBillBook, Swipe, TallyPrime), **C6** field service, lawn and pest (ServiceTitan, Workiz, Kickserv, GorillaDesk, Service Fusion, FieldEdge, Yardbook, LawnPro, Service Autopilot), **C7** construction and roofing (Buildertrend, JobNimbus, AccuLynx, Contractor Foreman, Knowify, Houzz Pro), **C8** photographers and creative studios (Studio Ninja, VSCO Workspace/Táve, Pixieset, Sprout Studio, Hectic, Paymo, Indy), **C9** payments and banks (Wise, Payoneer, GoCardless, Melio, BILL, Helcim), **C10** invoice apps and design tools (Saldo, Invoice ASAP, Invoice Owl, Canva, Adobe Express), **C11** small-business accounting (Patriot, Bench, ZipBooks, Manager.io, Odoo). Each brief says what to check on the rival's own site and where they're the better choice (MTD, GST e-invoices, payroll, teams). Ambiguous names got a clearer key (bench accounting, indy app, hectic app). **Stopped at C11, not C20:** the rest of the field are booking tools (Fresha, Vagaro, Mindbody, ZenMaid), auto-repair and agency suites, or near-duplicates of a live compare (QuickBooks Solopreneur, Zoho Books) or of uncertain status (Fiverr Workspace), where an honest page would mostly say "stay with them". Demand is unchecked (no keyword tool here): the demand gate at writing time parks the ones nobody searches.
- [ ] **R12** 🤖 **Invoice types D2** (2026-11-27, your request for D20): 10 more general documents, each with its own rules: self-billing, itemized, paid, revised (corrected), cancellation fee, limited company (UK, en-only), purchase order, nonprofit (en-only), pro bono and royalty invoices; 8 of them in all languages (L items appended; the German revised invoice is parked, /de/rechnung-korrigieren owns it). Claims checked against BRAND.md (paid status yes; a sent invoice is locked, so duplicate to revise; no self-billing document type; one discount and one tax rate per invoice). **Stopped at D2, not D20:** the rest are synonyms the category rules forbid (simple, blank, professional; down payment, interim, time and materials, sole trader), owned by another page (rent, vacation rental, VAT/tax invoice, commission: the key check flagged them), or features the app lacks (recurring, subscription, installment tracking). Debit notes and statements wait for the generator (G) category: they need their own document type.
- [ ] **R13** 🤖 **Generators G2** (2026-11-27, your request for G20): 5 more document types for the web generator, all in every language (L711–L720): purchase order, delivery note (packing slip), statement of account, debit note, work order (turns into an invoice). Each needs code first (chunk 44) and says the app itself makes invoices only. The estimate page now owns 'free quote generator' too (quote = estimate). **Stopped at G2, not G20:** the category rule is about 10 documents a small business really sends, and that's what G0–G2 now are. Left out: rent and donation receipts (variants of the receipt page: the key check flags them; cover them there if the demand gate shows it), timesheets (the hours calculator), bills of sale and contracts (legal documents, not invoicing).
- [ ] **R14** 🤖 **Core pages P2** (2026-11-27, your request for P20): 4 more single pages: **/features** (everything the app does, from BRAND.md §10, with an honest 'what it doesn't do'), **/security** (data in Germany, no payments through us, export and delete), **/countries** (the hub of the country pages, after S3) and **/de/impressum** (needs your details, H7). Features and security get language versions (L721–L730). **Stopped at P2, not P20:** core pages are single pages by the category rule. Left out on purpose: a separate /pricing page (it redirects to /#pricing, X5), a cookie policy (the privacy policy covers cookies), reviews or testimonials (only with real ones), a changelog or press page (no search, more upkeep), an accessibility statement (check whether the European Accessibility Act applies; micro-enterprises are exempt).
- [ ] **R15** 🤖 **Planning pages without reading the whole plan** (2026-11-27, your request): `npm run pages:category -- <letter>` shows one category at a glance (its can / can't, every live, planned and parked row, one line each: about 4 KB instead of PLAN.md's 211 KB). The project skill `.claude/skills/seo-add-pages/SKILL.md` is the routine for "add X more pages to <category>": read the rules, what we have and the past stop reasons, say first if planned pages are still unbuilt, return a ranked table (demand, value of its own, parent first, ready) plus what was left out and why, and only after your approval append the rows, the item and its language items. The CSV stays the one source of truth; Markdown is for rules and generated views. **Done (a), 2026-11-27:** one rulebook, [seo/RULES.md](seo/RULES.md): every page (technical, content), thin and duplicate pages (the demand gate, value of its own, waves, indexing), planning new items, languages (the market table is generated into it), and one section per category letter (URL, key, blueprint, can and can't, links, languages). It replaces BLUEPRINTS.md (Guide blueprint dropped), the rule sections of PLAN.md and the can / can't lists in `pages-categories.mjs`, which now only says which rows belong to a category; the site test fails if a category has no section. **Done (b), 2026-11-27:** the near-copy check by 5-word phrases (`scripts/similarity.mjs`): `content:check` fails our own text above 30% alike (was 80%; today's closest pair 10%, a spun copy scores ~93%) across templates, industries and compares together, and a new site test checks every built page of every type and language (above 40%, today 23%) and each type's minimum words; see [RULES.md §2](seo/RULES.md#2-thin-and-duplicate-pages-what-google-punishes). **Done (c), 2026-11-27:** a `score` (1–5) and `score_why` (its evidence) per row, the scale in [RULES.md §3](seo/RULES.md#3-planning-new-items); PLAN.md sorts each item's pages by score and opens with **Best next**, the items that can be built now ranked by their average score (items that wait for a task say so in `needs` and are listed apart: S3 holds 13, S4 holds 4); the site test fails a score outside 1–5 or above 3 without evidence. No row is scored yet: a score needs evidence (Search Console, autocomplete, a keyword tool), so the scores come in at each demand gate, with each new item (the skill sets them), and from the Search Console baseline (X2). Until then the ranking follows the suggested order. Chunk 43 is now called task S3 in 56 briefs. **Still open:** (d) indexing per page type back into the plan after S1. **Docs cleanup** (2026-11-27, your request): `seo/` is only the page plan now; the QA checklist and tracking moved to [docs/QA.md](docs/QA.md) and [docs/TRACKING.md](docs/TRACKING.md), the blog fact check is deleted, and the baseline steps (X2) use date ranges ending 2026-11-17, the day before the launch.
- [ ] **R16** 🤖 **D1: 16 invoice-type templates live** (2026-11-27, your request): deposit, final, milestone, retainer, hourly, monthly, labor and materials, expense reimbursement, service, sales, commercial, invoice without VAT, freelance, independent contractor, subcontractor and past due, each ~1,100–1,200 words with a worked sample (math checked), in `content/templates.json`. **Demand gate:** a search per key (2026-11-27): 8 strong (many dedicated pages from established sites, score 4), 8 some (score 3); **4 parked** with the reason in the CSV: day rate, mileage, for individuals and international (weak results, intent owned by hourly, reimbursement, freelance and commercial; their big local searches can come back as local pages). **Checked against the app's code:** the API rejects negative line prices, so every page says the free generator takes negative lines and the app bills the balance with the earlier invoices in the notes (BRAND.md §10 and RULES.md updated); duplicating gives the next number and copies the notes; a sent invoice can be marked cancelled. **Site changes:** the templates hub has two sections (Invoice types first, then Templates by trade); "an hourly invoice" instead of "a hourly"; the notes heading on these pages says Notes, not Industry notes; "Use this template" now keeps a minus sign (the final invoice's "-$4,500" opened as +4,500 before). **Re-check by 2026-05-27:** the dated sources on the pages (HMRC Notice 700 §25 on reimbursement, GOV.UK invoice basics on no-VAT). The language versions (L61–L70) wait for task S1. Yours: deploy, then check the 16 pages in Search Console after 2–3 weeks. Fix the same day: the PDF heading is fixed ("Invoice"), so the deposit and final pages no longer say to retitle the document, and the commercial page says to write "Commercial invoice" in the first line and ask the carrier whether they need their own form (BRAND.md §10 updated). **Internal links** (2026-11-27, your request): every trade template lists 2–3 invoice types (`invoice_types`, "Invoice types for plumbing jobs"), and every invoice-type page lists its trades ("Deposit invoices by trade"), so the 16 pages now get 6–27 links each from other pages (was 1–8); the commercial invoice, which no trade fits, is in the footer with deposit and freelance.
- [ ] **R17** 🤖 **P1: About and Contact pages** (2026-11-27, your request): [/about](https://invoicor.com/about) (what Invoicor is, four promises it can keep, what it does and doesn't do, who's behind it) and [/contact](https://invoicor.com/contact) (in the app: Settings → Support → Send Feedback with My Submissions; email; help center; what to include per topic; no phone or chat, said plainly), with `AboutPage` and `ContactPage` structured data, in the footer, sitemap and llms.txt. Every claim is from BRAND.md §10, the privacy policy or the iOS code (feedback screens checked 2026-11-27). **Waiting for you (X7):** your legal name, KvK number, VAT number, city and 3–5 sentences about you go in `COMPANY` in `lib/config.ts`; the pages show each field as soon as it's filled and nothing until then. A Dutch business must show its KvK number on its website, so this is worth doing before a big launch. The language versions (L721–L730 style items for P1) come after S1.
- [x] **R18** 🤖 **Page IDs** (2026-11-27, your request): every page has its own ID in `seo/keyword-map.csv` (`id`, the first column): its category's letter and a number (T1–T313, B1–B178, D1–D30, I1–I239, C1–C97, TL1–TL113, CT1–CT39, LO1–LO74, G1–G10, P1–P19), and every language version its page's ID + the language (D4-de). Say **"do D4"** (one page and its language versions), **"do D4-de"**, **"do D1–D20"** (a group) or **"do D1–D20 in German"**; `npm run pages:page D4` shows one page with all its versions. Groups (the old items) are now ranges of IDs with their title, in `GROUPS`; the old L items (L1–L730) and `LANGUAGE_SOURCES` are gone. New pages get the next free ID from `npm run pages`, and IDs never change. Numbered in the old order, so each old item is one range: D1 → D1–D20, D2 → D21–D30, P1 → P10–P11 (About, Contact). Older entries above use the old names: [docs/page-ids-2026-11-27.md](docs/page-ids-2026-11-27.md) translates them.
- [x] **R19** 🤖 **Page log per category + the language gap map** (2026-11-27, your request): `seo/keyword-map.csv` is split into [seo/pages/](seo/pages/), one CSV per category (`T-templates.csv`, `D-types.csv` …), each page with its language versions right below it (D4, D4-de, D4-es …); the scripts read them as one list (`scripts/pages-data.mjs`), so every check across categories still works. **Gap map:** [seo/LANGUAGES.md](seo/LANGUAGES.md) shows, per live page that should exist in every language, which languages it misses: **1,140 versions** (T 500, I 430, D 140, P 70), of which 1,090 wait for **S1** and 50 can be written now (About, Contact, Affiliate, Terms, Privacy in 10 languages). `npm run pages:gaps -- de` lists the German ones as IDs. **New rule (RULES.md §3):** fill a page type's language gaps before planning more English pages of it; the `seo-add-pages` skill says so first. Older entries that mention `keyword-map.csv` mean these files now.
- [x] **R20** 🤖 **S1: language setup for templates and industry pages** (2026-11-27, your request). **S1a done:** /sitemap.xml is now an index of five sitemaps, one per page type (`/sitemaps/pages.xml`, `templates.xml`, `industries.xml`, `compare.xml`, `tools.xml`), built from `lib/sitemap.ts`. The URLs, dates and language links are exactly the old ones (checked: 225 = 225, and IndexNow sees 0 changes), so nothing gets resubmitted. **Yours after the deploy:** in Search Console (Indexing → Sitemaps) the index already submitted shows each type separately after its next read; resubmit `https://invoicor.com/sitemap.xml` to speed it up. That's the per-type indexing check RULES.md §2 relies on. **S1b done:** template and industry pages can now exist in every language. A version is an entry in `content/{locale}/templates.json` or `industries.json` (written for the country, with `translation_of` and its own headings: RULES.md §4); it lives at the language's base (/de/vorlagen, /nl/templates, /fr/modeles, /es/plantillas, /it/modelli, /pt/modelos, /pl/wzory, /sv/mallar, /da/skabeloner, /nb/maler; industries /de/branchen …) with its own slug. Each language gets its hub, its menu and footer links, hreflang both ways (English ↔ every version), its entries in the templates and industries sitemaps, a language switcher that leads to the same page, and "Use this template" in that language's generator; `npm run pages` files it as D4-de. The fixed page text is written in all 11 languages (`lib/i18n/pages/content/`). Nothing shows until a language has a page: no empty hubs. **Checked:** the English template and industry pages and hubs render exactly as before (text, title, description, canonical, hreflang compared on 6 pages), and a temporary German deposit page and installer page (not committed) went through the whole chain: page, hub, menu, switcher both ways, sitemap, generator prefill, page log (D1-de). **Next:** the 1,140 language gaps ([seo/LANGUAGES.md](seo/LANGUAGES.md)) can all be written now, German first.
- [ ] **R21** 🤖 **D1–D20 in German: 12 pages live under /de/vorlagen** (2026-11-27, your request): Anzahlungsrechnung (D1-de), Schlussrechnung (D2-de), Teilrechnung (D3-de), Stundenrechnung (D4-de), Dauerrechnung (D7-de), Rechnung Lohn und Material (D8-de), Rechnung Dienstleistung (D9-de), Handelsrechnung (D11-de), Auslagen weiterberechnen (D14-de), Kleinunternehmer-Rechnung (D15-de), Rechnung Freiberufler (D16-de), Subunternehmer-Rechnung (D18-de), plus the German templates hub. Written for Germany (euros, German number format, 19 % USt, Sie), each ~1,100–1,200 words, not translations. **German demand gate** (search, 2026-11-27): 7 strong, 5 some; **parked:** Pauschalrechnung (D6-de: no German retainer term) and Verkaufsrechnung (D10-de: an ordinary Rechnung, LO1 covers it). **Facts** checked on gesetze-im-internet.de and the BMF e-invoicing FAQ the same day (§14 Abs. 4/5, §19 with the 2025 limits, §13b/§14a, §33 UStDV, §4/§6/§6a, §10 durchlaufende Posten, §286/§288 BGB, 8-year retention, the e-invoicing deadlines with the PDF-needs-consent rule); every B2B page says when a PDF is still fine and that Invoicor makes PDFs, not XRechnung/ZUGFeRD. **Found while checking:** (1) the generator read "1.200,00 €" as 1.2: fixed, German and English formats both parse now (tests); (2) **the PDF always prints the tax line, also at 0 %**, so the English no-VAT page's "leave the rate empty so no tax line appears" was wrong: fixed there and on the German pages (BRAND.md §10 updated). **Yours (product idea):** hide the tax line when the rate is 0 (the template CSS already hides empty lines: the API's `utils/templates.py` and `lib/generator/fill.ts` would leave TAX_RATE_DISPLAY/TAX_AMOUNT_DISPLAY empty at 0 %); that suits Kleinunternehmer, exports and §13b invoices. A native German read of the 12 pages is worth it before a big push. Re-check the facts by 2027-05-27.
- [ ] **R22** 🤖 **T1–T50 in German: the 10 biggest trades live** (2026-11-28, your request; 10 because RULES.md §2 says a new page type starts small and grows after it indexes): Rechnung Fotograf (T1-de), Heizung Sanitär (T3-de, the German SHK trade, which also covers plumbing), Grafikdesigner (T4-de), Unternehmensberatung (T8-de), Gebäudereinigung (T9-de), Maler (T14-de), Webdesigner (T15-de), Fliesenleger (T26-de), Übersetzer (T46-de), Musikunterricht (T49-de), each linked to its German invoice types. **German demand gate on all 50** (2026-11-28): 8 strong, 9 some, 33 weak. **Parked with the reason** (35): the weak ones (mostly covered in Germany by one general Handwerkerrechnung, LO9, or not a separate trade there), plumbing (folded into SHK), construction (its §13b and Abschlag demand is owned by D18-de, D3-de, D2-de) and Renovierung (Handwerkerrechnung). **Planned for later** (5, score 3): Hausmeisterservice, Catering (7/19 % rules need a fresh check), Trockenbau, Maurer, DJ. **Trade facts** checked on gesetze-im-internet.de and the UStAE the same day: 7 % only for usage rights (photographers, designers; web design normally 19 %), EU business clients under §3a (not §13b), §13b Nr. 4 and Nr. 8 with the USt 1 TG certificate (model of 10.04.2026), §35a (20 % of labour, max. 1.200 € for craft work; max. 4.000 € for household services such as cleaning: a research slip said 800 €, caught and fixed before writing), JVEG per 55 characters, music lessons' VAT (hedged, Stand November 2026). **Next:** deploy the German pages, check their indexing after 3–4 weeks, then the 5 planned trades and the German industry pages (I).
- [ ] **R23** 🤖 **D1–D20 in Dutch: 10 pages live under /nl/templates** (2026-11-28, your request): aanbetalingsfactuur (D1-nl), eindfactuur (D2-nl), termijnfactuur (D3-nl), periodieke factuur (D7-nl), verkoopfactuur (D10-nl), commerciële factuur (D11-nl), kosten doorberekenen (D14-nl), factuur zonder btw/KOR (D15-nl), zzp-factuur (D16-nl), factuur onderaannemer/btw verlegd (D18-nl), plus the Dutch templates hub. Written for the Netherlands (je, € 1.234,56, 21 % btw, the KvK number in the PDF's KVK-nummer field). **Dutch demand gate** (2026-11-28): 4 strong, 6 some; **parked:** urenfactuur, voorschotfactuur, arbeid en materiaal, dienstenfactuur (no dedicated Dutch pages). Past due and independent contractor stay English. **Facts** checked the same day on belastingdienst.nl, kvk.nl, ondernemersplein, rijksoverheid.nl and einvoice.belgium.be: factuureisen, KvK number required, advance payments (compulsory vs voluntary), KOR (€ 20.000, confirmation first, an exemption is not 0 %), btw verlegd, export/ICL, payment terms and 10,4 % handelsrente, 7-year bewaarplicht, **e-invoicing: NL planned for 1 July 2030 (not law), Belgium B2B via Peppol since 1 January 2026** (every B2B page says it in one sentence). **Found:** the generator now also reads "€ -45,50" and "-€ 45,50" (tests); app labels quoted as they are ("Duplicate Invoice", "Paid", "Cancelled"). **The 0 % BTW line** shows on KOR invoices, which the Dutch KOR page says plainly; one more reason for the tax-line fix (R21). A native Dutch read before promoting them.
- [ ] **R24** 🤖 **D1–D20 in French: 10 pages live under /fr/modeles** (2026-11-28, your request): facture d'acompte (D1-fr), facture de solde (D2-fr), facture de situation (D3-fr), facture récurrente (D7-fr), facture de prestation de services (D9-fr), facture commerciale (D11-fr), refacturation de frais (D14-fr), facture sans TVA (D15-fr), facture freelance (D16-fr), facture sous-traitant/autoliquidation (D18-fr), plus the French templates hub. Written for France (vous, 1 234,56 € with non-breaking spaces, 20 % TVA, the SIREN in the PDF's SIRET field, the mandatory B2B lines in the notes). **French demand gate** (2026-11-28): 8 strong, 4 some; 10 built (the start-small rule), **planned later:** facture travaux, facture de vente; **parked:** taux horaire, provision. **Facts** checked the same day on service-public, impots.gouv.fr, Légifrance and einvoice.belgium.be: mandatory mentions incl. the new e-invoicing ones, **e-invoicing: receiving for all since 1 September 2026, issuing for PME and micro from 1 September 2027** (every B2B page says so, and that Invoicor makes PDFs, not Factur-X), franchise en base 2026 thresholds (the 25 000 € reform abandoned), acomptes, autoliquidation (client VAT number not mandatory), débours, payment terms and the 40 € indemnity, retention. The CGI is renumbered in 2027: re-check the article numbers then. **Fixed:** the generator now reads French amounts ("1 234,56 €" with normal, non-breaking or narrow spaces). Same 0 % TVA line note as R21/R23. A native French read before promoting them.
- [ ] **R25** 🤖 **D1–D20 in Spanish (8 pages live) and in Italian, Portuguese, Polish (parked)** (2026-11-28, your requests). **Spanish, under /es/plantillas:** factura de anticipo (D1-es), factura recurrente (D7-es), mano de obra y materiales (D8-es), factura de venta (D10-es), factura comercial (D11-es), suplidos (D14-es), factura sin IVA (D15-es: Spain has no small-business exemption), inversión del sujeto pasivo (D18-es), plus the Spanish hub; written for Spain (tú, 1.234,56 €, 21 % IVA), each saying that Mexico and most of Latin America need electronic invoices. **Facts** (boe.es, sede.agenciatributaria.gob.es, 2026-11-28): **Verifactu now one deadline, 6 October 2028** (RDL 43/2026 of 24 November; the 2027 dates are out of date, re-check the planned Verifactu page LO43 before writing it); **B2B e-invoicing approved** (RD 238/2026): 6 October 2027 over 8 M€, 6 October 2028 for the rest; IVA rates, advance payments, inversión del sujeto pasivo, suplidos, Ley 3/2004, retention. **Held, not parked: factura autónomo, factura de servicios, factura por horas** (strong demand) **wait for a product gap:** Spanish professionals billing businesses must show the IRPF retention (15 %, 7 % at the start) on the base before IVA; Invoicor can't (no retention line; a negative line in the generator comes off before the IVA). The same blocks the planned LO65 (factura con retención IRPF). **Yours:** a retention line (a percentage off the total, after tax, on the base) in the API, app and generator would unlock them. Parked: factura final, por hitos, iguala. **Italian, Portuguese, Polish: all 14 versions each parked** (your decision for Italian, the same for the other two): a valid invoice there must be an SdI e-invoice (Italy), come from AT-certified software with ATCUD and QR code (Portugal) or go through the KSeF (Poland); Invoicor makes PDFs, so an honest page couldn't offer to make the invoice. Revisit if that changes.
- [ ] **R26** 🤖 **D1–D20 in Swedish: 10 pages live under /sv/mallar** (2026-11-28, your request). Förskottsfaktura (D1-sv), slutfaktura (D2-sv), delfaktura (D3-sv), återkommande faktura (D7-sv: says honestly that Invoicor has no recurring invoices, you duplicate), arbete och material (D8-sv, ROT in one sentence), utlägg och vidarefakturering (D14-sv), handelsfaktura (D11-sv), faktura utan moms (D15-sv), faktura frilans (D16-sv, F-skatt and egenanställning), omvänd byggmoms (D18-sv), plus the Swedish hub; written for Sweden (du, 1 234,56 kr, 25 % moms). **Facts** (skatteverket.se, riksdagen.se, 2026-11-28): momsbefrielse up to 120 000 kr ("undantagen från momsplikt" is enough), omvänd betalningsskyldighet in construction (invoice by the end of the second month), förskott taxed when received, räntelagen (30 days B2B unless explicitly agreed, 450 kr), seven years' bokföring, public-sector e-invoices (Peppol) since 2019 with no domestic B2B duty yet, food at 6 % until end-2027. Planned: faktura tjänster (D9-sv, re-check demand). Parked: faktura per timme, retainer, faktura varor (weak demand). Finnish added as HL10 (blocked until the API prints Finnish).
- [ ] **R27** 🤖 **D1–D20 in Danish: 10 pages live under /da/skabeloner** (2026-11-28, your request). Acontofaktura (D1-da: a depositum is not an advance), delfaktura (D3-da), timefaktura (D4-da), abonnementsfaktura (D7-da: no recurring invoices in Invoicor, you duplicate), arbejdsløn og materialer (D8-da, håndværkerfradrag in one sentence), faktura for ydelser (D9-da), handelsfaktura (D11-da), udlæg (D14-da), faktura uden moms (D15-da), freelancefaktura (D16-da), plus the Danish hub; written for Denmark (du, 1.234,56 kr., 25 % moms). **Facts** (Den juridiske vejledning 2026-2, skat.dk, erhvervsstyrelsen.dk, 2026-11-28): momsbekendtgørelsen § 58, the 50.000 kr. limit per calendar year since 2025, advances taxed when paid (§ 23, stk. 3), udlæg conditions (§ 27, stk. 3), renteloven (+8 points, 310 kr.), 5 years' retention, public-sector e-invoices (NemHandel), B2B e-invoicing still voluntary (a PDF is fine), EU B2B e-invoicing from July 2030. **Denmark has no domestic reverse charge for building work**, so the subcontractor page is parked (it would add nothing). Planned: salgsfaktura (D10-da). Parked: slutfaktura, retainer, underentreprenør. Each page says Invoicor isn't a bookkeeping system: the PDF goes into your bookkeeping.
- [ ] **R28** 🤖 **D1–D20 in Norwegian: 3 pages live under /nb/maler, 7 held for EHF** (2026-11-28, your choice: the PDF-safe pages only). **The finding:** Norway makes e-invoices (EHF/Peppol) mandatory for invoices to business buyers registered in ELMA from **1 January 2027** (lov 19 juni 2026 nr. 39, FOR-2026-09-29-1933; skatteetaten.no: a PDF doesn't meet it). A PDF stays valid for private clients, buyers abroad, buyers not in ELMA and sellers ≤ 50 000 kr a year. **Live:** faktura uten mva (D15-nb, small sellers), handelsfaktura (D11-nb, export: mval § 6-21, proof of exit), faktura arbeid og materialer (D8-nb, private clients: håndverkertjenesteloven §§ 32, 36), plus the Norwegian hub. **Held (planned, blocked until Invoicor sends EHF):** forskuddsfaktura (a VAT invoice before delivery is generally not allowed, mval § 15-10), sluttfaktura, a-konto-faktura, fakturere timer, repeterende faktura, viderefakturering/utlegg, faktura frilanser. Parked: retainer, tjenester, salgsfaktura, underleverandør (no domestic building reverse charge). **Also fixed:** the Norwegian generator guide now states the 2027 EHF rule (it only named the public sector). **Yours:** EHF sending (Peppol) in the API would unlock 7 Norwegian pages and keep Norwegian business users after 2027.
- [ ] **R29** 🤖 **About and Contact in all 10 languages (P10, P11: 20 pages)** (2026-11-28, your request). /de/ueber-uns + /de/kontakt, /nl/over-ons + /nl/contact, /fr/a-propos + /fr/contact, /es/sobre-nosotros + /es/contacto, /it/chi-siamo + /it/contatti, /pt/sobre-nos + /pt/contacto, /pl/o-nas + /pl/kontakt, /sv/om-oss + /sv/kontakt, /da/om-os + /da/kontakt, /nb/om-oss + /nb/kontakt. Same facts as the English pages (BRAND.md §10), each language's tone and iPhone cancel path from its help page, app screen names in English, privacy/terms/affiliate marked as English-only. Built: the text moved into `lib/i18n/pages/trust/{lang}.ts` (English pages use the same views, text unchanged), routes `about`/`contact` in `lib/i18n/routes.ts` (hreflang, switcher and sitemap follow), About and Contact in every localized footer, the business-details block localized (a bare country name for the "Based in" row). 👤 Native check later: the Polish "Prowadzony z Holandii", Portuguese "o Invoicor" vs "a Invoicor" on the Android page. X7 (your company details) fills the block in every language at once.
- [ ] **R30** 🤖 **The last 2 French invoice types: facture travaux (D8-fr) and facture de vente (D10-fr)** (2026-11-28, your request), under /fr/modeles, written for France with the R24 facts (checked the same day): main-d'œuvre et fournitures (reduced 10 %/5,5 % renovation rates hedged, sample at 20 %), sale of goods (franchise 85 000 €, 293 B, delivery date and "Nature de l'opération : biens"). Linked from facture-sous-traitant and facture-commerciale. French D is now complete: 12 live, 2 parked.
- [x] **R31** 🤖 **Automatic page dates** (2026-11-28, your request). Every sitemap URL now has its own date: when its own text last changed, kept in `content/page-dates.json` (date + a fingerprint of the page's text: its content entry or language dictionary, not the shared header and footer; `lib/page-sources.ts`). `npm run dates` updates it and **runs before every commit by itself** (.husky/pre-commit); a unit test fails if a date is missing or stale, so CI can't deploy a wrong date. The sitemaps' `<lastmod>` and the "Updated" line on template, industry and compare pages read it; the old fixed dates (`CONTENT_UPDATED_AT`, which said 2026-11-17 for pages made today) are gone. First fill from git history per page: 130 pages unchanged since 2026-11-18, 24 from 2026-11-26, 65 from 2026-11-27, 1 from 2026-11-25, 107 from today. **Yours:** deploy (`bash deploy/deploy.sh`), then the sitemap index tells Google which types changed (pages and templates: 2026-11-28).
- [ ] **R32** 🤖 **T1–T50 in Dutch: the 10 strongest trades live under /nl/templates** (2026-11-28, your request; 10 because a new type starts small). Aannemer (T12-nl), grafisch ontwerper (T4-nl), schilder (T14-nl), hovenier (T7-nl), schoonmaakbedrijf (T9-nl), personal trainer (T16-nl), bijles (T17-nl), fotograaf (T1-nl), loodgieter (T2-nl), muziekles (T49-nl), each linked to its Dutch invoice types. **Dutch demand gate on all 50** (the big Dutch bookkeeping brands have almost no per-trade invoice pages, so the field is open; demand shows up as trade-specific btw questions). **Trade facts** (belastingdienst.nl, kvk.nl, 2026-11-28): 9 % for painting, plastering and wallpapering homes over 2 years incl. materials; 9 % for cleaning inside homes; insulation labour 9 %, material 21 %; verleggingsregeling covers construction, cleaning and garden work; personal training normally 21 % (9 % only with a facility; the 2026 sport rise was scrapped); bijles exempt only with exempt education; music lessons exempt under 21; photo book with a shoot 9 %; plants 9 % (21 % from 2028 proposed). **Planned (11, next round after these index):** installateur, elektricien, consultant, webdesigner, catering, garage, glazenwasser, stukadoor, DJ, bloemist, masseur. **Parked (29)** with the reason.
- [ ] **R33** 🤖 **German industry pages: the first 10 live under /de/branchen** (2026-11-28, your request): Rechnungsprogramm für Maler, Reinigungsfirma, Garten- und Landschaftsbau, Fotografen, Fliesenleger, Elektriker, SHK, Personal Trainer, DJ, Coaches und Berater, plus the hub. **Demand gate on all 43** (brand pages at Lexware Office, sevdesk, Sage, Streit, WISO): nearly every competitor sells cloud bookkeeping with XRechnung/ZUGFeRD; nobody owns an iPhone-first angle per profession. So the pages are written for one-person businesses billing private clients and Kleinunternehmer, and say plainly in the subtitle, an FAQ and the tax section that Invoicor makes PDFs, not e-invoices (B2B e-invoices from 2027/2028). Stats are rules and billing practice only, no market numbers. The six German trade templates with a matching profession now link to their industry page and back. **Planned (10):** Dachdecker, Tischler, Grafikdesigner, Bodenleger, Maurer, Webdesigner, Übersetzer, Massage, Texter, Catering. **Parked (23):** Kfz (workshops need parts records), Handwerker (a head term for a general page), Friseur (salons need a till), Musiklehrer (recurring billing), and 19 with weak demand.
- [ ] **R34** 🤖 **T1–T50 in French: the 10 strongest trades live under /fr/modeles** (2026-11-28, your request): plombier, électricien, maçon, peintre, menuisier, carreleur, graphiste, consultant, nettoyage, cours particuliers, each linked to its French invoice types. **Trade facts** (impots.gouv.fr, entreprendre.service-public.gouv.fr, legifrance, Conseil d'État, 2026-11-28): 10 %/5,5 % on works in homes over 2 years, the attestation replaced on 1 March 2025 by the client's mention on the devis or facture, fossil boilers at 20 % since March 2025; building artisans' insurance details on devis and factures and the décennale certificate attached (Invoicor has no attachment field: details in the notes, certificate sent alongside); services à la personne (10 %, 50 % tax credit, D7233-1 mentions); private lessons exempt (261-4-4° b, personal teaching only since CE 1 July 2025); graphistes as artistes-auteurs (10 % on droits d'auteur, précompte). **Planned (17):** plaquiste, garage, rédacteur web, photographe, coach sportif, chauffagiste, couvreur, paysagiste, serrurier, traiteur, fleuriste, développeur web, community manager, traducteur, architecte d'intérieur, praticien bien-être, multiservices. **Parked (22)** with the reason.
- [ ] **R35** 🤖 **T1–T50 in Danish: the 10 strongest trades live under /da/skabeloner** (2026-11-28, your request): VVS, elektriker, tømrer, maler, murer, rengøring, vinduespudser, anlægsgartner, personlig træner, konsulent, each linked to its Danish invoice types. Only Dinero has per-trade pages (image-only templates), so the gate weighed Danish rules to write about. **Trade facts** (skat.dk, JV 2026-2, retsinformation, 2026-11-28): servicefradrag 18.300 kr. and grønt håndværkerfradrag 9.000 kr. in 2026, what the invoice must show (labour separate, date, address, CVR), electronic payment, the client claims it himself, and servicefradrag only from a momsregistreret business; painting is in neither list (the page says so); from 2026 25 % moms on personal training and music lessons for adults 30+; specified invoices for consumer work på regning (markedsføringsloven § 15), the 15 % overslag rule comes from AB-Forbruger, not law; no autorisationsnummer required on invoices. **Planned (9):** entreprenør, hvidevarereparation, musiklærer, privatundervisning, massør, fotograf, grafisk designer, webudvikler, DJ. **Parked (31)** with the reason (many covered by VVS, murer, tømrer, anlægsgartner or rengøring).
- [ ] **R36** 🤖 **T1–T50 in Spanish: 10 trades live under /es/plantillas, written for private clients; Swedish trades parked** (2026-11-28, your requests). **Spanish live:** fontanero, electricista, pintor, carpintero, reformas, jardinero, limpieza, taller mecánico, fotógrafo, clases particulares, each linked to its Spanish invoice types. **The IRPF line decides:** professional trades (sección 2ª IAE) billing businesses must show the 15 % retention, which Invoicor can't: diseñador gráfico, consultor, traductor, community manager, desarrollador web, redactor, interiorista are planned but **blocked** (with the IRPF note). Módulos trades billing businesses owe 1 % (art. 95.6 RIRPF): one honest sentence per page. **New fact:** from **1 December 2026** (RDL 29/2026, BOE 12 Nov 2026) the 10 % IVA on home works also covers rented main homes and **needs payment by card, transfer, named cheque or bank deposit; cash means 21 %**. The reformas, pintor, fontanero, electricista and carpintero pages say so. Competitors wrongly show 15 % on gardening and cleaning invoices; ours say no retention. **Planned (12, for private clients):** catering, albañil, construcción, mudanza, climatización, cerrajero, electrodomésticos, entrenador personal, clases de música, masajista, DJ, maquilladora. **Parked (21).** **Swedish: all 50 parked** (your decision): no Swedish site has per-trade invoice pages, demand gathers around ROT/RUT and omvänd byggmoms, and a ROT/RUT invoice must show the deduction and the amount to pay, which Invoicor's PDF can't (full total; deduction only in the notes; no claim to Skatteverket). **Yours:** a ROT/RUT deduction line would unlock Swedish trades (and the planned ROT/RUT page LO11).
- [ ] **R40** 🤖 **T1–T50 in Norwegian: 10 private-client trades live under /nb/maler** (2026-11-28, your request): rørlegger, elektriker, snekker, malerfirma, bilverksted, vaskehjelp, personlig trener, privatundervisning, musikklærer, fotograf. Written for invoices to private customers, because from 1 January 2027 invoices to businesses in ELMA must be EHF (each intro says so). Big Norwegian brands have no per-trade invoice pages (only "regnskapsprogram for" pages), so demand is thin but open. **Trade facts** (lovdata.no, skatteetaten.no, arbeidstilsynet.no, 2026-11-28): håndverkertjenesteloven § 32 (estimate max +15 %) and § 36 (specified invoice, **no separate invoice or booking fees**); electricians registered in Elvirksomhetsregisteret (not required on the invoice); cleaning only from approved firms, also for consumers; bilpleie/hjulskift approval since July 2022; teaching (incl. music and personal training instruction) exempt under mval § 3-5; ordinary photos 25 %; Norway has no household-services deduction. **Planned (25):** 18 for private clients (byggmester, catering, anleggsgartner, flyttebyrå, massør, murer …) and 7 blocked until Invoicor sends EHF (grafisk designer, konsulent, webutvikler, eventplanlegger, oversetter, tekstforfatter, regnskapsfører). **Parked (15).** **Also fixed:** the live faktura uten mva page cited the Swedish "Skatteverket"; it now says Skatteetaten.
- [x] **R41** 🤖 **T1–T50 in Italian: all parked** (59: the 50 plus the 9 newer live English trades) (2026-11-28, your request; the same decision you made for the Italian invoice types in R25): every Italian invoice, B2B, B2C and for forfettari, must be an XML e-invoice through the SdI, so a trade page couldn't honestly offer to make the invoice with Invoicor. No demand check was run (it wouldn't change the outcome). Recorded in the page log with the reason; revisit if Invoicor sends FatturaPA through the SdI.
- [ ] **R37** 🤖 **Plan review: re-ranked by demand, fit and odds; a new Guides category** (2026-11-28, your request). **Why:** none of the 955 planned English pages had a score, so "Best next" ranked every group 3.0 and the order was hand-made: auto repair sat behind ~365 smaller pages, the receipt and estimate generators and the Word/Excel template pages (the biggest keys of the niche) were blocked or last, and about a third of the plan targeted searchers who don't send invoices. **Evidence:** one US search per exact key for 76 keys (2026-11-28; no keyword tool, so no volumes), plus the Search Console round of 2026-11-18. **Scored:** 70 rows with that evidence (49 at 4, 18 at 3 where the results were mixed, 3 at 2 where they were weak or off-target; the 4s include auto repair, towing, trucking, rent, attorney, therapist, architect, the 5 direct mobile rivals, PayPal/Stripe/Square fee calculators, late fee, receipt and estimate generators, Word/Excel/Google Docs/PDF templates, 9 of the 10 guides; lawn care companies from Search Console) and 168 at 2 with the reason (niche trades and professions, India and field-service compares, finance-team tools, small English country pages). **Parked (245), each with the reason in its row:** B41–B178 (trade × billing type is a sub-search; 3 of 10 checked had no dedicated pages: B1, B6, B14 parked by the gate), 84 niche industry pages ("invoice app for farriers, loggers, kennels …": doorway risk), 20 tools whose searchers are homeowners or employees (concrete, sod, board feet, overtime, hourly-to-salary …). **New order** (`ORDER` in `scripts/pages-items.mjs`): big trades (T141–T156) → who invoices (I144–I152) → direct rivals (C21–C40) → invoice tools (TL5–TL15, TL63–TL75) → **S6** document modes → receipt/estimate/proforma/credit note → **S5** downloadable files → Word/Excel/Google Docs/PDF pages (P16–P19) → **S7** guide page type → guides → then the proven types, the long tail last. **New tasks:** S5 (files, chunk 53), S6 (generator document modes, chunk 44: G2–G10 now say `needs`, they were listed as ready), S7 (guide page type). **New category GU · Guides** ([RULES.md §5](seo/RULES.md#gu--guides)): GU1–GU10 (how to write an invoice, what is an invoice, invoice vs receipt, quote vs invoice, net 30, how to send an invoice, unpaid invoices, invoicing as a freelancer, on iPhone, tracking invoices) and the /guides hub (P20). "Invoice vs purchase order" left out (too close to D27). **Rules:** RULES.md §3 now scores fit and odds too (a searcher who wouldn't invoice caps a page at 2; big brands on the results page go in `score_why`); the planning skill follows it. **Plan now:** 725 English and local pages to build (was 955), 6,725 with languages (was 9,175). **Yours:** decide S5 (real Word/Excel files are a product to maintain); export the Search Console baseline (X2) and, if you can, connect Ahrefs, so the 487 unscored rows get real volumes; re-rank after the 2026-12-16 Search Console check.
- [ ] **R38** 🤖 **T141–T156: 15 trade templates live** (2026-11-28, your request): auto repair, auto body, dog grooming, hair salon, architect, real estate, equipment rental, private investigator, phone repair, upholstery, life coaching, bartending, plastering, concrete and event venue, each ~880–1,290 words with a worked sample (totals computed exactly, not by hand), in `content/templates.json`. **Demand gate:** the 8 rows the plan review hadn't checked were searched (2026-11-28): 6 strong, 1 some (upholstery); **furniture assembly (T150) parked**: two dedicated pages only, and FreshBooks pitches its handyman template for it (a sub-niche of /templates/handyman). **Sourced facts:** California's repair invoice rules (B&P § 9884.8, 16 CCR § 3356, BAR "Write It Right") and the NAR settlement changes of 17 Aug 2024 (nar.realtor FAQ), both checked 2026-11-28; re-check by 2027-05-28. **Samples that teach the app's limits:** parts-only sales tax as its own line with the invoice at 0% (auto repair); the insurer's share against the $500 deductible in the deposit field (auto body); deposits, retainers and earlier payments subtracted, with the app's way (bill the balance, name the earlier invoice) in each FAQ; the plastering sample is UK (£, not VAT registered, CIS on labour). **Briefs changed:** the hair salon sample is a wedding only (booth rent and a bridal party go to different clients; booth rent is explained in the notes); pages whose planned industry page doesn't exist yet link no industry (architect, real estate, equipment rental, PI, phone repair, upholstery) or the nearest live one (dog grooming → pet care, bartending → caterers, plastering → contractors, concrete → masons). **Auto detailing narrowed** to detailing (title, H1, parts and shop-supply advice moved to auto repair; the "card on file to auto-bill" advice removed: the app takes no payments). Every invoice-type page now lists these trades where they fit. **Language versions** (150, the gap map) aren't part of this run: ask per language. **Yours:** deploy, then check the templates sitemap in Search Console after 2–3 weeks.
- [ ] **R39** 🤖 **I144–I152: 4 "who invoices" industry pages live, 5 parked** (2026-11-28, your request): **/industries/self-employed**, **/industries/freelancers**, **/industries/tradespeople** (UK, Irish, Australian and NZ wording: labour and materials, CIS, GST) and **/industries/home-service-businesses** (honest about being just invoicing, not a field-service suite). Every claim is from BRAND.md §10 (no timer, no reminders, no recurring invoices, not a payment processor); the stats name no invented numbers. **Demand gate** (2026-11-28): self-employed, freelancers and tradespeople some (App Store listings take much of the page), home service businesses strong but owned by Housecall Pro, Jobber and ServiceTitan; **parked:** independent contractors (weak; the invoice-type page and /industries/freelancers cover it), gig workers (App Store listings only), crafters (one tool), online sellers and wholesalers (searchers want store integrations, inventory and bulk B2B invoicing the app doesn't have). **Code:** an industry entry can now list template pages itself (`templates` in `content/industries.json`, checked at build), since invoice-type pages can't point to an industry: the four pages link freelance, no-VAT, hourly, retainer, labor and materials, subcontractor, service and monthly invoices. **Language versions** not included (the gap map); tradespeople is a UK/AU word, so it may stay en-only.
- [ ] **R42** 🤖 **C21–C40: 16 compare pages live, 4 parked** (2026-11-28, your request): Invoice Simple, Invoice Home, Moon Invoice, Invoicely, PayPal Invoicing, Tradify, FieldPulse, Hiveage, SumUp Invoices, Dubsado, 17hats, Plutio, Kashoo, Invoicera, Akaunting and InvoiceBerry, all English (HL8). **Every competitor fact is from its own pricing page, help centre or App Store listing, checked 2026-11-28** (source and month on each page); where a vendor's site blocked reading, the page says which source was used (Invoice Simple: App Store + help centre; Moon Invoice: its own blog + App Store; PayPal: its US fee page, updated 4 Nov 2026). Each page says where the rival is the better choice (estimates, reminders, recurring billing, Android, CRM, bookkeeping) and states our limits (50 invoices a month on Pro, no estimates). **Demand gate:** 11 of the 15 unchecked keys had dedicated pages (8 strong, 3 directory-only); **parked:** Sage Accounting (prices unverifiable, retired in the US on 31 Dec 2024; unpark after checking sage.com/en-gb/pricing by hand), Moxie (the name search is swamped by other products), Wix Invoices (no dedicated pages), Due (moved to annuities, no invoicing app, site unreadable). **Re-check all prices by 2027-02-28** (RULES.md §5 C: no competitor price older than 3 months). Language versions: none (compare pages stay English).
- [ ] **R43** 🤖 **Tasks S6 and S7: document modes in the free generator, and the guide page type** (2026-11-28, your request; code only, no new URLs). **S6:** the free generator now makes an invoice, a **receipt, an estimate (quote), a proforma invoice or a credit note** (`lib/generator/documents.ts`): a Document picker in step 2, the heading, number label and due-date label per document in all 11 languages (receipt: Receipt Number, Payment Date, Amount Paid; estimate: Valid Until; credit note: no due date), no pay-online button on documents that don't ask for payment, numbers renamed INV- → REC-/EST-/PRO-/CN- when switching, `?doc=receipt` links for the coming G2–G5 pages, the PDF title and file name follow. Invoices are unchanged (the API parity test still passes). Words are our own per language: the API's labels call a French estimate "Estimation" (people say devis) and spell the Dutch receipt number "Kwitatienummer" (worth fixing in `invoicor_api`). Checked in a browser: `?doc=receipt` opens a receipt preview. **The second set** (purchase order, delivery note, statement, debit note, work order) needs its own fields, not just words: new task **S8**, and G6–G10 now wait for it. **S7:** guides are a page type: `content/guides.json` (`guideSchema`: the short answer, sections with points or a table, a worked example, mistakes, FAQ, linked templates, tools and guides), `GuideView` (Article + BreadcrumbList + FAQPage JSON-LD), the /guides hub, a `guides.xml` sitemap and a footer link that appear with the first guide, and the content check at 900 words. Static export refuses a route with no page, so the route file is added with the first guide; `tests/unit/guides.test.ts` fails if guides and the route file don't go together. Tested by building a temporary guide (not committed): hub, page, sitemap, JSON-LD and footer all rendered. **Next:** G2–G5 (the document generator pages) and GU1–GU10 can now be written.
- [ ] **R44** 🤖 **G2–G5: 4 document generator pages live** (2026-11-28, your request): **/free-receipt-generator**, **/free-estimate-generator** (owns "free quote generator" too), **/free-proforma-invoice-generator** and **/free-credit-note-generator**, English. Each is the free generator opened in that mode (task S6; `?doc=` still wins), with ~790–800 words of its own below the tool (`lib/i18n/pages/generator/documents-en.ts`): the steps, what the document must include, how it differs from its neighbours, the tax or customs point (hedged), tips, generator vs app and 6 FAQs. **Honest about the app:** every page says the app makes invoices only (receipts: mark an invoice paid; credit notes: cancel and duplicate a sent invoice). **Linked both ways:** each generator page, the invoice generator included, links the other four. **Fixed:** the invoice generator said "This generator makes invoices"; that line now names the five documents in all 11 languages (the Italian, Portuguese and Polish versions keep their SdI, certified-software and KSeF notes); the Polish receipt is "Pokwitowanie" (a "paragon" is a fiscal till receipt). **Near-copy check:** the generator form is the same on every page, which put three pairs at 40–42%; the check now compares a generator page from its own text down (`data-similarity-start`, `scripts/similarity.mjs`), and the most alike pair is 13%. Checked in a browser: each page opens in its mode with its number prefix, and the invoice page switches a saved receipt draft back to INV-. **Language versions:** none yet (G pages are `localize: yes`; the gap map lists them).
- [ ] **R45** 🤖 **GU1–GU10: 10 guides and the /guides hub live** (2026-11-28, your request): how to write an invoice, what is an invoice, invoice vs receipt, quote vs invoice, net 30, how to send an invoice (3 email templates), how to follow up on an unpaid invoice (a reminder timeline and 3 emails; en-only), how to invoice as a freelancer, how to make an invoice on iPhone, how to track invoices; 1,004–1,179 words each on the built page, each with a short answer, a table or checklist, a worked example, mistakes, FAQs and links to templates, tools, the free generators and the other guides (`content/guides.json`). **Sourced facts (checked 2026-11-28; re-check by 2027-05-28):** EU Late Payment Directive 2011/7/EU (B2B terms up to 60 days unless expressly agreed and not grossly unfair; public bodies 30), UK statutory interest at base rate + 8% with £40/£70/£100 fixed sums (GOV.UK), small claims up to £10,000 in England and Wales; US rules hedged (no general federal rule; state limits). **Honest about the app:** no reminders, no estimates, no recurring invoices, no bank matching, needs a connection; repeat invoices by duplicating (which gives the next number). **Code:** the guide route file is now in place (task S7's pairing test passes), guides can link other site pages (`links`: the receipt, estimate and invoice generators), and the footer shows "Invoicing guides". Most alike pair 11%. Language versions: none yet (GU7 en-only by design: the LO reminder pages cover each country's law).
- [ ] **R46** 🤖 **Task S8: five more document modes in the free generator** (2026-11-28, your request; code only, no new URLs). **Purchase order** (PO-): "Supplier" replaces Bill to on the document and in the form, "Delivery Date" replaces the due date, no pay-online button. **Delivery note** (DEL-): prices and totals hidden (one stylesheet on the classes all 21 templates share; a test checks every template has them), "Deliver To" and "Delivery Date". **Statement** (STM-): invoices and payments as lines (payments negative, which the web generator allows), total reads "Balance Due", pay-online kept. **Debit note** (DEB-): an extra charge on an earlier invoice, asks for payment like an invoice. **Work order** (WO-): "Completion Date", no pay-online button; switch the same draft to Invoice when the job is done. All words in 11 languages. Invoices unchanged (the API parity test passes). Checked in a browser: a delivery note shows items and quantities only; a purchase order shows Supplier and its total. G6–G10 can now be written; their briefs say how each mode behaves.
- [ ] **R47** 🤖 **G6–G10: 4 more document generator pages live, debit note parked** (2026-11-28, your request): **/free-purchase-order-generator**, **/free-delivery-note-generator** (owns "packing slip" too), **/free-statement-of-account-generator** and **/free-work-order-generator**, English, each the generator in its S8 mode with 720–790 words of its own (`lib/i18n/pages/generator/documents-en.ts`): who sends it, what it must show, how it differs from its neighbours, the practical point (three-way match, proof of delivery and Portugal's transport-document rule, monthly statements with payments as negative lines, work order to invoice), tips, generator vs app and 6 FAQs; each says the app makes invoices only. All nine generator pages link each other. **Demand gate** (2026-11-28): purchase order, delivery note and work order strong, statement of account some; **debit note parked**: the results are ERP help pages and Indian GST tools (the mode stays in the generator). Most alike pair 14%. Checked in a browser: each page opens in its mode with its prefix (PO-, DEL-, STM-, WO-). Language versions: none yet.
- [ ] **R48** 🤖 **Task S3: the country page type** (2026-11-28, your request; code only, no new URLs). **One format** for the English country pages (CT) and the local pages (LO): `lib/content-countries.ts` (`countrySchema`): a short answer, the generator preset (currency and standard tax rate), what the invoice must show, sections with points or a table, a sample invoice, FAQ, internal links and **the official sources, each with the date checked** (the schema refuses a page without one). **CountryView** renders it in any of the 11 languages; local pages carry their own headings (`labels`), like the local templates. **English pages** live at the planned root URLs (/invoice-generator-uk, /reverse-charge-invoice): the root is shared with the language routes, so each page gets a 7-line route file and the first one adds the **/countries** hub; `tests/unit/countries.test.ts` fails when an entry and its file don't go together, and shows the file. **Local pages** (/de/rechnung-pflichtangaben …) come from `content/{locale}/local.json` through the language route, and the test refuses a slug another page of that language already uses. A **countries sitemap** appears with the first page. **The generator** now takes `?currency=GBP&tax=20` on its own, so the "Make the invoice" button opens it with the country's preset. **Tested** with a temporary English and German page (not committed): both built, the German page is German throughout (header, labels, date, its own generator path with EUR 19%), and the generator opened with GBP and 20%. The CT and LO briefs now say where to write each page. **Next:** CT1–CT7 (English-speaking countries and the EU reverse charge) and LO1–LO12 (each country's rules in its language) can be written; Italy, Portugal and Poland stay on hold (e-invoicing).
- [ ] **R49** 🤖 **CT1–CT7: 7 country pages and the /countries hub live** (2026-11-29, your request): **/invoice-generator-uk**, **-ireland**, **-australia**, **-new-zealand**, **-canada**, **-south-africa** and **/reverse-charge-invoice**, English, 885–1,111 words each, every rule from the tax authority's own pages **checked 2026-11-29** (gov.uk/HMRC, revenue.ie, ato.gov.au, ird.govt.nz, canada.ca/CRA, sars.gov.za, Your Europe and the VAT Directive), listed with dates on each page; each "Make the invoice" button opens the generator with the country's currency and rate (GBP 20, EUR 23, AUD 10, NZD 15, CAD 5, ZAR 15, EUR 0). **Facts worth knowing:** UK simplified invoices up to £250 and VAT shown in sterling; Ireland's 9% rate for catering and hairdressing from 1 July 2026 and e-invoicing for large corporates announced for 1 Nov 2028 (not yet law); NZ's taxable supply information rules since April 2023; Canada's $100/$500 tiers and Nova Scotia HST 14%; South Africa's R2.3 million threshold applied from 1 April 2026 (law pending) and the reversed rate increase; ViDA e-invoicing for cross-border EU sales from 1 July 2030. **Honest about the app:** one tax rate per invoice (mixed rates: separate invoices; Canada: GST and PST as two lines with the invoice at 0%, so neither is taxed on the other), the PDF heading reads "Invoice" (Australia: write "Tax invoice" in the first line; SARS accepts "Invoice"). **Demand gate:** UK, Australia, Canada and the reverse charge strong; Ireland, NZ and South Africa some. **Yours:** the ATO blocked automated reading, so its facts came from search excerpts of ato.gov.au: worth reading the ATO tax invoices page by hand once. **Re-check all dated facts by 2027-05-29.**
- [ ] **R50** 🤖 **LO1–LO12: 11 invoice rules pages in their own language live, LO11 held** (2026-11-29, your request): **/de/rechnung-pflichtangaben**, **/de/kleinbetragsrechnung**, **/de/handwerkerrechnung**, **/nl/factuureisen**, **/fr/mentions-obligatoires-facture**, **/es/requisitos-factura**, **/es/factura-simplificada**, **/sv/vad-ska-sta-pa-en-faktura**, **/da/krav-til-faktura**, **/da/haandvaerkerfradrag-faktura** and **/nb/krav-til-faktura**, written natively (not translated), 711–1,625 words each, every rule from the tax authority or the law text **checked 2026-11-29** and listed with dates; the button opens the generator with the local currency and rate (EUR 19/21/20/21, SEK 25, DKK 25, NOK 25). Pages of one language link each other; **each language's generator page now links its rules pages**, and the **footer links /countries** (until now no page linked the hub). **E-invoicing, said plainly per country:** Germany: PDF to German businesses with consent until end 2026 (end 2027 at up to €800,000 turnover), always for small invoices, Kleinunternehmer and private clients; France: receiving mandatory for all since 1 Sep 2026, issuing for large companies and ETI now, SMEs and micro by 1 Sep 2027; Spain: Verifactu and B2B e-invoice moved to before 6 Oct 2028 (RDL 43/2026, pending ratification), IRPF retention goes in the notes (a negative line would lower the IVA base); Norway: e-invoice (EHF/Peppol) to ELMA-registered businesses from 1 Jan 2027; Netherlands: B2B obligation planned for 1 Jul 2030 (bill not yet in parliament); Denmark and Sweden: no B2B duty, public sector Peppol/OIOUBL. Invoicor sends no e-invoices, and every page says when a PDF from it is still allowed and when it isn't. **Demand gate:** all strong except Norway (some). **LO11 (Swedish ROT/RUT) held:** the invoice must show the deduction and the amount left to pay, which the PDF can't (see R36). **Yours:** French late-payment rate 12.40% marked to check; the German page's reading of a Dec 2026 job invoiced in Jan 2027 is hedged (Steuerberater); the Danish "EAN number" for public invoices came from search snippets. **Product signal:** e-invoicing deadlines in Germany, France, Norway and Spain will cut B2B use of a PDF-only app in those markets. **Re-check all dated facts by 2027-05-29.**
- [ ] **R51** 🤖 **CT8–CT23: 16 more country pages live, paired with the local pages** (2026-11-29, your request): **/invoice-generator-singapore**, **-uae**, **-hong-kong**, **-nigeria**, **-malta**, **-cyprus**, **-switzerland**, **-austria**, **-finland**, **-germany**, **-netherlands**, **-france**, **-spain**, **-sweden**, **-denmark** and **-norway**, English for foreigners and expats, 950–1,240 words each, every rule from the tax authority or law text **checked 2026-11-29**, the button opens the generator with the local currency and rate (SGD 9, AED 5, HKD 0, NGN 7.5, EUR 18/19/20/25.5/19/21/20/21, CHF 8.1, SEK/DKK/NOK 25). **Pairing (code):** a local page names its English page (`translation_of` in content/{locale}/local.json), so the two list each other in hreflang, the sitemap and the language switcher (/invoice-generator-germany ↔ /de/rechnung-pflichtangaben, and NL, FR, ES, SE, DK, NO); the page log follows: LO1–LO7 are now the versions CT14-de, CT15-nl, CT16-fr, CT17-es, CT19-sv, CT20-da, CT21-nb. **The /countries hub is grouped by region** (Europe, Asia-Pacific, Middle East and Africa, Americas). **E-invoicing, said plainly:** UAE: e-invoices to business and government customers from 1 Jan 2027 (revenue ≥ AED 50m) and 1 Jul 2027 (everyone else, also businesses without VAT registration), then a PDF no longer counts; Singapore: InvoiceNow phases 2026–2031 for GST-registered businesses; Nigeria: e-invoicing through the NRS system (FIRS is now the Nigeria Revenue Service under the 2025 tax acts), small businesses (≤ ₦100m, not professional services) exempt from VAT; Finland: a business can demand a structured e-invoice (Act 241/2019); Norway from 1 Jan 2027; France, Germany and Spain as in R50. **Honest about the app:** no QR-bill (Switzerland: payment by IBAN), no Arabic, Chinese or Finnish invoices, one currency per invoice (local VAT figures in the notes), and where an unregistered seller must not mention VAT (Switzerland, Finland) the PDF's 0% tax line is flagged with "ask an accountant". **Demand gate:** strong for Singapore, UAE, Netherlands, France, Spain, Austria; some for the rest (Nordic results mostly supplier guides). **Yours:** Nigeria's tax act text came from a published copy of the gazette (nrs.gov.ng blocks automated reading) and its e-invoicing phase dates from an adviser summary (hedged on the page); Malta's and Cyprus's tax sites blocked reading, so their pages rest on the law texts (Cyprus's simplified-invoice limit left out). **Re-check all dated facts by 2027-05-29.**
- [ ] **R52** 🤖 **TL tools, part 1: 13 free calculators live, 5 parked, 1 held** (2026-11-29, your request): **/tools/due-date-calculator**, **invoice-number-generator**, **prorated-invoice-calculator**, **discount-calculator**, **markup-calculator**, **profit-margin-calculator**, **deposit-calculator**, **retainage-calculator**, **sales-tax-calculator**, **early-payment-discount-calculator**, **paypal-fee-calculator**, **stripe-fee-calculator** and **square-fee-calculator**, English, each with "Put on an invoice" where the result is an amount (the deposit calculator makes both the deposit and the final invoice). **Fees from each company's own pricing page, checked 2026-11-29** (lib/tools/fees.ts: PayPal 7 countries, Stripe 6 markets with Invoicing Starter/Plus, Square 8 countries; minimums and caps such as ACH handled; the reverse "what to invoice to receive X"). **Code:** the TL tools are one format: page text in content/tools.json (schema in lib/tools/extra.ts, covered by content:check), a calculator per key in components/tools/extra/, a route file each (tests/unit/tools-extra.test.ts); math unit-tested (lib/tools/finance.ts, lib/tools/payments.ts with IBAN, RF and QR reference checks and the SEPA and Swiss QR payloads ready for part 2); the /tools hub is grouped (Invoice basics, Pricing and discounts, Getting paid) and "More free tools" shows 4 related tools, not all. **Demand gate:** fee, markup and margin strong but crowded (4); due date, numbering, retainage, early discount, prorating some with a good fit (3); discount, sales tax and deposit mostly shoppers or bank deposits (2, built because they feed the invoice). **Parked:** TL68 factoring, TL70 business days, TL71 DSO, TL74 amount in words, TL75 currency converter (searchers mostly don't invoice). **Held:** TL15 EU VAT number checker (needs a VIES proxy in invoicor_api: your decision). **Part 2 still to do:** TL5 IBAN checker, TL6 late payment interest, TL66 card surcharge, TL72 SEPA QR code, TL73 Swiss QR-bill (their research was cut off by the spend limit). **Yours:** paypal.com blocks automated reading, so PayPal's rates were read on PayPal's own securepayments.paypal.com host; please compare them with paypal.com in a browser once. **Re-check all fees by 2027-05-29.**
- [ ] **R53** 🤖 **Language gaps, step 1: 274 blocked language versions parked** (2026-11-29, your request; page log only, no pages). The Portuguese and Polish versions of all 65 live trade templates and 46 industry pages, the Italian versions of the 46 industry pages and of the 6 newest trade templates, each parked with its country's reason (the same decisions as the invoice types in R25 and R41): Italy requires every invoice as an SdI e-invoice, Portugal requires certified invoicing software (ATCUD and QR code), Poland's B2B invoices go through the KSeF; Invoicor makes PDFs, so an honest page couldn't offer to make the invoice there. The language gap map goes from 1,109 to **835 missing versions**, and what's left can all be written: industry pages in es, fr, nl, sv, da, nb (and 13 more in de), the document generator pages (80), guides (90), tools (110) and trade templates in the open languages. Revisit a language if Invoicor ever connects to its system.
- [ ] **R54** 🤖 **Language gaps, step 2 (German): 6 document generator pages live, 2 parked** (2026-11-29, your request): **/de/quittung-erstellen**, **/de/kostenvoranschlag-erstellen**, **/de/proforma-rechnung-erstellen**, **/de/gutschrift-erstellen**, **/de/lieferschein-erstellen** and **/de/arbeitsauftrag-erstellen**, the generator opened in that document's mode with text written for Germany, paired with the English pages (hreflang both ways, sitemap, switcher). **Facts (gesetze-im-internet.de, BMF, checked 2026-11-29):** § 368/369 BGB (receipt on request), § 33 UStDV (receipt as Kleinbetragsrechnung up to €250), § 632 Abs. 3 and § 649 BGB (estimate unpaid unless agreed; a significant overrun must be announced; § 649 since the 2018 reform), § 14 Abs. 2 UStG and the BMF letter of 25 Oct 2013 / UStAE 14.3 (a commercial "Gutschrift" isn't a self-billing Gutschrift and the word alone triggers no § 14c tax), § 31 UStDV (an invoice may refer to a delivery note), § 35a EStG (labour shown separately on the later invoice). **Code:** document pages per language (lib/i18n/pages/generator/documents.ts, route keys receipt…work_order in ROUTES; tests/unit/generator-docs.test.ts keeps URL and text together); every generator page links the document pages of its language, and its templates link goes to the language's own hub. **Demand gate (de):** Quittung, Kostenvoranschlag, Proforma, Gutschrift, Lieferschein strong; Arbeitsauftrag some; Bestellung (order confirmations and forms, not supplier orders) and Kontoübersicht (bank statements) parked. **Next:** French, Dutch and Spanish.
- [ ] **R55** 🤖 **Language gaps, step 2 (French): 7 document generator pages live, 1 parked** (2026-11-29, your request): **/fr/creer-un-recu**, **/fr/faire-un-devis**, **/fr/facture-proforma**, **/fr/facture-d-avoir**, **/fr/bon-de-commande**, **/fr/bon-de-livraison** and **/fr/bon-d-intervention**, written for France, paired with the English pages. **Facts (service-public.gouv.fr, DGCCRF, BOFiP, checked 2026-11-29):** a quote is mandatory for home repair and maintenance work from the first euro (a €150 floor is listed as an abuse by the DGCCRF), with its validity and whether it's paid; a "note" for services to private customers from €25 incl. VAT and on request below (arrêté 83-50/A); an avoir must cite the original invoice's number and date and show the net reduction and its VAT (CGI art. 289-I-5, BOI-TVA-DECLA-30-20-20-30), and follows the e-invoicing calendar like any invoice; the buyer's purchase order number belongs on the supplier's invoice. **Demand gate (fr):** devis, proforma and avoir strong; reçu, bon de commande, bon de livraison and bon d'intervention some; relevé de compte parked (reminder letters, not statements).
- [ ] **R56** 🤖 **Language gaps, step 2 (Dutch): 5 document generator pages live, 2 parked** (2026-11-29, your request): **/nl/kwitantie-maken**, **/nl/offerte-maken**, **/nl/proforma-factuur-maken**, **/nl/creditnota-maken** and **/nl/pakbon-maken**, written for the Netherlands (je-vorm, like the Dutch generator), paired with the English pages. **Facts (wetten.overheid.nl, belastingdienst.nl, ondernemersplein.overheid.nl, checked 2026-11-29):** art. 6:48 BW (a kwitantie for every payment unless agreement, custom or fairness say otherwise; the payer may suspend payment without one), art. 6:47 (its cost); a vereenvoudigde factuur up to €100 incl. btw and for any invoice that changes an earlier one (a creditnota), with a clear reference to the original; KOR: no btw and the KOR mention; Ondernemersplein's checklist for an offerte (validity, delivery, terms, send as pdf). **Demand gate (nl):** offerte strong; kwitantie, proforma, creditnota and pakbon some; werkbon (software help pages only) and inkooporder (mostly Belgian bestelbon) parked.
- [ ] **R57** 🤖 **Language gaps, step 2 (Spanish): 4 document generator pages live, 3 parked; step 2 done** (2026-11-29, your request): **/es/hacer-recibo**, **/es/hacer-presupuesto**, **/es/factura-proforma** and **/es/hacer-albaran**, written for Spain (tú, like the Spanish generator), paired with the English pages. **Facts (boe.es, checked 2026-11-29):** RD 1619/2012 (a recibo never replaces the invoice; factura simplificada up to €400; one invoice may group a month's operations for one customer, the factura recapitulativa), RD 1457/1986 art. 14 (vehicle workshops: a written quote on request, valid at least 12 working days, work only after signature or express waiver); the final invoice must come from a Verifactu-adapted system from 2028 (see R50). **Parked:** nota de crédito (in Spain an invoice is corrected with a factura rectificativa in its own series, RD 1619/2012 art. 15, and the generator's heading reads Nota de crédito: an honest page can't offer it; revisit if the generator gets a rectificativa mode), orden de compra and orden de trabajo (mostly Latin American demand). **Step 2 total:** 22 local document pages live in de, fr, nl and es (R54–R57), every generator page now links the documents of its language.
- [ ] **R58** 🤖 **Document generator pages in Swedish, Danish and Norwegian: 9 live, 7 parked, 1 planned** (2026-11-29, your request): **/sv/skapa-kvitto**, **/sv/skriva-offert**, **/sv/kreditfaktura**, **/da/lav-kvittering**, **/da/lav-tilbud**, **/da/lav-kreditnota**, **/nb/lage-tilbud**, **/nb/proformafaktura** and **/nb/lage-kreditnota**, written per country, paired with the English pages. **Facts (checked 2026-11-29):** Sweden: over-the-counter sales by cash, card or Swish need a manufacturer-declared cash register unless exempt (up to four price base amounts a year, or cash invoices), so the page says plainly a PDF receipt isn't a kassakvitto (Skatteverket); an offer binds within its reply time (avtalslagen); a credit invoice may be a simplified invoice with a specific reference to the original. Denmark: credit notes follow the invoice form rules plus a reference to the original invoice's date and number (info.skat.dk); a full invoice for services to private customers from 5,000 kr. Norway: a price estimate to consumers may be exceeded by at most 15% (håndverkertjenesteloven § 32); Tolletaten's list for a proformafaktura (goods not paid for: samples, warranty and replacement goods, gifts); GBS 1 (Regnskapsstiftelsen, Jan 2026) on credit notes; from 1 Jan 2027 credit notes to ELMA-registered buyers go as EHF too, which Invoicor doesn't send. **Demand gate:** offert, kreditfaktura and the Danish kreditnota strong; the rest some; parked: sv proformafaktura and följesedel, da følgeseddel, nb kvittering and følgeseddel; da proformafaktura planned.
- [ ] **R59** 🤖 **Language worklist: every missing version of a live page, one row each** (2026-11-29, your request): **seo/LANGUAGE-WORKLIST.csv**, generated by `npm run pages` from the page log (scripts/pages-lib.mjs), so it never drifts: a version leaves the list when it goes live or is parked with its reason. **791 rows** today, ordered page by page (generators, tools, reverse charge, invoice types, guides, industries, templates, core pages) so each page is finished in every language before the next starts, no page in 5 of 10 languages next to one in 3. Columns: order, version ID (G2-it), page, English URL, language, state (missing/planned), a first suggestion (write; park? for invoice pages in Italian, Portuguese and Polish; decide for /terms and /privacy), the local URL and keyword when planned, and how many languages the page already has. **Next:** work it top-down, one commit per page or batch.
- [ ] **R60** 🤖 **Language worklist batch 1: the document generator pages, 11 written, 25 parked; G section closed** (2026-11-29, your request): **/it/preventivo**, **/it/fattura-proforma**, **/it/ordine-di-acquisto**, **/it/documento-di-trasporto**, **/pl/pokwitowanie**, **/pl/kosztorys**, **/pl/faktura-proforma**, **/pl/zamowienie**, **/pl/dowod-dostawy**, **/da/proformafaktura** and **/sv/arbetsorder**, written per country; the Italian and Polish pages are documents that aren't invoices, and each says the invoice itself goes through the SdI or the KSeF, which Invoicor doesn't send (their templates block links the English templates with a note). **Facts (checked 2026-11-29):** Poland: a proforma isn't an invoice and isn't issued in the KSeF (MF KSeF FAQ); receipt on request (art. 462 KC); kosztorys vs ryczałt (art. 629–632 KC). Italy: a DDT at delivery allows a deferred e-invoice by the 15th of the next month (Agenzia delle Entrate). Sweden: an approximate price to consumers may be exceeded by at most 15% (konsumenttjänstlagen). **Parked with reasons:** all 8 Portuguese pages (certified software also covers receipts, quotes, proformas and other documents shown to customers, DL 28/2019), Italian ricevuta and nota di credito, Polish nota kredytowa (SdI, KSeF), the statement page in 8 languages and the Nordic purchase order and work order pages (weak demand), Italian work order and Polish zlecenie (wrong intent). The worklist is down from 791 to 755; next: the tools (TL).
- [ ] **R61** 🤖 **Language worklist batch 2 (German): the TL tools in every language, 10 German tools live, Square parked** (2026-11-29, your request): **/de/tools/zahlungsziel-rechner**, **rechnungsnummer-generator**, **anteilig-berechnen**, **rabattrechner**, **aufschlag-rechner**, **margenrechner**, **anzahlung-berechnen**, **skonto-rechner**, **paypal-gebuehrenrechner** and **stripe-gebuehrenrechner**, written for Germany (§§ 193, 271, 271a, 286, 270a BGB; §§ 13, 14, 17 UStG), paired with the English tools (hreflang, sitemap, switcher), on the German tools hub under German section names. **Code (once, for every language):** the calculators' labels are a typed dictionary per language (lib/i18n/pages/tools/extra-ui-*.ts, a missing label is a type error); typed amounts and percentages follow the language (1.250,50 and 37,24 % in German, 1,250.50 and 37.24% in English, unit-tested); local tool pages come from content/{locale}/tools.json at {tools hub}/{slug} through the language route; a local fee page shows only its country's market with translated labels and notes (lib/tools/fees.ts FEE_LOCAL: PayPal Germany, Stripe EEA). **Parked:** TL65-de, Square doesn't operate in Germany. **Demand gate (de):** Skonto, PayPal, markup and margin strong; Stripe, due date and numbering some; discount, deposit and prorating 2 (shoppers, guides, rent maths) but built for consistency. **Next:** the same tools in French, Spanish, Dutch, the Nordic languages, then Italian, Portuguese and Polish.
- [ ] **R62** 🤖 **Language worklist batch 2 (French): 11 calculator pages live under /fr/outils** (2026-11-29, your request): **calcul-date-echeance**, **generateur-numero-facture**, **calcul-prorata-temporis**, **calcul-remise**, **calcul-taux-de-marge** (markup on cost), **calcul-taux-de-marque** (margin on the selling price), **calcul-acompte**, **calcul-escompte**, **calcul-frais-paypal**, **calcul-frais-stripe** and **calcul-frais-square**, written for France and paired with the English tools. Facts from service-public F33343 (30 days by default, max 60 days or 45 days end of month, the two 45-days-end-of-month methods, €40 recovery fee, BCE + 10 points) and F31808 (continuous numbering, "Escompte pour paiement anticipé : néant", discounts on the invoice), DGCCRF on acompte vs arrhes, impots.gouv on e-invoicing from 1 September 2026; PayPal FR 2.90% + €0.35, Stripe EEA 1.5% + €0.25, Square FR 2.5% per paid invoice. French labels in lib/i18n/pages/tools/extra-ui-fr.ts; French fee pages show only France (FEE_LOCAL.fr: PayPal FR, Stripe EEA, Square FR). Square is live in French because Square operates in France. **Demand gate (fr):** PayPal, taux de marge and taux de marque strong; Stripe, due date, numbering, acompte and escompte some; remise, Square and prorata 2, built for consistency. **Next:** the same tools in Spanish, Dutch, the Nordic languages, then Italian, Portuguese and Polish.
- [ ] **R63** 🤖 **Language worklist batch 2 (Spanish): 11 calculator pages live under /es/herramientas** (2026-11-29, your request): **calcular-vencimiento-factura**, **generador-numero-factura**, **calcular-prorrateo**, **calculadora-descuento**, **calcular-margen-sobre-coste** (markup), **calcular-margen-beneficio** (margin on the price), **calcular-anticipo**, **descuento-pronto-pago**, **calculadora-comisiones-paypal**, **calculadora-comisiones-stripe** and **calculadora-comisiones-square**, written for Spain (tú) and paired with the English tools. Facts read on boe.es: Ley 3/2004 (30 days by default, max 60, invoice within 15 days, late interest ECB + 8 points, €40 per invoice), RD 1619/2012 (consecutive numbering per series, separate series for rectificativas, invoice for advance payments), LIVA arts. 75, 78 and 80 (VAT on an anticipo at payment, discounts before vs after the invoice), Código Civil arts. 5 (calendar days) and 1454 (arras). **PayPal Spain added to the fee data** (2.90% + €0.35, guest card 1.20%, UK +1.29%, elsewhere +1.99%, from PayPal's Spanish fee PDF of 4 Nov 2026), so the English PayPal page now lists Spain too. Verifactu worded as on the existing Spanish pages (from 2028 under the current calendar). **Demand gate (es):** PayPal and margen de beneficio strong; markup, Stripe, due date, numbering and pronto pago some; discount, anticipo, Square and prorrateo 2, built for consistency. **Next:** Dutch, the Nordic languages, then Italian, Portuguese and Polish.
- [ ] **R64** 🤖 **Language worklist batch 2 (Dutch): 10 calculator pages live under /nl/tools, Square parked** (2026-11-29, your request): **vervaldatum-berekenen**, **factuurnummer-generator**, **naar-rato-berekenen**, **korting-berekenen**, **opslag-berekenen** (markup), **marge-berekenen** (margin), **aanbetaling-berekenen**, **betalingskorting-berekenen**, **paypal-kosten-berekenen** and **stripe-kosten-berekenen**, written for the Netherlands (je) and paired with the English tools. Facts: Ondernemersplein (30 days without agreement, 60 days max between businesses, large firms pay mkb within 30 days, €40 minimum collection fee, no statutory term for consumers), Belastingdienst factuureisen (consecutive numbers in one or more series, date of an advance payment), Staatscourant 2018-37763 § 5.6 (a payment discount on the invoice lowers the VAT base; VAT on the difference if the customer pays late: kredietbeperking), art. 7:26 BW (a consumer buying a product can be made to pay at most half in advance). PayPal NL 3.40% + €0.35 re-read in PayPal's Dutch fee PDF of 4 Nov 2026. **Parked:** TL65-nl, Square doesn't operate in the Netherlands. **Demand gate (nl):** opslag and marge strong; PayPal, Stripe, due date, numbering and betalingskorting some; discount, aanbetaling and naar rato 2, built for consistency. **Next:** Swedish, Danish and Norwegian, then Italian, Portuguese and Polish.
- [ ] **R65** 🤖 **Language worklist batch 2 (Swedish): 10 calculator pages live under /sv/verktyg, Square parked** (2026-11-29, your request): **rakna-ut-forfallodatum**, **fakturanummer-generator**, **rakna-ut-pro-rata**, **rakna-ut-rabatt**, **rakna-ut-paslag** (markup), **rakna-ut-marginal** (margin, with täckningsgrad), **rakna-ut-forskott**, **rakna-ut-kassarabatt**, **paypal-avgifter** and **stripe-avgifter**, written for Sweden (du) with examples in kronor, paired with the English tools. Facts read on riksdagen.se: räntelagen 2 a § (between businesses due within 30 days of the payment demand, longer only if the seller expressly agreed), 4 § and 6 § (interest from 30 days after the invoice when no due date; reference rate + 8 points), lag 1981:739 4 a § (450 kr late-payment fee between businesses); Skatteverket's 2023 statement on löpnummer (one or more series, each number unique). **Fee data:** PayPal Sweden added (3.40% + 3.25 kr, guest card 1.90%, UK +1.29%, elsewhere +1.99%, PayPal's Swedish fee PDF of 4 Nov 2026) and Stripe Sweden added in kronor (1.5% + 1.80 kr standard EEA, 2.8% premium, 2.5% UK, 3.15% international, +2% conversion, Invoicing Starter 0.4%, stripe.com/se/pricing); the English PayPal and Stripe pages now mention Sweden. Skatteverket's site refuses automated reads from here, so the kassarabatt and förskott VAT points are worded generally and point to the accountant. **Parked:** TL65-sv, Square doesn't operate in Sweden. **Demand gate (sv):** påslag and marginal strong; numbering, PayPal, Stripe and kassarabatt some; due date, rabatt, förskott and pro rata 2, built for consistency. **Next:** Danish and Norwegian (PayPal's Swedish PDF already lists 2.60 DKK and 2.80 NOK fixed fees), then Italian, Portuguese and Polish.
- [ ] **R66** 🤖 **Language worklist batch 2 (Danish): 10 calculator pages live under /da/vaerktoejer, Square parked** (2026-11-29, your request): **beregn-forfaldsdato** (with løbende måned), **fakturanummer-generator**, **beregn-forholdsmaessigt-belob**, **beregn-rabat**, **beregn-paaslag** (markup, explains the loose word avance), **beregn-daekningsgrad** (margin as DG), **beregn-forudbetaling** (a conto), **beregn-kontantrabat**, **paypal-gebyrer** and **stripe-gebyrer**, written for Denmark (du) with examples in kroner, paired with the English tools. Facts: renteloven § 3 a (between businesses at most 30 days from the invoice unless the seller expressly agreed and it isn't unreasonable), § 5 (Nationalbanken's lending rate + 8 points), § 9 a (fixed compensation that can't be contracted away; 310 kr), § 9 b (reminder fee at most 100 kr, three letters, 10 days apart), read on danskelove.dk; Den juridiske vejledning A.B.3.3.1.4 (consecutive number in one or more series), D.A.7.2.5 (VAT on a prepayment when received, ML § 23, stk. 3), D.A.8.1.1.3.2 (discounts). **Fee data:** PayPal Denmark added (3.40% + 2.60 kr, guest card 1.90%, UK +1.29%, elsewhere +1.99%, PayPal's Danish fee PDF of 4 Nov 2026) and Stripe Denmark in kroner (same as Sweden: 1.5% + 1.80 kr standard EEA, stripe.com/dk/pricing); the English PayPal and Stripe pages mention Denmark. Pronouns kept neutral. **Parked:** TL65-da, Square doesn't operate in Denmark. **Demand gate (da):** dækningsgrad strong; påslag, numbering and PayPal some; due date, rabat, forudbetaling, kontantrabat, Stripe and forholdsmæssigt 2, built for consistency. **Next:** Norwegian (PayPal fixed fee 2.80 NOK already seen), then Italian, Portuguese and Polish.
- [ ] **R67** 🤖 **Language worklist batch 2 (Norwegian): 10 calculator pages live under /nb/verktoy, Square parked; Norway's forskudd rule built into the deposit calculator** (2026-11-29, your request): **beregn-forfallsdato**, **fakturanummer-generator**, **beregn-forholdsmessig-belop**, **beregn-rabatt**, **beregn-paslag** (markup, explains avanse), **beregn-dekningsgrad** (margin as DG), **beregn-forskudd**, **beregn-kontantrabatt**, **paypal-gebyrer** and **stripe-gebyrer**, written for Norway (du) with examples in kroner, paired with the English tools. Facts read on Lovdata: forsinkelsesrenteloven § 2 (interest from the due date, else 30 days after a written demand), § 2 a (between businesses at most 60 days unless expressly agreed otherwise), § 3 (policy rate + at least 8 points, set every half year), § 3 a (40 euro compensation in kroner); bokføringsforskriften § 5-1-3 (numbers in a verifiable sequence) and § 5-2-6 (no sales document with VAT before delivery; subscriptions, rent and similar may be invoiced up to a year ahead); mva-loven § 4-2 (2) (agreed conditional discounts reduce the VAT base when they become effective). EHF from 1 January 2027 worded as on the existing Norwegian pages. **Code:** because of § 5-2-6 the Norwegian deposit calculator works differently (CalcLocale.noVatBeforeDelivery): "Be om forskuddet" opens the proforma generator with 0% VAT, and the final invoice carries the whole job with VAT plus a note that the paid forskudd is deducted; the generator now accepts ?note= from a tool (added under existing notes), unit-tested. Other languages unchanged. **Fee data:** PayPal Norway (3.40% + 2.80 kr, guest card 1.90%, UK +1.29%, elsewhere +1.99%, PayPal's Norwegian fee PDF of 4 Nov 2026) and Stripe Norway in kroner (2.4% + 2 kr Norwegian and EEA cards, 3.25% + 2 kr international, +2% conversion, Invoicing Starter 0.4%, stripe.com/no/pricing); the English PayPal and Stripe pages mention Norway. No card-surcharge claim on the Norwegian fee pages (not verified for Norway). **Parked:** TL65-nb, Square doesn't operate in Norway. **Demand gate (nb):** dekningsgrad strong; påslag, numbering and PayPal some; the rest 2, built for consistency. **Next:** Italian, Portuguese and Polish (SdI, Portugal certified software and KSeF decide what can be written).
- [ ] **R68** 🤖 **Language worklist batch 2 (Italian): 10 calculator pages live under /it/strumenti, Square parked** (2026-11-29, your request): **calcolo-scadenza-fattura** (explains the d.f.f.m. convention), **generatore-numero-fattura**, **calcolo-pro-rata**, **calcolo-sconto**, **calcolo-ricarico** (markup), **calcolo-margine** (margin), **calcolo-acconto** (acconto vs caparra confirmatoria), **sconto-pagamento-anticipato**, **calcolo-commissioni-paypal** and **calcolo-commissioni-stripe**, written for Italy (tu), paired with the English tools. **SdI handled honestly:** the calculators are fine in Italy, but every page says that invoices to Italian clients are SdI e-invoices and the Invoicor PDF is a courtesy copy, proforma or quote (the same wording as the Italian generator); the deposit buttons say "documento" rather than "fattura". Facts: D.Lgs. 231/2002 (30 days by default, over 60 only expressly and not grossly unfair, ECB + 8 points automatically, 40 euro), DPR 633/1972 artt. 6 (VAT on an acconto when paid), 15 (contract discounts outside the VAT base), 21 (unique progressive number), 26 (nota di variazione), risoluzione 1/E 2013 (continuous numbering or yearly with the year), Codice civile art. 1385 (caparra). **Fee data:** PayPal Italy added (3.40% + 0.35 euro, guest card 1.20%, UK +1.29%, elsewhere +1.99%, PayPal's Italian fee PDF of 4 Nov 2026); Stripe uses the EEA rates (confirmed on stripe.com/it/pricing); the English PayPal page mentions Italy. **Parked:** TL65-it, Square doesn't operate in Italy. **Demand gate (it):** ricarico and margine strong; due date, numbering and PayPal some; the rest 2, built for consistency. **Next:** Portuguese, then Polish.
- [ ] **R69** 🤖 **Language worklist batch 2 (Portuguese): 9 calculator pages live under /pt/ferramentas, without generator buttons; numbering and Square parked** (2026-11-29, your request): **calcular-data-vencimento**, **calculo-proporcional**, **calcular-desconto**, **calcular-markup**, **calcular-margem-lucro**, **calcular-adiantamento**, **desconto-pronto-pagamento**, **calcular-comissoes-paypal** and **calcular-comissoes-stripe**, written for Portugal (European Portuguese), paired with the English tools. **DL 28/2019 handled honestly:** in Portugal invoices, receipts and also quotes and proformas of a business established there must come from AT-certified software or the Portal das Finanças, so the Portuguese calculators show no "put on an invoice" buttons (CalcLocale.generatorHref empty, unit-tested) and every page says to use the figures in the certified program. Facts: DL 62/2013 (30 days by default, agreed terms not over 60 days unless express and not manifestly abusive, late interest without demand, at least 40 euro), CIVA art. 16 n.º 6 and 78 (discount on the invoice outside the VAT base; later discount by nota de crédito, VAT regularisation optional) via the OCC, art. 8 n.º 1 c) and 36 (VAT on an advance when received, invoice required) via AT binding information PIV 28112. **Fee data:** PayPal Portugal added (2.90% + 0.35 euro, guest card 1.20%, UK +1.29%, elsewhere +1.99%, PayPal's Portuguese fee PDF of 4 Nov 2026); Stripe uses the EEA rates (confirmed on stripe.com/pt/pricing); the English PayPal page mentions Portugal. **Parked:** TL8-pt (numbers come from certified software in series communicated to the AT, with ATCUD; a free-form generator would mislead) and TL65-pt (Square doesn't operate in Portugal). **Your decision:** the live Portuguese generator page (lib/i18n/pages/generator/pt.ts) tells users to use the PDF "como orçamento, fatura pró-forma"; under DL 28/2019 quotes and proformas of a business established in Portugal are also documents that must come from certified software, so that line should change to "only for a business not established in Portugal" (not changed in this step). **Known flake (not from this step):** the e2e test "the hours become a real invoice line in the generator" fails about 3 in 8 runs on desktop, also on the previous commit (a696f2d5) without these changes: the generator sometimes opens without the prefilled line although the URL parameters were consumed, likely the restore effect in components/generator/Generator.tsx running again before the 400 ms autosave; to fix in its own step. **Next:** Polish (KSeF decides what can be written).
- [ ] **W2** 🤖 **Wave 2: 52 more pages planned** (2026-11-26, your request: at least 10 per category). All in [seo/PLAN.md](seo/PLAN.md) with a detailed brief each, after W1: **W2-A** 10 trade templates + their 10 industry pages (notary, home inspection, IT services, drone services, tattoo, personal chef, bakery, dog training, musician, voice-over); **W2-B** 11 tools (IBAN checker T3, late payment interest T7, due date, invoice number, discount, markup, profit margin, deposit, retainage, US sales tax, EU VAT number checker T5); **W2-C** 7 country pages (Singapore, Nigeria, UAE in English; Spain, Sweden, Denmark, Norway in their own language); **W2-D** 10 compares (Invoice Simple, Invoice Home, Moon Invoice, Invoicely, PayPal Invoicing, Tradify, FieldPulse, Hiveage, SumUp Invoices, Sage). Plus 12 blog topics for you (the old guide ideas now at learn.invoicor.com URLs, + proforma, credit note, net 30, freelancer invoicing, unpaid invoices, deposits) and 2 more generators (proforma, credit note; chunk 44).
  - **Category directions:** each category in PLAN.md now has its URL and key pattern, blueprint, links, language rule, what it **can** and **can't** do, the pages **done** (never build again) and the pages planned. Edit them in `scripts/pages-categories.mjs`.
  - **On hold, found while planning:** Italy, Portugal and Poland (from 2026) require e-invoices through a government system or certified software, so a PDF invoice from Invoicor isn't valid there. No page may send people there to make one; the local pages for IT, PT, PL wait. Germany, France and Spain are phasing in B2B e-invoicing too (2025–2028): their pages must say when a PDF stops being enough.
- [ ] **W1** 🤖 **Wave 1: 83 new pages** (planned 2026-11-26, waiting for your OK). Every row is in `seo/keyword-map.csv` (status `planned`, batch in the `chunk` column) and in [seo/PAGES.md](seo/PAGES.md); every key went through the key check. Released in 3 batches, 2–3 weeks apart, measured per batch in Search Console (indexed share and impressions after 4 weeks; a type under ~50% indexed is stopped and improved first).
  - ✅ **W1-A built 2026-11-26 (on `dev`, live with the next deploy):** 30 templates and 23 industry pages in `content/*.json`, ~950–1,250 words each, every sample invoice's math checked, every app claim checked against BRAND.md §10 (`content:check` 113 pages 0 errors; unit 446, site 425, e2e 127 passed). The cleaning-services template now links to window and carpet cleaning. 👤 Wait 2–3 weeks after the deploy, then check the indexed share in Search Console before W1-B. Still to do for W1-A: its language step (below).
  - **W1-A, 53 pages (the page types we already have):** 30 templates (3 that fill gaps where only the industry page exists: virtual assistant, pet sitting, makeup artist; 27 new trades: carpentry, flooring, tile installation, drywall, masonry, fence installation, pool service, window cleaning, pressure washing, tree service, snow removal, locksmith, appliance repair, junk removal, carpet cleaning, interior design, remodeling, garage door repair, DJ, event planning, florist, massage therapy, translation, copywriting, social media management, music lessons, bookkeeping) + 23 "invoice app for …" industry pages (not for drywall, fencing, remodeling, garage doors: the contractor and mechanic pages cover those).
  - **W1-B, 20 billing-type templates (a new type):** deposit (photography, catering, contractor, roofing, painting, DJ), progress/milestone (construction, web development, video production), hourly (consulting, virtual assistant, handyman, bookkeeping), labor and materials (plumbing, electrical, HVAC, landscaping), retainer (consulting, social media, website maintenance). Each links to its trade's template. Honest copy: the app has no partial payments, deposits tracking or recurring invoices (BRAND.md §10); a deposit or retainer invoice is a normal invoice, and duplicating one makes the next.
  - **W1-C, 10 country pages (a new type, chunk 43):** UK, Ireland, Australia, New Zealand, Canada, South Africa, EU reverse charge (English); Germany `/de/rechnung-pflichtangaben`, Netherlands `/nl/factuureisen`, France `/fr/mentions-obligatoires-facture` (in the country's language, rule R4). Each: the rules with sources and a date, and the generator preset (currency, VAT rate). They replace the 3 planned `/guides/invoice-requirements-…` rows. The German one must not compete with `/de/rechnung-erstellen` (that's "make one", this is "what must be on it").
  - **Every batch has a language step (your rule, 2026-11-26):** each new page gets a decision in the `localize` column (yes / local / en-only, rule R4; the site test fails without one), and the batch writes its language versions as part of the batch, the languages with traffic first (German, H6). [seo/PAGES.md → Languages](seo/PAGES.md#languages) shows what's left per page type. Batch A: templates and industry pages = **yes**; the first step is the language setup for these page types (H4: `content/{locale}/*.json`, local slugs and search words, hreflang), then German for the 20 existing + 30 new templates.
  - Keys are proposals: no search volumes yet (needs Ahrefs or Search Console data). Swap a trade if you know a better one.
  - Blog: after the key check got its weights for common words, it flags 1 blog pair as too close (multi-currency); 4 more pairs score 40–59% ("close"), e.g. "share an invoice PDF" vs "share invoices instantly": still worth merging (L3).
- [x] **PL1** 🤖 **Page log** (2026-11-26, your request): [seo/PAGES.md](seo/PAGES.md) shows every page on invoicor.com, its translations and the blog, with counts per section, page type × language, pages made per day, and the keys that are too close. The data is `seo/keyword-map.csv` (now with `lang` and `added` columns; dates before 2026-11-26 from git history, blog dates from its sitemap's `lastmod`). `npm run build && npm run pages` updates both; `npm run pages -- --check "plumbing deposit invoice" [--lang de]` lists the closest existing pages before a new one is planned. The site test fails when the log is behind the site, when a live page has no key or date, or when two pages share a key. Limit: it compares words, not meaning ("rechnung schreiben" vs "rechnung erstellen"), so synonyms still need a human look. The 10 planned `/guides/…` rows predate D16 (guides go to the blog, L4): treat them as blog topics.

_No input needed unless noted. In order._

**S1 leftovers** (from the Search Console round, details in [S1](#s1-search-console-round-1-2026-11-18)):
- [ ] **S1-k** Re-measure on **2026-12-16** (or 4 weeks after X5): same report vs the baseline in `seo/keyword-map.csv`. _Needs your export._
- [ ] **S1-l** Source the prices of the other 8 compare competitors (QuickBooks, FreshBooks, Xero, Zoho, Square, HoneyBook, Bonsai, Stripe) on their pricing pages; add a "{Competitor} pricing" FAQ where people search for it. _Closes X11 with your OK._
- [x] **S1-m** "Unlimited clients on every plan" (FreshBooks and other compares) isn't in the BRAND.md §10 fact sheet: verify in the app/API, then add it to the fact sheet or remove it. ✅ 2026-11-18: confirmed in the API (`clients: None` on every tier) and added to the BRAND.md §10 fact sheet.
- [x] **S1-n** Rewrite the "Which file format?" section on template pages around the PDF from the generator; it still talks about Word and Excel, which we don't offer (chunk 53 would add real downloads). ✅ 2026-11-18: the Word and Excel cards are gone from all 20 template pages. A "Send it as a PDF" section now shows on every template page: why PDF (the trade-specific text), the free generator with this template's example lines, and the app. One line explains why not Word or Excel.
- [ ] **S1-o** A real image of the filled-in template on each template page (Google Images + a reason to stay). Merges chunk 54a.
- [ ] **S1-p** If "air conditioning invoice" / "heating and cooling invoice" grow, a dedicated section on `/templates/hvac` first.
- [ ] **S1-q** Lawn care and electricians rank on page 5–6 for "… invoice app": track after S1-k; needs trust signals (reviews 50, profiles 51, links 57).

**E1 follow-ups** (the 30 new pages, see [E1](#e1-pseo-to-20-templates-20-industries-20-compares-2026-11-18)):
- [ ] **E1-a** **Measure in ~3 months (around 2027-02-18, or 3 months after X5):** per new page, impressions, average position and clicks in Search Console; and `template_use` / `gen_example` events per template in PostHog. Improve the 5 weakest the same way as S1 (titles and FAQs for the searches they show up for).
- [ ] **E1-b** Re-check the 10 new competitors' prices every 3 months (they change): Invoice Fly, Bookipi, Joist, Jobber, Housecall Pro, Invoice Ninja, Harvest, ServiceM8, Billdu, Zervant. Update `pricing_them_subtext` and the FAQ, with the new date.
- [x] **E1-c** "Unlimited clients on every plan" is now used on 4 compare pages (from `content/pricing.json`, decision D1). Confirm it in the app/API and add it to the BRAND.md §10 fact sheet (closes S1-m). ✅ 2026-11-18: confirmed in the API (`clients: None` on every tier) and added to the BRAND.md §10 fact sheet.

**After the launch:**
- [ ] **X9** Fill in current positions in `seo/keyword-map.csv` and propose 10 priority keywords with 6-month targets. _After X2._
- [ ] **46** Set up the monthly 30-minute monitoring routine (Search Console, PostHog funnel, App Store installs).

## 3. Decisions still open

| ID | Decision | Recommendation | Blocks |
|---|---|---|---|
| D12 | "5 seconds" and "80% auto-fill" claims | Only with a real test (time a real invoice). Until then "in seconds". | hero copy |
| D14 | Raise prices? (Starter $4.99 → ~$7.99, Pro $7.99 → $14.99, new Unlimited $19.99) | Raise once, for new customers only; keep an entry tier; Unlimited only when the App Store product and API limit exist. Check trial → paid conversion first. Full reasoning in the archive. | pricing, ASO |
| D16 | Where do how-to guides live: learn.invoicor.com or a new `/guides` on the main site (chunk 42)? | **learn.invoicor.com.** It already has 17 articles and its own sitemap; a second blog would compete for the same searches. Chunk 42 becomes [L4](#l-learninvoicorcom-the-blog). | 42, L4 |
| D17 | When to start the web app ([W](#w-web-app-invoice-maker-and-accounts-in-the-browser))? | Not now. Start when one of the triggers in W is hit. | W |
| D9 | Shrink git history (228 MB of old `node_modules`) | Optional, low priority: `git filter-repo` + force-push. | n/a |
| D18 | Show "5 stars on the App Store"? (2 ratings today) | **Not yet.** "5 stars" without the count misleads, and "5.0 from 2 ratings" looks thin. Show the rating once there are about 20+ real ratings (chunk 50 gets them), always with the count. | hero, schema |
| D19 | Show usage numbers? (2026-11-18: 166 users, 137 business profiles, 105 invoices, 10 paid) | **Not yet.** Small numbers read as "new and untested". Show one once it's impressive and stays true: e.g. "10,000+ invoices created" at 10,000, rounded down. Then a public stats endpoint (SP1) keeps it current. Until then the true facts (31 templates, 11 languages, data in Germany, 0% fees) and the founder story (X7) do the job. Strongest now: ask the 10 paying users for a one-line quote (with permission). | hero, proof band |
| D20 | Show the one-month-free code on the site? | **Not site-wide** (people wait for deals, and the site already offers 3 free invoices + a trial). Use it targeted and tracked: the generator's success panel, partners (P2), the email sequence (58) and launch posts. Create it as an *offer code* in App Store Connect (Subscriptions → Offer Codes) and track redemptions per channel. | 58, P2 |
| D21 | PostHog also without consent ("cookieless mode")? | **Not while PostHog is on its US cloud.** The banner and privacy policy promise that US analytics only run after "Accept"; cookieless PostHog would still send every visitor's page views (and IP address) to the US. StatsUp now covers counting every visitor. Revisit after X20 (PostHog EU cloud): then cookieless PostHog before consent is reasonable, with a privacy policy update. | X20, analytics |

## L. learn.invoicor.com (the blog)

> **Dropped from the plan (2026-11-27, your choice: no blog).** The 34 live articles and the 12 planned guides are out of
> `seo/keyword-map.csv` and PLAN.md, and `npm run pages` no longer reads the blog's sitemap. L1-b, L2, L3 and L4 won't be
> done. The site's links to it are gone too. Still open (👤 your call): the live blog site itself. See R10.

_A separate site with 17 how-to articles, all about using the iPhone app ("How to create an invoice
on iPhone in seconds", "What is an invoice maker", "How to send an invoice from iPhone by email"…).
Today the main site doesn't link to it, and it isn't in the keyword plan._

- [x] **L1** 🤖 **Fact-check the 17 articles against BRAND.md §10.** Titles like "How auto-fill helps you create invoices faster", "How to create a receipt on iPhone" and "How a tax calculator helps" may promise things the app doesn't do (no receipts or estimates; one tax rate per invoice). List every claim to fix; 👤 you edit the blog. ✅ 2026-11-18 (Claude's part): all 17 articles checked, 129 spots in the fact-check report (removed 2026-11-27 with the blog plan; in git history: `git show 0dbaca38:docs/blog-fact-check-2026-11.md`). Most are 5 repeated "stock lines" ("under 5 seconds", "80% auto fill", "tax calculator", "free to start" without the 3-invoice limit, "multi-currency" without a number): replace those once across all articles.
- [x] ~~dropped~~ **L1-b** 👤 Fix the blog with that list. The worst 3 first: unpublish or rewrite "How to Create a Receipt on iPhone" (the app makes no receipts; rewrite as "mark an invoice as paid"); the checklist article shows raw code (`{'text': …, 'title': …}`) for all 13 items, a template bug; and the 5 stock lines. While editing, add one in-text link per article to the matching invoicor.com page (listed per article; this is the blog half of L2).
- [x] ~~dropped~~ **L2** 🤖 **Link both ways.** ✅ Done in the nav (Blog) and footer (Blog & guides). Still to do: 1–2 matching articles on each template, industry and generator page. Blog: every article links to the matching template page or the free generator. Internal links between the two sites help both rank.
- [x] ~~dropped~~ **L3** 👥 **Search Console and keyword plan.** The DNS domain property (X1) covers learn.invoicor.com; submit its sitemap there. ✅ 2026-11-26 (Claude's part): every article is in `seo/keyword-map.csv` (added by `npm run pages` from the blog's sitemap) and [seo/PAGES.md](seo/PAGES.md) lists the keys that are too close. Already 5 near-pairs among the articles (e.g. "how to share an invoice PDF from iPhone" / "how to share invoices instantly from iPhone"): 👤 before writing a new article, run `npm run pages -- --check "<topic>"`; merge or redirect the pairs.
- [x] ~~dropped~~ **L4** 🤖 **Guides go to the blog** (replaces chunk 42, after D16): write the planned how-to guides there (how to write an invoice, invoice numbering, payment terms explained, invoice vs receipt, how to invoice as a freelancer, late invoices), each with a FAQ, "last updated" and a link to the generator.
- [x] **L5** 🤖 Mention learn.invoicor.com in `llms.txt` and the Organization JSON-LD, so AI assistants connect the two sites. ✅ 2026-11-18: `llms.txt` names the blog and its sitemap and lists the home, generator and tools pages in all 10 other languages; the home page has a `Blog` JSON-LD node published by the Invoicor organization. `BLOG_URL` lives in `lib/config.ts`.

## 4. Later: growth and scale

_The original plan, still valid. Details below in [Planned chunks](#planned-chunks-details)._

**Stage H: Languages, all 11 app languages** (your choices 2026-11-18: all 11 at once, switch
automatically once, everything translated). 36 and 37 are done (see Done); still open:
**Translation list** (2026-11-18). Every English page, and the languages it's still missing.
Languages: nl, de, fr, es, it, pt, pl, sv, da, nb (10). Done in all 10: Home, Android. Done in the
order below, one commit per step; a page only goes live in a language once it's really written
(the language memory then picks it up by itself).

| # | Page(s) | Pages × 10 languages | Status |
|---|---|---|---|
| HL1 | Free invoice generator (+ its guide, written per country) | 1 → 10 | ✅ 2026-11-18 |
| HL2 | Free tools hub + VAT, hours and hourly rate calculators | 4 → 40 | ✅ 2026-11-18 |
| HL3 | Help & FAQ | 1 → 10 | ✅ 2026-11-18 (`/de/hilfe`, `/fr/aide`…; app buttons quoted in English, since the app's screens are English; iPhone settings paths in the local language) |
| HL4 | Templates hub + 20 template pages | 21 → 210 | planned (H4), after the launch, languages with traffic first (H6) |
| HL5 | Industries hub + 20 industry pages | 21 → 210 | planned (H4) |
| HL6 | Affiliate | 1 → 10 | planned |
| HL7 | Privacy and Terms (English stays the binding version) + German *Impressum* (H7) | 2 → 20 | planned |
| HL8 | Compare hub + 20 compares | stays English | ❌ not translated (your choice 2026-11-18): they compare US/UK apps, which mean little to a visitor in Poland or Italy. Local comparisons are a separate later item (HL9) |
| — | Brand page (internal) | stays English | — |
| HL9 | **Later: local pages per country** (not translations) | new pages | planned: comparisons with local rivals (e.g. Moneybird, e-Boekhouden for NL; lexoffice, sevDesk for DE; Fiken for NO; Billy for DK; Fortnox for SE; Facture.net for FR; Holded for ES; Fatture in Cloud for IT; InvoiceXpress for PT; wFirma, inFakt for PL), each with sourced facts, the same rules as the English compares. Start with the languages that get traffic first (H6) |
| HL10 | **Finnish (fi), a 12th language** (your request 2026-11-28: skipped for now) | new language | ⏸ blocked: Invoicor can't make a Finnish invoice yet. Order: **1. 👤 yours:** Finnish invoice labels in the API (`API/translations/invoice_labels.json`: Lasku, ALV, Y-tunnus, ALV-numero …) and the app. **2. 🤖** the site locale `fi`: home, generator (EUR, Finnish presets), tools, help, Android, content labels, routes (e.g. `/fi/laskupohjat`), the RULES.md language table. **3. 🤖** D1–D20 in Finnish after a demand gate and fact check (to check then: ALV 25.5 %, the 20 000 € small-business limit, construction reverse charge, verkkolasku/e-invoicing common B2B and required for the public sector). Tell Claude when step 1 is done. |

- [x] **H3** 🤖 The free generator in 11 languages (HL1, 2026-11-18): every text of the tool in a
  dictionary (`lib/i18n/pages/generator/`), 10 local URLs (`/de/rechnung-erstellen`,
  `/nl/gratis-factuur-maken`…), local starting values (currency, date format, invoice language,
  invoice number, payment terms, thank-you note) and a guide per country with its own required
  invoice details (§ 14 UStG, mentions obligatoires, RD 1619/2012, art. 21 DPR 633/72, art. 106e…).
  Honest where a PDF isn't enough: Italy (SDI), Portugal (certified software), Poland (KSeF), and
  the e-invoicing timelines in DE/FR/ES/BE, the same as the home pages. 👤 H5 review: you for
  Dutch; open points for a native reviewer: FR delivery-address line, ES/IT/PL payment-term
  limits, the "one invoice per VAT rate" advice (DE/NL/SV), German date format (DD/MM vs DD.MM).
- [ ] **H4** 👥 The 60 SEO pages, 3 hubs and Help in 10 languages (~800,000 words). Plan: per
  language, keyword research first (local search words, not translations), then a translation
  pipeline into `content/{locale}/*.json` with local examples and rules, `content:check` and the
  claim tests per language, and a native-speaker review of a sample before publishing. A page
  only appears in a language once its JSON exists. 👤 Decide: Claude writes them in batches over
  several sessions, or a scripted pipeline with the Claude API (needs an API key and budget).
- [ ] **H5** 👤 Native-speaker review: you for Dutch; for the other 9 a freelance reviewer per
  language (or trusted users). Start with the home page and the e-invoicing FAQs (they state
  local rules: SDI, KSeF, certified software in Portugal, E-Rechnung, Peppol).
- [ ] **H6** 🤖 After the launch: Search Console per language (impressions on `/de`, `/fr`…),
  hreflang errors report, and which languages earn traffic first; translate those pages first.
- [ ] **H7** 👤 Germany: an *Impressum* is legally required for business sites aimed at Germany
  (company name, address, contact, register and VAT number). Part of X7 (company details).
- Legal pages (Privacy, Terms) stay English as the binding version; the translated pages say so.

**Stage I: Scale & grow**
- [ ] 41. Performance & security hardening
- ~~42. Guides hub~~ → moved to the blog: **L4** (D16)
- [ ] 43. Country generator pages (UK VAT, EU reverse charge, Australia GST, Canada GST/HST)
- [ ] 44. More free tools: receipt and estimate generators
- [ ] 45. Launch & backlinks (listings, embed snippet, roundups)
- [ ] 46. Monthly monitoring routine

**Stage J: Growth track** (can run in parallel any time)
- [ ] 47. Competitor SEO & link gap analysis
- [ ] 48. App Store Optimization: the listing 👥
- [ ] 49. App Store Optimization: localized listings 👥
- [ ] 50. Ratings & reviews engine (iOS)
- [ ] 51. Brand entity & profiles 👥
- [ ] 52. Social, video & communities 👥
- [ ] 53. Downloadable templates (Word, Excel, Google Docs, PDF)
- [ ] 54. Image & video SEO (54a is S1-o)
- [ ] 55. Free micro-tools (link magnets)
- [ ] 56. Scale the programmatic content
- [ ] 57. Digital PR & link building 👥
- [ ] 58. Email capture & lifecycle
- [ ] 59. Affiliate & partner program 👥
- [ ] 60. Conversion experiments

## T. Free tools

_T1 (VAT, hours and hourly rate calculators + the `/tools` hub) and T2 (cleaner nav and footer) are
done (see Done). Next tools, each a page with the tool, the math in plain words and an FAQ:_

- [ ] **T3** 🤖 **IBAN checker** (quick win): checks the format and the check digits in the browser (ISO 13616 mod-97) and shows the country and bank code. Honest label: it catches typos, it does **not** prove who owns the account.
- [ ] **T4** 👥 **Bank account owner check** (Verification of Payee): since October 2025, EU banks check the name against the IBAN for SEPA transfers. Offering it ourselves needs a licensed provider's API (a bank or a payment service), a server and a privacy review. Research cost and providers first; maybe not worth it if the client's own bank already shows the match.
- [ ] **T5** 👥 **EU VAT number checker**: the European Commission's VIES service confirms whether a VAT ID is valid (and often the company name). Needs a small server proxy in `invoicor_api` (browsers can't call it directly), with caching and rate limits.
- [ ] **T6** 👥 **Business number checker**: per-country registers (UK Companies House has a free API; the Dutch KvK API is paid; others vary). Start with the UK and NL, through the API.
- [ ] **T7** 🤖 **Late payment interest and collection costs**, per country: in the EU, business-to-business late payments carry statutory interest (the ECB reference rate + 8 points in most countries, + 9 in Germany) and a fixed €40 compensation per invoice; consumer rules differ (e.g. the Dutch WIK collection-cost scale). Start with NL, DE, BE, FR, UK; every rate sourced and dated, re-checked every half year when the ECB rate changes.
- [ ] **T8** 🤖 Smaller tools that rank and get linked: due date calculator (Net 15/30/60), invoice number generator, discount and markup calculator, profit margin calculator.
- [x] **T9** 🤖 The tools in the other 10 languages (HL2, 2026-11-18): local URLs (`/de/tools/mehrwertsteuer-rechner`, `/fr/outils/calcul-tva`…), the country's own VAT rate preselected, country and weekday names from the browser, local number format and currency, realistic local defaults for the hourly rate.
- [x] **T10** 🤖 Tools that actually help (your review, 2026-11-18): the hours calculator works by date (add a day / a week, so a whole month works) with a clear "hours × rate = to invoice"; the rate calculator takes amounts per month or per year, shows the answer first and the steps in plain words, and says it's before VAT; every tool's button now really puts the result on an invoice (the generator reads `?item=&qty=&price=&tax=&currency=`, adds the line without replacing anything, then cleans the URL); the hub's first card is no longer cut off.

## P2. Partners and customers

- [ ] **P2a** 👥 **Partner page** (`/partners`): accountants, bookkeepers, freelancer associations, coworking spaces and banks for freelancers, each with a short description and a link. They link back (good for SEO), and their clients get a partner offer (D20). Builds on the affiliate program (59).
- [ ] **P2b** 👥 **Customer showcase** ("Made with Invoicor"): businesses that use the app, with their logo, a one-line quote and a link to their site. **Only with written opt-in** (a sole trader's business name can be personal data under the GDPR, and some don't want competitors to know their tools). SEO: each gets a modest backlink from us; for us it's the social proof the site still lacks (D18, D19). Ask in the app or by email; start once there are 10 who say yes.
- [x] **AN1** 🤖 Analytics (2026-11-25, your choice): **StatsUp is back**, for every visitor (cookieless, on our server in Germany; it keeps only a session number in sessionStorage, deleted when the tab closes). GA4 and PostHog still load only after "Accept". After a "Decline" the banner asks again after 30 days (`ASK_AGAIN_DAYS`; first 6 months, changed to 30 days on your choice the same day; not every visit, since regulators say repeated asking can make a "yes" invalid). Privacy policy sections 9 and 11 updated (dated 2026-11-25). Tests: StatsUp loads without consent, GA/PostHog don't, the banner returns after 30 days. **2026-11-25, later:** StatsUp only counted the first page of a visit (links inside the site change the page without a reload); `StatsUpPages` now calls `window.__statsup.page()` on every page change. Checked: page, page number and title are right. In StatsUp itself, `page()` sends `prev` = the new page instead of the previous one (a bug in the StatsUp tracker, not this site).
- [ ] **SP1** 🤖 Public stats endpoint in `invoicor_api` (when D19 says yes): totals rounded down (e.g. "10,000+ invoices"), cached for a day, nothing per user. The site reads it at build time.

## W. Web app: invoice maker and accounts in the browser

**Big, and not essential at this stage** (D17). Today Invoicor is an iPhone app; the website has a
free generator for one-off invoices that saves nothing to an account. The web app would let people
**sign in on the web** and do what the app does: saved clients and products, business profiles,
invoice history with statuses, PDFs without a watermark, the same subscription.

**Why it's interesting:** Android users (the [/android](app/android/page.tsx) counter measures how many
ask), people who invoice from a laptop, and generator users who want to keep their invoices. Almost
everything it needs already exists in **our own API** (accounts, Apple/Google sign-in, invoices,
clients, products, profiles, render/PDF, subscriptions: see [R2](#r2-the-api)), so it's a second
front end, not a new product.

**Why not now:** it's a second app to build, test and support, and the iPhone app plus the launch
(X1–X6) and SEO bring more for the effort today. The free generator already covers "I need one
invoice now".

**Start when one of these happens** (check at S1-k and in the monthly routine, chunk 46):
- the Android counter passes a clear number of visits (e.g. 1,000), or
- generator users often ask to "save" their invoices or create an account, or
- a large share of installs comes from people who first used the generator on a computer.

**Rough plan, when it starts:**
- [ ] **W1** 👥 Scope and billing: which features first; how web subscriptions work next to App Store ones (one account, one plan, wherever it was bought; e.g. RevenueCat web billing or Stripe), and the price.
- [ ] **W2** 🤖 Where it lives: `app.invoicor.com`, separate from the static marketing site (it needs sign-in, so it can't be a static export); same brand components.
- [ ] **W3** 🤖 Sign-in on the web: email + password, Sign in with Apple and Google, through the API; session handling, CORS and security headers checked; password reset.
- [ ] **W4** 🤖 Invoices: list with statuses, create/edit/duplicate, PDF from the API (no watermark), share or email. Reuse the generator's form and preview.
- [ ] **W5** 🤖 Clients, products and business profiles, the same limits per plan as the app (API `subscriptions/limits.py`).
- [ ] **W6** 👥 API work: check every endpoint the web needs exists and is safe for browser use (rate limits, CORS, token storage); add what's missing in `invoicor_api`.
- [ ] **W7** 🤖 Privacy policy, terms and BRAND.md §10 updated; GDPR export and account deletion on the web.
- [ ] **W8** 🤖 Launch: "Save this invoice to a free account" in the generator, the /android page offers the web app, App Store and web accounts stay one account.
- An installable web app (PWA) could also be the first answer to Android, before a native Android app.

---

# Part 2: Done

_One line per finished item, newest first. Full details: [the archive](docs/roadmap-archive-2026-11-18.md)._

### T1–T2. Free tools and a cleaner nav and footer (2026-11-18)
- [x] T1. `/tools` hub with the free invoice generator first, plus three calculators that run in the browser (math in `lib/tools/math.ts`, unit-tested): **VAT calculator** (add or remove VAT, standard rates of 19 countries as of Nov 2026), **hours calculator** (a week of shifts minus breaks, overnight shifts, 1:45 ⇄ 1.75), **hourly rate calculator** (from take-home income, tax share, costs, weeks off and billable hours to a minimum hourly and day rate). Each page explains the math and has an FAQ (FAQPage JSON-LD). In the sitemap, `llms.txt` and the keyword map.
- [x] T2. Navbar down to five items: Templates, Free tools, Pricing, Blog (learn.invoicor.com), Help. Footer down from 28 links to four short columns: Product, Popular templates (the top 3 from Search Console), Resources (blog, help, industries, compare) and Company; the blog is linked from every page (L2). Hero: "Sent by email as PDF" instead of WhatsApp, in all 11 languages; the row below still shows every way to send.

### Stage H: Languages, steps 1–2 (2026-11-18)
- [x] 36. **Language system** for all 11 app languages (en, nl, de, fr, es, it, pt, pl, sv, da, nb): English stays at `/` (no URL changes, rankings safe); every other language has its own URLs with translated slugs (`lib/i18n/routes.ts`); two root layouts (`app/(en)`, `app/[locale]`) for the right `<html lang>`; hreflang + x-default on every translated page and in the sitemap; branded 404 via `global-not-found`. A page only exists in a language once it's really translated.
- [x] 36e. **Language switcher**: globe menu in the navbar, full list in the footer, languages in their own names, same page in the other language (or its home), choice remembered.
- [x] 37. **Automatic switch once** (your choice): on the very first visit, the browser language decides; remembered, so the switcher always wins; never for bots, previews or test browsers; stays on the current host. Privacy policy updated (local storage, no cookie).
- [x] 37b. **Language memory** (2026-11-18, fix): the remembered language now applies on every page that exists in it, on full loads and on clicks inside the site (before, it only switched on the very first visit and fell back to English after a few clicks). A link from another site to a translated page keeps that page. Pages that are still English-only stay English until H3/H4.
- [x] 38–40 (part). **Home, Android page, menu, footer, cookie banner, sticky bar and badges in all 11 languages**, written per country, not word-for-word: a local sample invoice (business, client, VAT rate, currency and number format), local search phrasing in titles, the polite form where business software uses it (DE, FR), Apple's own badge wording, and an honest local FAQ about each country's invoicing rules (Kleinunternehmer and E-Rechnung, micro-entrepreneur and e-invoicing, IRPF and VeriFactu, SDI, certified software in Portugal, KSeF, Peppol in Belgium, F-skatt and ROT, CVR, org.nr. MVA). Prices stay in USD with the "App Store shows your local price" note.
- [x] Tests: translations cover all 11 languages, plan features keep pricing.json's numbers, lists and placeholders match English, sample invoices keep proportions, URLs round-trip, and browser tests for the switch, the switcher and hreflang.

### E1. pSEO to 20 templates, 20 industries, 20 compares (2026-11-18)

30 new pages, each for a search the site didn't cover yet, with the same structure as the S1-upgraded pages
(example invoice that opens in the generator, keyword H1, FAQs, "Updated" date, cross-links):

| Type | New pages |
|---|---|
| Templates | electrician, construction (progress billing), roofing, painting, web development, personal training, tutoring, catering, moving, pest control |
| Industries | roofers, painters, web developers, tutors, caterers, movers, pest control, virtual assistants, pet care, hair & makeup artists |
| Compares | Invoice Fly, Bookipi, Joist, Jobber, Housecall Pro, Invoice Ninja, Harvest, ServiceM8, Billdu, Zervant |

- [x] Every template example adds up (checked line by line), and opens filled in via "Use this template free". New templates have no "Which file format?" section (no Word/Excel promises).
- [x] Template ↔ industry pairs: 7 new pairs, and the electrician, construction and personal training templates give the existing electricians, general contractors and personal trainers pages a template at last.
- [x] Compare facts read from each competitor's own pricing page on 2026-11-18 and dated on the page. Where they're stronger (estimates, scheduling, Android, teams), the page says so. 5 comparison rows I couldn't source were replaced by sourced ones.
- [x] Old pages link to the new ones (related links on 10 templates, 8 industries and 8 compares); 30 rows added to `seo/keyword-map.csv`; `tests/urls.txt` protects all 72 URLs.
- [x] `content:check`: 60 pages, 0 errors, 0 warnings (every page ≥ 500 words, no near-duplicates, titles ≤ 60, descriptions ≤ 155). The claim tests cover all 60 pages.

### S1. Search Console round 1 (2026-11-18)

Data (Search Console, 28 days to 2026-11-18): almost all impressions went to 6 pages on positions
25–55. Baseline per page is in `seo/keyword-map.csv`.

| Page | Impr. | Pos. | Searches the page didn't answer |
|---|---|---|---|
| `/templates/plumbing` | 573 | 26.8 | plumbing bill template, plumbing invoice sample / examples |
| `/industries/landscaping-lawn-care` | 432 | 51.5 | lawn care invoice app, lawn care billing software, landscape billing |
| `/templates/hvac` | 368 | 54.0 | air conditioning invoice, hvac service invoice, heating and cooling invoice, hvac invoice example |
| `/templates/freelance-design` | 237 | 30.0 | how to write an invoice for freelance design, freelance artist invoice template |
| `/compare/invoice2go` | 101 | 24.0 | invoice2go pricing |
| `/industries/electricians` | 64 | 46.0 | electricians billing software |

- [x] a. "Use this template free" on all 10 template pages: the generator opens with that page's example filled in (`?example=slug`); "Fill in this example online" under each example; industry pages open their template's example.
- [x] b. Titles, H1s and descriptions rewritten per type for real searches; keyword H1s instead of slogans on industry and compare pages.
- [x] c. "{Niche} invoice example" sections; "(PDF, Word, Excel)" removed from template titles (closes D15).
- [x] d. New FAQs for unanswered searches (plumbing, HVAC, freelance design, lawn care, Invoice2go, Wave).
- [x] e. Invoice2go ($44.99, not $39.99) and Wave prices sourced from their pricing pages; unsourced claims replaced.
- [x] f. Template ↔ industry cross-links (`industry` field in `content/templates.json`).
- [x] g. Visible "Updated" date on all template, industry and compare pages.
- [x] h. `content:check`: 0 warnings (was 25). i. Tracking: `template_use`, `gen_example`.

### Stage G: Free invoice generator (2026-11-18)
- [x] 35d. Android "coming soon" button and `/android` page with a public visit counter (Abacus). _Keep the counter's admin key in your password manager._
- [x] 35c. PDF made in the browser (no API needed; Chrome and Safari tested; links stay clickable).
- [x] 35b. Feedback round: VAT/registration numbers, client email/phone, item details on their own line, 2-decimal money, the watermark in the preview, one-page warning, calmer form in invoice order, "Saved in this browser".
- [x] 35. SEO content (1,250 words, 10 FAQs), JSON-LD, share image, links from every page, privacy policy.
- [x] 34. Download flow, success panel, app hand-off copy. _Opening a draft in the app needs iOS work: X21._
- [x] 33. Live preview filled in the browser on every keystroke (matches the API for all 21 free templates × 11 languages); template picker.
- [x] 32. Form, draft model, totals (same math as the app), autosave.
- [x] 30–31. API public render/PDF endpoints with rate limits [Y11]: built on `feature/public-generator`, then **made unnecessary** by 33 and 35c (the branch's template fixes are X18).
- [x] X19. Bot check (Turnstile): not needed any more (35c).

### Stage P: Polish from your review (2026-11-18)
- [x] P1–P10. Honest wording · "send it anywhere" trust row · "How it works" path · promises · fee calculator as a gain · pricing layout · premium motion · legal (payments, fraud) · FAQ search optimisation · mobile and speed.
- [x] P11–P20. Price anchors · monthly price first · hand-drawn doodles · "Who it's for" · real app screens in an iPhone frame · sticky "Get the app" bar · QR code for desktop · speed recheck (LCP ≈ 0.7 s, CLS 0) · FAQ audit · plain security wording.

### Stage F: Switch to Next.js (prepared 2026-11-18; the launch itself is X3–X6)
- [x] 26. Staging config and [docs/QA.md](docs/QA.md) (staging dropped 2026-11-18, your choice: QA runs on a local preview, X4; deploys via `deploy/setup.sh` + `deploy/deploy.sh`, X22).
- [x] 27. URL parity check: `npm run parity`, 0 failures against the live site.
- [x] 28. Launch runbook (DEPLOY.md C). 29 → X13.

### Stage E: Rebuild the pages in the new brand (2026-11-18)
- [x] 18. Navbar & footer · 19–20. Landing page (real sample invoice hero, fee calculator, invoice-style pricing, FAQ) · 21–23. Template, industry and compare pages + hubs (33 false claims fixed) · 24. Help, affiliate, legal, 404 · 25. Motion (CSS only, reduced-motion safe).

### Stage D: Brand system (2026-11-18)
- [x] 15. Tokens (`styles/tokens.css`) · 16. Logo, icons, share images · 17. UI kit (`components/ui/`, on `/brand`) · 17.1 Tests (unit, style guard, built-site, browser, accessibility) · 17.2 Invoice-style components.

### Stage C: Next.js foundation (2026-11-17)
- [x] 8. App skeleton (static export) · 9. Tooling & CI · 10. Typed API client · 11. Content pipeline + `content:check` · 12. Metadata & JSON-LD · 13. Sitemap, robots (AI bots allowed), `llms.txt`, IndexNow · 14. GA4 + PostHog after consent, App Store campaign links.

### Stage B: Strategy (2026-11-17)
- [x] 5. [BRAND.md](BRAND.md) (approval: X8) · 6. [seo/keyword-map.csv](seo/keyword-map.csv) · 7. seo/BLUEPRINTS.md (now [seo/RULES.md](seo/RULES.md)).

### Stage A: Clean repo, baseline & deploy (2026-11-17)
- [x] 1. Repo cleanup · 2. [DEPLOY.md](DEPLOY.md) + nginx config (server check: X3) · 3. `deploy/deploy.sh` (manual, with staging and rollback) · 4. SEO fixes (baseline export: X2).

### Decisions made

| ID | Decision | Date |
|---|---|---|
| D1 | Prices = what the App Store charges, one source (`content/pricing.json`): Free (3 invoices), Starter $4.99/mo or $49.99/yr, Pro $7.99/mo or $79.99/yr; trials 3 days (monthly) / 7 days (yearly) | 2026-11-17 |
| D2 | No fake social proof; true facts until real reviews | 2026-11-17 |
| D3 | All AI bots allowed (search and training) | 2026-11-17 |
| D4 | PostHog + GA4 only | 2026-11-17 |
| D5 | Branded consent banner; nothing with cookies before Accept | 2026-11-17 |
| D8 | Templates hub title "Free Invoice Templates by Industry" kept | 2026-11-17 |
| D10 | Build the free generator (Stage G) | 2026-11-18 |
| D13 | Light only, no dark sections | 2026-11-18 |
| D15 | Template titles no longer promise Word/Excel (S1); real downloads stay chunk 53 | 2026-11-18 |
| — | Static export, no Node on the server; redirects in nginx; language detection as a banner, never a redirect | 2026-11-17 |
| — | The generator runs fully in the browser (preview and PDF); no API calls, no rate limits needed | 2026-11-18 |

---

# Planned chunks (details)

_The step-by-step plans for the chunks listed in [Later: growth and scale](#4-later-growth-and-scale)._

## Stage H: Languages
_See [R4](#r4-language-strategy) for the strategy._

### 36. Translation setup & language switcher
**Goal:** the site is ready for any language; English still the only one live.

- [ ] a. Move every UI string from the components into `messages/en.json` (next-intl). Add a lint rule or check against hard-coded text in JSX.
- [ ] b. Content per locale: `content/{locale}/…`, falling back to English. `content:check` validates every locale.
- [ ] c. Translated slugs with next-intl `pathnames` (e.g. `/free-invoice-generator` → `/de/kostenloser-rechnungsgenerator`).
- [ ] d. `buildMetadata()` outputs `hreflang` for every live locale + `x-default`. The sitemap lists every language version.
- [ ] e. `<LanguageSwitcher>` (globe icon) in the navbar and footer: each language named in itself (Deutsch, Español…), and switching goes to the **same page** in that language.
- [ ] f. Locale-aware formatting: dates and numbers with `Intl`, and a default currency per locale.

**Done when:** adding a language means adding JSON files only, with no code changes.

### 37. Auto-detect language
**Goal:** visitors are offered their language without hurting SEO.

- [ ] a. In the browser (a static site has no `proxy.ts`): on the **first visit to `/` only**, read `navigator.languages`.
- [ ] b. **Don't redirect.** Show a small banner: “🇩🇪 Diese Seite auf Deutsch ansehen?” → Ja / No thanks. (Turn off next-intl's automatic locale redirect.)
- [ ] c. Save the choice in a `lang` cookie (1 year), and never ask again.
- [ ] d. Check that Googlebot (no `Accept-Language`) always gets the page it asked for.

**Done when:** a browser set to German sees the banner once, and Google still crawls `/` and `/de/` separately.

### 38. German
**Goal:** `/de/` live for the pages that matter most.

- [ ] a. German keyword research: map the main clusters from chunk 6 to German search terms (e.g. "Rechnung erstellen kostenlos", "Rechnungsvorlage"). **Don't just translate the English keywords.**
- [ ] b. Machine-translate `messages/de.json`, then have a native speaker review it.
- [ ] c. Translate the landing page, generator (+ SEO content), top 10 template pages and top 5 industry pages. Local details: “Rechnung”, USt/MwSt, IBAN, EUR default, German invoice rules (e.g. the required fields of a German invoice).
- [ ] d. German translated slugs + metadata.
- [ ] e. Enable `de`, deploy, submit the sitemap, and inspect 3 URLs in Search Console.

**Done when:** the `/de/` pages are indexed and `hreflang` is valid.

### 39. Spanish
**Goal:** `/es/` live: the same steps as chunk 38 ("factura", IVA, EUR/MXN depending on the region, Spain vs Latin America wording).

- [ ] a. Spanish keyword research.
- [ ] b. Translate the messages, with a review.
- [ ] c. Landing, generator, top templates and industries.
- [ ] d. Slugs + metadata.
- [ ] e. Enable, deploy, Search Console.

**Done when:** the `/es/` pages are indexed with valid `hreflang`.

### 40. French, Portuguese, Italian, Dutch
**Goal:** cover the rest of the main European languages, one at a time.

- [ ] a. Look at the Search Console data from DE/ES first: which pages earned traffic? Translate those first.
- [ ] b. For each language, repeat chunk 38's steps a–e.

**Done when:** all four are live and indexed.

## Stage I: Scale & grow

### 41. Performance & security hardening
**Goal:** fast on a mid-range phone, and safe.

- [ ] a. Measure: Lighthouse mobile + PageSpeed Insights (real-user data) on the home page, generator, a template page and an industry page.
- [ ] b. Targets: LCP < 2.5 s, CLS < 0.1, INP < 200 ms, Lighthouse ≥ 95.
- [ ] c. Fix the findings:
  - every image through `next/image`
  - lazy-load the generator preview and the carousel
  - check the analytics loading
  - subset the fonts
- [ ] d. nginx: Brotli/gzip on, long cache headers for `/_next/static/`, HTTP/2 or HTTP/3.
- [ ] e. Security headers:
  - `Strict-Transport-Security`
  - `Content-Security-Policy` (allow only the analytics, the API for template thumbnails, and the Android counter at abacus.jasoncameron.dev)
  - `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`
  - `frame-ancestors` (allow embedding only for the embed widget route)
- [ ] f. Monitoring:
  - an uptime check (e.g. UptimeRobot) on `/` and `/api/invoices/templates/`
  - error tracking (Sentry or PostHog exceptions) for the web app
- [ ] g. Check the score on securityheaders.com.

**Done when:** all four pages hit the targets, securityheaders.com gives an A, and you get an alert when the site is down.

### 42. ~~Guides hub~~ → L4
The how-to guides go to learn.invoicor.com instead of a new `/guides` section (D16). See [L](#l-learninvoicorcom-the-blog).

### 43. Country generator pages
**Goal:** win country/tax searches with a different intent from the main generator (no doorway pages, see chunk 6d).

- [ ] a. Only for countries with **real differences** in their invoice rules:
  - `/invoice-generator-uk` (VAT number, VAT rates)
  - `/eu` (IBAN, reverse charge)
  - `/australia` (GST, ABN)
  - `/canada` (GST/HST)
- [ ] b. Each page: the generator preset (currency, tax, required fields) + **unique** content on that country's invoice rules + FAQ. It must pass `content:check` similarity.
- [ ] c. Link them from the main generator page ("Invoicing in the UK? →") and the related guides.

**Done when:** 4 country pages are live, unique and indexed.

### 44. More free tools (receipt, estimate)
**Goal:** more entry points from the same engine.

- [ ] a. Generator: a `document_type` (receipt | estimate) with its own title label and fields, filled in the browser like the invoice (no API needed). Check BRAND.md §10 first: the app itself has no receipts or estimates, so say so on the pages.
- [ ] b. `/free-receipt-generator` and `/free-estimate-generator` reuse the generator components, each with its own blueprint and content.
- [ ] c. A "Free tools" footer column + a navbar dropdown (the calculators come in chunk 55).

**Done when:** both generators are live with the watermark and their SEO content.

### 45. Launch & backlinks
**Goal:** outside links and the first users.

- [ ] a. Track the watermark: check that `?ref=pdf` visits show up in analytics.
- [ ] b. Listings: Product Hunt, AlternativeTo, SaaSHub, G2/Capterra, freelancer tool lists. Use UTM links (chunk 14f).
- [ ] c. An "Embed this generator" snippet (iframe + a credit link back) for blogs and accountants.
- [ ] d. Outreach to the "best free invoice generator" roundups (find them on Google, ask for inclusion). Ongoing link building continues in chunk 57.
- [ ] e. Removing the watermark becomes a listed perk of the paid plans (upsell copy on the pricing page).
- [ ] f. Keep the Organization `sameAs` profiles up to date (App Store, LinkedIn, X, Product Hunt).

**Done when:** you're listed in 5+ places and the first referral traffic is visible.

### 46. Monthly monitoring routine
**Goal:** a 30-minute check every month.

- [ ] a. Search Console:
  - clicks and position for the 10 priority keywords (chunk 6h) and each language's equivalents
  - pages with impressions but low clicks → rewrite title/description
  - coverage errors
- [ ] b. Bing Webmaster: the same quick look.
- [ ] c. PostHog: the generate → download → app click / signup funnel. Find the step with the biggest drop.
- [ ] d. App Store Connect: installs per campaign (`ct`), to see which pages bring users.
- [ ] e. Core Web Vitals + uptime report.
- [ ] f. Growth KPIs from [R8](#r8-growth-model): organic clicks, referring domains, App Store search installs, generator → install rate, reviews.
- [ ] g. **Content refresh:** pick the 3 pages whose clicks dropped most over 3 months. Update their facts, examples and FAQs, and change the "last updated" date only when the content really changed.
- [ ] h. Pick the 1–2 biggest fixes and add them as new chunks at the end of this file.

**Done when:** it's a recurring calendar item (or a scheduled Claude task).

## Stage J: Growth track
_Inbound (people find you) and outbound (you go to them). Paid channels (Apple Search Ads, the Meta ads in `invoicor_api/docs/meta/`) are outside this roadmap, but use their data to guide the organic work._

### 47. Competitor SEO & link gap analysis
**Start:** now. **Goal:** know exactly what the leaders rank for and where their links come from, so we copy what works and target what they miss.

- [ ] a. Tools: the Ahrefs free tools / Webmaster Tools (free for your own site), plus a 7-day Semrush or Ahrefs trial for competitor data.
- [ ] b. For Invoice Simple, Invoice Home, Zoho Invoice, Bookipi, Invoice Fly and Invoice2go's websites, list:
  - their top 50 pages by organic traffic
  - the keywords they rank for that we have no page for (the **keyword gap**)
  - their page types (generators, templates by format, industry pages, guides, calculators)
- [ ] c. **Link gap:** the sites linking to 2+ competitors but not to us (roundups, directories, resource pages, blogs). This becomes the outreach list for chunk 57.
- [ ] d. Look at their SERP features: who has featured snippets, image results and video results for the top keywords?
- [ ] e. Save it as `seo/competitors.md` + `seo/link-targets.csv`. It feeds chunk 6 (keyword map) and chunk 57 (links).

**Done when:** you can name the 20 keywords and the 30 linking sites with the best opportunity.

### 48. App Store Optimization: the listing
**Start:** now. **Goal:** more installs from App Store search, which is probably the biggest organic channel for an iOS app and doesn't need the website at all.

- [ ] a. **Keyword research** in the App Store: autocomplete for "invoice…", "receipt…", "estimate…", "bill…"; competitor titles and subtitles; the Apple Search Ads keyword-popularity data if you have an account.
- [ ] b. **Title (30 characters)** and **subtitle (30)**: the strongest keywords, read naturally. Example direction: "Invoicor: Invoice Maker" + "Free Invoices & Estimates PDF". Test what actually fits.
- [ ] c. **Keyword field (100 characters):**
  - comma-separated, no spaces after commas
  - no words already in the title or subtitle
  - no plurals of words you already have
  - no competitor brand names
- [ ] d. **Screenshots** (the first 3 matter most) in the new brand:
  - each one has one benefit headline: speed, templates, currencies, honestly free
  - real app screens
- [ ] e. **App preview video** (15–30 s): an invoice made in 5 seconds.
- [ ] f. **Description:** the first 3 lines carry the message (that's what shows before "more"). It doesn't affect search ranking on iOS, but it drives conversion.
- [ ] g. **Custom product pages** (up to 35): one per audience (freelancer, contractor, consultant) with matching screenshots. Link each from the matching website page (chunk 14e campaign links) and use them in ads.
- [ ] h. **In-app events** for real updates (new templates, new languages). These show up in App Store search.
- [ ] i. Track in App Store Connect: impressions, product page views, conversion rate, installs from search. Change one thing at a time, every 2–4 weeks.

**Done when:** the new listing is live and you have a 4-week before/after on search impressions and conversion.

### 49. App Store Optimization: localized listings
**Start:** after 48. **Goal:** rank in the App Store in other countries, which is much faster than translating the website.

- [ ] a. Localize the title, subtitle, keywords and screenshots for the top markets: DE, ES, MX, FR, IT, NL, PT-BR, UK, AU, CA. Each locale has **its own 100-character keyword field**.
- [ ] b. Do keyword research per language (e.g. "Rechnung", "factura"); don't just translate the English keywords.
- [ ] c. Use the extra locales a storefront indexes (for example, the US store also indexes the Spanish (Mexico) listing) to fit more keywords.
- [ ] d. Make sure the app itself is fully localized in those languages; reviews punish half-translated apps.
- [ ] e. Measure installs per country in App Store Connect after 4 weeks.

**Done when:** at least 6 localized listings are live and installs from those countries are measured.

### 50. Ratings & reviews engine
**Start:** now (iOS app work). **Goal:** many real, recent ratings. They lift App Store ranking and conversion, and give the website true social proof.

- [ ] a. In the app: ask for a rating with `SKStoreReviewController` at a **happy moment** (e.g. after the 2nd invoice is sent or marked paid). Never right after a bug or a paywall.
- [ ] b. Before the system prompt, a simple "Enjoying Invoicor?" choice: yes → the rating prompt; no → a feedback form (the existing `/api/feedback/`), so unhappy users reach you instead of the store.
- [ ] c. Reply to every App Store review, especially negative ones, within 48 hours.
- [ ] d. Create profiles on G2, Capterra and Trustpilot. Invite happy users (email or in-app).
- [ ] e. Collect testimonials with permission (name, job, photo) for the website (chunk 20d) and update the real rating in `softwareAppLd()`.

**Done when:** the rating prompt is in production and new ratings arrive every week.

### 51. Brand entity & profiles
**Start:** now. **Goal:** Google (and AI assistants) understand "Invoicor" as a real brand: consistent profiles, branded search results, a chance of a knowledge panel.

- [ ] a. Create or complete the profiles with the same name, logo, description and URL everywhere:
  - LinkedIn company page
  - X/Twitter
  - Product Hunt
  - Crunchbase
  - YouTube channel
  - Pinterest business account
  - the App Store developer page
- [ ] b. Add them all to `organizationLd()` `sameAs` (chunk 12c).
- [ ] c. Get listed in the major app and software directories (AlternativeTo, SaaSHub, Capterra, G2, GetApp). These are also links.
- [ ] d. Check the branded search ("invoicor") monthly: what shows up, and is anything wrong or missing?

**Done when:** every profile exists, is consistent, and is linked from the site's JSON-LD.

### 52. Social, video & communities
**Start:** now. **Goal:** steady outbound reach that brings visitors, brand searches and links, at a pace you can keep up.

- [ ] a. **Short video** (TikTok, Reels, YouTube Shorts): "invoice in 5 seconds", "invoice mistakes that delay payment", before/after templates. Reuse the `social video` material and the `posttune` tooling. Aim for 3 a week.
- [ ] b. **YouTube tutorials** (long form): "How to make an invoice on iPhone", "How to invoice as a freelancer", "Invoice template walkthrough". YouTube is the second-largest search engine, and its videos show up in Google results. Embed them in the matching guides (chunk 54).
- [ ] c. **Pinterest:** a pin for every template (vertical image → template page). Template searches do very well on Pinterest.
- [ ] d. **Reddit & communities** (r/freelance, r/smallbusiness, r/Entrepreneur, Indie Hackers, local freelancer groups):
  - answer invoicing questions helpfully
  - mention Invoicor only where it really fits, and follow each community's self-promotion rules
  - a "Show" post when the generator launches
- [ ] e. **Build in public** on X/LinkedIn: milestones, design work, numbers. This earns attention from other makers, who are also potential linkers.
- [ ] f. Every link out uses UTM tags (chunk 14f). Review monthly which channel actually brings installs, and double down on it.

**Done when:** a posting rhythm runs for 4 weeks, and the best channel is known from the UTM data.

### 53. Downloadable templates (Word, Excel, Google Docs, PDF)
**Start:** after 21. **Goal:** capture the biggest template searches ("invoice template word", "invoice template excel", "google docs invoice template", "printable invoice pdf"), which the app-only templates can't serve today.

- [ ] a. Make the top 10 free templates as **.docx**, **.xlsx** (with working formulas), **Google Docs/Sheets** ("Make a copy" links) and **printable PDF**.
- [ ] b. A small "Made with Invoicor · invoicor.com" credit in each file's footer. People who reuse and share the files spread the brand, the same way the PDF watermark does.
- [ ] c. Pages:
  - `/templates/word`, `/templates/excel`, `/templates/google-docs`, `/templates/pdf` (one page per format: a different search intent each)
  - download buttons on every template page
- [ ] d. Every download page also offers "or fill it in online" → the generator (with that template's example, like S1-a), and "or on your phone" → the App Store.
- [ ] e. Track downloads as `tpl_download` events with the format.
- [ ] f. Add the format pages to the keyword map and the sitemap.

**Done when:** the 4 format pages are live with 10 templates each, and downloads are tracked.

### 54. Image & video SEO
**Start:** after 21. **Goal:** extra traffic from Google Images and video results. Template searches are very visual.

- [ ] a. Template preview images: descriptive file names (`classic-invoice-template.png`), real alt text ("Classic invoice template with blue header and itemized table"), served through `next/image`, listed in the sitemap (chunk 13a).
- [ ] b. Large, high-quality previews (1200 px+ wide) with `max-image-preview:large` in robots meta, so Google can show big thumbnails.
- [ ] c. Embed the YouTube tutorials (chunk 52b) in the matching guide and template pages, with `VideoObject` JSON-LD.
- [ ] d. Check Search Console → Performance → search type "Image" and "Video" monthly.

**Done when:** template images get impressions in Google Images, and the guide videos have `VideoObject` markup.

### 55. Free micro-tools (link magnets)
**Start:** after 35. **Goal:** small, useful tools that people bookmark and other sites link to.

- [ ] a. Pick 4–6 from the keyword map, for example:
  - invoice number generator
  - late payment fee / interest calculator (with EU/UK late payment rules)
  - VAT / sales tax calculator
  - due date calculator (Net 15/30/60)
  - freelance hourly rate calculator
- [ ] b. Each tool: client-side, instant, no signup; its own page following a "tool" blueprint (short explanation, FAQ, a link to the generator); `webAppLd()`.
- [ ] c. A "Free tools" hub page (`/tools`) linked from the navbar and footer.
- [ ] d. A "use this on your site" embed option for the calculators (like chunk 45c), with a credit link.
- [ ] e. Pitch the tools in the link-building outreach (chunk 57): "a free resource for your readers" works far better than "link to our app".

**Done when:** 4 tools are live, indexed and listed on `/tools`.

### 56. Scale the programmatic content
**Start:** after 42. **Goal:** more pages that each serve a real, different search, without becoming thin or doorway pages.

- [ ] a. **Industries:** grow from today's set to 50–100 professions, prioritized by the keyword map. Each page gets unique content: that profession's billing practices, typical line items, an example invoice. It must pass `content:check`.
- [ ] b. **Glossary** (`/glossary/[term]`): pro forma invoice, credit note, reverse charge, Net 30, PO number, VAT invoice, self-billing… Short, clear definitions (AI assistants like to quote these), each linking to a guide or template.
- [ ] c. **"How to invoice in {country}"** guides for the top 20 countries: legal requirements, tax, numbering rules, language. They link to the country generator pages (chunk 43).
- [ ] d. Translate the best-performing pages into the live languages (Stage H).
- [ ] e. Watch quality: if a batch of new pages isn't indexed after 6–8 weeks, improve those pages before adding more.

**Done when:** each section grows by its planned batch, and at least 80% of the new pages are indexed.

### 57. Digital PR & link building
**Start:** after 35. **Goal:** a steady flow of quality backlinks: the thing that decides whether we can win the head terms.

- [ ] a. **Linkable assets:** the free tools (55), the downloadable templates (53), the guides (42), and a yearly **data report**.
- [ ] b. **Data report:** "The Invoicing Report 2027", built from **anonymized, aggregated** generator and app stats (most used currencies, average payment terms by country, busiest invoicing days), plus a small freelancer survey. Pitch it to journalists and freelancer/finance blogs. Check the privacy policy covers aggregated stats.
- [ ] c. **Outreach** to the link-gap list from chunk 47:
  - roundups ("best invoice apps 2027")
  - resource pages for freelancers and small businesses
  - university/bootcamp career pages
  - coworking spaces
  - accountant blogs
- [ ] d. **Expert quotes:** answer journalist requests on Qwoted / Featured.com about invoicing and freelancing.
- [ ] e. **Guest posts:** 1–2 a month on freelancer, design, trades and small-business blogs, with useful content and one natural link.
- [ ] f. **Partnerships:** freelancer unions/associations, accounting firms, banks/fintechs for freelancers. Co-branded templates or guides.
- [ ] g. **Unlinked mentions:** monthly search for "Invoicor" without a link → a polite request to add it.
- [ ] h. **Never** buy links or use link schemes (Google penalty risk).
- [ ] i. Track referring domains monthly (Ahrefs Webmaster Tools, Search Console links).

**Done when:** outreach runs every month, and referring domains grow month over month.

### 58. Email capture & lifecycle
**Start:** after 34. **Goal:** turn one-time generator visitors into app users through email, not just one page visit.

- [ ] a. In the generator success panel: **optional** "Email me a copy" and "Remind me when this invoice is due". These are useful reasons to give an email, not a gate.
- [ ] b. Double opt-in, a clear consent text, and an unsubscribe link (GDPR). Add it to the privacy policy.
- [ ] c. Tool: Loops, Resend or Brevo. Store only the email + consent + the due date, not the invoice data.
- [ ] d. A 4–5 email sequence over 3 weeks:
  - the copy and the due-date reminder
  - "get paid faster" tips
  - "track this invoice in the app"
  - template showcase
  - an honest free-plan explanation
  - each one with an App Store link (`ct=email-{n}`)
- [ ] e. Measure open → click → install, and improve the weakest email first.

**Done when:** the sequence runs, and email-sourced installs show up in App Store Connect.

### 59. Affiliate & partner program
**Start:** after 24. **Goal:** other people promote Invoicor for a reward. The `/affiliate` page exists, but nobody is recruited yet.

- [ ] a. Check how affiliate payouts work today (RevenueCat? a tool like Rewardful/FirstPromoter?) and how referrals are tracked from the web into the app.
- [ ] b. Recruit: freelancer YouTubers and TikTokers, accountants and bookkeepers, freelancer course creators, and the blogs from chunk 57.
- [ ] c. A partner kit: logos, screenshots, short copy, custom product page links (chunk 48g), UTM/`ct` links.
- [ ] d. Their own landing pages where worthwhile (`/partners/{name}`, `noindex`), with an offer such as an extended free period.
- [ ] e. Monthly: payouts, the top partners, and a thank-you to them.

**Done when:** 10 active partners, and referral installs are tracked.

### 60. Conversion experiments
**Start:** after 35. **Goal:** more installs from the same traffic.

- [ ] a. Set up PostHog experiments (feature flags) and session replays on the key pages (generator, home, top template pages).
- [ ] b. Test one thing at a time, for at least 2 weeks or until the result is significant. For example:
  - hero headline variants
  - CTA text ("Create a free invoice" vs "Make my invoice")
  - the success panel's app pitch (QR code vs button; the wording)
  - the template page CTA position
- [ ] c. Log every experiment (hypothesis, result, decision) in `seo/EXPERIMENTS.md`.
- [ ] d. Keep the winners, and feed what you learn back into the brand messaging (chunk 5) and the App Store listing (chunk 48).

**Done when:** 4 experiments have run with documented results.

---

## Reference

_R1 (the first audit), R5 (target folder structure), R7 (migration steps) and R10 (your ideas of 2026-11-18, all handled) are in the [archive](docs/roadmap-archive-2026-11-18.md)._

### R2. The API

Full schema: `https://invoicor.com/api/schema/` (49 endpoints).

**Public (no auth):**

| Endpoint | Use |
|---|---|
| `GET /api/invoices/templates/` | 31 templates (21 free, 8 starter, 2 pro) |
| `GET /api/invoices/templates/{slug}/` | Raw HTML template with `{{PLACEHOLDERS}}` |
| `GET /api/invoices/templates/{slug}/fields/` | Field list for each template |
| `GET /api/invoices/templates/{slug}/preview/` | Rendered with **sample** data only |
| `GET /api/invoices/currencies/` · `languages/` | Dropdowns |
| `GET/POST /api/accounts/onboarding/session/` | Anonymous session |
| `POST /api/accounts/register/` · `login/` · `auth/google/` · `auth/apple/` | Signup |

**Auth required:** invoices (CRUD, duplicate, `render`, `pdf`), clients, products, business profiles, `me`, feedback, subscriptions.

**How the free generator uses it (2026-11-18):** not at all at runtime, except the template
thumbnails (`/preview/`). The 21 free templates, the labels and currency data are copied into
`public/generator/` by `scripts/sync-generator-templates.py` (run it again after a template, label
or currency change in the API); the browser fills them and makes the PDF. A unit test checks that the
browser fill matches the API's own fill. The public render/PDF endpoints on `feature/public-generator`
are unused (see X18).

**For the web app (W):** everything signed-in users need exists behind auth (invoices, clients,
products, profiles, render/PDF, subscriptions); W6 checks it's safe for browser use.

### R3. Design decisions

- **Light only, no dark sections** (decided 2026-11-18). Invoicing is a B2B trust purchase: invoices are white paper, forms read better on light backgrounds, and a dark site feels like a gaming or crypto product to a plumber or an accountant. Every section uses white or warm off-white (`stone-50` `#FAFAF9`, `brand-50` `#FFF7ED` for highlighted bands). Depth comes from a soft orange glow on light, warm shadows and hairline borders, never from black backgrounds. Text is warm near-black (`stone-900`). A site-wide dark mode is not planned.
- **The brand comes from the logo:**
  - orange `#E95D05` → red `#DC3002`
  - warm stone neutrals instead of cold slate
  - the same accent color in the iOS app
- **The gradient is rare on purpose.** It only appears on the primary CTA, one word per headline, the popular pricing card and the hero glow.
- **Type:** Cabinet Grotesk for headings, Satoshi for body text, self-hosted with `next/font/local`.
- **Imagery:** real app screens in device frames, Lucide icons, no stock photos.
- **Motion:** subtle, fast (150–400 ms), only `transform` and `opacity`, off under reduced motion, never hiding content from crawlers.

### R4. Language strategy

- **Why:** invoice searches in DE/ES/FR/PT/IT/NL have far less competition than English. The app already supports these languages, and your data is hosted in the EU.
- **URLs:**
  - `/` = English (no prefix), `/de/`, `/es/`… with translated slugs (next-intl `pathnames`)
  - every language version has its own indexable URL, `hreflang` and sitemap entry
- **Keywords per language:** research each language separately, don't just translate the English keywords.
- **Detection:** the browser language decides on the first visit only (location ≠ language), never for search engines. The choice is remembered (local storage, no cookie) and applies on every page that exists in it; the switcher always wins (37, 37b).
- **Switcher:** a globe menu in the navbar and footer, going to the same page in the other language.
- **Rollout:** EN → DE → ES → FR, PT, IT, NL, guided by the Search Console data.
- **Rule for every new page (your choice, 2026-11-18): localize only what makes sense to that visitor.** Before a new page ships, decide per page:
  - *Useful everywhere* (tools, the generator, help, guides about invoicing in general): add its URL per language to `lib/i18n/routes.ts` and write it per country, with local rules, examples, currency and search words. Not word-for-word.
  - *Only meaningful in one market* (comparisons with US/UK apps, US-only rules): keep it English, and if the topic matters elsewhere, plan a **local** page instead (HL9), e.g. a comparison with that country's own rivals.
  - A page appears in a language only once it's really written there; the language memory and hreflang then pick it up by themselves. Note the decision in the translation list (HL table in section 4).
  - **Per batch (2026-11-26):** the decision goes in the `localize` column of `seo/keyword-map.csv` for every new page (the site test fails without it), and the batch includes writing its language versions. [seo/PAGES.md](seo/PAGES.md#languages) counts what's still to write.

### R6. SEO rules

- **Canonical host:** `https://invoicor.com` (no `www`), lowercase, kebab-case, **no trailing slash**. Everything else 301s there.
- **One intent = one URL.** Before creating a page, check `seo/keyword-map.csv`. If the intent is taken, improve that page instead (no doorway pages).
- **Every indexable page has:**
  - a unique title (≤60 characters) and meta description (≤155)
  - one H1
  - a self-referencing canonical
  - hreflang (when translated)
  - breadcrumbs
  - JSON-LD that matches the visible content
  - an OG image
  - at least 3 internal links in and out
- **Programmatic pages:** at least 20% unique content, unique FAQs, a minimum word count, all enforced by `content:check` (full rules in `pseo_engine/docs/seo_strategy.md`).
- **Never delete pages that rank.** Improve them, or 301 them to the closest page.
- **Sitemaps:** only indexable 200 URLs, with real `lastModified` dates, split by section.
- **AI search:** allow the answer/search bots, keep `llms.txt` up to date, write clear answers under each heading.
- **Truth:** every claim about Invoicor matches the fact sheet in [BRAND.md §10](BRAND.md#10-fact-sheet-what-the-app-does-check-every-claim-against-this). `content:check` can't catch a false claim; this rule is the only guard.

### R8. Growth model

**Channels, ranked by expected impact and time to results** (for a young iOS app with a new website):

| # | Channel | Type | Time to results | Why |
|---|---|---|---|---|
| 1 | App Store search (ASO) | Inbound | 2–6 weeks | People search the App Store ready to install; no website needed (chunks 48–50) |
| 2 | Generator + PDF watermark loop | Inbound / viral | 1–3 months, compounding | Every invoice sent shows invoicor.com to a new business (Stage G) |
| 3 | Long-tail + non-English SEO | Inbound | 3–6 months | Lower competition; profession, country and language pages (Stages E, H, chunk 56) |
| 4 | Template downloads & free tools | Inbound + links | 3–6 months | Huge search volume, and the assets other sites link to (chunks 53, 55) |
| 5 | Social, video, communities | Outbound | Weeks, steady | Reach, brand searches and links; YouTube also ranks in Google (chunk 52) |
| 6 | PR, links, partners, affiliates | Outbound | 3–12 months | The backlinks that unlock the head terms (chunks 57, 59) |
| 7 | Head terms ("free invoice generator") | Inbound | 12–18 months | Needs everything above: authority, links and good engagement |

**Inbound** = people find you (search, App Store, content, the watermark). **Outbound** = you go to them (social, communities, PR, partners, email). You need both: outbound builds the links and brand searches that make inbound rank.

**North-star metric:** installs from organic channels per month (App Store search + web referrals + `ct` campaign links).

**KPIs to review monthly (chunk 46):**

| KPI | Where |
|---|---|
| Organic clicks & impressions (web, per language) | Search Console, Bing Webmaster |
| Number of keywords in the top 10 / top 3 | Search Console or a rank tracker |
| Referring domains | Ahrefs Webmaster Tools, Search Console links |
| App Store search impressions → product page views → installs | App Store Connect |
| Installs per web campaign (`ct`) | App Store Connect |
| Generator → PDF → app click conversion | PostHog |
| New ratings per week & average rating | App Store Connect |
| Email subscribers → installs | Email tool + App Store Connect |

### R9. App feature ideas from the content audit

_The old SEO pages kept promising features the app doesn't have. That's a signal of what each audience expects. Not website work: input for the iOS/API roadmap, ranked by how often the pages (and `competitor_research.md`) needed them._

| Feature | Wanted by | Why it matters | Website after it ships |
|---|---|---|---|
| **Estimates / quotes → invoice** | electricians, contractors, landscapers | 6 of 9 competitors have it; contractors quote first | New template + guide pages; "estimate" keywords (chunk 44) |
| **Recurring invoices** | cleaning, lawn care, trainers, retainers | Weekly/monthly clients; the duplicate button is a workaround | Re-add to industry pages, compare tables |
| **Per-line tax (taxable / non-taxable items)** | plumbers, electricians, photographers, auto (7 of 10 industry pages) | US sales tax often applies to parts but not labor | Restore the tax sections' strongest advice |
| **Payment reminders** | freelancers, agencies | Table stakes in reviews | Compare tables (FreshBooks, Invoice2go) |
| **Offline drafts** | trades in basements and rural areas | Job sites without signal | Industry pages (electricians, landscaping) |
| **Photo attachments** | landscaping, contractors, detailers | Before/after proof | Industry FAQs |

When one ships: update BRAND.md §10 first, then the pages.

