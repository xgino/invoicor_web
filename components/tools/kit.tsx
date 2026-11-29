"use client";

import Link from "next/link";
import { useEffect, useId, useState, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { cx } from "@/components/ui/cx";
import { Field, Input, NumberInput, Select } from "@/components/ui/form";

/**
 * The building blocks every free calculator shares (ROADMAP T1; the TL tools): the result box,
 * the currency select, the "put it on an invoice" link and the number formats. Everything runs in
 * the browser; nothing is sent anywhere.
 */
export const CURRENCIES = ["USD", "EUR", "GBP", "CAD", "AUD", "CHF", "SEK", "NOK", "DKK", "PLN"];

/** The language-dependent bits every calculator gets. */
export interface CalcLocale {
  /** BCP 47 tag for numbers, country and weekday names. */
  intl: string;
  currency: string;
  /** "Currency" in the page's language. */
  currencyLabel: string;
  /**
   * Where "put this on an invoice" leads: the generator in this language. Empty means no link:
   * in Portugal invoices, quotes and proformas must come from AT-certified software (DL 28/2019).
   */
  generatorHref: string;
  /**
   * Norway: no invoice with VAT before the job is delivered (bokføringsforskriften § 5-2-6), so a
   * deposit is asked for on a proforma without VAT and the final invoice carries the whole price.
   */
  noVatBeforeDelivery?: boolean;
}

export const fmt = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));

export const decimal = (n: number, intl: string) =>
  new Intl.NumberFormat(intl, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);

export const money = (amount: number, currency: string, intl: string, digits = 2) =>
  new Intl.NumberFormat(intl, {
    style: "currency",
    currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amount);

export function CurrencySelect({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  const id = useId();
  const options = CURRENCIES.includes(value) ? CURRENCIES : [value, ...CURRENCIES];
  return (
    <Field id={id} label={label}>
      <Select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </Select>
    </Field>
  );
}

/** The result, styled like the bottom of an invoice. */
export function Result({
  rows,
  total,
  note,
}: {
  rows: Array<{ label: string; value: string }>;
  total: { label: string; value: string };
  note?: ReactNode;
}) {
  return (
    <div className="bg-brand-50 ring-brand-200 rounded-2xl p-5 ring-1" aria-live="polite">
      <dl className="text-small space-y-2">
        {rows.map((r) => (
          <div key={r.label} className="flex justify-between gap-4">
            <dt className="text-muted">{r.label}</dt>
            <dd className="text-ink font-medium tabular-nums">{r.value}</dd>
          </div>
        ))}
        <div className="border-ink flex items-baseline justify-between gap-4 border-t-2 pt-2">
          <dt className="text-ink font-bold">{total.label}</dt>
          <dd className="font-heading text-ink text-h3 tabular-nums">{total.value}</dd>
        </div>
      </dl>
      {note && <p className="text-small text-muted mt-3">{note}</p>}
    </div>
  );
}

/**
 * The generator URL with this result as an invoice line (the generator reads ?item=&qty=&price=
 * &tax=&currency=, adds the line and removes the parameters again). Numbers use a dot.
 */
export function prefill(
  l: CalcLocale,
  line: {
    item: string;
    qty: number;
    price: number;
    tax?: number;
    from: string;
    /** Open the generator as this document type (?doc=proforma). */
    doc?: string;
    /** A line for the notes field. */
    note?: string;
  },
): string {
  if (!l.generatorHref) return "";
  const q = new URLSearchParams({
    item: line.item,
    qty: String(Math.round(line.qty * 100) / 100),
    price: String(Math.round(line.price * 100) / 100),
    currency: l.currency,
    from: line.from,
  });
  if (line.tax !== undefined) q.set("tax", String(line.tax));
  if (line.doc) q.set("doc", line.doc);
  if (line.note) q.set("note", line.note);
  return `${l.generatorHref}?${q.toString()}`;
}

export function GeneratorLink({ text, href }: { text: string; href: string }) {
  if (!href) return null;
  return (
    <Link
      href={href}
      data-track="tool_to_generator"
      className={buttonClass({ className: "mt-5 w-full" })}
    >
      {text}
    </Link>
  );
}

/** A small group heading inside a calculator. */
export function Group({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <fieldset className="mt-6 first:mt-5">
      <legend className="text-ink mb-3 flex items-center gap-2 font-bold">
        <span
          aria-hidden
          className="bg-brand-50 text-brand-700 ring-brand-200 text-small grid size-6 place-items-center rounded-full tabular-nums ring-1"
        >
          {n}
        </span>
        {title}
      </legend>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

/** A two- or three-way switch (add / remove, % / amount …), as radio buttons. */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: ReadonlyArray<readonly [T, string]>;
  label: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="bg-tint ring-line mt-5 grid auto-cols-fr grid-flow-col gap-1 rounded-xl p-1 ring-1"
    >
      {options.map(([key, text]) => (
        <button
          key={key}
          type="button"
          role="radio"
          aria-checked={value === key}
          onClick={() => onChange(key)}
          className={cx(
            "text-small focus-visible:focus-ring rounded-lg px-3 py-2 font-bold transition-colors",
            value === key ? "bg-surface text-ink shadow-soft" : "text-muted hover:text-ink",
          )}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

/** A labelled number field (amounts, percentages, days). */
export function NumField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  suffix?: string;
  hint?: string;
}) {
  const id = useId();
  return (
    <Field id={id} label={label} hint={hint}>
      <NumberInput
        id={id}
        prefix={prefix}
        suffix={suffix}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  );
}

/** A labelled text field. */
export function TextField({
  label,
  value,
  onChange,
  hint,
  placeholder,
  maxLength,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
  placeholder?: string;
  maxLength?: number;
}) {
  const id = useId();
  return (
    <Field id={id} label={label} hint={hint}>
      <Input
        id={id}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  );
}

/** A labelled date field (YYYY-MM-DD). */
export function DateField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <Field id={id} label={label}>
      <Input id={id} type="date" value={value} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

/** A labelled select of [value, label] options. */
export function SelectField<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: ReadonlyArray<readonly [T, string]>;
}) {
  const id = useId();
  return (
    <Field id={id} label={label}>
      <Select id={id} value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map(([v, text]) => (
          <option key={v} value={v}>
            {text}
          </option>
        ))}
      </Select>
    </Field>
  );
}

const isoToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

/**
 * A date state that starts as today in the visitor's browser. Empty while rendering on the server
 * (the page is static), then today: no hydration mismatch, no stale build date.
 */
export function useTodayState(offsetDays = 0): [string, (v: string) => void] {
  const [value, setValue] = useState("");
  useEffect(() => {
    const d = new Date(`${isoToday()}T12:00:00`);
    d.setDate(d.getDate() + offsetDays);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the browser's date, once
    setValue(
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
    );
  }, [offsetDays]);
  return [value, setValue];
}

/** A long date in the page's language: "Monday, 30 November 2026". */
export const longDate = (iso: string, intl: string) =>
  iso
    ? new Intl.DateTimeFormat(intl, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(`${iso}T00:00:00Z`))
    : "";

/** A percentage with up to two decimals. */
export const pct = (n: number, intl: string) =>
  new Intl.NumberFormat(intl, { style: "percent", maximumFractionDigits: 2 }).format(n / 100);

/** The decimal separator of a language ("." in English, "," in German). */
const decimalOf = (intl: string) =>
  new Intl.NumberFormat(intl).formatToParts(1.5).find((p) => p.type === "decimal")?.value ?? ".";

/**
 * A typed amount in the page's language: "1,250.50" in English and "1.250,50" in German both read
 * as 1250.5; a lone comma in English thousands position ("1,200") is a thousands separator, and a
 * decimal comma works everywhere ("12,5"). Empty, negative or unreadable input counts as 0.
 */
export function amount(v: string, intl = "en-US"): number {
  const t = v.replace(/[\s\u00a0\u202f']/g, "");
  if (!t) return 0;
  const dec = decimalOf(intl);
  let norm: string;
  if (t.includes(".") && t.includes(",")) {
    // Both: the last one is the decimal separator.
    const last = Math.max(t.lastIndexOf("."), t.lastIndexOf(","));
    norm = t.slice(0, last).replace(/[.,]/g, "") + "." + t.slice(last + 1);
  } else if (dec === ",") {
    // Decimal-comma languages: dots group thousands ("1.200"), a comma is the decimal.
    norm = /^\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g, "") : t.replace(",", ".");
  } else {
    norm = /^\d{1,3}(,\d{3})+(\.\d+)?$/.test(t) ? t.replace(/,/g, "") : t.replace(",", ".");
  }
  const n = Number(norm);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** A starting value for a number field, written the language's way (1,200 / 1.200 / 1 200). */
export const startValue = (n: number, intl: string) =>
  new Intl.NumberFormat(intl, { maximumFractionDigits: 2 }).format(n);

/** Fills {placeholders} in a label. */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));
