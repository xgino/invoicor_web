import { LOCALE_INFO, type Locale } from "@/lib/i18n/config";
import { PRICING, formatPrice } from "@/lib/pricing";

/** A price on the affiliate page: "$7.99" in English, the language's own way elsewhere ("7,99 $"). Prices are USD. */
export function affiliatePrice(amount: number, locale: Locale): string {
  if (locale === "en") return formatPrice(amount);
  return new Intl.NumberFormat(LOCALE_INFO[locale].intl, {
    style: "currency",
    currency: PRICING.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/** Calculator amounts: always two decimals ("$1,598.00", "1.598,00 $"). */
export function affiliateAmount(amount: number, locale: Locale): string {
  if (locale === "en")
    return `${PRICING.symbol}${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  return new Intl.NumberFormat(LOCALE_INFO[locale].intl, {
    style: "currency",
    currency: PRICING.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/** Whole numbers ("1,000", "1.000", "1 000"). */
export const affiliateCount = (n: number, locale: Locale) =>
  n.toLocaleString(LOCALE_INFO[locale].intl);
