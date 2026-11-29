/**
 * The math of the TL tools (seo/pages/TL-tools.csv): due dates, numbering, discounts, markup and
 * margin, deposits, retainage, sales tax, early payment discounts, prorating, fees and surcharges.
 * Pure functions, unit-tested in tests/unit/finance.test.ts. Dates are "YYYY-MM-DD" strings and
 * are computed in UTC, so the result never depends on the visitor's time zone.
 */

/** Money rounded to cents (half away from zero, without float drift: 1.005 → 1.01). */
export const round2 = (n: number) => (Math.sign(n) * Math.round((Math.abs(n) + 1e-9) * 100)) / 100;

// ── Dates ─────────────────────────────────────────────────────────────────────

const DAY = 86_400_000;
const toUtc = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y!, m! - 1, d!);
};
const fromUtc = (t: number) => new Date(t).toISOString().slice(0, 10);
export const isIsoDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && fromUtc(toUtc(s)) === s;

export const addDaysIso = (iso: string, days: number) => fromUtc(toUtc(iso) + days * DAY);
/** Whole days from `a` to `b` (negative when b is earlier). */
export const daysBetween = (a: string, b: string) => Math.round((toUtc(b) - toUtc(a)) / DAY);
/** 0 = Sunday … 6 = Saturday. */
export const weekday = (iso: string) => new Date(toUtc(iso)).getUTCDay();
/** The last day of the month of `iso`. */
export const endOfMonth = (iso: string) => {
  const d = new Date(toUtc(iso));
  return fromUtc(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0));
};
const daysInMonth = (y: number, m0: number) => new Date(Date.UTC(y, m0 + 1, 0)).getUTCDate();

// ── Due date ──────────────────────────────────────────────────────────────────

/** Payment terms: due on receipt, net N days, end of month, end of month + N days. */
export type Terms =
  | { kind: "receipt" }
  | { kind: "net"; days: number }
  | { kind: "eom" }
  | { kind: "eom_plus"; days: number };

export function dueDate(invoiceDate: string, terms: Terms): string {
  switch (terms.kind) {
    case "receipt":
      return invoiceDate;
    case "net":
      return addDaysIso(invoiceDate, terms.days);
    case "eom":
      return endOfMonth(invoiceDate);
    case "eom_plus":
      return addDaysIso(endOfMonth(invoiceDate), terms.days);
  }
}

// ── Invoice numbers ───────────────────────────────────────────────────────────

export interface NumberFormat {
  prefix: string;
  separator: string;
  year: "none" | "YYYY" | "YY";
  client: string;
  start: number;
  digits: number;
}

/** The next `count` invoice numbers in a format (INV-2026-0042, INV-2026-0043 …). */
export function invoiceNumbers(f: NumberFormat, year: number, count = 5): string[] {
  const y = f.year === "YYYY" ? String(year) : f.year === "YY" ? String(year).slice(-2) : "";
  const start = Math.max(0, Math.floor(f.start));
  const digits = Math.min(Math.max(1, Math.floor(f.digits)), 10);
  return Array.from({ length: count }, (_, i) =>
    [f.prefix.trim(), y, f.client.trim(), String(start + i).padStart(digits, "0")]
      .filter(Boolean)
      .join(f.separator),
  );
}

// ── Discounts, markup and margin ──────────────────────────────────────────────

/**
 * A discount on a price excluding tax (the normal way: tax is worked out on the discounted
 * subtotal), as a percentage or an amount.
 */
export function discount(
  price: number,
  mode: "percent" | "amount",
  value: number,
  taxRate: number,
) {
  const off = round2(Math.min(mode === "percent" ? (price * value) / 100 : value, price));
  const subtotal = round2(price - off);
  const tax = round2((subtotal * taxRate) / 100);
  return { off, subtotal, tax, total: round2(subtotal + tax) };
}

/** Cost + markup % → price; the margin that gives. */
export function fromMarkup(cost: number, markupPct: number) {
  const price = round2(cost * (1 + markupPct / 100));
  const profit = round2(price - cost);
  return { price, profit, marginPct: price > 0 ? (profit / price) * 100 : 0 };
}

/** Cost and price → markup % and margin %. */
export function fromPrice(cost: number, price: number) {
  const profit = round2(price - cost);
  return {
    profit,
    markupPct: cost > 0 ? (profit / cost) * 100 : 0,
    marginPct: price > 0 ? (profit / price) * 100 : 0,
  };
}

/** Cost + target margin % → the price that gives it (a margin of 100% or more is impossible). */
export function fromMargin(cost: number, marginPct: number) {
  if (marginPct >= 100) return null;
  const price = round2(cost / (1 - marginPct / 100));
  const profit = round2(price - cost);
  return { price, profit, markupPct: cost > 0 ? (profit / cost) * 100 : 0 };
}

// ── Deposit and retainage ─────────────────────────────────────────────────────

export function deposit(total: number, mode: "percent" | "amount", value: number) {
  const amount = round2(Math.min(mode === "percent" ? (total * value) / 100 : value, total));
  return {
    deposit: amount,
    balance: round2(total - amount),
    percent: total > 0 ? (amount / total) * 100 : 0,
  };
}

/**
 * Progress billing with retainage (the logic of AIA G702): work completed to date, the retainage
 * held on it, and what this application asks for after the previous ones.
 */
export function retainage(
  contract: number,
  completePct: number,
  retainagePct: number,
  previous: number,
) {
  const completed = round2((contract * Math.min(completePct, 100)) / 100);
  const held = round2((completed * retainagePct) / 100);
  const earned = round2(completed - held);
  return {
    completed,
    held,
    earned,
    due: round2(earned - previous),
    remaining: round2(contract - completed),
  };
}

// ── Taxes ─────────────────────────────────────────────────────────────────────

/** Add tax to a net amount or take it out of a total. */
export function salesTax(amount: number, rate: number, mode: "add" | "remove") {
  if (mode === "add") {
    const tax = round2((amount * rate) / 100);
    return { net: round2(amount), tax, total: round2(amount + tax) };
  }
  const net = round2(amount / (1 + rate / 100));
  return { net, tax: round2(amount - net), total: round2(amount) };
}

// ── Early payment discount ────────────────────────────────────────────────────

/** Terms like 2/10 net 30: the discounted amount, the dates and the yearly cost of skipping it. */
export function earlyDiscount(
  amount: number,
  discountPct: number,
  discountDays: number,
  netDays: number,
  invoiceDate: string,
) {
  const off = round2((amount * discountPct) / 100);
  const extraDays = netDays - discountDays;
  const d = discountPct / 100;
  return {
    off,
    pay: round2(amount - off),
    discountUntil: addDaysIso(invoiceDate, discountDays),
    dueDate: addDaysIso(invoiceDate, netDays),
    /** Simple annual rate (%) a customer pays by skipping the discount; null if undefined. */
    annualPct: extraDays > 0 && d < 1 ? (d / (1 - d)) * (365 / extraDays) * 100 : null,
  };
}

// ── Prorating ─────────────────────────────────────────────────────────────────

export type ProrateMethod = "actual" | "thirty" | "daily365";

/**
 * The share of a monthly or yearly price for start…end (both days included):
 * - "actual": each month at its own number of days (March days at price/31, April at price/30);
 * - "thirty": every month counts 30 days (a full month is 30, the 31st counts as the 30th);
 * - "daily365": a daily rate of the yearly price / 365.
 */
export function prorate(
  price: number,
  period: "month" | "year",
  start: string,
  end: string,
  method: ProrateMethod,
) {
  if (daysBetween(start, end) < 0) return null;
  const monthly = period === "month" ? price : price / 12;
  const days = daysBetween(start, end) + 1;
  if (method === "daily365") {
    const yearly = period === "year" ? price : price * 12;
    return {
      amount: round2((yearly / 365) * days),
      days,
      months: [] as Array<{ month: string; days: number; of: number; amount: number }>,
    };
  }
  const months: Array<{ month: string; days: number; of: number; amount: number }> = [];
  let cursor = start;
  while (daysBetween(cursor, end) >= 0) {
    const [y, m] = cursor.split("-").map(Number);
    const monthEnd = endOfMonth(cursor);
    const last = daysBetween(monthEnd, end) >= 0 ? monthEnd : end;
    const real = daysInMonth(y!, m! - 1);
    const startDay = Number(cursor.slice(8));
    const lastDay = Number(last.slice(8));
    let count: number;
    let of: number;
    if (method === "thirty") {
      of = 30;
      const a = Math.min(startDay, 30);
      // A month that runs to its own last day counts to the 30th (February too).
      const b = last === monthEnd ? 30 : Math.min(lastDay, 30);
      count = Math.max(0, b - a + 1);
    } else {
      of = real;
      count = lastDay - startDay + 1;
    }
    months.push({ month: cursor.slice(0, 7), days: count, of, amount: (monthly * count) / of });
    cursor = addDaysIso(monthEnd, 1);
  }
  const amount = round2(months.reduce((s, x) => s + x.amount, 0));
  return { amount, days, months: months.map((x) => ({ ...x, amount: round2(x.amount) })) };
}

// ── Fees and surcharges ───────────────────────────────────────────────────────

/** A percentage + fixed fee on a payment: the fee and what arrives. */
export function fee(amount: number, percent: number, fixed: number) {
  const f = amount > 0 ? round2((amount * percent) / 100 + fixed) : 0;
  return { fee: f, net: round2(amount - f) };
}

/** How much to charge so that `target` arrives after a percentage + fixed fee. */
export function grossUp(target: number, percent: number, fixed: number) {
  if (percent >= 100) return null;
  const gross = round2((target + fixed) / (1 - percent / 100));
  return { gross, fee: round2(gross - target) };
}

/** The surcharge that exactly covers the card fee on the whole charged amount. */
export function surcharge(amount: number, percent: number, fixed: number) {
  const g = grossUp(amount, percent, fixed);
  if (!g) return null;
  return {
    surcharge: g.fee,
    total: g.gross,
    percentOfSale: amount > 0 ? (g.fee / amount) * 100 : 0,
  };
}

/** A payment fee: a percentage plus a fixed amount, with an optional minimum and cap. */
export interface FeeRule {
  percent: number;
  fixed: number;
  min?: number;
  cap?: number;
}

const bound = (f: number, r: FeeRule) => {
  let x = f;
  if (r.min !== undefined) x = Math.max(x, r.min);
  if (r.cap !== undefined) x = Math.min(x, r.cap);
  return x;
};

/** The fee on a payment under a rule (minimum and cap applied) and what arrives. */
export function feeWith(amount: number, r: FeeRule) {
  if (amount <= 0) return { fee: 0, net: 0 };
  const f = round2(bound((amount * r.percent) / 100 + r.fixed, r));
  return { fee: f, net: round2(amount - f) };
}

/** How much to charge so `target` arrives under a rule with a minimum or cap. */
export function grossUpWith(target: number, r: FeeRule) {
  if (target <= 0) return { gross: 0, fee: 0 };
  if (r.percent >= 100) return null;
  let gross = (target + r.fixed) / (1 - r.percent / 100);
  const f = bound(gross - target, r);
  if (f !== gross - target) gross = target + f;
  gross = round2(gross);
  // Round up a cent if rounding left the payment a cent short.
  if (feeWith(gross, r).net < target) gross = round2(gross + 0.01);
  return { gross, fee: round2(gross - target) };
}
