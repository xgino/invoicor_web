import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { buttonClass } from "@/components/ui/Button";
import { RelatedLinks } from "@/components/ui/content";
import { absoluteUrl, SITE_URL } from "@/lib/config";
import { type GuideEntry, getTemplate } from "@/lib/content";
import { TOOLS } from "@/lib/tools/registry";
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
 */
export function GuideView({ d, updated }: { d: GuideEntry; updated: string }) {
  const path = `/guides/${d.slug}`;
  const toc = [
    ...d.sections.map((s) => ({ id: s.id, label: s.heading })),
    ...(d.example ? [{ id: "example", label: d.example.title }] : []),
    ...(d.mistakes.length ? [{ id: "mistakes", label: "Mistakes to avoid" }] : []),
    ...(d.faqs.length ? [{ id: "faqs", label: "FAQ" }] : []),
  ];
  const templateLinks = d.templates.flatMap((slug) => {
    const t = getTemplate(slug);
    return t ? [{ title: `${t.niche} invoice template`, href: `/templates/${t.slug}` }] : [];
  });
  const toolLinks = d.tools.flatMap((href) => {
    const t = TOOLS.find((x) => x.href === href);
    return t ? [{ title: t.name, href: t.href }] : [];
  });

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
        crumbs={[{ name: "Home", href: "/" }, { name: "Guides", href: "/guides" }, { name: d.h1 }]}
        eyebrow="Guide"
        title={d.h1}
        subtitle={d.subtitle}
        updated={updated}
        actions={
          <Link href="/free-invoice-generator" className={buttonClass({ size: "lg" })}>
            Make an invoice free
          </Link>
        }
      />
      <ArticleLayout toc={toc}>
        <div className="pb-12">
          <Callout tone="info" title="The short answer">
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
          <Block id="mistakes" title="Mistakes to avoid">
            <NoteList items={d.mistakes} />
          </Block>
        )}
        <FaqBlock title="Frequently asked questions" faqs={d.faqs} />
        <div className="space-y-10 py-10">
          <RelatedLinks title="Make one now" links={d.links} />
          <RelatedLinks title="Templates for this" links={templateLinks} />
          <RelatedLinks title="Free tools" links={toolLinks} />
          <RelatedLinks
            title="More guides"
            links={d.related.map((r) => ({ title: r.name, href: `/guides/${r.slug}` }))}
          />
        </div>
      </ArticleLayout>
      <ClosingCta
        title="Make your next invoice"
        gradient="in seconds."
        text="Saved clients and products, automatic totals and a clean PDF you send from your iPhone."
        campaign={`guide-${d.slug}`}
      />
    </>
  );
}
