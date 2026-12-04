import type { DocPageKey } from "./documents-en";
import type { GeneratorDict } from "./en";

/**
 * The document generator pages in Polish (G2–G10 pl): the same tool as /pl/wystaw-fakture, opened
 * in that document's mode, with text written for Poland (not translated). B2B invoices in Poland go
 * through the KSeF, which Invoicor doesn't connect to, so only documents that aren't invoices are
 * offered: pokwitowanie, kosztorys, faktura proforma (outside the KSeF per the Ministry of
 * Finance), zamówienie and dowód dostawy. Nota kredytowa, zestawienie salda and zlecenie pracy are
 * parked: seo/pages/G-generators.csv. Facts checked 2026-11-29 on ksef.podatki.gov.pl and the
 * Kodeks cywilny.
 */
type Page = GeneratorDict["page"];

const COMMON = {
  home: "Strona główna",
  eyebrow: "Za darmo · bez rejestracji",
  howEyebrow: "Jak to działa",
  mustEyebrow: "Lista kontrolna",
  typesEyebrow: "Podstawy",
  termsEyebrow: "Warto wiedzieć",
  tipsEyebrow: "Dobre nawyki",
  vsEyebrow: "Twój wybór",
  vsGenerator: "Generator",
  vsApp: "Aplikacja",
  moreEyebrow: "Wzory",
  moreLink: "wzory faktur",
  moreEnglishNote: "Te wzory są na razie dostępne po angielsku.",
  faqEyebrow: "FAQ",
  mustNote: "",
} satisfies Partial<Page>;

const PRICE: [string, string, string] = ["Cena", "Za darmo", "{n} faktury za darmo, potem plan"];
const WATERMARK: [string, string, string] = [
  "Znak wodny",
  "Mała linijka „Created with invoicor.com”",
  "Brak",
];
const WHERE: [string, string, string] = ["Gdzie", "Dowolna przeglądarka", "iPhone i iPad"];
const KSEF: [string, string, string] = ["E-faktura w KSeF", "Nie", "Nie"];
const FREE = (what: string) => ({
  question: `Czy generator ${what} jest darmowy?`,
  answer:
    "Tak, bez konta i bez opłat. Każdy PDF ma na dole małą linijkę „Created with invoicor.com”.",
});
const MORE = [
  { href: "/templates/deposit-invoice", label: "Deposit invoice (zaliczkowa)" },
  { href: "/templates/service-invoice", label: "Service invoice" },
  { href: "/templates/sales-invoice", label: "Sales invoice" },
];

export const DOC_PAGES_PL: Partial<Record<DocPageKey, Page>> = {
  receipt: {
    ...COMMON,
    meta: {
      title: "Pokwitowanie zapłaty online za darmo w PDF | Invoicor",
      description:
        "Wystaw pokwitowanie odbioru zapłaty online: kwota, data, za co i jak zapłacono, w PDF z Twoim logo. Za darmo, bez rejestracji. Na podstawie art. 462 KC.",
    },
    crumb: "Pokwitowanie zapłaty",
    h1: "Pokwitowanie zapłaty",
    lead: "Potwierdź na piśmie, że otrzymałeś pieniądze: ile, kiedy, za co i w jaki sposób. Za darmo, bez konta, w PDF do wysłania lub wydrukowania.",
    howTitle: "Pokwitowanie w 3 krokach",
    howDescription: "Wystawić pokwitowanie zapłaty online i pobrać je w PDF.",
    steps: [
      {
        name: "Twoja firma i płacący",
        text: "Nazwa, adres i NIP, a potem kto zapłacił. Z logo pokwitowanie wygląda jak reszta Twoich dokumentów.",
      },
      {
        name: "Za co zapłacono",
        text: "Każda pozycja z ilością i ceną, data płatności, a w uwagach podstawa zapłaty, np. numer faktury lub umowy.",
      },
      {
        name: "Pobierz PDF",
        text: "Wybierz wzór, sprawdź podgląd i pobierz. Wyślij mailem albo wydrukuj i podpisz.",
      },
    ],
    mustTitle: "Co powinno być na pokwitowaniu",
    mustIntro:
      "Przepisy nie narzucają jednego wzoru. Te dane sprawiają, że pokwitowanie jest dobrym dowodem zapłaty.",
    mustHave: [
      "Słowo „Pokwitowanie” i własny numer",
      "Data i miejsce przyjęcia zapłaty",
      "Dane obu stron",
      "Kwota, a w uwagach także słownie",
      "Za co zapłacono: faktura, umowa, usługa",
      "Sposób zapłaty: gotówka, karta, przelew",
      "Podpis przyjmującego zapłatę",
      "Informacja, czy dług został spłacony w całości",
    ],
    typesTitle: "Pokwitowanie, paragon czy faktura?",
    types: [
      {
        title: "Faktura",
        text: "Dokument podatkowy. Dla firm od 2026 r. wystawiana w KSeF, czego Invoicor nie robi.",
      },
      {
        title: "Paragon fiskalny",
        text: "Z kasy rejestrującej przy sprzedaży osobom prywatnym, gdy kasa jest obowiązkowa.",
      },
      {
        title: "Pokwitowanie",
        text: "Potwierdza, że wierzyciel otrzymał zapłatę. Nie zastępuje faktury ani paragonu.",
      },
    ],
    typesNote:
      "Jeśli wcześniej wystawiłeś fakturę, podaj jej numer w uwagach („Zapłata za fakturę FV 42/2026”). Dokumenty będą wtedy powiązane.",
    termsTitle: "Prawo do pokwitowania: art. 462 Kodeksu cywilnego",
    termsText:
      "Zgodnie z art. 462 § 1 Kodeksu cywilnego dłużnik, który spełnia świadczenie, może żądać od wierzyciela pokwitowania. Jeśli ma w tym interes, może żądać go w szczególnej formie. Pokwitowanie jest dowodem, że zapłata nastąpiła, i chroni płacącego przed późniejszymi roszczeniami. Nie jest to jednak dokument podatkowy: nie zastępuje faktury, która dla firm w Polsce jest wystawiana w KSeF, ani paragonu z kasy fiskalnej, jeśli sprzedajesz osobom prywatnym i masz obowiązek używać kasy. Pokwitowanie z tego generatora sprawdzi się np. przy przyjęciu zaliczki, zapłaty gotówką za fakturę lub zwrotu pieniędzy.",
    tipsTitle: "Numeruj, wysyłaj, przechowuj",
    tips: [
      {
        title: "Osobna numeracja",
        text: "Nadaj pokwitowaniom własny prefiks, np. REC-0001, żeby nie myliły się z numerami faktur. Generator zmienia prefiks po wybraniu „Pokwitowanie”.",
      },
      {
        title: "Gotówka? Od razu",
        text: "Przy płatności gotówką pokwitowanie bywa jedynym dowodem. Wpisz „Otrzymano gotówką dnia …” w uwagach.",
      },
      {
        title: "Zachowaj kopię",
        text: "Zapisz każdy PDF. Jeśli płacący zgubi swój egzemplarz, masz ten sam dokument.",
      },
    ],
    vsTitle: "Ten generator czy aplikacja Invoicor?",
    vsIntro:
      "Generator wystawia pokwitowania. Aplikacja Invoicor tworzy tylko faktury w PDF, które w Polsce nie zastępują e-faktury w KSeF.",
    vsCaption: "Generator pokwitowań i aplikacja Invoicor w porównaniu",
    compare: [
      ["Pokwitowania", "Tak, jako osobny dokument", "Nie, tylko faktury"],
      KSEF,
      PRICE,
      WATERMARK,
      WHERE,
    ],
    moreTitle: "Dla klientów zagranicznych",
    moreBefore: "Faktury w PDF dla klientów z zagranicy znajdziesz w naszych",
    moreAfter: ", na przykład:",
    useCases: MORE,
    faqTitle: "Pokwitowanie: najczęstsze pytania",
    faqs: [
      FREE("pokwitowań"),
      {
        question: "Czy muszę wystawić pokwitowanie?",
        answer:
          "Tak, jeśli płacący tego żąda: art. 462 Kodeksu cywilnego daje dłużnikowi prawo do pokwitowania przy spełnieniu świadczenia.",
      },
      {
        question: "Czy pokwitowanie zastępuje fakturę?",
        answer:
          "Nie. Faktura jest dokumentem podatkowym, a dla firm w Polsce wystawia się ją w KSeF. Pokwitowanie potwierdza tylko, że zapłata nastąpiła.",
      },
      {
        question: "Czy pokwitowanie musi być podpisane?",
        answer:
          "Podpis przyjmującego zapłatę wzmacnia jego wartość dowodową. Wydrukuj PDF i podpisz go albo prześlij skan.",
      },
      {
        question: "Czy pokwitowanie można wysłać mailem?",
        answer:
          "Tak. PDF wysłany mailem jest wygodny przy przelewie lub zaliczce. Przy gotówce lepiej wręczyć wydrukowane i podpisane pokwitowanie od razu, przy odbiorze pieniędzy.",
      },
      {
        question: "Co wpisać przy częściowej zapłacie?",
        answer:
          "Podaj kwotę, którą otrzymałeś, i w uwagach napisz, jaka część długu pozostaje do zapłaty, np. „Pozostało do zapłaty: 1 200 zł”. Wtedy obie strony wiedzą, ile jeszcze jest należne.",
      },
      {
        question: "Czy aplikacja Invoicor wystawia pokwitowania?",
        answer:
          "Nie, aplikacja tworzy tylko faktury. Pokwitowania wystawisz tutaj, w darmowym generatorze.",
      },
    ],
  },

  estimate: {
    ...COMMON,
    meta: {
      title: "Kosztorys online za darmo: wzór w PDF | Invoicor",
      description:
        "Przygotuj kosztorys online: robocizna, materiały, VAT i termin ważności, w PDF z Twoim logo. Za darmo, bez rejestracji. Kosztorys a ryczałt według KC.",
    },
    crumb: "Kosztorys online",
    h1: "Przygotuj kosztorys",
    lead: "Pokaż klientowi, ile będzie kosztować praca, zanim zaczniesz: robocizna, materiały, VAT i do kiedy obowiązuje cena. Za darmo, bez konta, w PDF.",
    howTitle: "Kosztorys w 3 krokach",
    howDescription: "Przygotować kosztorys online i pobrać go w PDF.",
    steps: [
      {
        name: "Twoja firma i klient",
        text: "Twoje dane, NIP i logo, potem klient, a przy pracach na miejscu adres w uwagach.",
      },
      {
        name: "Wycena pracy",
        text: "Roboczogodziny, materiały i dojazd z ilością i ceną, stawka VAT i data „Ważne do”.",
      },
      {
        name: "Wyślij, potem rozlicz",
        text: "Pobierz PDF i wyślij. Po zakończeniu pracy rozlicz się fakturą; dla firm od 2026 r. wystawia się ją w KSeF.",
      },
    ],
    mustTitle: "Co powinno być w kosztorysie",
    mustIntro:
      "Przejrzysty kosztorys oszczędza sporów przy rozliczeniu: klient wie, na co się zgadza, a Ty wiesz, co zafakturujesz.",
    mustHave: [
      "Słowo „Kosztorys”, numer i data",
      "Do kiedy kosztorys jest ważny",
      "Twoje dane z NIP i dane klienta",
      "Miejsce wykonania prac",
      "Robocizna i materiały w osobnych pozycjach",
      "Ilość, jednostka i cena każdej pozycji",
      "Wartość netto, VAT i brutto",
      "Czy to wynagrodzenie kosztorysowe, czy ryczałt",
    ],
    typesTitle: "Kosztorys, ryczałt czy faktura?",
    types: [
      {
        title: "Wynagrodzenie kosztorysowe",
        text: "Cena wynika z zestawienia prac i kosztów; może się zmienić przy pracach dodatkowych.",
      },
      {
        title: "Ryczałt",
        text: "Stała kwota za całe dzieło. Wykonawca co do zasady nie może żądać więcej.",
      },
      {
        title: "Faktura",
        text: "Po wykonaniu prac: dokument podatkowy, dla firm wystawiany w KSeF.",
      },
    ],
    typesNote:
      "Generator wpisuje „Kosztorys” jako tytuł i „Ważne do” zamiast terminu płatności. Napisz w uwagach, czy cena jest kosztorysowa, czy ryczałtowa.",
    termsTitle: "Kosztorys w Kodeksie cywilnym",
    termsText:
      "Kodeks cywilny w przepisach o umowie o dzieło rozróżnia wynagrodzenie kosztorysowe (art. 629) i ryczałtowe (art. 632). Przy ryczałcie przyjmujący zamówienie co do zasady nie może żądać podwyższenia wynagrodzenia, nawet jeśli w chwili zawarcia umowy nie dało się przewidzieć zakresu lub kosztów prac. Przy wynagrodzeniu kosztorysowym przepisy regulują zmiany, np. konieczność prac dodatkowych, a przy znacznym podwyższeniu zamawiający może od umowy odstąpić (art. 631). Dlatego napisz wyraźnie w kosztorysie, jaki rodzaj wynagrodzenia proponujesz, i jak długo obowiązuje. Fakturę po wykonaniu prac dla firm wystawia się w KSeF, czego Invoicor nie robi.",
    tipsTitle: "Kosztorysy, które klienci akceptują",
    tips: [
      {
        title: "Krótki termin ważności",
        text: "Trzydzieści dni to standard, krócej gdy ceny materiałów szybko się zmieniają. Data widnieje jako „Ważne do”.",
      },
      {
        title: "Robocizna i materiały osobno",
        text: "Osobne pozycje ułatwiają rozmowę o konkretnym koszcie i późniejsze rozliczenie.",
      },
      {
        title: "Zaliczka przy akceptacji",
        text: "Przy większym zleceniu poproś o zaliczkę po akceptacji kosztorysu i potwierdź ją pokwitowaniem.",
      },
    ],
    vsTitle: "Ten generator czy aplikacja Invoicor?",
    vsIntro:
      "Generator przygotowuje kosztorysy. Aplikacja Invoicor tworzy tylko faktury w PDF, które w Polsce nie zastępują e-faktury w KSeF.",
    vsCaption: "Kosztorys w generatorze i aplikacja Invoicor w porównaniu",
    compare: [["Kosztorysy", "Tak", "Nie, tylko faktury"], KSEF, PRICE, WATERMARK, WHERE],
    moreTitle: "Dla klientów zagranicznych",
    moreBefore: "Faktury w PDF dla klientów z zagranicy znajdziesz w naszych",
    moreAfter: ", na przykład:",
    useCases: MORE,
    faqTitle: "Kosztorys: najczęstsze pytania",
    faqs: [
      FREE("kosztorysów"),
      {
        question: "Czy kosztorys jest wiążący?",
        answer:
          "Zależy od umowy. Przy ryczałcie cena jest co do zasady stała; przy wynagrodzeniu kosztorysowym może się zmienić, np. przy pracach dodatkowych (art. 629–632 KC).",
      },
      {
        question: "Jak długo powinien być ważny?",
        answer:
          "Decydujesz Ty; trzydzieści dni to standard. Zawsze podaj termin, żeby klient wiedział, do kiedy obowiązuje cena.",
      },
      {
        question: "Czy z kosztorysu zrobię fakturę?",
        answer:
          "W generatorze możesz zmienić ten sam szkic na „Fakturę”, ale faktury dla firm w Polsce wystawia się w KSeF, czego Invoicor nie robi.",
      },
      {
        question: "Co zrobić, gdy prace okażą się droższe?",
        answer:
          "Poinformuj klienta, zanim przekroczysz kosztorys, i uzgodnij nową cenę na piśmie. Przy wynagrodzeniu kosztorysowym znaczne podwyższenie daje zamawiającemu prawo odstąpienia od umowy (art. 631 KC).",
      },
      {
        question: "Czy aplikacja Invoicor robi kosztorysy?",
        answer:
          "Nie, aplikacja tworzy tylko faktury. Kosztorysy przygotujesz tutaj, w darmowym generatorze.",
      },
    ],
  },

  proforma: {
    ...COMMON,
    meta: {
      title: "Faktura proforma online za darmo w PDF | Invoicor",
      description:
        "Wystaw fakturę proforma online: towary, ceny, VAT i dane do przelewu, w PDF. Za darmo, bez rejestracji. Proformy nie wysyła się do KSeF.",
    },
    crumb: "Faktura proforma",
    h1: "Wystaw fakturę proforma",
    lead: "Wyślij proformę przed dostawą: co kupujący otrzyma, w jakiej cenie i jak zapłacić z góry. Za darmo, bez konta, w 38 walutach.",
    howTitle: "Proforma w 3 krokach",
    howDescription: "Wystawić fakturę proforma online i pobrać ją w PDF.",
    steps: [
      {
        name: "Twoja firma i kupujący",
        text: "Twoje dane, NIP i logo, potem firma kupującego, adres i NIP, jeśli go ma.",
      },
      {
        name: "Towary lub usługi",
        text: "Każda pozycja z jasnym opisem, ilością i ceną, stawka VAT i numer rachunku lub link do płatności.",
      },
      {
        name: "Wyślij, potem faktura",
        text: "Pobierz PDF. Po zapłacie lub dostawie wystaw właściwą fakturę; dla firm w KSeF.",
      },
    ],
    mustTitle: "Co powinno być na fakturze proforma",
    mustIntro:
      "Wygląda jak faktura, ale nią nie jest. Napisz to wyraźnie i daj kupującemu wszystko, czego potrzebuje do akceptacji i zapłaty.",
    mustHave: [
      "Napis „Faktura proforma” i własny numer",
      "Data i ewentualnie termin ważności",
      "Twoja firma i kupujący z adresami",
      "Opis, ilość i cena każdej pozycji",
      "Wartość netto, VAT i brutto",
      "Warunki i dane do płatności",
      "Przy towarach: waga, kraj pochodzenia i warunki dostawy w uwagach",
      "Informacja, że faktura zostanie wystawiona później",
    ],
    typesTitle: "Proforma, kosztorys czy faktura?",
    types: [
      {
        title: "Kosztorys lub oferta",
        text: "Przed decyzją: wycena, którą klient akceptuje lub nie.",
      },
      {
        title: "Faktura proforma",
        text: "Gdy sprzedaż jest uzgodniona: zapowiedź faktury, zwykle do przedpłaty.",
      },
      {
        title: "Faktura",
        text: "Dokument podatkowy; dla firm wystawiany w KSeF.",
      },
    ],
    typesNote:
      "Proforma nie jest fakturą w rozumieniu ustawy o VAT: nie księguje się jej i nie daje prawa do odliczenia VAT.",
    termsTitle: "Proforma poza KSeF",
    termsText:
      "Ministerstwo Finansów wyjaśnia w pytaniach i odpowiedziach o KSeF, że proforma nie jest fakturą w rozumieniu ustawy o VAT, a takich dokumentów nie wystawia się w KSeF. Faktury pro forma znajdują się też na liście dokumentów, których nie przesyła się do systemu. Możesz więc przygotować proformę tutaj, w PDF, i wysłać ją mailem. Gdy kupujący zapłaci lub otrzyma towar, wystawiasz właściwą fakturę, a dla firm w Polsce robi się to w KSeF, czego Invoicor nie robi. Proforma przydaje się do przedpłaty, przy zamówieniach zagranicznych i gdy klient potrzebuje dokumentu do akceptacji wydatku.",
    tipsTitle: "Porządek w proformach",
    tips: [
      {
        title: "Osobny prefiks",
        text: "Po wybraniu „Faktura proforma” generator używa prefiksu PRO, więc numeracja faktur zostaje ciągła.",
      },
      {
        title: "Te same pozycje na fakturze",
        text: "Przenieś opisy i ceny do właściwej faktury, żeby kupujący mógł porównać oba dokumenty.",
      },
      {
        title: "Waluta kupującego",
        text: "Dla klienta z zagranicy wystaw proformę w jego walucie; do wyboru jest 38 walut.",
      },
    ],
    vsTitle: "Ten generator czy aplikacja Invoicor?",
    vsIntro:
      "Generator wystawia proformy. Aplikacja Invoicor tworzy tylko faktury w PDF, które w Polsce nie zastępują e-faktury w KSeF.",
    vsCaption: "Proforma w generatorze i aplikacja Invoicor w porównaniu",
    compare: [["Faktury proforma", "Tak", "Nie, tylko faktury"], KSEF, PRICE, WATERMARK, WHERE],
    moreTitle: "Dla klientów zagranicznych",
    moreBefore: "Faktury w PDF dla klientów z zagranicy znajdziesz w naszych",
    moreAfter: ", na przykład:",
    useCases: MORE,
    faqTitle: "Faktura proforma: najczęstsze pytania",
    faqs: [
      FREE("faktur proforma"),
      {
        question: "Czy proformę wystawia się w KSeF?",
        answer:
          "Nie. Według Ministerstwa Finansów proforma nie jest fakturą w rozumieniu ustawy o VAT i nie wystawia się jej w KSeF.",
      },
      {
        question: "Czy proforma daje prawo do odliczenia VAT?",
        answer:
          "Nie. Prawo do odliczenia daje dopiero właściwa faktura, wystawiona po zapłacie lub dostawie.",
      },
      {
        question: "Jak numerować proformy?",
        answer: "W osobnej serii, np. PRO-0001, żeby numeracja faktur pozostała ciągła.",
      },
      {
        question: "Kiedy wystawić właściwą fakturę po proformie?",
        answer:
          "Po otrzymaniu zapłaty lub wykonaniu dostawy, zgodnie z terminami z ustawy o VAT. Dla firm faktura trafia do KSeF; proforma pozostaje tylko zapowiedzią.",
      },
      {
        question: "Czy proformę można wysłać za granicę?",
        answer:
          "Tak. Dla klienta z zagranicy przygotuj proformę w jego walucie i języku; generator tworzy dokumenty w 11 językach, w tym po angielsku.",
      },
      {
        question: "Czy aplikacja Invoicor wystawia proformy?",
        answer:
          "Nie, aplikacja tworzy tylko faktury. Proformy wystawisz tutaj, w darmowym generatorze.",
      },
    ],
  },

  purchase_order: {
    ...COMMON,
    meta: {
      title: "Zamówienie do dostawcy online za darmo w PDF | Invoicor",
      description:
        "Przygotuj zamówienie do dostawcy: towary, ilości, ceny i adres dostawy, w PDF z Twoim logo. Za darmo, bez rejestracji.",
    },
    crumb: "Zamówienie do dostawcy",
    h1: "Zamówienie do dostawcy",
    lead: "Zamawiaj u dostawców na piśmie: co kupujesz, ile, w jakiej cenie i gdzie dostarczyć. Za darmo, bez konta, w PDF.",
    howTitle: "Zamówienie w 3 krokach",
    howDescription: "Przygotować zamówienie do dostawcy online i pobrać je w PDF.",
    steps: [
      {
        name: "Twoja firma i dostawca",
        text: "Twoje dane na górze, dostawca w polu „Dostawca” i adres dostawy, jeśli jest inny.",
      },
      {
        name: "Co zamawiasz",
        text: "Każdy towar z kodem, ilością i uzgodnioną ceną, stawka VAT i oczekiwany termin dostawy.",
      },
      {
        name: "Wyślij do dostawcy",
        text: "Pobierz PDF i wyślij go. Zachowaj numer: dostawca powoła się na niego w fakturze.",
      },
    ],
    mustTitle: "Co powinno być w zamówieniu",
    mustIntro: "Jasne zamówienie zapobiega pomyłkom w dostawie i ułatwia sprawdzenie faktury.",
    mustHave: [
      "Słowo „Zamówienie”, numer i data",
      "Twoje dane i dane dostawcy",
      "Adres dostawy",
      "Każdy towar: kod, opis, ilość i cena",
      "Wartość netto, VAT i brutto",
      "Oczekiwany termin dostawy",
      "Uzgodnione warunki płatności",
      "Odwołanie do oferty dostawcy",
    ],
    typesTitle: "Zamówienie, oferta czy faktura?",
    types: [
      {
        title: "Oferta",
        text: "Od dostawcy: jego propozycja ceny przed Twoją decyzją.",
      },
      {
        title: "Zamówienie",
        text: "Od Ciebie jako kupującego: wiążące zamówienie, często na podstawie oferty.",
      },
      {
        title: "Faktura",
        text: "Od dostawcy po dostawie; dla firm przychodzi przez KSeF.",
      },
    ],
    typesNote:
      "W generatorze zamówienie wpisuje dostawcę w miejsce klienta, a tytuł zmienia się na „Zamówienie”.",
    termsTitle: "Zamówienie, dostawa i faktura",
    termsText:
      "Zamówienie nie jest dokumentem księgowym i nie ma obowiązkowego wzoru: to Twoja propozycja zakupu, którą dostawca przyjmuje, potwierdzając lub realizując dostawę. Gdy towar dotrze, zwykle z dokumentem WZ lub dowodem dostawy, porównaj go z zamówieniem przed podpisaniem. Faktura od dostawcy będącego firmą trafi do Ciebie przez KSeF; jeśli zawiera numer zamówienia, łatwo połączysz zamówienie, dostawę i fakturę. Przy stałych zakupach u tego samego dostawcy prowadź ciągłą numerację zamówień i trzymaj kopię każdego zamówienia razem z dokumentem dostawy i fakturą, żeby w razie reklamacji szybko sprawdzić, co było uzgodnione.",
    tipsTitle: "Dobre nawyki w zakupach",
    tips: [
      {
        title: "Numeracja zamówień",
        text: "Generator proponuje prefiks PO; prowadź ciągłą serię dla swoich zakupów.",
      },
      {
        title: "Ceny z oferty",
        text: "Przepisz ceny i kody z oferty dostawcy i podaj ją w uwagach.",
      },
      {
        title: "Kontrola przy dostawie",
        text: "Porównaj dokument dostawy z zamówieniem przed podpisaniem, a potem fakturę z oboma.",
      },
    ],
    vsTitle: "Ten generator czy aplikacja Invoicor?",
    vsIntro:
      "Generator przygotowuje zamówienia do dostawców. Aplikacja Invoicor tworzy tylko faktury, do Twojej sprzedaży.",
    vsCaption: "Zamówienie w generatorze i aplikacja Invoicor w porównaniu",
    compare: [["Zamówienia do dostawców", "Tak", "Nie, tylko faktury"], PRICE, WATERMARK, WHERE],
    moreTitle: "Dla klientów zagranicznych",
    moreBefore: "Faktury w PDF dla klientów z zagranicy znajdziesz w naszych",
    moreAfter: ", na przykład:",
    useCases: MORE,
    faqTitle: "Zamówienie do dostawcy: najczęstsze pytania",
    faqs: [
      FREE("zamówień"),
      {
        question: "Czy zamówienie jest dokumentem księgowym?",
        answer:
          "Nie. To potwierdzenie, co i na jakich warunkach kupujesz. Dokumentem podatkowym jest faktura od dostawcy.",
      },
      {
        question: "Gdzie wpisać adres dostawy?",
        answer: "W polu „Dostawa do”; dostawca zajmuje w dokumencie miejsce klienta.",
      },
      {
        question: "Czy zamówienie wiąże strony?",
        answer:
          "Gdy dostawca je przyjmie, obie strony są związane towarami, ilościami i cenami z zamówienia.",
      },
      {
        question: "Czym zamówienie różni się od potwierdzenia zamówienia?",
        answer:
          "Zamówienie wysyła kupujący do dostawcy. Potwierdzenie wysyła dostawca, akceptując zamówienie. Dopiero potwierdzenie albo realizacja dostawy zamyka uzgodnienie warunków.",
      },
      {
        question: "Czy w zamówieniu podawać ceny brutto czy netto?",
        answer:
          "Między firmami zwykle netto z osobno wskazaną stawką VAT; generator pokaże wartość netto, VAT i brutto. Jeśli kupujesz jako osoba prywatna, liczy się cena brutto.",
      },
      {
        question: "Jak numerować zamówienia?",
        answer:
          "Prowadź jedną, ciągłą serię, np. PO-0001, PO-0002. Numer zamówienia podawaj w korespondencji z dostawcą i proś, by znalazł się na fakturze.",
      },
      {
        question: "Czy mogę zmienić zamówienie po wysłaniu?",
        answer:
          "Tak, jeśli dostawca się zgodzi. Najlepiej wyślij nowe zamówienie z dopiskiem, które wcześniejsze zastępuje, żeby obie strony miały jeden aktualny dokument.",
      },
      {
        question: "Czy aplikacja Invoicor robi zamówienia?",
        answer:
          "Nie, aplikacja tworzy tylko faktury. Zamówienia przygotujesz tutaj, w darmowym generatorze.",
      },
    ],
  },

  delivery_note: {
    ...COMMON,
    meta: {
      title: "Dowód dostawy (WZ) online za darmo w PDF | Invoicor",
      description:
        "Przygotuj dowód dostawy online: towary i ilości bez cen, adres dostawy i miejsce na podpis, w PDF. Za darmo, bez rejestracji.",
    },
    crumb: "Dowód dostawy (WZ)",
    h1: "Dowód dostawy (WZ)",
    lead: "Dołącz do każdej dostawy dokument: co dostarczasz i w jakiej ilości, bez cen. Za darmo, bez konta, w PDF do wydruku lub wysłania.",
    howTitle: "Dowód dostawy w 3 krokach",
    howDescription: "Przygotować dowód dostawy online i pobrać go w PDF.",
    steps: [
      {
        name: "Twoja firma i adres dostawy",
        text: "Twoje dane na górze, odbiorca i adres w polu „Dostawa do”.",
      },
      {
        name: "Co dostarczasz",
        text: "Każdy towar z ilością i jednostką. Ceny i sumy nie pojawiają się na dowodzie dostawy.",
      },
      {
        name: "Wydrukuj lub dołącz",
        text: "Pobierz PDF i dołącz do przesyłki albo przekaż przy odbiorze. Miejsce na podpis dodaj w uwagach.",
      },
    ],
    mustTitle: "Co powinno być na dowodzie dostawy",
    mustIntro:
      "Przepisy nie narzucają wzoru. Te dane sprawiają, że dokument jest przydatny dla odbiorcy i do późniejszej faktury.",
    mustHave: [
      "Nazwa dokumentu, numer i data wydania",
      "Twoja firma i odbiorca",
      "Adres dostawy, jeśli jest inny",
      "Nazwa, ilość i jednostka każdego towaru",
      "Numer zamówienia klienta",
      "Liczba paczek lub palet",
      "Miejsce na uwagi przy odbiorze",
      "Podpisy wydającego i odbierającego",
    ],
    typesTitle: "WZ, dowód dostawy czy faktura?",
    types: [
      {
        title: "WZ (wydanie zewnętrzne)",
        text: "Dokument magazynowy wydania towaru na zewnątrz, zwykle z programu magazynowego.",
      },
      {
        title: "Dowód dostawy",
        text: "Towarzyszy towarowi do klienta, bez cen; odbiorca potwierdza odbiór.",
      },
      {
        title: "Faktura",
        text: "Dokument podatkowy po dostawie; dla firm wystawiany w KSeF.",
      },
    ],
    typesNote:
      "Ceny nie trafiają na dowód dostawy, bo odbiorca często nie jest płacącym: magazyn, budowa albo prezent.",
    termsTitle: "Podpis i uwagi przy odbiorze",
    termsText:
      "Dowód dostawy ani WZ nie są dokumentami podatkowymi i nie mają obowiązkowego wzoru w przepisach o VAT, ale podpisane przez odbiorcę są dobrym dowodem, że towar dotarł, kiedy i w jakim stanie. Zostaw odbiorcy miejsce na uwagi, np. uszkodzone opakowanie lub brakującą pozycję, zanim podpisze. Faktura do firmy po dostawie jest w Polsce wystawiana w KSeF, czego Invoicor nie robi; podanie na niej numeru dowodu dostawy ułatwi klientowi porównanie dokumentów. Jedna faktura może obejmować kilka dostaw.",
    tipsTitle: "Dobre nawyki przy dostawie",
    tips: [
      {
        title: "Podpis odbiorcy",
        text: "Linijka „Odebrano w dobrym stanie dnia … przez …” z imieniem, datą i podpisem zapobiega sporom.",
      },
      {
        title: "Dostawy częściowe",
        text: "Wpisz „Dostawa częściowa 1 z 2” w uwagach, gdy zamówienie przychodzi w kilku częściach.",
      },
      {
        title: "Dwa egzemplarze",
        text: "Wydrukuj dwa egzemplarze: jeden dla odbiorcy, drugi z podpisem dla Ciebie.",
      },
    ],
    vsTitle: "Ten generator czy aplikacja Invoicor?",
    vsIntro:
      "Generator przygotowuje dowody dostawy. Aplikacja Invoicor tworzy tylko faktury w PDF, które w Polsce nie zastępują e-faktury w KSeF.",
    vsCaption: "Dowód dostawy w generatorze i aplikacja Invoicor w porównaniu",
    compare: [
      ["Dowody dostawy", "Tak, bez cen", "Nie, tylko faktury"],
      KSEF,
      PRICE,
      WATERMARK,
      WHERE,
    ],
    moreTitle: "Dla klientów zagranicznych",
    moreBefore: "Faktury w PDF dla klientów z zagranicy znajdziesz w naszych",
    moreAfter: ", na przykład:",
    useCases: MORE,
    faqTitle: "Dowód dostawy: najczęstsze pytania",
    faqs: [
      FREE("dowodów dostawy"),
      {
        question: "Czy na dowodzie dostawy są ceny?",
        answer:
          "Nie. Po wybraniu dowodu dostawy generator ukrywa kolumny cen i sumy; zostają towary i ilości.",
      },
      {
        question: "Czy dowód dostawy to to samo co WZ?",
        answer:
          "Podobnie: WZ to dokument magazynowy wydania towaru, a dowód dostawy towarzyszy przesyłce do klienta. W małej firmie jeden dokument zwykle wystarcza.",
      },
      {
        question: "Czy jeden dokument na kilka paczek?",
        answer: "Tak. Wpisz wszystkie towary i podaj w uwagach liczbę paczek, np. „3 kartony”.",
      },
      {
        question: "Co zrobić, gdy brakuje towaru przy odbiorze?",
        answer:
          "Odbiorca powinien wpisać braki lub uszkodzenia w uwagach przed podpisaniem. Taki zapis ułatwia reklamację i korektę późniejszej faktury.",
      },
      {
        question: "Jak długo przechowywać dowody dostawy?",
        answer:
          "Zachowaj podpisane egzemplarze razem z fakturą i dokumentacją sprzedaży. O okresie przechowywania dokumentów księgowych zdecydują przepisy podatkowe; zapytaj swoją księgową.",
      },
      {
        question: "Czy aplikacja Invoicor robi dowody dostawy?",
        answer:
          "Nie, aplikacja tworzy tylko faktury. Dowody dostawy przygotujesz tutaj, w darmowym generatorze.",
      },
    ],
  },
};
