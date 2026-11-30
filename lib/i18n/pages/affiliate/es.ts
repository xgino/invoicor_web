import type { AffiliateDict } from "./en";

/** The affiliate page (P6) in Spanish, tú. Same facts as en.ts; sign-up on GoMarketMe is in English, said plainly. */
export const es: AffiliateDict = {
  meta: {
    title: "Programa de afiliados: {c} % recurrente | Invoicor",
    description:
      "Recomienda Invoicor, la app de facturas para iPhone, y gana el {c} % de cada suscripción, cada mes, mientras el cliente siga. Gratis y con alta inmediata.",
  },
  home: "Inicio",
  crumb: "Programa de afiliados",
  eyebrow: "Programa de afiliados",
  title: "Tu audiencia hace facturas. Gana cuando se suscriba.",
  subtitle:
    "Recomienda Invoicor a autónomos, profesionales y pequeñas empresas. Gana el {c} % de cada suscripción, cada mes, mientras sigan.",
  cta: "Hazte afiliado",
  ctaNote:
    "Gratis, con alta inmediata, en un minuto. El registro y el panel van por nuestra plataforma GoMarketMe, en inglés.",
  highlights: [
    {
      title: "Gana mientras duermes",
      text: "Las comisiones corren 24/7",
    },
    {
      title: "Cobro cada mes",
      text: "No es un pago único",
    },
    {
      title: "Sin límite",
      text: "1 o 1.000 referidos",
    },
    {
      title: "Fácil de recomendar",
      text: "{n} facturas gratis, sin suscripción",
    },
  ],
  howEyebrow: "Cómo funciona",
  howTitle: "Tres pasos. Después, funciona solo.",
  step: "Paso {i}",
  steps: [
    {
      title: "Regístrate gratis",
      text: "Crea tu cuenta de afiliado en un minuto. Sin esperas: tienes tu enlace de seguimiento al momento.",
    },
    {
      title: "Compártelo con tu audiencia",
      text: "Un post, un vídeo de YouTube, una newsletter, una publicación en redes: tu enlace funciona en todas partes.",
    },
    {
      title: "Cobra cada mes",
      text: "Cuando alguien se suscribe con tu enlace, ganas el {c} % de su plan, cada mes que siga.",
    },
  ],
  whyEyebrow: "Por qué recomendar Invoicor",
  whyTitle: "Casi todos los programas pagan una vez. Nosotros, cada mes.",
  reasons: [
    {
      title: "{c} % recurrente, de por vida",
      text: "Un solo suscriptor Pro a {pro} al mes te da {proM} cada mes: {proY} al año por un único referido.",
    },
    {
      title: "Panel en tiempo real",
      text: "Sigue clics, altas y ganancias en directo, y mira qué contenido funciona.",
    },
    {
      title: "Pagos mensuales",
      text: "El día {day} de cada mes, por PayPal o Wise. Mínimo {min}.",
    },
    {
      title: "Fácil de recomendar",
      text: "{n} facturas gratis, sin marca de agua, sin suscripción. Tu audiencia lo prueba sin riesgo y tú ganas cuando se pasa a un plan de pago.",
    },
    {
      title: "Una audiencia enorme",
      text: "Cada autónomo, profesional y pequeña empresa hace facturas, todos los meses.",
    },
  ],
  perfectTitle: "Ideal para",
  perfectText: "Si tu audiencia hace facturas, Invoicor le encaja.",
  audiences: [
    "YouTubers para autónomos",
    "Blogs de negocios",
    "Creadores de ingresos extra",
    "Creadores de contabilidad",
    "Coaches",
    "Podcasts de pymes",
    "Creadores de finanzas",
    "Comunidades de profesionales",
    "Nómadas digitales",
    "Diseñadores web",
    "Asistentes virtuales",
    "Asesorías y gestorías",
  ],
  faqEyebrow: "Preguntas frecuentes",
  faqTitle: "Lo que más nos preguntan",
  faqs: [
    {
      question: "¿Qué significa comisión recurrente?",
      answer:
        "Cobras cada mes que tu referido siga suscrito. Un usuario Pro ({pro} al mes) te da {proM} al mes; a los 12 meses, {proY}. Y sigue mientras se quede.",
    },
    {
      question: "¿Cómo se calcula la comisión?",
      answer:
        "Ganas el {c} % del precio de la suscripción en el App Store, sin impuestos. Los precios de arriba son en dólares estadounidenses; el App Store muestra a tu audiencia el precio en euros, y la comisión sigue lo que realmente se paga. Apple cobra y nosotros te atribuimos la venta.",
    },
    {
      question: "¿Cómo y cuándo cobro?",
      answer:
        "El día {day} de cada mes, por PayPal o Wise. El mínimo es {min}; si no llegas, el saldo pasa al mes siguiente.",
    },
    {
      question: "¿Y si alguien cancela o pide un reembolso?",
      answer:
        "Si un suscriptor cancela, tu comisión se detiene desde ese momento. Un reembolso anula la comisión de ese periodo. Solo ganas con suscriptores activos que pagan.",
    },
    {
      question: "¿Puedo hacer publicidad de pago?",
      answer:
        "Sí, cualquier canal vale. La única regla: no pujar por «Invoicor» como palabra clave en anuncios de búsqueda (Google, Bing, Apple Search Ads).",
    },
    {
      question: "¿El registro está en español?",
      answer:
        "No. El programa va por GoMarketMe, una plataforma de afiliación para apps, en inglés. La app hace facturas en español y en otros 10 idiomas; su interfaz está en inglés.",
    },
    {
      question: "¿Tengo que declarar las comisiones?",
      answer:
        "Por lo general, sí: son ingresos. Cómo declararlos depende de tu situación (autónomo o no); si dudas, consúltalo con tu asesoría.",
    },
  ],
  closingTitle: "Tu audiencia factura cada semana.",
  closingGradient: "Gana con ello.",
  closingText:
    "Únete al programa de afiliados de Invoicor: {c} % recurrente, sin límite, sin caducidad.",
  calc: {
    label: "Tu extracto de comisiones",
    planLegend: "Plan al que se suscriben",
    perMonth: "/mes",
    subscribers: "Suscriptores de pago que traes",
    ofPlan: "{c} % de {plan}",
    perSubscriber: "{price}/mes por suscriptor",
    times: "× {k} suscriptores",
    timesDetail: "Cada mes que sigan suscritos",
    perYear: "Al año",
    total: "Ganas al mes",
    note: "La comisión es el {c} % del precio de la suscripción sin impuestos. Ejemplo con los precios en dólares; el App Store muestra el precio en tu moneda y los importes reales pueden variar.",
  },
};
