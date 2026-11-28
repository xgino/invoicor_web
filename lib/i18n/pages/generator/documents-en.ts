import type { GeneratorDict } from "./en";

/**
 * The document generator pages (G2–G5, English): /free-receipt-generator,
 * /free-estimate-generator, /free-proforma-invoice-generator, /free-credit-note-generator. The
 * same tool as the invoice generator, opened in that document's mode (lib/generator/documents.ts,
 * task S6), with its own text below. Every claim matches BRAND.md §10: the app itself makes
 * invoices only, so each page says so.
 */
type Page = GeneratorDict["page"];
export type DocPageKey =
  | "receipt"
  | "estimate"
  | "proforma"
  | "credit_note"
  | "purchase_order"
  | "delivery_note"
  | "statement"
  | "work_order";

const COMMON = {
  home: "Home",
  howEyebrow: "How it works",
  mustEyebrow: "Checklist",
  typesEyebrow: "The basics",
  termsEyebrow: "Good to know",
  tipsEyebrow: "Good habits",
  vsEyebrow: "Your choice",
  vsGenerator: "Generator",
  vsApp: "App",
  moreEyebrow: "Templates",
  moreLink: "invoice templates",
  moreEnglishNote: "",
  faqEyebrow: "FAQ",
  mustNote: "",
} satisfies Partial<Page>;

export const DOC_PAGES: Record<DocPageKey, Page> = {
  receipt: {
    ...COMMON,
    meta: {
      title: "Free Receipt Generator: Make a PDF Receipt | Invoicor",
      description:
        "Make a professional receipt online for free: your logo, the items paid for and the payment date, as a PDF. No signup. 38 currencies, 11 languages.",
    },
    crumb: "Free receipt generator",
    eyebrow: "Free · no signup",
    h1: "Free Receipt Generator",
    lead: "Make a clean PDF receipt in a minute: what was paid for, how much, when and how. Free, no account, in 38 currencies and 11 languages.",
    howTitle: "How to make a receipt in 3 steps",
    howDescription: "Create a payment receipt online and download it as a PDF.",
    steps: [
      {
        name: "Add your business and the customer",
        text: "Your business name, address and tax number, then who paid. Add your logo so the receipt looks like the rest of your paperwork.",
      },
      {
        name: "List what was paid for",
        text: "Each item or service with quantity and price, the tax rate if you charge one, and the payment date. The total shows as the amount paid.",
      },
      {
        name: "Download the PDF",
        text: "Pick one of 21 free templates, check the preview and download the receipt. Send it by email or message, or print it.",
      },
    ],
    mustTitle: "What a receipt should include",
    mustIntro:
      "A receipt proves a payment was made. Rules differ by country, but a useful receipt almost always shows these.",
    mustHave: [
      "The word “Receipt” and a receipt number",
      "The date the payment was received",
      "Your business name, address and contact details",
      "Your tax or VAT number, where your country requires it",
      "Who paid (a name is enough for most private customers)",
      "What was paid for, with quantity and price",
      "The amount paid, with any tax shown separately",
      "How it was paid (cash, card, bank transfer) in the notes",
    ],
    typesTitle: "Receipt, invoice or paid invoice?",
    types: [
      {
        title: "Invoice",
        text: "Before payment: asks the customer to pay, with a due date.",
      },
      {
        title: "Receipt",
        text: "After payment: confirms the money arrived. It asks for nothing.",
      },
      {
        title: "Paid invoice",
        text: "The original invoice marked “Paid”: many businesses send this instead of a separate receipt.",
      },
    ],
    typesNote:
      "If you already sent an invoice, a receipt can name it in the notes (“Payment for invoice INV-0042”), so both documents tie together.",
    termsTitle: "When customers ask for a receipt",
    termsText:
      "Customers ask for receipts to claim expenses, to show their employer or insurer, or simply to keep a record of a cash payment. For a business customer, the receipt should carry your tax number and theirs where your country requires it, and the tax as its own line. For a private customer, the date, the items and the amount are usually enough. Note how they paid: “Paid in cash on 3 November” settles questions months later. In some countries a receipt for a retail sale must come from a registered till; check your local rules if you sell in a shop.",
    tipsTitle: "Numbering, sending and keeping receipts",
    tips: [
      {
        title: "Give receipts their own number series",
        text: "Use a prefix like REC-0001 so receipts never clash with invoice numbers. The generator switches the prefix for you when you pick Receipt.",
      },
      {
        title: "Send it the moment you're paid",
        text: "A receipt sent the same day answers the customer's next question before they ask it, and it looks professional.",
      },
      {
        title: "Keep a copy",
        text: "Save every PDF you send. If a customer loses theirs, or your accountant asks, you have the same document they do.",
      },
    ],
    vsTitle: "This generator or the Invoicor app?",
    vsIntro:
      "The generator makes receipts. The Invoicor app makes invoices only: there, you mark an invoice as paid and send it as proof of payment.",
    vsCaption: "Free receipt generator compared with the Invoicor app",
    compare: [
      ["Receipts", "Yes, a separate receipt document", "An invoice marked paid"],
      ["Price", "Free", "{n} invoices free, then a plan"],
      ["Watermark", "Small “Created with invoicor.com” line", "None"],
      ["Saved clients and items", "This browser only", "Yes, on your account"],
      ["Where", "Any browser", "iPhone and iPad"],
    ],
    moreTitle: "Invoices before the receipt",
    moreBefore: "For the invoice that comes before the payment, see our",
    moreAfter: ", or start from one of these:",
    useCases: [
      { href: "/templates/sales-invoice", label: "Sales invoice" },
      { href: "/templates/service-invoice", label: "Service invoice" },
      { href: "/templates/deposit-invoice", label: "Deposit invoice" },
      { href: "/templates/final-invoice", label: "Final invoice" },
    ],
    faqTitle: "Free receipt generator: questions",
    faqs: [
      {
        question: "Is this receipt generator free?",
        answer:
          "Yes. Making and downloading receipts here is free and needs no account. Each PDF has a small “Created with invoicor.com” line at the bottom.",
      },
      {
        question: "What's the difference between a receipt and an invoice?",
        answer:
          "An invoice asks for payment and has a due date; a receipt confirms a payment that has already been made. Pick Invoice or Receipt under “Document” and the generator changes the heading, the number and the dates.",
      },
      {
        question: "Can I make a receipt for a cash payment?",
        answer:
          "Yes. List what was paid for, set the payment date, and write “Paid in cash” in the notes so the receipt says how the money arrived.",
      },
      {
        question: "Does the Invoicor app make receipts?",
        answer:
          "No, the app makes invoices only. In the app you mark an invoice as paid and send it as proof of payment; separate receipts are made here, in the free generator.",
      },
      {
        question: "Do you store my receipts?",
        answer:
          "No. The preview and the PDF are made in your browser, and your draft is saved in this browser only. Keep the PDFs you download.",
      },
      {
        question: "Can I add my logo and use my own currency?",
        answer:
          "Yes. Upload a PNG or JPG logo of up to 500 KB, and choose one of 38 currencies and 11 languages for the receipt.",
      },
    ],
  },

  estimate: {
    ...COMMON,
    meta: {
      title: "Free Estimate Generator: Make a Quote as a PDF | Invoicor",
      description:
        "Make a professional estimate or quote online for free: items, prices, tax and a valid-until date, as a PDF. No signup. 38 currencies, 11 languages.",
    },
    crumb: "Free estimate generator",
    eyebrow: "Free · no signup",
    h1: "Free Estimate & Quote Generator",
    lead: "Price a job before you start: list the work and materials, set how long the price holds, and send a clean PDF estimate. Free, no account needed.",
    howTitle: "How to make an estimate in 3 steps",
    howDescription: "Create a job estimate or quote online and download it as a PDF.",
    steps: [
      {
        name: "Add your business and the customer",
        text: "Your details and logo, then who the estimate is for and, for on-site work, the job address in the notes.",
      },
      {
        name: "Price the work",
        text: "List labour, materials and any fees with quantity and price, add the tax rate, and set the “Valid until” date: how long your price holds.",
      },
      {
        name: "Download and send it",
        text: "Pick a template, check the preview and download the PDF. When the customer says yes, switch the same draft to Invoice and send that after the job.",
      },
    ],
    mustTitle: "What an estimate should include",
    mustIntro:
      "A good estimate answers the customer's questions before they ask and protects you if the job changes. Include these.",
    mustHave: [
      "The word “Estimate” (or “Quote”) and a number",
      "The date and how long the price is valid",
      "Your business name, contact details and tax number where required",
      "The customer's name and the job address",
      "The work and materials, line by line, with quantity and price",
      "Tax, and the total",
      "What's not included, and what happens if the job changes",
      "Your deposit and payment terms, if you'll ask for them",
    ],
    typesTitle: "Estimate, quote or invoice?",
    types: [
      {
        title: "Estimate",
        text: "Your best calculation of the cost. The final bill can differ if the job turns out different.",
      },
      {
        title: "Quote",
        text: "A fixed price for a defined job. Many people use the words for the same document; say on it which one you mean.",
      },
      {
        title: "Invoice",
        text: "After the work, or for a deposit: the request to pay, with a due date.",
      },
    ],
    typesNote:
      "Whether an estimate or quote is binding depends on its wording and your local law. Say clearly on the document how firm the price is.",
    termsTitle: "Turning an estimate into an invoice",
    termsText:
      "When the customer accepts, note the date and how they accepted (an email, a signature) in your records. If you take a deposit, invoice it separately and subtract it on the final invoice. If the job changes, put the change in writing before you do the work, then invoice the original price plus the agreed changes. In this generator, switch the same draft from Estimate to Invoice under “Document”: your lines stay, and the number and labels change.",
    tipsTitle: "Estimates that win the job",
    tips: [
      {
        title: "Itemize, don't lump",
        text: "“Bathroom: $4,800” invites haggling. Separate lines for labour, fixtures and materials show where the money goes and look more trustworthy.",
      },
      {
        title: "Set a valid-until date",
        text: "Material prices move. Thirty days is common; the generator shows your date as “Valid until” on the estimate.",
      },
      {
        title: "Send it fast",
        text: "The first clear estimate often wins. Send it the same day you see the job, while the customer is still deciding.",
      },
    ],
    vsTitle: "This generator or the Invoicor app?",
    vsIntro:
      "The generator makes estimates and quotes. The Invoicor app makes invoices only, so use the generator for the estimate and the app (or the generator) for the invoice.",
    vsCaption: "Free estimate generator compared with the Invoicor app",
    compare: [
      ["Estimates and quotes", "Yes", "No, invoices only"],
      ["Price", "Free", "{n} invoices free, then a plan"],
      ["Watermark", "Small “Created with invoicor.com” line", "None"],
      ["Line items", "Up to 10", "Up to 50 (Pro)"],
      ["Where", "Any browser", "iPhone and iPad"],
    ],
    moreTitle: "After the estimate",
    moreBefore: "For the invoices that follow an accepted estimate, see our",
    moreAfter: ", or these:",
    useCases: [
      { href: "/templates/deposit-invoice", label: "Deposit invoice" },
      { href: "/templates/final-invoice", label: "Final invoice" },
      { href: "/templates/construction", label: "Construction" },
      { href: "/templates/remodeling", label: "Remodeling" },
    ],
    faqTitle: "Free estimate generator: questions",
    faqs: [
      {
        question: "Is this estimate generator free?",
        answer:
          "Yes. Making and downloading estimates and quotes here is free and needs no account. Each PDF has a small “Created with invoicor.com” line at the bottom.",
      },
      {
        question: "What's the difference between an estimate and a quote?",
        answer:
          "Generally an estimate is your best guess of the cost and a quote is a fixed price for a defined job, but people use both words loosely. Whichever you send, say on it how firm the price is.",
      },
      {
        question: "Is an estimate legally binding?",
        answer:
          "It depends on the wording and the law where you work. Some places limit how far a final bill may exceed an estimate for consumer work. Check your local rules, and write your terms on the estimate.",
      },
      {
        question: "Can I turn the estimate into an invoice?",
        answer:
          "Yes. When the customer accepts, switch the same draft to Invoice under “Document”: your lines stay, and the heading, number and dates change.",
      },
      {
        question: "Does the Invoicor app make estimates?",
        answer:
          "No, the app makes invoices only. Make estimates here in the free generator, and send the invoice from the app or the generator once the job is done.",
      },
      {
        question: "How long should an estimate be valid?",
        answer:
          "Thirty days is common; shorter when material prices change quickly. Set the date and it shows as “Valid until” on the PDF.",
      },
    ],
  },

  proforma: {
    ...COMMON,
    meta: {
      title: "Free Proforma Invoice Generator: Make a PDF | Invoicor",
      description:
        "Make a proforma invoice online for free: goods or services, prices, tax and payment details as a PDF, for advance payment or shipping. No signup.",
    },
    crumb: "Free proforma invoice generator",
    eyebrow: "Free · no signup",
    h1: "Free Proforma Invoice Generator",
    lead: "Send a proforma invoice before you deliver: what the buyer will get, at what price, and how to pay in advance. Free, no account, in 38 currencies.",
    howTitle: "How to make a proforma invoice in 3 steps",
    howDescription: "Create a proforma invoice online and download it as a PDF.",
    steps: [
      {
        name: "Add your business and the buyer",
        text: "Your details, tax number and logo, then the buyer's company, address and tax number if they have one.",
      },
      {
        name: "List the goods or services",
        text: "Each item with a clear description, quantity and price, the tax rate if it applies, and your payment details or payment link.",
      },
      {
        name: "Download and send",
        text: "Check the preview and download the PDF. After payment or delivery, send the final invoice with its own invoice number.",
      },
    ],
    mustTitle: "What a proforma invoice should include",
    mustIntro:
      "A proforma looks like an invoice but is a preliminary offer. Make that clear, and give the buyer everything they need to approve and pay.",
    mustHave: [
      "The words “Proforma Invoice” and its own number (not an invoice number)",
      "The date and the expected delivery or service date",
      "Your business name, address and tax number",
      "The buyer's name, address and tax number where they have one",
      "Each item with a clear description, quantity and price",
      "The total, with tax shown where it will apply",
      "Payment terms and your bank details or payment link",
      "For goods shipped abroad: weight, origin and terms of sale in the notes",
    ],
    typesTitle: "Proforma, invoice or commercial invoice?",
    types: [
      {
        title: "Proforma invoice",
        text: "Before the sale is final: the buyer approves the price, pays in advance or arranges finance or an import licence.",
      },
      {
        title: "Invoice",
        text: "The actual bill once goods or services are delivered, with its own number in your invoice series.",
      },
      {
        title: "Commercial invoice",
        text: "The invoice that travels with an international shipment for customs. Carriers may also have their own form.",
      },
    ],
    typesNote:
      "In most countries a proforma invoice isn't a tax invoice: it can't be used to reclaim VAT, and it doesn't replace the final invoice.",
    termsTitle: "Advance payment with a proforma",
    termsText:
      "Many businesses send a proforma when they want payment before they start or ship: for custom orders, new customers or exports. The buyer pays from the proforma; you then issue the real invoice for the same amount, marked as paid, with a number from your normal invoice sequence. If the buyer's bank or customs office asked for the proforma, keep the descriptions and values identical on the final invoice. Rules for proformas and customs paperwork vary by country, so check with your accountant or the carrier for international shipments.",
    tipsTitle: "Proformas without confusion",
    tips: [
      {
        title: "Use a separate number series",
        text: "Number proformas PRO-0001, PRO-0002 so they never mix with invoices. The generator switches the prefix when you pick Proforma Invoice.",
      },
      {
        title: "Match the final invoice",
        text: "Keep the same item descriptions and prices on the final invoice, and mention the proforma number in its notes.",
      },
      {
        title: "Put a validity date on it",
        text: "Prices and exchange rates change. A line in the notes (“Valid until 31 January”) avoids disputes.",
      },
    ],
    vsTitle: "This generator or the Invoicor app?",
    vsIntro:
      "The generator makes proforma invoices. The Invoicor app makes invoices only, so use the generator for the proforma and the app or the generator for the final invoice.",
    vsCaption: "Free proforma invoice generator compared with the Invoicor app",
    compare: [
      ["Proforma invoices", "Yes", "No, invoices only"],
      ["Price", "Free", "{n} invoices free, then a plan"],
      ["Currencies", "38", "38"],
      ["Watermark", "Small “Created with invoicor.com” line", "None"],
      ["Where", "Any browser", "iPhone and iPad"],
    ],
    moreTitle: "Related invoices",
    moreBefore: "For the documents around a proforma, see our",
    moreAfter: ", or these:",
    useCases: [
      { href: "/templates/commercial-invoice", label: "Commercial invoice" },
      { href: "/templates/deposit-invoice", label: "Deposit invoice" },
      { href: "/templates/sales-invoice", label: "Sales invoice" },
      { href: "/templates/freelance-invoice", label: "Freelance invoice" },
    ],
    faqTitle: "Free proforma invoice generator: questions",
    faqs: [
      {
        question: "Is this proforma invoice generator free?",
        answer:
          "Yes. Making and downloading proforma invoices here is free and needs no account. Each PDF has a small “Created with invoicor.com” line at the bottom.",
      },
      {
        question: "What is a proforma invoice?",
        answer:
          "A preliminary invoice sent before delivery: it tells the buyer what they'll get and what it will cost, so they can approve it, pay in advance or arrange import paperwork. It isn't a demand for payment of a completed sale.",
      },
      {
        question: "Is a proforma invoice a tax invoice?",
        answer:
          "In most countries, no. It can't be used to reclaim VAT, and you still issue a final invoice. Check your country's rules if you're unsure.",
      },
      {
        question: "Can I use it for customs?",
        answer:
          "Some customs offices and carriers accept a proforma for samples or advance clearance; for most shipments they want a commercial invoice. Ask your carrier which document they need.",
      },
      {
        question: "Does the Invoicor app make proforma invoices?",
        answer:
          "No, the app makes invoices only. Make the proforma here, and the final invoice in the app or in this generator.",
      },
      {
        question: "Which currencies can I use?",
        answer:
          "38 currencies and 11 languages, so you can send a proforma in your buyer's currency and language.",
      },
    ],
  },

  credit_note: {
    ...COMMON,
    meta: {
      title: "Free Credit Note Generator: Make a PDF | Invoicor",
      description:
        "Make a credit note online for free: refer to the original invoice, list what's credited and why, and download a PDF. No signup. 38 currencies.",
    },
    crumb: "Free credit note generator",
    eyebrow: "Free · no signup",
    h1: "Free Credit Note Generator",
    lead: "Correct or refund an invoice the proper way: a credit note that names the original invoice, what's credited and why. Free, no account needed.",
    howTitle: "How to make a credit note in 3 steps",
    howDescription: "Create a credit note online and download it as a PDF.",
    steps: [
      {
        name: "Add your business and the customer",
        text: "The same details as on the original invoice: your business and tax number, then the customer.",
      },
      {
        name: "List what you're crediting",
        text: "The items or amount credited, at the original price and tax rate, and in the notes the original invoice number and the reason.",
      },
      {
        name: "Download and send",
        text: "Check the preview and download the PDF. Send it to the customer and keep it with the original invoice.",
      },
    ],
    mustTitle: "What a credit note should include",
    mustIntro:
      "A credit note reduces or cancels an invoice you already sent. It should make the link to that invoice unmistakable.",
    mustHave: [
      "The words “Credit Note” and its own number",
      "The date of the credit note",
      "The number and date of the original invoice",
      "Your business name, address and tax number",
      "The customer's name and address",
      "What's credited, with quantity, price and tax as on the original",
      "The reason (returned goods, a pricing error, a discount)",
      "Whether you'll refund the money or deduct it from the next invoice",
    ],
    typesTitle: "Credit note, refund or new invoice?",
    types: [
      {
        title: "Credit note",
        text: "Reduces or cancels an invoice you've already sent. The original stays in your records.",
      },
      {
        title: "Refund",
        text: "The money going back. A credit note is the paperwork; a refund is the payment.",
      },
      {
        title: "Corrected invoice",
        text: "Some businesses cancel the wrong invoice with a credit note and issue a new, correct one.",
      },
    ],
    typesNote:
      "Never edit or delete an invoice that's already been sent: the credit note keeps both your records and your customer's straight.",
    termsTitle: "VAT and credit notes",
    termsText:
      "If you charged VAT or sales tax on the original invoice, the credit note reverses that tax at the same rate, and your next tax return reflects it. Many countries have specific rules about what a credit note must show and when it can be issued, so check your tax office's guidance or ask your accountant. Use the same currency and tax rate as the original invoice, and keep both documents together. If you only want to give the customer a discount on future work, a line on the next invoice may be simpler than a credit note.",
    tipsTitle: "Credit notes done right",
    tips: [
      {
        title: "Always name the original invoice",
        text: "Write “Credit for invoice INV-0042 of 3 November” in the notes. Without it, your customer's accountant can't match the credit.",
      },
      {
        title: "Use a separate number series",
        text: "CN-0001, CN-0002: the generator switches the prefix when you pick Credit Note, and there's no due date on it.",
      },
      {
        title: "Say what happens next",
        text: "A refund by bank transfer, or a deduction from the next invoice. One sentence avoids a follow-up email.",
      },
    ],
    vsTitle: "This generator or the Invoicor app?",
    vsIntro:
      "The generator makes credit notes. In the Invoicor app, which makes invoices only, a sent invoice is locked: you mark it cancelled and duplicate it to make a corrected one.",
    vsCaption: "Free credit note generator compared with the Invoicor app",
    compare: [
      ["Credit notes", "Yes", "No: cancel and duplicate an invoice"],
      ["Price", "Free", "{n} invoices free, then a plan"],
      ["Watermark", "Small “Created with invoicor.com” line", "None"],
      ["Invoice history and status", "No", "Draft, sent, paid, overdue, cancelled"],
      ["Where", "Any browser", "iPhone and iPad"],
    ],
    moreTitle: "Related invoices",
    moreBefore: "For the invoices a credit note corrects, see our",
    moreAfter: ", or these:",
    useCases: [
      { href: "/templates/final-invoice", label: "Final invoice" },
      { href: "/templates/sales-invoice", label: "Sales invoice" },
      { href: "/templates/service-invoice", label: "Service invoice" },
      { href: "/templates/past-due-invoice", label: "Past due invoice" },
    ],
    faqTitle: "Free credit note generator: questions",
    faqs: [
      {
        question: "Is this credit note generator free?",
        answer:
          "Yes. Making and downloading credit notes here is free and needs no account. Each PDF has a small “Created with invoicor.com” line at the bottom.",
      },
      {
        question: "When do I need a credit note?",
        answer:
          "When an invoice you've sent was too high or shouldn't have been sent: returned goods, a pricing mistake, a cancelled job or a discount agreed afterwards.",
      },
      {
        question: "Should the amounts on a credit note be negative?",
        answer:
          "Conventions differ. Many credit notes show the credited amounts as positive numbers under the heading “Credit Note”, which already says they reduce the original invoice. Follow your accountant's preference.",
      },
      {
        question: "Can I just edit the original invoice?",
        answer:
          "Not once it's been sent: your customer may already have booked it. Issue a credit note for the wrong part, and a new invoice if needed.",
      },
      {
        question: "Does the Invoicor app make credit notes?",
        answer:
          "No, the app makes invoices only. In the app you mark a sent invoice as cancelled and duplicate it to make a corrected one; make the credit note itself here.",
      },
      {
        question: "Does a credit note have a due date?",
        answer:
          "No. The generator hides the due date when you pick Credit Note. Say in the notes whether you'll refund the money or deduct it from the next invoice.",
      },
    ],
  },

  purchase_order: {
    ...COMMON,
    meta: {
      title: "Free Purchase Order Generator: Make a PDF PO | Invoicor",
      description:
        "Make a purchase order online for free: what you're buying, quantities, prices, delivery date and address, as a PDF for your supplier. No signup.",
    },
    crumb: "Free purchase order generator",
    eyebrow: "Free · no signup",
    h1: "Free Purchase Order Generator",
    lead: "Order from a supplier in writing: what you need, how many, at what price and by when, as a clean PDF purchase order. Free, no account needed.",
    howTitle: "How to make a purchase order in 3 steps",
    howDescription: "Create a purchase order online and download it as a PDF.",
    steps: [
      {
        name: "Add your business and the supplier",
        text: "Your business is the buyer at the top; the supplier goes where the client would on an invoice. The generator labels that box “Supplier”.",
      },
      {
        name: "List what you're ordering",
        text: "Each item with its supplier's product code if you have it, the quantity and the agreed price, plus the delivery date and, in the notes, the delivery address.",
      },
      {
        name: "Download and send it",
        text: "Check the preview and download the PDF. Ask the supplier to quote your PO number on their delivery note and invoice.",
      },
    ],
    mustTitle: "What a purchase order should include",
    mustIntro:
      "A purchase order is your written order to a supplier. Once they accept it, it's the agreement their invoice will be checked against.",
    mustHave: [
      "The words “Purchase Order” and a PO number",
      "The order date and the delivery date you need",
      "Your business name, address and contact person",
      "The supplier's name and address",
      "Each item: description, product code, quantity and unit price",
      "The total, with tax where it applies",
      "Delivery address and any delivery instructions",
      "Payment terms you've agreed with the supplier",
    ],
    typesTitle: "Purchase order, quote or invoice?",
    types: [
      {
        title: "Quote",
        text: "From the supplier: what they'd charge. It comes before your order.",
      },
      {
        title: "Purchase order",
        text: "From you, the buyer: what you're ordering at the agreed price.",
      },
      {
        title: "Invoice",
        text: "From the supplier, after delivery: the request to pay, quoting your PO number.",
      },
    ],
    typesNote:
      "Many businesses check every supplier invoice against the purchase order and the delivery note before paying. A PO number on all three makes that check take seconds.",
    termsTitle: "Why bother with a purchase order?",
    termsText:
      "A purchase order puts the order in writing before money is committed: quantities, prices and dates are clear, and there's no argument later about what was agreed. When the supplier's invoice arrives, you compare it with your PO and with what was actually delivered, and pay only for what matches. For small businesses, it also keeps a record of what you ordered and from whom, which helps with budgets and with your accountant. Whether an accepted purchase order is a binding contract depends on its terms and your local law; for large orders, ask a professional.",
    tipsTitle: "Purchase orders that save time later",
    tips: [
      {
        title: "Use one PO number series",
        text: "PO-0001, PO-0002: the generator switches the prefix when you pick Purchase Order. Ask suppliers to put the number on everything they send you.",
      },
      {
        title: "Use the supplier's product codes",
        text: "Their codes on your order mean the right item arrives, even when two products have similar names.",
      },
      {
        title: "Put the delivery details in writing",
        text: "The address, a contact person and any time window go in the notes. Missed deliveries usually start with a vague address.",
      },
    ],
    vsTitle: "This generator or the Invoicor app?",
    vsIntro:
      "The generator makes purchase orders. The Invoicor app makes invoices only: it's for the other side, billing your own customers.",
    vsCaption: "Free purchase order generator compared with the Invoicor app",
    compare: [
      ["Purchase orders", "Yes", "No, invoices only"],
      ["Price", "Free", "{n} invoices free, then a plan"],
      ["Watermark", "Small “Created with invoicor.com” line", "None"],
      ["Line items", "Up to 10", "Up to 50 (Pro)"],
      ["Where", "Any browser", "iPhone and iPad"],
    ],
    moreTitle: "On the supplier's side",
    moreBefore: "If you also sell, see our",
    moreAfter: ", or these:",
    useCases: [
      { href: "/templates/sales-invoice", label: "Sales invoice" },
      { href: "/templates/commercial-invoice", label: "Commercial invoice" },
      { href: "/templates/subcontractor-invoice", label: "Subcontractor invoice" },
      { href: "/templates/equipment-rental", label: "Equipment rental" },
    ],
    faqTitle: "Free purchase order generator: questions",
    faqs: [
      {
        question: "Is this purchase order generator free?",
        answer:
          "Yes. Making and downloading purchase orders here is free and needs no account. Each PDF has a small “Created with invoicor.com” line at the bottom.",
      },
      {
        question: "Who sends a purchase order, the buyer or the seller?",
        answer:
          "The buyer. You send the purchase order to your supplier; the supplier later sends you an invoice that quotes your PO number.",
      },
      {
        question: "What's the difference between a purchase order and an invoice?",
        answer:
          "A purchase order is the buyer's order before delivery; an invoice is the seller's request for payment after delivery. Pick Purchase Order or Invoice under “Document” and the generator changes the labels.",
      },
      {
        question: "Is a purchase order legally binding?",
        answer:
          "Once the supplier accepts it, it usually forms part of the agreement, but that depends on its terms and local law. For large or unusual orders, ask a professional.",
      },
      {
        question: "Does the Invoicor app make purchase orders?",
        answer:
          "No, the app makes invoices only. Make purchase orders here, in the free generator.",
      },
      {
        question: "Can I order in another currency?",
        answer:
          "Yes. Pick one of 38 currencies and 11 languages, so a supplier abroad gets the order in a form they can use.",
      },
    ],
  },

  delivery_note: {
    ...COMMON,
    meta: {
      title: "Free Delivery Note Generator: Packing Slip PDF | Invoicor",
      description:
        "Make a delivery note or packing slip online for free: items and quantities without prices, the delivery address and date, as a PDF. No signup.",
    },
    crumb: "Free delivery note generator",
    eyebrow: "Free · no signup",
    h1: "Free Delivery Note Generator",
    lead: "Send goods with a delivery note: what's in the box and how many, with no prices on it. Free, no account, ready to print or send as a PDF.",
    howTitle: "How to make a delivery note in 3 steps",
    howDescription: "Create a delivery note or packing slip online and download it as a PDF.",
    steps: [
      {
        name: "Add your business and the delivery address",
        text: "Your details at the top; the customer and the address the goods go to in the “Deliver to” box.",
      },
      {
        name: "List what's being delivered",
        text: "Each item and its quantity. Prices and totals don't appear on a delivery note, so only the item list and quantities show.",
      },
      {
        name: "Print it or send it",
        text: "Download the PDF and put a copy in the parcel or hand it over on delivery. Leave space in the notes for a signature if you want proof of receipt.",
      },
    ],
    mustTitle: "What a delivery note should include",
    mustIntro:
      "A delivery note travels with the goods. It tells the person unpacking what should be there and gives you a record of what was sent.",
    mustHave: [
      "The words “Delivery Note” and a number",
      "The delivery date",
      "Your business name and contact details",
      "The customer and the delivery address",
      "Each item with its description and quantity",
      "The customer's order or PO number",
      "The number of parcels, if there's more than one",
      "A line for the receiver's name and signature",
    ],
    typesTitle: "Delivery note, packing slip or invoice?",
    types: [
      {
        title: "Delivery note",
        text: "Goes with the goods: what was delivered and how many, usually signed on arrival.",
      },
      {
        title: "Packing slip",
        text: "Much the same: the list in the parcel. Many businesses use the two names for one document.",
      },
      {
        title: "Invoice",
        text: "The request to pay, sent separately, with the prices the delivery note leaves out.",
      },
    ],
    typesNote:
      "Prices stay off the delivery note so the person receiving the goods, often not the one paying, doesn't see them, and so a gift or a resale parcel carries no price list.",
    termsTitle: "Proof of delivery",
    termsText:
      "A delivery note signed by the receiver is your proof that the goods arrived, which settles most “we never got it” disputes. Note any damaged or missing items on it at the door. Many business customers check your invoice against their purchase order and the signed delivery note before they pay, so keep the order number on all three. In some countries transport documents have rules of their own; in Portugal, for example, goods in transit need a transport document communicated to the tax authority. Check what applies where you ship.",
    tipsTitle: "Delivery notes that prevent disputes",
    tips: [
      {
        title: "Match the customer's order",
        text: "Use their item names and their order number. The person checking the delivery compares the two line by line.",
      },
      {
        title: "Note part deliveries",
        text: "If an order ships in parts, say so: “Delivery 1 of 2; 4 boxes to follow.” It stops a short delivery looking like an error.",
      },
      {
        title: "Keep the signed copy",
        text: "Photograph or scan the signed note and keep it with the invoice. It's the evidence if a payment is ever disputed.",
      },
    ],
    vsTitle: "This generator or the Invoicor app?",
    vsIntro:
      "The generator makes delivery notes. The Invoicor app makes invoices only, so send the invoice from the app or this generator once the goods are delivered.",
    vsCaption: "Free delivery note generator compared with the Invoicor app",
    compare: [
      ["Delivery notes", "Yes, without prices", "No, invoices only"],
      ["Price", "Free", "{n} invoices free, then a plan"],
      ["Watermark", "Small “Created with invoicor.com” line", "None"],
      ["Saved clients and items", "This browser only", "Yes, on your account"],
      ["Where", "Any browser", "iPhone and iPad"],
    ],
    moreTitle: "After the delivery",
    moreBefore: "For the invoice that follows the delivery, see our",
    moreAfter: ", or these:",
    useCases: [
      { href: "/templates/sales-invoice", label: "Sales invoice" },
      { href: "/templates/commercial-invoice", label: "Commercial invoice" },
      { href: "/templates/moving", label: "Moving" },
      { href: "/templates/florist", label: "Florist" },
    ],
    faqTitle: "Free delivery note generator: questions",
    faqs: [
      {
        question: "Is this delivery note generator free?",
        answer:
          "Yes. Making and downloading delivery notes here is free and needs no account. Each PDF has a small “Created with invoicor.com” line at the bottom.",
      },
      {
        question: "Does a delivery note show prices?",
        answer:
          "No. When you pick Delivery Note, the generator hides the price columns and totals, so only items and quantities appear.",
      },
      {
        question: "Is a packing slip the same as a delivery note?",
        answer:
          "Mostly, yes: both list what's in the shipment without prices. Some businesses use the packing slip inside the parcel and a delivery note for the receiver to sign.",
      },
      {
        question: "How do I get it signed?",
        answer:
          "Print the PDF, or show it on your phone, and ask the receiver to sign and print their name. Add a line like “Received in good condition by:” in the notes.",
      },
      {
        question: "Does the Invoicor app make delivery notes?",
        answer:
          "No, the app makes invoices only. Make delivery notes here, and the invoice in the app or this generator.",
      },
      {
        question: "Can I make one delivery note for several parcels?",
        answer:
          "Yes. List everything that's shipped and note the number of parcels, for example “3 boxes”, in the notes.",
      },
    ],
  },

  statement: {
    ...COMMON,
    meta: {
      title: "Free Statement of Account Generator: Make a PDF | Invoicor",
      description:
        "Make a statement of account online for free: open invoices, payments received and the balance due, as a PDF for your customer. No signup.",
    },
    crumb: "Free statement of account generator",
    eyebrow: "Free · no signup",
    h1: "Free Statement of Account Generator",
    lead: "Show a customer where their account stands: the invoices, the payments and the balance still due, on one page. Free, no account needed.",
    howTitle: "How to make a statement of account in 3 steps",
    howDescription: "Create a customer statement of account online and download it as a PDF.",
    steps: [
      {
        name: "Add your business and the customer",
        text: "Your details and logo, then the customer whose account this is.",
      },
      {
        name: "List the invoices and payments",
        text: "One line per invoice (number, date, amount) and one per payment received, entered as a negative amount. Add any opening balance as the first line.",
      },
      {
        name: "Download and send",
        text: "The total shows as the balance due. Download the PDF and send it with a short note on how to pay what's outstanding.",
      },
    ],
    mustTitle: "What a statement of account should include",
    mustIntro:
      "A statement summarises an account over a period. It doesn't replace the invoices; it shows how they and the payments add up.",
    mustHave: [
      "The word “Statement” and the statement date",
      "The period it covers",
      "Your business name and contact details",
      "The customer's name and account details",
      "Any opening balance from the previous statement",
      "Each invoice with its number, date and amount",
      "Each payment or credit with its date and amount",
      "The balance due and how to pay it",
    ],
    typesTitle: "Statement, invoice or reminder?",
    types: [
      {
        title: "Invoice",
        text: "One sale, one request to pay. The statement refers to it; it doesn't replace it.",
      },
      {
        title: "Statement",
        text: "The whole account: every invoice, every payment and what's left.",
      },
      {
        title: "Reminder",
        text: "A message about one overdue invoice. A statement is calmer: it shows the full picture.",
      },
    ],
    typesNote:
      "Statements suit customers who buy from you often: instead of chasing invoices one by one, you show the account once a month.",
    termsTitle: "Monthly statements for regular customers",
    termsText:
      "Businesses that sell to the same customers every week often send a statement at the start of each month. It catches invoices that slipped through, payments that went to the wrong invoice and credit notes nobody applied, before they turn into a dispute. List the open invoices with their dates so the customer can see which are overdue, show every payment you've received, and end with the balance due and your payment details. If the customer's figures differ from yours, the statement is where you find out quickly.",
    tipsTitle: "Statements that get the balance paid",
    tips: [
      {
        title: "Reference every invoice number",
        text: "The customer's accounts team matches your statement to their records by invoice number. Without them, the statement can't be checked.",
      },
      {
        title: "Show payments as negative lines",
        text: "“Payment received 5 Dec: -$320” keeps the running total honest. The web generator accepts negative amounts for this.",
      },
      {
        title: "Send it on the same day each month",
        text: "A regular rhythm makes the statement routine for the customer, and late invoices stand out.",
      },
    ],
    vsTitle: "This generator or the Invoicor app?",
    vsIntro:
      "The generator makes statements. The Invoicor app makes invoices only; its invoice list shows each invoice's status, which helps you put the statement together.",
    vsCaption: "Free statement of account generator compared with the Invoicor app",
    compare: [
      ["Statements", "Yes", "No, invoices only"],
      ["Negative lines (payments)", "Yes", "No"],
      ["Price", "Free", "{n} invoices free, then a plan"],
      ["Invoice history and status", "No", "Draft, sent, paid, overdue"],
      ["Where", "Any browser", "iPhone and iPad"],
    ],
    moreTitle: "Related invoices",
    moreBefore: "For the invoices a statement lists, see our",
    moreAfter: ", or these:",
    useCases: [
      { href: "/templates/monthly-invoice", label: "Monthly invoice" },
      { href: "/templates/past-due-invoice", label: "Past due invoice" },
      { href: "/templates/sales-invoice", label: "Sales invoice" },
      { href: "/guides/unpaid-invoice", label: "Unpaid invoices" },
    ],
    faqTitle: "Free statement of account generator: questions",
    faqs: [
      {
        question: "Is this statement generator free?",
        answer:
          "Yes. Making and downloading statements here is free and needs no account. Each PDF has a small “Created with invoicor.com” line at the bottom.",
      },
      {
        question: "What is a statement of account?",
        answer:
          "A summary of a customer's account over a period: the invoices you sent, the payments you received and the balance still due.",
      },
      {
        question: "How do I show payments on the statement?",
        answer:
          "Add each payment as its own line with a negative amount, for example “Payment received 5 Dec” at -320. The total then shows the balance due.",
      },
      {
        question: "Does a statement replace the invoices?",
        answer:
          "No. The invoices remain the documents for each sale; the statement summarises them and the payments.",
      },
      {
        question: "Does the Invoicor app make statements?",
        answer:
          "No, the app makes invoices only. Make statements here; the app's invoice list shows which invoices are paid or overdue.",
      },
      {
        question: "How often should I send a statement?",
        answer:
          "Monthly is common for regular customers, or whenever an account has several open invoices.",
      },
    ],
  },

  work_order: {
    ...COMMON,
    meta: {
      title: "Free Work Order Generator: Make a PDF Work Order | Invoicor",
      description:
        "Make a work order online for free: the job, location, tasks, materials and completion date, as a PDF, then turn it into the invoice. No signup.",
    },
    crumb: "Free work order generator",
    eyebrow: "Free · no signup",
    h1: "Free Work Order Generator",
    lead: "Put a job in writing before it starts: what's to be done, where, with which materials and by when. Then turn the same draft into the invoice.",
    howTitle: "How to make a work order in 3 steps",
    howDescription: "Create a work order online and download it as a PDF.",
    steps: [
      {
        name: "Add your business and the customer",
        text: "Your details, then the customer and, in the notes, the job address and who to contact on site.",
      },
      {
        name: "Describe the work",
        text: "The tasks, materials and expected hours with prices if agreed, and the completion date. The generator labels it as the completion date on the document.",
      },
      {
        name: "Download, then invoice",
        text: "Download the PDF for the job or the customer's sign-off. When the work is done, switch the same draft to Invoice and send it.",
      },
    ],
    mustTitle: "What a work order should include",
    mustIntro:
      "A work order authorises a job and tells whoever does it what's expected. Include enough that nobody has to phone for details.",
    mustHave: [
      "The words “Work Order” and a number",
      "The date and the completion date",
      "Your business and the customer",
      "The job address and site contact",
      "The tasks, step by step",
      "Materials and parts, with quantities",
      "Expected hours and agreed prices, if any",
      "A line for the customer's sign-off",
    ],
    typesTitle: "Work order, estimate or invoice?",
    types: [
      {
        title: "Estimate",
        text: "Before the job is agreed: what it will probably cost.",
      },
      {
        title: "Work order",
        text: "Once it's agreed: the instruction to do the work, with scope and dates.",
      },
      {
        title: "Invoice",
        text: "After the work: the request to pay, built from the work order's lines.",
      },
    ],
    typesNote:
      "Some businesses use work orders internally, from the office to a technician; others send them to the customer to sign before work starts. This generator handles both.",
    termsTitle: "From work order to invoice",
    termsText:
      "A signed work order is your record that the customer authorised the job, which matters when the bill arrives. Note on it anything that changes during the job (extra parts, extra hours) and get those approved. When the job is finished, the invoice uses the same lines plus the approved changes, so the customer recognises every item. In this generator, switch the draft from Work Order to Invoice under “Document”: the lines stay, and the number, labels and dates change.",
    tipsTitle: "Work orders that keep jobs on track",
    tips: [
      {
        title: "Be specific about the scope",
        text: "“Replace bathroom extractor fan, make good the ceiling” beats “bathroom work”. Specific scope stops scope creep.",
      },
      {
        title: "Get a signature before you start",
        text: "Ask the customer to sign the work order, on paper or by replying to the email. It's your authorisation.",
      },
      {
        title: "Record changes as they happen",
        text: "Write down extra work and who approved it during the job, not afterwards. It's what makes the final invoice easy to accept.",
      },
    ],
    vsTitle: "This generator or the Invoicor app?",
    vsIntro:
      "The generator makes work orders. The Invoicor app makes invoices only: use the work order here, and invoice from the app or this generator when the job is done.",
    vsCaption: "Free work order generator compared with the Invoicor app",
    compare: [
      ["Work orders", "Yes", "No, invoices only"],
      ["Turn into an invoice", "Switch the same draft", "Create the invoice in the app"],
      ["Price", "Free", "{n} invoices free, then a plan"],
      ["Watermark", "Small “Created with invoicor.com” line", "None"],
      ["Where", "Any browser", "iPhone and iPad"],
    ],
    moreTitle: "Invoices after the job",
    moreBefore: "For the invoice that follows the work, see our",
    moreAfter: ", or these:",
    useCases: [
      { href: "/templates/labor-and-materials-invoice", label: "Labor and materials invoice" },
      { href: "/templates/handyman", label: "Handyman" },
      { href: "/templates/hvac", label: "HVAC" },
      { href: "/templates/appliance-repair", label: "Appliance repair" },
    ],
    faqTitle: "Free work order generator: questions",
    faqs: [
      {
        question: "Is this work order generator free?",
        answer:
          "Yes. Making and downloading work orders here is free and needs no account. Each PDF has a small “Created with invoicor.com” line at the bottom.",
      },
      {
        question: "What's the difference between a work order and an invoice?",
        answer:
          "A work order authorises and describes a job before or during the work; an invoice asks for payment after it. Here you can switch the same draft from one to the other.",
      },
      {
        question: "Should a work order show prices?",
        answer:
          "It can. Many include agreed prices or an estimate of hours so the customer approves the cost along with the scope; internal work orders often leave them out.",
      },
      {
        question: "Who signs a work order?",
        answer:
          "Usually the customer, to approve the work, and sometimes the technician on completion. Add the sign-off lines in the notes.",
      },
      {
        question: "Does the Invoicor app make work orders?",
        answer:
          "No, the app makes invoices only. Make work orders here, and the invoice in the app or this generator.",
      },
      {
        question: "Can I add my logo?",
        answer:
          "Yes. Upload a PNG or JPG of up to 500 KB and it appears at the top of the work order.",
      },
    ],
  },
};
