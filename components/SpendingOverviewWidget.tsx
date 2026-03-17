"use client";

import React from "react";

export interface SpendingCategory {
  name: string;
  amount: number;
  color: string;
}

export interface SpendingOverviewWidgetProps {
  /** e.g. "Spending overview (Jan 1-Jan 31)" */
  title: string;
  /** Total amount in dollars (e.g. 6917) */
  totalAmount: number;
  /** e.g. "Total spending" */
  totalLabel: string;
  /** Categories for the bar and list; order matches bar segments */
  categories: SpendingCategory[];
  /** Footnote text, e.g. "Data from Blue Cash Card from American Express, Citi Double Cash, Wells Fargo checking" */
  dataSource: string;
  /** Optional handler for the CTA */
  onSeeDetails?: () => void;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Spending overview widget (Reference 07). Dynamic horizontal stacked bar and
 * category list driven by props. No hardcoded widths.
 */
export function SpendingOverviewWidget({
  title,
  totalAmount,
  totalLabel,
  categories,
  dataSource,
  onSeeDetails,
}: SpendingOverviewWidgetProps) {
  return (
    <article
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
      aria-label={title}
    >
      <div className="mb-4 flex items-center gap-2">
        <div
          className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
          style={{ backgroundColor: "#008600" }}
          aria-hidden
        >
          ck
        </div>
        <span className="font-sans text-sm font-semibold text-[#6B7280]">
          Credit Karma
        </span>
      </div>
      <header>
        <h2 className="font-sans text-base font-bold text-[#111827]">{title}</h2>
        <p className="mt-1 font-sans text-3xl font-bold tracking-tight text-[#111827]">
          {formatCurrency(totalAmount)}
        </p>
        <p className="mt-0.5 font-sans text-sm text-[#6B7280]">{totalLabel}</p>
      </header>

      <section className="mt-6" aria-label="Top spending categories">
        <h3 className="font-sans text-base font-bold text-[#111827]">
          Top spending categories
        </h3>
        <div
          className="mt-2 flex h-3 w-full overflow-hidden rounded-full"
          style={{ gap: "2px" }}
          role="img"
          aria-label={`Spending by category: ${categories.map((c) => `${c.name} ${formatCurrency(c.amount)}`).join(", ")}`}
        >
          {categories.map((cat, i) => (
            <div
              key={i}
              className="h-full min-w-0 flex-shrink rounded-sm transition-opacity"
              style={{
                flexGrow: cat.amount,
                flexBasis: 0,
                backgroundColor: cat.color,
              }}
              title={`${cat.name}: ${formatCurrency(cat.amount)}`}
            />
          ))}
        </div>

        <ul className="mt-4 list-none p-0" role="list">
          {categories.map((cat, i) => (
            <li
              key={i}
              className="flex items-center justify-between border-b border-gray-100 py-2.5 last:border-b-0"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
                  style={{ backgroundColor: cat.color }}
                  aria-hidden
                />
                <span className="font-sans text-sm text-[#111827]">
                  {cat.name}
                </span>
              </div>
              <span className="font-sans text-sm font-medium text-[#111827]">
                {formatCurrency(cat.amount)}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-4 font-sans text-xs text-[#6B7280]">{dataSource}</p>

      <button
        type="button"
        onClick={onSeeDetails}
        className="mt-4 w-full rounded-full bg-[#008600] py-3 font-sans text-sm font-semibold text-white transition-opacity hover:opacity-95 active:opacity-90"
      >
        See spending details
      </button>
    </article>
  );
}
