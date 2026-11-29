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
  fill,
  longDate,
  money,
  pct,
  prefill,
  startValue,
  useTodayState,
} from "../kit";
import type { ExtraUi } from "@/lib/i18n/pages/tools/extra-ui-en";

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

const TERM_KEYS = [
  "receipt",
  "net7",
  "net10",
  "net14",
  "net15",
  "net30",
  "net45",
  "net60",
  "net90",
  "eom",
  "eom30",
  "custom",
] as const;
type TermKey = (typeof TERM_KEYS)[number];

function termsOf(key: TermKey, custom: number): Terms {
  if (key === "receipt") return { kind: "receipt" };
  if (key === "eom") return { kind: "eom" };
  if (key === "eom30") return { kind: "eom_plus", days: 30 };
  if (key === "custom") return { kind: "net", days: Math.floor(custom) };
  return { kind: "net", days: Number(key.slice(3)) };
}

export function DueDateCalculator({ l, t }: { l: CalcLocale; t: ExtraUi }) {
  const d = t.dueDate;
  const n = (v: string) => amount(v, l.intl);
  const [date, setDate] = useTodayState();
  const [key, setKey] = useState<TermKey>("net30");
  const [custom, setCustom] = useState("21");
  const ok = isIsoDate(date);
  const due = ok ? dueDate(date, termsOf(key, n(custom))) : "";
  const weekend = due !== "" && [0, 6].includes(weekday(due));
  const options = TERM_KEYS.map((k) => [k, d.termNames[k]] as const);
  return (
    <Paper label={d.label}>
      <Grid>
        <DateField label={t.common.invoiceDate} value={date} onChange={setDate} />
        <SelectField label={d.terms} value={key} onChange={setKey} options={options} />
        {key === "custom" && <NumField label={d.customDays} value={custom} onChange={setCustom} />}
      </Grid>
      <div className="mt-6">
        <Result
          rows={[
            { label: t.common.invoiceDate, value: longDate(ok ? date : "", l.intl) },
            {
              label: t.common.terms,
              value:
                key === "custom" ? fill(d.netN, { days: Math.floor(n(custom)) }) : d.termNames[key],
            },
          ]}
          total={{ label: d.due, value: longDate(due, l.intl) }}
          note={weekend ? d.weekend : d.tip}
        />
      </div>
    </Paper>
  );
}

// ── TL8 Invoice numbers ───────────────────────────────────────────────────────

export function InvoiceNumberGenerator({ l, t }: { l: CalcLocale; t: ExtraUi }) {
  const v = t.invoiceNumber;
  const n = (x: string) => amount(x, l.intl);
  const [prefix, setPrefix] = useState(v.prefixDefault);
  const [separator, setSeparator] = useState<"-" | "/" | "." | "">("-");
  const [year, setYear] = useState<"YYYY" | "YY" | "none">("YYYY");
  const [client, setClient] = useState("");
  const [start, setStart] = useState("1");
  const [digits, setDigits] = useState("4");
  const [copied, setCopied] = useState("");
  const [thisYear] = useState(() => new Date().getFullYear());
  const list = invoiceNumbers(
    { prefix, separator, year, client, start: n(start), digits: n(digits) || 1 },
    thisYear,
  );
  const ex = (sep: string) => `${v.prefixDefault}${sep}0001`;
  const copy = (x: string) => {
    void navigator.clipboard?.writeText(x).then(() => setCopied(x));
  };
  return (
    <Paper label={v.label}>
      <Grid>
        <TextField
          label={v.prefix}
          value={prefix}
          onChange={setPrefix}
          maxLength={12}
          placeholder={v.prefixDefault}
        />
        <SelectField
          label={v.separator}
          value={separator}
          onChange={setSeparator}
          options={[
            ["-", `${v.dash} (${ex("-")})`],
            ["/", `${v.slash} (${ex("/")})`],
            [".", `${v.dot} (${ex(".")})`],
            ["", `${v.none} (${ex("")})`],
          ]}
        />
        <SelectField
          label={v.year}
          value={year}
          onChange={setYear}
          options={[
            ["YYYY", fill(v.fourDigits, { year: thisYear })],
            ["YY", fill(v.twoDigits, { year: String(thisYear).slice(-2) })],
            ["none", v.noYear],
          ]}
        />
        <TextField
          label={v.client}
          value={client}
          onChange={setClient}
          maxLength={12}
          placeholder="ACME"
        />
        <NumField label={v.next} value={start} onChange={setStart} />
        <NumField label={v.digits} value={digits} onChange={setDigits} hint={v.digitsHint} />
      </Grid>
      <div className="bg-brand-50 ring-brand-200 mt-6 rounded-2xl p-5 ring-1" aria-live="polite">
        <p className="text-small text-muted">{v.list}</p>
        <ul className="mt-3 space-y-2">
          {list.map((x) => (
            <li key={x} className="flex items-center justify-between gap-4">
              <span className="font-heading text-ink text-h4 tabular-nums">{x}</span>
              <button
                type="button"
                onClick={() => copy(x)}
                className="text-small text-brand-700 hover:bg-brand-100 focus-visible:focus-ring inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-bold"
              >
                {copied === x ? (
                  <Check aria-hidden className="size-4" />
                ) : (
                  <Copy aria-hidden className="size-4" />
                )}
                {copied === x ? v.copied : v.copy}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Paper>
  );
}

// ── TL67 Early payment discount ───────────────────────────────────────────────

export function EarlyDiscountCalculator({ l, t }: { l: CalcLocale; t: ExtraUi }) {
  const e = t.earlyDiscount;
  const n = (x: string) => amount(x, l.intl);
  const [value, setValue] = useState(() => startValue(5000, l.intl));
  const [currency, setCurrency] = useState(l.currency);
  const [d, setD] = useState("2");
  const [dDays, setDDays] = useState("10");
  const [net, setNet] = useState("30");
  const [date, setDate] = useTodayState();
  const ok = isIsoDate(date);
  const m = (x: number) => money(x, currency, l.intl);
  const days = Math.floor(n(dDays));
  const netDays = Math.floor(n(net));
  const r = earlyDiscount(n(value), n(d), days, netDays, ok ? date : "2026-01-01");
  const terms = fill(e.terms, { pct: n(d).toLocaleString(l.intl), days, of: netDays });
  return (
    <Paper label={e.label}>
      <Grid>
        <NumField label={e.amount} value={value} onChange={setValue} />
        <CurrencySelect value={currency} onChange={setCurrency} label={l.currencyLabel} />
        <NumField label={e.discount} value={d} onChange={setD} suffix="%" />
        <NumField label={e.within} value={dDays} onChange={setDDays} />
        <NumField label={e.net} value={net} onChange={setNet} />
        <DateField label={t.common.invoiceDate} value={date} onChange={setDate} />
      </Grid>
      <div className="mt-6">
        <Result
          rows={[
            { label: t.common.terms, value: terms },
            { label: e.discountRow, value: `− ${m(r.off)}` },
            { label: e.until, value: ok ? longDate(r.discountUntil, l.intl) : "" },
            { label: e.fullDue, value: ok ? longDate(r.dueDate, l.intl) : "" },
          ]}
          total={{ label: e.pay, value: m(r.pay) }}
          note={
            r.annualPct === null
              ? e.bad
              : fill(e.cost, {
                  pct: pct(r.annualPct, l.intl),
                  amount: m(r.pay),
                  days: netDays - days,
                  total: m(r.off),
                })
          }
        />
      </div>
      <GeneratorLink
        text={t.common.putOnInvoice}
        href={prefill(
          { ...l, currency },
          {
            item: fill(e.item, { terms, amount: m(r.pay), days }),
            qty: 1,
            price: n(value),
            from: "early_discount",
          },
        )}
      />
    </Paper>
  );
}

// ── TL69 Prorated ─────────────────────────────────────────────────────────────

export function ProratedCalculator({ l, t }: { l: CalcLocale; t: ExtraUi }) {
  const p = t.prorated;
  const n = (x: string) => amount(x, l.intl);
  const [price, setPrice] = useState("90");
  const [currency, setCurrency] = useState(l.currency);
  const [period, setPeriod] = useState<"month" | "year">("month");
  const [start, setStart] = useTodayState();
  const [end, setEnd] = useState("");
  const [method, setMethod] = useState<ProrateMethod>("actual");
  const m = (x: number) => money(x, currency, l.intl);
  const ok = isIsoDate(start) && isIsoDate(end);
  const r = ok ? prorate(n(price), period, start, end, method) : null;
  return (
    <Paper label={p.label}>
      <Segmented
        label={p.per}
        value={period}
        onChange={setPeriod}
        options={[
          ["month", p.perMonth],
          ["year", p.perYear],
        ]}
      />
      <Grid>
        <NumField
          label={period === "month" ? p.monthly : p.yearly}
          value={price}
          onChange={setPrice}
        />
        <CurrencySelect value={currency} onChange={setCurrency} label={l.currencyLabel} />
        <DateField label={p.first} value={start} onChange={setStart} />
        <DateField label={p.last} value={end} onChange={setEnd} />
        <SelectField
          label={p.method}
          value={method}
          onChange={setMethod}
          options={[
            ["actual", p.actual],
            ["thirty", p.thirty],
            ["daily365", p.daily],
          ]}
        />
      </Grid>
      <div className="mt-6">
        {!ok && <p className="text-small text-muted">{p.pick}</p>}
        {ok && !r && (
          <p className="text-small text-danger font-medium" role="alert">
            {p.before}
          </p>
        )}
        {r && (
          <Result
            rows={[
              { label: p.days, value: String(r.days) },
              ...r.months.map((x) => ({
                label: fill(p.monthRow, { month: x.month, days: x.days, of: x.of }),
                value: m(x.amount),
              })),
            ]}
            total={{ label: p.total, value: m(r.amount) }}
          />
        )}
      </div>
      {r && (
        <GeneratorLink
          text={t.common.putOnInvoice}
          href={prefill(
            { ...l, currency },
            {
              item: fill(p.item, { from: start, to: end }),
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
