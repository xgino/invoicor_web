import {
  AlarmClock,
  ArrowRight,
  BadgePercent,
  CalendarDays,
  CalendarRange,
  Clock,
  CreditCard,
  FileText,
  HandCoins,
  HardHat,
  Hash,
  Landmark,
  Percent,
  PiggyBank,
  QrCode,
  Receipt,
  ScanLine,
  Tag,
  Timer,
  TrendingUp,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ClosingCta, PageHeader } from "@/components/sections/content/blocks";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { cx } from "@/components/ui/cx";
import { Container, Eyebrow, Heading, Section } from "@/components/ui/layout";
import { fill } from "@/lib/i18n/chrome";
import { LOCALE_INFO, type Locale } from "@/lib/i18n/config";
import { TOOLS_TEXT } from "@/lib/i18n/pages/tools";
import { ROUTES } from "@/lib/i18n/routes";
import { webAppLd } from "@/lib/jsonld";
import { FREE_INVOICES } from "@/lib/pricing";
import { EXTRA_UI } from "@/lib/i18n/pages/tools/extra-ui";
import { TOOL_GROUPS, getLocalTool } from "@/lib/tools/extra";
import { type Tool, type ToolKey, toolsFor } from "@/lib/tools/registry";
import { ExtraCalculator } from "./extra";
import { HoursCalculator, RateCalculator, VatCalculator } from "./Calculators";
import type { CalcLocale } from "./kit";

export const TOOL_ICONS = {
  FileText,
  Percent,
  Clock,
  TrendingUp,
  Landmark,
  AlarmClock,
  CalendarDays,
  Hash,
  BadgePercent,
  Tag,
  PiggyBank,
  HandCoins,
  HardHat,
  Receipt,
  CreditCard,
  Wallet,
  Timer,
  CalendarRange,
  QrCode,
  ScanLine,
} satisfies Record<Tool["icon"], unknown>;

type CalcKey = Exclude<ToolKey, "generator">;

const campaignFor = (name: string, locale: Locale) =>
  locale === "en" ? name : `${name}_${locale}`;

/** The calculator itself, with the page language's text, number format and starting values. */
function Calculator({ tool, locale }: { tool: CalcKey; locale: Locale }) {
  const t = TOOLS_TEXT[locale];
  const l: CalcLocale = {
    intl: LOCALE_INFO[locale].intl,
    currency: locale === "en" ? (tool === "vat" ? "EUR" : "USD") : LOCALE_INFO[locale].currency,
    currencyLabel: t.common.currency,
    generatorHref: ROUTES.generator[locale] ?? "/free-invoice-generator",
  };
  if (tool === "vat")
    return <VatCalculator t={t.vat.ui} l={l} defaultCountry={t.vat.defaultCountry} />;
  if (tool === "hours") return <HoursCalculator t={t.hours.ui} l={l} />;
  return <RateCalculator t={t.rate.ui} l={l} defaults={t.rate.defaults} />;
}

/** The page text a tool page shows around its calculator. */
interface ToolPageText {
  title: string;
  subtitle: string;
  sections: ReadonlyArray<{ title: string; paragraphs: readonly string[] }>;
  faqs: ReadonlyArray<{ question: string; answer: string }>;
  sources?: ReadonlyArray<{ title: string; url: string; checked: string }>;
}

/**
 * The other tools a tool page suggests: its own hub section first, then the generator and the
 * rest, at most `max` (every tool listing all the others would make the pages near-copies).
 */
export function relatedTools(all: Tool[], me: Tool, max = 4): Tool[] {
  const rank = (o: Tool) =>
    o.group === me.group ? 0 : o.key === "generator" ? 1 : !o.group ? 2 : 3;
  return all
    .filter((o) => o.key !== me.key)
    .map((o, i) => ({ o, i }))
    .sort((a, b) => rank(a.o) - rank(b.o) || a.i - b.i)
    .slice(0, max)
    .map(({ o }) => o);
}

/**
 * One free tool page (ROADMAP T1, HL2; the TL tools): the tool first, then how it works in plain
 * words, the sources of any rate or fee, an FAQ (also FAQPage JSON-LD), and related tools.
 */
function ToolFrame({
  locale,
  me,
  page,
  calculator,
  campaign,
}: {
  locale: Locale;
  me: Tool;
  page: ToolPageText;
  calculator: ReactNode;
  campaign: string;
}) {
  const t = TOOLS_TEXT[locale];
  const others = relatedTools(toolsFor(locale), me);
  return (
    <>
      <JsonLd
        data={webAppLd({ name: `Invoicor ${me.name}`, path: me.href, description: me.short })}
      />
      <PageHeader
        crumbs={[
          { name: t.common.home, href: ROUTES.home[locale] ?? "/" },
          { name: t.hub.crumb, href: ROUTES.tools[locale] ?? "/tools" },
          { name: me.name },
        ]}
        eyebrow={t.common.eyebrow}
        title={page.title}
        subtitle={page.subtitle}
      />
      <Container className="-mt-6 pb-16">
        <div className="mx-auto max-w-3xl">{calculator}</div>
      </Container>

      <Section tone="tint" aria-labelledby="how-title">
        <Container narrow>
          <Eyebrow>{t.common.howEyebrow}</Eyebrow>
          <Heading id="how-title">{t.common.howTitle}</Heading>
          <div className="mt-8 space-y-8">
            {page.sections.map((s) => (
              <div key={s.title}>
                <h3 className="font-heading text-h4 text-ink">{s.title}</h3>
                <div className="text-muted mt-2 space-y-3 leading-relaxed">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {page.sources && page.sources.length > 0 && (
            <div className="mt-10">
              <h3 className="font-heading text-h4 text-ink">Sources</h3>
              <ul className="text-small text-muted mt-3 space-y-2">
                {page.sources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      rel="noopener"
                      className="text-brand-700 font-medium underline underline-offset-2"
                    >
                      {src.title}
                    </a>{" "}
                    · checked {src.checked}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </Section>

      <Section aria-labelledby="faq-title">
        <Container narrow>
          <Eyebrow>{t.common.faqEyebrow}</Eyebrow>
          <Heading id="faq-title">{t.common.faqTitle}</Heading>
          <div className="mt-8">
            <Accordion items={[...page.faqs]} structuredData />
          </div>
        </Container>
      </Section>

      <Section tone="tint" aria-labelledby="more-tools">
        <Container>
          <Heading id="more-tools" size="h3">
            {t.common.moreTools}
          </Heading>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => {
              const Icon = TOOL_ICONS[o.icon];
              return (
                <li key={o.href}>
                  <Link
                    href={o.href}
                    className="group bg-surface ring-line hover:ring-brand-200 focus-visible:focus-ring flex h-full flex-col rounded-2xl p-5 ring-1 transition"
                  >
                    <span className="bg-brand-50 text-brand-700 grid size-10 place-items-center rounded-xl">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span className="text-ink mt-4 flex items-center gap-1.5 font-bold">
                      {o.name}
                      <ArrowRight
                        aria-hidden
                        className="size-4 transition group-hover:translate-x-0.5"
                      />
                    </span>
                    <span className="text-small text-muted mt-1">{o.short}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <ClosingCta
        locale={locale}
        title={t.common.closing.title}
        gradient={t.common.closing.gradient}
        text={fill(t.common.closing.text, { n: FREE_INVOICES })}
        campaign={campaignFor(campaign, locale)}
      />
    </>
  );
}

/** A translated tool's page (VAT, hours, hourly rate) in any language. */
export function ToolPage({ tool, locale }: { tool: CalcKey; locale: Locale }) {
  const me = toolsFor(locale).find((x) => x.key === tool)!;
  return (
    <ToolFrame
      locale={locale}
      me={me}
      page={TOOLS_TEXT[locale][tool]}
      calculator={<Calculator tool={tool} locale={locale} />}
      campaign={`tool-${tool}`}
    />
  );
}

/** A TL tool's page in a language (content/tools.json or content/{locale}/tools.json). */
export function ExtraToolPage({ slug, locale = "en" }: { slug: string; locale?: Locale }) {
  const d = getLocalTool(locale, slug);
  if (!d) notFound();
  const me = toolsFor(locale).find((x) => x.key === d.key)!;
  return (
    <ToolFrame
      locale={locale}
      me={me}
      page={{ ...d, title: d.h1 }}
      calculator={<ExtraCalculator tool={d.key} locale={locale} />}
      campaign={`tool-${d.key}`}
    />
  );
}

/** The free tools hub (ROADMAP T1, HL2). */
export function ToolsHub({ locale }: { locale: Locale }) {
  const t = TOOLS_TEXT[locale];
  const all = toolsFor(locale);
  return (
    <>
      <PageHeader
        crumbs={[{ name: t.common.home, href: ROUTES.home[locale] ?? "/" }, { name: t.hub.crumb }]}
        eyebrow={t.hub.eyebrow}
        title={t.hub.title}
        subtitle={t.hub.subtitle}
      />
      <Container className="pb-24">
        {[
          { name: undefined, tools: all.filter((x) => !x.group) },
          ...TOOL_GROUPS.map((g) => ({ name: g, tools: all.filter((x) => x.group === g) })),
        ]
          .filter((g) => g.tools.length > 0)
          .map((g) => (
            <section key={g.name ?? "main"} className={cx(g.name && "mt-14")}>
              {g.name && (
                <Heading size="h3" className="mb-6">
                  {EXTRA_UI[locale]?.groups[g.name] ?? g.name}
                </Heading>
              )}
              <ul className="grid gap-5 md:grid-cols-2">
                {g.tools.map((tool) => {
                  const Icon = TOOL_ICONS[tool.icon];
                  return (
                    <li key={tool.href} className={cx(tool.featured && "md:col-span-2")}>
                      <Link
                        href={tool.href}
                        data-track="tool_open"
                        data-track-tool={tool.key}
                        className={cx(
                          "group ring-line hover:ring-brand-200 focus-visible:focus-ring shadow-soft flex h-full items-start gap-5 rounded-3xl p-7 ring-1 transition",
                          tool.featured ? "bg-brand-50" : "bg-surface",
                        )}
                      >
                        <span
                          className={cx(
                            "grid size-12 shrink-0 place-items-center rounded-2xl",
                            tool.featured
                              ? "bg-brand-gradient shadow-brand text-white"
                              : "bg-brand-50 text-brand-700",
                          )}
                        >
                          <Icon aria-hidden className="size-6" />
                        </span>
                        <span>
                          <span className="font-heading text-h4 text-ink flex items-center gap-2">
                            {tool.name}
                            <ArrowRight
                              aria-hidden
                              className="text-brand-700 size-4 transition group-hover:translate-x-1"
                            />
                          </span>
                          <span className="text-muted mt-1 block">{tool.short}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
      </Container>
      <ClosingCta
        locale={locale}
        title={t.hub.closing.title}
        gradient={fill(t.hub.closing.gradient, { n: FREE_INVOICES })}
        text={t.hub.closing.text}
        campaign={campaignFor("tools-hub", locale)}
      />
    </>
  );
}
