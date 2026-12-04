import type { AffiliateDict } from "./en";

/** The affiliate page (P6) in Danish, du. Same facts as en.ts; sign-up on GoMarketMe is in English, said plainly. */
export const da: AffiliateDict = {
  meta: {
    title: "Affiliateprogram: {c} % løbende provision | Invoicor",
    description:
      "Anbefal Invoicor, faktura-appen til iPhone, og få {c} % af hvert abonnement, hver måned, så længe kunden bliver. Gratis og godkendt med det samme.",
  },
  home: "Forside",
  crumb: "Affiliateprogram",
  eyebrow: "Affiliateprogram",
  title: "Dit publikum sender fakturaer. Tjen, når de abonnerer.",
  subtitle:
    "Anbefal Invoicor til freelancere, håndværkere og små virksomheder. Du får {c} % af hvert abonnement, hver måned, så længe de bliver.",
  cta: "Bliv affiliate",
  ctaNote:
    "Gratis, godkendt med det samme, klar på et minut. Tilmelding og dashboard kører via vores platform GoMarketMe, på engelsk.",
  highlights: [
    {
      title: "Tjen mens du sover",
      text: "Provisionen kører døgnet rundt",
    },
    {
      title: "Betalt hver måned",
      text: "Ikke en engangsbetaling",
    },
    {
      title: "Intet loft",
      text: "1 eller 1.000 henvisninger",
    },
    {
      title: "Let at anbefale",
      text: "{n} gratis fakturaer, uden abonnement",
    },
  ],
  howEyebrow: "Sådan virker det",
  howTitle: "Tre trin. Derefter kører det af sig selv.",
  step: "Trin {i}",
  steps: [
    {
      title: "Tilmeld dig gratis",
      text: "Opret din affiliatekonto på et minut. Ingen ventetid: dit sporingslink er klar med det samme.",
    },
    {
      title: "Del med dit publikum",
      text: "Blogindlæg, YouTube-video, nyhedsbrev, opslag på sociale medier: linket virker overalt.",
    },
    {
      title: "Få betaling hver måned",
      text: "Når nogen tegner abonnement via dit link, får du {c} % af deres plan, hver måned de bliver.",
    },
  ],
  whyEyebrow: "Hvorfor anbefale Invoicor",
  whyTitle: "De fleste programmer betaler én gang. Vi betaler hver måned.",
  reasons: [
    {
      title: "{c} % løbende, for altid",
      text: "Én Pro-kunde til {pro} om måneden giver dig {proM} hver måned: {proY} om året fra én henvisning.",
    },
    {
      title: "Dashboard i realtid",
      text: "Følg klik, tilmeldinger og indtjening live, og se hvilket indhold der virker.",
    },
    {
      title: "Månedlig udbetaling",
      text: "Den {day}. i hver måned via PayPal eller Wise. Mindst {min}.",
    },
    {
      title: "Let at anbefale",
      text: "{n} gratis fakturaer, uden vandmærke, uden abonnement. Dit publikum prøver uden risiko, og du tjener, når de opgraderer.",
    },
    {
      title: "Et kæmpe publikum",
      text: "Alle freelancere, håndværkere og små virksomheder sender fakturaer, hver måned.",
    },
  ],
  perfectTitle: "Passer til",
  perfectText: "Sender dit publikum fakturaer, passer Invoicor.",
  audiences: [
    "YouTubere for freelancere",
    "Erhvervsblogs",
    "Bijobs-skabere",
    "Bogførings-skabere",
    "Coaches",
    "Podcasts for små virksomheder",
    "Økonomi-skabere",
    "Håndværkerfællesskaber",
    "Digitale nomader",
    "Webdesignere",
    "Virtuelle assistenter",
    "Bogholdere og revisorer",
  ],
  faqEyebrow: "Spørgsmål og svar",
  faqTitle: "Ofte stillede spørgsmål",
  faqs: [
    {
      question: "Hvad betyder løbende provision?",
      answer:
        "Du får betaling for hver måned, din henvisning beholder abonnementet. Én Pro-bruger ({pro} om måneden) giver dig {proM} om måneden; efter 12 måneder er det {proY}. Og det fortsætter, så længe de bliver.",
    },
    {
      question: "Hvordan beregnes provisionen?",
      answer:
        "Du får {c} % af abonnementsprisen i App Store uden skatter og afgifter. Priserne ovenfor er i amerikanske dollar; App Store viser dit publikum prisen i kroner, og provisionen følger det, der faktisk betales. Apple opkræver betalingen, vi knytter købet til dig.",
    },
    {
      question: "Hvordan og hvornår får jeg penge?",
      answer:
        "Den {day}. i hver måned via PayPal eller Wise. Mindstebeløbet er {min}; en lavere saldo overføres til næste måned.",
    },
    {
      question: "Hvad hvis nogen opsiger eller får pengene tilbage?",
      answer:
        "Opsiger en kunde, stopper din provision fra det tidspunkt. En refusion annullerer provisionen for den periode. Du tjener kun på aktive, betalende abonnenter.",
    },
    {
      question: "Må jeg køre betalte annoncer?",
      answer:
        "Ja, alle kanaler er tilladt. Eneste regel: byd ikke på »Invoicor« som søgeord i søgeannoncer (Google, Bing, Apple Search Ads).",
    },
    {
      question: "Er tilmeldingen på dansk?",
      answer:
        "Nej. Programmet kører via GoMarketMe, en affiliateplatform for apps, på engelsk, og ikke via netværk som Partner-Ads. Appen laver fakturaer på dansk og 10 andre sprog; brugerfladen er på engelsk.",
    },
    {
      question: "Skal jeg betale skat af provisionen?",
      answer:
        "Som regel ja: det er indkomst. Hvordan du angiver den, afhænger af din situation (virksomhed eller B-indkomst); spørg din revisor, hvis du er i tvivl.",
    },
  ],
  closingTitle: "Dit publikum fakturerer hver uge.",
  closingGradient: "Tjen på det.",
  closingText:
    "Bliv en del af Invoicors affiliateprogram: {c} % løbende, intet loft, ingen slutdato.",
  calc: {
    label: "Din provisionsopgørelse",
    planLegend: "Plan, de vælger",
    perMonth: "/md.",
    subscribers: "Betalende abonnenter, du henviser",
    ofPlan: "{c} % af {plan}",
    perSubscriber: "{price}/md. pr. abonnent",
    times: "× {k} abonnenter",
    timesDetail: "Hver måned de bliver",
    perYear: "Om året",
    total: "Du tjener om måneden",
    note: "Provisionen er {c} % af abonnementsprisen uden skatter og afgifter. Eksempel med dollarpriserne; App Store viser prisen i din valuta, og de faktiske beløb kan afvige.",
  },
};
