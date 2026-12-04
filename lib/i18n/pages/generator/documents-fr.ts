import type { DocPageKey } from "./documents-en";
import type { GeneratorDict } from "./en";

/**
 * The document generator pages in French (G2–G10 fr): the same tool as /fr/creer-une-facture,
 * opened in that document's mode, with text written for France (not translated). Facts checked
 * 2026-11-29 on service-public.gouv.fr, economie.gouv.fr (DGCCRF) and the BOFiP. Relevé de
 * compte is parked (no French demand found): seo/pages/G-generators.csv.
 */
type Page = GeneratorDict["page"];

const COMMON = {
  home: "Accueil",
  eyebrow: "Gratuit · sans inscription",
  howEyebrow: "Mode d'emploi",
  mustEyebrow: "Check-list",
  typesEyebrow: "Les bases",
  termsEyebrow: "Bon à savoir",
  tipsEyebrow: "Bonnes pratiques",
  vsEyebrow: "Votre choix",
  vsGenerator: "Générateur",
  vsApp: "Application",
  moreEyebrow: "Modèles",
  moreLink: "modèles de facture",
  moreEnglishNote: "",
  faqEyebrow: "FAQ",
  mustNote: "",
} satisfies Partial<Page>;

const PRICE: [string, string, string] = [
  "Prix",
  "Gratuit",
  "{n} factures gratuites, puis un abonnement",
];
const WATERMARK: [string, string, string] = [
  "Filigrane",
  "Petite ligne « Created with invoicor.com »",
  "Aucun",
];
const WHERE: [string, string, string] = ["Où", "Dans tout navigateur", "iPhone et iPad"];
const FREE = (what: string) => ({
  question: `Le générateur de ${what} est-il gratuit ?`,
  answer:
    "Oui, sans compte et sans frais. Chaque PDF porte en bas une petite ligne « Created with invoicor.com ».",
});

export const DOC_PAGES_FR: Partial<Record<DocPageKey, Page>> = {
  receipt: {
    ...COMMON,
    meta: {
      title: "Créer un reçu de paiement gratuit en PDF | Invoicor",
      description:
        "Faites un reçu de paiement en ligne : montant, date, mode de paiement et TVA, en PDF avec votre logo. Gratuit, sans inscription, aussi pour les espèces.",
    },
    crumb: "Créer un reçu",
    h1: "Créer un reçu de paiement",
    lead: "Remettez à votre client un reçu propre en une minute : ce qui a été payé, combien, quand et comment. Gratuit, sans compte, en PDF à envoyer ou imprimer.",
    howTitle: "Un reçu en 3 étapes",
    howDescription: "Créer un reçu de paiement en ligne et le télécharger en PDF.",
    steps: [
      {
        name: "Votre entreprise et le client",
        text: "Raison sociale, adresse et SIREN, puis la personne qui a payé. Votre logo donne au reçu l'allure de vos autres documents.",
      },
      {
        name: "Ce qui a été payé",
        text: "Chaque prestation ou article avec quantité et prix, le taux de TVA et la date du paiement. Le total s'affiche comme montant payé.",
      },
      {
        name: "Télécharger le PDF",
        text: "Choisissez un modèle, vérifiez l'aperçu et téléchargez. Envoyez-le par e-mail ou imprimez-le.",
      },
    ],
    mustTitle: "Ce que doit montrer un reçu",
    mustIntro:
      "Un reçu prouve qu'un paiement a eu lieu. Pour votre comptabilité et celle du client, il est utile qu'il indique ceci.",
    mustHave: [
      "Le mot « Reçu » et un numéro propre",
      "La date du paiement",
      "Le nom et l'adresse de votre entreprise",
      "Qui a payé",
      "Ce qui a été payé, avec quantité et prix",
      "Le montant, avec la TVA si vous en facturez",
      "Le mode de paiement : espèces, carte ou virement",
      "Votre signature s'il est remis en main propre",
    ],
    typesTitle: "Reçu, note ou facture ?",
    types: [
      {
        title: "Facture",
        text: "Avec toutes les mentions obligatoires. Obligatoire entre professionnels, elle peut précéder ou suivre le paiement.",
      },
      {
        title: "Note",
        text: "Pour un particulier qui achète un service : obligatoire à partir de 25 € TTC, et sur demande en dessous.",
      },
      {
        title: "Reçu",
        text: "Confirme qu'un paiement est arrivé. Il ne demande rien et peut renvoyer à la facture réglée.",
      },
    ],
    typesNote:
      "Si vous avez déjà envoyé une facture, citez-la dans les notes (« Règlement de la facture F-2026-042 ») : les deux documents se répondent.",
    termsTitle: "Reçu, note et facture : les règles en France",
    termsText:
      "Entre professionnels, c'est la facture qui compte : elle doit porter les mentions obligatoires et c'est elle qui permet au client de déduire la TVA, un simple reçu ne la remplace pas. Pour un particulier qui achète une prestation de services, l'arrêté n° 83-50/A du 3 octobre 1983 impose de remettre une note dès 25 € TTC, une fois le service rendu et avant le paiement ; en dessous, la note est due si le client la demande, rappelle la DGCCRF. Un reçu en plus reste utile, surtout pour un paiement en espèces : il prouve que la somme a été versée. Si vous êtes en franchise en base de TVA, ajoutez « TVA non applicable, art. 293 B du CGI » dans les notes.",
    tipsTitle: "Numéroter, envoyer, conserver",
    tips: [
      {
        title: "Une série à part",
        text: "Donnez à vos reçus un préfixe comme REC-0001 pour ne jamais mélanger avec les numéros de facture. Le générateur change le préfixe quand vous choisissez « Reçu ».",
      },
      {
        title: "En espèces, tout de suite",
        text: "Pour un paiement en liquide, le reçu est souvent la seule preuve. Écrivez « Payé en espèces le … » dans les notes avant que le client parte.",
      },
      {
        title: "Gardez une copie",
        text: "Enregistrez chaque PDF : si le client perd le sien ou si votre comptable le demande, vous avez le même document.",
      },
    ],
    vsTitle: "Ce générateur ou l'application Invoicor ?",
    vsIntro:
      "Le générateur fait des reçus. L'application Invoicor ne fait que des factures : vous y marquez une facture comme payée et l'envoyez comme preuve de paiement.",
    vsCaption: "Générateur de reçus gratuit et application Invoicor comparés",
    compare: [
      ["Reçus", "Oui, un document à part", "Une facture marquée payée"],
      PRICE,
      WATERMARK,
      ["Clients et lignes enregistrés", "Dans ce navigateur uniquement", "Oui, sur votre compte"],
      WHERE,
    ],
    moreTitle: "D'abord la facture, ensuite le reçu",
    moreBefore: "Pour la facture avant le paiement, voyez nos",
    moreAfter: ", par exemple :",
    useCases: [
      {
        href: "/fr/modeles/facture-prestation-de-services",
        label: "Facture de prestation de services",
      },
      { href: "/fr/modeles/facture-vente", label: "Facture de vente" },
      { href: "/fr/modeles/facture-sans-tva", label: "Facture sans TVA" },
      { href: "/fr/mentions-obligatoires-facture", label: "Mentions obligatoires d'une facture" },
    ],
    faqTitle: "Créer un reçu : questions fréquentes",
    faqs: [
      FREE("reçus"),
      {
        question: "Un reçu remplace-t-il une facture ?",
        answer:
          "Non entre professionnels : la facture, avec ses mentions obligatoires, reste nécessaire, notamment pour déduire la TVA. Le reçu confirme seulement le paiement.",
      },
      {
        question: "Puis-je faire un reçu pour un paiement en espèces ?",
        answer:
          "Oui. Indiquez ce qui a été payé, la date du paiement et écrivez « Payé en espèces » dans les notes : le reçu dit comment l'argent est arrivé.",
      },
      {
        question: "Faut-il signer le reçu ?",
        answer:
          "Ce n'est pas exigé pour un PDF envoyé par e-mail, mais un reçu imprimé et remis en main propre gagne à être daté et signé.",
      },
      {
        question: "L'application Invoicor fait-elle des reçus ?",
        answer:
          "Non, l'application ne fait que des factures. Vous y marquez une facture comme payée ; les reçus à part se font ici, dans le générateur gratuit.",
      },
    ],
  },

  estimate: {
    ...COMMON,
    meta: {
      title: "Faire un devis gratuit en ligne en PDF | Invoicor",
      description:
        "Faites un devis en ligne : prestations, matériaux, TVA et durée de validité, en PDF avec votre logo. Gratuit, sans inscription, à transformer en facture.",
    },
    crumb: "Faire un devis",
    h1: "Faire un devis gratuit",
    lead: "Chiffrez le travail avant de commencer : prestations, matériaux, TVA et durée de validité. Gratuit, sans compte, en PDF à envoyer ou faire signer.",
    howTitle: "Un devis en 3 étapes",
    howDescription: "Faire un devis en ligne et le télécharger en PDF.",
    steps: [
      {
        name: "Votre entreprise et le client",
        text: "Vos coordonnées, SIREN et logo, puis le client et, pour un chantier, l'adresse des travaux dans les notes.",
      },
      {
        name: "Le chiffrage",
        text: "Main-d'œuvre, matériaux et déplacement avec quantité et prix, le taux de TVA et la date « Valable jusqu'au ».",
      },
      {
        name: "Envoyer, puis facturer",
        text: "Téléchargez le PDF et envoyez-le. Une fois le devis accepté et le travail fait, passez le même brouillon en « Facture ».",
      },
    ],
    mustTitle: "Ce que doit contenir un devis",
    mustIntro:
      "Un devis détaillé évite les litiges : le client sait ce qu'il signe, vous savez ce que vous facturerez.",
    mustHave: [
      "Le mot « Devis », un numéro et la date",
      "La durée de validité de l'offre",
      "Votre entreprise (nom, adresse, SIREN) et le client",
      "Le détail de chaque prestation, en quantité et prix unitaire",
      "Les frais de déplacement s'il y en a",
      "Le total HT, le taux et le montant de TVA, le total TTC",
      "Si le devis est gratuit ou payant",
      "Une place pour « Bon pour accord », la date et la signature",
    ],
    typesTitle: "Devis, facture proforma ou facture ?",
    types: [
      {
        title: "Devis",
        text: "Avant la commande : décrit et chiffre le travail. Signé par le client, il l'engage et vous engage.",
      },
      {
        title: "Facture proforma",
        text: "Une fois la vente décidée : annonce la facture, souvent pour un paiement d'avance.",
      },
      {
        title: "Facture",
        text: "Après la livraison ou le travail : demande le paiement, avec toutes les mentions obligatoires.",
      },
    ],
    typesNote:
      "Le générateur écrit « Devis » en titre et « Valable jusqu'au » à la place de l'échéance. Une fois signé, le prix du devis devient celui du contrat.",
    termsTitle: "Quand le devis est obligatoire",
    termsText:
      "Le devis n'est pas obligatoire partout, mais il l'est pour les travaux de dépannage, de réparation et d'entretien chez un particulier, et ce dès le premier euro, rappellent service-public.fr et la DGCCRF : la pratique d'un devis seulement au-delà de 150 € est relevée comme une anomalie. Il doit notamment indiquer le détail des prestations, le prix hors taxes et toutes taxes comprises avec le taux de TVA, sa durée de validité et s'il est gratuit ou payant. Le devis n'engage le client qu'une fois signé, en général avec la mention « Bon pour travaux » ou « Bon pour accord ». D'autres règles s'appliquent dans certains métiers (déménagement, services à la personne, assurance décennale à mentionner dans le bâtiment) : vérifiez celles de votre activité.",
    tipsTitle: "Des devis qui se signent",
    tips: [
      {
        title: "Une validité courte",
        text: "Trente jours sont courants, moins si le prix des matériaux bouge vite. La date s'affiche comme « Valable jusqu'au » sur le PDF.",
      },
      {
        title: "Main-d'œuvre et matériaux séparés",
        text: "Des lignes distinctes rendent la facture finale lisible et facilitent les discussions sur un poste précis.",
      },
      {
        title: "Un acompte à la signature",
        text: "Pour un chantier, demandez un acompte une fois le devis signé ; le générateur fait aussi la facture d'acompte.",
      },
    ],
    vsTitle: "Ce générateur ou l'application Invoicor ?",
    vsIntro:
      "Le générateur fait des devis. L'application Invoicor ne fait que des factures : le devis se fait ici, la facture ensuite dans l'application ou ici.",
    vsCaption: "Devis dans le générateur et application Invoicor comparés",
    compare: [
      ["Devis", "Oui", "Non, factures uniquement"],
      PRICE,
      WATERMARK,
      ["Lignes", "Jusqu'à 10", "Jusqu'à 50 (Pro)"],
      WHERE,
    ],
    moreTitle: "Après la signature : la facture",
    moreBefore: "Pour la facture après le travail, voyez nos",
    moreAfter: ", par exemple :",
    useCases: [
      { href: "/fr/modeles/facture-acompte", label: "Facture d'acompte" },
      { href: "/fr/modeles/facture-travaux", label: "Facture de travaux" },
      { href: "/fr/modeles/facture-situation", label: "Facture de situation" },
      { href: "/fr/modeles/facture-solde", label: "Facture de solde" },
    ],
    faqTitle: "Faire un devis : questions fréquentes",
    faqs: [
      FREE("devis"),
      {
        question: "Un devis signé engage-t-il ?",
        answer:
          "Oui : une fois signé par le client, il vaut contrat et fixe le prix. Tant qu'il n'est pas signé, il reste une offre valable jusqu'à la date indiquée.",
      },
      {
        question: "Peut-on faire payer un devis ?",
        answer:
          "Oui, à condition de le dire avant de l'établir ; le devis doit d'ailleurs indiquer s'il est gratuit ou payant.",
      },
      {
        question: "Comment transformer le devis en facture ?",
        answer:
          "Dans le même brouillon, choisissez « Facture » sous « Document » : vos lignes restent, le titre, le numéro et les dates changent. Ajustez les quantités au travail réellement fait.",
      },
      {
        question: "L'application Invoicor fait-elle des devis ?",
        answer:
          "Non, l'application ne fait que des factures. Les devis se font ici, dans le générateur gratuit.",
      },
    ],
  },

  proforma: {
    ...COMMON,
    meta: {
      title: "Facture proforma gratuite : créez-la en PDF | Invoicor",
      description:
        "Créez une facture proforma en ligne : articles, prix, TVA et paiement, en PDF, pour un paiement d'avance ou un envoi. Gratuit, sans inscription.",
    },
    crumb: "Facture proforma",
    h1: "Créer une facture proforma",
    lead: "Envoyez une facture proforma avant la livraison : ce que l'acheteur recevra, à quel prix et comment payer d'avance. Gratuit, sans compte, en 38 devises.",
    howTitle: "Une facture proforma en 3 étapes",
    howDescription: "Créer une facture proforma en ligne et la télécharger en PDF.",
    steps: [
      {
        name: "Votre entreprise et l'acheteur",
        text: "Vos coordonnées, SIREN et logo, puis la société de l'acheteur, son adresse et son numéro de TVA s'il en a un.",
      },
      {
        name: "Les articles ou prestations",
        text: "Chaque ligne avec une description claire, quantité et prix, le taux de TVA et vos coordonnées bancaires ou votre lien de paiement.",
      },
      {
        name: "Envoyer, puis facturer",
        text: "Téléchargez le PDF. Après le paiement ou la livraison, envoyez la vraie facture avec son propre numéro.",
      },
    ],
    mustTitle: "Ce que doit montrer une facture proforma",
    mustIntro:
      "Elle ressemble à une facture mais n'en est pas une. Dites-le clairement, et donnez à l'acheteur ce qu'il faut pour valider et payer.",
    mustHave: [
      "Les mots « Facture proforma » et un numéro propre",
      "La date et, si utile, la durée de validité",
      "Votre entreprise et l'acheteur, avec adresses",
      "Description, quantité et prix de chaque ligne",
      "Total HT, TVA et total TTC",
      "Les conditions et les coordonnées de paiement",
      "Pour des marchandises : poids, origine et conditions de livraison dans les notes",
      "La mention que la facture suivra",
    ],
    typesTitle: "Proforma, devis ou facture ?",
    types: [
      {
        title: "Devis",
        text: "Avant la décision : une offre chiffrée que le client signe ou non.",
      },
      {
        title: "Facture proforma",
        text: "La vente est décidée : un aperçu de la facture pour payer d'avance ou préparer un envoi.",
      },
      {
        title: "Facture",
        text: "Après la livraison : le document comptable et fiscal, avec toutes les mentions obligatoires.",
      },
    ],
    typesNote:
      "Une facture proforma ne se comptabilise pas et ne permet pas de déduire la TVA : seule la facture définitive le permet.",
    termsTitle: "À quoi sert une facture proforma",
    termsText:
      "Surtout au paiement d'avance : l'acheteur, souvent à l'étranger, veut un document avec le prix et vos coordonnées bancaires pour faire valider le paiement. Elle sert aussi à préparer un envoi de marchandises ou une demande de financement. Comme ce n'est pas une facture, elle ne prend pas place dans votre série de factures et elle ne donne pas droit à déduction de la TVA chez le client. Après la livraison ou la prestation, émettez la facture définitive avec son propre numéro ; pour les clients professionnels, elle suivra les règles de la facturation électronique selon votre calendrier (voir notre page sur les mentions obligatoires).",
    tipsTitle: "Bien gérer ses proformas",
    tips: [
      {
        title: "Un préfixe à part",
        text: "Le générateur passe au préfixe PRO quand vous choisissez « Facture proforma » : pas de trou dans votre numérotation de factures.",
      },
      {
        title: "Les mêmes lignes ensuite",
        text: "Reprenez descriptions et prix dans la facture définitive, pour que l'acheteur rapproche les deux documents.",
      },
      {
        title: "La devise de l'acheteur",
        text: "Pour un client à l'étranger, établissez la proforma dans sa devise : 38 devises sont proposées.",
      },
    ],
    vsTitle: "Ce générateur ou l'application Invoicor ?",
    vsIntro:
      "Le générateur fait des factures proforma. L'application Invoicor ne fait que des factures : la proforma se fait ici, la facture ensuite dans l'application ou ici.",
    vsCaption: "Facture proforma dans le générateur et application Invoicor comparées",
    compare: [
      ["Factures proforma", "Oui", "Non, factures uniquement"],
      PRICE,
      WATERMARK,
      ["Devises", "38", "38"],
      WHERE,
    ],
    moreTitle: "Après la proforma : la facture",
    moreBefore: "Pour la facture définitive, voyez nos",
    moreAfter: ", par exemple :",
    useCases: [
      { href: "/fr/modeles/facture-commerciale", label: "Facture commerciale" },
      { href: "/fr/modeles/facture-acompte", label: "Facture d'acompte" },
      { href: "/fr/mentions-obligatoires-facture", label: "Mentions obligatoires d'une facture" },
    ],
    faqTitle: "Facture proforma : questions fréquentes",
    faqs: [
      FREE("factures proforma"),
      {
        question: "Une facture proforma a-t-elle une valeur légale ?",
        answer:
          "Elle n'a pas la valeur d'une facture : elle ne se comptabilise pas et ne permet pas de déduire la TVA. C'est une offre ou un aperçu, suivi de la facture définitive.",
      },
      {
        question: "Faut-il la numéroter ?",
        answer:
          "Oui, mais dans une série à part, comme PRO-0001, pour que vos numéros de facture restent continus.",
      },
      {
        question: "Puis-je ensuite en faire la facture ?",
        answer:
          "Oui. Dans le même brouillon, choisissez « Facture » sous « Document » : le titre et le numéro changent, les lignes restent.",
      },
      {
        question: "L'application Invoicor fait-elle des factures proforma ?",
        answer:
          "Non, l'application ne fait que des factures. Les proformas se font ici, dans le générateur gratuit.",
      },
    ],
  },

  credit_note: {
    ...COMMON,
    meta: {
      title: "Facture d'avoir gratuite : faire un avoir en PDF | Invoicor",
      description:
        "Faites une facture d'avoir en ligne, avec la référence de la facture d'origine, la TVA et le motif, en PDF. Gratuit, sans inscription, selon le CGI.",
    },
    crumb: "Facture d'avoir",
    h1: "Faire une facture d'avoir",
    lead: "Corrigez une facture trop élevée ou annulez-la avec un avoir : ce qui est remboursé ou déduit, pourquoi et sur quelle facture. Gratuit, sans compte, en PDF.",
    howTitle: "Un avoir en 3 étapes",
    howDescription: "Faire une facture d'avoir en ligne et la télécharger en PDF.",
    steps: [
      {
        name: "Les mêmes parties que la facture",
        text: "Votre entreprise et le client, exactement comme sur la facture d'origine.",
      },
      {
        name: "Ce qui est crédité",
        text: "Les lignes ou le montant, au prix et au taux de TVA d'origine, et dans les notes le numéro et la date de la facture initiale et le motif.",
      },
      {
        name: "Envoyer et classer",
        text: "Téléchargez le PDF, envoyez-le au client et conservez-le avec la facture d'origine.",
      },
    ],
    mustTitle: "Ce que doit montrer un avoir",
    mustIntro:
      "L'avoir doit renvoyer sans ambiguïté à la facture qu'il corrige. Ces mentions le rendent comptabilisable des deux côtés.",
    mustHave: [
      "Le mot « Avoir », un numéro et la date",
      "Le numéro et la date de la facture d'origine",
      "Votre entreprise et le client, comme sur la facture",
      "Le motif : retour, erreur de prix, annulation, remise",
      "Les lignes ou montants crédités",
      "Le montant HT de la réduction et la TVA correspondante",
      "Le total TTC de l'avoir",
      "Remboursement ou déduction sur la prochaine facture",
    ],
    typesTitle: "Avoir, facture rectificative ou annulation ?",
    types: [
      {
        title: "Avoir partiel",
        text: "Réduit une facture : remise accordée après coup, article retourné, erreur sur une ligne.",
      },
      {
        title: "Avoir total",
        text: "Annule une facture entière, du même montant. Une nouvelle facture correcte suit si besoin.",
      },
      {
        title: "Facture rectificative",
        text: "Remplace une facture erronée en y faisant référence et en mentionnant expressément l'annulation de la première.",
      },
    ],
    typesNote:
      "Un avoir ne peut pas dépasser la facture qu'il corrige. Ne modifiez ni ne supprimez jamais une facture déjà envoyée : l'avoir garde vos comptes et ceux du client cohérents.",
    termsTitle: "Ce que disent le CGI et le BOFiP",
    termsText:
      "Selon le 5 du I de l'article 289 du CGI, tout document qui modifie la facture initiale et y fait référence de façon spécifique et non équivoque est assimilé à une facture. Le BOFiP précise qu'une note d'avoir servant à récupérer la TVA doit citer la facture initiale et indiquer le montant hors taxe de la réduction et la TVA correspondante ; pour des remises de fin d'année, elle peut renvoyer à un ensemble de factures en précisant la période. Un avoir se conserve comme une facture, dix ans en pratique commerciale. Et comme c'est une facture au sens fiscal, il suit la réforme de la facturation électronique : un client professionnel en France le recevra au même format que vos factures, PDF pour les PME et micro-entreprises jusqu'au 31 août 2027.",
    tipsTitle: "Corriger proprement",
    tips: [
      {
        title: "La même TVA",
        text: "Établissez l'avoir au taux de TVA de la facture d'origine, sinon les montants de TVA ne se répondent plus.",
      },
      {
        title: "Pas d'échéance",
        text: "Le générateur masque la date d'échéance quand vous choisissez « Avoir ». Indiquez plutôt si vous remboursez ou déduisez.",
      },
      {
        title: "Une série continue",
        text: "Numérotez vos avoirs de façon chronologique et continue, comme vos factures, par exemple avec le préfixe CN.",
      },
    ],
    vsTitle: "Ce générateur ou l'application Invoicor ?",
    vsIntro:
      "Le générateur fait des avoirs. Dans l'application Invoicor, qui ne fait que des factures, une facture envoyée est verrouillée : vous la marquez annulée et la dupliquez pour la version correcte.",
    vsCaption: "Avoir dans le générateur et application Invoicor comparés",
    compare: [
      ["Avoirs", "Oui", "Non : annuler et dupliquer la facture"],
      PRICE,
      WATERMARK,
      ["Historique et statut des factures", "Non", "Brouillon, envoyée, payée, en retard, annulée"],
      WHERE,
    ],
    moreTitle: "La bonne facture ensuite",
    moreBefore: "Pour la nouvelle facture après la correction, voyez nos",
    moreAfter: ", par exemple :",
    useCases: [
      {
        href: "/fr/modeles/facture-prestation-de-services",
        label: "Facture de prestation de services",
      },
      { href: "/fr/modeles/facture-vente", label: "Facture de vente" },
      { href: "/fr/mentions-obligatoires-facture", label: "Mentions obligatoires d'une facture" },
    ],
    faqTitle: "Facture d'avoir : questions fréquentes",
    faqs: [
      FREE("factures d'avoir"),
      {
        question: "Quand faire un avoir ?",
        answer:
          "Quand une facture envoyée était trop élevée ou n'aurait pas dû l'être : retour de marchandise, erreur de prix, prestation annulée, remise accordée après coup.",
      },
      {
        question: "Les montants doivent-ils être négatifs ?",
        answer:
          "Les usages varient. Beaucoup d'avoirs affichent des montants positifs sous le titre « Avoir », qui dit déjà qu'ils réduisent la facture. Suivez la préférence de votre expert-comptable.",
      },
      {
        question: "Puis-je modifier la facture d'origine ?",
        answer:
          "Non, pas une fois envoyée : votre client l'a peut-être déjà comptabilisée. Faites un avoir pour la partie erronée, et une nouvelle facture si besoin.",
      },
      {
        question: "L'application Invoicor fait-elle des avoirs ?",
        answer:
          "Non, l'application ne fait que des factures. Vous y annulez une facture envoyée et la dupliquez ; l'avoir lui-même se fait ici.",
      },
    ],
  },

  purchase_order: {
    ...COMMON,
    meta: {
      title: "Bon de commande gratuit : créez-le en PDF | Invoicor",
      description:
        "Créez un bon de commande pour votre fournisseur : articles, quantités, prix et adresse de livraison, en PDF. Gratuit, sans inscription, avec votre logo.",
    },
    crumb: "Bon de commande",
    h1: "Créer un bon de commande",
    lead: "Commandez par écrit auprès de vos fournisseurs : ce que vous achetez, en quelle quantité, à quel prix et où livrer. Gratuit, sans compte, en PDF.",
    howTitle: "Un bon de commande en 3 étapes",
    howDescription: "Créer un bon de commande en ligne et le télécharger en PDF.",
    steps: [
      {
        name: "Votre entreprise et le fournisseur",
        text: "Vos coordonnées en haut, le fournisseur dans le champ « Fournisseur », et l'adresse de livraison si elle diffère.",
      },
      {
        name: "Ce que vous commandez",
        text: "Chaque article avec référence, quantité et prix convenu, le taux de TVA et la date de livraison souhaitée.",
      },
      {
        name: "Envoyer au fournisseur",
        text: "Téléchargez le PDF et envoyez-le. Gardez son numéro : il figurera sur la facture du fournisseur.",
      },
    ],
    mustTitle: "Ce que doit contenir un bon de commande",
    mustIntro:
      "Un bon de commande clair évite les erreurs de livraison et facilite le contrôle de la facture qui suivra.",
    mustHave: [
      "Le mot « Bon de commande » et un numéro",
      "La date de la commande",
      "Votre entreprise et le fournisseur",
      "L'adresse de livraison",
      "Chaque article : référence, désignation, quantité, prix",
      "Le total HT, la TVA et le total TTC",
      "La date de livraison souhaitée",
      "Les conditions de paiement convenues",
    ],
    typesTitle: "Bon de commande, devis ou facture ?",
    types: [
      {
        title: "Devis",
        text: "Établi par le fournisseur : son offre de prix, avant votre décision.",
      },
      {
        title: "Bon de commande",
        text: "Établi par vous, l'acheteur : la commande ferme, souvent à partir du devis.",
      },
      {
        title: "Facture",
        text: "Établie par le fournisseur après la livraison, en reprenant le numéro de votre bon de commande.",
      },
    ],
    typesNote:
      "Dans le générateur, le bon de commande met le fournisseur à la place du client, et le titre devient « Bon de commande ».",
    termsTitle: "Le numéro de commande sur la facture",
    termsText:
      "Parmi les mentions obligatoires d'une facture, service-public.fr cite le numéro du bon de commande lorsqu'il a été préalablement établi par l'acheteur. Votre numéro de bon de commande doit donc se retrouver sur la facture du fournisseur : c'est ce qui permet de rapprocher commande, livraison et facture. Le bon de commande lui-même n'a pas de forme imposée, mais une fois accepté par le fournisseur il engage les deux parties sur les articles, les quantités et les prix. Pour des achats réguliers chez le même fournisseur, gardez la même série de numéros et un modèle avec vos conditions.",
    tipsTitle: "Bonnes pratiques d'achat",
    tips: [
      {
        title: "Une série de numéros",
        text: "Le générateur propose le préfixe PO pour vos bons de commande ; gardez une série continue pour vos achats.",
      },
      {
        title: "Les prix du devis",
        text: "Reprenez les prix et références du devis du fournisseur, et citez le devis dans les notes.",
      },
      {
        title: "Contrôler à réception",
        text: "Comparez le bon de livraison avec votre commande avant de signer, puis la facture avec les deux.",
      },
    ],
    vsTitle: "Ce générateur ou l'application Invoicor ?",
    vsIntro:
      "Le générateur fait des bons de commande. L'application Invoicor ne fait que des factures, pour vos ventes à vos clients.",
    vsCaption: "Bon de commande dans le générateur et application Invoicor comparés",
    compare: [
      ["Bons de commande", "Oui, avec le fournisseur", "Non, factures uniquement"],
      PRICE,
      WATERMARK,
      ["Lignes", "Jusqu'à 10", "Jusqu'à 50 (Pro)"],
      WHERE,
    ],
    moreTitle: "Côté ventes : vos factures",
    moreBefore: "Pour facturer vos propres clients, voyez nos",
    moreAfter: ", par exemple :",
    useCases: [
      { href: "/fr/modeles/facture-commerciale", label: "Facture commerciale" },
      { href: "/fr/modeles/facture-sous-traitant", label: "Facture de sous-traitant" },
      { href: "/fr/mentions-obligatoires-facture", label: "Mentions obligatoires d'une facture" },
    ],
    faqTitle: "Bon de commande : questions fréquentes",
    faqs: [
      FREE("bons de commande"),
      {
        question: "Un bon de commande est-il obligatoire ?",
        answer:
          "Non, mais s'il existe, son numéro fait partie des mentions obligatoires de la facture du fournisseur. Il facilite aussi le contrôle de la livraison.",
      },
      {
        question: "Le bon de commande engage-t-il ?",
        answer:
          "Une fois accepté par le fournisseur, il engage les deux parties sur ce qui est commandé et au prix indiqué.",
      },
      {
        question: "Où mettre l'adresse de livraison ?",
        answer:
          "Dans le champ prévu pour la livraison ; le fournisseur occupe la place du client sur le document.",
      },
      {
        question: "L'application Invoicor fait-elle des bons de commande ?",
        answer:
          "Non, l'application ne fait que des factures. Les bons de commande se font ici, dans le générateur gratuit.",
      },
    ],
  },

  delivery_note: {
    ...COMMON,
    meta: {
      title: "Bon de livraison gratuit : créez-le en PDF | Invoicor",
      description:
        "Créez un bon de livraison en ligne : articles et quantités sans les prix, adresse de livraison, place pour la signature, en PDF. Gratuit, sans inscription.",
    },
    crumb: "Bon de livraison",
    h1: "Créer un bon de livraison",
    lead: "Joignez à chaque livraison un bon de livraison : ce qui est livré et en quelle quantité, sans les prix. Gratuit, sans compte, en PDF à imprimer ou envoyer.",
    howTitle: "Un bon de livraison en 3 étapes",
    howDescription: "Créer un bon de livraison en ligne et le télécharger en PDF.",
    steps: [
      {
        name: "Votre entreprise et l'adresse de livraison",
        text: "Vos coordonnées en haut, le client et l'adresse de livraison dans le champ prévu.",
      },
      {
        name: "Ce qui est livré",
        text: "Chaque article et sa quantité. Les prix et totaux n'apparaissent pas sur un bon de livraison.",
      },
      {
        name: "Imprimer ou joindre",
        text: "Téléchargez le PDF et glissez-le dans le colis ou présentez-le à la remise. Prévoyez la signature dans les notes.",
      },
    ],
    mustTitle: "Ce que doit montrer un bon de livraison",
    mustIntro:
      "Aucun modèle n'est imposé. Ces informations le rendent utile au destinataire et à la facture qui suit.",
    mustHave: [
      "Le mot « Bon de livraison » et un numéro",
      "La date de livraison",
      "Votre entreprise et le client",
      "L'adresse de livraison si elle diffère",
      "Chaque article avec désignation et quantité",
      "La référence de la commande du client",
      "Le nombre de colis ou de palettes",
      "Une place pour les réserves, la date et la signature",
    ],
    typesTitle: "Bon de livraison, facture ou bordereau ?",
    types: [
      {
        title: "Bon de livraison",
        text: "Accompagne la marchandise, sans prix. Le destinataire signe et note ses réserves.",
      },
      {
        title: "Facture",
        text: "Demande le paiement, avec prix, TVA et toutes les mentions obligatoires.",
      },
      {
        title: "Bordereau de colisage",
        text: "Détaille le contenu de chaque colis. Pour un petit envoi, le bon de livraison suffit.",
      },
    ],
    typesNote:
      "Les prix restent hors du bon de livraison parce que celui qui reçoit n'est souvent pas celui qui paie : un entrepôt, un chantier, un cadeau.",
    termsTitle: "Signature et réserves",
    termsText:
      "Le bon de livraison n'est pas un document à mentions imposées, mais il devient précieux une fois signé : il prouve que la marchandise est arrivée, à quelle date et dans quel état. Laissez au destinataire une place pour écrire ses réserves (colis abîmé, quantité manquante) avant de signer. La facture qui suit doit indiquer la date de la livraison ; la référence du bon de livraison dans la facture aide votre client à rapprocher les deux. Si le client avait émis un bon de commande, son numéro figure aussi sur la facture, comme le rappelle la liste des mentions obligatoires sur service-public.fr.",
    tipsTitle: "Bonnes pratiques à la livraison",
    tips: [
      {
        title: "Faire signer",
        text: "Une ligne « Reçu en bon état le … par … » avec nom, date et signature évite bien des litiges.",
      },
      {
        title: "Livraisons partielles",
        text: "Écrivez « Livraison partielle 1 sur 2 » dans les notes quand une commande arrive en plusieurs fois.",
      },
      {
        title: "Ensuite la facture",
        text: "Passez le même brouillon en « Facture » après la livraison : les articles restent, prix et totaux réapparaissent.",
      },
    ],
    vsTitle: "Ce générateur ou l'application Invoicor ?",
    vsIntro:
      "Le générateur fait des bons de livraison. L'application Invoicor ne fait que des factures : le bon de livraison se fait ici, la facture ensuite dans l'application ou ici.",
    vsCaption: "Bon de livraison dans le générateur et application Invoicor comparés",
    compare: [
      ["Bons de livraison", "Oui, sans les prix", "Non, factures uniquement"],
      PRICE,
      WATERMARK,
      ["Clients et lignes enregistrés", "Dans ce navigateur uniquement", "Oui, sur votre compte"],
      WHERE,
    ],
    moreTitle: "Après la livraison : la facture",
    moreBefore: "Pour la facture après la livraison, voyez nos",
    moreAfter: ", par exemple :",
    useCases: [
      { href: "/fr/modeles/facture-vente", label: "Facture de vente" },
      { href: "/fr/modeles/facture-commerciale", label: "Facture commerciale" },
      { href: "/fr/modeles/facture-solde", label: "Facture de solde" },
    ],
    faqTitle: "Bon de livraison : questions fréquentes",
    faqs: [
      FREE("bons de livraison"),
      {
        question: "Les prix figurent-ils sur le bon de livraison ?",
        answer:
          "Non. Quand vous choisissez « Bon de livraison », le générateur masque les colonnes de prix et les totaux : seuls les articles et les quantités apparaissent.",
      },
      {
        question: "Comment le faire signer ?",
        answer:
          "Imprimez le PDF ou montrez-le sur votre téléphone, et faites signer le destinataire avec son nom. Une ligne pour les réserves dans les notes est utile.",
      },
      {
        question: "Un seul bon pour plusieurs colis ?",
        answer:
          "Oui. Listez tout ce qui est expédié et indiquez le nombre de colis, par exemple « 3 cartons », dans les notes.",
      },
      {
        question: "L'application Invoicor fait-elle des bons de livraison ?",
        answer:
          "Non, l'application ne fait que des factures. Les bons de livraison se font ici, la facture dans l'application ou ici.",
      },
    ],
  },

  work_order: {
    ...COMMON,
    meta: {
      title: "Bon d'intervention gratuit : modèle en PDF | Invoicor",
      description:
        "Créez un bon d'intervention en ligne : travaux, matériel, heures et date de fin, en PDF à faire signer. Gratuit, sans inscription, puis en facture.",
    },
    crumb: "Bon d'intervention",
    h1: "Créer un bon d'intervention",
    lead: "Notez ce qui est prévu ou fait chez le client : travaux, matériel, heures et date de fin. Gratuit, sans compte, en PDF à faire signer sur place.",
    howTitle: "Un bon d'intervention en 3 étapes",
    howDescription: "Créer un bon d'intervention en ligne et le télécharger en PDF.",
    steps: [
      {
        name: "Votre entreprise et le client",
        text: "Vos coordonnées, puis le client et, dans les notes, l'adresse de l'intervention et le contact sur place.",
      },
      {
        name: "Décrire l'intervention",
        text: "Les tâches, le matériel et les heures prévues, avec les prix s'ils sont convenus, et la date d'achèvement.",
      },
      {
        name: "Faire signer, puis facturer",
        text: "Téléchargez le PDF pour le chantier ou la validation du client. Le travail fait, passez le même brouillon en « Facture ».",
      },
    ],
    mustTitle: "Ce que doit contenir un bon d'intervention",
    mustIntro:
      "Aucun modèle n'est imposé par la loi. Ces éléments répondent d'avance aux questions du client et préparent la facture.",
    mustHave: [
      "Le titre et un numéro d'intervention",
      "La date et la date d'achèvement",
      "Le client et l'adresse de l'intervention",
      "Le problème constaté et les travaux réalisés",
      "Le matériel et les pièces utilisés",
      "Les heures de main-d'œuvre et les prix convenus",
      "Le contact et l'accès sur place",
      "La signature du client",
    ],
    typesTitle: "Bon d'intervention, devis ou facture ?",
    types: [
      {
        title: "Devis",
        text: "Avant : le prix du travail, obligatoire pour un dépannage chez un particulier.",
      },
      {
        title: "Bon d'intervention",
        text: "Pendant ou juste après : ce qui a été fait, signé par le client.",
      },
      {
        title: "Facture",
        text: "Ensuite : le paiement, avec toutes les mentions obligatoires.",
      },
    ],
    typesNote:
      "Certaines entreprises s'en servent en interne, du bureau au technicien ; d'autres le font signer au client. Le générateur convient aux deux.",
    termsTitle: "Dépannage chez un particulier : devis, bon, facture",
    termsText:
      "Pour un dépannage, une réparation ou un entretien chez un particulier, le devis est obligatoire avant l'intervention, dès le premier euro, rappellent service-public.fr et la DGCCRF. Le bon d'intervention, lui, n'est imposé par aucun texte, mais signé par le client il prouve ce qui a été fait, le temps passé et le matériel posé. Une fois la prestation rendue, le client particulier doit recevoir une note dès 25 € TTC, et la facture complète reprend les travaux du bon. Séparez main-d'œuvre, déplacement et matériel dès le bon : la facture n'en sera que plus claire.",
    tipsTitle: "Bonnes pratiques",
    tips: [
      {
        title: "Faire valider avant",
        text: "Pour un travail en régie, faites signer le bon avant de commencer, surtout si le temps n'est pas connu d'avance.",
      },
      {
        title: "Noter les ajouts",
        text: "Une tâche s'ajoute sur place ? Notez-la et faites-la valider : la facture suivra sans surprise.",
      },
      {
        title: "Photos à l'appui",
        text: "Une photo avant et après, et une note brève, répondent à beaucoup de questions plus tard.",
      },
    ],
    vsTitle: "Ce générateur ou l'application Invoicor ?",
    vsIntro:
      "Le générateur fait des bons d'intervention. L'application Invoicor ne fait que des factures : le bon se fait ici, la facture ensuite dans l'application ou ici.",
    vsCaption: "Bon d'intervention dans le générateur et application Invoicor comparés",
    compare: [
      ["Bons d'intervention", "Oui", "Non, factures uniquement"],
      ["En faire une facture", "Changer le même brouillon", "Créer la facture dans l'application"],
      PRICE,
      WATERMARK,
      WHERE,
    ],
    moreTitle: "Après l'intervention : la facture",
    moreBefore: "Pour la facture après le travail, voyez nos",
    moreAfter: ", par exemple :",
    useCases: [
      { href: "/fr/modeles/facture-travaux", label: "Facture de travaux" },
      { href: "/fr/modeles/facture-plombier", label: "Facture de plombier" },
      { href: "/fr/modeles/facture-electricien", label: "Facture d'électricien" },
    ],
    faqTitle: "Bon d'intervention : questions fréquentes",
    faqs: [
      FREE("bons d'intervention"),
      {
        question: "Le bon d'intervention est-il obligatoire ?",
        answer:
          "Non, aucun texte ne l'impose. Le devis l'est pour un dépannage chez un particulier ; le bon signé sert de preuve de ce qui a été fait.",
      },
      {
        question: "Faut-il y mettre les prix ?",
        answer:
          "Ce n'est pas obligatoire. Beaucoup indiquent les prix convenus ou les heures estimées pour que le client valide le coût en même temps que les travaux.",
      },
      {
        question: "Comment en faire une facture ?",
        answer:
          "Dans le même brouillon, choisissez « Facture » sous « Document » : les lignes restent, le titre, le numéro et les dates changent. Ajustez les heures au temps réel.",
      },
      {
        question: "L'application Invoicor fait-elle des bons d'intervention ?",
        answer:
          "Non, l'application ne fait que des factures. Les bons d'intervention se font ici, la facture dans l'application ou ici.",
      },
    ],
  },
};
