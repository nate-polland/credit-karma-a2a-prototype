"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

const PRIMARY_GREEN = "#008600";
const SPENDING_GREEN = "#86efac";

export interface CashFlowWeek {
  label: string;
  income: number;
  spending: number;
}

export interface CashFlowWidgetProps {
  title: string;
  weeks: CashFlowWeek[];
}

const DEFAULT_WEEKS: CashFlowWeek[] = [
  { label: "1/12 - 1/18", income: 420, spending: 380 },
  { label: "1/19 - 1/25", income: 450, spending: 400 },
  { label: "1/26 - 2/1", income: 520, spending: 340 },
  { label: "2/2 - 2/8", income: 580, spending: 280 },
  { label: "2/9 - 2/15", income: 620, spending: 440 },
];

/**
 * Credit Karma cash flow widget: weekly income vs spending bar chart.
 * Darker green = Income, lighter green = Spending.
 */
export function CashFlowWidget({ title, weeks = DEFAULT_WEEKS }: CashFlowWidgetProps) {
  const maxVal = Math.max(
    ...weeks.flatMap((w) => [w.income, w.spending]),
    1
  );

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

      <div
        className="mt-4 h-[220px] w-full"
        role="img"
        aria-label={weeks.map((w) => `${w.label} Income ${w.income} Spending ${w.spending}`).join(", ")}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={weeks}
            margin={{ top: 8, right: 8, left: 8, bottom: 4 }}
            barGap={4}
            barCategoryGap="20%"
          >
            <YAxis type="number" domain={[0, maxVal]} hide />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6B7280", fontSize: 11 }}
              dy={8}
            />
            <Bar dataKey="income" name="Income" radius={[2, 2, 0, 0]} maxBarSize={28} fill={PRIMARY_GREEN} />
            <Bar dataKey="spending" name="Spending" radius={[2, 2, 0, 0]} maxBarSize={28} fill={SPENDING_GREEN} />
            <Tooltip content={() => null} />
            <Legend
              wrapperStyle={{ paddingTop: 8 }}
              formatter={() => null}
              content={() => (
                <div className="flex items-center justify-start gap-4 font-sans text-xs text-[#6B7280]">
                  <span className="flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: PRIMARY_GREEN }}
                      aria-hidden
                    />
                    Income
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: SPENDING_GREEN }}
                      aria-hidden
                    />
                    Spending
                  </span>
                </div>
              )}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}
