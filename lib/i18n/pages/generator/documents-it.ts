import type { DocPageKey } from "./documents-en";
import type { GeneratorDict } from "./en";

/**
 * The document generator pages in Italian (G2–G10 it): the same tool as /it/crea-fattura, opened in
 * that document's mode, with text written for Italy (not translated). In Italy every invoice is an
 * e-invoice through the SdI, which Invoicor doesn't send, so only documents that aren't invoices
 * are offered: preventivo, fattura proforma, ordine d'acquisto and DDT. Ricevuta, nota di credito,
 * estratto conto and ordine di lavoro are parked: seo/pages/G-generators.csv. Facts checked
 * 2026-11-29 on agenziaentrate.gov.it.
 */
type Page = GeneratorDict["page"];

const COMMON = {
  home: "Home",
  eyebrow: "Gratis · senza registrazione",
  howEyebrow: "Come funziona",
  mustEyebrow: "Checklist",
  typesEyebrow: "Le basi",
  termsEyebrow: "Da sapere",
  tipsEyebrow: "Buone abitudini",
  vsEyebrow: "A te la scelta",
  vsGenerator: "Generatore",
  vsApp: "App",
  moreEyebrow: "Modelli",
  moreLink: "modelli di fattura",
  moreEnglishNote: "Per ora questi modelli sono in inglese.",
  faqEyebrow: "Domande frequenti",
  mustNote: "",
} satisfies Partial<Page>;

const PRICE: [string, string, string] = ["Prezzo", "Gratis", "{n} fatture gratis, poi un piano"];
const WATERMARK: [string, string, string] = [
  "Filigrana",
  "Piccola riga “Created with invoicor.com”",
  "Nessuna",
];
const WHERE: [string, string, string] = ["Dove", "Qualsiasi browser", "iPhone e iPad"];
const SDI: [string, string, string] = ["Fattura elettronica allo SdI", "No", "No"];
const FREE = (what: string) => ({
  question: `Il generatore di ${what} è gratis?`,
  answer:
    "Sì, senza account e senza costi. Ogni PDF ha in basso una piccola riga “Created with invoicor.com”.",
});
const MORE = [
  { href: "/templates/deposit-invoice", label: "Deposit invoice (acconto)" },
  { href: "/templates/service-invoice", label: "Service invoice" },
  { href: "/templates/sales-invoice", label: "Sales invoice" },
];

export const DOC_PAGES_IT: Partial<Record<DocPageKey, Page>> = {
  estimate: {
    ...COMMON,
    meta: {
      title: "Preventivo online gratis: crealo in PDF | Invoicor",
      description:
        "Crea un preventivo online: lavori, materiali, IVA e validità, in PDF con il tuo logo. Gratis e senza registrazione. La fattura poi passa dallo SdI.",
    },
    crumb: "Preventivo online",
    h1: "Crea un preventivo",
    lead: "Metti nero su bianco quanto costa il lavoro prima di iniziare: manodopera, materiali, IVA e fino a quando vale il prezzo. Gratis, senza account, in PDF.",
    howTitle: "Un preventivo in 3 passi",
    howDescription: "Creare un preventivo online e scaricarlo in PDF.",
    steps: [
      {
        name: "La tua attività e il cliente",
        text: "I tuoi dati, la partita IVA e il logo, poi il cliente e, per i lavori a domicilio, l'indirizzo nelle note.",
      },
      {
        name: "Il prezzo del lavoro",
        text: "Ore, materiali e trasferte con quantità e prezzo, l'aliquota IVA e la data “Valido fino al”.",
      },
      {
        name: "Invia, poi fattura",
        text: "Scarica il PDF e invialo. Quando il cliente accetta e il lavoro è finito, la fattura va emessa elettronicamente tramite lo SdI.",
      },
    ],
    mustTitle: "Cosa mettere in un preventivo",
    mustIntro:
      "Un preventivo chiaro evita discussioni al momento della fattura: il cliente sa cosa accetta, tu sai cosa fatturerai.",
    mustHave: [
      "La parola “Preventivo”, un numero e la data",
      "Fino a quando è valido",
      "I tuoi dati e la partita IVA, e quelli del cliente",
      "La descrizione dei lavori o dei prodotti",
      "Quantità e prezzo per ogni voce",
      "Imponibile, IVA e totale",
      "Tempi di esecuzione e modalità di pagamento",
      "Lo spazio per l'accettazione firmata del cliente",
    ],
    typesTitle: "Preventivo, proforma o fattura?",
    types: [
      {
        title: "Preventivo",
        text: "Prima dell'incarico: descrive e quota il lavoro. Accettato dal cliente, fissa il prezzo.",
      },
      {
        title: "Fattura proforma",
        text: "A vendita decisa: anticipa la fattura, spesso per un pagamento anticipato.",
      },
      {
        title: "Fattura",
        text: "Dopo il lavoro: in Italia è sempre una fattura elettronica trasmessa allo SdI.",
      },
    ],
    typesNote:
      "Il generatore scrive “Preventivo” come titolo e “Valido fino al” al posto della scadenza. Se il prezzo è solo indicativo, scrivilo chiaramente nelle note.",
    termsTitle: "Dal preventivo alla fattura elettronica",
    termsText:
      "Il preventivo non è un documento fiscale: puoi farlo in PDF e inviarlo come vuoi. La fattura che segue, invece, in Italia va emessa come fattura elettronica in formato XML e trasmessa al Sistema di Interscambio (SdI), per i clienti privati e per le imprese, anche in regime forfettario. Invoicor crea PDF e non trasmette allo SdI: per la fattura ti serve un software che lo faccia, per esempio i servizi gratuiti dell'Agenzia delle Entrate. Indica nel preventivo se il prezzo è fisso o indicativo, per quanto tempo vale e come verrà pagato: è la base su cui il cliente accetta e su cui scriverai la fattura.",
    tipsTitle: "Preventivi che vengono accettati",
    tips: [
      {
        title: "Validità breve",
        text: "Trenta giorni sono comuni, meno se i prezzi dei materiali cambiano spesso. La data appare come “Valido fino al” nel PDF.",
      },
      {
        title: "Manodopera e materiali separati",
        text: "Righe distinte rendono chiara la fattura finale e aiutano se il cliente chiede di una voce.",
      },
      {
        title: "Accettazione scritta",
        text: "Chiedi una firma sul preventivo o una e-mail di conferma prima di ordinare il materiale.",
      },
    ],
    vsTitle: "Questo generatore o l'app Invoicor?",
    vsIntro:
      "Il generatore fa preventivi. L'app Invoicor fa solo fatture in PDF, che in Italia servono come copia di cortesia o per i clienti all'estero, non come fattura elettronica.",
    vsCaption: "Preventivo nel generatore e app Invoicor a confronto",
    compare: [["Preventivi", "Sì", "No, solo fatture in PDF"], SDI, PRICE, WATERMARK, WHERE],
    moreTitle: "Per i clienti all'estero",
    moreBefore: "Per le fatture in PDF ai clienti esteri vedi i nostri",
    moreAfter: ", per esempio:",
    useCases: MORE,
    faqTitle: "Preventivo: domande frequenti",
    faqs: [
      FREE("preventivi"),
      {
        question: "Un preventivo accettato è vincolante?",
        answer:
          "Sì: una volta accettato dal cliente fissa il prezzo concordato. Se vuoi dare solo una stima, scrivilo chiaramente nel preventivo.",
      },
      {
        question: "Posso trasformare il preventivo in fattura?",
        answer:
          "Nel generatore puoi passare la stessa bozza a “Fattura”, ma in Italia la fattura fiscale va emessa come fattura elettronica allo SdI, che Invoicor non trasmette. Il PDF serve come proforma o copia di cortesia.",
      },
      {
        question: "Quanto deve durare la validità?",
        answer:
          "Lo decidi tu; trenta giorni sono comuni. Indicala sempre, così il cliente sa fino a quando vale il prezzo.",
      },
      {
        question: "L'app Invoicor fa preventivi?",
        answer: "No, l'app fa solo fatture. I preventivi si fanno qui, nel generatore gratuito.",
      },
    ],
  },

  proforma: {
    ...COMMON,
    meta: {
      title: "Fattura proforma gratis: creala in PDF | Invoicor",
      description:
        "Crea una fattura proforma online: articoli, prezzi, IVA e dati di pagamento, in PDF, per un pagamento anticipato o una spedizione. Gratis, senza account.",
    },
    crumb: "Fattura proforma",
    h1: "Crea una fattura proforma",
    lead: "Invia una proforma prima della consegna: cosa riceverà il cliente, a quale prezzo e come pagare in anticipo. Gratis, senza account, in 38 valute.",
    howTitle: "Una proforma in 3 passi",
    howDescription: "Creare una fattura proforma online e scaricarla in PDF.",
    steps: [
      {
        name: "La tua attività e il cliente",
        text: "I tuoi dati, la partita IVA e il logo, poi l'azienda del cliente, l'indirizzo e la partita IVA se ce l'ha.",
      },
      {
        name: "Prodotti o servizi",
        text: "Ogni riga con descrizione chiara, quantità e prezzo, l'aliquota IVA e l'IBAN o il link di pagamento.",
      },
      {
        name: "Invia, poi la fattura vera",
        text: "Scarica il PDF. Dopo il pagamento o la consegna emetti la fattura elettronica tramite lo SdI.",
      },
    ],
    mustTitle: "Cosa mettere in una proforma",
    mustIntro:
      "Somiglia a una fattura ma non lo è. Dillo chiaramente e dai al cliente ciò che serve per approvarla e pagare.",
    mustHave: [
      "Le parole “Fattura proforma” e un numero proprio",
      "La data e, se serve, la validità",
      "I tuoi dati e quelli del cliente",
      "Descrizione, quantità e prezzo di ogni riga",
      "Imponibile, IVA e totale",
      "Condizioni e dati di pagamento",
      "Per le merci: peso, origine e resa nelle note",
      "L'avviso che la fattura seguirà",
    ],
    typesTitle: "Proforma, preventivo o fattura?",
    types: [
      {
        title: "Preventivo",
        text: "Prima della decisione: un'offerta che il cliente accetta o no.",
      },
      {
        title: "Fattura proforma",
        text: "A vendita decisa: anticipa la fattura per un pagamento anticipato o una spedizione.",
      },
      {
        title: "Fattura",
        text: "Il documento fiscale, che in Italia è una fattura elettronica trasmessa allo SdI.",
      },
    ],
    typesNote:
      "La proforma non ha valore fiscale: non va registrata come fattura e il cliente non detrae l'IVA con essa.",
    termsTitle: "A cosa serve la proforma in Italia",
    termsText:
      "Soprattutto a farsi pagare in anticipo: il cliente vuole un documento con il prezzo e l'IBAN per approvare il pagamento, prima che tu emetta la fattura. Per le prestazioni di servizi, l'Agenzia delle Entrate ha riconosciuto che una documentazione come la fattura proforma, con descrizione, data e parti, può sostenere l'emissione di una fattura differita entro il 15 del mese successivo. La fattura vera resta però una fattura elettronica trasmessa allo SdI, anche per i clienti privati, e Invoicor non la trasmette: per quella ti serve un software che lo faccia. Per i clienti all'estero, il PDF di Invoicor può accompagnare la fattura come copia leggibile.",
    tipsTitle: "Proforma in ordine",
    tips: [
      {
        title: "Un prefisso a parte",
        text: "Scegliendo “Fattura proforma”, il generatore usa il prefisso PRO: la numerazione delle fatture resta continua.",
      },
      {
        title: "Le stesse righe nella fattura",
        text: "Riporta descrizioni e prezzi nella fattura elettronica, così il cliente confronta i due documenti.",
      },
      {
        title: "La valuta del cliente",
        text: "Per un cliente estero fai la proforma nella sua valuta: puoi scegliere tra 38.",
      },
    ],
    vsTitle: "Questo generatore o l'app Invoicor?",
    vsIntro:
      "Il generatore fa proforma. L'app Invoicor fa solo fatture in PDF, che in Italia non sostituiscono la fattura elettronica.",
    vsCaption: "Proforma nel generatore e app Invoicor a confronto",
    compare: [["Fatture proforma", "Sì", "No, solo fatture in PDF"], SDI, PRICE, WATERMARK, WHERE],
    moreTitle: "Per i clienti all'estero",
    moreBefore: "Per le fatture in PDF ai clienti esteri vedi i nostri",
    moreAfter: ", per esempio:",
    useCases: MORE,
    faqTitle: "Fattura proforma: domande frequenti",
    faqs: [
      FREE("fatture proforma"),
      {
        question: "La proforma ha valore fiscale?",
        answer:
          "No. Non è una fattura: non si registra come tale e non permette di detrarre l'IVA. La fattura vera è quella elettronica trasmessa allo SdI.",
      },
      {
        question: "Va numerata?",
        answer:
          "Sì, ma in una serie separata, come PRO-0001, così la numerazione delle fatture elettroniche resta senza salti.",
      },
      {
        question: "Posso usarla per un pagamento anticipato?",
        answer:
          "Sì, è il suo uso più comune. Quando incassi, emetti la fattura elettronica secondo le regole sui tempi di emissione.",
      },
      {
        question: "L'app Invoicor fa proforma?",
        answer: "No, l'app fa solo fatture. Le proforma si fanno qui, nel generatore gratuito.",
      },
    ],
  },

  purchase_order: {
    ...COMMON,
    meta: {
      title: "Ordine d'acquisto gratis: crealo in PDF | Invoicor",
      description:
        "Crea un ordine d'acquisto per il tuo fornitore: articoli, quantità, prezzi e indirizzo di consegna, in PDF. Gratis, senza registrazione, con il tuo logo.",
    },
    crumb: "Ordine d'acquisto",
    h1: "Crea un ordine d'acquisto",
    lead: "Ordina per iscritto ai tuoi fornitori: cosa compri, in che quantità, a quale prezzo e dove consegnare. Gratis, senza account, in PDF.",
    howTitle: "Un ordine d'acquisto in 3 passi",
    howDescription: "Creare un ordine d'acquisto online e scaricarlo in PDF.",
    steps: [
      {
        name: "La tua attività e il fornitore",
        text: "I tuoi dati in alto, il fornitore nel campo “Fornitore” e l'indirizzo di consegna se è diverso.",
      },
      {
        name: "Cosa ordini",
        text: "Ogni articolo con codice, quantità e prezzo concordato, l'aliquota IVA e la data di consegna desiderata.",
      },
      {
        name: "Invia al fornitore",
        text: "Scarica il PDF e invialo. Tieni il numero: il fornitore lo riporterà nella sua fattura.",
      },
    ],
    mustTitle: "Cosa mettere in un ordine d'acquisto",
    mustIntro:
      "Un ordine chiaro evita errori di consegna e rende facile controllare la fattura che arriverà.",
    mustHave: [
      "Le parole “Ordine d'acquisto”, un numero e la data",
      "I tuoi dati e quelli del fornitore",
      "L'indirizzo di consegna",
      "Ogni articolo con codice, descrizione, quantità e prezzo",
      "Imponibile, IVA e totale",
      "La data di consegna richiesta",
      "Le condizioni di pagamento concordate",
      "Il riferimento al preventivo del fornitore",
    ],
    typesTitle: "Ordine, preventivo o fattura?",
    types: [
      {
        title: "Preventivo",
        text: "Del fornitore: la sua offerta di prezzo, prima della tua decisione.",
      },
      {
        title: "Ordine d'acquisto",
        text: "Tuo, da acquirente: l'ordine fermo, spesso sulla base del preventivo.",
      },
      {
        title: "Fattura",
        text: "Del fornitore, dopo la consegna, come fattura elettronica che ti arriva tramite lo SdI.",
      },
    ],
    typesNote:
      "Nel generatore l'ordine d'acquisto mette il fornitore al posto del cliente e il titolo diventa “Ordine d'acquisto”.",
    termsTitle: "Ordine, DDT e fattura: come si collegano",
    termsText:
      "L'ordine d'acquisto non è un documento fiscale e non ha una forma obbligatoria: è la tua proposta d'acquisto, che il fornitore accetta confermando o consegnando. Quando la merce arriva, di solito con un documento di trasporto (DDT), confrontalo con l'ordine prima di firmare. La fattura del fornitore ti arriva poi elettronicamente tramite lo SdI, nel cassetto fiscale o al tuo codice destinatario: se riporta il numero dell'ordine, abbinare ordine, consegna e fattura diventa semplice. Per acquisti ricorrenti dallo stesso fornitore conviene una numerazione continua degli ordini.",
    tipsTitle: "Buone abitudini negli acquisti",
    tips: [
      {
        title: "Una numerazione degli ordini",
        text: "Il generatore propone il prefisso PO: mantieni una serie continua per i tuoi acquisti.",
      },
      {
        title: "I prezzi del preventivo",
        text: "Riprendi prezzi e codici dal preventivo del fornitore e citalo nelle note.",
      },
      {
        title: "Controlla alla consegna",
        text: "Confronta il DDT con l'ordine prima di firmare, poi la fattura con entrambi.",
      },
    ],
    vsTitle: "Questo generatore o l'app Invoicor?",
    vsIntro:
      "Il generatore fa ordini d'acquisto. L'app Invoicor fa solo fatture, per le tue vendite.",
    vsCaption: "Ordine d'acquisto nel generatore e app Invoicor a confronto",
    compare: [
      ["Ordini d'acquisto", "Sì, con il fornitore", "No, solo fatture"],
      PRICE,
      WATERMARK,
      WHERE,
    ],
    moreTitle: "Per le tue vendite all'estero",
    moreBefore: "Per le fatture in PDF ai clienti esteri vedi i nostri",
    moreAfter: ", per esempio:",
    useCases: MORE,
    faqTitle: "Ordine d'acquisto: domande frequenti",
    faqs: [
      FREE("ordini d'acquisto"),
      {
        question: "L'ordine d'acquisto è obbligatorio?",
        answer:
          "No, ma aiuta a controllare consegna e fattura, soprattutto con più fornitori o acquisti ricorrenti.",
      },
      {
        question: "Dove scrivo l'indirizzo di consegna?",
        answer: "Nel campo “Consegnare a”; il fornitore prende il posto del cliente nel documento.",
      },
      {
        question: "L'ordine impegna le parti?",
        answer:
          "Quando il fornitore lo accetta, entrambi siete impegnati su articoli, quantità e prezzi indicati.",
      },
      {
        question: "L'app Invoicor fa ordini d'acquisto?",
        answer:
          "No, l'app fa solo fatture. Gli ordini d'acquisto si fanno qui, nel generatore gratuito.",
      },
    ],
  },

  delivery_note: {
    ...COMMON,
    meta: {
      title: "DDT documento di trasporto gratis in PDF | Invoicor",
      description:
        "Crea un DDT online: merci e quantità senza prezzi, destinatario e causale, in PDF da stampare e firmare. Gratis, senza account. Per la fattura differita.",
    },
    crumb: "Documento di trasporto (DDT)",
    h1: "Crea un documento di trasporto (DDT)",
    lead: "Accompagna ogni consegna con un DDT: cosa consegni e in che quantità, senza prezzi. Gratis, senza account, in PDF da stampare o allegare.",
    howTitle: "Un DDT in 3 passi",
    howDescription: "Creare un documento di trasporto online e scaricarlo in PDF.",
    steps: [
      {
        name: "La tua attività e il destinatario",
        text: "I tuoi dati in alto, il cliente e l'indirizzo di destinazione nel campo “Consegnare a”.",
      },
      {
        name: "Cosa consegni",
        text: "Ogni articolo con quantità; nelle note causale del trasporto, numero di colli, peso e vettore. Prezzi e totali non compaiono.",
      },
      {
        name: "Stampa o allega",
        text: "Scarica il PDF e consegnalo con la merce. Lascia nelle note lo spazio per la firma del destinatario.",
      },
    ],
    mustTitle: "Cosa deve contenere un DDT",
    mustIntro:
      "Non esiste un modello ufficiale unico. Questi dati sono quelli che il DDT riporta di solito e che servono per la fattura differita.",
    mustHave: [
      "Le parole “Documento di trasporto”, un numero progressivo e la data",
      "I tuoi dati e quelli del destinatario",
      "Il luogo di destinazione se diverso",
      "Natura, qualità e quantità delle merci",
      "La causale del trasporto (vendita, conto visione, reso…)",
      "Il numero di colli e il peso",
      "Chi effettua il trasporto",
      "Lo spazio per la firma di chi riceve",
    ],
    typesTitle: "DDT, fattura immediata o fattura differita?",
    types: [
      {
        title: "Fattura immediata",
        text: "Emessa al momento della cessione, come fattura elettronica allo SdI.",
      },
      {
        title: "DDT",
        text: "Accompagna la merce al momento della consegna, senza prezzi.",
      },
      {
        title: "Fattura differita",
        text: "Una fattura elettronica entro il 15 del mese dopo, che richiama i DDT del mese.",
      },
    ],
    typesNote:
      "I prezzi restano fuori dal DDT perché chi riceve spesso non è chi paga: un magazzino, un cantiere, un regalo.",
    termsTitle: "DDT e fattura differita",
    termsText:
      "L'Agenzia delle Entrate ricorda che resta possibile emettere una fattura (elettronica) differita entro il giorno 15 del mese successivo a quello delle cessioni, purché al momento dell'operazione tu consegni al cliente un documento di trasporto o un documento equivalente, anche su carta. Nella fattura differita basta richiamare data e numero dei DDT del mese. Il DDT puoi quindi farlo qui, in PDF; la fattura differita resta una fattura elettronica da trasmettere allo SdI, cosa che Invoicor non fa. Numera i DDT in modo progressivo e conservane una copia firmata.",
    tipsTitle: "Buone abitudini alla consegna",
    tips: [
      {
        title: "Fai firmare",
        text: "Una riga come “Ricevuto in buono stato il … da …” con nome, data e firma evita molte contestazioni.",
      },
      {
        title: "Numerazione progressiva",
        text: "Il generatore usa il prefisso DEL; tieni una serie continua, così la fattura differita richiama i numeri senza errori.",
      },
      {
        title: "Consegne parziali",
        text: "Scrivi “Consegna parziale 1 di 2” nelle note quando un ordine arriva in più volte.",
      },
    ],
    vsTitle: "Questo generatore o l'app Invoicor?",
    vsIntro:
      "Il generatore fa DDT. L'app Invoicor fa solo fatture in PDF, che in Italia non sostituiscono la fattura elettronica.",
    vsCaption: "DDT nel generatore e app Invoicor a confronto",
    compare: [
      ["Documenti di trasporto", "Sì, senza prezzi", "No, solo fatture"],
      SDI,
      PRICE,
      WATERMARK,
      WHERE,
    ],
    moreTitle: "Per i clienti all'estero",
    moreBefore: "Per le fatture in PDF ai clienti esteri vedi i nostri",
    moreAfter: ", per esempio:",
    useCases: MORE,
    faqTitle: "Documento di trasporto: domande frequenti",
    faqs: [
      FREE("DDT"),
      {
        question: "Il DDT riporta i prezzi?",
        answer:
          "No. Scegliendo il documento di trasporto, il generatore nasconde le colonne dei prezzi e i totali: restano articoli e quantità.",
      },
      {
        question: "Entro quando va emessa la fattura differita?",
        answer:
          "Entro il 15 del mese successivo alle consegne, come fattura elettronica allo SdI che richiama i DDT del mese.",
      },
      {
        question: "Il DDT può essere su carta?",
        answer:
          "Sì: l'Agenzia delle Entrate parla di documento di trasporto o equivalente “anche su carta”, consegnato al momento dell'operazione.",
      },
      {
        question: "L'app Invoicor fa DDT?",
        answer:
          "No, l'app fa solo fatture. I documenti di trasporto si fanno qui, nel generatore gratuito.",
      },
    ],
  },
};
