import type { DocPageKey } from "./documents-en";
import type { GeneratorDict } from "./en";

/**
 * The document generator pages in Norwegian Bokmål (G2–G10 nb): the same tool as /nb/lag-faktura,
 * opened in that document's mode, with text written for Norway (not translated). Facts checked
 * 2026-11-29 on lovdata.no, toll.no, skatteetaten.no and regnskapsstiftelsen.no. Kvittering and
 * følgeseddel are parked (little Norwegian demand found): seo/pages/G-generators.csv.
 */
type Page = GeneratorDict["page"];

const COMMON = {
  home: "Hjem",
  eyebrow: "Gratis · uten registrering",
  howEyebrow: "Slik fungerer det",
  mustEyebrow: "Sjekkliste",
  typesEyebrow: "Det grunnleggende",
  termsEyebrow: "Greit å vite",
  tipsEyebrow: "Gode vaner",
  vsEyebrow: "Ditt valg",
  vsGenerator: "Generator",
  vsApp: "App",
  moreEyebrow: "Maler",
  moreLink: "fakturamaler",
  moreEnglishNote: "",
  faqEyebrow: "Spørsmål og svar",
  mustNote: "",
} satisfies Partial<Page>;

const PRICE: [string, string, string] = [
  "Pris",
  "Gratis",
  "{n} fakturaer gratis, deretter et abonnement",
];
const WATERMARK: [string, string, string] = [
  "Vannmerke",
  "Liten «Created with invoicor.com»-linje",
  "Ingen",
];
const WHERE: [string, string, string] = ["Hvor", "Alle nettlesere", "iPhone og iPad"];
const FREE = (what: string) => ({
  question: `Er generatoren for ${what} gratis?`,
  answer:
    "Ja, uten konto og uten kostnad. Hver pdf har en liten «Created with invoicor.com»-linje nederst.",
});

export const DOC_PAGES_NB: Partial<Record<DocPageKey, Page>> = {
  estimate: {
    ...COMMON,
    meta: {
      title: "Lage tilbud gratis: tilbudsmal som pdf | Invoicor",
      description:
        "Lag et tilbud på nett: arbeid, materialer, mva og hvor lenge det gjelder, som pdf med logoen din. Gratis, uten registrering, og senere som faktura.",
    },
    crumb: "Lage tilbud",
    h1: "Lage tilbud",
    lead: "Sett pris på jobben før du starter: arbeid, materialer, mva og hvor lenge prisen gjelder. Gratis, uten konto, som pdf du sender eller får signert.",
    howTitle: "Et tilbud i 3 steg",
    howDescription: "Lage et tilbud på nett og laste det ned som pdf.",
    steps: [
      {
        name: "Bedriften din og kunden",
        text: "Dine opplysninger, organisasjonsnummer og logo, så hvem tilbudet gjelder og, for arbeid hjemme hos kunden, adressen i notatfeltet.",
      },
      {
        name: "Prissett jobben",
        text: "Timer, materialer og kjøring med antall og pris, mva-satsen og datoen «Gyldig til».",
      },
      {
        name: "Send, fakturer etterpå",
        text: "Last ned pdf-en og send den. Når kunden har sagt ja og jobben er ferdig, bytter du samme utkast til «Faktura».",
      },
    ],
    mustTitle: "Dette bør stå i et tilbud",
    mustIntro:
      "Et tydelig tilbud sparer diskusjon når fakturaen kommer, og avgjør hva slags pris du faktisk har gitt.",
    mustHave: [
      "Ordet «Tilbud», et nummer og en dato",
      "Hvor lenge tilbudet gjelder",
      "Bedriften din med organisasjonsnummer og kunden",
      "Stedet for jobben",
      "Arbeid og materialer på hver sin linje",
      "Pris per del, mva og totalbeløp",
      "Om prisen er fast pris, maksimalpris eller prisoverslag",
      "Oppstart, ferdigstillelse og betalingsvilkår",
    ],
    typesTitle: "Fast pris, prisoverslag eller faktura?",
    types: [
      {
        title: "Fast pris",
        text: "Kunden betaler det avtalte beløpet, uansett hvor lang tid jobben tar.",
      },
      {
        title: "Prisoverslag",
        text: "Et anslag. Til forbrukere kan prisen ikke overstige overslaget vesentlig, og aldri med mer enn 15 prosent.",
      },
      {
        title: "Faktura",
        text: "Etter jobben: ber om betaling med opplysningene bokføringsforskriften krever.",
      },
    ],
    typesNote:
      "Generatoren skriver «Tilbud» som overskrift og «Gyldig til» i stedet for forfallsdato. Skriv i notatfeltet om prisen er fast pris eller et prisoverslag.",
    termsTitle: "Prisoverslag til forbrukere: 15-prosentregelen",
    termsText:
      "Etter avtaleloven er et tilbud bindende for den som gir det, så lenge svarfristen løper: skriv derfor alltid hvor lenge tilbudet gjelder. For håndverkertjenester til forbrukere sier håndverkertjenesteloven § 32 at et prisoverslag ikke kan overstiges vesentlig, og i alle fall ikke med mer enn 15 prosent, med mindre en annen prisgrense er uttrykkelig avtalt eller du har rett til pristillegg. Ved uenighet er det du som tjenesteyter som må vise om prisen var en fast pris, en maksimalpris, et prisoverslag eller bare en uforpliktende antydning. Skriv det derfor tydelig i tilbudet. Fakturaen etterpå sender du som pdf til forbrukere; til bedrifter registrert i ELMA må den fra 1. januar 2027 sendes som EHF, noe Invoicor ikke gjør.",
    tipsTitle: "Tilbud som blir ja",
    tips: [
      {
        title: "Kort gyldighet",
        text: "Tretti dager er vanlig, kortere når materialprisene svinger. Datoen står som «Gyldig til» i pdf-en.",
      },
      {
        title: "Arbeid og materialer hver for seg",
        text: "Egne linjer gjør fakturaen tydelig og gjør det lett å svare hvis kunden spør om én post.",
      },
      {
        title: "Skriftlig ja",
        text: "Be om en signatur eller en e-post med aksept før du bestiller materialer.",
      },
    ],
    vsTitle: "Denne generatoren eller Invoicor-appen?",
    vsIntro:
      "Generatoren lager tilbud. Invoicor-appen lager bare fakturaer: tilbudet lager du her og fakturaen etterpå i appen eller her.",
    vsCaption: "Tilbud i generatoren og Invoicor-appen sammenlignet",
    compare: [
      ["Tilbud", "Ja", "Nei, bare fakturaer"],
      PRICE,
      WATERMARK,
      ["Varelinjer", "Opptil 10", "Opptil 50 (Pro)"],
      WHERE,
    ],
    moreTitle: "Etter ja: fakturaen",
    moreBefore: "Til fakturaen etter jobben har vi",
    moreAfter: ", for eksempel:",
    useCases: [
      { href: "/nb/maler/faktura-arbeid-og-materialer", label: "Faktura for arbeid og materialer" },
      { href: "/nb/maler/faktura-snekker", label: "Faktura for snekker" },
      { href: "/nb/maler/faktura-rorlegger", label: "Faktura for rørlegger" },
      { href: "/nb/krav-til-faktura", label: "Krav til faktura" },
    ],
    faqTitle: "Lage tilbud: spørsmål og svar",
    faqs: [
      FREE("tilbud"),
      {
        question: "Er et tilbud bindende?",
        answer:
          "Ja, etter avtaleloven er du bundet av tilbudet så lenge svarfristen løper. Vil du bare gi et anslag, kall det et prisoverslag og skriv det tydelig.",
      },
      {
        question: "Hvor mye kan jeg gå over et prisoverslag?",
        answer:
          "Til forbrukere ikke vesentlig, og aldri mer enn 15 prosent (håndverkertjenesteloven § 32), med mindre en annen grense er avtalt eller du har rett til pristillegg.",
      },
      {
        question: "Hvordan gjør jeg tilbudet om til faktura?",
        answer:
          "Velg «Faktura» under «Dokument» i samme utkast: linjene blir stående, og overskrift, nummer og datoer endres. Juster antallet etter den faktiske jobben.",
      },
      {
        question: "Lager Invoicor-appen tilbud?",
        answer: "Nei, appen lager bare fakturaer. Tilbud lager du her i den gratis generatoren.",
      },
    ],
  },

  proforma: {
    ...COMMON,
    meta: {
      title: "Proformafaktura: lag den gratis som pdf | Invoicor",
      description:
        "Lag en proformafaktura på nett: varer, verdi, vekt og opprinnelse for tollen, eller pris og betaling for forskudd, som pdf. Gratis, uten registrering.",
    },
    crumb: "Proformafaktura",
    h1: "Lage proformafaktura",
    lead: "Lag en proformafaktura når varene ikke skal betales, som vareprøver og garantivarer, eller når kjøperen vil betale på forskudd. Gratis, uten konto, i 38 valutaer.",
    howTitle: "En proformafaktura i 3 steg",
    howDescription: "Lage en proformafaktura på nett og laste den ned som pdf.",
    steps: [
      {
        name: "Avsender og mottaker",
        text: "Bedriften din med organisasjonsnummer, så mottakeren med navn og adresse.",
      },
      {
        name: "Varene",
        text: "Hver vare med beskrivelse, antall og verdi, og i notatfeltet vekt, opprinnelsesland og at varen ikke skal betales, hvis det gjelder.",
      },
      {
        name: "Last ned og legg ved",
        text: "Last ned pdf-en og legg den ved sendingen eller send den til kjøperen. Ved salg kommer den ordinære fakturaen etterpå.",
      },
    ],
    mustTitle: "Dette skal stå på en proformafaktura",
    mustIntro:
      "Tolletaten lister opp hva en proformafaktura skal inneholde. Brukes den til forskuddsbetaling, kommer betalingsopplysningene i tillegg.",
    mustHave: [
      "Ordet «Proformafaktura»",
      "Dato for utstedelse",
      "Avsender og mottaker",
      "Beskrivelse av varene",
      "Antall og vekt",
      "Varenes verdi",
      "At varen ikke skal betales, når det gjelder",
      "Opprinnelsesland og leveringsbetingelser i notatfeltet",
    ],
    typesTitle: "Proformafaktura, handelsfaktura eller faktura?",
    types: [
      {
        title: "Proformafaktura",
        text: "For varer som ikke selges, som erstatnings- og garantivarer, gaver, returvarer og vareprøver, eller som forhåndsvisning før betaling.",
      },
      {
        title: "Handelsfaktura",
        text: "Brukes når varene selges over grensen, med verdien tollen beregner avgifter ut fra.",
      },
      {
        title: "Faktura",
        text: "Salgsdokumentet etter leveringen, med opplysningene bokføringsforskriften krever.",
      },
    ],
    typesNote:
      "En proformafaktura er ikke et salgsdokument: den kommer ikke inn i fakturanummerserien din, og kjøperen kan ikke trekke fra mva med den.",
    termsTitle: "Proformafaktura og tollen",
    termsText:
      "Tolletaten skriver at en proformafaktura brukes der mottakeren ikke skal betale for varene, for eksempel ved erstatningsvarer, garantivarer, gaver, returvarer og vareprøver. Den skal blant annet vise ordet «proformafaktura», datoen, avsender og mottaker, en beskrivelse av varene med antall og vekt, varenes verdi og at varen ikke skal betales. Selges varene, er det handelsfakturaen som gjelder. Mange bruker også proformafaktura før et salg, slik at kjøperen kan betale på forskudd; da følger den ordinære fakturaen etter leveringen. Skal sendingen ut av Norden, skriv den gjerne på engelsk.",
    tipsTitle: "Ryddige proformafakturaer",
    tips: [
      {
        title: "Eget prefiks",
        text: "Generatoren bruker prefikset PRO når du velger «Proformafaktura», så fakturanummerserien din holdes uten hull.",
      },
      {
        title: "Realistisk verdi",
        text: "Oppgi en reell verdi også for gratis varer; tollen bruker den.",
      },
      {
        title: "Engelsk ut av Norden",
        text: "Generatoren lager dokumenter på 11 språk, også engelsk, for sendinger utenfor Norden.",
      },
    ],
    vsTitle: "Denne generatoren eller Invoicor-appen?",
    vsIntro:
      "Generatoren lager proformafakturaer. Invoicor-appen lager bare fakturaer: proformaen lager du her og fakturaen etterpå i appen eller her.",
    vsCaption: "Proformafaktura i generatoren og Invoicor-appen sammenlignet",
    compare: [
      ["Proformafakturaer", "Ja", "Nei, bare fakturaer"],
      PRICE,
      WATERMARK,
      ["Valutaer", "38", "38"],
      WHERE,
    ],
    moreTitle: "Ved salg: fakturaen",
    moreBefore: "Til den ordinære fakturaen har vi",
    moreAfter: ", for eksempel:",
    useCases: [
      { href: "/nb/maler/handelsfaktura", label: "Handelsfaktura" },
      { href: "/nb/maler/faktura-uten-mva", label: "Faktura uten mva" },
      { href: "/nb/krav-til-faktura", label: "Krav til faktura" },
    ],
    faqTitle: "Proformafaktura: spørsmål og svar",
    faqs: [
      FREE("proformafakturaer"),
      {
        question: "Når bruker jeg proformafaktura?",
        answer:
          "Når mottakeren ikke skal betale for varene, som ved vareprøver, gaver, garanti- og erstatningsvarer, eller som forhåndsvisning før kjøperen betaler på forskudd.",
      },
      {
        question: "Er en proformafaktura en faktura?",
        answer:
          "Nei. Den er ikke et salgsdokument, og kjøperen kan ikke trekke fra mva med den. Ved salg sender du en ordinær faktura etter leveringen.",
      },
      {
        question: "Kan jeg gjøre den om til en faktura senere?",
        answer:
          "Ja. Velg «Faktura» under «Dokument» i samme utkast: overskrift og nummer endres, linjene blir stående.",
      },
      {
        question: "Hvilket språk skal proformafakturaen ha?",
        answer:
          "Til mottakere i Norden går norsk, svensk eller dansk bra. Skal sendingen ut av Norden, anbefaler transportørene engelsk; generatoren lager dokumentet på 11 språk, også engelsk, og overskriften følger språket du velger.",
      },
      {
        question: "Må jeg oppgi verdi på gratis varer?",
        answer:
          "Ja. Tollen trenger varens verdi også når den ikke skal betales, for eksempel for vareprøver eller en garantivare. Oppgi en reell verdi og skriv at varen ikke skal betales.",
      },
      {
        question: "Lager Invoicor-appen proformafakturaer?",
        answer:
          "Nei, appen lager bare fakturaer. Proformafakturaer lager du her i den gratis generatoren.",
      },
    ],
  },

  credit_note: {
    ...COMMON,
    meta: {
      title: "Lage kreditnota gratis som pdf | Invoicor",
      description:
        "Lag en kreditnota på nett med henvisning til den opprinnelige fakturaen, mva og årsak, som pdf. Gratis, uten registrering. Om EHF fra 2027.",
    },
    crumb: "Lage kreditnota",
    h1: "Lage kreditnota",
    lead: "Rett en for høy eller feil faktura med en kreditnota: hva som krediteres, hvorfor og hvilken faktura det gjelder. Gratis, uten konto, som pdf.",
    howTitle: "En kreditnota i 3 steg",
    howDescription: "Lage en kreditnota på nett og laste den ned som pdf.",
    steps: [
      {
        name: "Samme parter som på fakturaen",
        text: "Bedriften din med organisasjonsnummer og kunden, akkurat som på den opprinnelige fakturaen.",
      },
      {
        name: "Hva som krediteres",
        text: "Linjene eller beløpet til opprinnelig pris og mva-sats, og i notatfeltet fakturaens nummer og dato og årsaken.",
      },
      {
        name: "Send og oppbevar",
        text: "Last ned pdf-en, send den til kunden og oppbevar den sammen med den opprinnelige fakturaen.",
      },
    ],
    mustTitle: "Dette skal stå på en kreditnota",
    mustIntro:
      "Kreditnotaen retter et tidligere salgsdokument. Den tar med de samme opplysningene og viser tydelig hva som rettes.",
    mustHave: [
      "Ordet «Kreditnota», eget nummer og dato",
      "Nummer og dato på den opprinnelige fakturaen",
      "Bedriften din, organisasjonsnummer med «MVA», og kunden",
      "Årsaken: retur, prisfeil, kansellering, rabatt",
      "Linjene eller beløpene som krediteres",
      "Mva-satsen fra den opprinnelige fakturaen",
      "Beløp uten mva, mva i kroner og totalbeløp",
      "Om du betaler tilbake eller trekker fra på neste faktura",
    ],
    typesTitle: "Delvis eller full kreditnota?",
    types: [
      {
        title: "Delvis kreditnota",
        text: "Senker en faktura: rabatt i etterkant, en retur, en feil på én linje.",
      },
      {
        title: "Full kreditnota",
        text: "Opphever en hel faktura med samme beløp. Deretter en ny, riktig faktura ved behov.",
      },
      {
        title: "Ny faktura",
        text: "Etter en full kreditnota: den riktige fakturaen med eget nummer.",
      },
    ],
    typesNote:
      "Ikke endre eller slett en faktura som er sendt: kunden kan allerede ha bokført den. Kreditnotaen holder begge regnskapene riktige.",
    termsTitle: "Kreditnota og EHF fra 2027",
    termsText:
      "Regnskapsstiftelsens god bokføringsskikk-uttalelse om kreditnota (GBS 1, oppdatert januar 2026) sier at en kreditnota retter et tidligere salgsdokument og i praksis tar med de samme opplysningene, og at den også kan brukes når vederlaget skal endres selv om fakturaen ikke var feil. Kreditnotaen er selv et salgsdokument og oppbevares som resten av regnskapet. Fra 1. januar 2027 skal salgsdokumenter til bokføringspliktige kjøpere som er registrert i ELMA sendes som e-faktura (EHF eller Peppol), og det gjelder også kreditnotaer til slike kunder. En pdf fra Invoicor holder fortsatt til forbrukere og til kjøpere som ikke er registrert i ELMA; til de andre trenger du et program som sender EHF.",
    tipsTitle: "Krediter riktig",
    tips: [
      {
        title: "Samme mva",
        text: "Lag kreditnotaen med den opprinnelige fakturaens mva-sats, ellers stemmer ikke mva-beløpene.",
      },
      {
        title: "Ingen forfallsdato",
        text: "Generatoren skjuler forfallsdatoen når du velger «Kreditnota». Skriv i stedet om du betaler tilbake eller motregner.",
      },
      {
        title: "Fortløpende nummer",
        text: "Nummerer kreditnotaer fortløpende, for eksempel med prefikset CN.",
      },
    ],
    vsTitle: "Denne generatoren eller Invoicor-appen?",
    vsIntro:
      "Generatoren lager kreditnotaer. I Invoicor-appen, som bare lager fakturaer, er en sendt faktura låst: du markerer den som kansellert og dupliserer den til riktig versjon.",
    vsCaption: "Kreditnota i generatoren og Invoicor-appen sammenlignet",
    compare: [
      ["Kreditnotaer", "Ja, som pdf", "Nei: kanseller og dupliser fakturaen"],
      ["EHF", "Nei", "Nei"],
      PRICE,
      WATERMARK,
      WHERE,
    ],
    moreTitle: "Deretter den riktige fakturaen",
    moreBefore: "Til den nye fakturaen etter rettelsen har vi",
    moreAfter: ", for eksempel:",
    useCases: [
      { href: "/nb/maler/handelsfaktura", label: "Handelsfaktura" },
      { href: "/nb/maler/faktura-arbeid-og-materialer", label: "Faktura for arbeid og materialer" },
      { href: "/nb/krav-til-faktura", label: "Krav til faktura" },
    ],
    faqTitle: "Kreditnota: spørsmål og svar",
    faqs: [
      FREE("kreditnotaer"),
      {
        question: "Når trenger jeg en kreditnota?",
        answer:
          "Når en sendt faktura var for høy eller ikke skulle vært sendt: retur, prisfeil, kansellert jobb eller rabatt i etterkant.",
      },
      {
        question: "Kan jeg sende kreditnotaen som pdf?",
        answer:
          "Til forbrukere og kjøpere som ikke er registrert i ELMA, ja. Til bokføringspliktige kjøpere i ELMA må salgsdokumenter, også kreditnotaer, fra 1. januar 2027 sendes som EHF.",
      },
      {
        question: "Kan jeg endre den opprinnelige fakturaen?",
        answer:
          "Nei, ikke når den er sendt. Lag en kreditnota for den feilaktige delen og eventuelt en ny faktura.",
      },
      {
        question: "Lager Invoicor-appen kreditnotaer?",
        answer:
          "Nei, appen lager bare fakturaer. Der kansellerer du en sendt faktura og dupliserer den; selve kreditnotaen lager du her.",
      },
    ],
  },
};
