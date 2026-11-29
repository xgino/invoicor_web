"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { InvoicePaper, PaperLabel } from "@/components/ui/invoice";
import {
  type ProrateMethod,
  type Terms,
  dueDate,
  earlyDiscount,
  invoiceNumbers,
  isIsoDate,
  prorate,
  weekday,
} from "@/lib/tools/finance";
import {
  type CalcLocale,
  CurrencySelect,
  DateField,
  GeneratorLink,
  NumField,
  Result,
  Segmented,
  SelectField,
  TextField,
  amount,
  longDate,
  money,
  pct,
  prefill,
  useTodayState,
} from "../kit";

/**
 * The date and numbering tools (TL7, TL8, TL67, TL69). The math is in lib/tools/finance.ts
 * (unit-tested); dates start as today in the visitor's browser.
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

// ── TL7 Due date ──────────────────────────────────────────────────────────────

const TERMS = [
  ["receipt", "Due on receipt"],
  ["net7", "Net 7"],
  ["net10", "Net 10"],
  ["net14", "Net 14"],
  ["net15", "Net 15"],
  ["net30", "Net 30"],
  ["net45", "Net 45"],
  ["net60", "Net 60"],
  ["net90", "Net 90"],
  ["eom", "End of month (EOM)"],
  ["eom30", "End of month + 30 days"],
  ["custom", "Custom number of days"],
] as const;
type TermKey = (typeof TERMS)[number][0];

function termsOf(key: TermKey, custom: number): Terms {
  if (key === "receipt") return { kind: "receipt" };
  if (key === "eom") return { kind: "eom" };
  if (key === "eom30") return { kind: "eom_plus", days: 30 };
  if (key === "custom") return { kind: "net", days: Math.floor(custom) };
  return { kind: "net", days: Number(key.slice(3)) };
}

export function DueDateCalculator({ l }: { l: CalcLocale }) {
  const [date, setDate] = useTodayState();
  const [key, setKey] = useState<TermKey>("net30");
  const [custom, setCustom] = useState("21");
  const ok = isIsoDate(date);
  const due = ok ? dueDate(date, termsOf(key, amount(custom))) : "";
  const weekend = due !== "" && [0, 6].includes(weekday(due));
  const label = TERMS.find(([k]) => k === key)![1];
  return (
    <Paper label="Due date calculator">
      <Grid>
        <DateField label="Invoice date" value={date} onChange={setDate} />
        <SelectField label="Payment terms" value={key} onChange={setKey} options={TERMS} />
        {key === "custom" && (
          <NumField label="Days after the invoice date" value={custom} onChange={setCustom} />
        )}
      </Grid>
      <div className="mt-6">
        <Result
          rows={[
            { label: "Invoice date", value: longDate(ok ? date : "", l.intl) },
            {
              label: "Terms",
              value: key === "custom" ? `Net ${Math.floor(amount(custom))}` : label,
            },
          ]}
          total={{ label: "Due date", value: longDate(due, l.intl) }}
          note={
            weekend
              ? "That's a weekend. Many businesses pay on the next working day, so say on the invoice whether the date is the last day to pay or the day the money should arrive."
              : 'Print the date itself on the invoice, not only the terms: "Due 30 days from the invoice date" leaves room for argument, a date doesn\'t.'
          }
        />
      </div>
    </Paper>
  );
}

// ── TL8 Invoice numbers ───────────────────────────────────────────────────────

export function InvoiceNumberGenerator() {
  const [prefix, setPrefix] = useState("INV");
  const [separator, setSeparator] = useState<"-" | "/" | "." | "">("-");
  const [year, setYear] = useState<"YYYY" | "YY" | "none">("YYYY");
  const [client, setClient] = useState("");
  const [start, setStart] = useState("1");
  const [digits, setDigits] = useState("4");
  const [copied, setCopied] = useState("");
  const [thisYear] = useState(() => new Date().getFullYear());
  const list = invoiceNumbers(
    { prefix, separator, year, client, start: amount(start), digits: amount(digits) || 1 },
    thisYear,
  );
  const copy = (n: string) => {
    void navigator.clipboard?.writeText(n).then(() => setCopied(n));
  };
  return (
    <Paper label="Invoice number generator">
      <Grid>
        <TextField
          label="Prefix"
          value={prefix}
          onChange={setPrefix}
          maxLength={12}
          placeholder="INV"
        />
        <SelectField
          label="Separator"
          value={separator}
          onChange={setSeparator}
          options={[
            ["-", "Dash (INV-0001)"],
            ["/", "Slash (INV/0001)"],
            [".", "Dot (INV.0001)"],
            ["", "None (INV0001)"],
          ]}
        />
        <SelectField
          label="Year"
          value={year}
          onChange={setYear}
          options={[
            ["YYYY", `Four digits (${thisYear})`],
            ["YY", `Two digits (${String(thisYear).slice(-2)})`],
            ["none", "No year"],
          ]}
        />
        <TextField
          label="Client code (optional)"
          value={client}
          onChange={setClient}
          maxLength={12}
          placeholder="ACME"
        />
        <NumField label="Next number" value={start} onChange={setStart} />
        <NumField label="Digits" value={digits} onChange={setDigits} hint="0001 has four digits." />
      </Grid>
      <div className="bg-brand-50 ring-brand-200 mt-6 rounded-2xl p-5 ring-1" aria-live="polite">
        <p className="text-small text-muted">Your next five invoice numbers</p>
        <ul className="mt-3 space-y-2">
          {list.map((n) => (
            <li key={n} className="flex items-center justify-between gap-4">
              <span className="font-heading text-ink text-h4 tabular-nums">{n}</span>
              <button
                type="button"
                onClick={() => copy(n)}
                className="text-small text-brand-700 hover:bg-brand-100 focus-visible:focus-ring inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-bold"
              >
                {copied === n ? (
                  <Check aria-hidden className="size-4" />
                ) : (
                  <Copy aria-hidden className="size-4" />
                )}
                {copied === n ? "Copied" : "Copy"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Paper>
  );
}

// ── TL67 Early payment discount ───────────────────────────────────────────────

export function EarlyDiscountCalculator({ l }: { l: CalcLocale }) {
  const [value, setValue] = useState("5,000");
  const [currency, setCurrency] = useState(l.currency);
  const [d, setD] = useState("2");
  const [dDays, setDDays] = useState("10");
  const [net, setNet] = useState("30");
  const [date, setDate] = useTodayState();
  const ok = isIsoDate(date);
  const m = (n: number) => money(n, currency, l.intl);
  const r = earlyDiscount(
    amount(value),
    amount(d),
    Math.floor(amount(dDays)),
    Math.floor(amount(net)),
    ok ? date : "2026-01-01",
  );
  const terms = `${amount(d)}/${Math.floor(amount(dDays))} net ${Math.floor(amount(net))}`;
  return (
    <Paper label="Early payment discount calculator">
      <Grid>
        <NumField label="Invoice amount" value={value} onChange={setValue} />
        <CurrencySelect value={currency} onChange={setCurrency} label={l.currencyLabel} />
        <NumField label="Discount" value={d} onChange={setD} suffix="%" />
        <NumField label="If paid within (days)" value={dDays} onChange={setDDays} />
        <NumField label="Otherwise due in (days)" value={net} onChange={setNet} />
        <DateField label="Invoice date" value={date} onChange={setDate} />
      </Grid>
      <div className="mt-6">
        <Result
          rows={[
            { label: "Terms", value: terms },
            { label: "Discount", value: `− ${m(r.off)}` },
            { label: "Discount until", value: ok ? longDate(r.discountUntil, l.intl) : "" },
            { label: "Full amount due", value: ok ? longDate(r.dueDate, l.intl) : "" },
          ]}
          total={{ label: "Pay early", value: m(r.pay) }}
          note={
            r.annualPct === null
              ? "The discount period has to end before the due date."
              : `Skipping the discount costs your customer about ${pct(r.annualPct, l.intl)} a year: they keep ${m(r.pay)} for ${Math.floor(amount(net)) - Math.floor(amount(dDays))} more days in exchange for ${m(r.off)}.`
          }
        />
      </div>
      <GeneratorLink
        text="Put on an invoice"
        href={prefill(
          { ...l, currency },
          {
            item: `Services (terms ${terms}: ${m(r.pay)} if paid within ${Math.floor(amount(dDays))} days)`,
            qty: 1,
            price: amount(value),
            from: "early_discount",
          },
        )}
      />
    </Paper>
  );
}

// ── TL69 Prorated ─────────────────────────────────────────────────────────────

export function ProratedCalculator({ l }: { l: CalcLocale }) {
  const [price, setPrice] = useState("90");
  const [currency, setCurrency] = useState(l.currency);
  const [period, setPeriod] = useState<"month" | "year">("month");
  const [start, setStart] = useTodayState();
  const [end, setEnd] = useState("");
  const [method, setMethod] = useState<ProrateMethod>("actual");
  const m = (n: number) => money(n, currency, l.intl);
  const ok = isIsoDate(start) && isIsoDate(end);
  const r = ok ? prorate(amount(price), period, start, end, method) : null;
  return (
    <Paper label="Prorated invoice calculator">
      <Segmented
        label="The price is per"
        value={period}
        onChange={setPeriod}
        options={[
          ["month", "Per month"],
          ["year", "Per year"],
        ]}
      />
      <Grid>
        <NumField
          label={period === "month" ? "Monthly price" : "Yearly price"}
          value={price}
          onChange={setPrice}
        />
        <CurrencySelect value={currency} onChange={setCurrency} label={l.currencyLabel} />
        <DateField label="First day" value={start} onChange={setStart} />
        <DateField label="Last day (included)" value={end} onChange={setEnd} />
        <SelectField
          label="Method"
          value={method}
          onChange={setMethod}
          options={[
            ["actual", "Actual days in each month"],
            ["thirty", "30-day months"],
            ["daily365", "Daily rate (yearly price ÷ 365)"],
          ]}
        />
      </Grid>
      <div className="mt-6">
        {!ok && (
          <p className="text-small text-muted">
            Pick the first and the last day to see the amount.
          </p>
        )}
        {ok && !r && (
          <p className="text-small text-danger font-medium" role="alert">
            The last day is before the first day.
          </p>
        )}
        {r && (
          <Result
            rows={[
              { label: "Days", value: String(r.days) },
              ...r.months.map((x) => ({
                label: `${x.month}: ${x.days} of ${x.of} days`,
                value: m(x.amount),
              })),
            ]}
            total={{ label: "Amount to invoice", value: m(r.amount) }}
          />
        )}
      </div>
      {r && (
        <GeneratorLink
          text="Put on an invoice"
          href={prefill(
            { ...l, currency },
            {
              item: `Subscription, ${start} to ${end} (prorated)`,
              qty: 1,
              price: r.amount,
              from: "prorated",
            },
          )}
        />
      )}
    </Paper>
  );
}
