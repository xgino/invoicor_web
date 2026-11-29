"use client";

import { useState } from "react";
import { InvoicePaper, PaperLabel } from "@/components/ui/invoice";
import {
  deposit,
  discount,
  fromMargin,
  fromMarkup,
  fromPrice,
  retainage,
  salesTax,
} from "@/lib/tools/finance";
import {
  type CalcLocale,
  CurrencySelect,
  GeneratorLink,
  NumField,
  Result,
  Segmented,
  TextField,
  amount,
  fill,
  money,
  pct,
  prefill,
  startValue,
} from "../kit";
import type { ExtraUi } from "@/lib/i18n/pages/tools/extra-ui-en";

/**
 * The pricing calculators (TL9–TL14): discount, markup, margin, deposit, retainage and US sales
 * tax. The math is in lib/tools/finance.ts (unit-tested); the page text in content/tools.json.
 */

function Paper({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <InvoicePaper highlight edge="perforated" className="p-6 sm:p-8">
      <PaperLabel>{label}</PaperLabel>
      {children}
    </InvoicePaper>
  );
}

const Grid = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-5 grid gap-4 sm:grid-cols-2">{children}</div>
);

// ── TL9 Discount ──────────────────────────────────────────────────────────────

export function DiscountCalculator({ l, t }: { l: CalcLocale; t: ExtraUi }) {
  const d = t.discount;
  const n = (v: string) => amount(v, l.intl);
  const [price, setPrice] = useState(() => startValue(1200, l.intl));
  const [mode, setMode] = useState<"percent" | "amount">("percent");
  const [value, setValue] = useState("10");
  const [tax, setTax] = useState("0");
  const [currency, setCurrency] = useState(l.currency);
  const p = n(price);
  const r = discount(p, mode, n(value), n(tax));
  // The same discount taken off the tax-inclusive total instead (for comparison).
  const gross = p * (1 + n(tax) / 100);
  const m = (x: number) => money(x, currency, l.intl);
  const label =
    mode === "percent" ? fill(d.discountRow, { pct: pct(n(value), l.intl) }) : d.discount;
  const left = m(Math.max(0, mode === "percent" ? gross * (1 - n(value) / 100) : gross - n(value)));
  return (
    <Paper label={d.label}>
      <Segmented
        label={d.as}
        value={mode}
        onChange={setMode}
        options={[
          ["percent", t.common.percentage],
          ["amount", t.common.fixedAmount],
        ]}
      />
      <Grid>
        <NumField label={d.price} value={price} onChange={setPrice} />
        <CurrencySelect value={currency} onChange={setCurrency} label={l.currencyLabel} />
        <NumField
          label={mode === "percent" ? d.discount : d.discountAmount}
          value={value}
          onChange={setValue}
          suffix={mode === "percent" ? "%" : undefined}
        />
        <NumField label={d.taxRate} value={tax} onChange={setTax} suffix="%" />
      </Grid>
      <div className="mt-6">
        <Result
          rows={[
            { label: d.priceRow, value: m(p) },
            { label, value: `− ${m(r.off)}` },
            { label: d.subtotal, value: m(r.subtotal) },
            { label: fill(d.taxRow, { pct: pct(n(tax), l.intl) }), value: m(r.tax) },
          ]}
          total={{ label: t.common.total, value: m(r.total) }}
          note={
            n(tax) > 0
              ? fill(mode === "percent" ? d.notePercent : d.noteAmount, { amount: left })
              : undefined
          }
        />
      </div>
      <GeneratorLink
        text={t.common.putOnInvoice}
        href={prefill(
          { ...l, currency },
          {
            item:
              mode === "percent"
                ? fill(d.itemPercent, { pct: pct(n(value), l.intl) })
                : fill(d.itemAmount, { amount: m(r.off) }),
            qty: 1,
            price: r.subtotal,
            tax: n(tax),
            from: "discount",
          },
        )}
      />
    </Paper>
  );
}

// ── TL10 Markup ───────────────────────────────────────────────────────────────

export function MarkupCalculator({ l, t }: { l: CalcLocale; t: ExtraUi }) {
  const c0 = t.common;
  const n = (v: string) => amount(v, l.intl);
  const [mode, setMode] = useState<"markup" | "price">("markup");
  const [cost, setCost] = useState("80");
  const [markup, setMarkup] = useState("25");
  const [price, setPrice] = useState("100");
  const [currency, setCurrency] = useState(l.currency);
  const m = (x: number) => money(x, currency, l.intl);
  const c = n(cost);
  const a = mode === "markup" ? fromMarkup(c, n(markup)) : null;
  const b = mode === "price" ? fromPrice(c, n(price)) : null;
  const finalPrice = a ? a.price : n(price);
  return (
    <Paper label={t.markup.label}>
      <Segmented
        label={c0.whatDoYouKnow}
        value={mode}
        onChange={setMode}
        options={[
          ["markup", t.markup.costAndMarkup],
          ["price", t.markup.costAndPrice],
        ]}
      />
      <Grid>
        <NumField label={c0.cost} value={cost} onChange={setCost} />
        <CurrencySelect value={currency} onChange={setCurrency} label={l.currencyLabel} />
        {mode === "markup" ? (
          <NumField label={t.markup.markup} value={markup} onChange={setMarkup} suffix="%" />
        ) : (
          <NumField label={c0.sellingPrice} value={price} onChange={setPrice} />
        )}
      </Grid>
      <div className="mt-6">
        {a && (
          <Result
            rows={[
              { label: c0.cost, value: m(c) },
              {
                label: fill(t.markup.markupRow, { pct: pct(n(markup), l.intl) }),
                value: m(a.profit),
              },
              { label: c0.marginOnPrice, value: pct(a.marginPct, l.intl) },
            ]}
            total={{ label: c0.sellingPrice, value: m(a.price) }}
          />
        )}
        {b && (
          <Result
            rows={[
              { label: c0.profit, value: m(b.profit) },
              { label: c0.marginOnPrice, value: pct(b.marginPct, l.intl) },
            ]}
            total={{ label: c0.markupOnCost, value: pct(b.markupPct, l.intl) }}
          />
        )}
      </div>
      <GeneratorLink
        text={c0.putOnInvoice}
        href={prefill(
          { ...l, currency },
          { item: t.markup.item, qty: 1, price: finalPrice, from: "markup" },
        )}
      />
    </Paper>
  );
}

// ── TL11 Margin ───────────────────────────────────────────────────────────────

export function MarginCalculator({ l, t }: { l: CalcLocale; t: ExtraUi }) {
  const c0 = t.common;
  const g = t.margin;
  const n = (v: string) => amount(v, l.intl);
  const [mode, setMode] = useState<"price" | "target">("price");
  const [cost, setCost] = useState("650");
  const [price, setPrice] = useState(() => startValue(1000, l.intl));
  const [target, setTarget] = useState("35");
  const [currency, setCurrency] = useState(l.currency);
  const m = (x: number) => money(x, currency, l.intl);
  const c = n(cost);
  const a = mode === "price" ? fromPrice(c, n(price)) : null;
  const b = mode === "target" ? fromMargin(c, n(target)) : null;
  const finalPrice = a ? n(price) : (b?.price ?? 0);
  return (
    <Paper label={g.label}>
      <Segmented
        label={c0.whatDoYouKnow}
        value={mode}
        onChange={setMode}
        options={[
          ["price", g.priceAndCost],
          ["target", g.costAndTarget],
        ]}
      />
      <Grid>
        <NumField label={c0.cost} value={cost} onChange={setCost} />
        <CurrencySelect value={currency} onChange={setCurrency} label={l.currencyLabel} />
        {mode === "price" ? (
          <NumField label={c0.sellingPrice} value={price} onChange={setPrice} />
        ) : (
          <NumField label={g.target} value={target} onChange={setTarget} suffix="%" />
        )}
      </Grid>
      <div className="mt-6">
        {a && (
          <Result
            rows={[
              { label: c0.profit, value: m(a.profit) },
              { label: c0.markupOnCost, value: pct(a.markupPct, l.intl) },
            ]}
            total={{ label: g.margin, value: pct(a.marginPct, l.intl) }}
          />
        )}
        {mode === "target" &&
          (b ? (
            <Result
              rows={[
                { label: c0.profit, value: m(b.profit) },
                { label: c0.markupOnCost, value: pct(b.markupPct, l.intl) },
              ]}
              total={{ label: g.priceToCharge, value: m(b.price) }}
            />
          ) : (
            <p className="text-small text-danger font-medium" role="alert">
              {g.over100}
            </p>
          ))}
      </div>
      <GeneratorLink
        text={c0.putOnInvoice}
        href={prefill(
          { ...l, currency },
          { item: c0.services, qty: 1, price: finalPrice, from: "margin" },
        )}
      />
    </Paper>
  );
}

// ── TL12 Deposit ──────────────────────────────────────────────────────────────

export function DepositCalculator({ l, t }: { l: CalcLocale; t: ExtraUi }) {
  const d = t.deposit;
  const n = (v: string) => amount(v, l.intl);
  const [job, setJob] = useState(d.jobDefault);
  const [total, setTotal] = useState(() => startValue(4800, l.intl));
  const [mode, setMode] = useState<"percent" | "amount">("percent");
  const [value, setValue] = useState("30");
  const [currency, setCurrency] = useState(l.currency);
  const m = (x: number) => money(x, currency, l.intl);
  const sum = n(total);
  const r = deposit(sum, mode, n(value));
  const what = job.trim() || d.jobFallback;
  return (
    <Paper label={d.label}>
      <Segmented
        label={d.as}
        value={mode}
        onChange={setMode}
        options={[
          ["percent", t.common.percentage],
          ["amount", t.common.fixedAmount],
        ]}
      />
      <Grid>
        <TextField label={d.job} value={job} onChange={setJob} maxLength={80} />
        <CurrencySelect value={currency} onChange={setCurrency} label={l.currencyLabel} />
        <NumField label={d.jobTotal} value={total} onChange={setTotal} />
        <NumField
          label={mode === "percent" ? d.deposit : d.depositAmount}
          value={value}
          onChange={setValue}
          suffix={mode === "percent" ? "%" : undefined}
        />
      </Grid>
      <div className="mt-6">
        <Result
          rows={[
            { label: d.jobTotal, value: m(sum) },
            { label: fill(d.depositRow, { pct: pct(r.percent, l.intl) }), value: m(r.deposit) },
          ]}
          total={{ label: d.balance, value: m(r.balance) }}
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <GeneratorLink
          text={(l.noVatBeforeDelivery && d.proformaButton) || d.depositInvoice}
          href={prefill(
            { ...l, currency },
            {
              item: fill(d.depositItem, { pct: pct(r.percent, l.intl), what }),
              qty: 1,
              price: r.deposit,
              from: "deposit",
              ...(l.noVatBeforeDelivery ? { doc: "proforma", tax: 0 } : {}),
            },
          )}
        />
        <GeneratorLink
          text={d.finalInvoice}
          href={prefill(
            { ...l, currency },
            l.noVatBeforeDelivery && d.finalFullItem
              ? {
                  item: fill(d.finalFullItem, { what }),
                  qty: 1,
                  price: sum,
                  from: "deposit_final",
                  note: d.finalNote ? fill(d.finalNote, { deposit: m(r.deposit) }) : undefined,
                }
              : {
                  item: fill(d.finalItem, { what, total: m(sum), deposit: m(r.deposit) }),
                  qty: 1,
                  price: r.balance,
                  from: "deposit_final",
                },
          )}
        />
      </div>
    </Paper>
  );
}

// ── TL13 Retainage ────────────────────────────────────────────────────────────

export function RetainageCalculator({ l }: { l: CalcLocale }) {
  const [contract, setContract] = useState("200,000");
  const [complete, setComplete] = useState("40");
  const [ret, setRet] = useState("10");
  const [previous, setPrevious] = useState("45,000");
  const m = (n: number) => money(n, "USD", l.intl);
  const r = retainage(amount(contract), amount(complete), amount(ret), amount(previous));
  return (
    <Paper label="Retainage calculator">
      <Grid>
        <NumField label="Contract sum" value={contract} onChange={setContract} prefix="$" />
        <NumField
          label="Work complete to date"
          value={complete}
          onChange={setComplete}
          suffix="%"
        />
        <NumField label="Retainage" value={ret} onChange={setRet} suffix="%" />
        <NumField
          label="Previously billed (less retainage)"
          value={previous}
          onChange={setPrevious}
          prefix="$"
        />
      </Grid>
      <div className="mt-6">
        <Result
          rows={[
            { label: "Completed to date", value: m(r.completed) },
            { label: `Retainage held (${pct(amount(ret), l.intl)})`, value: `− ${m(r.held)}` },
            { label: "Earned less retainage", value: m(r.earned) },
            { label: "Less previous billings", value: `− ${m(amount(previous))}` },
          ]}
          total={{ label: "Current payment due", value: m(r.due) }}
          note={`Balance to finish: ${m(r.remaining)}. Retainage held so far is released when the work is accepted, usually on a final invoice.`}
        />
      </div>
      <GeneratorLink
        text="Put on an invoice"
        href={prefill(
          { ...l, currency: "USD" },
          {
            item: `Progress billing: ${pct(amount(complete), l.intl)} complete, less ${pct(amount(ret), l.intl)} retainage and previous billings`,
            qty: 1,
            price: Math.max(0, r.due),
            from: "retainage",
          },
        )}
      />
    </Paper>
  );
}

// ── TL14 Sales tax ────────────────────────────────────────────────────────────

export function SalesTaxCalculator({ l }: { l: CalcLocale }) {
  const [mode, setMode] = useState<"add" | "remove">("add");
  const [value, setValue] = useState("250");
  const [rate, setRate] = useState("8.25");
  const m = (n: number) => money(n, "USD", l.intl);
  const r = salesTax(amount(value), amount(rate), mode);
  return (
    <Paper label="Sales tax calculator">
      <Segmented
        label="Mode"
        value={mode}
        onChange={setMode}
        options={[
          ["add", "Add sales tax"],
          ["remove", "Take it out of a total"],
        ]}
      />
      <Grid>
        <NumField
          label={mode === "add" ? "Price before tax" : "Total with tax"}
          value={value}
          onChange={setValue}
          prefix="$"
        />
        <NumField
          label="Combined rate (state + local)"
          value={rate}
          onChange={setRate}
          suffix="%"
          hint="Your state rate plus any county and city rates where the sale takes place."
        />
      </Grid>
      <div className="mt-6">
        <Result
          rows={[
            { label: "Price before tax", value: m(r.net) },
            { label: `Sales tax (${pct(amount(rate), l.intl)})`, value: m(r.tax) },
          ]}
          total={{ label: "Total", value: m(r.total) }}
        />
      </div>
      <GeneratorLink
        text="Put on an invoice"
        href={prefill(
          { ...l, currency: "USD" },
          { item: "Products", qty: 1, price: r.net, tax: amount(rate), from: "sales_tax" },
        )}
      />
    </Paper>
  );
}
