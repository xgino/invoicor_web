import type { DocPageKey } from "./documents-en";
import type { GeneratorDict } from "./en";

/**
 * The document generator pages in Spanish (G2–G10 es): the same tool as /es/crear-factura,
 * opened in that document's mode, with text written for Spain (not translated). Facts checked
 * 2026-11-29 on boe.es (RD 1619/2012, RD 1457/1986). Parked: nota de crédito (in Spain an invoice
 * is corrected with a factura rectificativa, RD 1619/2012 art. 15), orden de compra and orden de
 * trabajo (mostly Latin American demand): seo/pages/G-generators.csv.
 */
type Page = GeneratorDict["page"];

const COMMON = {
  home: "Inicio",
  eyebrow: "Gratis · sin registro",
  howEyebrow: "Cómo funciona",
  mustEyebrow: "Checklist",
  typesEyebrow: "Lo básico",
  termsEyebrow: "Conviene saber",
  tipsEyebrow: "Buenas costumbres",
  vsEyebrow: "Tú eliges",
  vsGenerator: "Generador",
  vsApp: "App",
  moreEyebrow: "Plantillas",
  moreLink: "plantillas de factura",
  moreEnglishNote: "",
  faqEyebrow: "Preguntas frecuentes",
  mustNote: "",
} satisfies Partial<Page>;

const PRICE: [string, string, string] = [
  "Precio",
  "Gratis",
  "{n} facturas gratis, después un plan",
];
const WATERMARK: [string, string, string] = [
  "Marca de agua",
  "Pequeña línea «Created with invoicor.com»",
  "Ninguna",
];
const WHERE: [string, string, string] = ["Dónde", "Cualquier navegador", "iPhone y iPad"];
const FREE = (what: string) => ({
  question: `¿Es gratis el generador de ${what}?`,
  answer:
    "Sí, sin cuenta y sin coste. Cada PDF lleva abajo una pequeña línea «Created with invoicor.com».",
});

export const DOC_PAGES_ES: Partial<Record<DocPageKey, Page>> = {
  receipt: {
    ...COMMON,
    meta: {
      title: "Hacer un recibo de pago gratis en PDF | Invoicor",
      description:
        "Haz un recibo de pago online: importe, fecha, forma de pago e IVA, en PDF con tu logo. Gratis, sin registro, también para pagos en efectivo.",
    },
    crumb: "Hacer un recibo",
    h1: "Hacer un recibo de pago",
    lead: "Entrega a tu cliente un recibo limpio en un minuto: qué ha pagado, cuánto, cuándo y cómo. Gratis, sin cuenta, en PDF para enviar o imprimir.",
    howTitle: "Un recibo en 3 pasos",
    howDescription: "Hacer un recibo de pago online y descargarlo en PDF.",
    steps: [
      {
        name: "Tu negocio y quien paga",
        text: "Tu nombre o razón social, dirección y NIF, y después quién ha pagado. Con tu logo, el recibo encaja con el resto de tus documentos.",
      },
      {
        name: "Qué se ha pagado",
        text: "Cada servicio o producto con cantidad y precio, el tipo de IVA y la fecha del pago. El total aparece como importe pagado.",
      },
      {
        name: "Descargar el PDF",
        text: "Elige una plantilla, revisa la vista previa y descarga. Envíalo por email o imprímelo.",
      },
    ],
    mustTitle: "Qué debe llevar un recibo",
    mustIntro:
      "Un recibo demuestra que se ha pagado. Para tu contabilidad y la de tu cliente, conviene que muestre esto.",
    mustHave: [
      "La palabra «Recibo» y un número propio",
      "La fecha en que recibiste el pago",
      "Tu nombre o razón social, dirección y NIF",
      "Quién ha pagado",
      "Qué se ha pagado, con cantidad y precio",
      "El importe, con el IVA si lo repercutes",
      "La forma de pago: efectivo, tarjeta o transferencia",
      "Tu firma si lo entregas en papel",
    ],
    typesTitle: "¿Recibo, factura o factura simplificada?",
    types: [
      {
        title: "Factura",
        text: "Obligatoria por tus operaciones como empresario o profesional, con los datos del Reglamento de facturación.",
      },
      {
        title: "Factura simplificada",
        text: "La que sustituye al ticket: hasta 400 € con IVA en general, con menos datos.",
      },
      {
        title: "Recibo",
        text: "Confirma que el dinero ha llegado. No pide nada y no sustituye a la factura.",
      },
    ],
    typesNote:
      "Si ya enviaste una factura, cítala en las notas («Pago de la factura 2026-042»): así los dos documentos quedan enlazados.",
    termsTitle: "El recibo no sustituye a la factura",
    termsText:
      "El Real Decreto 1619/2012 obliga a empresarios y profesionales a expedir factura por las operaciones que realizan, con las excepciones que prevé; para importes pequeños basta a menudo una factura simplificada, hasta 400 € con IVA incluido. Un recibo es útil además, sobre todo si te pagan en efectivo: deja constancia de que el dinero se entregó, cuándo y cómo. Si tu cliente es una empresa y te practica retención de IRPF, lo que cuenta para su contabilidad y la tuya es la factura con la retención; el recibo solo confirma el pago neto. Recuerda también que los pagos en efectivo entre empresarios tienen un límite legal: si cobras en metálico importes altos, consulta a tu asesor.",
    tipsTitle: "Numerar, enviar y guardar",
    tips: [
      {
        title: "Una serie propia",
        text: "Usa un prefijo como REC-0001 para que los recibos no se mezclen con tus números de factura. El generador cambia el prefijo al elegir «Recibo».",
      },
      {
        title: "En efectivo, al momento",
        text: "Con un pago en metálico, el recibo suele ser la única prueba. Escribe «Pagado en efectivo el …» en las notas antes de que el cliente se vaya.",
      },
      {
        title: "Guarda una copia",
        text: "Conserva cada PDF con tu documentación: si el cliente pierde el suyo, tú tienes el mismo.",
      },
    ],
    vsTitle: "¿Este generador o la app Invoicor?",
    vsIntro:
      "El generador hace recibos. La app Invoicor solo hace facturas: allí marcas una factura como pagada y la envías como justificante.",
    vsCaption: "Generador de recibos gratis y app Invoicor comparados",
    compare: [
      ["Recibos", "Sí, como documento aparte", "Una factura marcada como pagada"],
      PRICE,
      WATERMARK,
      ["Clientes y conceptos guardados", "Solo en este navegador", "Sí, en tu cuenta"],
      WHERE,
    ],
    moreTitle: "Primero la factura, luego el recibo",
    moreBefore: "Para la factura antes del pago, mira nuestras",
    moreAfter: ", por ejemplo:",
    useCases: [
      { href: "/es/plantillas/factura-de-venta", label: "Factura de venta" },
      { href: "/es/plantillas/factura-sin-iva", label: "Factura sin IVA" },
      { href: "/es/factura-simplificada", label: "Factura simplificada" },
      { href: "/es/requisitos-factura", label: "Requisitos de una factura" },
    ],
    faqTitle: "Hacer un recibo: preguntas frecuentes",
    faqs: [
      FREE("recibos"),
      {
        question: "¿Un recibo sirve como factura?",
        answer:
          "No. Como empresario o profesional debes expedir factura por tus operaciones; para importes pequeños puede ser una factura simplificada. El recibo solo confirma el pago.",
      },
      {
        question: "¿Puedo hacer un recibo de un pago en efectivo?",
        answer:
          "Sí. Indica qué se ha pagado, la fecha del pago y escribe «Pagado en efectivo» en las notas: así el recibo dice cómo llegó el dinero.",
      },
      {
        question: "¿Hay que firmar el recibo?",
        answer:
          "No es imprescindible en un PDF enviado por email, pero un recibo impreso y entregado en mano gana con fecha y firma.",
      },
      {
        question: "¿La app Invoicor hace recibos?",
        answer:
          "No, la app solo hace facturas. Allí marcas una factura como pagada; los recibos aparte se hacen aquí, en el generador gratuito.",
      },
    ],
  },

  estimate: {
    ...COMMON,
    meta: {
      title: "Hacer un presupuesto gratis en PDF | Invoicor",
      description:
        "Haz un presupuesto online: trabajos, materiales, IVA y validez, en PDF con tu logo. Gratis, sin registro, y luego conviértelo en factura.",
    },
    crumb: "Hacer un presupuesto",
    h1: "Hacer un presupuesto",
    lead: "Pon por escrito lo que cuesta el trabajo antes de empezar: mano de obra, materiales, IVA y cuánto tiempo vale tu precio. Gratis, sin cuenta, en PDF.",
    howTitle: "Un presupuesto en 3 pasos",
    howDescription: "Hacer un presupuesto online y descargarlo en PDF.",
    steps: [
      {
        name: "Tu negocio y el cliente",
        text: "Tus datos, NIF y logo, después el cliente y, si el trabajo es en su casa o local, la dirección en las notas.",
      },
      {
        name: "Valorar el trabajo",
        text: "Horas, materiales y desplazamiento con cantidad y precio, el tipo de IVA y la fecha «Válido hasta».",
      },
      {
        name: "Enviar y, después, facturar",
        text: "Descarga el PDF y envíalo. Cuando el cliente acepte y el trabajo esté hecho, cambia el mismo borrador a «Factura».",
      },
    ],
    mustTitle: "Qué debe llevar un presupuesto",
    mustIntro:
      "Un presupuesto claro evita discusiones al facturar: el cliente sabe qué acepta y tú sabes qué cobrarás.",
    mustHave: [
      "La palabra «Presupuesto», un número y la fecha",
      "Cuánto tiempo es válido",
      "Tus datos (nombre, NIF, dirección) y los del cliente",
      "El detalle de cada trabajo, con cantidad y precio",
      "Los materiales, separados de la mano de obra",
      "La base, el tipo y la cuota de IVA, y el total",
      "Plazo de ejecución y forma de pago",
      "Un espacio para la firma de aceptación",
    ],
    typesTitle: "¿Presupuesto, factura proforma o factura?",
    types: [
      {
        title: "Presupuesto",
        text: "Antes del encargo: describe y valora el trabajo. Firmado por el cliente, fija el precio acordado.",
      },
      {
        title: "Factura proforma",
        text: "Con la venta decidida: anticipa la factura, a menudo para cobrar por adelantado.",
      },
      {
        title: "Factura",
        text: "Después del trabajo: pide el pago con todos los datos del Reglamento de facturación.",
      },
    ],
    typesNote:
      "El generador pone «Presupuesto» como título y «Válido hasta» en lugar del vencimiento. Si el precio es solo orientativo, dilo claramente en las notas.",
    termsTitle: "Cuándo el presupuesto es un derecho del cliente",
    termsText:
      "No hay una obligación general de hacer presupuesto, pero en algunos sectores el cliente tiene derecho a uno por escrito. En los talleres de reparación de vehículos, el Real Decreto 1457/1986 (artículo 14) da al usuario derecho a un presupuesto escrito, con una validez mínima de doce días hábiles, y el trabajo solo puede empezar cuando el cliente lo firma o renuncia expresamente a él. Otros sectores y comunidades autónomas tienen normas propias para reparaciones y servicios a domicilio, así que revisa las de tu actividad. Aunque no sea obligatorio, un presupuesto firmado es tu mejor prueba del precio pactado: incluye su validez y pide la firma o un email de aceptación antes de comprar material.",
    tipsTitle: "Presupuestos que se aceptan",
    tips: [
      {
        title: "Validez corta",
        text: "Treinta días es lo habitual, menos si los precios del material cambian rápido. La fecha aparece como «Válido hasta» en el PDF.",
      },
      {
        title: "Mano de obra y material aparte",
        text: "Líneas separadas hacen la factura final más clara y ayudan si el cliente pregunta por una partida concreta.",
      },
      {
        title: "Anticipo al aceptar",
        text: "En una obra grande, pide un anticipo al firmar; el generador también hace la factura de anticipo.",
      },
    ],
    vsTitle: "¿Este generador o la app Invoicor?",
    vsIntro:
      "El generador hace presupuestos. La app Invoicor solo hace facturas: el presupuesto lo haces aquí y la factura después en la app o aquí mismo.",
    vsCaption: "Presupuesto en el generador y app Invoicor comparados",
    compare: [
      ["Presupuestos", "Sí", "No, solo facturas"],
      PRICE,
      WATERMARK,
      ["Líneas", "Hasta 10", "Hasta 50 (Pro)"],
      WHERE,
    ],
    moreTitle: "Tras la aceptación: la factura",
    moreBefore: "Para la factura después del trabajo, mira nuestras",
    moreAfter: ", por ejemplo:",
    useCases: [
      { href: "/es/plantillas/factura-de-anticipo", label: "Factura de anticipo" },
      {
        href: "/es/plantillas/factura-mano-de-obra-y-materiales",
        label: "Factura de mano de obra y materiales",
      },
      { href: "/es/plantillas/factura-reformas", label: "Factura de reformas" },
      { href: "/es/plantillas/factura-taller-mecanico", label: "Factura de taller mecánico" },
    ],
    faqTitle: "Hacer un presupuesto: preguntas frecuentes",
    faqs: [
      FREE("presupuestos"),
      {
        question: "¿Un presupuesto aceptado es vinculante?",
        answer:
          "Sí: una vez aceptado por el cliente, fija el precio acordado. Si es solo una estimación, escríbelo en el propio presupuesto.",
      },
      {
        question: "¿Cuánto tiempo debe ser válido?",
        answer:
          "Lo decides tú; treinta días es habitual. En los talleres de vehículos la ley exige al menos doce días hábiles.",
      },
      {
        question: "¿Cómo convierto el presupuesto en factura?",
        answer:
          "En el mismo borrador, elige «Factura» en «Documento»: tus líneas se mantienen y cambian el título, el número y las fechas. Ajusta las cantidades al trabajo real.",
      },
      {
        question: "¿La app Invoicor hace presupuestos?",
        answer:
          "No, la app solo hace facturas. Los presupuestos se hacen aquí, en el generador gratuito.",
      },
    ],
  },

  proforma: {
    ...COMMON,
    meta: {
      title: "Factura proforma gratis: créala en PDF | Invoicor",
      description:
        "Crea una factura proforma online: productos, precios, IVA y datos de pago, en PDF, para un cobro anticipado o un envío. Gratis, sin registro.",
    },
    crumb: "Factura proforma",
    h1: "Crear una factura proforma",
    lead: "Envía una factura proforma antes de entregar: qué recibirá el comprador, a qué precio y cómo pagar por adelantado. Gratis, sin cuenta, en 38 monedas.",
    howTitle: "Una factura proforma en 3 pasos",
    howDescription: "Crear una factura proforma online y descargarla en PDF.",
    steps: [
      {
        name: "Tu negocio y el comprador",
        text: "Tus datos, NIF y logo, después la empresa del comprador, su dirección y su NIF-IVA si lo tiene.",
      },
      {
        name: "Productos o servicios",
        text: "Cada línea con una descripción clara, cantidad y precio, el tipo de IVA y tus datos bancarios o tu enlace de pago.",
      },
      {
        name: "Enviar y luego facturar",
        text: "Descarga el PDF. Tras el pago o la entrega, emite la factura de verdad con su propio número.",
      },
    ],
    mustTitle: "Qué debe llevar una factura proforma",
    mustIntro:
      "Se parece a una factura, pero no lo es. Déjalo claro y da al comprador lo que necesita para aprobarla y pagar.",
    mustHave: [
      "Las palabras «Factura proforma» y un número propio",
      "La fecha y, si procede, su validez",
      "Tu negocio y el comprador, con direcciones",
      "Descripción, cantidad y precio de cada línea",
      "Base imponible, IVA y total",
      "Condiciones y datos de pago",
      "Para mercancías: peso, origen y condiciones de entrega en las notas",
      "El aviso de que la factura llegará después",
    ],
    typesTitle: "¿Proforma, presupuesto o factura?",
    types: [
      {
        title: "Presupuesto",
        text: "Antes de decidir: una oferta valorada que el cliente acepta o no.",
      },
      {
        title: "Factura proforma",
        text: "Con la venta decidida: un anticipo de la factura para pagar por adelantado o preparar un envío.",
      },
      {
        title: "Factura",
        text: "Tras la entrega: el documento fiscal, con todos los datos del Reglamento de facturación.",
      },
    ],
    typesNote:
      "Una proforma no se declara ni da derecho a deducir el IVA: eso solo lo permite la factura definitiva.",
    termsTitle: "Para qué sirve una factura proforma",
    termsText:
      "Sobre todo para cobrar por adelantado: el comprador, a menudo en el extranjero, quiere un documento con el precio y tus datos bancarios para aprobar el pago. También sirve para preparar un envío de mercancías o pedir financiación. Como no es una factura, no entra en tu serie de facturas ni en tu declaración de IVA, y tu cliente no puede deducir el IVA con ella. Después de la entrega emite la factura definitiva con todos los datos del Real Decreto 1619/2012; recuerda que, según el calendario actual, a partir de 2028 tus facturas tendrán que salir de un sistema adaptado a Verifactu (lo explicamos en nuestra página de requisitos de una factura).",
    tipsTitle: "Proformas bien ordenadas",
    tips: [
      {
        title: "Prefijo propio",
        text: "Al elegir «Factura proforma», el generador usa el prefijo PRO: así tu numeración de facturas sigue sin saltos.",
      },
      {
        title: "Las mismas líneas en la factura",
        text: "Copia descripciones y precios en la factura definitiva para que el comprador pueda cotejar los dos documentos.",
      },
      {
        title: "La moneda del comprador",
        text: "Para un cliente extranjero, haz la proforma en su moneda; hay 38 para elegir.",
      },
    ],
    vsTitle: "¿Este generador o la app Invoicor?",
    vsIntro:
      "El generador hace facturas proforma. La app Invoicor solo hace facturas: la proforma la haces aquí y la factura después en la app o aquí mismo.",
    vsCaption: "Factura proforma en el generador y app Invoicor comparadas",
    compare: [
      ["Facturas proforma", "Sí", "No, solo facturas"],
      PRICE,
      WATERMARK,
      ["Monedas", "38", "38"],
      WHERE,
    ],
    moreTitle: "Después de la proforma: la factura",
    moreBefore: "Para la factura definitiva, mira nuestras",
    moreAfter: ", por ejemplo:",
    useCases: [
      {
        href: "/es/plantillas/factura-comercial-exportacion",
        label: "Factura comercial de exportación",
      },
      { href: "/es/plantillas/factura-de-anticipo", label: "Factura de anticipo" },
      { href: "/es/requisitos-factura", label: "Requisitos de una factura" },
    ],
    faqTitle: "Factura proforma: preguntas frecuentes",
    faqs: [
      FREE("facturas proforma"),
      {
        question: "¿Una factura proforma tiene validez fiscal?",
        answer:
          "No como factura: no se declara y no permite deducir el IVA. Es una oferta o un anticipo de la factura definitiva, que llega después.",
      },
      {
        question: "¿Hay que numerarla?",
        answer:
          "Sí, pero en una serie aparte, como PRO-0001, para que tus números de factura sigan siendo correlativos.",
      },
      {
        question: "¿Puedo convertirla después en factura?",
        answer:
          "Sí. En el mismo borrador, elige «Factura» en «Documento»: cambian el título y el número, y las líneas se mantienen.",
      },
      {
        question: "¿La app Invoicor hace facturas proforma?",
        answer:
          "No, la app solo hace facturas. Las proformas se hacen aquí, en el generador gratuito.",
      },
    ],
  },

  delivery_note: {
    ...COMMON,
    meta: {
      title: "Hacer un albarán de entrega gratis en PDF | Invoicor",
      description:
        "Haz un albarán online: productos y cantidades sin precios, dirección de entrega y espacio para la firma, en PDF. Gratis, sin registro.",
    },
    crumb: "Hacer un albarán",
    h1: "Hacer un albarán de entrega",
    lead: "Acompaña cada entrega con un albarán: qué se entrega y en qué cantidad, sin precios. Gratis, sin cuenta, en PDF para imprimir o enviar.",
    howTitle: "Un albarán en 3 pasos",
    howDescription: "Hacer un albarán de entrega online y descargarlo en PDF.",
    steps: [
      {
        name: "Tu negocio y la dirección de entrega",
        text: "Tus datos arriba, el cliente y la dirección donde se entrega en el campo de entrega.",
      },
      {
        name: "Qué se entrega",
        text: "Cada artículo con su cantidad. Los precios y totales no aparecen en un albarán.",
      },
      {
        name: "Imprimir o adjuntar",
        text: "Descarga el PDF, mételo en el paquete o enséñalo al entregar. Deja espacio para la firma en las notas.",
      },
    ],
    mustTitle: "Qué debe llevar un albarán",
    mustIntro:
      "No hay un modelo obligatorio. Estos datos lo hacen útil para quien recibe y para la factura que vendrá.",
    mustHave: [
      "La palabra «Albarán» y un número",
      "La fecha de entrega",
      "Tu negocio y el cliente",
      "La dirección de entrega si es otra",
      "Cada artículo con descripción y cantidad",
      "El número de pedido del cliente",
      "El número de bultos o palés",
      "Espacio para nombre, fecha, firma y observaciones",
    ],
    typesTitle: "¿Albarán, factura o nota de entrega?",
    types: [
      {
        title: "Albarán",
        text: "Acompaña la mercancía sin precios. Quien recibe lo firma y anota incidencias.",
      },
      {
        title: "Factura",
        text: "Pide el pago, con precios, IVA y todos los datos del Reglamento de facturación.",
      },
      {
        title: "Factura recapitulativa",
        text: "Agrupa en una sola factura las entregas de un mismo mes a un mismo cliente, por ejemplo con varios albaranes.",
      },
    ],
    typesNote:
      "Los precios no van en el albarán porque quien recibe no suele ser quien paga: un almacén, una obra o alguien que recibe un regalo.",
    termsTitle: "Albaranes y factura del mes",
    termsText:
      "El albarán no tiene validez fiscal: justifica la entrega física, mientras que la factura documenta la operación. Firmado por quien recibe, demuestra cuándo llegó la mercancía y en qué estado, así que deja espacio para anotar incidencias antes de firmar. El Real Decreto 1619/2012 permite incluir en una sola factura distintas operaciones hechas en fechas distintas para un mismo destinatario dentro del mismo mes natural: es la factura recapitulativa, que muchos negocios hacen a partir de sus albaranes. Cita los números de albarán en la factura para que tu cliente los coteje.",
    tipsTitle: "Buenas costumbres al entregar",
    tips: [
      {
        title: "Pedir la firma",
        text: "Una línea como «Recibido en buen estado el … por …» con nombre, fecha y firma evita muchas discusiones.",
      },
      {
        title: "Entregas parciales",
        text: "Escribe «Entrega parcial 1 de 2» en las notas cuando un pedido llega en varias veces.",
      },
      {
        title: "Después, la factura",
        text: "Cambia el mismo borrador a «Factura» tras la entrega: los artículos se mantienen y vuelven los precios y totales.",
      },
    ],
    vsTitle: "¿Este generador o la app Invoicor?",
    vsIntro:
      "El generador hace albaranes. La app Invoicor solo hace facturas: el albarán lo haces aquí y la factura después en la app o aquí mismo.",
    vsCaption: "Albarán en el generador y app Invoicor comparados",
    compare: [
      ["Albaranes", "Sí, sin precios", "No, solo facturas"],
      PRICE,
      WATERMARK,
      ["Clientes y conceptos guardados", "Solo en este navegador", "Sí, en tu cuenta"],
      WHERE,
    ],
    moreTitle: "Tras la entrega: la factura",
    moreBefore: "Para la factura después de entregar, mira nuestras",
    moreAfter: ", por ejemplo:",
    useCases: [
      { href: "/es/plantillas/factura-de-venta", label: "Factura de venta" },
      {
        href: "/es/plantillas/factura-comercial-exportacion",
        label: "Factura comercial de exportación",
      },
      { href: "/es/requisitos-factura", label: "Requisitos de una factura" },
    ],
    faqTitle: "Hacer un albarán: preguntas frecuentes",
    faqs: [
      FREE("albaranes"),
      {
        question: "¿El albarán lleva precios?",
        answer:
          "No. Al elegir «Albarán», el generador oculta las columnas de precio y los totales: solo aparecen artículos y cantidades.",
      },
      {
        question: "¿El albarán sustituye a la factura?",
        answer:
          "No, no tiene validez fiscal. La factura llega después, y puede agrupar los albaranes de un mismo mes en una factura recapitulativa.",
      },
      {
        question: "¿Un albarán para varios bultos?",
        answer:
          "Sí. Pon todo lo que envías y anota el número de bultos, por ejemplo «3 cajas», en las notas.",
      },
      {
        question: "¿La app Invoicor hace albaranes?",
        answer:
          "No, la app solo hace facturas. Los albaranes se hacen aquí y la factura en la app o aquí mismo.",
      },
    ],
  },
};
