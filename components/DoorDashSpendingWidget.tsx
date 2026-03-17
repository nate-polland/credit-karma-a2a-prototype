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

const PRIMARY_GREEN = "#008600";
const MUTED_GREEN = "#86efac";

export interface VerticalBarMonth {
  month: string;
  value: number;
  isCurrent?: boolean;
}

export interface DoorDashSpendingWidgetProps {
  title: string;
  totalAmount: number;
  trendAmount: number;
  trendLabel: string;
  months: VerticalBarMonth[];
  /** Optional transaction rows (e.g. January 2026, December 2025) */
  transactions?: { period: string; count: string; amount: string; avg: string }[];
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

const DEFAULT_DATA: DoorDashSpendingWidgetProps = {
  title: "Your DoorDash spending",
  totalAmount: 1080,
  trendAmount: 956,
  trendLabel: "from last month",
  months: [
    { month: "Aug", value: 116 },
    { month: "Sep", value: 133 },
    { month: "Oct", value: 76 },
    { month: "Nov", value: 98 },
    { month: "Dec", value: 124 },
    { month: "Jan 26", value: 1080, isCurrent: true },
  ],
  transactions: [
    { period: "January 2026", count: "16 transactions", amount: "$1,080", avg: "$68 avg purchase" },
    { period: "December 2025", count: "2 transactions", amount: "$124", avg: "$62 avg purchase" },
  ],
};

/**
 * Credit Karma vertical bar widget (e.g. DoorDash). Data-driven: bar heights
 * scale from max value; current month uses primary green, others muted green.
 */
export function DoorDashSpendingWidget(props?: Partial<DoorDashSpendingWidgetProps>) {
  const {
    title,
    totalAmount,
    trendAmount,
    trendLabel,
    months,
    transactions,
  } = { ...DEFAULT_DATA, ...props };

  const chartData = months.map((m) => ({
    ...m,
    label: formatCurrency(m.value),
  }));
  const maxValue = Math.max(...months.map((m) => m.value), 1);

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
        {formatCurrency(totalAmount)}
      </p>

      <div className="mt-1 flex items-center gap-1.5">
        <Triangle
          className="h-4 w-4 flex-shrink-0"
          style={{ fill: "#FF818C", color: "#FF818C" }}
          aria-hidden
        />
        <span className="font-sans text-sm" style={{ color: "#FF818C" }}>
          {formatCurrency(trendAmount)} {trendLabel}
        </span>
      </div>

      <div
        className="mt-6 h-[220px] w-full"
        role="img"
        aria-label={chartData.map((d) => `${d.month} ${d.label}`).join(", ")}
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
            <Bar dataKey="value" radius={[2, 2, 0, 0]} maxBarSize={40}>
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

      {transactions && transactions.length > 0 && (
        <div className="mt-6 border-t border-gray-200">
          {transactions.map((row, i) => (
            <div
              key={i}
              className={`flex items-start justify-between py-3 ${i < transactions.length - 1 ? "border-b border-gray-100" : ""}`}
            >
              <div>
                <p className="font-sans text-sm font-semibold text-[#111827]">
                  {row.period}
                </p>
                <p className="mt-0.5 font-sans text-xs text-[#6B7280]">
                  {row.count}
                </p>
              </div>
              <div className="text-right">
                <p className="font-sans text-sm font-semibold text-[#111827]">
                  {row.amount}
                </p>
                <p className="mt-0.5 font-sans text-xs text-[#6B7280]">
                  {row.avg}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
