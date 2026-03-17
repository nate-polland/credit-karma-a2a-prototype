"use client";

import React, { useState } from "react";

export interface SavingsEnvelopePlanItem {
  label: string;
  amount: string;
}

export interface SavingsEnvelopeProps {
  /** Goal amount in dollars (e.g. 75000 for home) */
  goalAmount: number;
  /** Amount already funded (e.g. 30000) - progress bar fill */
  fundedAmount: number;
  /** Action plan checklist in View A */
  planItems: SavingsEnvelopePlanItem[];
  /** Text next to automation toggle in View B (e.g. "Transfer $500/month to Savings") */
  automationLabel: string;
  /** Callback when user clicks "Execute Plan" - switches to View B */
  onExecutePlan?: () => void;
  /** When true, show View B (e.g. when step advances to 5 from parent) */
  executed?: boolean;
  /** View B: goal name (e.g. "Euro-trip savings", "Home savings"). Default "Home savings". */
  goalName?: string;
  /** View B: target date string (e.g. "Sept 2026", "June 2029"). Default "June 2029". */
  targetDate?: string;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function formatCurrencyCompact(value: number): string {
  if (value >= 1000) return `$${value / 1000}K`;
  return formatCurrency(value);
}

/**
 * Savings envelope widget. View A: checklist + "Execute Plan" button.
 * View B: dynamic progress bar (fundedAmount/goalAmount) + automation toggle ON.
 */
export function SavingsEnvelope({
  goalAmount,
  fundedAmount,
  planItems,
  automationLabel,
  onExecutePlan,
  executed: executedProp,
  goalName = "Home savings",
  targetDate = "June 2029",
}: SavingsEnvelopeProps) {
  const [executedState, setExecutedState] = useState(false);
  const executed = executedProp !== undefined ? executedProp : executedState;

  const handleExecute = () => {
    setExecutedState(true);
    onExecutePlan?.();
  };

  const progressPercent = goalAmount > 0
    ? Math.min(100, (fundedAmount / goalAmount) * 100)
    : 0;

  return (
    <article
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
      aria-label="Credit Karma Savings plan"
    >
      {!executed ? (
        /* View A: Action plan checklist + Execute Plan button */
        <>
          <h2 className="font-sans text-base font-bold text-[#111827]">
            Recommended plan
          </h2>
          <ul className="mt-4 list-none space-y-3 p-0" role="list">
            {planItems.map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-3 font-sans text-sm text-[#111827]"
              >
                <span
                  className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 border-[#008600] bg-white text-[10px] font-bold text-[#008600]"
                  aria-hidden
                >
                  ✓
                </span>
                <span className="flex-1">{item.label}</span>
                <span className="font-semibold text-[#111827]">{item.amount}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={handleExecute}
            className="mt-6 w-full rounded-full bg-[#008600] py-3 font-sans text-sm font-semibold text-white transition-opacity hover:opacity-95 active:opacity-90"
          >
            Execute Plan
          </button>
        </>
      ) : (
        /* View B: Intuit Money Savings envelope — matches 06-envelope-view-b: goal name, $X/$Y, progress bar, target date, See details */
        <>
          <h2 className="font-sans text-base font-bold text-[#111827]">
            Intuit Money Savings envelope
          </h2>
          <h3 className="mt-3 font-sans text-base font-bold text-[#111827]">
            {goalName}
          </h3>
          <div className="mt-1 flex items-baseline justify-between gap-2">
            <span className="font-sans text-lg font-bold text-[#111827]">
              {formatCurrency(fundedAmount)} / {formatCurrency(goalAmount)}
            </span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full transition-[width] duration-500 ease-out"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: "#008600",
              }}
              role="progressbar"
              aria-valuenow={fundedAmount}
              aria-valuemin={0}
              aria-valuemax={goalAmount}
            />
          </div>
          <p className="mt-2 font-sans text-sm text-[#6B7280]">
            Target date: {targetDate}
          </p>
          <button
            type="button"
            className="mt-4 w-full rounded-2xl bg-[#008600] py-3 font-sans text-sm font-semibold text-white transition-opacity hover:opacity-95 active:opacity-90"
          >
            See details
          </button>
        </>
      )}
    </article>
  );
}
