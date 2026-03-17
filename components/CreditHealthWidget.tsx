"use client";

import React from "react";
import { ChevronDown, Triangle } from "lucide-react";

export type FactorStatus = "Excellent" | "Good" | "Fair" | "Needs work";
export type FactorImpact = "High impact" | "Medium impact" | "Low impact";

export interface CreditFactor {
  label: string;
  status: FactorStatus;
  impact: FactorImpact;
  /** Dot color: "primary-green" | "warning-yellow" | "alert-red" */
  dotColor: "primary-green" | "warning-yellow" | "alert-red";
  /** e.g. "No change today" or "▲ 35% today" */
  dailyChange?: string;
}

const SCORE_SEGMENTS = [
  { label: "Poor", width: 20, color: "#FF818C" },
  { label: "Fair", width: 20, color: "#EAB308" },
  { label: "Good", width: 20, color: "#86efac" },
  { label: "Very good", width: 20, color: "#22c55e" },
  { label: "Excellent", width: 20, color: "#008600" },
];

/** Blueprint: 6 factors with statuses, dot colors, and daily change */
const DEFAULT_FACTORS: CreditFactor[] = [
  { label: "Credit utilization", status: "Fair", impact: "High impact", dotColor: "warning-yellow", dailyChange: "▲ 35% today" },
  { label: "Payment history", status: "Excellent", impact: "High impact", dotColor: "primary-green", dailyChange: "No change today" },
  { label: "Derogatory marks", status: "Excellent", impact: "High impact", dotColor: "primary-green", dailyChange: "No change today" },
  { label: "Credit age", status: "Good", impact: "Medium impact", dotColor: "primary-green", dailyChange: "No change today" },
  { label: "Total accounts", status: "Needs work", impact: "Low impact", dotColor: "alert-red", dailyChange: "No change today" },
  { label: "Hard inquiries", status: "Excellent", impact: "Low impact", dotColor: "primary-green", dailyChange: "No change today" },
];

const DOT_COLORS = {
  "primary-green": "#008600",
  "warning-yellow": "#EAB308",
  "alert-red": "#FF818C",
} as const;

export interface CreditHealthWidgetProps {
  factors?: CreditFactor[];
  /** Segment index over which to show the triangle (0 = Poor, 1 = Fair, ...) */
  scoreSegmentIndex?: number;
  /** Prominent score (e.g. 652); when set, shows "Credit score" + TransUnion + change */
  score?: number;
  scoreSubtitle?: string;
  /** e.g. "24 pts today" */
  scoreChangeLabel?: string;
  /** true = down triangle (orange), false = up */
  scoreChangeDown?: boolean;
}

/**
 * Credit score range + factor grid. Data-driven; triangle anchored over specified segment.
 */
export function CreditHealthWidget({
  factors = DEFAULT_FACTORS,
  scoreSegmentIndex = 1,
  score,
  scoreSubtitle = "Provided by TransUnion",
  scoreChangeLabel,
  scoreChangeDown = true,
}: CreditHealthWidgetProps) {
  const totalWidth = SCORE_SEGMENTS.reduce((s, seg) => s + seg.width, 0);
  let triangleLeftPercent = 0;
  for (let i = 0; i < scoreSegmentIndex; i++) {
    triangleLeftPercent += (SCORE_SEGMENTS[i].width / totalWidth) * 100;
  }
  triangleLeftPercent += (SCORE_SEGMENTS[scoreSegmentIndex].width / totalWidth) * 50; // center of segment
  const showScoreBlock = score !== undefined;

  return (
    <article
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
      aria-label="Credit health and score factors"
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

      <h2 className="font-sans text-base font-bold text-[#111827]">
        Credit score
      </h2>
      {showScoreBlock && (
        <>
          <p className="mt-0.5 font-sans text-sm text-[#6B7280]">{scoreSubtitle}</p>
          <p className="mt-1 font-sans text-4xl font-bold tracking-tight text-[#111827]">
            {score}
          </p>
          {scoreChangeLabel && (
            <div className="mt-1 flex items-center gap-1.5">
              {scoreChangeDown ? (
                <ChevronDown className="h-4 w-4 flex-shrink-0" style={{ color: "#EA580C" }} strokeWidth={2.5} fill="currentColor" aria-hidden />
              ) : (
                <Triangle className="h-4 w-4 flex-shrink-0" style={{ color: "#EA580C" }} fill="currentColor" aria-hidden />
              )}
              <span className="font-sans text-sm font-medium" style={{ color: "#EA580C" }}>
                {scoreChangeLabel}
              </span>
            </div>
          )}
        </>
      )}

      {/* Segmented bar + triangle positioned over "Fair" */}
      <div className="relative mt-3">
        <div className="flex h-4 w-full overflow-hidden rounded-full">
          {SCORE_SEGMENTS.map((seg) => (
            <div
              key={seg.label}
              className="h-full flex-shrink-0"
              style={{
                width: `${(seg.width / totalWidth) * 100}%`,
                backgroundColor: seg.color,
              }}
              aria-hidden
            />
          ))}
        </div>
        <div
          className="absolute top-4 -translate-x-1/2"
          style={{ left: `${triangleLeftPercent}%` }}
          aria-hidden
        >
          <ChevronDown className="h-5 w-5 text-[#111827]" strokeWidth={2.5} fill="currentColor" />
        </div>
      </div>
      <p className="mt-4 text-center font-sans text-sm font-semibold text-[#111827]">
        Fair
      </p>

      {/* Factor grid: 2 cols, 6 rows; optional daily change */}
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6">
        {factors.map((f, i) => (
          <div key={i} className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
                style={{ backgroundColor: DOT_COLORS[f.dotColor] }}
                aria-hidden
              />
              <span className="font-sans text-sm font-medium text-[#111827]">
                {f.label}
              </span>
            </div>
            <div className="pl-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-sans text-xs font-semibold text-[#111827]">{f.status}</span>
                <span className="font-sans text-xs text-[#6B7280]">{f.impact}</span>
              </div>
              {f.dailyChange && (
                <p className="mt-0.5 font-sans text-xs text-[#6B7280]">{f.dailyChange}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="mt-6 w-full rounded-full py-3 font-sans text-sm font-semibold text-white transition-opacity hover:opacity-95 active:opacity-90"
        style={{ backgroundColor: "#008600" }}
      >
        See score details
      </button>
    </article>
  );
}
