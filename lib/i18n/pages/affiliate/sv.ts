import type { AffiliateDict } from "./en";

/** The affiliate page (P6) in Swedish, du. Same facts as en.ts; sign-up on GoMarketMe is in English, said plainly. */
export const sv: AffiliateDict = {
  meta: {
    title: "Affiliateprogram: {c} % återkommande provision | Invoicor",
    description:
      "Tipsa om Invoicor, fakturaappen för iPhone, och få {c} % av varje abonnemang, varje månad, så länge kunden stannar. Gratis och godkänt direkt.",
  },
  home: "Start",
  crumb: "Affiliateprogram",
  eyebrow: "Affiliateprogram",
  title: "Din publik skickar fakturor. Tjäna när de prenumererar.",
  subtitle:
    "Tipsa frilansare, hantverkare och småföretag om Invoicor. Du får {c} % av varje abonnemang, varje månad, så länge de stannar.",
  cta: "Bli affiliate",
  ctaNote:
    "Gratis, godkänt direkt, klart på en minut. Anmälan och panelen sköts via vår plattform GoMarketMe, på engelska.",
  highlights: [
    {
      title: "Tjäna medan du sover",
      text: "Provisionen rullar dygnet runt",
    },
    {
      title: "Betalt varje månad",
      text: "Inte en engångssumma",
    },
    {
      title: "Inget tak",
      text: "1 eller 1 000 värvningar",
    },
    {
      title: "Lätt att tipsa om",
      text: "{n} gratis fakturor, utan abonnemang",
    },
  ],
  howEyebrow: "Så funkar det",
  howTitle: "Tre steg. Sedan sköter det sig självt.",
  step: "Steg {i}",
  steps: [
    {
      title: "Anmäl dig gratis",
      text: "Skapa ditt affiliatekonto på en minut. Ingen väntan: din spårningslänk är klar direkt.",
    },
    {
      title: "Dela med din publik",
      text: "Blogginlägg, YouTube-video, nyhetsbrev, inlägg i sociala medier: länken funkar överallt.",
    },
    {
      title: "Få betalt varje månad",
      text: "När någon tecknar abonnemang via din länk får du {c} % av deras plan, varje månad de stannar.",
    },
  ],
  whyEyebrow: "Varför tipsa om Invoicor",
  whyTitle: "De flesta program betalar en gång. Vi betalar varje månad.",
  reasons: [
    {
      title: "{c} % återkommande, livet ut",
      text: "En enda Pro-kund för {pro} i månaden ger dig {proM} varje månad: {proY} om året från en värvning.",
    },
    {
      title: "Panel i realtid",
      text: "Följ klick, anmälningar och intäkter live och se vilket innehåll som fungerar.",
    },
    {
      title: "Utbetalning varje månad",
      text: "Den {day}:e varje månad via PayPal eller Wise. Minst {min}.",
    },
    {
      title: "Lätt att tipsa om",
      text: "{n} gratis fakturor, utan vattenstämpel, utan abonnemang. Din publik testar utan risk, och du tjänar när de uppgraderar.",
    },
    {
      title: "En enorm publik",
      text: "Varje frilansare, hantverkare och småföretagare skickar fakturor, varje månad.",
    },
  ],
  perfectTitle: "Passar för",
  perfectText: "Skickar din publik fakturor passar Invoicor.",
  audiences: [
    "YouTubers för frilansare",
    "Företagarbloggar",
    "Sidoprojekt-kreatörer",
    "Bokföringskreatörer",
    "Coacher",
    "Poddar för småföretag",
    "Ekonomikreatörer",
    "Hantverkarcommunities",
    "Digitala nomader",
    "Webbdesigners",
    "Virtuella assistenter",
    "Redovisningskonsulter",
  ],
  faqEyebrow: "Vanliga frågor",
  faqTitle: "Vanliga frågor",
  faqs: [
    {
      question: "Vad betyder återkommande provision?",
      answer:
        "Du får betalt varje månad som din värvning har kvar abonnemanget. En Pro-användare ({pro} i månaden) ger dig {proM} i månaden; efter 12 månader har det blivit {proY}. Och det fortsätter så länge de stannar.",
    },
    {
      question: "Hur räknas provisionen ut?",
      answer:
        "Du får {c} % av abonnemangspriset i App Store, utan skatter. Priserna ovan är i amerikanska dollar; App Store visar din publik priset i kronor, och provisionen följer det som faktiskt betalas. Apple tar betalt, vi kopplar köpet till dig.",
    },
    {
      question: "Hur och när får jag betalt?",
      answer:
        "Den {day}:e varje månad via PayPal eller Wise. Minsta utbetalning är {min}; lägre saldo flyttas till nästa månad.",
    },
    {
      question: "Vad händer om någon säger upp eller får pengarna tillbaka?",
      answer:
        "Säger en kund upp abonnemanget slutar din provision från den dagen. En återbetalning stryker provisionen för den perioden. Du tjänar bara på aktiva, betalande abonnenter.",
    },
    {
      question: "Får jag köra betalda annonser?",
      answer:
        "Ja, alla kanaler går bra. Den enda regeln: buda inte på ”Invoicor” som sökord i sökannonser (Google, Bing, Apple Search Ads).",
    },
    {
      question: "Är anmälan på svenska?",
      answer:
        "Nej. Programmet går via GoMarketMe, en affiliateplattform för appar, på engelska. Appen gör fakturor på svenska och 10 andra språk; gränssnittet är på engelska.",
    },
    {
      question: "Måste jag skatta för provisionen?",
      answer:
        "Oftast ja: det är inkomst. Hur du redovisar den beror på din situation (enskild firma eller hobby); fråga din redovisningskonsult om du är osäker.",
    },
  ],
  closingTitle: "Din publik fakturerar varje vecka.",
  closingGradient: "Tjäna på det.",
  closingText:
    "Gå med i Invoicors affiliateprogram: {c} % återkommande, inget tak, inget slutdatum.",
  calc: {
    label: "Din provisionsöversikt",
    planLegend: "Plan de tecknar",
    perMonth: "/mån",
    subscribers: "Betalande abonnenter du värvar",
    ofPlan: "{c} % av {plan}",
    perSubscriber: "{price}/mån per abonnent",
    times: "× {k} abonnenter",
    timesDetail: "Varje månad de stannar",
    perYear: "Per år",
    total: "Du tjänar per månad",
    note: "Provisionen är {c} % av abonnemangspriset utan skatter. Exempel med dollarpriserna; App Store visar priset i din valuta och de faktiska beloppen kan skilja sig.",
  },
};
