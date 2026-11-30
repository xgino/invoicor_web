/**
 * The affiliate program page (P6), English. Facts: components/affiliate/config.ts (commission,
 * payouts) and content/pricing.json (plans). Placeholders, filled by the page: {c} = commission %,
 * {pro} = the Pro price per month, {proM} / {proY} = what one Pro referral earns per month / year,
 * {day} = payout day, {methods} = payout methods, {min} = minimum payout, {n} = free invoices,
 * {plan} / {price} = the plan picked in the calculator, {k} = number of subscribers, {i} = step.
 */
type Item = { title: string; text: string };

export interface AffiliateDict {
  meta: { title: string; description: string };
  home: string;
  crumb: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
  ctaNote: string;
  /** Four short highlights under the header. */
  highlights: [Item, Item, Item, Item];
  howEyebrow: string;
  howTitle: string;
  /** "Step {i}". */
  step: string;
  steps: [Item, Item, Item];
  whyEyebrow: string;
  whyTitle: string;
  reasons: [Item, Item, Item, Item, Item];
  perfectTitle: string;
  perfectText: string;
  audiences: string[];
  faqEyebrow: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  closingTitle: string;
  closingGradient: string;
  closingText: string;
  calc: {
    label: string;
    planLegend: string;
    /** After a price: "/mo". */
    perMonth: string;
    subscribers: string;
    /** "{c}% of {plan}". */
    ofPlan: string;
    /** "{price}/mo per subscriber". */
    perSubscriber: string;
    /** "× {k} subscribers". */
    times: string;
    timesDetail: string;
    perYear: string;
    total: string;
    note: string;
  };
}

export const en: AffiliateDict = {
  meta: {
    title: "Affiliate Program | Invoicor - Earn {c}% Recurring",
    description:
      "Join the Invoicor Affiliate Program. Earn {c}% lifetime recurring commission promoting a fast, honest invoice app for freelancers. Free to join, auto-approved.",
  },
  home: "Home",
  crumb: "Affiliate program",
  eyebrow: "Affiliate program",
  title: "Your audience sends invoices. Get paid when they do.",
  subtitle:
    "Recommend Invoicor to freelancers and small business owners. Earn {c}% of every subscription, every month, for as long as they stay.",
  cta: "Start earning today",
  ctaNote: "Free to join. Auto-approved. Takes a minute.",
  highlights: [
    { title: "Earn while you sleep", text: "Commissions run 24/7" },
    { title: "Paid every month", text: "Not a one-time payout" },
    { title: "No earning cap", text: "Refer 1 or 1,000" },
    { title: "Easy sell", text: "{n} free invoices, no subscription" },
  ],
  howEyebrow: "How it works",
  howTitle: "Three steps. Then it runs by itself.",
  step: "Step {i}",
  steps: [
    {
      title: "Sign up free",
      text: "Create your affiliate account in a minute. No approval wait: you get your tracking link straight away.",
    },
    {
      title: "Share with your audience",
      text: "Blog post, YouTube video, newsletter, social post. Your link works everywhere.",
    },
    {
      title: "Get paid monthly",
      text: "When someone subscribes through your link, you earn {c}% of their plan, every month they stay.",
    },
  ],
  whyEyebrow: "Why promote Invoicor",
  whyTitle: "Most programs pay once. We pay every month.",
  reasons: [
    {
      title: "{c}% lifetime recurring",
      text: "A single Pro subscriber at {pro}/month pays you {proM} every month: {proY} a year from one referral.",
    },
    {
      title: "Real-time dashboard",
      text: "Track clicks, signups and earnings live, and see which content drives results.",
    },
    {
      title: "Monthly payouts",
      text: "Paid on the {day}th of each month via {methods}. Minimum {min}.",
    },
    {
      title: "Easy to recommend",
      text: "{n} free invoices, no watermark, no subscription needed. Your audience tries it risk-free; you earn when they upgrade.",
    },
    {
      title: "A huge audience",
      text: "Every freelancer, contractor and small business owner sends invoices, every month.",
    },
  ],
  perfectTitle: "Perfect for",
  perfectText: "If your audience includes anyone who sends invoices, Invoicor is a natural fit.",
  audiences: [
    "Freelance YouTubers",
    "Business bloggers",
    "Side hustle creators",
    "Bookkeeping creators",
    "Self-employed coaches",
    "Small business podcasters",
    "Finance content creators",
    "Contractor community leaders",
    "Digital nomad creators",
    "Web designers",
    "VA agencies",
    "Accountants",
  ],
  faqEyebrow: "FAQ",
  faqTitle: "Common questions",
  faqs: [
    {
      question: "What does recurring commission mean?",
      answer:
        "You get paid every month your referral stays subscribed. Refer one Pro user ({pro}/mo) and earn {proM} every month. After 12 months, that one referral earned you {proY}. It keeps going as long as they stay.",
    },
    {
      question: "How is commission calculated?",
      answer:
        "You earn {c}% of the App Store subscription price excluding applicable taxes. Apple processes the payment, we track the attribution, and you get paid monthly.",
    },
    {
      question: "How and when do I get paid?",
      answer:
        "Commissions are paid on the {day}th of each month via {methods}. Minimum payout is {min}. Balances below the threshold roll over.",
    },
    {
      question: "What if someone cancels or refunds?",
      answer:
        "If a subscriber cancels, your recurring commission stops from that point. Refunds reverse the commission for that period. You only earn on active, paying subscribers.",
    },
    {
      question: "Can I run paid ads?",
      answer:
        'Yes. Any channel works. The only rule is no bidding on "Invoicor" as a keyword in search ads (Google, Bing, Apple Search Ads).',
    },
  ],
  closingTitle: "Your audience invoices every week.",
  closingGradient: "Earn from it.",
  closingText: "Join the Invoicor affiliate program: {c}% recurring, no cap, no expiry.",
  calc: {
    label: "Your commission statement",
    planLegend: "Plan they subscribe to",
    perMonth: "/mo",
    subscribers: "Paying subscribers you refer",
    ofPlan: "{c}% of {plan}",
    perSubscriber: "{price}/mo per subscriber",
    times: "× {k} subscribers",
    timesDetail: "Every month they stay subscribed",
    perYear: "Per year",
    total: "You earn per month",
    note: "Commission is {c}% of the subscription price excluding applicable taxes. Actual amounts may vary.",
  },
};
