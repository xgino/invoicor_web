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
  money,
  pct,
  prefill,
} from "../kit";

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

export function DiscountCalculator({ l }: { l: CalcLocale }) {
  const [price, setPrice] = useState("1,200");
  const [mode, setMode] = useState<"percent" | "amount">("percent");
  const [value, setValue] = useState("10");
  const [tax, setTax] = useState("0");
  const [currency, setCurrency] = useState(l.currency);
  const p = amount(price);
  const r = discount(p, mode, amount(value), amount(tax));
  // The same discount taken off the tax-inclusive total instead (for comparison).
  const gross = p * (1 + amount(tax) / 100);
  const m = (n: number) => money(n, currency, l.intl);
  const label = mode === "percent" ? `Discount (${pct(amount(value), l.intl)})` : "Discount";
  return (
    <Paper label="Discount calculator">
      <Segmented
        label="Discount as"
        value={mode}
        onChange={setMode}
        options={[
          ["percent", "Percentage"],
          ["amount", "Fixed amount"],
        ]}
      />
      <Grid>
        <NumField label="Price before tax" value={price} onChange={setPrice} />
        <CurrencySelect value={currency} onChange={setCurrency} label={l.currencyLabel} />
        <NumField
          label={mode === "percent" ? "Discount" : "Discount amount"}
          value={value}
          onChange={setValue}
          suffix={mode === "percent" ? "%" : undefined}
        />
        <NumField
          label="Tax rate (VAT, GST or sales tax)"
          value={tax}
          onChange={setTax}
          suffix="%"
        />
      </Grid>
      <div className="mt-6">
        <Result
          rows={[
            { label: "Price", value: m(p) },
            { label, value: `− ${m(r.off)}` },
            { label: "Subtotal after discount", value: m(r.subtotal) },
            { label: `Tax (${pct(amount(tax), l.intl)})`, value: m(r.tax) },
          ]}
          total={{ label: "Total", value: m(r.total) }}
          note={
            amount(tax) > 0
              ? `Taken off the tax-inclusive total instead, the same ${mode === "percent" ? "percentage" : "amount"} would leave ${m(Math.max(0, mode === "percent" ? gross * (1 - amount(value) / 100) : gross - amount(value)))}. Tax is normally worked out on the discounted price, as above.`
              : undefined
          }
        />
      </div>
      <GeneratorLink
        text="Put on an invoice"
        href={prefill(
          { ...l, currency },
          {
            item:
              mode === "percent"
                ? `Services (${pct(amount(value), l.intl)} discount applied)`
                : `Services (discount of ${m(r.off)} applied)`,
            qty: 1,
            price: r.subtotal,
            tax: amount(tax),
            from: "discount",
          },
        )}
      />
    </Paper>
  );
}

// ── TL10 Markup ───────────────────────────────────────────────────────────────

export function MarkupCalculator({ l }: { l: CalcLocale }) {
  const [mode, setMode] = useState<"markup" | "price">("markup");
  const [cost, setCost] = useState("80");
  const [markup, setMarkup] = useState("25");
  const [price, setPrice] = useState("100");
  const [currency, setCurrency] = useState(l.currency);
  const m = (n: number) => money(n, currency, l.intl);
  const c = amount(cost);
  const a = mode === "markup" ? fromMarkup(c, amount(markup)) : null;
  const b = mode === "price" ? fromPrice(c, amount(price)) : null;
  const finalPrice = a ? a.price : amount(price);
  return (
    <Paper label="Markup calculator">
      <Segmented
        label="What do you know?"
        value={mode}
        onChange={setMode}
        options={[
          ["markup", "Cost and markup"],
          ["price", "Cost and price"],
        ]}
      />
      <Grid>
        <NumField label="Cost" value={cost} onChange={setCost} />
        <CurrencySelect value={currency} onChange={setCurrency} label={l.currencyLabel} />
        {mode === "markup" ? (
          <NumField label="Markup" value={markup} onChange={setMarkup} suffix="%" />
        ) : (
          <NumField label="Selling price" value={price} onChange={setPrice} />
        )}
      </Grid>
      <div className="mt-6">
        {a && (
          <Result
            rows={[
              { label: "Cost", value: m(c) },
              { label: `Markup (${pct(amount(markup), l.intl)})`, value: m(a.profit) },
              { label: "Margin on the price", value: pct(a.marginPct, l.intl) },
            ]}
            total={{ label: "Selling price", value: m(a.price) }}
          />
        )}
        {b && (
          <Result
            rows={[
              { label: "Profit", value: m(b.profit) },
              { label: "Margin on the price", value: pct(b.marginPct, l.intl) },
            ]}
            total={{ label: "Markup on cost", value: pct(b.markupPct, l.intl) }}
          />
        )}
      </div>
      <GeneratorLink
        text="Put on an invoice"
        href={prefill(
          { ...l, currency },
          { item: "Materials", qty: 1, price: finalPrice, from: "markup" },
        )}
      />
    </Paper>
  );
}

// ── TL11 Margin ───────────────────────────────────────────────────────────────

export function MarginCalculator({ l }: { l: CalcLocale }) {
  const [mode, setMode] = useState<"price" | "target">("price");
  const [cost, setCost] = useState("650");
  const [price, setPrice] = useState("1,000");
  const [target, setTarget] = useState("35");
  const [currency, setCurrency] = useState(l.currency);
  const m = (n: number) => money(n, currency, l.intl);
  const c = amount(cost);
  const a = mode === "price" ? fromPrice(c, amount(price)) : null;
  const b = mode === "target" ? fromMargin(c, amount(target)) : null;
  const finalPrice = a ? amount(price) : (b?.price ?? 0);
  return (
    <Paper label="Profit margin calculator">
      <Segmented
        label="What do you know?"
        value={mode}
        onChange={setMode}
        options={[
          ["price", "Price and cost"],
          ["target", "Cost and target margin"],
        ]}
      />
      <Grid>
        <NumField label="Cost" value={cost} onChange={setCost} />
        <CurrencySelect value={currency} onChange={setCurrency} label={l.currencyLabel} />
        {mode === "price" ? (
          <NumField label="Selling price" value={price} onChange={setPrice} />
        ) : (
          <NumField label="Target margin" value={target} onChange={setTarget} suffix="%" />
        )}
      </Grid>
      <div className="mt-6">
        {a && (
          <Result
            rows={[
              { label: "Profit", value: m(a.profit) },
              { label: "Markup on cost", value: pct(a.markupPct, l.intl) },
            ]}
            total={{ label: "Profit margin", value: pct(a.marginPct, l.intl) }}
          />
        )}
        {mode === "target" &&
          (b ? (
            <Result
              rows={[
                { label: "Profit", value: m(b.profit) },
                { label: "Markup on cost", value: pct(b.markupPct, l.intl) },
              ]}
              total={{ label: "Price to charge", value: m(b.price) }}
            />
          ) : (
            <p className="text-small text-danger font-medium" role="alert">
              A margin is a share of the price, so it has to stay below 100%.
            </p>
          ))}
      </div>
      <GeneratorLink
        text="Put on an invoice"
        href={prefill(
          { ...l, currency },
          { item: "Services", qty: 1, price: finalPrice, from: "margin" },
        )}
      />
    </Paper>
  );
}

// ── TL12 Deposit ──────────────────────────────────────────────────────────────

export function DepositCalculator({ l }: { l: CalcLocale }) {
  const [job, setJob] = useState("Kitchen renovation");
  const [total, setTotal] = useState("4,800");
  const [mode, setMode] = useState<"percent" | "amount">("percent");
  const [value, setValue] = useState("30");
  const [currency, setCurrency] = useState(l.currency);
  const m = (n: number) => money(n, currency, l.intl);
  const t = amount(total);
  const r = deposit(t, mode, amount(value));
  const what = job.trim() || "the job";
  return (
    <Paper label="Deposit calculator">
      <Segmented
        label="Deposit as"
        value={mode}
        onChange={setMode}
        options={[
          ["percent", "Percentage"],
          ["amount", "Fixed amount"],
        ]}
      />
      <Grid>
        <TextField label="The job" value={job} onChange={setJob} maxLength={80} />
        <CurrencySelect value={currency} onChange={setCurrency} label={l.currencyLabel} />
        <NumField label="Job total" value={total} onChange={setTotal} />
        <NumField
          label={mode === "percent" ? "Deposit" : "Deposit amount"}
          value={value}
          onChange={setValue}
          suffix={mode === "percent" ? "%" : undefined}
        />
      </Grid>
      <div className="mt-6">
        <Result
          rows={[
            { label: "Job total", value: m(t) },
            { label: `Deposit (${pct(r.percent, l.intl)})`, value: m(r.deposit) },
          ]}
          total={{ label: "Balance after the deposit", value: m(r.balance) }}
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <GeneratorLink
          text="Make the deposit invoice"
          href={prefill(
            { ...l, currency },
            {
              item: `Deposit (${pct(r.percent, l.intl)}) for ${what}`,
              qty: 1,
              price: r.deposit,
              from: "deposit",
            },
          )}
        />
        <GeneratorLink
          text="Make the final invoice"
          href={prefill(
            { ...l, currency },
            {
              item: `Balance for ${what}: total ${m(t)} less deposit ${m(r.deposit)}`,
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
