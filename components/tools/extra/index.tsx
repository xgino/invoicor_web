import { LOCALE_INFO } from "@/lib/i18n/config";
import type { CalcLocale } from "../kit";
import { FeeCalculator } from "./fees";
import {
  DueDateCalculator,
  EarlyDiscountCalculator,
  InvoiceNumberGenerator,
  ProratedCalculator,
} from "./dates";
import {
  DepositCalculator,
  DiscountCalculator,
  MarginCalculator,
  MarkupCalculator,
  RetainageCalculator,
  SalesTaxCalculator,
} from "./pricing";

/** English pages: US dollars to start with (each calculator lets you pick another currency). */
const EN: CalcLocale = {
  intl: LOCALE_INFO.en.intl,
  currency: "USD",
  currencyLabel: "Currency",
  generatorHref: "/free-invoice-generator",
};

/** Every TL tool's calculator by its key in content/tools.json (tests/unit/tools-extra.test.ts). */
export const EXTRA_CALCULATORS: Record<string, () => React.ReactElement> = {
  due_date: () => <DueDateCalculator l={EN} />,
  invoice_number: () => <InvoiceNumberGenerator />,
  discount: () => <DiscountCalculator l={EN} />,
  markup: () => <MarkupCalculator l={EN} />,
  margin: () => <MarginCalculator l={EN} />,
  deposit: () => <DepositCalculator l={EN} />,
  retainage: () => <RetainageCalculator l={EN} />,
  sales_tax: () => <SalesTaxCalculator l={EN} />,
  early_discount: () => <EarlyDiscountCalculator l={EN} />,
  prorated: () => <ProratedCalculator l={EN} />,
  paypal_fee: () => <FeeCalculator provider="paypal" l={EN} />,
  stripe_fee: () => <FeeCalculator provider="stripe" l={EN} />,
  square_fee: () => <FeeCalculator provider="square" l={EN} />,
};

export function ExtraCalculator({ tool }: { tool: string }) {
  const C = EXTRA_CALCULATORS[tool];
  if (!C)
    throw new Error(`No calculator for the tool "${tool}" (components/tools/extra/index.tsx)`);
  return <C />;
}
