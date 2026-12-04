import Link from "next/link";
import { B, LEGAL_LINK, LegalPage, P, S } from "@/components/sections/content/legal";
import { COMPANY, CONTACT_EMAIL } from "@/lib/config";
import { IMPRESSUM as t } from "@/lib/i18n/pages/impressum";
import { ROUTES } from "@/lib/i18n/routes";

/**
 * The German Impressum (ROADMAP H7). Every detail comes from COMPANY (lib/config.ts); the route
 * only exists once impressumReady() is true, so the required lines are never empty here.
 */
export function ImpressumPage() {
  const form = COMPANY.legalForm || "eenmanszaak";
  const address = (
    <>
      {COMPANY.street}
      <br />
      {COMPANY.postcode} {COMPANY.city}
      <br />
      {t.country}
    </>
  );
  const sections = [
    {
      title: t.provider,
      body: (
        <>
          <P>{t.providerLead}</P>
          <P>
            <B>{COMPANY.legalName}</B>
            <br />
            {t.forms[form]}
            <br />
            {t.personLabel[form]}: {COMPANY.person}
          </P>
          <P>{address}</P>
        </>
      ),
    },
    {
      title: t.contact,
      body: (
        <P>
          {t.email}:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className={LEGAL_LINK}>
            {CONTACT_EMAIL}
          </a>
          {COMPANY.phone && (
            <>
              <br />
              {t.phone}:{" "}
              <a href={`tel:${COMPANY.phone.replace(/[^\d+]/g, "")}`} className={LEGAL_LINK}>
                {COMPANY.phone}
              </a>
            </>
          )}
        </P>
      ),
    },
    {
      title: t.register,
      body: (
        <>
          <P>{t.registerText}</P>
          <P>
            {t.kvk}: {COMPANY.kvk}
          </P>
        </>
      ),
    },
    ...(COMPANY.vat
      ? [
          {
            title: t.vat,
            body: (
              <P>
                {t.vatLabel}: {COMPANY.vat}
              </P>
            ),
          },
        ]
      : []),
    {
      title: t.responsible,
      body: (
        <>
          <P>{t.responsibleLead}</P>
          <P>
            {COMPANY.person}
            <br />
            {address}
          </P>
        </>
      ),
    },
    { title: t.scope, body: <P>{t.scopeText}</P> },
    {
      title: t.legal,
      body: (
        <P>
          {t.legalBefore}{" "}
          <Link href="/privacy" hrefLang="en" className={LEGAL_LINK}>
            {t.privacy}
          </Link>{" "}
          {t.legalAnd}{" "}
          <Link href="/terms" hrefLang="en" className={LEGAL_LINK}>
            {t.terms}
          </Link>{" "}
          {t.legalAfter}
        </P>
      ),
    },
  ];
  return (
    <LegalPage
      eyebrow={t.eyebrow}
      title={t.title}
      home={{ name: t.home, href: ROUTES.home.de ?? "/de" }}
      intro={t.intro.replace("{date}", t.updated)}
    >
      {sections.map((x, i) => (
        <S key={x.title} n={String(i + 1)} t={x.title}>
          {x.body}
        </S>
      ))}
    </LegalPage>
  );
}
