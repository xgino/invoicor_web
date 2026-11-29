import type { Locale } from "../../config";

/**
 * The guide pages' and the guides hub's own text (task S7; other languages in batch 5 of
 * seo/LANGUAGE-WORKLIST.csv). The guide itself comes from content/{locale}/guides.json; these are
 * the labels around it. A language needs an entry here before it can have guides
 * (tests/unit/guides.test.ts).
 */
export const guideTextEn = {
  /** Breadcrumb and hub name. */
  hubName: "Guides",
  /** The footer link to the hub. */
  footer: "Invoicing guides",
  eyebrow: "Guide",
  hub: {
    meta: {
      title: "Invoicing Guides: How to Invoice and Get Paid | Invoicor",
      description:
        "Plain answers to invoicing questions: how to write and send an invoice, payment terms, invoices vs receipts and quotes, and what to do when a client doesn't pay.",
    },
    title: "Invoicing, explained plainly.",
    subtitle:
      "Short, honest answers to the questions small businesses ask about invoices: what to put on them, how to send them and how to get paid.",
    explainerTitle: "From quote to payment",
    explainer: [
      "An invoice is one step in a short chain: you agree the work and the price, do the job, send the invoice with clear payment terms, and follow up if it isn't paid on time. Each guide covers one step, with a worked example and the mistakes that slow payment down.",
      "Where a rule depends on your country, the guide says so and links the source. For a ready-made layout, every guide links the templates and free tools that go with it.",
    ],
    cta: "Read the guide",
  },
  shortAnswer: "The short answer",
  mistakes: "Mistakes to avoid",
  faqToc: "FAQ",
  faqTitle: "Frequently asked questions",
  makeOneNow: "Make one now",
  templates: "Templates for this",
  tools: "Free tools",
  more: "More guides",
  /** The button under the H1. */
  makeFree: "Make an invoice free",
  closing: {
    title: "Make your next invoice",
    gradient: "in seconds.",
    text: "Saved clients and products, automatic totals and a clean PDF you send from your iPhone.",
  },
};

export type GuideText = typeof guideTextEn;

/** German, for Germany, in "Sie". */
const guideTextDe: GuideText = {
  hubName: "Ratgeber",
  footer: "Ratgeber zur Rechnung",
  eyebrow: "Ratgeber",
  hub: {
    meta: {
      title: "Ratgeber Rechnung: schreiben, versenden, bezahlt werden | Invoicor",
      description:
        "Klare Antworten rund um die Rechnung: was draufgehört, wie Sie sie versenden, Zahlungsziele, Quittung und Angebot im Vergleich und offene Posten im Blick.",
    },
    title: "Rechnungen, verständlich erklärt.",
    subtitle:
      "Kurze, ehrliche Antworten auf die Fragen, die kleine Betriebe und Selbstständige zur Rechnung haben: was draufgehört, wie Sie sie verschicken und wie Sie bezahlt werden.",
    explainerTitle: "Vom Angebot bis zur Zahlung",
    explainer: [
      "Eine Rechnung ist ein Schritt in einer kurzen Kette: Sie vereinbaren Leistung und Preis, erledigen den Auftrag, schicken die Rechnung mit klarem Zahlungsziel und haken nach, wenn nicht pünktlich gezahlt wird. Jeder Ratgeber behandelt einen Schritt, mit Beispiel und den Fehlern, die eine Zahlung verzögern.",
      "Wo eine Regel aus dem Umsatzsteuergesetz oder dem BGB kommt, nennt der Ratgeber den Paragrafen und verlinkt die Seite mit den Details. Zu jedem Ratgeber gehören passende Vorlagen und kostenlose Rechner.",
    ],
    cta: "Zum Ratgeber",
  },
  shortAnswer: "Die kurze Antwort",
  mistakes: "Typische Fehler",
  faqToc: "FAQ",
  faqTitle: "Häufige Fragen",
  makeOneNow: "Jetzt erstellen",
  templates: "Passende Vorlagen",
  tools: "Kostenlose Rechner",
  more: "Weitere Ratgeber",
  makeFree: "Rechnung kostenlos erstellen",
  closing: {
    title: "Ihre nächste Rechnung",
    gradient: "in Sekunden.",
    text: "Gespeicherte Kunden und Artikel, automatische Summen und ein sauberes PDF, das Sie direkt vom iPhone verschicken.",
  },
};

/** Filled per language as its guides are written. */
export const GUIDE_TEXT: Partial<Record<Locale, GuideText>> = {
  en: guideTextEn,
  de: guideTextDe,
};
