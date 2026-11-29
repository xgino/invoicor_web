import { Generator } from "@/components/generator/Generator";
import { draftDefaults } from "@/lib/generator/defaults";
import { JsonLd } from "@/components/seo/JsonLd";
import { AppStoreBadge, Breadcrumbs } from "@/components/ui/content";
import { Container } from "@/components/ui/layout";
import { QrDownload } from "@/components/ui/QrDownload";
import { getApiCurrencies, getApiLanguages, getApiTemplates } from "@/lib/api";
import { getTemplates } from "@/lib/content";
import { getCountries, getLocalPages } from "@/lib/content-countries";
import { getLocalTemplates, hubPath } from "@/lib/content-i18n";
import { examplesBySlug } from "@/lib/generator/examples";
import { CHROME } from "@/lib/i18n/chrome";
import { LOCALE_INFO, type Locale } from "@/lib/i18n/config";
import { GENERATOR } from "@/lib/i18n/pages/generator";
import { DOC_KEYS, docText } from "@/lib/i18n/pages/generator/documents";
import { DOC_PAGES, type DocPageKey } from "@/lib/i18n/pages/generator/documents-en";
import { ROUTES } from "@/lib/i18n/routes";
import { howToLd, webAppLd } from "@/lib/jsonld";
import { GeneratorGuide } from "./GeneratorGuide";

/** Fallbacks if the API can't be reached at build time (the tool still works with these). */
const FALLBACK_CURRENCIES = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British Pound", symbol: "£" },
];
const FALLBACK_LANGUAGES = [{ code: "en", name: "English" }];

/**
 * The free invoice generator page (ROADMAP Stage G, chunks 32–35; HL1 for the other languages):
 * the same tool everywhere, with the text, local defaults (currency, date format, invoice
 * language) and the guide of the page's language.
 */
/** The document generator pages (G2–G5, English; task S6 gives the generator these modes). */
export const DOC_PATHS: Record<DocPageKey, string> = {
  receipt: "/free-receipt-generator",
  estimate: "/free-estimate-generator",
  proforma: "/free-proforma-invoice-generator",
  credit_note: "/free-credit-note-generator",
  purchase_order: "/free-purchase-order-generator",
  delivery_note: "/free-delivery-note-generator",
  statement: "/free-statement-of-account-generator",
  work_order: "/free-work-order-generator",
};
const DOC_LABELS: Record<DocPageKey | "invoice", string> = {
  invoice: "Invoice generator",
  receipt: "Receipt generator",
  estimate: "Estimate & quote generator",
  proforma: "Proforma invoice generator",
  credit_note: "Credit note generator",
  purchase_order: "Purchase order generator",
  delivery_note: "Delivery note generator",
  statement: "Statement of account generator",
  work_order: "Work order generator",
};

export async function GeneratorPage({ locale, doc }: { locale: Locale; doc?: DocPageKey }) {
  const base = GENERATOR[locale];
  const t = doc ? { ...base, page: docText(locale, doc) ?? DOC_PAGES[doc] } : base;
  const info = LOCALE_INFO[locale];
  const path = doc ? (ROUTES[doc][locale] ?? DOC_PATHS[doc]) : ROUTES.generator[locale]!;
  // The other document generators in this language, linked from each generator page.
  const docLinks = (["invoice", ...DOC_KEYS] as Array<DocPageKey | "invoice">)
    .filter((k) => k !== (doc ?? "invoice"))
    .flatMap((k) => {
      if (k === "invoice")
        return locale === "en" || doc
          ? [
              {
                href: ROUTES.generator[locale]!,
                label: locale === "en" ? DOC_LABELS.invoice : base.page.crumb,
              },
            ]
          : [];
      const href = ROUTES[k][locale];
      const text = docText(locale, k);
      return href && text ? [{ href, label: locale === "en" ? DOC_LABELS[k] : text.crumb }] : [];
    });
  // The invoice rules pages of this language (task S3, LO1–LO12), linked under "what an invoice
  // must show"; the English invoice generator links the country hub instead.
  const ruleLinks = doc
    ? []
    : locale === "en"
      ? getCountries().length > 0
        ? [{ href: "/countries", label: "Invoice rules by country" }]
        : []
      : getLocalPages(locale).map((p) => ({ href: `/${locale}/${p.slug}`, label: p.h1 }));
  const [templates, apiCurrencies, apiLanguages] = await Promise.all([
    getApiTemplates(),
    getApiCurrencies(),
    getApiLanguages(),
  ]);
  const currencies = apiCurrencies.length > 0 ? apiCurrencies : FALLBACK_CURRENCIES;
  const languages = apiLanguages.length > 0 ? apiLanguages : FALLBACK_LANGUAGES;
  // Only preset what the tool can actually offer (the API lists the currencies and languages).
  const defaults = draftDefaults(locale, info, t.defaults);
  if (!currencies.some((c) => c.code === defaults.currency)) defaults.currency = "EUR";
  if (!languages.some((l) => l.code === defaults.language)) defaults.language = "en";

  return (
    <>
      <JsonLd
        data={[
          webAppLd({ name: t.page.h1, path, description: t.page.meta.description }),
          howToLd(
            t.page.howTitle,
            t.page.howDescription,
            t.page.steps.map((step) => ({ name: step.name, text: step.text })),
          ),
        ]}
      />
      <section className="bg-surface relative isolate">
        <div aria-hidden className="bg-brand-glow absolute inset-x-0 top-0 -z-10 h-[28rem]" />
        <Container className="pt-nav pb-section">
          <Breadcrumbs
            items={[
              { name: t.page.home, href: ROUTES.home[locale] ?? "/" },
              { name: t.page.crumb },
            ]}
            className="pt-8"
          />
          <div className="mt-8 mb-10 max-w-3xl">
            <p className="text-eyebrow text-brand-700 mb-3 uppercase">{t.page.eyebrow}</p>
            <h1 className="font-heading text-h1 text-ink">{t.page.h1}</h1>
            <p className="text-lead text-muted mt-4">{t.page.lead}</p>
          </div>
          <Generator
            t={t.ui}
            intl={info.intl}
            defaults={locale === "en" ? undefined : defaults}
            // This language's template samples too (task S1), so its "Use this template" links work.
            examples={examplesBySlug([...getTemplates(), ...getLocalTemplates(locale)])}
            templates={templates.map(({ slug, name, tier }) => ({ slug, name, tier }))}
            currencies={currencies}
            languages={languages}
            documentType={doc ?? "invoice"}
            appCta={
              <div className="flex flex-wrap items-center gap-4">
                <AppStoreBadge campaign="gen_success" top={CHROME[locale].badges.appStoreTop} />
                <QrDownload campaign="qr_gen_success" t={CHROME[locale].qr} />
              </div>
            }
          />
        </Container>
      </section>
      <GeneratorGuide
        t={t.page}
        docLinks={docLinks}
        ruleLinks={ruleLinks}
        templatesHref={hubPath("templates", locale) ?? "/templates"}
      />
    </>
  );
}
