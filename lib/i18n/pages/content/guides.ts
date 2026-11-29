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

/** French, for France, in "vous". */
const guideTextFr: GuideText = {
  hubName: "Guides",
  footer: "Guides de facturation",
  eyebrow: "Guide",
  hub: {
    meta: {
      title: "Guides de facturation : faire, envoyer et suivre ses factures | Invoicor",
      description:
        "Des réponses claires sur la facture : quoi y mettre, comment l'envoyer, les délais de paiement, facture, reçu et devis comparés, et le suivi des factures.",
    },
    title: "La facturation, expliquée simplement.",
    subtitle:
      "Des réponses courtes et honnêtes aux questions que se posent les indépendants et les petites entreprises sur la facture : quoi y mettre, comment l'envoyer et comment être payé.",
    explainerTitle: "Du devis au paiement",
    explainer: [
      "Une facture est une étape d'une chaîne courte : vous convenez du travail et du prix, vous le réalisez, vous envoyez la facture avec une échéance claire et vous relancez si le paiement tarde. Chaque guide traite une étape, avec un exemple chiffré et les erreurs qui retardent le paiement.",
      "Quand une règle vient du Code de commerce ou du Code général des impôts, le guide le dit et renvoie à la page qui la détaille. Chaque guide propose aussi les modèles et les outils gratuits qui vont avec.",
    ],
    cta: "Lire le guide",
  },
  shortAnswer: "La réponse courte",
  mistakes: "Les erreurs à éviter",
  faqToc: "FAQ",
  faqTitle: "Questions fréquentes",
  makeOneNow: "À vous de jouer",
  templates: "Modèles utiles",
  tools: "Outils gratuits",
  more: "Autres guides",
  makeFree: "Créer une facture gratuitement",
  closing: {
    title: "Votre prochaine facture",
    gradient: "en quelques secondes.",
    text: "Clients et prestations enregistrés, totaux calculés et un PDF soigné que vous envoyez depuis votre iPhone.",
  },
};

/** Spanish, for Spain, in "tú". */
const guideTextEs: GuideText = {
  hubName: "Guías",
  footer: "Guías de facturación",
  eyebrow: "Guía",
  hub: {
    meta: {
      title: "Guías de facturación: hacer, enviar y cobrar facturas | Invoicor",
      description:
        "Respuestas claras sobre facturas: qué deben llevar, cómo enviarlas, plazos de pago, factura, recibo y presupuesto comparados y el control de las facturas.",
    },
    title: "La facturación, explicada sin rodeos.",
    subtitle:
      "Respuestas breves y honestas a las preguntas que se hacen autónomos y pequeñas empresas sobre las facturas: qué deben llevar, cómo enviarlas y cómo cobrarlas.",
    explainerTitle: "Del presupuesto al cobro",
    explainer: [
      "Una factura es un paso de una cadena corta: acuerdas el trabajo y el precio, lo haces, envías la factura con un vencimiento claro y reclamas si no te pagan a tiempo. Cada guía trata un paso, con un ejemplo con cifras y los errores que retrasan el cobro.",
      "Cuando una norma viene del Reglamento de facturación o de la Ley 3/2004, la guía lo dice y enlaza la página que la explica. Cada guía incluye además las plantillas y herramientas gratuitas que la acompañan.",
    ],
    cta: "Leer la guía",
  },
  shortAnswer: "La respuesta corta",
  mistakes: "Errores que conviene evitar",
  faqToc: "Preguntas",
  faqTitle: "Preguntas frecuentes",
  makeOneNow: "Hazla ahora",
  templates: "Plantillas para esto",
  tools: "Herramientas gratis",
  more: "Más guías",
  makeFree: "Crear una factura gratis",
  closing: {
    title: "Tu próxima factura",
    gradient: "en segundos.",
    text: "Clientes y servicios guardados, totales automáticos y un PDF limpio que envías desde tu iPhone.",
  },
};

/** Dutch, for the Netherlands, in "je". */
const guideTextNl: GuideText = {
  hubName: "Gidsen",
  footer: "Gidsen over factureren",
  eyebrow: "Gids",
  hub: {
    meta: {
      title: "Gidsen over factureren: maken, versturen en betaald worden | Invoicor",
      description:
        "Heldere antwoorden over facturen: wat erop moet, hoe je ze verstuurt, betalingstermijnen, factuur, kwitantie en offerte, en je facturen bijhouden.",
    },
    title: "Factureren, helder uitgelegd.",
    subtitle:
      "Korte, eerlijke antwoorden op de vragen die zzp'ers en kleine bedrijven over facturen hebben: wat erop moet, hoe je ze verstuurt en hoe je betaald wordt.",
    explainerTitle: "Van offerte tot betaling",
    explainer: [
      "Een factuur is één stap in een korte keten: je spreekt werk en prijs af, doet de klus, stuurt de factuur met een duidelijke vervaldatum en herinnert als er niet op tijd betaald wordt. Elke gids behandelt één stap, met een voorbeeld en de fouten die een betaling vertragen.",
      "Komt een regel van de Belastingdienst of uit het Burgerlijk Wetboek, dan zegt de gids dat en linkt hij naar de pagina met de details. Bij elke gids horen de templates en gratis tools die erbij passen.",
    ],
    cta: "Lees de gids",
  },
  shortAnswer: "Het korte antwoord",
  mistakes: "Fouten om te vermijden",
  faqToc: "Vragen",
  faqTitle: "Veelgestelde vragen",
  makeOneNow: "Zelf aan de slag",
  templates: "Templates hierbij",
  tools: "Gratis tools",
  more: "Meer gidsen",
  makeFree: "Gratis een factuur maken",
  closing: {
    title: "Je volgende factuur",
    gradient: "in seconden.",
    text: "Klanten en producten opgeslagen, totalen automatisch en een nette pdf die je vanaf je iPhone verstuurt.",
  },
};

/** Swedish, for Sweden, in "du". */
const guideTextSv: GuideText = {
  hubName: "Guider",
  footer: "Guider om fakturering",
  eyebrow: "Guide",
  hub: {
    meta: {
      title: "Guider om fakturering: skriva, skicka och få betalt | Invoicor",
      description:
        "Tydliga svar om fakturor: vad som ska stå på dem, hur du skickar dem, betalningsvillkor, faktura, kvitto och offert jämförda och koll på obetalda fakturor.",
    },
    title: "Fakturering, enkelt förklarat.",
    subtitle:
      "Korta, ärliga svar på frågorna som frilansare och småföretag har om fakturor: vad som ska stå på dem, hur du skickar dem och hur du får betalt.",
    explainerTitle: "Från offert till betalning",
    explainer: [
      "En faktura är ett steg i en kort kedja: ni kommer överens om jobb och pris, du gör jobbet, skickar fakturan med tydligt förfallodatum och påminner om betalningen dröjer. Varje guide handlar om ett steg, med ett räknat exempel och misstagen som försenar betalningen.",
      "När en regel kommer från momslagen, räntelagen eller avtalslagen säger guiden det och länkar till sidan med detaljerna. Till varje guide hör mallar och gratis verktyg som passar.",
    ],
    cta: "Läs guiden",
  },
  shortAnswer: "Det korta svaret",
  mistakes: "Misstag att undvika",
  faqToc: "Frågor",
  faqTitle: "Vanliga frågor",
  makeOneNow: "Gör en nu",
  templates: "Mallar till detta",
  tools: "Gratis verktyg",
  more: "Fler guider",
  makeFree: "Skapa en faktura gratis",
  closing: {
    title: "Din nästa faktura",
    gradient: "på några sekunder.",
    text: "Sparade kunder och artiklar, automatiska summor och en snygg PDF som du skickar från din iPhone.",
  },
};

/** Danish, for Denmark, in "du". */
const guideTextDa: GuideText = {
  hubName: "Guides",
  footer: "Guides om fakturering",
  eyebrow: "Guide",
  hub: {
    meta: {
      title: "Guides om fakturering: lav, send og få betaling | Invoicor",
      description:
        "Klare svar om fakturaer: hvad der skal stå på dem, hvordan du sender dem, betalingsbetingelser, faktura, kvittering og tilbud og styr på ubetalte.",
    },
    title: "Fakturering, forklaret enkelt.",
    subtitle:
      "Korte, ærlige svar på de spørgsmål, freelancere og små virksomheder har om fakturaer: hvad der skal stå på dem, hvordan du sender dem, og hvordan du får betaling.",
    explainerTitle: "Fra tilbud til betaling",
    explainer: [
      "En faktura er et led i en kort kæde: I aftaler opgave og pris, du udfører den, sender fakturaen med en tydelig forfaldsdato og rykker, hvis betalingen udebliver. Hver guide handler om ét led, med et regnet eksempel og de fejl, der forsinker betalingen.",
      "Når en regel kommer fra momsreglerne, renteloven eller aftaleloven, siger guiden det og linker til siden med detaljerne. Til hver guide hører de skabeloner og gratis værktøjer, der passer.",
    ],
    cta: "Læs guiden",
  },
  shortAnswer: "Det korte svar",
  mistakes: "Fejl, du bør undgå",
  faqToc: "Spørgsmål",
  faqTitle: "Ofte stillede spørgsmål",
  makeOneNow: "Lav en nu",
  templates: "Skabeloner til det",
  tools: "Gratis værktøjer",
  more: "Flere guides",
  makeFree: "Lav en faktura gratis",
  closing: {
    title: "Din næste faktura",
    gradient: "på få sekunder.",
    text: "Gemte kunder og varer, automatiske beløb og en flot PDF, som du sender fra din iPhone.",
  },
};

/** Norwegian (bokmål), for Norway, in "du". */
const guideTextNb: GuideText = {
  hubName: "Guider",
  footer: "Guider om fakturering",
  eyebrow: "Guide",
  hub: {
    meta: {
      title: "Guider om fakturering: lag, send og få betalt | Invoicor",
      description:
        "Klare svar om fakturaer: hva som skal stå på dem, hvordan du sender dem, betalingsfrist, faktura, kvittering og tilbud, og hva EHF fra 2027 betyr.",
    },
    title: "Fakturering, forklart enkelt.",
    subtitle:
      "Korte, ærlige svar på spørsmålene små bedrifter og enkeltpersonforetak har om fakturaer: hva som skal stå på dem, hvordan du sender dem og hvordan du får betalt.",
    explainerTitle: "Fra tilbud til betaling",
    explainer: [
      "En faktura er ett ledd i en kort kjede: dere avtaler jobb og pris, du gjør jobben, sender fakturaen med tydelig forfallsdato og purrer hvis betalingen uteblir. Hver guide handler om ett ledd, med et regnet eksempel og feilene som forsinker betalingen.",
      "Når en regel kommer fra bokføringsforskriften, avtaleloven eller håndverkertjenesteloven, sier guiden det og lenker til siden med detaljene. Fra 1. januar 2027 må fakturaer til bedrifter i ELMA være EHF, og guidene sier tydelig når en PDF fortsatt holder.",
    ],
    cta: "Les guiden",
  },
  shortAnswer: "Det korte svaret",
  mistakes: "Feil du bør unngå",
  faqToc: "Spørsmål",
  faqTitle: "Vanlige spørsmål",
  makeOneNow: "Lag en nå",
  templates: "Maler til dette",
  tools: "Gratis verktøy",
  more: "Flere guider",
  makeFree: "Lag faktura gratis",
  closing: {
    title: "Din neste faktura",
    gradient: "på sekunder.",
    text: "Lagrede kunder og varer, automatiske summer og en pen PDF du sender fra iPhonen, til privatkunder og alle som ikke krever EHF.",
  },
};

/** Filled per language as its guides are written. */
export const GUIDE_TEXT: Partial<Record<Locale, GuideText>> = {
  en: guideTextEn,
  de: guideTextDe,
  fr: guideTextFr,
  es: guideTextEs,
  nl: guideTextNl,
  sv: guideTextSv,
  da: guideTextDa,
  nb: guideTextNb,
};
