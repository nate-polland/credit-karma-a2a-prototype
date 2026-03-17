"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";
import { Triangle } from "lucide-react";

export interface CategorySpendingMonth {
  month: string;
  value: number;
  /** Current period uses brand green #008600; others use muted light green */
  isCurrent?: boolean;
}

export interface CategorySpendingWidgetProps {
  /** e.g. "Food & dining spending" */
  title: string;
  /** e.g. "Jan 1-Jan 31" */
  periodLabel: string;
  /** Total amount for the period (e.g. 1996) */
  totalAmount: number;
  /** Trend delta, e.g. 514 for "+$514 since last month" */
  trendAmount: number;
  /** e.g. "since last month" */
  trendLabel: string;
  /** Monthly values for the bar chart; heights scale from max value in this array */
  months: CategorySpendingMonth[];
  /** Footnote text */
  dataSource: string;
  onSeeDetails?: () => void;
}

const PRIMARY_GREEN = "#008600";
const MUTED_GREEN = "#86efac"; /* green-300 equivalent for prior months */
const GERALDINE = "#FF818C";

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Category spending widget (Reference 08). Dynamic vertical bar chart;
 * bar heights scale from the max value in the data. Current month uses
 * brand green, prior months use muted green.
 */
export function CategorySpendingWidget({
  title,
  periodLabel,
  totalAmount,
  trendAmount,
  trendLabel,
  months,
  dataSource,
  onSeeDetails,
}: CategorySpendingWidgetProps) {
  const maxValue = Math.max(
    ...months.map((m) => m.value),
    1
  );
  const chartData = months.map((m) => ({
    ...m,
    label: formatCurrency(m.value),
  }));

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
        <p className="mt-0.5 font-sans text-sm text-[#111827]">{periodLabel}</p>
        <p className="mt-1 font-sans text-3xl font-bold tracking-tight text-[#111827]">
          {formatCurrency(totalAmount)}
        </p>
        <div className="mt-1 flex items-center gap-1.5">
          <Triangle
            className="h-4 w-4 flex-shrink-0"
            style={{ fill: GERALDINE, color: GERALDINE }}
            aria-hidden
          />
          <span
            className="font-sans text-sm"
            style={{ color: GERALDINE }}
          >
            {formatCurrency(Math.abs(trendAmount))} {trendLabel}
          </span>
        </div>
      </header>

      <div
        className="mt-6 h-[200px] w-full"
        role="img"
        aria-label={`Spending by month: ${chartData.map((d) => `${d.month} ${d.label}`).join(", ")}`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 28, right: 8, left: 8, bottom: 4 }}
          >
            <YAxis type="number" domain={[0, maxValue]} hide />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6B7280", fontSize: 12 }}
              dy={8}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={48}>
              <LabelList
                dataKey="label"
                position="top"
                style={{ fill: "#111827", fontSize: 12, fontFamily: "system-ui" }}
              />
              {chartData.map((d, i) => (
                <Cell
                  key={i}
                  fill={d.isCurrent ? PRIMARY_GREEN : MUTED_GREEN}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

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
