/**
 * Payment fees for the fee calculators (TL63–TL65): each company's standard rates per market,
 * read on its own pricing page (the source and date with each market). Re-check every 6 months.
 * Generated from the research of 2026-11-29; percent values are percentages (3.49 = 3.49%).
 */
import type { Locale } from "@/lib/i18n/config";
import type { FeeRule } from "./finance";

export interface FeeRate extends FeeRule {
  id: string;
  label: string;
}

export interface FeeMarket {
  code: string;
  name: string;
  currency: string;
  /** The payment types: one is chosen. */
  rates: FeeRate[];
  /** Where the payer is (an extra percentage); empty when the rates already cover it. */
  origins: Array<{ id: string; label: string; percent: number }>;
  /** Optional extras added on top (checkboxes). */
  extras: Array<{ id: string; label: string; percent: number; group?: string }>;
  note: string;
  source: { title: string; url: string; checked: string };
}

export type FeeProvider = "paypal" | "stripe" | "square";

export const FEES: Record<FeeProvider, FeeMarket[]> = {
  paypal: [
    {
      code: "US",
      name: "United States",
      currency: "USD",
      rates: [
        {
          id: "invoicing_paypal",
          label: "Invoice paid with PayPal, Venmo or guest checkout",
          percent: 3.49,
          fixed: 0.49,
        },
        {
          id: "invoicing_card",
          label: "Invoice paid by card, Apple Pay or another wallet",
          percent: 2.99,
          fixed: 0.49,
        },
        {
          id: "invoicing_paylater",
          label: "Invoice paid with Pay Later",
          percent: 4.99,
          fixed: 0.49,
        },
        {
          id: "invoicing_ach",
          label: "Invoice paid by bank (ACH), capped",
          percent: 1.0,
          fixed: 0,
          cap: 10.0,
        },
        {
          id: "other_commercial",
          label: "Commercial payment (goods and services)",
          percent: 3.49,
          fixed: 0.49,
        },
      ],
      origins: [
        {
          id: "domestic",
          label: "Same country",
          percent: 0,
        },
        {
          id: "abroad",
          label: "Abroad",
          percent: 1.5,
        },
      ],
      extras: [],
      note: "Standard rates. The fixed fee shown is for payments received in USD; it differs per currency received, and converting a foreign-currency payment costs a further spread (about 3 to 4%).",
      source: {
        title: "PayPal US: Merchant fees (Last Updated: November 4, 2026)",
        url: "https://www.paypal.com/us/business/paypal-business-fees",
        checked: "2026-11-29",
      },
    },
    {
      code: "UK",
      name: "United Kingdom",
      currency: "GBP",
      rates: [
        {
          id: "other_commercial",
          label: "Commercial payment (goods and services)",
          percent: 2.9,
          fixed: 0.3,
        },
        {
          id: "guest_card",
          label: "Card payment by a payer without a PayPal account",
          percent: 1.2,
          fixed: 0.3,
        },
        {
          id: "bnpl",
          label: "Buy Now Pay Later",
          percent: 3.9,
          fixed: 0.3,
        },
      ],
      origins: [
        {
          id: "domestic",
          label: "Same country",
          percent: 0,
        },
        {
          id: "EEA",
          label: "The EEA",
          percent: 1.29,
        },
        {
          id: "all_other_markets",
          label: "Anywhere else",
          percent: 1.99,
        },
      ],
      extras: [],
      note: "Standard rates. The fixed fee shown is for payments received in GBP; it differs per currency received, and converting a foreign-currency payment costs a further spread (about 3 to 4%). PayPal's page for this country lists no separate invoicing rate, so the commercial rate is used.",
      source: {
        title: "PayPal UK: Merchant fees (Last Updated: 1 October 2026)",
        url: "https://www.paypal.com/uk/business/paypal-business-fees",
        checked: "2026-11-29",
      },
    },
    {
      code: "DE",
      name: "Germany",
      currency: "EUR",
      rates: [
        {
          id: "checkout",
          label: "PayPal Checkout",
          percent: 2.99,
          fixed: 0.39,
        },
        {
          id: "goods_services",
          label: "Receiving money for goods and services",
          percent: 2.49,
          fixed: 0.39,
        },
        {
          id: "other_commercial",
          label: "Commercial payment (goods and services)",
          percent: 2.99,
          fixed: 0.39,
        },
      ],
      origins: [
        {
          id: "domestic",
          label: "Same country or the EEA",
          percent: 0,
        },
        {
          id: "UK",
          label: "The United Kingdom",
          percent: 1.29,
        },
        {
          id: "all_other_markets",
          label: "Anywhere else",
          percent: 1.99,
        },
      ],
      extras: [],
      note: "Standard rates. The fixed fee shown is for payments received in EUR; it differs per currency received, and converting a foreign-currency payment costs a further spread (about 3 to 4%). PayPal's page for this country lists no separate invoicing rate, so the commercial rate is used.",
      source: {
        title: "PayPal Deutschland: Gebühren (Letzte Aktualisierung: 4. November 2026)",
        url: "https://www.paypal.com/de/business/paypal-business-fees",
        checked: "2026-11-29",
      },
    },
    {
      code: "NL",
      name: "Netherlands",
      currency: "EUR",
      rates: [
        {
          id: "other_commercial",
          label: "Commercial payment (goods and services)",
          percent: 3.4,
          fixed: 0.35,
        },
        {
          id: "guest_card",
          label: "Card payment by a payer without a PayPal account",
          percent: 1.8,
          fixed: 0.35,
        },
      ],
      origins: [
        {
          id: "domestic",
          label: "Same country or the EEA",
          percent: 0,
        },
        {
          id: "UK",
          label: "The United Kingdom",
          percent: 1.29,
        },
        {
          id: "all_other_markets",
          label: "Anywhere else",
          percent: 1.99,
        },
      ],
      extras: [],
      note: "Standard rates. The fixed fee shown is for payments received in EUR; it differs per currency received, and converting a foreign-currency payment costs a further spread (about 3 to 4%). PayPal's page for this country lists no separate invoicing rate, so the commercial rate is used.",
      source: {
        title: "PayPal Nederland: Tarieven (Laatst bijgewerkt: 4 november 2026)",
        url: "https://www.paypal.com/nl/business/paypal-business-fees",
        checked: "2026-11-29",
      },
    },
    {
      code: "FR",
      name: "France",
      currency: "EUR",
      rates: [
        {
          id: "other_commercial",
          label: "Commercial payment (goods and services)",
          percent: 2.9,
          fixed: 0.35,
        },
        {
          id: "guest_card",
          label: "Card payment by a payer without a PayPal account",
          percent: 1.2,
          fixed: 0.35,
        },
      ],
      origins: [
        {
          id: "domestic",
          label: "Same country or the EEA",
          percent: 0,
        },
        {
          id: "UK",
          label: "The United Kingdom",
          percent: 1.29,
        },
        {
          id: "all_other_markets",
          label: "Anywhere else",
          percent: 1.99,
        },
      ],
      extras: [],
      note: "Standard rates. The fixed fee shown is for payments received in EUR; it differs per currency received, and converting a foreign-currency payment costs a further spread (about 3 to 4%). PayPal's page for this country lists no separate invoicing rate, so the commercial rate is used.",
      source: {
        title: "PayPal France: Frais (Dernière mise à jour : 4 novembre 2026)",
        url: "https://www.paypal.com/fr/business/paypal-business-fees",
        checked: "2026-11-29",
      },
    },
    {
      code: "ES",
      name: "Spain",
      currency: "EUR",
      rates: [
        {
          id: "other_commercial",
          label: "Commercial payment (goods and services)",
          percent: 2.9,
          fixed: 0.35,
        },
        {
          id: "guest_card",
          label: "Card payment by a payer without a PayPal account",
          percent: 1.2,
          fixed: 0.35,
        },
      ],
      origins: [
        {
          id: "domestic",
          label: "Same country or the EEA",
          percent: 0,
        },
        {
          id: "UK",
          label: "The United Kingdom",
          percent: 1.29,
        },
        {
          id: "all_other_markets",
          label: "Anywhere else",
          percent: 1.99,
        },
      ],
      extras: [],
      note: "Standard rates. The fixed fee shown is for payments received in EUR; it differs per currency received, and converting a foreign-currency payment costs a further spread (about 3 to 4%). PayPal's fee table for this country lists no separate invoicing rate, so the commercial rate is used.",
      source: {
        title:
          "PayPal España: Tarifas para vendedores (Última actualización: 4 de noviembre de 2026)",
        url: "https://www.paypalobjects.com/marketing/ua/pdf/ES/es/es-merchant-fees-04-nov-2026.pdf",
        checked: "2026-11-29",
      },
    },
    {
      code: "IT",
      name: "Italy",
      currency: "EUR",
      rates: [
        {
          id: "other_commercial",
          label: "Commercial payment (goods and services)",
          percent: 3.4,
          fixed: 0.35,
        },
        {
          id: "guest_card",
          label: "Card payment by a payer without a PayPal account",
          percent: 1.2,
          fixed: 0.35,
        },
      ],
      origins: [
        {
          id: "domestic",
          label: "Same country or the EEA",
          percent: 0,
        },
        {
          id: "UK",
          label: "The United Kingdom",
          percent: 1.29,
        },
        {
          id: "all_other_markets",
          label: "Anywhere else",
          percent: 1.99,
        },
      ],
      extras: [],
      note: "Standard rates. The fixed fee shown is for payments received in EUR; it differs per currency received, and converting a foreign-currency payment costs a further spread. PayPal's fee table for this country lists no separate invoicing rate, so the commercial rate is used.",
      source: {
        title: "PayPal Italia: Tariffe per commercianti (PDF, 4 novembre 2026)",
        url: "https://www.paypalobjects.com/marketing/ua/pdf/IT/it/it-it-merchant-fees-04-nov-2026.pdf",
        checked: "2026-11-29",
      },
    },
    {
      code: "PT",
      name: "Portugal",
      currency: "EUR",
      rates: [
        {
          id: "other_commercial",
          label: "Commercial payment (goods and services)",
          percent: 2.9,
          fixed: 0.35,
        },
        {
          id: "guest_card",
          label: "Card payment by a payer without a PayPal account",
          percent: 1.2,
          fixed: 0.35,
        },
      ],
      origins: [
        {
          id: "domestic",
          label: "Same country or the EEA",
          percent: 0,
        },
        {
          id: "UK",
          label: "The United Kingdom",
          percent: 1.29,
        },
        {
          id: "all_other_markets",
          label: "Anywhere else",
          percent: 1.99,
        },
      ],
      extras: [],
      note: "Standard rates. The fixed fee shown is for payments received in EUR; it differs per currency received, and converting a foreign-currency payment costs a further spread. PayPal's fee table for this country lists no separate invoicing rate, so the commercial rate is used.",
      source: {
        title: "PayPal Portugal: Comissões para comerciantes (PDF, 4 de novembro de 2026)",
        url: "https://www.paypalobjects.com/marketing/ua/pdf/PT/pt/pt-pt-merchant-fees-4-november-2026.pdf",
        checked: "2026-11-29",
      },
    },
    {
      code: "PL",
      name: "Poland",
      currency: "PLN",
      rates: [
        {
          id: "other_commercial",
          label: "Commercial payment (goods and services)",
          percent: 2.9,
          fixed: 1.35,
        },
        {
          id: "guest_card",
          label: "Card payment by a payer without a PayPal account",
          percent: 1.9,
          fixed: 1.35,
        },
      ],
      origins: [
        {
          id: "domestic",
          label: "Same country or the EEA",
          percent: 0,
        },
        {
          id: "UK",
          label: "The United Kingdom",
          percent: 1.29,
        },
        {
          id: "all_other_markets",
          label: "Anywhere else",
          percent: 1.99,
        },
      ],
      extras: [],
      note: "Standard rates. The fixed fee shown is for payments received in PLN; it differs per currency received, and converting a foreign-currency payment costs a further spread. PayPal's fee table for this country lists no separate invoicing rate, so the commercial rate is used.",
      source: {
        title: "PayPal Polska: Opłaty dla handlowców (PDF, 4 listopada 2026)",
        url: "https://www.paypalobjects.com/marketing/ua/pdf/PL/pl/pl-merchant-fees-4-november-2026.pdf",
        checked: "2026-11-29",
      },
    },
    {
      code: "SE",
      name: "Sweden",
      currency: "SEK",
      rates: [
        {
          id: "other_commercial",
          label: "Commercial payment (goods and services)",
          percent: 3.4,
          fixed: 3.25,
        },
        {
          id: "guest_card",
          label: "Card payment by a payer without a PayPal account",
          percent: 1.9,
          fixed: 3.25,
        },
      ],
      origins: [
        {
          id: "domestic",
          label: "Same country or the EEA",
          percent: 0,
        },
        {
          id: "UK",
          label: "The United Kingdom",
          percent: 1.29,
        },
        {
          id: "all_other_markets",
          label: "Anywhere else",
          percent: 1.99,
        },
      ],
      extras: [],
      note: "Standard rates. The fixed fee shown is for payments received in SEK; it differs per currency received, and converting a foreign-currency payment costs a further spread. PayPal's fee table for this country lists no separate invoicing rate, so the commercial rate is used.",
      source: {
        title: "PayPal Sverige: Avgifter för handlare (PDF, 4 november 2026)",
        url: "https://www.paypalobjects.com/marketing/ua/pdf/SE/sv/se-sv-merchant-fees-4-november-2026.pdf",
        checked: "2026-11-29",
      },
    },
    {
      code: "DK",
      name: "Denmark",
      currency: "DKK",
      rates: [
        {
          id: "other_commercial",
          label: "Commercial payment (goods and services)",
          percent: 3.4,
          fixed: 2.6,
        },
        {
          id: "guest_card",
          label: "Card payment by a payer without a PayPal account",
          percent: 1.9,
          fixed: 2.6,
        },
      ],
      origins: [
        {
          id: "domestic",
          label: "Same country or the EEA",
          percent: 0,
        },
        {
          id: "UK",
          label: "The United Kingdom",
          percent: 1.29,
        },
        {
          id: "all_other_markets",
          label: "Anywhere else",
          percent: 1.99,
        },
      ],
      extras: [],
      note: "Standard rates. The fixed fee shown is for payments received in DKK; it differs per currency received, and converting a foreign-currency payment costs a further spread. PayPal's fee table for this country lists no separate invoicing rate, so the commercial rate is used.",
      source: {
        title: "PayPal Danmark: Forhandlergebyrer (PDF, 4. november 2026)",
        url: "https://www.paypalobjects.com/marketing/ua/pdf/DK/da/dk-da-merchant-fees-04-nov-2026.pdf",
        checked: "2026-11-29",
      },
    },
    {
      code: "NO",
      name: "Norway",
      currency: "NOK",
      rates: [
        {
          id: "other_commercial",
          label: "Commercial payment (goods and services)",
          percent: 3.4,
          fixed: 2.8,
        },
        {
          id: "guest_card",
          label: "Card payment by a payer without a PayPal account",
          percent: 1.9,
          fixed: 2.8,
        },
      ],
      origins: [
        {
          id: "domestic",
          label: "Same country or the EEA",
          percent: 0,
        },
        {
          id: "UK",
          label: "The United Kingdom",
          percent: 1.29,
        },
        {
          id: "all_other_markets",
          label: "Anywhere else",
          percent: 1.99,
        },
      ],
      extras: [],
      note: "Standard rates. The fixed fee shown is for payments received in NOK; it differs per currency received, and converting a foreign-currency payment costs a further spread. PayPal's fee table for this country lists no separate invoicing rate, so the commercial rate is used.",
      source: {
        title: "PayPal Norge: Gebyrer for forhandlere (PDF, 4. november 2026)",
        url: "https://www.paypalobjects.com/marketing/ua/pdf/NO/no/no-no-merchant-fees-04-nov-2026.pdf",
        checked: "2026-11-29",
      },
    },
    {
      code: "AU",
      name: "Australia",
      currency: "AUD",
      rates: [
        {
          id: "commercial",
          label: "Commercial payment (goods and services)",
          percent: 2.9,
          fixed: 0.3,
        },
      ],
      origins: [
        {
          id: "domestic",
          label: "Same country",
          percent: 0,
        },
        {
          id: "abroad",
          label: "Abroad",
          percent: 1.0,
        },
      ],
      extras: [],
      note: "Standard rates. The fixed fee shown is for payments received in AUD; it differs per currency received, and converting a foreign-currency payment costs a further spread (about 3 to 4%). PayPal's page for this country lists no separate invoicing rate, so the commercial rate is used.",
      source: {
        title: "PayPal Australia: Merchant fees (Last Updated: 13 October 2026)",
        url: "https://www.paypal.com/au/business/paypal-business-fees",
        checked: "2026-11-29",
      },
    },
    {
      code: "CA",
      name: "Canada",
      currency: "CAD",
      rates: [
        {
          id: "commercial",
          label: "Commercial payment (goods and services)",
          percent: 2.9,
          fixed: 0.3,
        },
        {
          id: "paylater",
          label: "Pay Later",
          percent: 4.9,
          fixed: 0.3,
        },
      ],
      origins: [
        {
          id: "domestic",
          label: "Same country",
          percent: 0,
        },
        {
          id: "US",
          label: "The United States",
          percent: 0.8,
        },
        {
          id: "all_other_countries",
          label: "Anywhere else",
          percent: 1.0,
        },
      ],
      extras: [],
      note: "Standard rates. The fixed fee shown is for payments received in CAD; it differs per currency received, and converting a foreign-currency payment costs a further spread (about 3 to 4%). PayPal's page for this country lists no separate invoicing rate, so the commercial rate is used.",
      source: {
        title: "PayPal Canada: Merchant fees (Last Updated: 4 November 2026)",
        url: "https://www.paypal.com/ca/business/paypal-business-fees",
        checked: "2026-11-29",
      },
    },
  ],
  stripe: [
    {
      code: "US",
      name: "United States",
      currency: "USD",
      rates: [
        {
          id: "domestic",
          label: "Domestic cards",
          percent: 2.9,
          fixed: 0.3,
        },
        {
          id: "ach",
          label: "ACH Direct Debit (capped)",
          percent: 0.8,
          fixed: 0,
          cap: 5.0,
        },
      ],
      origins: [],
      extras: [
        {
          id: "international",
          label: "International card (+1.5%)",
          percent: 1.5,
        },
        {
          id: "manual",
          label: "Card entered manually (+0.5%)",
          percent: 0.5,
        },
        {
          id: "conversion",
          label: "Currency conversion (+1.0%)",
          percent: 1.0,
        },
        {
          id: "invoicing",
          label: "Stripe Invoicing Starter (+0.4%)",
          percent: 0.4,
          group: "invoicing",
        },
        {
          id: "invoicing_plus",
          label: "Stripe Invoicing Plus (+0.5%)",
          percent: 0.5,
          group: "invoicing",
        },
      ],
      note: "Standard pay-as-you-go rates; Stripe offers custom pricing for large volumes. Stripe Invoicing's fee comes on top of the card fee.",
      source: {
        title: "Stripe pricing (United States)",
        url: "https://stripe.com/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "UK",
      name: "United Kingdom",
      currency: "GBP",
      rates: [
        {
          id: "domestic",
          label: "Standard UK cards",
          percent: 1.5,
          fixed: 0.2,
        },
        {
          id: "domestic_premium",
          label: "Premium UK cards",
          percent: 2.8,
          fixed: 0.2,
        },
        {
          id: "eea_cards",
          label: "European Economic Area cards",
          percent: 2.5,
          fixed: 0.2,
        },
        {
          id: "international",
          label: "International cards",
          percent: 3.15,
          fixed: 0.2,
        },
      ],
      origins: [],
      extras: [
        {
          id: "conversion",
          label: "Currency conversion (+2.0%)",
          percent: 2.0,
        },
        {
          id: "invoicing",
          label: "Stripe Invoicing Starter (+0.4%)",
          percent: 0.4,
          group: "invoicing",
        },
      ],
      note: "Standard pay-as-you-go rates; Stripe offers custom pricing for large volumes. Stripe Invoicing's fee comes on top of the card fee.",
      source: {
        title: "Stripe pricing (United Kingdom)",
        url: "https://stripe.com/gb/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "EEA",
      name: "EEA (Ireland, Germany, France, Netherlands…)",
      currency: "EUR",
      rates: [
        {
          id: "domestic",
          label: "Standard EEA cards",
          percent: 1.5,
          fixed: 0.25,
        },
        {
          id: "domestic_premium",
          label: "Premium EEA cards",
          percent: 2.8,
          fixed: 0.25,
        },
        {
          id: "uk_cards",
          label: "UK cards",
          percent: 2.5,
          fixed: 0.25,
        },
        {
          id: "international",
          label: "International cards",
          percent: 3.15,
          fixed: 0.25,
        },
      ],
      origins: [],
      extras: [
        {
          id: "conversion",
          label: "Currency conversion (+2.0%)",
          percent: 2.0,
        },
        {
          id: "invoicing",
          label: "Stripe Invoicing Starter (+0.4%)",
          percent: 0.4,
          group: "invoicing",
        },
        {
          id: "invoicing_plus",
          label: "Stripe Invoicing Plus (+0.5%)",
          percent: 0.5,
          group: "invoicing",
        },
      ],
      note: "Standard pay-as-you-go rates; Stripe offers custom pricing for large volumes. Stripe Invoicing's fee comes on top of the card fee. The same rates appear on Stripe's Irish, German, French and Dutch pages.",
      source: {
        title: "Stripe pricing (Ireland, English)",
        url: "https://stripe.com/ie/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "AU",
      name: "Australia",
      currency: "AUD",
      rates: [
        {
          id: "domestic",
          label: "Domestic cards",
          percent: 1.65,
          fixed: 0.3,
        },
        {
          id: "international",
          label: "International cards",
          percent: 3.5,
          fixed: 0.3,
        },
      ],
      origins: [],
      extras: [
        {
          id: "conversion",
          label: "Currency conversion (+2.0%)",
          percent: 2.0,
        },
        {
          id: "invoicing",
          label: "Stripe Invoicing Starter (+0.4%)",
          percent: 0.4,
          group: "invoicing",
        },
      ],
      note: "Standard pay-as-you-go rates; Stripe offers custom pricing for large volumes. Stripe Invoicing's fee comes on top of the card fee. Australian rates include GST; Stripe says lower pricing starts on 1 April 2027.",
      source: {
        title: "Stripe pricing (Australia)",
        url: "https://stripe.com/au/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "CA",
      name: "Canada",
      currency: "CAD",
      rates: [
        {
          id: "domestic",
          label: "Domestic cards",
          percent: 2.9,
          fixed: 0.3,
        },
      ],
      origins: [],
      extras: [
        {
          id: "international",
          label: "International card (+0.8%)",
          percent: 0.8,
        },
        {
          id: "manual",
          label: "Card entered manually (+0.5%)",
          percent: 0.5,
        },
        {
          id: "conversion",
          label: "Currency conversion (+2.0%)",
          percent: 2.0,
        },
        {
          id: "invoicing",
          label: "Stripe Invoicing Starter (+0.4%)",
          percent: 0.4,
          group: "invoicing",
        },
      ],
      note: "Standard pay-as-you-go rates; Stripe offers custom pricing for large volumes. Stripe Invoicing's fee comes on top of the card fee.",
      source: {
        title: "Stripe pricing (Canada)",
        url: "https://stripe.com/ca/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "CH",
      name: "Switzerland",
      currency: "CHF",
      rates: [
        {
          id: "domestic",
          label: "Switzerland cards",
          percent: 2.9,
          fixed: 0.3,
        },
        {
          id: "international",
          label: "International cards",
          percent: 3.25,
          fixed: 0.3,
        },
      ],
      origins: [],
      extras: [
        {
          id: "conversion",
          label: "Currency conversion (+2.0%)",
          percent: 2.0,
        },
        {
          id: "invoicing",
          label: "Stripe Invoicing Starter (+0.4%)",
          percent: 0.4,
          group: "invoicing",
        },
      ],
      note: "Standard pay-as-you-go rates; Stripe offers custom pricing for large volumes. Stripe Invoicing's fee comes on top of the card fee.",
      source: {
        title: "Stripe pricing (Switzerland, English)",
        url: "https://stripe.com/ch/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "SE",
      name: "Sweden",
      currency: "SEK",
      rates: [
        {
          id: "domestic",
          label: "Standard EEA cards",
          percent: 1.5,
          fixed: 1.8,
        },
        {
          id: "domestic_premium",
          label: "Premium EEA cards",
          percent: 2.8,
          fixed: 1.8,
        },
        {
          id: "uk_cards",
          label: "UK cards",
          percent: 2.5,
          fixed: 1.8,
        },
        {
          id: "international",
          label: "International cards",
          percent: 3.15,
          fixed: 1.8,
        },
      ],
      origins: [],
      extras: [
        {
          id: "conversion",
          label: "Currency conversion (+2.0%)",
          percent: 2.0,
        },
        {
          id: "invoicing",
          label: "Stripe Invoicing Starter (+0.4%)",
          percent: 0.4,
          group: "invoicing",
        },
      ],
      note: "Standard pay-as-you-go rates in SEK; Stripe offers custom pricing for large volumes. Stripe Invoicing's fee comes on top of the card fee.",
      source: {
        title: "Stripe priser (Sverige)",
        url: "https://stripe.com/se/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "DK",
      name: "Denmark",
      currency: "DKK",
      rates: [
        {
          id: "domestic",
          label: "Standard EEA cards",
          percent: 1.5,
          fixed: 1.8,
        },
        {
          id: "domestic_premium",
          label: "Premium EEA cards",
          percent: 2.8,
          fixed: 1.8,
        },
        {
          id: "uk_cards",
          label: "UK cards",
          percent: 2.5,
          fixed: 1.8,
        },
        {
          id: "international",
          label: "International cards",
          percent: 3.15,
          fixed: 1.8,
        },
      ],
      origins: [],
      extras: [
        {
          id: "conversion",
          label: "Currency conversion (+2.0%)",
          percent: 2.0,
        },
        {
          id: "invoicing",
          label: "Stripe Invoicing Starter (+0.4%)",
          percent: 0.4,
          group: "invoicing",
        },
      ],
      note: "Standard pay-as-you-go rates in DKK; Stripe offers custom pricing for large volumes. Stripe Invoicing's fee comes on top of the card fee.",
      source: {
        title: "Stripe priser (Danmark)",
        url: "https://stripe.com/dk/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "NO",
      name: "Norway",
      currency: "NOK",
      rates: [
        {
          id: "domestic",
          label: "Norwegian and EEA cards",
          percent: 2.4,
          fixed: 2.0,
        },
        {
          id: "international",
          label: "International cards",
          percent: 3.25,
          fixed: 2.0,
        },
      ],
      origins: [],
      extras: [
        {
          id: "conversion",
          label: "Currency conversion (+2.0%)",
          percent: 2.0,
        },
        {
          id: "invoicing",
          label: "Stripe Invoicing Starter (+0.4%)",
          percent: 0.4,
          group: "invoicing",
        },
      ],
      note: "Standard pay-as-you-go rates in NOK; Stripe offers custom pricing for large volumes. Stripe Invoicing's fee comes on top of the card fee.",
      source: {
        title: "Stripe pricing (Norway)",
        url: "https://stripe.com/no/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "PL",
      name: "Poland",
      currency: "PLN",
      rates: [
        {
          id: "domestic",
          label: "Standard EEA cards",
          percent: 1.5,
          fixed: 1.0,
        },
        {
          id: "domestic_premium",
          label: "Premium EEA cards",
          percent: 1.9,
          fixed: 1.0,
        },
        {
          id: "uk_cards",
          label: "UK cards",
          percent: 2.5,
          fixed: 1.0,
        },
        {
          id: "international",
          label: "International cards",
          percent: 3.25,
          fixed: 1.0,
        },
      ],
      origins: [],
      extras: [
        {
          id: "conversion",
          label: "Currency conversion (+2.0%)",
          percent: 2.0,
        },
        {
          id: "invoicing",
          label: "Stripe Invoicing Starter (+0.4%)",
          percent: 0.4,
          group: "invoicing",
        },
      ],
      note: "Standard pay-as-you-go rates in PLN; Stripe offers custom pricing for large volumes. Stripe Invoicing's fee comes on top of the card fee.",
      source: {
        title: "Stripe pricing (Poland)",
        url: "https://stripe.com/pl/pricing",
        checked: "2026-11-29",
      },
    },
  ],
  square: [
    {
      code: "US",
      name: "United States",
      currency: "USD",
      rates: [
        {
          id: "invoice_free",
          label: "Invoice paid by card online (Free plan)",
          percent: 3.3,
          fixed: 0.3,
        },
        {
          id: "invoice_plus",
          label: "Invoice paid by card online (Plus or Premium plan)",
          percent: 2.9,
          fixed: 0.3,
        },
        {
          id: "present_free",
          label: "Card present (Free plan)",
          percent: 2.6,
          fixed: 0.15,
        },
        {
          id: "manual",
          label: "Keyed in or card on file",
          percent: 3.5,
          fixed: 0.15,
        },
        {
          id: "ach_free",
          label: "Invoice paid by bank (ACH), Free plan",
          percent: 1.0,
          fixed: 0,
          min: 1.0,
        },
        {
          id: "ach_plus",
          label: "Invoice paid by bank (ACH), Plus or Premium plan",
          percent: 1.0,
          fixed: 0,
          min: 1.0,
          cap: 10.0,
        },
      ],
      origins: [],
      extras: [
        {
          id: "international",
          label: "Card issued abroad (+1.5%)",
          percent: 1.5,
        },
      ],
      note: "Plus costs $49 and Premium $149 a month per location. Custom pricing above $250,000 a year.",
      source: {
        title: "Square pricing (US)",
        url: "https://squareup.com/us/en/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "UK",
      name: "United Kingdom",
      currency: "GBP",
      rates: [
        {
          id: "invoice",
          label: "Invoice paid by card",
          percent: 2.5,
          fixed: 0,
        },
        {
          id: "present",
          label: "Card present (in person)",
          percent: 1.75,
          fixed: 0,
        },
        {
          id: "online",
          label: "Online checkout or payment link",
          percent: 1.4,
          fixed: 0.25,
        },
        {
          id: "manual",
          label: "Keyed in or card on file",
          percent: 2.5,
          fixed: 0,
        },
      ],
      origins: [],
      extras: [
        {
          id: "international",
          label: "Card issued abroad (+1.5%)",
          percent: 1.5,
        },
      ],
      note: "Free plan rates; Plus from £29 a month. Custom rates above £200,000 a year. Online payments with non-UK cards cost 2.5% + 25p in total.",
      source: {
        title: "Square pricing (UK)",
        url: "https://squareup.com/gb/en/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "CA",
      name: "Canada",
      currency: "CAD",
      rates: [
        {
          id: "invoice",
          label: "Invoice paid by card online",
          percent: 2.8,
          fixed: 0.3,
        },
        {
          id: "present",
          label: "Card present (in person)",
          percent: 2.5,
          fixed: 0,
        },
        {
          id: "debit_present",
          label: "Debit card present",
          percent: 0.75,
          fixed: 0.07,
        },
        {
          id: "manual",
          label: "Keyed in or card on file",
          percent: 3.3,
          fixed: 0.15,
        },
      ],
      origins: [],
      extras: [
        {
          id: "international",
          label: "Card issued abroad (+1.5%)",
          percent: 1.5,
        },
      ],
      note: "Free plan rates, no monthly fee.",
      source: {
        title: "Square pricing (Canada)",
        url: "https://squareup.com/ca/en/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "AU",
      name: "Australia",
      currency: "AUD",
      rates: [
        {
          id: "invoice",
          label: "Invoice paid by card online",
          percent: 2.2,
          fixed: 0,
        },
        {
          id: "present",
          label: "Card present (in person)",
          percent: 1.6,
          fixed: 0,
        },
        {
          id: "manual",
          label: "Keyed in or card on file",
          percent: 2.2,
          fixed: 0,
        },
      ],
      origins: [],
      extras: [],
      note: "Free plan rates. In-person rate for sellers who joined on or after 30 May 2024 (1.9% for earlier sellers on some hardware).",
      source: {
        title: "Square pricing (Australia)",
        url: "https://squareup.com/au/en/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "IE",
      name: "Ireland",
      currency: "EUR",
      rates: [
        {
          id: "invoice",
          label: "Invoice paid by card",
          percent: 2.5,
          fixed: 0,
        },
        {
          id: "present",
          label: "Card present (in person)",
          percent: 1.75,
          fixed: 0,
        },
        {
          id: "online",
          label: "Online checkout or payment link",
          percent: 1.4,
          fixed: 0.25,
        },
        {
          id: "manual",
          label: "Keyed in",
          percent: 2.0,
          fixed: 0,
        },
        {
          id: "card_on_file",
          label: "Card on file",
          percent: 2.5,
          fixed: 0,
        },
      ],
      origins: [],
      extras: [
        {
          id: "international",
          label: "Card issued abroad (+1.5%)",
          percent: 1.5,
        },
      ],
      note: "Rates are plus VAT.",
      source: {
        title: "Square pricing (Ireland)",
        url: "https://squareup.com/ie/en/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "FR",
      name: "France",
      currency: "EUR",
      rates: [
        {
          id: "invoice",
          label: "Invoice paid by card",
          percent: 2.5,
          fixed: 0,
        },
        {
          id: "present",
          label: "Card present (in person)",
          percent: 1.65,
          fixed: 0,
        },
        {
          id: "online",
          label: "Online checkout or payment link",
          percent: 1.4,
          fixed: 0.25,
        },
        {
          id: "manual",
          label: "Keyed in",
          percent: 2.0,
          fixed: 0,
        },
        {
          id: "card_on_file",
          label: "Card on file",
          percent: 2.5,
          fixed: 0,
        },
      ],
      origins: [],
      extras: [
        {
          id: "international",
          label: "Card issued abroad (+1.5%)",
          percent: 1.5,
        },
      ],
      note: "Rates from Square's French page; in person and online are 'from' rates. Factures Square Plus is optional at €20 a month excl. VAT.",
      source: {
        title: "Square tarifs (France)",
        url: "https://squareup.com/fr/fr/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "ES",
      name: "Spain",
      currency: "EUR",
      rates: [
        {
          id: "invoice",
          label: "Invoice paid by card",
          percent: 2.5,
          fixed: 0,
        },
        {
          id: "present",
          label: "Card present (in person)",
          percent: 1.25,
          fixed: 0.05,
        },
        {
          id: "online",
          label: "Online checkout or payment link",
          percent: 1.4,
          fixed: 0.25,
        },
        {
          id: "manual",
          label: "Keyed in",
          percent: 2.0,
          fixed: 0,
        },
        {
          id: "card_on_file",
          label: "Card on file",
          percent: 2.5,
          fixed: 0,
        },
      ],
      origins: [],
      extras: [
        {
          id: "international",
          label: "Card issued abroad (+1.5%)",
          percent: 1.5,
        },
      ],
      note: "Rates from Square's Spanish page (it still shows an offer that ended in 2024, so check it).",
      source: {
        title: "Square precios (España)",
        url: "https://squareup.com/es/es/pricing",
        checked: "2026-11-29",
      },
    },
    {
      code: "JP",
      name: "Japan",
      currency: "JPY",
      rates: [
        {
          id: "invoice",
          label: "Invoice paid by card",
          percent: 3.25,
          fixed: 0,
        },
        {
          id: "present",
          label: "Card present (in person)",
          percent: 2.5,
          fixed: 0,
        },
        {
          id: "online",
          label: "Online checkout or payment link",
          percent: 3.6,
          fixed: 0,
        },
        {
          id: "manual",
          label: "Keyed in or card on file",
          percent: 3.75,
          fixed: 0,
        },
      ],
      origins: [],
      extras: [],
      note: "In-person rate for sellers under ¥30 million a year in card payments.",
      source: {
        title: "Square 料金 (Japan)",
        url: "https://squareup.com/jp/ja/pricing",
        checked: "2026-11-29",
      },
    },
  ],
};

/**
 * A local fee page (TL63–TL65 in another language): only the markets of that language's country,
 * with the market names, payment-type labels (by id) and notes written in that language. The
 * numbers and sources stay the ones above.
 */
export interface FeeLocal {
  markets: string[];
  names?: Record<string, string>;
  labels?: Record<string, string>;
  notes?: Record<string, string>;
}

export const FEE_LOCAL: Partial<Record<Locale, Partial<Record<FeeProvider, FeeLocal>>>> = {
  de: {
    paypal: {
      markets: ["DE"],
      labels: {
        checkout: "PayPal Checkout",
        goods_services: "Geld für Waren und Dienstleistungen empfangen",
        other_commercial: "Andere gewerbliche Zahlungen",
        domestic: "Deutschland oder EWR",
        UK: "Vereinigtes Königreich",
        all_other_markets: "Andere Länder",
      },
      notes: {
        DE: "Standardgebühren für ein deutsches PayPal-Konto. Die Festgebühr gilt für Zahlungen in Euro; in anderen Währungen ist sie anders, und für die Umrechnung kommt ein Aufschlag von rund 3 % hinzu. Die deutsche Gebührenseite nennt keinen eigenen Satz für Rechnungen, daher gilt der gewerbliche Satz.",
      },
    },
    stripe: {
      markets: ["EEA"],
      names: { EEA: "Deutschland und EWR" },
      labels: {
        domestic: "Standard-Karten aus dem EWR",
        domestic_premium: "Premium-Karten aus dem EWR",
        uk_cards: "Karten aus dem Vereinigten Königreich",
        international: "Internationale Karten",
        conversion: "Währungsumrechnung (+2 %)",
        invoicing: "Stripe Invoicing Starter (+0,4 %)",
        invoicing_plus: "Stripe Invoicing Plus (+0,5 %)",
      },
      notes: {
        EEA: "Standardpreise ohne Vertrag; für große Volumen bietet Stripe individuelle Preise an. Die Stripe-Invoicing-Gebühr kommt zur Kartengebühr hinzu. Die gleichen Sätze stehen auf Stripes deutscher, irischer, französischer und niederländischer Preisseite.",
      },
    },
  },
  fr: {
    paypal: {
      markets: ["FR"],
      labels: {
        other_commercial: "Paiement commercial (biens et services)",
        guest_card: "Paiement par carte d'un payeur sans compte PayPal",
        domestic: "France ou EEE",
        UK: "Royaume-Uni",
        all_other_markets: "Autres pays",
      },
      notes: {
        FR: "Tarifs standard d'un compte PayPal français. Les frais fixes indiqués valent pour les paiements reçus en euros ; ils diffèrent dans les autres devises, et la conversion ajoute une marge d'environ 3 à 4 %. La page française de PayPal ne donne pas de tarif propre aux factures : le tarif commercial s'applique.",
      },
    },
    stripe: {
      markets: ["EEA"],
      names: { EEA: "France et EEE" },
      labels: {
        domestic: "Cartes standard de l'EEE",
        domestic_premium: "Cartes premium de l'EEE",
        uk_cards: "Cartes britanniques",
        international: "Cartes internationales",
        conversion: "Conversion de devise (+2 %)",
        invoicing: "Stripe Invoicing Starter (+0,4 %)",
        invoicing_plus: "Stripe Invoicing Plus (+0,5 %)",
      },
      notes: {
        EEA: "Tarifs standard sans contrat ; Stripe propose des tarifs personnalisés pour les gros volumes. Les frais Stripe Invoicing s'ajoutent aux frais de carte. Les mêmes taux figurent sur les pages tarifaires de Stripe pour la France, l'Irlande, l'Allemagne et les Pays-Bas.",
      },
    },
    square: {
      markets: ["FR"],
      labels: {
        invoice: "Facture payée par carte",
        present: "Carte présente (en personne)",
        online: "Paiement en ligne ou lien de paiement",
        manual: "Saisie manuelle",
        card_on_file: "Carte enregistrée",
        international: "Carte émise hors de France (+1,5 %)",
      },
      notes: {
        FR: "Taux de la page tarifaire française de Square ; en personne et en ligne sont des taux « à partir de ». Factures Square Plus est en option à 20 € HT par mois.",
      },
    },
  },
  es: {
    paypal: {
      markets: ["ES"],
      labels: {
        other_commercial: "Pago comercial (bienes y servicios)",
        guest_card: "Pago con tarjeta de alguien sin cuenta PayPal",
        domestic: "España o EEE",
        UK: "Reino Unido",
        all_other_markets: "Resto de países",
      },
      notes: {
        ES: "Tarifas estándar de una cuenta PayPal española. La tarifa fija indicada vale para pagos recibidos en euros; cambia en otras divisas, y la conversión añade un margen de un 3 a 4 %. La tabla de PayPal para España no tiene una tarifa propia para facturas, así que se aplica la tarifa comercial.",
      },
    },
    stripe: {
      markets: ["EEA"],
      names: { EEA: "España y EEE" },
      labels: {
        domestic: "Tarjetas estándar del EEE",
        domestic_premium: "Tarjetas premium del EEE",
        uk_cards: "Tarjetas del Reino Unido",
        international: "Tarjetas internacionales",
        conversion: "Conversión de divisa (+2 %)",
        invoicing: "Stripe Invoicing Starter (+0,4 %)",
        invoicing_plus: "Stripe Invoicing Plus (+0,5 %)",
      },
      notes: {
        EEA: "Tarifas estándar sin contrato; Stripe ofrece precios personalizados para volúmenes grandes. La comisión de Stripe Invoicing se suma a la de la tarjeta. Las mismas tarifas aparecen en las páginas de precios de Stripe para España, Irlanda, Alemania, Francia y Países Bajos.",
      },
    },
    square: {
      markets: ["ES"],
      labels: {
        invoice: "Factura pagada con tarjeta",
        present: "Tarjeta presente (en persona)",
        online: "Pago online o enlace de pago",
        manual: "Introducida a mano",
        card_on_file: "Tarjeta guardada",
        international: "Tarjeta emitida fuera de España (+1,5 %)",
      },
      notes: {
        ES: "Tarifas de la página española de Square; en persona y online son tarifas «desde». Comprueba la tarifa que tienes en tu panel de Square antes de fijar precios.",
      },
    },
  },
  nl: {
    paypal: {
      markets: ["NL"],
      labels: {
        other_commercial: "Zakelijke betaling (goederen en diensten)",
        guest_card: "Kaartbetaling van iemand zonder PayPal-rekening",
        domestic: "Nederland of EER",
        UK: "Verenigd Koninkrijk",
        all_other_markets: "Overige landen",
      },
      notes: {
        NL: "Standaardtarieven voor een Nederlandse PayPal-rekening. De vaste kosten gelden voor betalingen in euro; in andere valuta zijn ze anders, en bij omrekening komt er een opslag van zo'n 3 à 4% bij. De Nederlandse tarieventabel van PayPal noemt geen apart tarief voor facturen, dus geldt het zakelijke tarief.",
      },
    },
    stripe: {
      markets: ["EEA"],
      names: { EEA: "Nederland en EER" },
      labels: {
        domestic: "Standaardkaarten uit de EER",
        domestic_premium: "Premiumkaarten uit de EER",
        uk_cards: "Kaarten uit het Verenigd Koninkrijk",
        international: "Internationale kaarten",
        conversion: "Valuta-omrekening (+2%)",
        invoicing: "Stripe Invoicing Starter (+0,4%)",
        invoicing_plus: "Stripe Invoicing Plus (+0,5%)",
      },
      notes: {
        EEA: "Standaardtarieven zonder contract; voor grote volumes biedt Stripe tarieven op maat. De kosten van Stripe Invoicing komen bovenop de kaartkosten. Dezelfde tarieven staan op de prijspagina's van Stripe voor Nederland, Ierland, Duitsland en Frankrijk.",
      },
    },
  },
  sv: {
    paypal: {
      markets: ["SE"],
      labels: {
        other_commercial: "Kommersiell betalning (varor och tjänster)",
        guest_card: "Kortbetalning från någon utan PayPal-konto",
        domestic: "Sverige eller EES",
        UK: "Storbritannien",
        all_other_markets: "Övriga länder",
      },
      notes: {
        SE: "Standardavgifter för ett svenskt PayPal-konto. Den fasta avgiften gäller betalningar i svenska kronor; i andra valutor är den en annan, och vid valutaväxling tillkommer ett påslag på växelkursen. PayPals svenska avgiftstabell har ingen egen avgift för fakturor, så den kommersiella avgiften gäller.",
      },
    },
    stripe: {
      markets: ["SE"],
      labels: {
        domestic: "Standardkort från EES",
        domestic_premium: "Premiumkort från EES",
        uk_cards: "Brittiska kort",
        international: "Internationella kort",
        conversion: "Valutaväxling (+2 %)",
        invoicing: "Stripe Invoicing Starter (+0,4 %)",
      },
      notes: {
        SE: "Standardpriser utan avtal, i svenska kronor; för stora volymer erbjuder Stripe anpassade priser. Avgiften för Stripe Invoicing läggs ovanpå kortavgiften.",
      },
    },
  },
  da: {
    paypal: {
      markets: ["DK"],
      labels: {
        other_commercial: "Erhvervsbetaling (varer og tjenesteydelser)",
        guest_card: "Kortbetaling fra en uden PayPal-konto",
        domestic: "Danmark eller EØS",
        UK: "Storbritannien",
        all_other_markets: "Øvrige lande",
      },
      notes: {
        DK: "Standardgebyrer for en dansk PayPal-konto. Det faste gebyr gælder betalinger i danske kroner; i andre valutaer er det et andet, og ved valutaomregning kommer der et tillæg på vekselkursen. PayPals danske gebyrtabel har ikke et særskilt gebyr for fakturaer, så erhvervsgebyret gælder.",
      },
    },
    stripe: {
      markets: ["DK"],
      labels: {
        domestic: "Standardkort fra EØS",
        domestic_premium: "Premiumkort fra EØS",
        uk_cards: "Britiske kort",
        international: "Internationale kort",
        conversion: "Valutaomregning (+2 %)",
        invoicing: "Stripe Invoicing Starter (+0,4 %)",
      },
      notes: {
        DK: "Standardpriser uden aftale, i danske kroner; ved store volumener tilbyder Stripe individuelle priser. Gebyret for Stripe Invoicing lægges oven i kortgebyret.",
      },
    },
  },
  nb: {
    paypal: {
      markets: ["NO"],
      labels: {
        other_commercial: "Kommersiell betaling (varer og tjenester)",
        guest_card: "Kortbetaling fra en uten PayPal-konto",
        domestic: "Norge eller EØS",
        UK: "Storbritannia",
        all_other_markets: "Andre land",
      },
      notes: {
        NO: "Standardgebyrer for en norsk PayPal-konto. Det faste gebyret gjelder betalinger i norske kroner; i andre valutaer er det et annet, og ved valutaveksling kommer et påslag på vekslingskursen. PayPals norske gebyrtabell har ikke et eget gebyr for fakturaer, så det kommersielle gebyret gjelder.",
      },
    },
    stripe: {
      markets: ["NO"],
      labels: {
        domestic: "Norske kort og kort fra EØS",
        international: "Internasjonale kort",
        conversion: "Valutaveksling (+2 %)",
        invoicing: "Stripe Invoicing Starter (+0,4 %)",
      },
      notes: {
        NO: "Standardpriser uten avtale, i norske kroner; for store volumer tilbyr Stripe egne priser. Gebyret for Stripe Invoicing kommer i tillegg til kortgebyret.",
      },
    },
  },
  it: {
    paypal: {
      markets: ["IT"],
      labels: {
        other_commercial: "Pagamento commerciale (beni e servizi)",
        guest_card: "Pagamento con carta di chi non ha un conto PayPal",
        domestic: "Italia o SEE",
        UK: "Regno Unito",
        all_other_markets: "Altri paesi",
      },
      notes: {
        IT: "Tariffe standard di un conto PayPal italiano. La tariffa fissa indicata vale per i pagamenti ricevuti in euro; in altre valute è diversa, e la conversione aggiunge un margine sul cambio. La tabella italiana di PayPal non ha una tariffa propria per le fatture, quindi vale quella commerciale.",
      },
    },
    stripe: {
      markets: ["EEA"],
      names: { EEA: "Italia e SEE" },
      labels: {
        domestic: "Carte standard del SEE",
        domestic_premium: "Carte premium del SEE",
        uk_cards: "Carte del Regno Unito",
        international: "Carte internazionali",
        conversion: "Conversione di valuta (+2%)",
        invoicing: "Stripe Invoicing Starter (+0,4%)",
        invoicing_plus: "Stripe Invoicing Plus (+0,5%)",
      },
      notes: {
        EEA: "Tariffe standard senza contratto; per volumi elevati Stripe offre prezzi personalizzati. La commissione di Stripe Invoicing si aggiunge a quella della carta. Le stesse tariffe compaiono sulle pagine dei prezzi di Stripe per Italia, Irlanda, Germania, Francia e Paesi Bassi.",
      },
    },
  },
  pt: {
    paypal: {
      markets: ["PT"],
      labels: {
        other_commercial: "Pagamento comercial (bens e serviços)",
        guest_card: "Pagamento com cartão de quem não tem conta PayPal",
        domestic: "Portugal ou EEE",
        UK: "Reino Unido",
        all_other_markets: "Outros países",
      },
      notes: {
        PT: "Tarifas padrão de uma conta PayPal portuguesa. A comissão fixa indicada aplica-se a pagamentos recebidos em euros; noutras moedas é diferente, e a conversão acrescenta uma margem no câmbio. A tabela portuguesa do PayPal não tem uma tarifa própria para faturas, por isso aplica-se a tarifa comercial.",
      },
    },
    stripe: {
      markets: ["EEA"],
      names: { EEA: "Portugal e EEE" },
      labels: {
        domestic: "Cartões padrão do EEE",
        domestic_premium: "Cartões premium do EEE",
        uk_cards: "Cartões do Reino Unido",
        international: "Cartões internacionais",
        conversion: "Conversão de moeda (+2%)",
        invoicing: "Stripe Invoicing Starter (+0,4%)",
        invoicing_plus: "Stripe Invoicing Plus (+0,5%)",
      },
      notes: {
        EEA: "Tarifas padrão sem contrato; para volumes elevados a Stripe oferece preços personalizados. A comissão do Stripe Invoicing soma-se à do cartão. As mesmas tarifas aparecem nas páginas de preços da Stripe para Portugal, Irlanda, Alemanha, França e Países Baixos.",
      },
    },
  },
  pl: {
    paypal: {
      markets: ["PL"],
      labels: {
        other_commercial: "Płatność handlowa (towary i usługi)",
        guest_card: "Płatność kartą od osoby bez konta PayPal",
        domestic: "Polska lub EOG",
        UK: "Wielka Brytania",
        all_other_markets: "Pozostałe kraje",
      },
      notes: {
        PL: "Standardowe stawki dla polskiego konta PayPal. Podana opłata stała dotyczy płatności w złotych; w innych walutach jest inna, a przy przewalutowaniu dochodzi marża na kursie. Polska tabela opłat PayPal nie ma osobnej stawki za faktury, więc obowiązuje stawka handlowa.",
      },
    },
    stripe: {
      markets: ["PL"],
      labels: {
        domestic: "Standardowe karty z EOG",
        domestic_premium: "Karty premium z EOG",
        uk_cards: "Karty z Wielkiej Brytanii",
        international: "Karty międzynarodowe",
        conversion: "Przewalutowanie (+2%)",
        invoicing: "Stripe Invoicing Starter (+0,4%)",
      },
      notes: {
        PL: "Standardowe stawki bez umowy, w złotych; przy dużych obrotach Stripe oferuje indywidualne ceny. Opłata za Stripe Invoicing dochodzi do opłaty za kartę.",
      },
    },
  },
};
