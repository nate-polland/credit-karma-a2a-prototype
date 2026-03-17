"use client";

import React from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

/** Design tokens: primary-green, alert-red (Geraldine for negative trend), text-primary, text-secondary */
const PRIMARY_GREEN = "#008600";
const ALERT_RED = "#FF818C";
const TEXT_PRIMARY = "#111827";
const TEXT_SECONDARY = "#6B7280";

/** CCU reference: Excellent / Good / Fair / Needs work — equal-width segments, Karma green → alert red */
const SEGMENTS = [
  { label: "Excellent", range: "0-9%", color: "#166534" },
  { label: "Good", range: "10-29%", color: "#22c55e" },
  { label: "Fair", range: "30-49%", color: "#EAB308" },
  { label: "Needs work", range: "50-100%", color: "#FF818C" },
] as const;

export interface CreditCardUsageWidgetProps {
  usagePercent?: number;
  changePercent?: number;
  usedAmount?: number;
  limitAmount?: number;
  /** Segment index for the arrow (0 = Excellent, 1 = Good, 2 = Fair, 3 = Needs work) */
  segmentIndex?: number;
  statusLabel?: string;
  reportDate?: string;
}

/**
 * Credit card usage widget (CCU): utilization %, trend, segmented bar, legend.
 * Matches v2 reference CCU.png. Use ToolCallHeader above. No extra border — same treatment as other v2 widgets (rounded-2xl shadow-sm).
 */
export function CreditCardUsageWidget({
  usagePercent = 35,
  changePercent = 15,
  usedAmount = 4200,
  limitAmount = 12000,
  segmentIndex = 2,
  statusLabel = "Fair • High impact",
  reportDate = "Provided by TransUnion credit report on Mar 10",
}: CreditCardUsageWidgetProps) {
  const formatCurrency = (n: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  return (
    <article
      className="w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
      style={{ padding: "1rem 1.25rem" }}
      aria-label="Credit Karma Credit card usage"
    >
      <h2 className="font-sans text-[15px] font-bold leading-snug" style={{ color: TEXT_PRIMARY }}>
        Credit card usage
      </h2>
      <p className="mt-0.5 font-sans text-[11px] leading-snug" style={{ color: TEXT_SECONDARY }}>
        {reportDate}
      </p>

      <div className="mt-2.5 flex flex-wrap items-baseline gap-1.5">
        <span className="font-sans text-[18px] font-bold tracking-tight" style={{ color: TEXT_PRIMARY }}>
          {usagePercent}%
        </span>
        <span className="flex items-center gap-1 font-sans text-[13px] font-medium" style={{ color: ALERT_RED }}>
          <ChevronUp className="h-3.5 w-3.5 flex-shrink-0" strokeWidth={2.5} aria-hidden />
          {changePercent}% since Jan 28
        </span>
      </div>
      <p className="mt-0.5 font-sans text-[13px] leading-snug" style={{ color: TEXT_SECONDARY }}>
        {formatCurrency(usedAmount)} of {formatCurrency(limitAmount)} limit
      </p>

      {/* Segmented bar with arrow (4 equal segments) */}
      <div className="relative mt-3">
        <div
          className="absolute top-0 flex -translate-y-full flex-col items-center"
          style={{ left: `${(segmentIndex + 0.5) * 25}%`, transform: "translate(-50%, -100%)" }}
          aria-hidden
        >
          <ChevronDown className="h-3.5 w-3.5" style={{ color: TEXT_PRIMARY }} strokeWidth={2.5} />
        </div>
        <div className="flex h-2.5 w-full overflow-hidden rounded-full">
          {SEGMENTS.map((s) => (
            <div
              key={s.label}
              className="h-full flex-1 min-w-0"
              style={{ backgroundColor: s.color }}
              aria-hidden
            />
          ))}
        </div>
        <p className="mt-1 text-center font-sans text-[13px] font-medium" style={{ color: TEXT_PRIMARY }}>
          {statusLabel}
        </p>
      </div>

      {/* Legend */}
      <ul className="mt-4 list-none space-y-1.5 p-0" role="list">
        {SEGMENTS.map((s) => (
          <li key={s.label} className="flex items-center gap-2 font-sans text-[13px]">
            <span
              className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
              style={{ backgroundColor: s.color }}
              aria-hidden
            />
            <span style={{ color: TEXT_PRIMARY }}>{s.label}</span>
            <span style={{ color: TEXT_SECONDARY }}>{s.range}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="mt-3 w-full rounded-xl py-2.5 font-sans text-[13px] font-semibold text-white transition-opacity hover:opacity-95 active:opacity-90"
        style={{ backgroundColor: PRIMARY_GREEN }}
      >
        See factor details
      </button>
    </article>
  );
}
