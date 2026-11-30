# What the website measures

> ROADMAP chunk 14. Everything here only runs after a visitor clicks **Accept** in the cookie
> banner (decision D5). Before that, and after Decline, nothing loads.

## Tools

| Tool | What for | Where the data goes |
|---|---|---|
| Google Analytics 4 (`G-DX0880SW9D`) | traffic, sources, pages | Google, US. Consent Mode: ads storage always denied |
| PostHog (`us.i.posthog.com`) | events and funnels; session replay **off** | PostHog US cloud. Moving to the EU cloud is Y12 |
| Meta Pixel (`2066424177401548`) | visits from Meta ads, App Store clicks as `Lead` (what the ads optimise for), retargeting audiences | Meta, joint controller for collecting it (privacy policy §6). Since R94 |
| Google Search Console, Bing Webmaster | search queries, indexing | not on the site, no cookies |
| App Store Connect | installs per campaign link | Apple, needs the provider token (Y6) |

Code: `components/analytics/Analytics.tsx` (loading), `lib/analytics.ts` (`track()` and
`trackAppStoreClick()`, the only places that send events), `components/analytics/ClickTracker.tsx`
(clicks).

The consent is stored as `invoicor-consent-v2` since the Meta Pixel (R94): an Accept given under v1
was for analytics only, so those visitors are asked again; a v1 Decline is carried over with its date.

## Events

| Event | When | Properties |
|---|---|---|
| `$pageview` (PostHog) / `page_view` (GA4) | every page | automatic |
| `cta_click` | any App Store or sign-up button | `section`: where it was clicked (see campaigns below) |
| `footer_click` | footer links to pricing, help, affiliate, email, privacy, terms | `link` |
| `gen_form_start` | first edit in the free invoice generator | none |
| `gen_template_change` | a template picked in the generator | `template` |
| `android_click` | an “Android · coming soon” button or link clicked | `section` |
| `gen_new_invoice` | “New invoice” clicked (keeps the business, clears client and items) | |
| `gen_generate` | "Download PDF" clicked | `template`, `currency`, `language` (no invoice content) |
| `gen_download` | the PDF downloaded | none |
| `gen_error` | the PDF couldn't be made | `code` (`rate_limited`, `bot_check`, `unavailable`, …) |
| `gen_app_click` | a locked template clicked (goes to the App Store) | `section` |

**Meta Pixel events:** `PageView` on every page (the pixel also sees page changes inside the site by
itself), and `Lead` with `content_name: app_store_click` and `content_category` = the link's
campaign (`hero`, `template-plumbing`…) on a click on **any** link to `apps.apple.com`, whatever its
`data-track` says (the affiliate and Android buttons are `cta_click` but not App Store clicks). Meta
can't see the install: that happens in the App Store.

Add tracking to a link with attributes, no JavaScript needed:
`<a data-track="cta_click" data-track-section="hero">`.

## App Store campaigns (`ct`)

Every App Store link carries a campaign name via `appStoreLink(campaign)`, so App Store Connect can
show installs per placement. **This only works once the provider token is set** (Y6:
`NEXT_PUBLIC_APP_STORE_PROVIDER_TOKEN` at build time); until then the links are plain.

| Campaign | Placement |
|---|---|
| `hero`, `final`, `navbar`, `navbar_mobile`, `footer` | home page and site-wide |
| `pricing_free`, `pricing_starter`, `pricing_pro` | pricing table |
| `template-{slug}`, `template-{slug}-footer` | template pages |
| `industry-{slug}`, `industry-{slug}-footer` | industry pages |
| `compare-{slug}`, `compare-{slug}-footer` | compare pages |
| `templates-hub`, `industries-hub`, `compare-hub` | hub pages |
| `gen_success`, `qr_gen_success`, `gen-locked` | generator: after a download, QR code, locked template |
| `meta-…` (e.g. `meta-hero`, `meta-template-plumbing`) | the same placement, for a visit that landed with `utm_source=meta` (or facebook, fb, instagram, ig) |

**Installs from ads, without cookies (R96):** when a visit starts from an ad link with
`utm_source=meta`, every App Store link clicked during that visit gets `meta-` in front of its
campaign (`lib/ad-campaign.ts`, `components/analytics/AdCampaign.tsx`). This runs for every
visitor, also without consent: nothing is stored in the browser (the source is kept in memory for
the visit) and nothing is sent to Meta; only the link to Apple changes. In App Store Connect → App
Analytics → Acquisition → Campaigns, all `meta-…` rows together are the installs from Meta ads.
Meta's spend ÷ those installs = cost per install, for all visitors, not only those who accepted.

## The funnel to watch (PostHog)

`$pageview` (any page) → `cta_click` → App Store page → install (App Store Connect, by `ct`) →
trial → paid (app analytics). The website owns the first two steps; compare `cta_click` rate per
`section` to see which placements work, and per page type to see which SEO pages convert.

## UTM links for outside traffic

Links you post elsewhere (social, directories, outreach, newsletters) get UTM tags, so GA4 and
PostHog show where visitors came from. Lowercase, dashes, no spaces.

| Parameter | Use | Examples |
|---|---|---|
| `utm_source` | the site or platform | `reddit`, `producthunt`, `linkedin`, `newsletter`, `g2` |
| `utm_medium` | the type of link | `social`, `referral`, `email`, `listing`, `affiliate` |
| `utm_campaign` | what it's for | `launch-2026`, `templates-plumbing`, `compare-quickbooks` |
| `utm_content` | optional: which post or link | `post-1`, `bio-link` |

Example: `https://invoicor.com/templates/plumbing?utm_source=reddit&utm_medium=social&utm_campaign=templates-plumbing`

Never tag internal links (between invoicor.com pages): it overwrites the real source.

### Meta ads vs search: which visitors click

In Meta Ads Manager, set this in each ad's **URL parameters** (Meta fills in the names itself):

```
utm_source=meta&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}
```

Then in PostHog, break `cta_click` down by `utm_source` (or the person's initial UTM source): `meta`
is ad traffic, an empty source with a Google or Bing referrer is search. GA4 shows the same under
Acquisition → Traffic acquisition (`meta / paid`). Meta Events Manager counts `Lead` only from
visitors who accepted cookies, so it will show fewer clicks than PostHog's `cta_click` with all
sources together; the trend is what matters.
