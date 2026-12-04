"use client";

import { useId, useState } from "react";
import { InvoicePaper, PaperLabel } from "@/components/ui/invoice";
import type { ExtraUi } from "@/lib/i18n/pages/tools/extra-ui-en";
import { FEES, type FeeLocal, type FeeProvider } from "@/lib/tools/fees";
import { feeWith, grossUpWith } from "@/lib/tools/finance";
import {
  type CalcLocale,
  GeneratorLink,
  NumField,
  Result,
  Segmented,
  SelectField,
  amount,
  fill,
  money,
  pct,
  prefill,
  startValue,
} from "../kit";

const NAMES: Record<FeeProvider, string> = { paypal: "PayPal", stripe: "Stripe", square: "Square" };

/**
 * The payment fee calculators (TL63–TL65): a company's standard fee for one payment in a market,
 * what arrives, and the reverse (how much to invoice to receive an amount). Rates and their
 * sources are in lib/tools/fees.ts; the math (minimum, cap, gross-up) in lib/tools/finance.ts.
 */
export function FeeCalculator({
  provider,
  l,
  t,
  local,
}: {
  provider: FeeProvider;
  l: CalcLocale;
  t: ExtraUi;
  /** A local page: its markets and translated labels (lib/tools/fees.ts FEE_LOCAL). */
  local?: FeeLocal;
}) {
  const f = t.fees;
  const name = NAMES[provider];
  const markets = local
    ? FEES[provider].filter((x) => local.markets.includes(x.code))
    : FEES[provider];
  const lab = (id: string, fallback: string) => local?.labels?.[id] ?? fallback;
  const [code, setCode] = useState(markets[0]!.code);
  const market = markets.find((m) => m.code === code) ?? markets[0]!;
  const [rateId, setRateId] = useState(market.rates[0]!.id);
  const [originId, setOriginId] = useState(market.origins[0]?.id ?? "");
  const [extras, setExtras] = useState<string[]>([]);
  const [mode, setMode] = useState<"charge" | "receive">("charge");
  const [value, setValue] = useState(() => startValue(1000, l.intl));
  const boxId = useId();

  const rate = market.rates.find((r) => r.id === rateId) ?? market.rates[0]!;
  const origin = market.origins.find((o) => o.id === originId);
  const chosen = market.extras.filter((e) => extras.includes(e.id));
  const percent = rate.percent + (origin?.percent ?? 0) + chosen.reduce((s, e) => s + e.percent, 0);
  const rule = { percent, fixed: rate.fixed, min: rate.min, cap: rate.cap };
  const a = amount(value, l.intl);
  const charge = mode === "charge" ? a : (grossUpWith(a, rule)?.gross ?? 0);
  const r = feeWith(charge, rule);
  const digits = market.currency === "JPY" ? 0 : 2;
  const m = (n: number) => money(n, market.currency, l.intl, digits);
  const fixedText = rate.fixed > 0 ? ` + ${m(rate.fixed)}` : "";
  const limits = [
    rate.min !== undefined ? fill(f.min, { amount: m(rate.min) }) : "",
    rate.cap !== undefined ? fill(f.max, { amount: m(rate.cap) }) : "",
  ]
    .filter(Boolean)
    .join(", ");

  const pickMarket = (c: string) => {
    const next = markets.find((x) => x.code === c)!;
    setCode(c);
    setRateId(next.rates[0]!.id);
    setOriginId(next.origins[0]?.id ?? "");
    setExtras([]);
  };

  return (
    <InvoicePaper highlight edge="perforated" className="p-6 sm:p-8">
      <PaperLabel>{fill(f.label, { name })}</PaperLabel>
      <Segmented
        label={t.common.whatDoYouKnow}
        value={mode}
        onChange={setMode}
        options={[
          ["charge", f.charge],
          ["receive", f.receive],
        ]}
      />
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {markets.length > 1 && (
          <SelectField
            label={fill(f.country, { name })}
            value={code}
            onChange={pickMarket}
            options={markets.map(
              (x) => [x.code, `${local?.names?.[x.code] ?? x.name} (${x.currency})`] as const,
            )}
          />
        )}
        <NumField
          label={fill(mode === "charge" ? f.amountCharge : f.amountWant, { code: market.currency })}
          value={value}
          onChange={setValue}
        />
        <SelectField
          label={f.type}
          value={rate.id}
          onChange={setRateId}
          options={market.rates.map((x) => [x.id, lab(x.id, x.label)] as const)}
        />
        {market.origins.length > 0 && (
          <SelectField
            label={f.origin}
            value={origin?.id ?? ""}
            onChange={setOriginId}
            options={market.origins.map(
              (o) =>
                [
                  o.id,
                  o.percent
                    ? `${lab(o.id, o.label)} (+${pct(o.percent, l.intl)})`
                    : lab(o.id, o.label),
                ] as const,
            )}
          />
        )}
      </div>
      {market.extras.length > 0 && (
        <fieldset className="mt-5">
          <legend className="text-small text-ink font-bold">{f.also}</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {market.extras.map((e) => (
              <label
                key={e.id}
                htmlFor={`${boxId}-${e.id}`}
                className="text-small text-ink flex items-center gap-2.5"
              >
                <input
                  id={`${boxId}-${e.id}`}
                  type="checkbox"
                  className="accent-brand-600 size-4"
                  checked={extras.includes(e.id)}
                  onChange={(ev) =>
                    setExtras((xs) => {
                      const rest = xs.filter((x) => x !== e.id);
                      if (!ev.target.checked) return rest;
                      // One choice per group (Stripe Invoicing Starter or Plus).
                      const same = market.extras
                        .filter((o) => e.group && o.group === e.group)
                        .map((o) => o.id);
                      return [...rest.filter((x) => !same.includes(x)), e.id];
                    })
                  }
                />
                {lab(e.id, e.label)}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="mt-6">
        <Result
          rows={[
            { label: mode === "charge" ? f.youCharge : f.invoiceThis, value: m(charge) },
            {
              label: fill(f.feeRow, {
                name,
                pct: `${pct(percent, l.intl)}${fixedText}${limits ? `, ${limits}` : ""}`,
              }),
              value: `− ${m(r.fee)}`,
            },
          ]}
          total={{ label: f.youReceive, value: m(r.net) }}
          note={
            <>
              {local?.notes?.[market.code] ?? market.note}{" "}
              <a
                href={market.source.url}
                rel="noopener"
                className="text-brand-700 font-medium underline underline-offset-2"
              >
                {market.source.title}
              </a>
              , {fill(f.checked, { date: market.source.checked })}.
            </>
          }
        />
      </div>
      <GeneratorLink
        text={t.common.putOnInvoice}
        href={prefill(
          { ...l, currency: market.currency },
          { item: t.common.services, qty: 1, price: charge, from: `${provider}_fee` },
        )}
      />
    </InvoicePaper>
  );
}
