import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { RelatedLinks } from "@/components/ui/content";
import { type CountryEntry, ENGLISH_LABELS, presetHref } from "@/lib/content-countries";
import type { Locale } from "@/lib/i18n/config";
import { CONTENT_TEXT } from "@/lib/i18n/pages/content";
import { ROUTES } from "@/lib/i18n/routes";
import {
  ArticleLayout,
  Block,
  Callout,
  ClosingCta,
  FaqBlock,
  PageHeader,
  PointList,
} from "./blocks";

/**
 * A country page (task S3; seo/RULES.md §5 CT and LO), in English or the page's own language:
 * the short answer, the generator opened with the country's preset, what the invoice must show,
 * the special cases, a sample invoice, FAQ and the dated official sources.
 * JSON-LD: BreadcrumbList (in the header) and FAQPage (with the FAQ).
 */
export function CountryView({
  d,
  locale,
  hub,
  updated,
}: {
  d: CountryEntry;
  locale: Locale;
  /** The hub to list in the breadcrumbs (English: /countries); none for a local page. */
  hub?: { name: string; href: string };
  updated: string;
}) {
  const t = CONTENT_TEXT[locale];
  const l = d.labels ?? ENGLISH_LABELS;
  const generator = ROUTES.generator[locale] ?? "/free-invoice-generator";
  const make = presetHref(generator, d);
  const toc = [
    { id: "checklist", label: l.checklist },
    ...d.sections.map((s) => ({ id: s.id, label: s.heading })),
    ...(d.sample ? [{ id: "sample", label: l.sample }] : []),
    ...(d.faqs.length ? [{ id: "faqs", label: l.faq }] : []),
    { id: "sources", label: l.sources },
  ];

  return (
    <>
      <PageHeader
        crumbs={[
          { name: t.home, href: ROUTES.home[locale] ?? "/" },
          ...(hub ? [hub] : []),
          { name: d.h1 },
        ]}
        eyebrow={l.eyebrow}
        title={d.h1}
        subtitle={d.subtitle}
        updated={updated}
        updatedLabel={t.updated}
        locale={locale}
        actions={
          <Link href={make} className={buttonClass({ size: "lg" })}>
            {l.cta}
          </Link>
        }
      />
      <ArticleLayout toc={toc} tocLabel={t.onThisPage}>
        <div className="space-y-4 pb-12">
          <Callout tone="info" title={l.short}>
            {d.answer}
          </Callout>
          {d.preset && (
            <p className="text-small text-muted">
              {d.preset.label} ·{" "}
              <Link href={make} className="text-brand-700 font-medium underline underline-offset-2">
                {l.cta}
              </Link>
            </p>
          )}
        </div>
        <Block id="checklist" title={l.checklist}>
          <PointList items={d.checklist} />
        </Block>
        {d.sections.map((s) => (
          <Block key={s.id} id={s.id} title={s.heading}>
            <div className="text-muted space-y-4 leading-relaxed">
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            {s.points.length > 0 && (
              <div className="mt-6">
                <PointList items={s.points} />
              </div>
            )}
            {s.table && s.table.length > 1 && (
              <div className="ring-line mt-6 overflow-x-auto rounded-2xl ring-1">
                <table className="w-full text-left text-[0.9375rem]">
                  <thead className="bg-tint text-ink">
                    <tr>
                      {s.table[0]!.map((h) => (
                        <th key={h} scope="col" className="px-4 py-3 font-bold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.slice(1).map((row) => (
                      <tr key={row.join("|")} className="border-line border-t">
                        {row.map((cell, i) => (
                          <td key={i} className="text-muted px-4 py-3 align-top">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Block>
        ))}
        {d.sample && (
          <Block id="sample" title={d.sample.title} intro={d.sample.intro}>
            <pre className="bg-tint ring-line text-ink rounded-2xl p-6 font-sans text-[0.9375rem] leading-relaxed whitespace-pre-wrap ring-1">
              {d.sample.body}
            </pre>
          </Block>
        )}
        <FaqBlock title={l.faq} faqs={d.faqs} />
        <Block id="sources" title={l.sources}>
          <ul className="text-small text-muted space-y-2">
            {d.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  rel="noopener"
                  className="text-brand-700 font-medium underline underline-offset-2"
                >
                  {s.title}
                </a>{" "}
                · {l.checked} {s.checked}
              </li>
            ))}
          </ul>
        </Block>
        <div className="py-10">
          <RelatedLinks title={l.links} links={d.links} />
        </div>
      </ArticleLayout>
      <ClosingCta locale={locale} title={l.cta} text={d.subtitle} campaign={`country-${d.slug}`} />
    </>
  );
}
