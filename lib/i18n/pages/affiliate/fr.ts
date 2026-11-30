import type { AffiliateDict } from "./en";

/** The affiliate page (P6) in French, vous. Same facts as en.ts; sign-up on GoMarketMe is in English, said plainly. */
export const fr: AffiliateDict = {
  meta: {
    title: "Programme d'affiliation : {c} % récurrents | Invoicor",
    description:
      "Recommandez Invoicor, l'app de facturation pour iPhone : {c} % de chaque abonnement, chaque mois, tant que le client reste. Gratuit, validé d'office.",
  },
  home: "Accueil",
  crumb: "Programme d'affiliation",
  eyebrow: "Programme d'affiliation",
  title: "Votre audience envoie des factures. Soyez payé quand elle s'abonne.",
  subtitle:
    "Recommandez Invoicor aux indépendants, artisans et petites entreprises. Touchez {c} % de chaque abonnement, chaque mois, tant qu'ils restent.",
  cta: "Devenir affilié",
  ctaNote:
    "Gratuit, validé d'office, en une minute. L'inscription et le tableau de bord passent par notre plateforme GoMarketMe, en anglais.",
  highlights: [
    {
      title: "Des gains jour et nuit",
      text: "Les commissions tournent 24 h/24",
    },
    {
      title: "Payé chaque mois",
      text: "Pas un versement unique",
    },
    {
      title: "Aucun plafond",
      text: "1 ou 1 000 filleuls",
    },
    {
      title: "Facile à recommander",
      text: "{n} factures gratuites, sans abonnement",
    },
  ],
  howEyebrow: "Comment ça marche",
  howTitle: "Trois étapes. Ensuite, tout roule.",
  step: "Étape {i}",
  steps: [
    {
      title: "Inscription gratuite",
      text: "Créez votre compte en une minute. Pas d'attente : votre lien de suivi est prêt tout de suite.",
    },
    {
      title: "Partagez avec votre audience",
      text: "Article de blog, vidéo YouTube, newsletter, post sur les réseaux : votre lien fonctionne partout.",
    },
    {
      title: "Payé chaque mois",
      text: "Quand quelqu'un s'abonne via votre lien, vous touchez {c} % de sa formule, chaque mois où il reste.",
    },
  ],
  whyEyebrow: "Pourquoi recommander Invoicor",
  whyTitle: "La plupart des programmes paient une fois. Nous, chaque mois.",
  reasons: [
    {
      title: "{c} % récurrents, à vie",
      text: "Un seul abonné Pro à {pro} par mois vous rapporte {proM} chaque mois, soit {proY} par an pour un seul filleul.",
    },
    {
      title: "Tableau de bord en temps réel",
      text: "Suivez clics, inscriptions et gains en direct, et voyez quels contenus fonctionnent.",
    },
    {
      title: "Versement mensuel",
      text: "Le {day} de chaque mois, par PayPal ou Wise. Minimum {min}.",
    },
    {
      title: "Facile à recommander",
      text: "{n} factures gratuites, sans filigrane, sans abonnement. Votre audience essaie sans risque, vous gagnez quand elle passe à une formule payante.",
    },
    {
      title: "Un public immense",
      text: "Chaque indépendant, artisan et dirigeant de TPE envoie des factures, tous les mois.",
    },
  ],
  perfectTitle: "Idéal pour",
  perfectText: "Si votre audience envoie des factures, Invoicor lui parle.",
  audiences: [
    "YouTubeurs pour indépendants",
    "Blogs business",
    "Créateurs side business",
    "Créateurs compta",
    "Coachs",
    "Podcasts TPE",
    "Créateurs finances",
    "Communautés d'artisans",
    "Nomades numériques",
    "Webdesigners",
    "Assistantes indépendantes",
    "Experts-comptables",
  ],
  faqEyebrow: "FAQ",
  faqTitle: "Questions fréquentes",
  faqs: [
    {
      question: "Que veut dire commission récurrente ?",
      answer:
        "Vous êtes payé chaque mois où votre filleul reste abonné. Un abonné Pro ({pro} par mois) vous rapporte {proM} par mois ; au bout de 12 mois, {proY}. Et cela continue tant qu'il reste.",
    },
    {
      question: "Comment la commission est-elle calculée ?",
      answer:
        "Vous touchez {c} % du prix de l'abonnement sur l'App Store, hors taxes. Les prix ci-dessus sont les prix en dollars US ; l'App Store affiche à votre audience le prix en euros, et la commission suit ce qui est réellement payé. Apple encaisse, nous attribuons la vente.",
    },
    {
      question: "Comment et quand suis-je payé ?",
      answer:
        "Le {day} de chaque mois, par PayPal ou Wise. Le minimum est de {min} ; en dessous, le solde est reporté au mois suivant.",
    },
    {
      question: "Et en cas de résiliation ou de remboursement ?",
      answer:
        "Si un abonné résilie, votre commission s'arrête à partir de là. Un remboursement annule la commission de la période. Vous ne gagnez que sur des abonnés actifs et payants.",
    },
    {
      question: "Puis-je faire de la publicité payante ?",
      answer:
        "Oui, tous les canaux sont permis. Seule règle : pas d'enchères sur le mot-clé « Invoicor » dans les annonces de recherche (Google, Bing, Apple Search Ads).",
    },
    {
      question: "L'inscription est-elle en français ?",
      answer:
        "Non. Le programme passe par GoMarketMe, une plateforme d'affiliation pour applications, en anglais. L'app, elle, crée des factures en français et dans 10 autres langues ; son interface est en anglais.",
    },
    {
      question: "Dois-je déclarer mes commissions ?",
      answer:
        "En règle générale, oui : ce sont des revenus. La façon de les déclarer dépend de votre statut (micro-entreprise ou autre) ; en cas de doute, demandez à votre expert-comptable.",
    },
  ],
  closingTitle: "Votre audience facture chaque semaine.",
  closingGradient: "Gagnez avec elle.",
  closingText:
    "Rejoignez le programme d'affiliation Invoicor : {c} % récurrents, sans plafond, sans date de fin.",
  calc: {
    label: "Votre relevé de commissions",
    planLegend: "Formule choisie par l'abonné",
    perMonth: "/mois",
    subscribers: "Abonnés payants que vous apportez",
    ofPlan: "{c} % de {plan}",
    perSubscriber: "{price}/mois par abonné",
    times: "× {k} abonnés",
    timesDetail: "Chaque mois où ils restent abonnés",
    perYear: "Par an",
    total: "Vous gagnez par mois",
    note: "La commission est de {c} % du prix de l'abonnement hors taxes. Exemple avec les prix en dollars US ; l'App Store affiche le prix dans votre devise, les montants réels peuvent varier.",
  },
};
