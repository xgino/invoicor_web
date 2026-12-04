import type { DocPageKey } from "./documents-en";
import type { GeneratorDict } from "./en";

/**
 * The document generator pages in German (G2–G10 de): the same tool as /de/rechnung-erstellen,
 * opened in that document's mode, with text written for Germany (not translated). Facts checked
 * 2026-11-29 on gesetze-im-internet.de and the BMF's Umsatzsteuer-Handbuch. Bestellung and
 * Kontoübersicht are parked (no German demand found): seo/pages/G-generators.csv.
 */
type Page = GeneratorDict["page"];

const COMMON = {
  home: "Startseite",
  eyebrow: "Kostenlos · ohne Anmeldung",
  howEyebrow: "So funktioniert es",
  mustEyebrow: "Checkliste",
  typesEyebrow: "Die Grundlagen",
  termsEyebrow: "Gut zu wissen",
  tipsEyebrow: "Gute Gewohnheiten",
  vsEyebrow: "Ihre Wahl",
  vsGenerator: "Generator",
  vsApp: "App",
  moreEyebrow: "Vorlagen",
  moreLink: "Rechnungsvorlagen",
  moreEnglishNote: "",
  faqEyebrow: "FAQ",
  mustNote: "",
} satisfies Partial<Page>;

const WATERMARK: [string, string, string] = [
  "Wasserzeichen",
  "Kleine Zeile „Created with invoicor.com“",
  "Keines",
];
const PRICE: [string, string, string] = [
  "Preis",
  "Kostenlos",
  "{n} Rechnungen kostenlos, danach ein Tarif",
];
const WHERE: [string, string, string] = ["Wo", "In jedem Browser", "iPhone und iPad"];

export const DOC_PAGES_DE: Partial<Record<DocPageKey, Page>> = {
  receipt: {
    ...COMMON,
    meta: {
      title: "Quittung erstellen: kostenlos online als PDF | Invoicor",
      description:
        "Quittung online schreiben und als PDF herunterladen: Betrag, Zahlungsdatum, Steuer und Ihr Logo. Kostenlos, ohne Anmeldung, auch für Barzahlungen.",
    },
    crumb: "Quittung erstellen",
    h1: "Quittung erstellen",
    lead: "Schreiben Sie in einer Minute eine saubere Quittung: was bezahlt wurde, wie viel, wann und wie. Kostenlos, ohne Konto, als PDF zum Senden oder Ausdrucken.",
    howTitle: "In 3 Schritten zur Quittung",
    howDescription: "Eine Quittung online erstellen und als PDF herunterladen.",
    steps: [
      {
        name: "Ihr Betrieb und der Zahlende",
        text: "Name, Anschrift und Steuernummer Ihres Betriebs, dann wer bezahlt hat. Mit Ihrem Logo sieht die Quittung aus wie Ihre übrigen Unterlagen.",
      },
      {
        name: "Was bezahlt wurde",
        text: "Jede Leistung oder Ware mit Menge und Preis, den Steuersatz und das Zahlungsdatum. Die Summe erscheint als bezahlter Betrag.",
      },
      {
        name: "PDF herunterladen",
        text: "Vorlage wählen, Vorschau prüfen, PDF speichern. Per E-Mail schicken, im Chat teilen oder ausdrucken und unterschreiben.",
      },
    ],
    mustTitle: "Was auf eine Quittung gehört",
    mustIntro:
      "Eine Quittung bestätigt, dass Geld angekommen ist. Für Ihre Buchhaltung und die Ihres Kunden zeigt sie am besten Folgendes.",
    mustHave: [
      "Das Wort „Quittung“ und eine eigene Nummer",
      "Datum des Zahlungseingangs",
      "Name und Anschrift Ihres Betriebs",
      "Wer bezahlt hat",
      "Wofür bezahlt wurde, mit Menge und Preis",
      "Der Betrag, bei Umsatzsteuer mit Steuersatz",
      "Wie bezahlt wurde: bar, Karte oder Überweisung",
      "Ihre Unterschrift, wenn Sie sie ausdrucken",
    ],
    typesTitle: "Quittung, Rechnung oder Kleinbetragsrechnung?",
    types: [
      {
        title: "Rechnung",
        text: "Vor der Zahlung: fordert den Betrag an, mit Zahlungsziel und allen Pflichtangaben nach § 14 UStG.",
      },
      {
        title: "Quittung",
        text: "Nach der Zahlung: bestätigt den Empfang des Geldes. Sie fordert nichts.",
      },
      {
        title: "Kleinbetragsrechnung",
        text: "Bis 250 € brutto: eine Quittung mit Steuersatz und den Angaben aus § 33 UStDV gilt zugleich als Rechnung.",
      },
    ],
    typesNote:
      "Haben Sie vorher schon eine Rechnung geschickt, nennen Sie sie im Hinweisfeld („Zahlung zu Rechnung RE-2026-042“): So passen beide Belege zusammen.",
    termsTitle: "Wann eine Quittung Pflicht ist",
    termsText:
      "Nach § 368 BGB muss der Gläubiger auf Verlangen eine schriftliche Quittung ausstellen, wenn er die Leistung erhält: Fragt ein Kunde nach einer Quittung, steht sie ihm zu. Die Kosten trägt nach § 369 BGB im Zweifel der Schuldner, in der Praxis berechnet das niemand. Für Geschäftskunden zählt mehr: Bis 250 € einschließlich Umsatzsteuer reicht eine Kleinbetragsrechnung nach § 33 UStDV, wenn sie Ihren Namen und Ihre Anschrift, das Ausstellungsdatum, Menge und Art der Leistung, den Bruttobetrag und den Steuersatz zeigt. Darüber braucht Ihr Kunde für den Vorsteuerabzug eine vollständige Rechnung. Sind Sie Kleinunternehmer, gehört statt des Steuersatzes ein Hinweis auf die Steuerbefreiung nach § 19 UStG auf die Quittung.",
    tipsTitle: "Nummern, Versand und Aufbewahrung",
    tips: [
      {
        title: "Eine eigene Nummernfolge",
        text: "Quittungen bekommen ein eigenes Präfix wie REC-0001, damit sie nie mit Rechnungsnummern kollidieren. Der Generator stellt das Präfix um, sobald Sie „Quittung“ wählen.",
      },
      {
        title: "Bar bezahlt? Sofort quittieren",
        text: "Bei Barzahlung ist die Quittung oft der einzige Nachweis. Schreiben Sie „Bar erhalten am …“ ins Hinweisfeld, bevor der Kunde geht.",
      },
      {
        title: "Kopie behalten",
        text: "Speichern Sie jedes PDF. Als Buchungsbeleg bewahren Sie Quittungen so lange auf wie Ihre übrigen Belege; Ihr Steuerberater nennt Ihnen die Frist.",
      },
    ],
    vsTitle: "Dieser Generator oder die Invoicor-App?",
    vsIntro:
      "Der Generator schreibt Quittungen. Die Invoicor-App schreibt nur Rechnungen: Dort markieren Sie eine Rechnung als bezahlt und schicken sie als Zahlungsnachweis.",
    vsCaption: "Kostenloser Quittungsgenerator und Invoicor-App im Vergleich",
    compare: [
      ["Quittungen", "Ja, als eigenes Dokument", "Eine als bezahlt markierte Rechnung"],
      PRICE,
      WATERMARK,
      ["Gespeicherte Kunden und Leistungen", "Nur in diesem Browser", "Ja, in Ihrem Konto"],
      WHERE,
    ],
    moreTitle: "Erst die Rechnung, dann die Quittung",
    moreBefore: "Für die Rechnung vor der Zahlung finden Sie passende",
    moreAfter: ", zum Beispiel diese:",
    useCases: [
      { href: "/de/vorlagen/rechnung-dienstleistung", label: "Rechnung für Dienstleistungen" },
      { href: "/de/vorlagen/handelsrechnung", label: "Handelsrechnung" },
      { href: "/de/vorlagen/kleinunternehmer-rechnung", label: "Kleinunternehmer-Rechnung" },
      { href: "/de/kleinbetragsrechnung", label: "Kleinbetragsrechnung bis 250 €" },
    ],
    faqTitle: "Quittung erstellen: häufige Fragen",
    faqs: [
      {
        question: "Ist der Quittungsgenerator kostenlos?",
        answer:
          "Ja. Quittungen erstellen und herunterladen ist hier kostenlos und ohne Konto möglich. Jedes PDF trägt unten eine kleine Zeile „Created with invoicor.com“.",
      },
      {
        question: "Muss eine Quittung unterschrieben sein?",
        answer:
          "§ 368 BGB verlangt eine schriftliche Quittung, wenn der Zahlende sie fordert. Eine ausgedruckte Quittung unterschreiben Sie am besten; per E-Mail genügt im Alltag meist das PDF, wenn der Kunde zustimmt.",
      },
      {
        question: "Kann ich eine Quittung für eine Barzahlung erstellen?",
        answer:
          "Ja. Tragen Sie ein, wofür bezahlt wurde, setzen Sie das Zahlungsdatum und schreiben Sie „Bar erhalten“ ins Hinweisfeld. So steht auf der Quittung, wie das Geld kam.",
      },
      {
        question: "Ersetzt eine Quittung die Rechnung?",
        answer:
          "Bis 250 € brutto kann sie als Kleinbetragsrechnung zählen, wenn die Angaben aus § 33 UStDV darauf stehen. Darüber braucht ein Geschäftskunde eine vollständige Rechnung, um die Vorsteuer abzuziehen.",
      },
      {
        question: "Macht die Invoicor-App Quittungen?",
        answer:
          "Nein, die App macht nur Rechnungen. Dort markieren Sie eine Rechnung als bezahlt; eigene Quittungen erstellen Sie hier im kostenlosen Generator.",
      },
      {
        question: "Werden meine Quittungen gespeichert?",
        answer:
          "Nein. Vorschau und PDF entstehen in Ihrem Browser, Ihr Entwurf bleibt nur in diesem Browser. Bewahren Sie die heruntergeladenen PDFs auf.",
      },
    ],
  },

  estimate: {
    ...COMMON,
    meta: {
      title: "Kostenvoranschlag erstellen: kostenlos als PDF | Invoicor",
      description:
        "Kostenvoranschlag online schreiben: Leistungen, Material, Umsatzsteuer und „Gültig bis“, als PDF. Kostenlos, ohne Anmeldung, später als Rechnung.",
    },
    crumb: "Kostenvoranschlag erstellen",
    h1: "Kostenvoranschlag erstellen",
    lead: "Nennen Sie Ihrem Kunden vor dem Auftrag, was die Arbeit kostet: Positionen, Material, Steuer und wie lange der Preis gilt. Kostenlos, ohne Konto, als PDF.",
    howTitle: "In 3 Schritten zum Kostenvoranschlag",
    howDescription: "Einen Kostenvoranschlag online erstellen und als PDF herunterladen.",
    steps: [
      {
        name: "Ihr Betrieb und der Kunde",
        text: "Ihre Angaben und Ihr Logo, dann für wen der Kostenvoranschlag ist und bei Arbeiten vor Ort die Baustelle im Hinweisfeld.",
      },
      {
        name: "Die Arbeit kalkulieren",
        text: "Arbeitsstunden, Material und Anfahrt mit Menge und Preis, dazu den Steuersatz und das Datum „Gültig bis“: so lange halten Sie den Preis.",
      },
      {
        name: "Senden, später abrechnen",
        text: "PDF herunterladen und schicken. Sagt der Kunde zu, stellen Sie denselben Entwurf nach getaner Arbeit auf „Rechnung“ um.",
      },
    ],
    mustTitle: "Was in einen Kostenvoranschlag gehört",
    mustIntro:
      "Ein Kostenvoranschlag soll Ihren Kunden entscheiden lassen. Je genauer er ist, desto weniger Streit gibt es bei der Rechnung.",
    mustHave: [
      "Das Wort „Kostenvoranschlag“ und eine eigene Nummer",
      "Datum und „Gültig bis“",
      "Ihr Betrieb und der Kunde mit Anschrift",
      "Der Ort der Arbeiten, wenn er abweicht",
      "Jede Leistung mit Menge, Einheit und Preis",
      "Material getrennt von der Arbeitszeit",
      "Netto, Umsatzsteuer und Gesamtbetrag",
      "Ob der Preis verbindlich ist oder nicht",
    ],
    typesTitle: "Kostenvoranschlag, Angebot oder Festpreis?",
    types: [
      {
        title: "Kostenvoranschlag",
        text: "Ihre fachliche Schätzung der Kosten. Ohne Gewähr ist er unverbindlich, eine wesentliche Überschreitung müssen Sie aber ankündigen.",
      },
      {
        title: "Angebot",
        text: "Ein festes Angebot zu einem Preis. Nimmt der Kunde es an, ist der Vertrag zu diesem Preis geschlossen.",
      },
      {
        title: "Festpreis",
        text: "Sie übernehmen die Gewähr für den Betrag: Mehrkosten tragen Sie selbst. Schreiben Sie das ausdrücklich dazu.",
      },
    ],
    typesNote:
      "Der Generator schreibt „Kostenvoranschlag“ als Überschrift. Meinen Sie ein verbindliches Angebot, sagen Sie das im Hinweisfeld deutlich.",
    termsTitle: "Was das BGB zum Kostenanschlag sagt",
    termsText:
      "Ein Kostenvoranschlag ist nach § 632 Abs. 3 BGB im Zweifel nicht zu vergüten: Wollen Sie für einen aufwendigen Kostenvoranschlag Geld, vereinbaren Sie das vorher. Liegt dem Auftrag ein Kostenanschlag zugrunde, ohne dass Sie für seine Richtigkeit einstehen, und zeigt sich, dass die Arbeit nur mit einer wesentlichen Überschreitung möglich ist, müssen Sie das dem Kunden nach § 649 Abs. 2 BGB unverzüglich anzeigen. Der Kunde darf dann kündigen; Sie bekommen nach § 649 Abs. 1 BGB nur die bis dahin geleistete Arbeit und die nicht enthaltenen Auslagen. Ab wann eine Überschreitung „wesentlich“ ist, sagt das Gesetz nicht; die Gerichte entscheiden das im Einzelfall. Melden Sie Mehrkosten deshalb früh und schriftlich.",
    tipsTitle: "So kommen Kostenvoranschläge an",
    tips: [
      {
        title: "Kurze Gültigkeit",
        text: "Dreißig Tage sind üblich, bei schwankenden Materialpreisen weniger. Das Datum steht als „Gültig bis“ auf dem PDF.",
      },
      {
        title: "Arbeit und Material trennen",
        text: "Getrennte Positionen machen die Rechnung später nachvollziehbar. Bei Privatkunden hilft das auch beim Steuerabzug für Handwerkerleistungen.",
      },
      {
        title: "Annahme schriftlich",
        text: "Bitten Sie um eine kurze Zusage per E-Mail oder um eine Unterschrift auf dem Ausdruck, bevor Sie Material bestellen.",
      },
    ],
    vsTitle: "Dieser Generator oder die Invoicor-App?",
    vsIntro:
      "Der Generator schreibt Kostenvoranschläge. Die Invoicor-App schreibt nur Rechnungen: Den Kostenvoranschlag machen Sie hier, die Rechnung in der App oder ebenfalls hier.",
    vsCaption: "Kostenvoranschlag im Generator und Invoicor-App im Vergleich",
    compare: [
      ["Kostenvoranschläge", "Ja", "Nein, nur Rechnungen"],
      PRICE,
      WATERMARK,
      ["Positionen", "Bis zu 10", "Bis zu 50 (Pro)"],
      WHERE,
    ],
    moreTitle: "Nach der Zusage: die Rechnung",
    moreBefore: "Für die Rechnung nach dem Auftrag gibt es passende",
    moreAfter: ", zum Beispiel:",
    useCases: [
      { href: "/de/vorlagen/rechnung-lohn-und-material", label: "Rechnung mit Lohn und Material" },
      { href: "/de/vorlagen/anzahlungsrechnung", label: "Anzahlungsrechnung" },
      { href: "/de/vorlagen/schlussrechnung", label: "Schlussrechnung" },
      { href: "/de/handwerkerrechnung", label: "Handwerkerrechnung (§ 35a)" },
    ],
    faqTitle: "Kostenvoranschlag erstellen: häufige Fragen",
    faqs: [
      {
        question: "Ist der Generator für Kostenvoranschläge kostenlos?",
        answer:
          "Ja. Kostenvoranschläge erstellen und herunterladen ist kostenlos und ohne Konto möglich. Jedes PDF trägt unten eine kleine Zeile „Created with invoicor.com“.",
      },
      {
        question: "Ist ein Kostenvoranschlag verbindlich?",
        answer:
          "Ohne Gewähr nicht: Er ist eine Schätzung. Zeichnet sich eine wesentliche Überschreitung ab, müssen Sie den Kunden nach § 649 BGB unverzüglich informieren. Übernehmen Sie die Gewähr, gilt der Betrag wie ein Festpreis.",
      },
      {
        question: "Darf ich für den Kostenvoranschlag Geld verlangen?",
        answer:
          "Nur wenn Sie es vorher vereinbaren. Nach § 632 Abs. 3 BGB ist ein Kostenanschlag im Zweifel nicht zu vergüten.",
      },
      {
        question: "Wie wird aus dem Kostenvoranschlag eine Rechnung?",
        answer:
          "Stellen Sie im selben Entwurf unter „Dokument“ auf „Rechnung“ um: Ihre Positionen bleiben, Überschrift, Nummer und Daten ändern sich. Passen Sie die Mengen an den tatsächlichen Aufwand an.",
      },
      {
        question: "Macht die Invoicor-App Kostenvoranschläge?",
        answer:
          "Nein, die App macht nur Rechnungen. Kostenvoranschläge erstellen Sie hier im kostenlosen Generator.",
      },
    ],
  },

  proforma: {
    ...COMMON,
    meta: {
      title: "Proforma-Rechnung erstellen: kostenlos als PDF | Invoicor",
      description:
        "Proforma-Rechnung online schreiben: Waren, Preise, Steuer und Zahlungsdaten als PDF, für Vorkasse oder Versand. Kostenlos, ohne Anmeldung.",
    },
    crumb: "Proforma-Rechnung erstellen",
    h1: "Proforma-Rechnung erstellen",
    lead: "Schicken Sie vor der Lieferung eine Proforma-Rechnung: was der Käufer bekommt, zu welchem Preis und wie er vorab zahlt. Kostenlos, ohne Konto, in 38 Währungen.",
    howTitle: "In 3 Schritten zur Proforma-Rechnung",
    howDescription: "Eine Proforma-Rechnung online erstellen und als PDF herunterladen.",
    steps: [
      {
        name: "Ihr Betrieb und der Käufer",
        text: "Ihre Angaben, Steuernummer und Logo, dann Firma, Anschrift und gegebenenfalls USt-IdNr. des Käufers.",
      },
      {
        name: "Waren oder Leistungen",
        text: "Jede Position mit klarer Beschreibung, Menge und Preis, den Steuersatz und Ihre Bankverbindung oder Ihren Zahlungslink.",
      },
      {
        name: "Senden, dann richtig abrechnen",
        text: "PDF herunterladen und schicken. Nach Zahlung oder Lieferung folgt die echte Rechnung mit eigener Rechnungsnummer.",
      },
    ],
    mustTitle: "Was auf eine Proforma-Rechnung gehört",
    mustIntro:
      "Sie sieht aus wie eine Rechnung, ist aber keine. Machen Sie das deutlich und geben Sie dem Käufer alles, was er für Freigabe und Zahlung braucht.",
    mustHave: [
      "Das Wort „Proforma-Rechnung“ und eine eigene Nummer",
      "Datum und, wenn sinnvoll, wie lange sie gilt",
      "Ihr Betrieb und der Käufer mit Anschrift",
      "Genaue Beschreibung, Menge und Preis jeder Position",
      "Netto, Umsatzsteuer und Gesamtbetrag",
      "Zahlungsbedingungen und Bankverbindung",
      "Bei Waren: Gewicht, Herkunft und Lieferbedingungen im Hinweisfeld",
      "Der Hinweis, dass die Rechnung folgt",
    ],
    typesTitle: "Proforma, Rechnung oder Kostenvoranschlag?",
    types: [
      {
        title: "Proforma-Rechnung",
        text: "Vor Lieferung oder Zahlung: zeigt die künftige Rechnung, damit der Käufer zahlen oder einführen kann.",
      },
      {
        title: "Rechnung",
        text: "Nach der Leistung: mit allen Pflichtangaben nach § 14 UStG, berechtigt den Kunden zum Vorsteuerabzug.",
      },
      {
        title: "Kostenvoranschlag",
        text: "Eine Schätzung, bevor überhaupt beauftragt wird. Die Proforma kommt erst, wenn der Kauf feststeht.",
      },
    ],
    typesNote:
      "Eine Proforma-Rechnung ersetzt nie die Rechnung: Ihr Kunde kann daraus keine Vorsteuer ziehen, und Sie buchen sie nicht als Umsatz.",
    termsTitle: "Wofür man eine Proforma-Rechnung braucht",
    termsText:
      "Am häufigsten für Vorkasse: Der Käufer, oft im Ausland, will vor der Zahlung ein Dokument mit Preis und Bankverbindung für seine Freigabe. Im Warenversand dient sie als Wertangabe, wenn keine Rechnung entsteht, etwa bei kostenlosen Mustern oder Ersatzlieferungen; welche Angaben der Zoll im Einzelfall verlangt, klären Sie mit Ihrem Spediteur oder beim Zoll. Weil die Proforma-Rechnung keine Rechnung im Sinne von § 14 UStG ist, gehört sie nicht in Ihre Rechnungsnummernfolge, und Ihr Kunde darf aus ihr keine Vorsteuer abziehen. Nach der Lieferung oder Leistung schreiben Sie die echte Rechnung mit eigener Nummer.",
    tipsTitle: "Ordnung bei Proforma-Rechnungen",
    tips: [
      {
        title: "Eigenes Präfix",
        text: "Der Generator stellt beim Wechsel auf „Proforma-Rechnung“ das Präfix PRO ein, damit keine Lücke in Ihren Rechnungsnummern entsteht.",
      },
      {
        title: "Gleiche Positionen in der Rechnung",
        text: "Übernehmen Sie Beschreibung und Preise in die echte Rechnung, damit der Käufer beide Belege abgleichen kann.",
      },
      {
        title: "Währung des Käufers",
        text: "Für Kunden im Ausland stellen Sie die Proforma in ihrer Währung aus; 38 Währungen stehen zur Wahl.",
      },
    ],
    vsTitle: "Dieser Generator oder die Invoicor-App?",
    vsIntro:
      "Der Generator schreibt Proforma-Rechnungen. Die Invoicor-App schreibt nur Rechnungen: Die Proforma machen Sie hier, die Rechnung danach in der App oder hier.",
    vsCaption: "Proforma-Rechnung im Generator und Invoicor-App im Vergleich",
    compare: [
      ["Proforma-Rechnungen", "Ja", "Nein, nur Rechnungen"],
      PRICE,
      WATERMARK,
      ["Währungen", "38", "38"],
      WHERE,
    ],
    moreTitle: "Nach der Proforma: die Rechnung",
    moreBefore: "Für die echte Rechnung danach gibt es passende",
    moreAfter: ", zum Beispiel:",
    useCases: [
      { href: "/de/vorlagen/handelsrechnung", label: "Handelsrechnung" },
      { href: "/de/vorlagen/anzahlungsrechnung", label: "Anzahlungsrechnung" },
      { href: "/de/rechnung-pflichtangaben", label: "Pflichtangaben einer Rechnung" },
    ],
    faqTitle: "Proforma-Rechnung erstellen: häufige Fragen",
    faqs: [
      {
        question: "Ist der Generator für Proforma-Rechnungen kostenlos?",
        answer:
          "Ja, ohne Konto und ohne Kosten. Jedes PDF trägt unten eine kleine Zeile „Created with invoicor.com“.",
      },
      {
        question: "Ist eine Proforma-Rechnung eine Rechnung?",
        answer:
          "Nein. Sie kündigt eine Rechnung an, erfüllt aber nicht die Rolle einer Rechnung nach § 14 UStG: kein Vorsteuerabzug, keine Buchung als Umsatz. Nach Lieferung oder Zahlung folgt die echte Rechnung.",
      },
      {
        question: "Braucht eine Proforma-Rechnung eine Rechnungsnummer?",
        answer:
          "Sie bekommt eine eigene Nummer aus einer anderen Folge, zum Beispiel PRO-0001, damit Ihre Rechnungsnummern lückenlos bleiben.",
      },
      {
        question: "Kann ich daraus später die Rechnung machen?",
        answer:
          "Ja. Stellen Sie im selben Entwurf unter „Dokument“ auf „Rechnung“ um: Überschrift und Nummer ändern sich, die Positionen bleiben.",
      },
      {
        question: "Macht die Invoicor-App Proforma-Rechnungen?",
        answer:
          "Nein, die App macht nur Rechnungen. Proforma-Rechnungen erstellen Sie hier im kostenlosen Generator.",
      },
    ],
  },

  credit_note: {
    ...COMMON,
    meta: {
      title: "Gutschrift erstellen: Rechnungskorrektur als PDF | Invoicor",
      description:
        "Gutschrift oder Rechnungskorrektur online schreiben, mit Bezug auf die Originalrechnung, als PDF. Kostenlos, ohne Anmeldung, mit Hinweis zu § 14 UStG.",
    },
    crumb: "Gutschrift erstellen",
    h1: "Gutschrift erstellen",
    lead: "Korrigieren Sie eine zu hohe oder falsche Rechnung mit einer Gutschrift: was gutgeschrieben wird, warum und zu welcher Rechnung. Kostenlos, ohne Konto, als PDF.",
    howTitle: "In 3 Schritten zur Gutschrift",
    howDescription:
      "Eine Gutschrift (Rechnungskorrektur) online erstellen und als PDF herunterladen.",
    steps: [
      {
        name: "Dieselben Angaben wie auf der Rechnung",
        text: "Ihr Betrieb mit Steuernummer und der Kunde, genau wie auf der Originalrechnung.",
      },
      {
        name: "Was gutgeschrieben wird",
        text: "Die Positionen oder den Betrag zum ursprünglichen Preis und Steuersatz, im Hinweisfeld die Nummer der Originalrechnung und den Grund.",
      },
      {
        name: "Senden und ablegen",
        text: "PDF herunterladen, dem Kunden schicken und zusammen mit der Originalrechnung aufbewahren.",
      },
    ],
    mustTitle: "Was auf die Gutschrift gehört",
    mustIntro:
      "Die Korrektur muss sich eindeutig auf die ursprüngliche Rechnung beziehen. Diese Angaben machen sie für beide Seiten buchbar.",
    mustHave: [
      "Eine eigene Nummer und das Ausstellungsdatum",
      "Nummer und Datum der Originalrechnung",
      "Ihr Betrieb und der Kunde wie auf der Rechnung",
      "Der Grund: Rücksendung, Preisfehler, Storno, Nachlass",
      "Die gutgeschriebenen Positionen oder Beträge",
      "Der Steuersatz der Originalrechnung",
      "Netto, Umsatzsteuer und Gesamtbetrag der Korrektur",
      "Ob Sie erstatten oder mit der nächsten Rechnung verrechnen",
    ],
    typesTitle: "Gutschrift ist nicht gleich Gutschrift",
    types: [
      {
        title: "Kaufmännische Gutschrift",
        text: "Sie korrigieren Ihre eigene Rechnung nach unten. Das meinen die meisten, und das macht dieser Generator.",
      },
      {
        title: "Gutschrift nach § 14 UStG",
        text: "Der Kunde rechnet über Ihre Leistung ab (Abrechnungsgutschrift). Nur sie heißt steuerlich „Gutschrift“.",
      },
      {
        title: "Stornorechnung",
        text: "Hebt eine Rechnung ganz auf, meist mit denselben Beträgen. Danach folgt eine neue, richtige Rechnung.",
      },
    ],
    typesNote:
      "Wegen der Verwechslungsgefahr schreiben viele Betriebe zusätzlich „Rechnungskorrektur zu Rechnung Nr. …“ ins Hinweisfeld. Das schafft Klarheit, auch wenn die Überschrift „Gutschrift“ lautet.",
    termsTitle: "Die Gutschrift im Umsatzsteuerrecht",
    termsText:
      "Steuerlich ist eine Gutschrift nach § 14 Abs. 2 UStG eine Rechnung, die der Leistungsempfänger ausstellt; sie muss dann das Wort „Gutschrift“ tragen. Im Alltag heißt aber auch die Korrektur der eigenen Rechnung so. Das BMF hat mit Schreiben vom 25. Oktober 2013 klargestellt, dass eine solche kaufmännische Gutschrift keine Gutschrift im umsatzsteuerlichen Sinn ist und die Bezeichnung allein keine Steuerschuld nach § 14c UStG auslöst (Abschnitt 14.3 UStAE). Für die Korrektur selbst gilt § 31 Abs. 5 UStDV: Ein Dokument, das sich spezifisch und eindeutig auf die Rechnung bezieht, reicht, um fehlende oder falsche Angaben zu berichtigen. Ändert sich der Betrag, berichtigen Sie die Umsatzsteuer für den Zeitraum der Änderung. Wie das bei E-Rechnungen an Unternehmen läuft, besprechen Sie mit Ihrem Steuerberater.",
    tipsTitle: "Sauber korrigieren",
    tips: [
      {
        title: "Die Rechnung nie ändern",
        text: "Eine verschickte Rechnung bleibt, wie sie ist: Ihr Kunde hat sie vielleicht schon gebucht. Die Gutschrift erledigt den Rest.",
      },
      {
        title: "Gleicher Steuersatz",
        text: "Schreiben Sie die Gutschrift mit dem Steuersatz der Originalrechnung, sonst passen die Steuerbeträge nicht zusammen.",
      },
      {
        title: "Kein Zahlungsziel",
        text: "Der Generator blendet das Fälligkeitsdatum aus, sobald Sie „Gutschrift“ wählen. Schreiben Sie stattdessen, ob Sie erstatten oder verrechnen.",
      },
    ],
    vsTitle: "Dieser Generator oder die Invoicor-App?",
    vsIntro:
      "Der Generator schreibt Gutschriften. In der Invoicor-App, die nur Rechnungen macht, ist eine gesendete Rechnung gesperrt: Sie markieren sie als storniert und duplizieren sie für die richtige Fassung.",
    vsCaption: "Gutschrift im Generator und Invoicor-App im Vergleich",
    compare: [
      ["Gutschriften", "Ja", "Nein: Rechnung stornieren und duplizieren"],
      PRICE,
      WATERMARK,
      ["Rechnungsverlauf und Status", "Nein", "Entwurf, gesendet, bezahlt, überfällig, storniert"],
      WHERE,
    ],
    moreTitle: "Die richtige Rechnung danach",
    moreBefore: "Für die neue Rechnung nach der Korrektur gibt es passende",
    moreAfter: ", zum Beispiel:",
    useCases: [
      { href: "/de/vorlagen/rechnung-dienstleistung", label: "Rechnung für Dienstleistungen" },
      { href: "/de/vorlagen/handelsrechnung", label: "Handelsrechnung" },
      { href: "/de/rechnung-pflichtangaben", label: "Pflichtangaben einer Rechnung" },
    ],
    faqTitle: "Gutschrift erstellen: häufige Fragen",
    faqs: [
      {
        question: "Ist der Generator für Gutschriften kostenlos?",
        answer:
          "Ja, ohne Konto und ohne Kosten. Jedes PDF trägt unten eine kleine Zeile „Created with invoicor.com“.",
      },
      {
        question: "Darf ich die Korrektur „Gutschrift“ nennen?",
        answer:
          "Ja. Nach dem BMF-Schreiben vom 25. Oktober 2013 löst die Bezeichnung allein keine zusätzliche Steuerschuld aus. Eindeutiger wird es mit „Rechnungskorrektur zu Rechnung Nr. …“ im Hinweisfeld.",
      },
      {
        question: "Müssen die Beträge negativ sein?",
        answer:
          "Das handhaben Betriebe unterschiedlich. Viele zeigen positive Beträge unter der Überschrift „Gutschrift“, die schon sagt, dass sie die Rechnung mindern. Richten Sie sich nach Ihrem Steuerberater.",
      },
      {
        question: "Wann brauche ich eine Gutschrift statt einer neuen Rechnung?",
        answer:
          "Wenn eine verschickte Rechnung zu hoch war: Rücksendung, Preisfehler, Nachlass oder ein abgesagter Teil des Auftrags. Stimmt die ganze Rechnung nicht, stornieren Sie sie und schreiben eine neue.",
      },
      {
        question: "Macht die Invoicor-App Gutschriften?",
        answer:
          "Nein, die App macht nur Rechnungen. Dort stornieren Sie eine gesendete Rechnung und duplizieren sie; die Gutschrift selbst erstellen Sie hier.",
      },
    ],
  },

  delivery_note: {
    ...COMMON,
    meta: {
      title: "Lieferschein erstellen: kostenlos online als PDF | Invoicor",
      description:
        "Lieferschein online schreiben: Artikel, Mengen und Lieferadresse ohne Preise, als PDF zum Ausdrucken und Unterschreiben. Kostenlos, ohne Anmeldung.",
    },
    crumb: "Lieferschein erstellen",
    h1: "Lieferschein erstellen",
    lead: "Legen Sie jeder Lieferung einen Lieferschein bei: was geliefert wird und wie viel, ohne Preise. Kostenlos, ohne Konto, als PDF zum Ausdrucken oder Mitschicken.",
    howTitle: "In 3 Schritten zum Lieferschein",
    howDescription: "Einen Lieferschein online erstellen und als PDF herunterladen.",
    steps: [
      {
        name: "Ihr Betrieb und die Lieferadresse",
        text: "Ihre Angaben oben, der Kunde und die Anschrift, an die geliefert wird, im Feld „Lieferadresse“.",
      },
      {
        name: "Was geliefert wird",
        text: "Jeder Artikel mit Menge. Preise und Summen erscheinen auf dem Lieferschein nicht, nur Artikel und Mengen.",
      },
      {
        name: "Ausdrucken oder mitschicken",
        text: "PDF herunterladen und dem Paket beilegen oder bei der Übergabe vorlegen. Platz für eine Unterschrift lassen Sie im Hinweisfeld.",
      },
    ],
    mustTitle: "Was auf einen Lieferschein gehört",
    mustIntro:
      "Das Gesetz schreibt keinen bestimmten Inhalt vor. Diese Angaben machen den Lieferschein für Empfänger und Rechnung brauchbar.",
    mustHave: [
      "Das Wort „Lieferschein“ und eine eigene Nummer",
      "Lieferdatum",
      "Ihr Betrieb und der Besteller",
      "Die Lieferadresse, wenn sie abweicht",
      "Jeder Artikel mit Bezeichnung und Menge",
      "Bestell- oder Auftragsnummer des Kunden",
      "Anzahl der Pakete oder Paletten",
      "Platz für Unterschrift und Datum des Empfängers",
    ],
    typesTitle: "Lieferschein, Rechnung oder Packliste?",
    types: [
      {
        title: "Lieferschein",
        text: "Begleitet die Ware: was geliefert wurde, ohne Preise. Der Empfänger bestätigt den Erhalt.",
      },
      {
        title: "Rechnung",
        text: "Fordert die Zahlung, mit Preisen, Steuer und allen Pflichtangaben. Sie kann auf den Lieferschein verweisen.",
      },
      {
        title: "Packliste",
        text: "Listet den Inhalt einzelner Pakete. Bei kleinen Sendungen übernimmt der Lieferschein diese Rolle.",
      },
    ],
    typesNote:
      "Preise bleiben vom Lieferschein fern, weil der Empfänger oft nicht der Zahlende ist: das Lager, die Baustelle oder der Beschenkte.",
    termsTitle: "Lieferschein und Rechnung zusammen",
    termsText:
      "Eine Rechnung darf nach § 31 Abs. 1 UStDV aus mehreren Dokumenten bestehen. Das Dokument mit Entgelt und Steuerbetrag muss dann die anderen Dokumente bezeichnen, aus denen sich die übrigen Pflichtangaben ergeben, und alle müssen bei Ihnen und beim Kunden vorhanden sein. So kann ein Lieferschein zum Beispiel die gelieferten Artikel genau beschreiben, während die Rechnung auf „Lieferschein Nr. DEL-0042 vom 3. März“ verweist. Das Lieferdatum, das § 14 Abs. 4 UStG auf der Rechnung verlangt, steht damit schon auf dem Lieferschein fest. Wollen Sie diesen Weg gehen, halten Sie die Nummern beider Belege eindeutig und schicken Sie den Lieferschein mit.",
    tipsTitle: "Gute Gewohnheiten beim Liefern",
    tips: [
      {
        title: "Unterschrift einholen",
        text: "Eine Zeile wie „Ware vollständig und unbeschädigt erhalten“ mit Name, Datum und Unterschrift erspart späteren Streit.",
      },
      {
        title: "Teillieferungen kennzeichnen",
        text: "Schreiben Sie „Teillieferung 1 von 2“ ins Hinweisfeld, wenn ein Auftrag in mehreren Lieferungen kommt.",
      },
      {
        title: "Dann die Rechnung",
        text: "Stellen Sie denselben Entwurf nach der Lieferung auf „Rechnung“ um: Die Artikel bleiben, Preise und Summen erscheinen wieder.",
      },
    ],
    vsTitle: "Dieser Generator oder die Invoicor-App?",
    vsIntro:
      "Der Generator schreibt Lieferscheine. Die Invoicor-App schreibt nur Rechnungen: Den Lieferschein machen Sie hier, die Rechnung danach in der App oder hier.",
    vsCaption: "Lieferschein im Generator und Invoicor-App im Vergleich",
    compare: [
      ["Lieferscheine", "Ja, ohne Preise", "Nein, nur Rechnungen"],
      PRICE,
      WATERMARK,
      ["Gespeicherte Kunden und Leistungen", "Nur in diesem Browser", "Ja, in Ihrem Konto"],
      WHERE,
    ],
    moreTitle: "Nach der Lieferung: die Rechnung",
    moreBefore: "Für die Rechnung nach der Lieferung gibt es passende",
    moreAfter: ", zum Beispiel:",
    useCases: [
      { href: "/de/vorlagen/handelsrechnung", label: "Handelsrechnung" },
      { href: "/de/vorlagen/teilrechnung", label: "Teilrechnung" },
      { href: "/de/vorlagen/schlussrechnung", label: "Schlussrechnung" },
    ],
    faqTitle: "Lieferschein erstellen: häufige Fragen",
    faqs: [
      {
        question: "Ist der Lieferschein-Generator kostenlos?",
        answer:
          "Ja, ohne Konto und ohne Kosten. Jedes PDF trägt unten eine kleine Zeile „Created with invoicor.com“.",
      },
      {
        question: "Stehen Preise auf dem Lieferschein?",
        answer:
          "Nein. Wählen Sie „Lieferschein“, blendet der Generator Preisspalten und Summen aus; nur Artikel und Mengen erscheinen.",
      },
      {
        question: "Ist ein Lieferschein Pflicht?",
        answer:
          "Für den Lieferschein selbst gibt es in Deutschland keine allgemeine gesetzliche Pflicht. Viele Kunden verlangen ihn aber für ihre Wareneingangskontrolle, und er belegt Ihr Lieferdatum.",
      },
      {
        question: "Wie bekomme ich eine Unterschrift?",
        answer:
          "Drucken Sie das PDF aus oder zeigen Sie es auf dem Handy und lassen Sie den Empfänger mit Namen unterschreiben. Eine Zeile wie „Erhalten am … von …“ im Hinweisfeld hilft.",
      },
      {
        question: "Macht die Invoicor-App Lieferscheine?",
        answer:
          "Nein, die App macht nur Rechnungen. Lieferscheine erstellen Sie hier, die Rechnung in der App oder ebenfalls hier.",
      },
    ],
  },

  work_order: {
    ...COMMON,
    meta: {
      title: "Arbeitsauftrag erstellen: Vorlage als PDF | Invoicor",
      description:
        "Arbeitsauftrag online schreiben: Aufgaben, Material, Stunden und Fertigstellung als PDF zum Unterschreiben. Kostenlos, ohne Anmeldung, später als Rechnung.",
    },
    crumb: "Arbeitsauftrag erstellen",
    h1: "Arbeitsauftrag erstellen",
    lead: "Halten Sie vor Arbeitsbeginn fest, was zu tun ist: Aufgaben, Material, Stunden und bis wann. Kostenlos, ohne Konto, als PDF für Kunde oder Mitarbeiter.",
    howTitle: "In 3 Schritten zum Arbeitsauftrag",
    howDescription: "Einen Arbeitsauftrag online erstellen und als PDF herunterladen.",
    steps: [
      {
        name: "Ihr Betrieb und der Kunde",
        text: "Ihre Angaben, dann der Kunde und im Hinweisfeld die Einsatzadresse und wer vor Ort Ansprechpartner ist.",
      },
      {
        name: "Die Arbeit beschreiben",
        text: "Aufgaben, Material und geplante Stunden, mit Preisen, wenn sie vereinbart sind, und das Fertigstellungsdatum.",
      },
      {
        name: "Herunterladen, später abrechnen",
        text: "PDF für den Einsatz oder die Freigabe durch den Kunden herunterladen. Nach der Arbeit stellen Sie denselben Entwurf auf „Rechnung“ um.",
      },
    ],
    mustTitle: "Was in einen Arbeitsauftrag gehört",
    mustIntro:
      "Ein guter Arbeitsauftrag beantwortet vorab die Fragen, die sonst auf der Baustelle oder bei der Rechnung kommen.",
    mustHave: [
      "Das Wort „Arbeitsauftrag“ und eine Auftragsnummer",
      "Datum und Fertigstellungstermin",
      "Kunde und Einsatzort",
      "Die Aufgaben, Schritt für Schritt",
      "Material und Ersatzteile",
      "Geplante Stunden und vereinbarte Preise",
      "Ansprechpartner und Zugang vor Ort",
      "Platz für die Unterschrift des Kunden",
    ],
    typesTitle: "Arbeitsauftrag, Arbeitsbericht oder Rechnung?",
    types: [
      {
        title: "Arbeitsauftrag",
        text: "Vor der Arbeit: was getan werden soll, vom Büro an den Monteur oder vom Kunden freigegeben.",
      },
      {
        title: "Arbeitsbericht",
        text: "Nach der Arbeit: was tatsächlich getan wurde, mit Stunden und Material, oft vom Kunden abgezeichnet.",
      },
      {
        title: "Rechnung",
        text: "Fordert die Bezahlung, mit den Pflichtangaben nach § 14 UStG und dem Zeitpunkt der Leistung.",
      },
    ],
    typesNote:
      "Manche Betriebe nutzen den Arbeitsauftrag nur intern, andere lassen ihn vom Kunden vor Arbeitsbeginn unterschreiben. Der Generator passt für beides.",
    termsTitle: "Vom Auftrag zur Rechnung für Privatkunden",
    termsText:
      "Arbeiten Sie im Haushalt eines Privatkunden, kann er 20 % der Arbeitskosten von der Steuer abziehen (§ 35a EStG). Dafür braucht er eine Rechnung, auf der die Arbeitskosten erkennbar sind, und er muss auf Ihr Konto überweisen, nicht bar zahlen. Planen Sie das schon im Arbeitsauftrag ein: Arbeitszeit, Anfahrt und Material als getrennte Positionen machen die spätere Rechnung einfach. Halten Sie im Arbeitsauftrag auch fest, wann die Arbeit fertig war, denn der Zeitpunkt der Leistung gehört nach § 14 Abs. 4 UStG auf die Rechnung.",
    tipsTitle: "Gute Gewohnheiten",
    tips: [
      {
        title: "Freigabe vor Beginn",
        text: "Lassen Sie den Kunden den Auftrag unterschreiben, bevor Sie anfangen, vor allem bei Preisen nach Aufwand.",
      },
      {
        title: "Änderungen notieren",
        text: "Kommt vor Ort Arbeit dazu, schreiben Sie sie auf und lassen Sie sie bestätigen. So passt die Rechnung später.",
      },
      {
        title: "Fotos und Notizen",
        text: "Ein Foto vom Zustand vorher und nachher und eine kurze Notiz im Hinweisfeld klären viele Rückfragen.",
      },
    ],
    vsTitle: "Dieser Generator oder die Invoicor-App?",
    vsIntro:
      "Der Generator schreibt Arbeitsaufträge. Die Invoicor-App schreibt nur Rechnungen: Den Auftrag machen Sie hier, die Rechnung nach der Arbeit in der App oder hier.",
    vsCaption: "Arbeitsauftrag im Generator und Invoicor-App im Vergleich",
    compare: [
      ["Arbeitsaufträge", "Ja", "Nein, nur Rechnungen"],
      ["Daraus eine Rechnung machen", "Denselben Entwurf umstellen", "Rechnung in der App anlegen"],
      PRICE,
      WATERMARK,
      WHERE,
    ],
    moreTitle: "Nach dem Einsatz: die Rechnung",
    moreBefore: "Für die Rechnung nach der Arbeit gibt es passende",
    moreAfter: ", zum Beispiel:",
    useCases: [
      { href: "/de/vorlagen/rechnung-lohn-und-material", label: "Rechnung mit Lohn und Material" },
      { href: "/de/vorlagen/stundenrechnung", label: "Stundenrechnung" },
      { href: "/de/handwerkerrechnung", label: "Handwerkerrechnung (§ 35a)" },
      { href: "/de/vorlagen/rechnung-heizung-sanitaer", label: "Rechnung Heizung und Sanitär" },
    ],
    faqTitle: "Arbeitsauftrag erstellen: häufige Fragen",
    faqs: [
      {
        question: "Ist der Generator für Arbeitsaufträge kostenlos?",
        answer:
          "Ja, ohne Konto und ohne Kosten. Jedes PDF trägt unten eine kleine Zeile „Created with invoicor.com“.",
      },
      {
        question: "Gehören Preise auf den Arbeitsauftrag?",
        answer:
          "Das können sie. Viele Betriebe nennen vereinbarte Preise oder geschätzte Stunden, damit der Kunde Umfang und Kosten zusammen freigibt; interne Aufträge lassen sie oft weg.",
      },
      {
        question: "Wer unterschreibt den Arbeitsauftrag?",
        answer:
          "Meist der Kunde, um die Arbeit freizugeben, manchmal auch der Monteur nach Abschluss. Die Unterschriftszeilen schreiben Sie ins Hinweisfeld.",
      },
      {
        question: "Wie wird daraus eine Rechnung?",
        answer:
          "Stellen Sie denselben Entwurf unter „Dokument“ auf „Rechnung“ um: Positionen bleiben, Überschrift, Nummer und Daten ändern sich. Passen Sie Stunden und Material an den tatsächlichen Aufwand an.",
      },
      {
        question: "Macht die Invoicor-App Arbeitsaufträge?",
        answer:
          "Nein, die App macht nur Rechnungen. Arbeitsaufträge erstellen Sie hier, die Rechnung in der App oder ebenfalls hier.",
      },
    ],
  },
};
