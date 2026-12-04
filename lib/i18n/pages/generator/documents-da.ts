import type { DocPageKey } from "./documents-en";
import type { GeneratorDict } from "./en";

/**
 * The document generator pages in Danish (G2–G10 da): the same tool as /da/lav-faktura, opened
 * in that document's mode, with text written for Denmark (not translated). Facts checked
 * 2026-11-29 on info.skat.dk. Følgeseddel is parked (little Danish demand found): seo/pages/G-generators.csv.
 */
type Page = GeneratorDict["page"];

const COMMON = {
  home: "Forside",
  eyebrow: "Gratis · ingen tilmelding",
  howEyebrow: "Sådan virker det",
  mustEyebrow: "Tjekliste",
  typesEyebrow: "Det grundlæggende",
  termsEyebrow: "Godt at vide",
  tipsEyebrow: "Gode vaner",
  vsEyebrow: "Dit valg",
  vsGenerator: "Generator",
  vsApp: "App",
  moreEyebrow: "Skabeloner",
  moreLink: "fakturaskabeloner",
  moreEnglishNote: "",
  faqEyebrow: "Ofte stillede spørgsmål",
  mustNote: "",
} satisfies Partial<Page>;

const PRICE: [string, string, string] = [
  "Pris",
  "Gratis",
  "{n} fakturaer gratis, derefter et abonnement",
];
const WATERMARK: [string, string, string] = [
  "Vandmærke",
  "Lille linje: “Created with invoicor.com”",
  "Intet",
];
const WHERE: [string, string, string] = ["Hvor", "Enhver browser", "iPhone og iPad"];
const FREE = (what: string) => ({
  question: `Er generatoren til ${what} gratis?`,
  answer:
    "Ja, uden konto og uden udgift. Hver pdf har en lille linje “Created with invoicor.com” nederst.",
});

export const DOC_PAGES_DA: Partial<Record<DocPageKey, Page>> = {
  receipt: {
    ...COMMON,
    meta: {
      title: "Lav en kvittering gratis som pdf | Invoicor",
      description:
        "Lav en kvittering online: beløb, betalingsdato, moms og betalingsmåde, som pdf med dit logo. Gratis, uden tilmelding, også for kontante betalinger.",
    },
    crumb: "Lav en kvittering",
    h1: "Lav en kvittering",
    lead: "Giv din kunde en pæn kvittering på et minut: hvad der er betalt, hvor meget, hvornår og hvordan. Gratis, uden konto, som pdf til mail eller print.",
    howTitle: "En kvittering i 3 trin",
    howDescription: "Lav en kvittering online og hent den som pdf.",
    steps: [
      {
        name: "Din virksomhed og den, der betalte",
        text: "Virksomhedsnavn, adresse og CVR-nummer, derefter hvem der har betalt. Med dit logo ligner kvitteringen resten af dine papirer.",
      },
      {
        name: "Hvad der er betalt",
        text: "Hver vare eller ydelse med antal og pris, momssatsen og betalingsdatoen. Totalen står som betalt beløb.",
      },
      {
        name: "Hent pdf'en",
        text: "Vælg en skabelon, tjek forhåndsvisningen og hent den. Send den på mail eller print den.",
      },
    ],
    mustTitle: "Det skal stå på en kvittering",
    mustIntro:
      "En kvittering viser, at en betaling er sket. Til dit og kundens regnskab bør den indeholde følgende.",
    mustHave: [
      "Ordet “Kvittering” og et eget nummer",
      "Datoen for betalingen",
      "Dit virksomhedsnavn og din adresse",
      "Dit CVR- eller SE-nummer",
      "Hvad der er betalt, med antal og pris",
      "Beløbet og momsen",
      "Hvordan kunden betalte: kontant, kort, MobilePay eller overførsel",
      "Din underskrift, hvis den gives på papir",
    ],
    typesTitle: "Kvittering, forenklet faktura eller faktura?",
    types: [
      {
        title: "Faktura",
        text: "Beder om betaling med alle oplysninger fra momsbekendtgørelsen. Erhvervskunden trækker momsen fra med den.",
      },
      {
        title: "Forenklet faktura",
        text: "Under 3.000 kr. må fakturaen have færre oplysninger, fx som kassebon.",
      },
      {
        title: "Kvittering",
        text: "Bekræfter, at pengene er modtaget. Den beder ikke om noget.",
      },
    ],
    typesNote:
      "Har du allerede sendt en faktura, så henvis til den i notefeltet (“Betaling af faktura 2026-042”). Så hører de to dokumenter sammen.",
    termsTitle: "Kvittering og faktura i Danmark",
    termsText:
      "Til en erhvervskunde er det fakturaen, der tæller: den skal opfylde momsbekendtgørelsens krav, og under 3.000 kr. kan en forenklet faktura være nok, skriver Skattestyrelsen. Til en privatkunde, der køber en ydelse til 5.000 kr. inklusive moms eller mere, skal du dog altid udstede en fuld faktura. En kvittering oven i er stadig nyttig, især ved kontant betaling: den viser, at pengene er betalt, hvornår og hvordan. Er du ikke momsregistreret, skriver du ikke moms på kvitteringen. Husk, at kontante betalinger på over en bestemt beløbsgrænse kan være forbudt for virksomheder: tjek reglerne, hvis du får store beløb kontant.",
    tipsTitle: "Nummerér, send og gem",
    tips: [
      {
        title: "En egen nummerserie",
        text: "Giv kvitteringer et eget præfiks som REC-0001, så de aldrig blandes med dine fakturanumre. Generatoren skifter præfiks, når du vælger “Kvittering”.",
      },
      {
        title: "Kontant? Kvittering med det samme",
        text: "Ved kontant betaling er kvitteringen ofte det eneste bevis. Skriv “Modtaget kontant den …” i notefeltet, før kunden går.",
      },
      {
        title: "Gem en kopi",
        text: "Gem hver pdf som bilag i dit bogføringssystem. Mister kunden sin, har du det samme dokument.",
      },
    ],
    vsTitle: "Denne generator eller Invoicor-appen?",
    vsIntro:
      "Generatoren laver kvitteringer. Invoicor-appen laver kun fakturaer: der markerer du en faktura som betalt og sender den som betalingsbevis.",
    vsCaption: "Gratis kvitteringsgenerator og Invoicor-appen sammenlignet",
    compare: [
      ["Kvitteringer", "Ja, som eget dokument", "En faktura markeret som betalt"],
      PRICE,
      WATERMARK,
      ["Gemte kunder og varer", "Kun i denne browser", "Ja, på din konto"],
      WHERE,
    ],
    moreTitle: "Først fakturaen, så kvitteringen",
    moreBefore: "Til fakturaen før betalingen har vi",
    moreAfter: ", for eksempel:",
    useCases: [
      { href: "/da/skabeloner/handelsfaktura", label: "Handelsfaktura" },
      { href: "/da/skabeloner/faktura-ydelser", label: "Faktura for ydelser" },
      { href: "/da/skabeloner/faktura-uden-moms", label: "Faktura uden moms" },
      { href: "/da/krav-til-faktura", label: "Krav til en faktura" },
    ],
    faqTitle: "Lav en kvittering: ofte stillede spørgsmål",
    faqs: [
      FREE("kvitteringer"),
      {
        question: "Kan en kvittering erstatte fakturaen?",
        answer:
          "Ikke over for en erhvervskunde, der vil trække momsen fra: den skal have en faktura. Under 3.000 kr. kan det være en forenklet faktura.",
      },
      {
        question: "Kan jeg lave en kvittering for en kontant betaling?",
        answer:
          "Ja. Skriv, hvad der er betalt, betalingsdatoen og “Betalt kontant” i notefeltet. Så står det på kvitteringen, hvordan pengene kom.",
      },
      {
        question: "Skal kvitteringen underskrives?",
        answer:
          "Det er ikke et krav for en pdf på mail, men en kvittering på papir, der gives i hånden, bliver mere værd med dato og underskrift.",
      },
      {
        question: "Laver Invoicor-appen kvitteringer?",
        answer:
          "Nej, appen laver kun fakturaer. Der markerer du en faktura som betalt; separate kvitteringer laver du her i den gratis generator.",
      },
    ],
  },

  estimate: {
    ...COMMON,
    meta: {
      title: "Lav et tilbud gratis som pdf | Invoicor",
      description:
        "Lav et tilbud online: arbejde, materialer, moms og hvor længe det gælder, som pdf med dit logo. Gratis, uden tilmelding, og bagefter som faktura.",
    },
    crumb: "Lav et tilbud",
    h1: "Lav et tilbud",
    lead: "Sæt pris på opgaven, før du går i gang: arbejdsløn, materialer, moms og hvor længe prisen gælder. Gratis, uden konto, som pdf.",
    howTitle: "Et tilbud i 3 trin",
    howDescription: "Lav et tilbud online og hent det som pdf.",
    steps: [
      {
        name: "Din virksomhed og kunden",
        text: "Dine oplysninger, CVR-nummer og logo, derefter hvem tilbuddet er til og, ved arbejde på adressen, stedet i notefeltet.",
      },
      {
        name: "Prissæt opgaven",
        text: "Timer, materialer og kørsel med antal og pris, momssatsen og datoen “Gyldig til”.",
      },
      {
        name: "Send, fakturér bagefter",
        text: "Hent pdf'en og send den. Når kunden har sagt ja og arbejdet er færdigt, skifter du samme kladde til “Faktura”.",
      },
    ],
    mustTitle: "Det bør stå i et tilbud",
    mustIntro:
      "Der er ingen faste regler for indholdet, men et tydeligt tilbud sparer diskussion, når fakturaen kommer.",
    mustHave: [
      "Ordet “Tilbud”, et nummer og en dato",
      "Hvor længe tilbuddet gælder",
      "Din virksomhed med CVR-nummer og kunden",
      "Stedet for opgaven",
      "Arbejdsløn og materialer som hver sin linje",
      "Pris pr. del, moms og total",
      "Hvornår du kan starte og være færdig",
      "Betalingsbetingelser og plads til kundens accept",
    ],
    typesTitle: "Tilbud, overslag eller faktura?",
    types: [
      {
        title: "Tilbud",
        text: "En fast pris for en bestemt opgave. Accepterer kunden i tide, gælder aftalen til den pris.",
      },
      {
        title: "Overslag",
        text: "Et skøn over prisen. Skriv tydeligt, at det ikke er en fast pris.",
      },
      {
        title: "Faktura",
        text: "Efter arbejdet: beder om betaling med alle oplysninger fra momsbekendtgørelsen.",
      },
    ],
    typesNote:
      "Generatoren skriver “Tilbud” som overskrift og “Gyldig til” i stedet for forfaldsdato. Er prisen kun et skøn, skriv det i notefeltet.",
    termsTitle: "Tilbud til privatkunder og håndværkerfradrag",
    termsText:
      "Et tilbud binder dig efter aftaleloven, så længe svarfristen løber: skriv derfor altid, hvor længe det gælder. Siger kunden ja i tide, er aftalen indgået til den pris, du har skrevet; et overslag er derimod et skøn, og et skøn bør du kunne holde dig rimeligt tæt på. Arbejder du for privatkunder, kan de ofte få håndværker- eller servicefradrag for arbejdslønnen. Det kræver, at arbejdslønnen står for sig selv på fakturaen, og at kunden betaler elektronisk. Del derfor arbejdsløn, materialer og kørsel op allerede i tilbuddet, så fakturaen bagefter er nem at lave rigtigt.",
    tipsTitle: "Tilbud, der bliver til ja",
    tips: [
      {
        title: "Kort gyldighed",
        text: "Tredive dage er almindeligt, kortere når materialepriser svinger. Datoen står som “Gyldig til” i pdf'en.",
      },
      {
        title: "Arbejdsløn for sig",
        text: "Separate linjer gør fakturaen tydelig og hjælper privatkunden med fradraget.",
      },
      {
        title: "Aconto ved ja",
        text: "Bed om en aconto, når kunden accepterer en større opgave; generatoren laver også acontofakturaen.",
      },
    ],
    vsTitle: "Denne generator eller Invoicor-appen?",
    vsIntro:
      "Generatoren laver tilbud. Invoicor-appen laver kun fakturaer: tilbuddet laver du her og fakturaen bagefter i appen eller her.",
    vsCaption: "Tilbud i generatoren og Invoicor-appen sammenlignet",
    compare: [
      ["Tilbud", "Ja", "Nej, kun fakturaer"],
      PRICE,
      WATERMARK,
      ["Linjer", "Op til 10", "Op til 50 (Pro)"],
      WHERE,
    ],
    moreTitle: "Efter ja: fakturaen",
    moreBefore: "Til fakturaen efter arbejdet har vi",
    moreAfter: ", for eksempel:",
    useCases: [
      { href: "/da/skabeloner/acontofaktura", label: "Acontofaktura" },
      {
        href: "/da/skabeloner/faktura-arbejdsloen-og-materialer",
        label: "Faktura med arbejdsløn og materialer",
      },
      { href: "/da/haandvaerkerfradrag-faktura", label: "Faktura til håndværkerfradrag" },
      { href: "/da/skabeloner/faktura-toemrer", label: "Faktura for tømrer" },
    ],
    faqTitle: "Lav et tilbud: ofte stillede spørgsmål",
    faqs: [
      FREE("tilbud"),
      {
        question: "Er et tilbud bindende?",
        answer:
          "Ja, du er bundet af tilbuddet, så længe svarfristen løber. Vil du kun give et skøn, så kald det et overslag og skriv det tydeligt.",
      },
      {
        question: "Hvor længe skal et tilbud gælde?",
        answer:
          "Det bestemmer du; tredive dage er almindeligt. Skriv altid fristen, så både du og kunden ved, hvornår prisen udløber.",
      },
      {
        question: "Hvordan gør jeg tilbuddet til en faktura?",
        answer:
          "Vælg “Faktura” under “Dokument” i samme kladde: linjerne bliver stående, og overskrift, nummer og datoer skifter. Ret antallet til det faktiske arbejde.",
      },
      {
        question: "Laver Invoicor-appen tilbud?",
        answer: "Nej, appen laver kun fakturaer. Tilbud laver du her i den gratis generator.",
      },
    ],
  },

  credit_note: {
    ...COMMON,
    meta: {
      title: "Lav en kreditnota gratis som pdf | Invoicor",
      description:
        "Lav en kreditnota online med henvisning til den oprindelige faktura, momsen og årsagen, som pdf. Gratis, uden tilmelding, efter Skattestyrelsens krav.",
    },
    crumb: "Lav en kreditnota",
    h1: "Lav en kreditnota",
    lead: "Ret en for høj eller forkert faktura med en kreditnota: hvad der krediteres, hvorfor og hvilken faktura det gælder. Gratis, uden konto, som pdf.",
    howTitle: "En kreditnota i 3 trin",
    howDescription: "Lav en kreditnota online og hent den som pdf.",
    steps: [
      {
        name: "Samme parter som på fakturaen",
        text: "Din virksomhed og kunden, præcis som på den oprindelige faktura.",
      },
      {
        name: "Hvad der krediteres",
        text: "Linjerne eller beløbet til den oprindelige pris og momssats, og i notefeltet fakturaens nummer og dato samt årsagen.",
      },
      {
        name: "Send og gem",
        text: "Hent pdf'en, send den til kunden og gem den sammen med den oprindelige faktura.",
      },
    ],
    mustTitle: "Det skal stå på en kreditnota",
    mustIntro:
      "Kreditnotaen skal henvise tydeligt til den faktura, den ændrer. Med disse oplysninger kan både du og kunden bogføre den.",
    mustHave: [
      "Ordet “Kreditnota”, et eget nummer og en dato",
      "Den oprindelige fakturas nummer og dato",
      "Din virksomhed og kunden som på fakturaen",
      "Årsagen: retur, prisfejl, annullering, rabat",
      "De krediterede linjer eller beløb",
      "Momssatsen fra den oprindelige faktura",
      "Beløb uden moms, momsen og total",
      "Om du betaler tilbage eller modregner i næste faktura",
    ],
    typesTitle: "Delvis eller fuld kreditnota?",
    types: [
      {
        title: "Delvis kreditnota",
        text: "Sænker en faktura: rabat bagefter, en returvare, en fejl på én linje.",
      },
      {
        title: "Fuld kreditnota",
        text: "Annullerer en hel faktura med samme beløb. Derefter en ny, korrekt faktura om nødvendigt.",
      },
      {
        title: "Ny faktura",
        text: "Efter en fuld kreditnota: den rigtige faktura med eget nummer.",
      },
    ],
    typesNote:
      "Ret eller slet aldrig en faktura, der er sendt: kunden har måske allerede bogført den. Kreditnotaen holder begge regnskaber rigtige.",
    termsTitle: "Hvad Skattestyrelsen siger",
    termsText:
      "Ifølge Skattestyrelsen gælder fakturaens formkrav også for kreditnotaer, og derudover skal der være en henvisning til den oprindelige faktura med fakturadato og -nummer. Et dokument, der specifikt og utvetydigt ændrer den oprindelige faktura, sidestilles med en faktura. Kreditnotaen er også vejen til at rette moms, der er opkrævet forkert: du nedsætter din udgående moms i den periode, hvor kreditnotaen udstedes. Gem kreditnotaen som bilag i dit bogføringssystem sammen med den oprindelige faktura, i fem år fra regnskabsårets udløb. Fakturerer du en offentlig myndighed via Nemhandel, skal kreditnotaen sendes samme vej, og det kan Invoicor ikke.",
    tipsTitle: "Kreditér rigtigt",
    tips: [
      {
        title: "Samme moms",
        text: "Lav kreditnotaen med den oprindelige fakturas momssats, ellers passer momsbeløbene ikke sammen.",
      },
      {
        title: "Ingen forfaldsdato",
        text: "Generatoren skjuler forfaldsdatoen, når du vælger “Kreditnota”. Skriv i stedet, om du betaler tilbage eller modregner.",
      },
      {
        title: "Fortløbende numre",
        text: "Nummerér kreditnotaer fortløbende, fx med præfikset CN.",
      },
    ],
    vsTitle: "Denne generator eller Invoicor-appen?",
    vsIntro:
      "Generatoren laver kreditnotaer. I Invoicor-appen, som kun laver fakturaer, er en sendt faktura låst: du markerer den som annulleret og duplikerer den til den rigtige version.",
    vsCaption: "Kreditnota i generatoren og Invoicor-appen sammenlignet",
    compare: [
      ["Kreditnotaer", "Ja", "Nej: annullér og duplikér fakturaen"],
      PRICE,
      WATERMARK,
      ["Fakturahistorik og status", "Nej", "Kladde, sendt, betalt, forfalden, annulleret"],
      WHERE,
    ],
    moreTitle: "Derefter den rigtige faktura",
    moreBefore: "Til den nye faktura efter rettelsen har vi",
    moreAfter: ", for eksempel:",
    useCases: [
      { href: "/da/skabeloner/handelsfaktura", label: "Handelsfaktura" },
      { href: "/da/skabeloner/freelance-faktura", label: "Freelance-faktura" },
      { href: "/da/krav-til-faktura", label: "Krav til en faktura" },
    ],
    faqTitle: "Kreditnota: ofte stillede spørgsmål",
    faqs: [
      FREE("kreditnotaer"),
      {
        question: "Hvornår skal jeg lave en kreditnota?",
        answer:
          "Når en sendt faktura var for høj eller ikke skulle have været sendt: en returvare, en prisfejl, en aflyst opgave eller rabat bagefter.",
      },
      {
        question: "Skal beløbene være negative?",
        answer:
          "Det varierer. Mange viser beløbene som negative, andre som positive under overskriften “Kreditnota”, der allerede siger, at de nedsætter fakturaen. Følg din revisors valg.",
      },
      {
        question: "Må jeg rette den oprindelige faktura?",
        answer:
          "Nej, ikke når den er sendt. Lav en kreditnota for den forkerte del og eventuelt en ny faktura.",
      },
      {
        question: "Laver Invoicor-appen kreditnotaer?",
        answer:
          "Nej, appen laver kun fakturaer. Der annullerer du en sendt faktura og duplikerer den; selve kreditnotaen laver du her.",
      },
    ],
  },
  proforma: {
    ...COMMON,
    meta: {
      title: "Proformafaktura: lav den gratis som pdf | Invoicor",
      description:
        "Lav en proformafaktura online: varer, priser, moms og betalingsoplysninger som pdf, til forudbetaling eller forsendelse. Gratis, uden tilmelding.",
    },
    crumb: "Proformafaktura",
    h1: "Lav en proformafaktura",
    lead: "Send en proformafaktura før levering: hvad køberen får, til hvilken pris og hvordan der betales forud. Gratis, uden konto, i 38 valutaer.",
    howTitle: "En proformafaktura i 3 trin",
    howDescription: "Lav en proformafaktura online og hent den som pdf.",
    steps: [
      {
        name: "Din virksomhed og køberen",
        text: "Dine oplysninger, CVR-nummer og logo, derefter køberens virksomhed, adresse og momsnummer, hvis de har et.",
      },
      {
        name: "Varer eller ydelser",
        text: "Hver linje med en klar beskrivelse, antal og pris, momssatsen og dine bankoplysninger eller dit betalingslink.",
      },
      {
        name: "Send, og fakturér bagefter",
        text: "Hent pdf'en. Efter betaling eller levering sender du den rigtige faktura med sit eget fakturanummer.",
      },
    ],
    mustTitle: "Det skal stå på en proformafaktura",
    mustIntro:
      "Den ligner en faktura, men er det ikke. Skriv det tydeligt, og giv køberen det, der skal til for at godkende og betale.",
    mustHave: [
      "Ordet “Proformafaktura” og et eget nummer",
      "Dato og eventuelt hvor længe den gælder",
      "Din virksomhed og køberen med adresser",
      "Beskrivelse, antal og pris for hver linje",
      "Beløb uden moms, moms og total",
      "Betalingsbetingelser og bankoplysninger",
      "For varer: vægt, oprindelse og leveringsbetingelser i notefeltet",
      "At den rigtige faktura følger",
    ],
    typesTitle: "Proformafaktura, tilbud eller faktura?",
    types: [
      {
        title: "Tilbud",
        text: "Før beslutningen: en pris, kunden kan sige ja eller nej til.",
      },
      {
        title: "Proformafaktura",
        text: "Når salget er aftalt: et udkast til fakturaen, ofte til forudbetaling eller en forsendelse.",
      },
      {
        title: "Faktura",
        text: "Efter levering: med alle oplysninger fra momsbekendtgørelsen, og grundlaget for kundens momsfradrag.",
      },
    ],
    typesNote:
      "En proformafaktura er ikke en faktura: den bogføres ikke som salg, og køberen kan ikke trække momsen fra med den.",
    termsTitle: "Hvad en proformafaktura bruges til",
    termsText:
      "Mest til forudbetaling: en køber, ofte i udlandet, vil have et dokument med prisen og dine bankoplysninger, før betalingen godkendes. Den bruges også, når varer sendes ud af EU uden et salg, fx vareprøver eller garantivarer, hvor toldmyndighederne skal kende varens værdi; hvilke oplysninger der kræves, afklarer du med din speditør. Fordi proformafakturaen ikke er en faktura, kommer den ikke med i din fortløbende fakturanummerering, og den indgår ikke i din momsangivelse. Efter levering udsteder du den rigtige faktura, der opfylder momsbekendtgørelsens krav, og gemmer den som bilag i dit bogføringssystem.",
    tipsTitle: "Styr på proformafakturaerne",
    tips: [
      {
        title: "Eget præfiks",
        text: "Når du vælger “Proformafaktura”, bruger generatoren præfikset PRO, så dine fakturanumre forbliver fortløbende.",
      },
      {
        title: "Samme linjer på fakturaen",
        text: "Overfør beskrivelser og priser til den rigtige faktura, så køberen kan sammenholde de to dokumenter.",
      },
      {
        title: "Køberens valuta",
        text: "Til en udenlandsk kunde laver du proformaen i kundens valuta; der er 38 at vælge imellem.",
      },
    ],
    vsTitle: "Denne generator eller Invoicor-appen?",
    vsIntro:
      "Generatoren laver proformafakturaer. Invoicor-appen laver kun fakturaer: proformaen laver du her og fakturaen bagefter i appen eller her.",
    vsCaption: "Proformafaktura i generatoren og Invoicor-appen sammenlignet",
    compare: [
      ["Proformafakturaer", "Ja", "Nej, kun fakturaer"],
      PRICE,
      WATERMARK,
      ["Valutaer", "38", "38"],
      WHERE,
    ],
    moreTitle: "Efter proformaen: fakturaen",
    moreBefore: "Til den rigtige faktura har vi",
    moreAfter: ", for eksempel:",
    useCases: [
      { href: "/da/skabeloner/handelsfaktura", label: "Handelsfaktura" },
      { href: "/da/skabeloner/acontofaktura", label: "Acontofaktura" },
      { href: "/da/krav-til-faktura", label: "Krav til en faktura" },
    ],
    faqTitle: "Proformafaktura: ofte stillede spørgsmål",
    faqs: [
      FREE("proformafakturaer"),
      {
        question: "Er en proformafaktura en rigtig faktura?",
        answer:
          "Nej. Den varsler en faktura, men bogføres ikke som salg, og køberen kan ikke trække momsen fra med den. Efter levering eller betaling sender du den rigtige faktura.",
      },
      {
        question: "Skal proformaen have et nummer?",
        answer:
          "Ja, men i en serie for sig, fx PRO-0001, så dine fakturanumre fortsat er fortløbende uden huller.",
      },
      {
        question: "Kan jeg gøre den til en faktura bagefter?",
        answer:
          "Ja. Vælg “Faktura” under “Dokument” i samme kladde: overskrift og nummer skifter, og linjerne bliver stående.",
      },
      {
        question: "Kan proformafakturaen sendes til udlandet?",
        answer:
          "Ja. Lav den i køberens valuta og eventuelt på engelsk; generatoren laver dokumenter på 11 sprog. Skal varerne gennem told, så aftal med speditøren, hvilke oplysninger der skal med.",
      },
      {
        question: "Laver Invoicor-appen proformafakturaer?",
        answer:
          "Nej, appen laver kun fakturaer. Proformafakturaer laver du her i den gratis generator.",
      },
    ],
  },
};
