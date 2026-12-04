"use client";

import { useId, useState } from "react";
import { InvoicePaper, LineItems, PaperLabel } from "@/components/ui/invoice";
import { cx } from "@/components/ui/cx";
import { CHROME } from "@/lib/i18n/chrome";
import type { Locale } from "@/lib/i18n/config";
import type { AffiliateDict } from "@/lib/i18n/pages/affiliate/en";
import { AFFILIATE } from "./config";
import { affiliateAmount, affiliateCount } from "./money";

const MIN = 1;
const MAX = 2000;
const { commission, plans } = AFFILIATE;

const fill = (s: string, v: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? String(v[k]) : m));

/** Earnings calculator, written as a statement (ROADMAP chunk 24c), in the page's language. */
export function AffiliateCalculator({
  t,
  locale = "en",
}: {
  t: AffiliateDict["calc"];
  locale?: Locale;
}) {
  const money = (n: number) => affiliateAmount(n, locale);
  const [referrals, setReferrals] = useState(100);
  const [planIndex, setPlanIndex] = useState(plans.length - 1);
  const sliderId = useId();

  const plan = plans[planIndex] ?? plans[0]!;
  const perSub = (plan.price * commission) / 100;
  const monthly = perSub * referrals;

  return (
    <InvoicePaper highlight edge="perforated" className="p-6 sm:p-8">
      <PaperLabel>{t.label}</PaperLabel>

      <div className="mt-6 grid gap-6">
        <fieldset>
          <legend className="text-small text-ink mb-2 font-bold">{t.planLegend}</legend>
          <div className="bg-tint ring-line inline-flex gap-1 rounded-xl p-1 ring-1">
            {plans.map((p, i) => (
              <button
                key={p.name}
                type="button"
                aria-pressed={planIndex === i}
                onClick={() => setPlanIndex(i)}
                className={cx(
                  "text-small focus-visible:focus-ring rounded-lg px-4 py-2 font-bold transition-colors duration-150",
                  planIndex === i ? "bg-surface text-ink shadow-soft" : "text-muted hover:text-ink",
                )}
              >
                {p.name} · {money(p.price)}
                {t.perMonth}
              </button>
            ))}
          </div>
        </fieldset>
        <div>
          <div className="text-small flex justify-between">
            <label htmlFor={sliderId} className="text-ink font-bold">
              {t.subscribers}
            </label>
            <output htmlFor={sliderId} className="text-ink font-bold tabular-nums">
              {affiliateCount(referrals, locale)}
            </output>
          </div>
          <input
            id={sliderId}
            type="range"
            min={MIN}
            max={MAX}
            value={referrals}
            onChange={(e) => setReferrals(Number(e.target.value))}
            className="accent-brand-600 mt-3 w-full"
          />
        </div>
      </div>

      <LineItems
        className="mt-8"
        items={[
          {
            description: fill(t.ofPlan, { c: commission, plan: plan.name }),
            detail: fill(t.perSubscriber, { price: money(plan.price) }),
            amount: money(perSub),
          },
          {
            description: fill(t.times, { k: affiliateCount(referrals, locale) }),
            detail: t.timesDetail,
            amount: money(monthly),
          },
        ]}
        headers={CHROME[locale].invoice}
        totals={[{ label: t.perYear, amount: money(monthly * 12) }]}
        total={{ label: t.total, amount: money(monthly) }}
      />
      <p className="text-small text-subtle mt-4">{fill(t.note, { c: commission })}</p>
    </InvoicePaper>
  );
}
