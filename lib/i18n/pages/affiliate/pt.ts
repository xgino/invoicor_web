import type { AffiliateDict } from "./en";

/** The affiliate page (P6) in Portuguese (Portugal), você. Same facts as en.ts; sign-up on GoMarketMe is in English, said plainly. */
export const pt: AffiliateDict = {
  meta: {
    title: "Programa de afiliados: {c} % recorrente | Invoicor",
    description:
      "Recomende o Invoicor, a app de faturas para iPhone, e ganhe {c} % de cada subscrição, todos os meses, enquanto o cliente ficar. Grátis e aprovação imediata.",
  },
  home: "Início",
  crumb: "Programa de afiliados",
  eyebrow: "Programa de afiliados",
  title: "O seu público passa faturas. Ganhe quando subscreverem.",
  subtitle:
    "Recomende o Invoicor a trabalhadores independentes, profissionais e pequenas empresas. Ganhe {c} % de cada subscrição, todos os meses, enquanto ficarem.",
  cta: "Tornar-me afiliado",
  ctaNote:
    "Grátis, aprovação imediata, num minuto. A inscrição e o painel são feitos na nossa plataforma GoMarketMe, em inglês.",
  highlights: [
    {
      title: "Ganhe enquanto dorme",
      text: "As comissões correm 24/7",
    },
    {
      title: "Pago todos os meses",
      text: "Não é um pagamento único",
    },
    {
      title: "Sem limite",
      text: "1 ou 1000 indicações",
    },
    {
      title: "Fácil de recomendar",
      text: "{n} faturas grátis, sem subscrição",
    },
  ],
  howEyebrow: "Como funciona",
  howTitle: "Três passos. Depois, funciona sozinho.",
  step: "Passo {i}",
  steps: [
    {
      title: "Inscreva-se grátis",
      text: "Crie a sua conta de afiliado num minuto. Sem espera: recebe logo o seu link de acompanhamento.",
    },
    {
      title: "Partilhe com o seu público",
      text: "Artigo de blogue, vídeo no YouTube, newsletter, publicação nas redes: o seu link funciona em todo o lado.",
    },
    {
      title: "Receba todos os meses",
      text: "Quando alguém subscreve através do seu link, ganha {c} % do plano dessa pessoa, em cada mês que ficar.",
    },
  ],
  whyEyebrow: "Porquê recomendar o Invoicor",
  whyTitle: "A maioria dos programas paga uma vez. Nós pagamos todos os meses.",
  reasons: [
    {
      title: "{c} % recorrente, para sempre",
      text: "Um único subscritor Pro a {pro} por mês dá-lhe {proM} todos os meses: {proY} por ano com uma só indicação.",
    },
    {
      title: "Painel em tempo real",
      text: "Acompanhe cliques, inscrições e ganhos ao vivo, e veja que conteúdos funcionam.",
    },
    {
      title: "Pagamentos mensais",
      text: "No dia {day} de cada mês, por PayPal ou Wise. Mínimo {min}.",
    },
    {
      title: "Fácil de recomendar",
      text: "{n} faturas grátis, sem marca de água, sem subscrição. O seu público experimenta sem risco; ganha quando passarem a um plano pago.",
    },
    {
      title: "Um público enorme",
      text: "Todos os independentes, profissionais e pequenas empresas passam faturas, todos os meses.",
    },
  ],
  perfectTitle: "Ideal para",
  perfectText: "Se o seu público passa faturas, o Invoicor encaixa.",
  audiences: [
    "YouTubers para freelancers",
    "Blogues de negócios",
    "Criadores de rendimento extra",
    "Criadores de contabilidade",
    "Coaches",
    "Podcasts para PME",
    "Criadores de finanças",
    "Comunidades de profissionais",
    "Nómadas digitais",
    "Web designers",
    "Assistentes virtuais",
    "Contabilistas",
  ],
  faqEyebrow: "Perguntas frequentes",
  faqTitle: "Perguntas frequentes",
  faqs: [
    {
      question: "O que significa comissão recorrente?",
      answer:
        "Recebe em cada mês em que a sua indicação continuar subscrita. Um utilizador Pro ({pro} por mês) dá-lhe {proM} por mês; ao fim de 12 meses, {proY}. E continua enquanto ficar.",
    },
    {
      question: "Como é calculada a comissão?",
      answer:
        "Ganha {c} % do preço da subscrição na App Store, sem impostos. Os preços acima estão em dólares americanos; a App Store mostra ao seu público o preço em euros, e a comissão segue o que é realmente pago. A Apple cobra e nós atribuímos-lhe a venda.",
    },
    {
      question: "Como e quando recebo?",
      answer:
        "No dia {day} de cada mês, por PayPal ou Wise. O mínimo é {min}; abaixo disso, o saldo passa para o mês seguinte.",
    },
    {
      question: "E se alguém cancelar ou pedir reembolso?",
      answer:
        "Se um subscritor cancelar, a sua comissão para a partir daí. Um reembolso anula a comissão desse período. Só ganha com subscritores ativos e pagantes.",
    },
    {
      question: "Posso fazer publicidade paga?",
      answer:
        "Sim, qualquer canal serve. A única regra: não licitar «Invoicor» como palavra-chave em anúncios de pesquisa (Google, Bing, Apple Search Ads).",
    },
    {
      question: "A inscrição está em português?",
      answer:
        "Não. O programa funciona através da GoMarketMe, uma plataforma de afiliados para apps, em inglês. A app faz faturas em português e noutras 10 línguas; a interface está em inglês.",
    },
    {
      question: "Tenho de declarar as comissões?",
      answer:
        "Em regra, sim: são rendimentos. A forma de os declarar depende da sua situação (por exemplo, com atividade aberta nas Finanças); em caso de dúvida, fale com o seu contabilista.",
    },
  ],
  closingTitle: "O seu público fatura todas as semanas.",
  closingGradient: "Ganhe com isso.",
  closingText:
    "Junte-se ao programa de afiliados do Invoicor: {c} % recorrente, sem limite, sem prazo.",
  calc: {
    label: "O seu extrato de comissões",
    planLegend: "Plano que subscrevem",
    perMonth: "/mês",
    subscribers: "Subscritores pagantes que indica",
    ofPlan: "{c} % de {plan}",
    perSubscriber: "{price}/mês por subscritor",
    times: "× {k} subscritores",
    timesDetail: "Em cada mês que ficarem",
    perYear: "Por ano",
    total: "Ganha por mês",
    note: "A comissão é de {c} % do preço da subscrição sem impostos. Exemplo com os preços em dólares; a App Store mostra o preço na sua moeda e os valores reais podem variar.",
  },
};
