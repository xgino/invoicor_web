import { LOCALE_INFO, type Locale } from "@/lib/i18n/config";
import { EXTRA_UI } from "@/lib/i18n/pages/tools/extra-ui";
import { TOOLS_TEXT } from "@/lib/i18n/pages/tools";
import { ROUTES } from "@/lib/i18n/routes";
import { FEE_LOCAL } from "@/lib/tools/fees";
import type { CalcLocale } from "../kit";
import {
  DueDateCalculator,
  EarlyDiscountCalculator,
  InvoiceNumberGenerator,
  ProratedCalculator,
} from "./dates";
import { FeeCalculator } from "./fees";
import {
  DepositCalculator,
  DiscountCalculator,
  MarginCalculator,
  MarkupCalculator,
  RetainageCalculator,
  SalesTaxCalculator,
} from "./pricing";

type Props = { l: CalcLocale; locale: Locale };

/** Every TL tool's calculator by its key in content/tools.json (tests/unit/tools-extra.test.ts). */
export const EXTRA_CALCULATORS: Record<string, (p: Props) => React.ReactElement> = {
  due_date: ({ l, locale }) => <DueDateCalculator l={l} t={EXTRA_UI[locale]!} />,
  invoice_number: ({ l, locale }) => <InvoiceNumberGenerator l={l} t={EXTRA_UI[locale]!} />,
  discount: ({ l, locale }) => <DiscountCalculator l={l} t={EXTRA_UI[locale]!} />,
  markup: ({ l, locale }) => <MarkupCalculator l={l} t={EXTRA_UI[locale]!} />,
  margin: ({ l, locale }) => <MarginCalculator l={l} t={EXTRA_UI[locale]!} />,
  deposit: ({ l, locale }) => <DepositCalculator l={l} t={EXTRA_UI[locale]!} />,
  retainage: ({ l }) => <RetainageCalculator l={l} />,
  sales_tax: ({ l }) => <SalesTaxCalculator l={l} />,
  early_discount: ({ l, locale }) => <EarlyDiscountCalculator l={l} t={EXTRA_UI[locale]!} />,
  prorated: ({ l, locale }) => <ProratedCalculator l={l} t={EXTRA_UI[locale]!} />,
  paypal_fee: ({ l, locale }) => (
    <FeeCalculator
      provider="paypal"
      l={l}
      t={EXTRA_UI[locale]!}
      local={FEE_LOCAL[locale]?.paypal}
    />
  ),
  stripe_fee: ({ l, locale }) => (
    <FeeCalculator
      provider="stripe"
      l={l}
      t={EXTRA_UI[locale]!}
      local={FEE_LOCAL[locale]?.stripe}
    />
  ),
  square_fee: ({ l, locale }) => (
    <FeeCalculator
      provider="square"
      l={l}
      t={EXTRA_UI[locale]!}
      local={FEE_LOCAL[locale]?.square}
    />
  ),
};

/** A TL tool's calculator in the page's language: its labels, number format and currency. */
export function ExtraCalculator({ tool, locale = "en" }: { tool: string; locale?: Locale }) {
  const C = EXTRA_CALCULATORS[tool];
  if (!C)
    throw new Error(`No calculator for the tool "${tool}" (components/tools/extra/index.tsx)`);
  if (!EXTRA_UI[locale])
    throw new Error(`No TL tool labels for "${locale}" (lib/i18n/pages/tools/extra-ui.ts)`);
  const l: CalcLocale = {
    intl: LOCALE_INFO[locale].intl,
    // English pages start in US dollars; the others in their country's currency.
    currency: locale === "en" ? "USD" : LOCALE_INFO[locale].currency,
    currencyLabel: TOOLS_TEXT[locale].common.currency,
    // Portugal: no link to the generator (certified software only, DL 28/2019).
    generatorHref: locale === "pt" ? "" : (ROUTES.generator[locale] ?? "/free-invoice-generator"),
    noVatBeforeDelivery: locale === "nb",
  };
  return <C l={l} locale={locale} />;
}
