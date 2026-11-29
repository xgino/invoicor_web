import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { buttonClass } from "@/components/ui/Button";
import { RelatedLinks } from "@/components/ui/content";
import { absoluteUrl, SITE_URL } from "@/lib/config";
import { type GuideEntry, getTemplate } from "@/lib/content";
import { guideHubPath, guidePath } from "@/lib/content-guides";
import { contentPath, getLocalTemplate } from "@/lib/content-i18n";
import type { Locale } from "@/lib/i18n/config";
import { GUIDE_TEXT, guideTextEn } from "@/lib/i18n/pages/content/guides";
import { CONTENT_TEXT } from "@/lib/i18n/pages/content";
import { ROUTES } from "@/lib/i18n/routes";
import { toolsFor } from "@/lib/tools/registry";
import {
  ArticleLayout,
  Block,
  Callout,
  ClosingCta,
  FaqBlock,
  NoteList,
  PageHeader,
  PointList,
} from "./blocks";

/**
 * A guide page (/guides/{slug}, category GU, task S7; blueprint in seo/RULES.md §5): the question
 * as the H1, the short answer first, then the sections, a worked example, mistakes, FAQ and the
 * templates and tools it relates to. JSON-LD: Article, BreadcrumbList (in the header), FAQPage.
 * In another language (content/{locale}/guides.json) the labels come from GUIDE_TEXT and the
 * template, tool and guide links point to that language's pages.
 */
export function GuideView({
  d,
  updated,
  locale = "en",
}: {
  d: GuideEntry;
  updated: string;
  locale?: Locale;
}) {
  const t = GUIDE_TEXT[locale] ?? guideTextEn;
  const path = guidePath(locale, d.slug);
  const toc = [
    ...d.sections.map((s) => ({ id: s.id, label: s.heading })),
    ...(d.example ? [{ id: "example", label: d.example.title }] : []),
    ...(d.mistakes.length ? [{ id: "mistakes", label: t.mistakes }] : []),
    ...(d.faqs.length ? [{ id: "faqs", label: t.faqToc }] : []),
  ];
  const templateLinks = d.templates.flatMap((slug) => {
    if (locale === "en") {
      const x = getTemplate(slug);
      return x ? [{ title: `${x.niche} invoice template`, href: `/templates/${x.slug}` }] : [];
    }
    const x = getLocalTemplate(locale, slug);
    return x ? [{ title: x.h1, href: contentPath("templates", locale, x.slug) }] : [];
  });
  const toolLinks = d.tools.flatMap((href) => {
    const x = toolsFor(locale).find((y) => y.href === href);
    return x ? [{ title: x.name, href: x.href }] : [];
  });
  const home = locale === "en" ? "Home" : CONTENT_TEXT[locale].home;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: d.h1,
          description: d.meta_description,
          url: absoluteUrl(path),
          mainEntityOfPage: absoluteUrl(path),
          dateModified: updated,
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <PageHeader
        crumbs={[
          { name: home, href: ROUTES.home[locale] ?? "/" },
          { name: t.hubName, href: guideHubPath(locale) ?? "/guides" },
          { name: d.h1 },
        ]}
        eyebrow={t.eyebrow}
        title={d.h1}
        subtitle={d.subtitle}
        updated={updated}
        actions={
          <Link
            href={ROUTES.generator[locale] ?? "/free-invoice-generator"}
            className={buttonClass({ size: "lg" })}
          >
            {t.makeFree}
          </Link>
        }
      />
      <ArticleLayout toc={toc}>
        <div className="pb-12">
          <Callout tone="info" title={t.shortAnswer}>
            {d.answer}
          </Callout>
        </div>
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
        {d.example && (
          <Block id="example" title={d.example.title} intro={d.example.intro}>
            <pre className="bg-tint ring-line text-ink rounded-2xl p-6 font-sans text-[0.9375rem] leading-relaxed whitespace-pre-wrap ring-1">
              {d.example.body}
            </pre>
          </Block>
        )}
        {d.mistakes.length > 0 && (
          <Block id="mistakes" title={t.mistakes}>
            <NoteList items={d.mistakes} />
          </Block>
        )}
        <FaqBlock title={t.faqTitle} faqs={d.faqs} />
        <div className="space-y-10 py-10">
          <RelatedLinks title={t.makeOneNow} links={d.links} />
          <RelatedLinks title={t.templates} links={templateLinks} />
          <RelatedLinks title={t.tools} links={toolLinks} />
          <RelatedLinks
            title={t.more}
            links={d.related.map((r) => ({ title: r.name, href: guidePath(locale, r.slug) }))}
          />
        </div>
      </ArticleLayout>
      <ClosingCta
        locale={locale}
        title={t.closing.title}
        gradient={t.closing.gradient}
        text={t.closing.text}
        campaign={`guide-${d.slug}`}
      />
    </>
  );
}
