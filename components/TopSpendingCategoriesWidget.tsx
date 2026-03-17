"use client";

import React from "react";
import { Triangle } from "lucide-react";

const PRIMARY_GREEN = "#008600";
const ALERT_RED = "#FF818C";

export interface SpendingCategoryRow {
  category: string;
  amount: string;
  transactions: string;
  changeFromLastMonth: string;
}

export interface TopSpendingCategoriesWidgetProps {
  title: string;
  totalSpent: string;
  totalLabel?: string;
  categories: SpendingCategoryRow[];
  attribution?: string;
  ctaLabel?: string;
}

const DEFAULT_CATEGORIES: SpendingCategoryRow[] = [
  { category: "Food & Dining", amount: "$350", transactions: "24 transactions", changeFromLastMonth: "$250 from last month" },
  { category: "Gas", amount: "$400", transactions: "12 transactions", changeFromLastMonth: "$250 from last month" },
  { category: "Shopping", amount: "$300", transactions: "20 transactions", changeFromLastMonth: "$250 from last month" },
];

/**
 * Credit Karma top spending categories widget.
 * Shows total spent and category rows with trend (e.g. ▲ $250 from last month).
 */
export function TopSpendingCategoriesWidget({
  title,
  totalSpent,
  totalLabel = "Total spent",
  categories = DEFAULT_CATEGORIES,
  attribution = "Based on transactions from Chase Freedom Unlimited and Citi Double Cash",
  ctaLabel = "See spending details",
}: TopSpendingCategoriesWidgetProps) {
  return (
    <article
      className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
      aria-label={`Credit Karma widget: ${title}`}
    >
      <div className="mb-4 flex items-center gap-2">
        <div
          className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
          style={{ backgroundColor: PRIMARY_GREEN }}
          aria-hidden
        >
          ck
        </div>
        <span className="font-sans text-sm font-semibold text-[#6B7280]">
          Credit Karma
        </span>
      </div>

      <h2 className="font-sans text-base font-bold text-[#111827]">{title}</h2>
      <p className="mt-1 font-sans text-3xl font-bold tracking-tight text-[#111827]">
        {totalSpent}
      </p>
      <p className="mt-0.5 font-sans text-sm text-[#6B7280]">{totalLabel}</p>

      <h3 className="mt-5 font-sans text-sm font-bold text-[#111827]">
        Top spending categories
      </h3>
      <ul className="mt-3 space-y-4">
        {categories.map((row, i) => (
          <li key={i} className="flex flex-col gap-0.5">
            <div className="flex items-start justify-between gap-2">
              <span className="font-sans text-sm font-semibold text-[#111827]">
                {row.category}
              </span>
              <span className="font-sans text-sm font-semibold text-[#111827]">
                {row.amount}
              </span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="font-sans text-xs text-[#6B7280]">
                {row.transactions}
              </span>
              <span className="flex items-center gap-1 font-sans text-xs" style={{ color: ALERT_RED }}>
                <Triangle className="h-3 w-3 flex-shrink-0" fill="currentColor" aria-hidden />
                {row.changeFromLastMonth}
              </span>
            </div>
          </li>
        ))}
      </ul>

      {attribution && (
        <p className="mt-4 font-sans text-xs text-[#6B7280]">{attribution}</p>
      )}

      <button
        type="button"
        className="mt-4 w-full rounded-full py-3 font-sans text-sm font-semibold text-white transition-opacity hover:opacity-95 active:opacity-90"
        style={{ backgroundColor: PRIMARY_GREEN }}
      >
        {ctaLabel}
      </button>
    </article>
  );
}
