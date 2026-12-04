/**
 * The German Impressum (/de/impressum, ROADMAP H7). German only: it is a German requirement
 * (§ 5 Digitale-Dienste-Gesetz, which replaced § 5 TMG on 14 May 2024; § 18 Abs. 2 MStV for the
 * editorial pages). The details themselves come from COMPANY in lib/config.ts, never from here.
 * {date} = the "Stand" date below.
 */
export const IMPRESSUM = {
  /** Change when the text or the company details change. */
  updated: "30. November 2026",
  meta: {
    title: "Impressum | Invoicor",
    description:
      "Impressum von Invoicor: Anbieter, Anschrift, Kontakt, Eintrag bei der niederländischen Handelskammer (KvK) und USt-IdNr. nach § 5 DDG.",
  },
  home: "Startseite",
  eyebrow: "Rechtliches",
  title: "Impressum",
  intro: "Stand: {date} · Invoicor · betrieben aus den Niederlanden",
  provider: "Anbieter",
  providerLead: "Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG):",
  forms: {
    eenmanszaak: "Einzelunternehmen nach niederländischem Recht (eenmanszaak)",
    bv: "Gesellschaft mit beschränkter Haftung nach niederländischem Recht (besloten vennootschap, B.V.)",
  },
  personLabel: {
    eenmanszaak: "Inhaber",
    bv: "Vertretungsberechtigt",
  },
  country: "Niederlande",
  contact: "Kontakt",
  email: "E-Mail",
  phone: "Telefon",
  register: "Registereintrag",
  registerText:
    "Eingetragen im Handelsregister der niederländischen Handelskammer (Kamer van Koophandel, KvK).",
  kvk: "KvK-Nummer",
  vat: "Umsatzsteuer",
  vatLabel: "Umsatzsteuer-Identifikationsnummer (btw-id)",
  responsible: "Verantwortlich für den Inhalt",
  responsibleLead: "Verantwortlich nach § 18 Abs. 2 Medienstaatsvertrag (MStV):",
  scope: "Geltungsbereich",
  scopeText:
    "Dieses Impressum gilt für invoicor.com in allen Sprachen und für die Invoicor-App für iPhone.",
  legal: "Datenschutz und Nutzungsbedingungen",
  legalBefore: "Unsere",
  privacy: "Datenschutzerklärung",
  legalAnd: "und",
  terms: "Nutzungsbedingungen",
  legalAfter: "gibt es auf Englisch; die englische Fassung ist die verbindliche.",
  footer: "Impressum",
};
