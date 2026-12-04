import type { DocPageKey } from "./documents-en";
import type { GeneratorDict } from "./en";

/**
 * The document generator pages in Swedish (G2–G10 sv): the same tool as /sv/skapa-faktura,
 * opened in that document's mode, with text written for Sweden (not translated). Facts checked
 * 2026-11-29 on skatteverket.se and riksdagen.se. Proformafaktura, följesedel, inköpsorder and kontoutdrag are
 * parked (little Swedish demand found): seo/pages/G-generators.csv.
 */
type Page = GeneratorDict["page"];

const COMMON = {
  home: "Start",
  eyebrow: "Gratis · ingen registrering",
  howEyebrow: "Så funkar det",
  mustEyebrow: "Checklista",
  typesEyebrow: "Grunderna",
  termsEyebrow: "Bra att veta",
  tipsEyebrow: "Goda vanor",
  vsEyebrow: "Du väljer",
  vsGenerator: "Generator",
  vsApp: "App",
  moreEyebrow: "Mallar",
  moreLink: "fakturamallar",
  moreEnglishNote: "",
  faqEyebrow: "Vanliga frågor",
  mustNote: "",
} satisfies Partial<Page>;

const PRICE: [string, string, string] = [
  "Pris",
  "Gratis",
  "{n} fakturor gratis, sedan ett abonnemang",
];
const WATERMARK: [string, string, string] = [
  "Vattenstämpel",
  "Liten rad ”Created with invoicor.com”",
  "Ingen",
];
const WHERE: [string, string, string] = ["Var", "I alla webbläsare", "iPhone och iPad"];
const FREE = (what: string) => ({
  question: `Är generatorn för ${what} gratis?`,
  answer:
    "Ja, utan konto och utan kostnad. Varje pdf har en liten rad ”Created with invoicor.com” längst ner.",
});

export const DOC_PAGES_SV: Partial<Record<DocPageKey, Page>> = {
  receipt: {
    ...COMMON,
    meta: {
      title: "Skapa kvitto gratis som pdf | Invoicor",
      description:
        "Skapa ett kvitto online: belopp, betaldatum, moms och hur kunden betalade, som pdf med din logga. Gratis, utan konto. Om kassaregister och kassakvitton.",
    },
    crumb: "Skapa kvitto",
    h1: "Skapa kvitto",
    lead: "Ge din kund ett snyggt kvitto på en minut: vad som betalades, hur mycket, när och hur. Gratis, utan konto, som pdf att mejla eller skriva ut.",
    howTitle: "Ett kvitto i 3 steg",
    howDescription: "Skapa ett kvitto online och ladda ner det som pdf.",
    steps: [
      {
        name: "Ditt företag och den som betalade",
        text: "Företagsnamn, adress och organisations- eller momsregistreringsnummer, sedan vem som betalade. Med din logga ser kvittot ut som resten av dina papper.",
      },
      {
        name: "Vad som betalades",
        text: "Varje vara eller tjänst med antal och pris, momssatsen och betaldatumet. Summan visas som betalt belopp.",
      },
      {
        name: "Ladda ner pdf:en",
        text: "Välj en mall, kontrollera förhandsvisningen och ladda ner. Mejla den eller skriv ut den.",
      },
    ],
    mustTitle: "Det här ska stå på ett kvitto",
    mustIntro:
      "Ett kvitto visar att en betalning är gjord. För din bokföring och kundens bör det innehålla följande.",
    mustHave: [
      "Ordet ”Kvitto” och ett eget nummer",
      "Datum för betalningen",
      "Ditt företagsnamn och adress",
      "Ditt momsregistreringsnummer om du är momsregistrerad",
      "Vad som betalades, med antal och pris",
      "Beloppet och momsen, med momssats",
      "Hur kunden betalade: kontant, kort, Swish eller överföring",
      "Din underskrift om du lämnar det på papper",
    ],
    typesTitle: "Kvitto, kassakvitto eller faktura?",
    types: [
      {
        title: "Faktura",
        text: "Begär betalning, med det som mervärdesskattelagen kräver. Företagskunden drar av momsen med den.",
      },
      {
        title: "Kassakvitto",
        text: "Kommer från ett kassaregister vid försäljning mot kontanter, kort eller Swish över disk.",
      },
      {
        title: "Kvitto",
        text: "Bekräftar att en betalning har kommit in, till exempel på en betald faktura. Det begär ingenting.",
      },
    ],
    typesNote:
      "Har du redan skickat en faktura, hänvisa till den i anteckningsfältet (”Betalning av faktura 2026-042”) så hör dokumenten ihop.",
    termsTitle: "Kassaregister: när ett vanligt kvitto inte räcker",
    termsText:
      "Säljer du mot kontanter, kort eller Swish direkt till kunder ska du som huvudregel registrera försäljningen i ett kassaregister som är tillverkardeklarerat och kopplat till en kontrollenhet, och erbjuda kunden ett kvitto vid varje köp, skriver Skatteverket. Ett kortkvitto räknas inte som kassakvitto. Undantag finns: bland annat om sådan försäljning inte överstiger fyra prisbasbelopp per räkenskapsår, eller om du i stället ställer ut kontantfakturor. Ett kvitto från den här generatorn är alltså inget kassakvitto; det passar när kunden har betalat en faktura, en handpenning eller en tjänst du fakturerat. Kontrollera Skatteverkets regler om du säljer över disk.",
    tipsTitle: "Numrera, skicka och spara",
    tips: [
      {
        title: "En egen nummerserie",
        text: "Ge kvitton ett eget prefix som REC-0001 så att de aldrig krockar med dina fakturanummer. Generatorn byter prefix när du väljer ”Kvitto”.",
      },
      {
        title: "Skicka direkt",
        text: "Ett kvitto som kommer samma dag besvarar kundens nästa fråga innan den ställs.",
      },
      {
        title: "Spara en kopia",
        text: "Spara varje pdf i din bokföring. Tappar kunden bort sitt har du samma dokument.",
      },
    ],
    vsTitle: "Den här generatorn eller Invoicor-appen?",
    vsIntro:
      "Generatorn gör kvitton. Invoicor-appen gör bara fakturor: där markerar du en faktura som betald och skickar den som betalningsbevis.",
    vsCaption: "Gratis kvittogenerator och Invoicor-appen jämförda",
    compare: [
      ["Kvitton", "Ja, som eget dokument", "En faktura markerad som betald"],
      PRICE,
      WATERMARK,
      ["Sparade kunder och artiklar", "Bara i den här webbläsaren", "Ja, på ditt konto"],
      WHERE,
    ],
    moreTitle: "Först fakturan, sedan kvittot",
    moreBefore: "För fakturan före betalningen finns våra",
    moreAfter: ", till exempel:",
    useCases: [
      { href: "/sv/mallar/handelsfaktura", label: "Handelsfaktura" },
      { href: "/sv/mallar/faktura-frilans", label: "Faktura för frilansare" },
      { href: "/sv/mallar/faktura-utan-moms", label: "Faktura utan moms" },
      { href: "/sv/vad-ska-sta-pa-en-faktura", label: "Vad ska stå på en faktura?" },
    ],
    faqTitle: "Skapa kvitto: vanliga frågor",
    faqs: [
      FREE("kvitton"),
      {
        question: "Kan jag använda kvittot i stället för ett kassaregister?",
        answer:
          "Nej, inte om du säljer över disk mot kontanter, kort eller Swish och inte omfattas av något undantag: då behövs ett kassaregister. Kvittot här passar för betalda fakturor och liknande.",
      },
      {
        question: "Ersätter ett kvitto fakturan?",
        answer:
          "Inte för en företagskund som vill dra av momsen: den behöver en faktura. Upp till 4 000 kronor inklusive moms räcker ofta en förenklad faktura.",
      },
      {
        question: "Kan jag skapa ett kvitto för en kontant betalning?",
        answer:
          "Ja, för en enstaka betalning. Skriv vad som betalades, betaldatumet och ”Betalt kontant” i anteckningsfältet. Säljer du regelbundet kontant över disk gäller reglerna om kassaregister.",
      },
      {
        question: "Gör Invoicor-appen kvitton?",
        answer:
          "Nej, appen gör bara fakturor. Där markerar du en faktura som betald; separata kvitton gör du här i den kostnadsfria generatorn.",
      },
    ],
  },

  estimate: {
    ...COMMON,
    meta: {
      title: "Skriva offert gratis: offertmall som pdf | Invoicor",
      description:
        "Skriv en offert online: arbete, material, moms och hur länge den gäller, som pdf med din logga. Gratis, utan konto, och sedan som faktura.",
    },
    crumb: "Skriva offert",
    h1: "Skriva offert",
    lead: "Sätt pris på jobbet innan du börjar: arbete, material, moms och hur länge priset gäller. Gratis, utan konto, som pdf att skicka eller skriva under.",
    howTitle: "En offert i 3 steg",
    howDescription: "Skriva en offert online och ladda ner den som pdf.",
    steps: [
      {
        name: "Ditt företag och kunden",
        text: "Dina uppgifter, F-skatt och logga, sedan vem offerten gäller och, för jobb på plats, adressen i anteckningsfältet.",
      },
      {
        name: "Prissätt jobbet",
        text: "Arbetstimmar, material och resor med antal och pris, momssatsen och datumet ”Giltig till”.",
      },
      {
        name: "Skicka, fakturera sedan",
        text: "Ladda ner pdf:en och skicka den. När kunden har tackat ja och jobbet är klart byter du samma utkast till ”Faktura”.",
      },
    ],
    mustTitle: "Det här bör stå i en offert",
    mustIntro:
      "Lagen säger inte exakt vad en offert ska innehålla, men en tydlig offert sparar diskussioner när fakturan kommer.",
    mustHave: [
      "Ordet ”Offert”, ett nummer och datum",
      "Hur länge offerten gäller",
      "Ditt företag, organisationsnummer och F-skatt",
      "Kunden och platsen för jobbet",
      "Arbete och material som separata rader",
      "Pris per del, moms och totalbelopp",
      "När du kan börja och vara klar",
      "Betalningsvillkor och plats för kundens godkännande",
    ],
    typesTitle: "Offert, kostnadsförslag eller faktura?",
    types: [
      {
        title: "Offert",
        text: "Ett anbud med pris och villkor. Accepterar kunden i tid gäller avtalet till det priset.",
      },
      {
        title: "Kostnadsförslag",
        text: "En uppskattning av vad jobbet kostar. Skriv ut tydligt om priset inte är fast.",
      },
      {
        title: "Faktura",
        text: "Efter jobbet: begär betalning med de uppgifter som mervärdesskattelagen kräver.",
      },
    ],
    typesNote:
      "Generatorn skriver ”Offert” som rubrik och ”Giltig till” i stället för förfallodatum. Är priset bara ungefärligt, skriv det i anteckningsfältet.",
    termsTitle: "Offerten binder dig",
    termsText:
      "Enligt avtalslagen är ett anbud, och en offert är ett anbud, som huvudregel bindande för den som lämnar det. Kunden måste svara inom den tid du anger i offerten; har du inte angett någon tid gäller den tid du rimligen kunde räkna med. Ange därför alltid hur länge offerten gäller. Säger kunden ja i tid är avtalet klart till det pris du har skrivit. För tjänster till konsumenter gäller dessutom konsumenttjänstlagen, med egna regler om prisuppgifter och tilläggsarbeten: kontrollera vad som gäller för ditt jobb. Gör du rot- eller rutjobb, tänk på att fakturan senare ska visa avdraget, vilket Invoicors faktura inte kan.",
    tipsTitle: "Offerter som blir ja",
    tips: [
      {
        title: "Kort giltighetstid",
        text: "Trettio dagar är vanligt, kortare när materialpriser rör sig snabbt. Datumet står som ”Giltig till” i pdf:en.",
      },
      {
        title: "Arbete och material för sig",
        text: "Separata rader gör fakturan tydlig och underlättar om kunden frågar om en viss post.",
      },
      {
        title: "Förskott vid ja",
        text: "Be om ett förskott när kunden godkänner ett större jobb; generatorn gör också förskottsfakturan.",
      },
    ],
    vsTitle: "Den här generatorn eller Invoicor-appen?",
    vsIntro:
      "Generatorn gör offerter. Invoicor-appen gör bara fakturor: offerten gör du här och fakturan sedan i appen eller här.",
    vsCaption: "Offert i generatorn och Invoicor-appen jämförda",
    compare: [
      ["Offerter", "Ja", "Nej, bara fakturor"],
      PRICE,
      WATERMARK,
      ["Rader", "Upp till 10", "Upp till 50 (Pro)"],
      WHERE,
    ],
    moreTitle: "Efter ja: fakturan",
    moreBefore: "För fakturan efter jobbet finns våra",
    moreAfter: ", till exempel:",
    useCases: [
      { href: "/sv/mallar/forskottsfaktura", label: "Förskottsfaktura" },
      { href: "/sv/mallar/faktura-arbete-och-material", label: "Faktura för arbete och material" },
      { href: "/sv/mallar/slutfaktura", label: "Slutfaktura" },
      { href: "/sv/mallar/omvand-byggmoms-faktura", label: "Faktura med omvänd byggmoms" },
    ],
    faqTitle: "Skriva offert: vanliga frågor",
    faqs: [
      FREE("offerter"),
      {
        question: "Är en offert bindande?",
        answer:
          "Ja, som huvudregel enligt avtalslagen: du är bunden av offerten under den tid den gäller. Vill du bara ge en uppskattning, skriv det tydligt.",
      },
      {
        question: "Hur länge ska en offert gälla?",
        answer:
          "Det bestämmer du; trettio dagar är vanligt. Ange alltid tiden, annars gäller den tid du rimligen kunde räkna med.",
      },
      {
        question: "Hur gör jag fakturan av offerten?",
        answer:
          "Välj ”Faktura” under ”Dokument” i samma utkast: raderna ligger kvar och rubrik, nummer och datum ändras. Justera antalen efter det verkliga jobbet.",
      },
      {
        question: "Gör Invoicor-appen offerter?",
        answer: "Nej, appen gör bara fakturor. Offerter gör du här i den kostnadsfria generatorn.",
      },
    ],
  },

  credit_note: {
    ...COMMON,
    meta: {
      title: "Kreditfaktura: skapa en kreditering gratis | Invoicor",
      description:
        "Skapa en kreditfaktura online med hänvisning till ursprungsfakturan, momsen och orsaken, som pdf. Gratis, utan konto, enligt Skatteverkets regler.",
    },
    crumb: "Kreditfaktura",
    h1: "Skapa kreditfaktura",
    lead: "Rätta en för hög eller felaktig faktura med en kreditfaktura: vad som krediteras, varför och vilken faktura det gäller. Gratis, utan konto, som pdf.",
    howTitle: "En kreditfaktura i 3 steg",
    howDescription: "Skapa en kreditfaktura online och ladda ner den som pdf.",
    steps: [
      {
        name: "Samma parter som på fakturan",
        text: "Ditt företag och kunden, precis som på ursprungsfakturan.",
      },
      {
        name: "Vad som krediteras",
        text: "Raderna eller beloppet till ursprungligt pris och momssats, och i anteckningsfältet ursprungsfakturans nummer och datum samt orsaken.",
      },
      {
        name: "Skicka och spara",
        text: "Ladda ner pdf:en, skicka den till kunden och spara den tillsammans med ursprungsfakturan.",
      },
    ],
    mustTitle: "Det här ska stå på en kreditfaktura",
    mustIntro:
      "Kreditfakturan måste tydligt hänvisa till fakturan den ändrar. Med de här uppgifterna kan både du och kunden bokföra den.",
    mustHave: [
      "Ordet ”Kreditfaktura”, ett eget nummer och datum",
      "Ursprungsfakturans nummer och datum",
      "Ditt företag och kunden som på fakturan",
      "Orsaken: retur, prisfel, avbokning, rabatt",
      "De krediterade raderna eller beloppen",
      "Momssatsen från ursprungsfakturan",
      "Belopp utan moms, momsen och totalt",
      "Om du betalar tillbaka eller drar av på nästa faktura",
    ],
    typesTitle: "Kreditfaktura, ändringsfaktura eller ny faktura?",
    types: [
      {
        title: "Delkreditering",
        text: "Sänker en faktura: rabatt i efterhand, en retur, ett fel på en rad.",
      },
      {
        title: "Hel kreditering",
        text: "Tar bort en hel faktura med samma belopp. Därefter en ny, rätt faktura vid behov.",
      },
      {
        title: "Ny faktura",
        text: "Efter en hel kreditering: den rätta fakturan med eget nummer.",
      },
    ],
    typesNote:
      "Ändra eller radera aldrig en faktura som redan är skickad: kunden kan ha bokfört den. Kreditfakturan håller båda bokföringarna rätt.",
    termsTitle: "Vad Skatteverket säger",
    termsText:
      "En faktura som ändrar en tidigare faktura, en ändringsfaktura som en kreditfaktura, får enligt Skatteverket utformas som en förenklad faktura, oavsett belopp. Den måste då innehålla en särskild och otvetydig hänvisning till den ursprungliga fakturan, normalt dess löpnummer, och visa vad som ändras. Krediterar du moms ska momsen på kreditfakturan stämma med den ursprungliga momssatsen, och du minskar din utgående moms i den period kreditfakturan utfärdas. Kreditfakturan är en verifikation och sparas som resten av bokföringen, i sju år. Skickar du fakturor som e-faktura till offentlig sektor ska krediteringen också gå samma väg.",
    tipsTitle: "Kreditera rätt",
    tips: [
      {
        title: "Samma moms",
        text: "Gör kreditfakturan med ursprungsfakturans momssats, annars stämmer momsbeloppen inte.",
      },
      {
        title: "Inget förfallodatum",
        text: "Generatorn döljer förfallodatumet när du väljer ”Kreditfaktura”. Skriv i stället om du betalar tillbaka eller kvittar.",
      },
      {
        title: "Löpande nummer",
        text: "Numrera kreditfakturor i en löpande serie, till exempel med prefixet CN.",
      },
    ],
    vsTitle: "Den här generatorn eller Invoicor-appen?",
    vsIntro:
      "Generatorn gör kreditfakturor. I Invoicor-appen, som bara gör fakturor, är en skickad faktura låst: du markerar den som makulerad och duplicerar den för den rätta versionen.",
    vsCaption: "Kreditfaktura i generatorn och Invoicor-appen jämförda",
    compare: [
      ["Kreditfakturor", "Ja", "Nej: makulera och duplicera fakturan"],
      PRICE,
      WATERMARK,
      ["Fakturahistorik och status", "Nej", "Utkast, skickad, betald, förfallen, makulerad"],
      WHERE,
    ],
    moreTitle: "Sedan den rätta fakturan",
    moreBefore: "För den nya fakturan efter rättelsen finns våra",
    moreAfter: ", till exempel:",
    useCases: [
      { href: "/sv/mallar/handelsfaktura", label: "Handelsfaktura" },
      { href: "/sv/mallar/faktura-frilans", label: "Faktura för frilansare" },
      { href: "/sv/vad-ska-sta-pa-en-faktura", label: "Vad ska stå på en faktura?" },
    ],
    faqTitle: "Kreditfaktura: vanliga frågor",
    faqs: [
      FREE("kreditfakturor"),
      {
        question: "När behöver jag en kreditfaktura?",
        answer:
          "När en skickad faktura var för hög eller inte skulle ha skickats: retur, prisfel, avbokat jobb eller rabatt i efterhand.",
      },
      {
        question: "Ska beloppen vara negativa?",
        answer:
          "Det varierar. Många visar beloppen negativa, andra positiva under rubriken ”Kreditfaktura”, som redan säger att de minskar fakturan. Följ din redovisningskonsults val.",
      },
      {
        question: "Får jag ändra den ursprungliga fakturan?",
        answer:
          "Nej, inte när den är skickad. Gör en kreditfaktura för den felaktiga delen och vid behov en ny faktura.",
      },
      {
        question: "Hur påverkar kreditfakturan momsdeklarationen?",
        answer:
          "Du minskar din utgående moms i den period då kreditfakturan utfärdas, och kunden minskar sin ingående moms. Därför ska momssatsen och hänvisningen till ursprungsfakturan vara rätt.",
      },
      {
        question: "Gör Invoicor-appen kreditfakturor?",
        answer:
          "Nej, appen gör bara fakturor. Där makulerar du en skickad faktura och duplicerar den; själva kreditfakturan gör du här.",
      },
    ],
  },
  work_order: {
    ...COMMON,
    meta: {
      title: "Arbetsorder: gratis mall som pdf | Invoicor",
      description:
        "Skapa en arbetsorder online: uppgifter, material, timmar och färdigdatum, som pdf att skriva under. Gratis, utan konto, och sedan som faktura.",
    },
    crumb: "Arbetsorder",
    h1: "Skapa arbetsorder",
    lead: "Skriv ner vad som ska göras innan jobbet börjar: uppgifter, material, timmar och när det ska vara klart. Gratis, utan konto, som pdf till kund eller montör.",
    howTitle: "En arbetsorder i 3 steg",
    howDescription: "Skapa en arbetsorder online och ladda ner den som pdf.",
    steps: [
      {
        name: "Ditt företag och kunden",
        text: "Dina uppgifter, sedan kunden och i anteckningsfältet adressen för jobbet och vem som är kontaktperson på plats.",
      },
      {
        name: "Beskriv jobbet",
        text: "Uppgifter, material och beräknade timmar, med priser om de är överenskomna, och färdigdatumet.",
      },
      {
        name: "Ladda ner, fakturera sedan",
        text: "Ladda ner pdf:en för jobbet eller kundens godkännande. När jobbet är klart byter du samma utkast till ”Faktura”.",
      },
    ],
    mustTitle: "Det här bör stå på en arbetsorder",
    mustIntro:
      "En bra arbetsorder svarar i förväg på frågorna som annars kommer på plats eller när fakturan skickas.",
    mustHave: [
      "Ordet ”Arbetsorder” och ett ordernummer",
      "Datum och när jobbet ska vara klart",
      "Kunden och adressen för jobbet",
      "Uppgifterna, steg för steg",
      "Material och reservdelar",
      "Beräknade timmar och överenskomna priser",
      "Kontaktperson och tillträde på plats",
      "Plats för kundens underskrift",
    ],
    typesTitle: "Arbetsorder, offert eller faktura?",
    types: [
      {
        title: "Offert",
        text: "Före jobbet: priset som kunden säger ja till.",
      },
      {
        title: "Arbetsorder",
        text: "Inför och under jobbet: vad som ska göras, från kontoret till montören eller godkänd av kunden.",
      },
      {
        title: "Faktura",
        text: "Efter jobbet: begär betalning med det som mervärdesskattelagen kräver.",
      },
    ],
    typesNote:
      "Vissa företag använder arbetsordern internt, andra låter kunden skriva under innan jobbet börjar. Generatorn passar för båda.",
    termsTitle: "Ungefärligt pris till konsumenter: högst 15 procent över",
    termsText:
      "Gör du ett jobb åt en konsument gäller konsumenttjänstlagen. Har du angett ett ungefärligt pris får det slutliga priset enligt lagen inte överstiga det med mer än 15 procent, om inte annat följer av avtalet. Skriv därför i arbetsordern om priset är fast eller ungefärligt, och be kunden godkänna tilläggsarbeten innan du gör dem. Gör du rot- eller rutarbete ska fakturan senare visa skattereduktionen och vad kunden ska betala, vilket Invoicors faktura inte kan; för de jobben behöver du ett annat program för faktureringen.",
    tipsTitle: "Goda vanor",
    tips: [
      {
        title: "Godkännande före start",
        text: "Låt kunden skriva under innan du börjar, särskilt när priset är löpande räkning.",
      },
      {
        title: "Skriv ner tilläggen",
        text: "Tillkommer arbete på plats, skriv ner det och låt kunden godkänna. Då stämmer fakturan senare.",
      },
      {
        title: "Foton och anteckningar",
        text: "Ett foto före och efter och en kort anteckning i anteckningsfältet besvarar många frågor i efterhand.",
      },
    ],
    vsTitle: "Den här generatorn eller Invoicor-appen?",
    vsIntro:
      "Generatorn gör arbetsordrar. Invoicor-appen gör bara fakturor: arbetsordern gör du här och fakturan efter jobbet i appen eller här.",
    vsCaption: "Arbetsorder i generatorn och Invoicor-appen jämförda",
    compare: [
      ["Arbetsordrar", "Ja", "Nej, bara fakturor"],
      ["Göra faktura av den", "Byt samma utkast", "Skapa fakturan i appen"],
      PRICE,
      WATERMARK,
      WHERE,
    ],
    moreTitle: "Efter jobbet: fakturan",
    moreBefore: "För fakturan efter jobbet finns våra",
    moreAfter: ", till exempel:",
    useCases: [
      { href: "/sv/mallar/faktura-arbete-och-material", label: "Faktura för arbete och material" },
      { href: "/sv/mallar/slutfaktura", label: "Slutfaktura" },
      { href: "/sv/mallar/omvand-byggmoms-faktura", label: "Faktura med omvänd byggmoms" },
    ],
    faqTitle: "Arbetsorder: vanliga frågor",
    faqs: [
      FREE("arbetsordrar"),
      {
        question: "Ska priser stå på arbetsordern?",
        answer:
          "Det kan de. Många anger överenskomna priser eller beräknade timmar, så att kunden godkänner både omfattning och kostnad; interna arbetsordrar utelämnar dem ofta.",
      },
      {
        question: "Hur mycket får jag gå över ett ungefärligt pris?",
        answer:
          "Till konsumenter högst 15 procent enligt konsumenttjänstlagen, om inget annat har avtalats.",
      },
      {
        question: "Hur gör jag en faktura av arbetsordern?",
        answer:
          "Välj ”Faktura” under ”Dokument” i samma utkast: raderna ligger kvar och rubrik, nummer och datum ändras. Justera timmarna efter det verkliga jobbet.",
      },
      {
        question: "Behövs arbetsordern om jag redan har skickat en offert?",
        answer:
          "Offerten anger priset, arbetsordern beskriver själva jobbet för den som utför det: uppgifter, material och tider. För mindre jobb räcker ofta offerten, för större hjälper båda.",
      },
      {
        question: "Gör Invoicor-appen arbetsordrar?",
        answer:
          "Nej, appen gör bara fakturor. Arbetsordrar gör du här i den kostnadsfria generatorn.",
      },
    ],
  },
};
