import { describe, expect, it } from "vitest";
import {
  deposit,
  discount,
  dueDate,
  earlyDiscount,
  fee,
  feeWith,
  fromMargin,
  fromMarkup,
  fromPrice,
  grossUp,
  grossUpWith,
  invoiceNumbers,
  isIsoDate,
  prorate,
  retainage,
  round2,
  salesTax,
  surcharge,
  weekday,
} from "@/lib/tools/finance";

describe("tool math (lib/tools/finance.ts)", () => {
  it("rounds money to cents without float drift", () => {
    expect(round2(1.005)).toBe(1.01);
    expect(round2(2.675)).toBe(2.68);
    expect(round2(-1.005)).toBe(-1.01);
  });

  it("works out due dates for every kind of terms", () => {
    expect(dueDate("2026-01-31", { kind: "net", days: 30 })).toBe("2026-03-02");
    expect(dueDate("2026-02-10", { kind: "eom" })).toBe("2026-02-28");
    expect(dueDate("2028-02-10", { kind: "eom" })).toBe("2028-02-29");
    expect(dueDate("2026-11-15", { kind: "eom_plus", days: 30 })).toBe("2026-12-30");
    expect(dueDate("2026-11-29", { kind: "receipt" })).toBe("2026-11-29");
    expect(weekday("2026-11-29")).toBe(0); // a Sunday
    expect(isIsoDate("2026-02-30")).toBe(false);
  });

  it("builds the next invoice numbers in a format", () => {
    const f = {
      prefix: "INV",
      separator: "-",
      year: "YYYY" as const,
      client: "",
      start: 42,
      digits: 4,
    };
    expect(invoiceNumbers(f, 2026, 2)).toEqual(["INV-2026-0042", "INV-2026-0043"]);
    expect(invoiceNumbers({ ...f, year: "YY", client: "ACME", separator: "/" }, 2026, 1)).toEqual([
      "INV/26/ACME/0042",
    ]);
    expect(
      invoiceNumbers({ ...f, prefix: "", year: "none", digits: 1, start: 7 }, 2026, 1),
    ).toEqual(["7"]);
  });

  it("takes a discount off before tax, never below zero", () => {
    expect(discount(1000, "percent", 10, 20)).toEqual({
      off: 100,
      subtotal: 900,
      tax: 180,
      total: 1080,
    });
    expect(discount(100, "amount", 150, 0).subtotal).toBe(0);
  });

  it("turns markup into margin and back", () => {
    expect(fromMarkup(80, 25)).toMatchObject({ price: 100, profit: 20, marginPct: 20 });
    expect(fromPrice(80, 100)).toMatchObject({ profit: 20, markupPct: 25, marginPct: 20 });
    expect(fromMargin(80, 20)).toMatchObject({ price: 100, profit: 20, markupPct: 25 });
    expect(fromMargin(80, 100)).toBeNull();
  });

  it("splits a deposit and the balance", () => {
    expect(deposit(4800, "percent", 30)).toMatchObject({ deposit: 1440, balance: 3360 });
    expect(deposit(1000, "amount", 250)).toMatchObject({ deposit: 250, balance: 750, percent: 25 });
  });

  it("works out a progress billing with retainage", () => {
    // $200,000 contract, 40% complete, 10% retainage, $45,000 billed before.
    expect(retainage(200_000, 40, 10, 45_000)).toEqual({
      completed: 80_000,
      held: 8_000,
      earned: 72_000,
      due: 27_000,
      remaining: 120_000,
    });
  });

  it("adds sales tax and takes it out of a total", () => {
    expect(salesTax(100, 8.25, "add")).toEqual({ net: 100, tax: 8.25, total: 108.25 });
    expect(salesTax(108.25, 8.25, "remove")).toEqual({ net: 100, tax: 8.25, total: 108.25 });
  });

  it("explains 2/10 net 30", () => {
    const r = earlyDiscount(5000, 2, 10, 30, "2026-11-01");
    expect(r).toMatchObject({
      off: 100,
      pay: 4900,
      discountUntil: "2026-11-11",
      dueDate: "2026-12-01",
    });
    expect(r.annualPct!).toBeCloseTo(37.24, 2);
    expect(earlyDiscount(100, 2, 30, 30, "2026-11-01").annualPct).toBeNull();
  });

  it("prorates a monthly price three ways", () => {
    // 15–31 March of a 90/month plan: 17 of 31 days.
    expect(prorate(90, "month", "2026-03-15", "2026-03-31", "actual")!.amount).toBe(49.35);
    // 30-day months: the 15th to the month's end counts 16 days.
    expect(prorate(90, "month", "2026-03-15", "2026-03-31", "thirty")!.amount).toBe(48);
    expect(prorate(1200, "year", "2026-03-15", "2026-03-31", "daily365")!.amount).toBe(55.89);
    // Across months: 20 Jan–10 Feb 2026 at 310/month = 12/31 + 10/28 of 310.
    expect(prorate(310, "month", "2026-01-20", "2026-02-10", "actual")!.amount).toBe(230.71);
    expect(prorate(90, "month", "2026-03-15", "2026-03-01", "actual")).toBeNull();
  });

  it("works out fees, the gross-up and a surcharge", () => {
    expect(fee(100, 2.9, 0.3)).toEqual({ fee: 3.2, net: 96.8 });
    expect(grossUp(96.8, 2.9, 0.3)!.gross).toBe(100);
    const s = surcharge(100, 2.9, 0.3)!;
    expect(s.total).toBe(103.3);
    expect(fee(s.total, 2.9, 0.3).net).toBe(100);
    expect(grossUp(1, 100, 0)).toBeNull();
  });
});

describe("fees with a minimum or a cap", () => {
  it("caps and floors the fee, and grosses up to the cent", () => {
    expect(feeWith(2000, { percent: 1, fixed: 0, cap: 10 })).toEqual({ fee: 10, net: 1990 });
    expect(feeWith(50, { percent: 1, fixed: 0, min: 1 })).toEqual({ fee: 1, net: 49 });
    expect(grossUpWith(1990, { percent: 1, fixed: 0, cap: 10 })).toEqual({ gross: 2000, fee: 10 });
    expect(grossUpWith(49, { percent: 1, fixed: 0, min: 1 })).toEqual({ gross: 50, fee: 1 });
    for (const t of [1, 9.99, 100, 1234.56]) {
      const g = grossUpWith(t, { percent: 3.49, fixed: 0.49 })!;
      expect(feeWith(g.gross, { percent: 3.49, fixed: 0.49 }).net).toBeGreaterThanOrEqual(t);
      expect(feeWith(g.gross - 0.01, { percent: 3.49, fixed: 0.49 }).net).toBeLessThan(t);
    }
  });
});

describe("typed amounts per language (components/tools/kit.tsx)", () => {
  it("reads English and German number formats", async () => {
    const { amount } = await import("@/components/tools/kit");
    expect(amount("1,250.50")).toBe(1250.5);
    expect(amount("1,200")).toBe(1200);
    expect(amount("12,5")).toBe(12.5);
    expect(amount("1.250,50", "de-DE")).toBe(1250.5);
    expect(amount("1.200", "de-DE")).toBe(1200);
    expect(amount("12,5", "de-DE")).toBe(12.5);
    expect(amount("1 200,5", "fr-FR")).toBe(1200.5);
    expect(amount("-5", "de-DE")).toBe(0);
  });
});
