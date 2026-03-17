"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from "recharts";

/* spendingv2 spec — matches v2 reference: Income primary-green, Spending yellow-orange, Net Cash dark green / reddish-brown */
const INCOME_COLOR = "#008600";
const SPENDING_COLOR = "#F59E0B";
const NET_CASH_POSITIVE_COLOR = "#388E3C";
const NET_CASH_NEGATIVE_COLOR = "#BF360C";

export interface CashFlowSummaryWeek {
  label: string;
  income: number;
  spending: number;
  netCash: number;
}

export interface CashFlowSummaryWidgetProps {
  title?: string;
  weeks?: CashFlowSummaryWeek[];
}

/** Matches v2 reference spendingv2.png: Jan 4 - Mar 3 cash flow, Income / Spending / Net Cash grouped bars */
const DEFAULT_WEEKS: CashFlowSummaryWeek[] = [
  { label: "1/4", income: 800, spending: 920, netCash: -120 },
  { label: "1/11", income: 950, spending: 700, netCash: 250 },
  { label: "1/18", income: 880, spending: 750, netCash: 130 },
  { label: "1/25", income: 720, spending: 980, netCash: -260 },
  { label: "2/2", income: 760, spending: 820, netCash: -60 },
  { label: "2/9", income: 1020, spending: 800, netCash: 220 },
  { label: "2/16", income: 900, spending: 780, netCash: 120 },
  { label: "2/24", income: 680, spending: 900, netCash: -220 },
];

function getDomain(weeks: CashFlowSummaryWeek[]) {
  let min = 0;
  let max = 0;
  weeks.forEach((w) => {
    min = Math.min(min, w.netCash, w.income - w.spending);
    max = Math.max(max, w.income, w.spending, w.netCash);
  });
  const padding = Math.max(50, (max - min) * 0.1);
  return [min - padding, max + padding] as [number, number];
}

/**
 * Cash flow summary widget (spendingv2): grouped bar chart — Income, Spending, Net Cash by week.
 * Use ToolCallHeader above this widget.
 */
export function CashFlowSummaryWidget({
  title = "Jan 4 - Mar 3 cash flow",
  weeks = DEFAULT_WEEKS,
}: CashFlowSummaryWidgetProps) {
  const domain = getDomain(weeks);

  return (
    <article
      className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
      aria-label={`Credit Karma widget: ${title}`}
    >
      <h2 className="font-sans text-base font-bold text-[#111827]">{title}</h2>

      <div
        className="mt-4 h-[220px] w-full"
        role="img"
        aria-label={weeks.map((w) => `${w.label} Income ${w.income} Spending ${w.spending} Net ${w.netCash}`).join(", ")}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={weeks}
            margin={{ top: 8, right: 8, left: 8, bottom: 4 }}
            barGap={4}
            barCategoryGap="15%"
          >
            <YAxis
              type="number"
              domain={domain}
              hide
            />
            <ReferenceLine y={0} stroke="#e5e7eb" strokeWidth={1} />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6B7280", fontSize: 11 }}
              dy={8}
            />
            <Bar
              dataKey="income"
              name="Income"
              radius={[2, 2, 0, 0]}
              maxBarSize={24}
              fill={INCOME_COLOR}
              style={{ fill: INCOME_COLOR }}
            />
            <Bar
              dataKey="spending"
              name="Spending"
              radius={[2, 2, 0, 0]}
              maxBarSize={24}
              fill={SPENDING_COLOR}
              style={{ fill: SPENDING_COLOR }}
            />
            <Bar
              dataKey="netCash"
              name="Net Cash"
              radius={[2, 2, 0, 0]}
              maxBarSize={24}
              fill={NET_CASH_POSITIVE_COLOR}
            >
              {weeks.map((entry, index) => (
                <Cell
                  key={index}
                  fill={entry.netCash >= 0 ? NET_CASH_POSITIVE_COLOR : NET_CASH_NEGATIVE_COLOR}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-6 font-sans text-xs text-[#6B7280]">
        <span className="flex items-center gap-1.5">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: INCOME_COLOR }}
            aria-hidden
          />
          Income
        </span>
        <span className="flex items-center gap-1.5">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: SPENDING_COLOR }}
            aria-hidden
          />
          Spending
        </span>
        <span className="flex items-center gap-1.5">
          <span
            className="h-2.5 w-2.5 rounded-full border border-gray-300"
            style={{ background: `linear-gradient(to bottom, ${NET_CASH_POSITIVE_COLOR} 50%, ${NET_CASH_NEGATIVE_COLOR} 50%)` }}
            aria-hidden
          />
          Net Cash
        </span>
      </div>
    </article>
  );
}
