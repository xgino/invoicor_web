import type { DocPageKey } from "./documents-en";
import type { GeneratorDict } from "./en";

/**
 * The document generator pages in Dutch (G2–G10 nl): the same tool as /nl/gratis-factuur-maken,
 * opened in that document's mode, with text written for the Netherlands (not translated). Facts
 * checked 2026-11-29 on wetten.overheid.nl, belastingdienst.nl and ondernemersplein.overheid.nl.
 * Werkbon and inkooporder are parked (no Dutch demand found): seo/pages/G-generators.csv.
 */
type Page = GeneratorDict["page"];

const COMMON = {
  home: "Home",
  eyebrow: "Gratis · zonder account",
  howEyebrow: "Zo werkt het",
  mustEyebrow: "Checklist",
  typesEyebrow: "De basis",
  termsEyebrow: "Goed om te weten",
  tipsEyebrow: "Goede gewoontes",
  vsEyebrow: "Jouw keuze",
  vsGenerator: "Generator",
  vsApp: "App",
  moreEyebrow: "Templates",
  moreLink: "factuurtemplates",
  moreEnglishNote: "",
  faqEyebrow: "FAQ",
  mustNote: "",
} satisfies Partial<Page>;

const PRICE: [string, string, string] = [
  "Prijs",
  "Gratis",
  "{n} facturen gratis, daarna een abonnement",
];
const WATERMARK: [string, string, string] = [
  "Watermerk",
  "Kleine regel “Created with invoicor.com”",
  "Geen",
];
const WHERE: [string, string, string] = ["Waar", "Elke browser", "iPhone en iPad"];
const FREE = (what: string) => ({
  question: `Is de ${what} gratis?`,
  answer:
    "Ja, zonder account en zonder kosten. Elke pdf heeft onderaan een kleine regel “Created with invoicor.com”.",
});

export const DOC_PAGES_NL: Partial<Record<DocPageKey, Page>> = {
  receipt: {
    ...COMMON,
    meta: {
      title: "Kwitantie maken: gratis online als pdf | Invoicor",
      description:
        "Maak online een kwitantie: bedrag, betaaldatum, btw en hoe er betaald is, als pdf met je logo. Gratis, zonder account, ook voor contante betalingen.",
    },
    crumb: "Kwitantie maken",
    h1: "Kwitantie maken",
    lead: "Geef je klant in een minuut een nette kwitantie: wat er betaald is, hoeveel, wanneer en hoe. Gratis, zonder account, als pdf om te mailen of te printen.",
    howTitle: "In 3 stappen een kwitantie",
    howDescription: "Een kwitantie online maken en als pdf downloaden.",
    steps: [
      {
        name: "Jouw bedrijf en wie betaalde",
        text: "Je bedrijfsnaam, adres en KvK-nummer, daarna wie er betaald heeft. Met je logo lijkt de kwitantie op de rest van je papierwerk.",
      },
      {
        name: "Waarvoor betaald is",
        text: "Elk product of elke dienst met aantal en prijs, het btw-tarief en de betaaldatum. Het totaal staat er als betaald bedrag.",
      },
      {
        name: "Pdf downloaden",
        text: "Kies een template, controleer het voorbeeld en download. Mail de pdf, stuur hem via een berichtje of print hem.",
      },
    ],
    mustTitle: "Wat er op een kwitantie hoort",
    mustIntro:
      "Een kwitantie bewijst dat er betaald is. Voor jouw administratie en die van de klant staat er het liefst dit op.",
    mustHave: [
      "Het woord “Kwitantie” en een eigen nummer",
      "De datum waarop je het geld ontving",
      "Jouw bedrijfsnaam en adres",
      "Wie er betaalde",
      "Waarvoor betaald is, met aantal en prijs",
      "Het bedrag, met btw als je die rekent",
      "Hoe er betaald is: contant, pin of overboeking",
      "Je handtekening als je hem uitprint",
    ],
    typesTitle: "Kwitantie, factuur of vereenvoudigde factuur?",
    types: [
      {
        title: "Factuur",
        text: "Vraagt om betaling, met de factuureisen van de Belastingdienst. Nodig voor btw-aftrek bij je zakelijke klant.",
      },
      {
        title: "Kwitantie",
        text: "Na de betaling: bevestigt dat het geld binnen is. Hij vraagt niets.",
      },
      {
        title: "Vereenvoudigde factuur",
        text: "Tot € 100 inclusief btw mag een factuur minder gegevens bevatten.",
      },
    ],
    typesNote:
      "Stuurde je eerder al een factuur, noem die dan in het notitieveld (“Betaling van factuur 2026-042”). Zo horen beide stukken bij elkaar.",
    termsTitle: "Wanneer je een kwitantie moet geven",
    termsText:
      "Volgens artikel 6:48 van het Burgerlijk Wetboek moet wie betaald krijgt voor iedere betaling een kwitantie geven, tenzij uit de afspraak, de gewoonte of de redelijkheid iets anders volgt. Weigert de schuldeiser dat, dan mag de betaler zijn betaling opschorten. De kosten van de kwitantie zijn volgens artikel 6:47 voor degene voor wie hij bedoeld is, maar in de praktijk rekent niemand ze. Voor een zakelijke klant telt vooral de factuur: daarop staan de factuureisen van de Belastingdienst, en tot € 100 inclusief btw mag dat een vereenvoudigde factuur zijn. Gebruik je de kleineondernemersregeling, dan zet je geen btw op de kwitantie en vermeld je dat je de KOR gebruikt.",
    tipsTitle: "Nummeren, versturen en bewaren",
    tips: [
      {
        title: "Een eigen nummerreeks",
        text: "Geef kwitanties een eigen voorvoegsel zoals REC-0001, zodat ze nooit botsen met je factuurnummers. De generator past het voorvoegsel aan zodra je “Kwitantie” kiest.",
      },
      {
        title: "Contant? Meteen een kwitantie",
        text: "Bij contante betaling is de kwitantie vaak het enige bewijs. Schrijf “Contant ontvangen op …” in het notitieveld voor de klant weggaat.",
      },
      {
        title: "Bewaar een kopie",
        text: "Bewaar elke pdf bij je administratie. Raakt de klant de zijne kwijt, dan heb jij hetzelfde stuk.",
      },
    ],
    vsTitle: "Deze generator of de Invoicor-app?",
    vsIntro:
      "De generator maakt kwitanties. De Invoicor-app maakt alleen facturen: daar zet je een factuur op betaald en stuur je hem als betaalbewijs.",
    vsCaption: "Gratis kwitantiegenerator en Invoicor-app vergeleken",
    compare: [
      ["Kwitanties", "Ja, als apart document", "Een factuur met status betaald"],
      PRICE,
      WATERMARK,
      ["Opgeslagen klanten en producten", "Alleen in deze browser", "Ja, in je account"],
      WHERE,
    ],
    moreTitle: "Eerst de factuur, dan de kwitantie",
    moreBefore: "Voor de factuur voor de betaling vind je passende",
    moreAfter: ", bijvoorbeeld:",
    useCases: [
      { href: "/nl/templates/verkoopfactuur", label: "Verkoopfactuur" },
      { href: "/nl/templates/zzp-factuur", label: "Zzp-factuur" },
      { href: "/nl/templates/factuur-zonder-btw", label: "Factuur zonder btw" },
      { href: "/nl/factuureisen", label: "Factuureisen" },
    ],
    faqTitle: "Kwitantie maken: veelgestelde vragen",
    faqs: [
      FREE("kwitantiegenerator"),
      {
        question: "Ben ik verplicht een kwitantie te geven?",
        answer:
          "In principe wel: artikel 6:48 BW zegt dat je voor iedere betaling een kwitantie geeft, tenzij uit de afspraak, de gewoonte of de redelijkheid iets anders volgt. Vraagt een klant erom, geef hem dan.",
      },
      {
        question: "Kan ik een kwitantie maken voor een contante betaling?",
        answer:
          "Ja. Vul in waarvoor betaald is, zet de betaaldatum en schrijf “Contant betaald” in het notitieveld. Zo staat erop hoe het geld binnenkwam.",
      },
      {
        question: "Vervangt een kwitantie de factuur?",
        answer:
          "Niet voor een zakelijke klant die btw wil aftrekken: die heeft een factuur nodig. Tot € 100 inclusief btw mag dat een vereenvoudigde factuur zijn.",
      },
      {
        question: "Maakt de Invoicor-app kwitanties?",
        answer:
          "Nee, de app maakt alleen facturen. Daar zet je een factuur op betaald; aparte kwitanties maak je hier in de gratis generator.",
      },
    ],
  },

  estimate: {
    ...COMMON,
    meta: {
      title: "Offerte maken: gratis online als pdf | Invoicor",
      description:
        "Maak online een offerte: werk, materiaal, btw en hoe lang hij geldig is, als pdf met je logo. Gratis, zonder account, later om te zetten in een factuur.",
    },
    crumb: "Offerte maken",
    h1: "Offerte maken",
    lead: "Zet voor je begint op papier wat het werk kost: werkzaamheden, materiaal, btw en hoe lang je prijs geldt. Gratis, zonder account, als pdf.",
    howTitle: "In 3 stappen een offerte",
    howDescription: "Een offerte online maken en als pdf downloaden.",
    steps: [
      {
        name: "Jouw bedrijf en de klant",
        text: "Je gegevens en logo, dan voor wie de offerte is en, bij werk op locatie, het adres in het notitieveld.",
      },
      {
        name: "Het werk prijzen",
        text: "Uren, materiaal en voorrijkosten met aantal en prijs, het btw-tarief en de datum “Geldig tot”: zo lang staat je prijs.",
      },
      {
        name: "Versturen, later factureren",
        text: "Download de pdf en stuur hem. Gaat de klant akkoord en is het werk klaar, zet dan hetzelfde concept om naar “Factuur”.",
      },
    ],
    mustTitle: "Wat er in een offerte hoort",
    mustIntro:
      "Een duidelijke offerte voorkomt discussie bij de factuur. Ondernemersplein raadt aan om in elk geval dit op te nemen.",
    mustHave: [
      "Het woord “Offerte”, een nummer en de datum",
      "Hoe lang de offerte geldig is",
      "Jouw bedrijf (met KvK-nummer) en de klant",
      "Een omschrijving van het werk of de producten",
      "Aantallen en prijzen per onderdeel",
      "Het totaal exclusief en inclusief btw",
      "Wanneer je kunt leveren of beginnen",
      "Je betalingsvoorwaarden",
    ],
    typesTitle: "Offerte, prijsopgave of factuur?",
    types: [
      {
        title: "Offerte",
        text: "Een aanbod met prijs en voorwaarden. Accepteert de klant, dan is er een overeenkomst tegen die prijs.",
      },
      {
        title: "Prijsopgave",
        text: "Vaak losser bedoeld: een indicatie van de kosten. Zet erop als de prijs niet vast is.",
      },
      {
        title: "Factuur",
        text: "Na het werk: vraagt om betaling, met alle factuureisen van de Belastingdienst.",
      },
    ],
    typesNote:
      "De generator zet “Offerte” als titel en “Geldig tot” op de plaats van de vervaldatum. Wil je dat de prijs een indicatie is, schrijf dat dan duidelijk in het notitieveld.",
    termsTitle: "Een goede offerte volgens Ondernemersplein",
    termsText:
      "Ondernemersplein van de overheid geeft een stappenplan voor een offerte: beschrijf wat je levert, de prijs, de levertijd en je voorwaarden, en vermeld hoe lang de offerte geldig is. Verwijs naar je algemene voorwaarden als je die gebruikt, en stuur ze mee voordat de klant tekent. Stuur de offerte bij voorkeur als pdf: dan blijft de opmaak staan en kan de ontvanger hem niet ongemerkt aanpassen. Gaat de klant akkoord, laat dat dan schriftelijk bevestigen, bijvoorbeeld met een handtekening of een mail. Voor werk aan huis bij particulieren gelden soms extra regels, zoals informatie vooraf en een bedenktijd bij verkoop buiten de winkel: check wat voor jouw vak geldt.",
    tipsTitle: "Offertes die getekend worden",
    tips: [
      {
        title: "Korte geldigheid",
        text: "Dertig dagen is gebruikelijk, korter als materiaalprijzen snel veranderen. De datum staat als “Geldig tot” op de pdf.",
      },
      {
        title: "Uren en materiaal apart",
        text: "Aparte regels maken de factuur later duidelijk en voorkomen discussie over één post.",
      },
      {
        title: "Aanbetaling bij akkoord",
        text: "Vraag bij een groter klus een aanbetaling als de klant tekent; de generator maakt ook de aanbetalingsfactuur.",
      },
    ],
    vsTitle: "Deze generator of de Invoicor-app?",
    vsIntro:
      "De generator maakt offertes. De Invoicor-app maakt alleen facturen: de offerte maak je hier, de factuur daarna in de app of ook hier.",
    vsCaption: "Offerte in de generator en Invoicor-app vergeleken",
    compare: [
      ["Offertes", "Ja", "Nee, alleen facturen"],
      PRICE,
      WATERMARK,
      ["Regels", "Tot 10", "Tot 50 (Pro)"],
      WHERE,
    ],
    moreTitle: "Na het akkoord: de factuur",
    moreBefore: "Voor de factuur na het werk vind je passende",
    moreAfter: ", bijvoorbeeld:",
    useCases: [
      { href: "/nl/templates/aanbetalingsfactuur", label: "Aanbetalingsfactuur" },
      { href: "/nl/templates/termijnfactuur", label: "Termijnfactuur" },
      { href: "/nl/templates/eindfactuur", label: "Eindfactuur" },
      { href: "/nl/templates/factuur-aannemer", label: "Factuur aannemer" },
    ],
    faqTitle: "Offerte maken: veelgestelde vragen",
    faqs: [
      FREE("offertegenerator"),
      {
        question: "Is een offerte bindend?",
        answer:
          "Een offerte is een aanbod: accepteert de klant hem binnen de geldigheid, dan is er een overeenkomst tegen die prijs. Bedoel je alleen een indicatie, zet dat er dan duidelijk op.",
      },
      {
        question: "Hoe lang moet een offerte geldig zijn?",
        answer:
          "Dat bepaal je zelf; dertig dagen is gebruikelijk. Vermeld de termijn altijd, zoals Ondernemersplein aanraadt.",
      },
      {
        question: "Hoe maak ik van de offerte een factuur?",
        answer:
          "Kies in hetzelfde concept onder “Document” voor “Factuur”: je regels blijven staan, titel, nummer en datums veranderen. Pas de aantallen aan het echte werk aan.",
      },
      {
        question: "Maakt de Invoicor-app offertes?",
        answer: "Nee, de app maakt alleen facturen. Offertes maak je hier in de gratis generator.",
      },
    ],
  },

  proforma: {
    ...COMMON,
    meta: {
      title: "Proforma factuur maken: gratis als pdf | Invoicor",
      description:
        "Maak online een proforma factuur: producten, prijzen, btw en betaalgegevens als pdf, voor vooruitbetaling of verzending. Gratis, zonder account.",
    },
    crumb: "Proforma factuur maken",
    h1: "Proforma factuur maken",
    lead: "Stuur voor de levering een proforma factuur: wat de koper krijgt, voor welke prijs en hoe hij vooraf betaalt. Gratis, zonder account, in 38 valuta.",
    howTitle: "In 3 stappen een proforma factuur",
    howDescription: "Een proforma factuur online maken en als pdf downloaden.",
    steps: [
      {
        name: "Jouw bedrijf en de koper",
        text: "Je gegevens, btw-id en logo, dan het bedrijf van de koper, het adres en zijn btw-nummer als hij dat heeft.",
      },
      {
        name: "Producten of diensten",
        text: "Elke regel met duidelijke omschrijving, aantal en prijs, het btw-tarief en je bankgegevens of betaallink.",
      },
      {
        name: "Versturen, dan echt factureren",
        text: "Download de pdf. Na betaling of levering stuur je de echte factuur met een eigen factuurnummer.",
      },
    ],
    mustTitle: "Wat er op een proforma factuur hoort",
    mustIntro:
      "Hij lijkt op een factuur maar is het niet. Maak dat duidelijk en geef de koper wat hij nodig heeft om akkoord te geven en te betalen.",
    mustHave: [
      "De woorden “Proforma factuur” en een eigen nummer",
      "De datum en eventueel hoe lang hij geldt",
      "Jouw bedrijf en de koper, met adres",
      "Omschrijving, aantal en prijs per regel",
      "Bedrag exclusief btw, btw en totaal",
      "Betalingsvoorwaarden en bankgegevens",
      "Bij goederen: gewicht, herkomst en leveringsvoorwaarden in het notitieveld",
      "De mededeling dat de factuur volgt",
    ],
    typesTitle: "Proforma, offerte of factuur?",
    types: [
      {
        title: "Offerte",
        text: "Een aanbod voor de beslissing, dat de klant wel of niet accepteert.",
      },
      {
        title: "Proforma factuur",
        text: "De koop staat vast: een voorbeeld van de factuur, om vooraf te betalen of een zending voor te bereiden.",
      },
      {
        title: "Factuur",
        text: "Na de levering: met alle factuureisen, en de basis voor btw-aftrek bij je klant.",
      },
    ],
    typesNote:
      "Een proforma factuur telt niet mee in je btw-aangifte en je klant kan er geen btw mee aftrekken: dat kan pas met de echte factuur.",
    termsTitle: "Waar je een proforma factuur voor gebruikt",
    termsText:
      "Vooral voor vooruitbetaling: een koper, vaak in het buitenland, wil voor hij betaalt een stuk met de prijs en je bankgegevens om de betaling goed te laten keuren. Bij een zending goederen zonder verkoop, zoals gratis monsters, geeft hij de waarde aan; welke gegevens de douane precies vraagt, stem je af met je vervoerder. Omdat het geen factuur is, krijgt hij geen nummer uit je factuurreeks en neem je hem niet op in je btw-aangifte. Na levering stuur je de echte factuur, die aan de factuureisen van de Belastingdienst voldoet.",
    tipsTitle: "Proforma's netjes bijhouden",
    tips: [
      {
        title: "Eigen voorvoegsel",
        text: "Kies je “Proforma factuur”, dan zet de generator het voorvoegsel PRO, zodat je factuurnummers doorlopend blijven.",
      },
      {
        title: "Dezelfde regels op de factuur",
        text: "Neem omschrijving en prijzen over op de echte factuur, zodat de koper beide stukken kan vergelijken.",
      },
      {
        title: "De valuta van de koper",
        text: "Voor een klant in het buitenland maak je de proforma in zijn valuta; je kunt kiezen uit 38 valuta.",
      },
    ],
    vsTitle: "Deze generator of de Invoicor-app?",
    vsIntro:
      "De generator maakt proforma facturen. De Invoicor-app maakt alleen facturen: de proforma maak je hier, de factuur daarna in de app of ook hier.",
    vsCaption: "Proforma factuur in de generator en Invoicor-app vergeleken",
    compare: [
      ["Proforma facturen", "Ja", "Nee, alleen facturen"],
      PRICE,
      WATERMARK,
      ["Valuta", "38", "38"],
      WHERE,
    ],
    moreTitle: "Na de proforma: de factuur",
    moreBefore: "Voor de echte factuur daarna vind je passende",
    moreAfter: ", bijvoorbeeld:",
    useCases: [
      { href: "/nl/templates/commerciele-factuur", label: "Commerciële factuur" },
      { href: "/nl/templates/aanbetalingsfactuur", label: "Aanbetalingsfactuur" },
      { href: "/nl/factuureisen", label: "Factuureisen" },
    ],
    faqTitle: "Proforma factuur: veelgestelde vragen",
    faqs: [
      FREE("proforma factuurgenerator"),
      {
        question: "Is een proforma factuur een echte factuur?",
        answer:
          "Nee. Hij kondigt een factuur aan, maar telt niet mee voor de btw en je klant kan er geen btw mee aftrekken. Na levering of betaling volgt de echte factuur.",
      },
      {
        question: "Moet een proforma factuur een nummer hebben?",
        answer:
          "Geef hem een nummer uit een eigen reeks, zoals PRO-0001, zodat je factuurnummers zonder gaten doorlopen.",
      },
      {
        question: "Kan ik er later de factuur van maken?",
        answer:
          "Ja. Kies in hetzelfde concept onder “Document” voor “Factuur”: titel en nummer veranderen, de regels blijven.",
      },
      {
        question: "Maakt de Invoicor-app proforma facturen?",
        answer:
          "Nee, de app maakt alleen facturen. Proforma facturen maak je hier in de gratis generator.",
      },
    ],
  },

  credit_note: {
    ...COMMON,
    meta: {
      title: "Creditnota maken: gratis creditfactuur als pdf | Invoicor",
      description:
        "Maak online een creditnota met verwijzing naar de oorspronkelijke factuur, de btw en de reden, als pdf. Gratis, zonder account, volgens de factuurregels.",
    },
    crumb: "Creditnota maken",
    h1: "Creditnota maken",
    lead: "Corrigeer een te hoge of verkeerde factuur met een creditnota: wat je crediteert, waarom en bij welke factuur. Gratis, zonder account, als pdf.",
    howTitle: "In 3 stappen een creditnota",
    howDescription: "Een creditnota (creditfactuur) online maken en als pdf downloaden.",
    steps: [
      {
        name: "Dezelfde partijen als op de factuur",
        text: "Jouw bedrijf en de klant, precies zoals op de oorspronkelijke factuur.",
      },
      {
        name: "Wat je crediteert",
        text: "De regels of het bedrag tegen de oorspronkelijke prijs en het btw-tarief, en in het notitieveld het nummer en de datum van de factuur en de reden.",
      },
      {
        name: "Versturen en bewaren",
        text: "Download de pdf, stuur hem naar de klant en bewaar hem bij de oorspronkelijke factuur.",
      },
    ],
    mustTitle: "Wat er op een creditnota hoort",
    mustIntro:
      "De creditnota moet duidelijk naar de factuur verwijzen die hij corrigeert. Met deze gegevens kunnen jij en je klant hem boeken.",
    mustHave: [
      "Een eigen nummer en de datum",
      "Nummer en datum van de oorspronkelijke factuur",
      "Jouw bedrijf en de klant, zoals op de factuur",
      "De reden: retour, prijsfout, annulering, korting",
      "De gecrediteerde regels of bedragen",
      "Het btw-tarief van de oorspronkelijke factuur",
      "Bedrag exclusief btw, btw en totaal van de correctie",
      "Of je terugbetaalt of verrekent met de volgende factuur",
    ],
    typesTitle: "Creditnota, correctie of nieuwe factuur?",
    types: [
      {
        title: "Gedeeltelijke creditnota",
        text: "Verlaagt een factuur: korting achteraf, een retour of een fout op één regel.",
      },
      {
        title: "Volledige creditnota",
        text: "Draait een hele factuur terug. Daarna volgt zo nodig een nieuwe, juiste factuur.",
      },
      {
        title: "Nieuwe factuur",
        text: "Na een volledige creditnota: de juiste factuur met een eigen nummer.",
      },
    ],
    typesNote:
      "Pas een verstuurde factuur nooit aan en verwijder hem niet: je klant heeft hem misschien al geboekt. De creditnota houdt beide administraties kloppend.",
    termsTitle: "Wat de Belastingdienst zegt",
    termsText:
      "Volgens de Belastingdienst mag een factuur die de oorspronkelijke factuur wijzigt, zoals een creditfactuur, altijd een vereenvoudigde factuur zijn, ongeacht het bedrag. Daarop moet dan wel een duidelijke verwijzing naar de oorspronkelijke factuur staan, naast onder meer de datum, je naam, wat er gewijzigd is en het btw-bedrag van de correctie. Werk je met het factuurstelsel, dan verwerk je de creditnota in de btw-aangifte over het tijdvak waarin je hem uitreikt. Bewaar de creditnota net zo lang als je facturen: zeven jaar.",
    tipsTitle: "Netjes corrigeren",
    tips: [
      {
        title: "Hetzelfde btw-tarief",
        text: "Maak de creditnota met het btw-tarief van de oorspronkelijke factuur, anders kloppen de btw-bedragen niet meer.",
      },
      {
        title: "Geen vervaldatum",
        text: "De generator verbergt de vervaldatum als je “Creditnota” kiest. Schrijf in plaats daarvan of je terugbetaalt of verrekent.",
      },
      {
        title: "Een doorlopende reeks",
        text: "Nummer creditnota's doorlopend, bijvoorbeeld met het voorvoegsel CN, net als je facturen.",
      },
    ],
    vsTitle: "Deze generator of de Invoicor-app?",
    vsIntro:
      "De generator maakt creditnota's. In de Invoicor-app, die alleen facturen maakt, ligt een verstuurde factuur vast: je zet hem op geannuleerd en dupliceert hem voor de juiste versie.",
    vsCaption: "Creditnota in de generator en Invoicor-app vergeleken",
    compare: [
      ["Creditnota's", "Ja", "Nee: factuur annuleren en dupliceren"],
      PRICE,
      WATERMARK,
      ["Factuuroverzicht en status", "Nee", "Concept, verstuurd, betaald, te laat, geannuleerd"],
      WHERE,
    ],
    moreTitle: "Daarna de juiste factuur",
    moreBefore: "Voor de nieuwe factuur na de correctie vind je passende",
    moreAfter: ", bijvoorbeeld:",
    useCases: [
      { href: "/nl/templates/verkoopfactuur", label: "Verkoopfactuur" },
      { href: "/nl/templates/zzp-factuur", label: "Zzp-factuur" },
      { href: "/nl/factuureisen", label: "Factuureisen" },
    ],
    faqTitle: "Creditnota maken: veelgestelde vragen",
    faqs: [
      FREE("creditnotagenerator"),
      {
        question: "Wanneer maak ik een creditnota?",
        answer:
          "Als een verstuurde factuur te hoog was of niet had mogen worden verstuurd: een retour, een prijsfout, een geannuleerde klus of korting achteraf.",
      },
      {
        question: "Moeten de bedragen negatief zijn?",
        answer:
          "Dat verschilt. Veel creditnota's tonen de bedragen negatief, andere positief onder de titel “Creditnota”, die al zegt dat ze de factuur verlagen. Volg wat je boekhouder wil.",
      },
      {
        question: "Mag ik de oorspronkelijke factuur aanpassen?",
        answer:
          "Nee, niet als hij al verstuurd is. Maak een creditnota voor het foute deel en zo nodig een nieuwe factuur.",
      },
      {
        question: "Maakt de Invoicor-app creditnota's?",
        answer:
          "Nee, de app maakt alleen facturen. Daar annuleer je een verstuurde factuur en dupliceer je hem; de creditnota zelf maak je hier.",
      },
    ],
  },

  delivery_note: {
    ...COMMON,
    meta: {
      title: "Pakbon maken: gratis online als pdf | Invoicor",
      description:
        "Maak online een pakbon: artikelen en aantallen zonder prijzen, het afleveradres en ruimte voor een handtekening, als pdf. Gratis, zonder account.",
    },
    crumb: "Pakbon maken",
    h1: "Pakbon maken",
    lead: "Stop bij elke zending een pakbon: wat er in zit en hoeveel, zonder prijzen. Gratis, zonder account, als pdf om te printen of mee te sturen.",
    howTitle: "In 3 stappen een pakbon",
    howDescription: "Een pakbon online maken en als pdf downloaden.",
    steps: [
      {
        name: "Jouw bedrijf en het afleveradres",
        text: "Je gegevens bovenaan, de klant en het adres waar het naartoe gaat in het veld voor het afleveradres.",
      },
      {
        name: "Wat er geleverd wordt",
        text: "Elk artikel met aantal. Prijzen en totalen staan niet op een pakbon, alleen artikelen en aantallen.",
      },
      {
        name: "Printen of meesturen",
        text: "Download de pdf en stop hem in het pakket of geef hem af bij de levering. Ruimte voor een handtekening zet je in het notitieveld.",
      },
    ],
    mustTitle: "Wat er op een pakbon hoort",
    mustIntro:
      "Er zijn geen wettelijke eisen aan een pakbon. Met deze gegevens is hij handig voor de ontvanger en voor de factuur die volgt.",
    mustHave: [
      "Het woord “Pakbon” en een nummer",
      "De leverdatum",
      "Jouw bedrijf en de klant",
      "Het afleveradres als dat anders is",
      "Elk artikel met omschrijving en aantal",
      "Het bestel- of ordernummer van de klant",
      "Het aantal dozen of pallets",
      "Ruimte voor naam, datum en handtekening",
    ],
    typesTitle: "Pakbon, factuur of afleverbon?",
    types: [
      {
        title: "Pakbon",
        text: "Zit bij de zending: wat er in zit, zonder prijzen.",
      },
      {
        title: "Factuur",
        text: "Vraagt om betaling, met prijzen, btw en alle factuureisen.",
      },
      {
        title: "Afleverbon",
        text: "Wordt bij aflevering getekend als bewijs van ontvangst. Vaak is de pakbon dat ook.",
      },
    ],
    typesNote:
      "Prijzen blijven van de pakbon af omdat de ontvanger vaak niet de betaler is: een magazijn, een bouwplaats of iemand die een cadeau krijgt.",
    termsTitle: "Pakbon en factuur samen",
    termsText:
      "Voor een pakbon gelden geen wettelijke eisen, maar hij is waardevol als bewijs: getekend laat hij zien wanneer en in welke staat de goederen aankwamen. Laat de ontvanger opmerkingen noteren (een beschadigde doos, een ontbrekend artikel) voor hij tekent. Op de factuur die volgt hoort volgens de factuureisen van de Belastingdienst de datum van levering, als die afwijkt van de factuurdatum. Noem het pakbonnummer op de factuur, dan kan je klant beide stukken makkelijk naast elkaar leggen.",
    tipsTitle: "Goede gewoontes bij leveren",
    tips: [
      {
        title: "Laten tekenen",
        text: "Een regel als “In goede staat ontvangen op … door …” met naam, datum en handtekening voorkomt veel discussie.",
      },
      {
        title: "Deelleveringen",
        text: "Schrijf “Deellevering 1 van 2” in het notitieveld als een bestelling in delen komt.",
      },
      {
        title: "Daarna de factuur",
        text: "Zet na de levering hetzelfde concept om naar “Factuur”: de artikelen blijven, prijzen en totalen komen terug.",
      },
    ],
    vsTitle: "Deze generator of de Invoicor-app?",
    vsIntro:
      "De generator maakt pakbonnen. De Invoicor-app maakt alleen facturen: de pakbon maak je hier, de factuur daarna in de app of ook hier.",
    vsCaption: "Pakbon in de generator en Invoicor-app vergeleken",
    compare: [
      ["Pakbonnen", "Ja, zonder prijzen", "Nee, alleen facturen"],
      PRICE,
      WATERMARK,
      ["Opgeslagen klanten en producten", "Alleen in deze browser", "Ja, in je account"],
      WHERE,
    ],
    moreTitle: "Na de levering: de factuur",
    moreBefore: "Voor de factuur na de levering vind je passende",
    moreAfter: ", bijvoorbeeld:",
    useCases: [
      { href: "/nl/templates/verkoopfactuur", label: "Verkoopfactuur" },
      { href: "/nl/templates/commerciele-factuur", label: "Commerciële factuur" },
      { href: "/nl/templates/eindfactuur", label: "Eindfactuur" },
    ],
    faqTitle: "Pakbon maken: veelgestelde vragen",
    faqs: [
      FREE("pakbongenerator"),
      {
        question: "Staan er prijzen op de pakbon?",
        answer:
          "Nee. Kies je “Pakbon”, dan verbergt de generator de prijskolommen en totalen; alleen artikelen en aantallen blijven staan.",
      },
      {
        question: "Is een pakbon verplicht?",
        answer:
          "Nee, er zijn geen wettelijke eisen aan een pakbon. Veel klanten willen hem wel, voor hun ontvangstcontrole, en hij legt je leverdatum vast.",
      },
      {
        question: "Kan ik één pakbon maken voor meerdere dozen?",
        answer:
          "Ja. Zet alles wat je verstuurt erop en noteer het aantal dozen, bijvoorbeeld “3 dozen”, in het notitieveld.",
      },
      {
        question: "Maakt de Invoicor-app pakbonnen?",
        answer:
          "Nee, de app maakt alleen facturen. Pakbonnen maak je hier, de factuur in de app of ook hier.",
      },
    ],
  },
};
