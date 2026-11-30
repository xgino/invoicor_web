import {
  BarChart3,
  Banknote,
  Megaphone,
  Moon,
  Repeat,
  Smartphone,
  Target,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { AffiliateCalculator } from "@/components/affiliate/AffiliateCalculator";
import { AFFILIATE } from "@/components/affiliate/config";
import { affiliatePrice } from "@/components/affiliate/money";
import { ClosingCta, PageHeader } from "@/components/sections/content/blocks";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { buttonClass } from "@/components/ui/Button";
import { Container, Eyebrow, Heading, Section, Text } from "@/components/ui/layout";
import { AFFILIATE_SIGNUP_URL } from "@/lib/config";
import type { Locale } from "@/lib/i18n/config";
import { formatMoney } from "@/lib/i18n/money";
import { AFFILIATE_TEXT } from "@/lib/i18n/pages/affiliate";
import { ROUTES } from "@/lib/i18n/routes";
import { faqLd } from "@/lib/jsonld";
import { FREE_INVOICES } from "@/lib/pricing";

const { commission, plans, payoutDay, payoutMethods, minimumPayout } = AFFILIATE;
const pro = plans[plans.length - 1]!;

const HIGHLIGHT_ICONS = [Moon, Repeat, TrendingUp, Smartphone];
const STEP_ICONS = [UserPlus, Megaphone, Wallet];
const REASON_ICONS = [Banknote, BarChart3, Wallet, Target, Users];

const fill = (s: string, v: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? String(v[k]) : m));

/** The numbers the text refers to, written the language's way. */
export function affiliateVars(locale: Locale): Record<string, string | number> {
  const [minCurrency, minAmount] = minimumPayout.split(" ");
  return {
    c: commission,
    pro: affiliatePrice(pro.price, locale),
    proM: affiliatePrice(Math.round(pro.price * commission) / 100, locale),
    proY: affiliatePrice(Math.round(pro.price * commission * 12) / 100, locale),
    day: payoutDay,
    methods: payoutMethods,
    min:
      locale === "en"
        ? minimumPayout
        : formatMoney(Number(minAmount), locale, { currency: minCurrency, whole: true }),
    n: FREE_INVOICES,
  };
}
const vars = affiliateVars;

/** Title and description with the numbers filled in. */
export const affiliateMeta = (locale: Locale) => {
  const m = AFFILIATE_TEXT[locale]!.meta;
  return { title: fill(m.title, vars(locale)), description: fill(m.description, vars(locale)) };
};

function SignupButton({ label, size = "lg" }: { label: string; size?: "md" | "lg" }) {
  return (
    <a
      href={AFFILIATE_SIGNUP_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-track="cta_click"
      data-track-section="affiliate"
      className={buttonClass({ size })}
    >
      {label}
    </a>
  );
}

/**
 * Affiliate program (P6, ROADMAP chunk 24c) in every language it's written in. Text:
 * lib/i18n/pages/affiliate/{locale}.ts; prices from content/pricing.json, payouts from
 * components/affiliate/config.ts.
 */
export function AffiliatePage({ locale }: { locale: Locale }) {
  const t = AFFILIATE_TEXT[locale]!;
  const f = (s: string) => fill(s, vars(locale));
  const faqs = t.faqs.map((q) => ({ question: f(q.question), answer: f(q.answer) }));
  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <PageHeader
        locale={locale}
        crumbs={[{ name: t.home, href: ROUTES.home[locale] ?? "/" }, { name: t.crumb }]}
        eyebrow={t.eyebrow}
        title={t.title}
        subtitle={f(t.subtitle)}
        actions={
          <>
            <SignupButton label={t.cta} />
            <p className="text-small text-subtle w-full">{t.ctaNote}</p>
          </>
        }
        aside={<AffiliateCalculator t={t.calc} locale={locale} />}
      />

      <Section tone="tint" className="py-12!">
        <Container>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {t.highlights.map((h, i) => {
              const Icon = HIGHLIGHT_ICONS[i]!;
              return (
                <li
                  key={h.title}
                  className="bg-surface ring-line rounded-2xl p-5 text-center ring-1"
                >
                  <Icon aria-hidden className="text-brand-600 mx-auto size-6" strokeWidth={1.75} />
                  <p className="text-ink mt-3 font-bold">{h.title}</p>
                  <p className="text-small text-muted">{f(h.text)}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section aria-labelledby="how-title">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>{t.howEyebrow}</Eyebrow>
            <Heading id="how-title">{t.howTitle}</Heading>
          </div>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {t.steps.map((s, i) => {
              const Icon = STEP_ICONS[i]!;
              return (
                <li
                  key={s.title}
                  className="bg-surface ring-line shadow-soft rounded-2xl p-7 ring-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-brand-50 text-brand-700 grid size-11 place-items-center rounded-xl">
                      <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                    </span>
                    <span className="text-small text-subtle font-bold tabular-nums">
                      {fill(t.step, { i: i + 1 })}
                    </span>
                  </div>
                  <h3 className="font-heading text-h4 text-ink mt-5">{s.title}</h3>
                  <p className="text-muted mt-2">{f(s.text)}</p>
                </li>
              );
            })}
          </ol>
        </Container>
      </Section>

      <Section tone="tint" aria-labelledby="why-title">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>{t.whyEyebrow}</Eyebrow>
            <Heading id="why-title">{t.whyTitle}</Heading>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.reasons.map((r, i) => {
              const Icon = REASON_ICONS[i]!;
              return (
                <li key={r.title} className="bg-surface ring-line rounded-2xl p-6 ring-1">
                  <Icon aria-hidden className="text-brand-600 size-6" strokeWidth={1.75} />
                  <h3 className="text-ink mt-4 font-bold">{f(r.title)}</h3>
                  <p className="text-small text-muted mt-1.5 leading-relaxed">{f(r.text)}</p>
                </li>
              );
            })}
          </ul>
          <div className="mx-auto mt-16 max-w-3xl text-center">
            <h3 className="font-heading text-h3 text-ink">{t.perfectTitle}</h3>
            <Text muted className="mt-2">
              {t.perfectText}
            </Text>
            <ul className="mt-6 flex flex-wrap justify-center gap-2">
              {t.audiences.map((a) => (
                <li
                  key={a}
                  className="bg-surface ring-line text-small text-ink rounded-full px-4 py-1.5 font-medium ring-1"
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="faq-title">
        <Container narrow>
          <div className="mb-10 text-center">
            <Eyebrow>{t.faqEyebrow}</Eyebrow>
            <Heading id="faq-title">{t.faqTitle}</Heading>
          </div>
          <Accordion items={faqs} />
          <div className="mt-10 flex justify-center">
            <SignupButton label={t.cta} size="md" />
          </div>
        </Container>
      </Section>

      <ClosingCta
        locale={locale}
        title={t.closingTitle}
        gradient={t.closingGradient}
        text={f(t.closingText)}
        campaign={locale === "en" ? "affiliate-footer" : `affiliate-footer-${locale}`}
        action={<SignupButton label={t.cta} />}
      />
    </>
  );
}
