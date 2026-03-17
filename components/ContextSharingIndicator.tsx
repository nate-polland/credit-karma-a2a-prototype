"use client";

import React, { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";

const DEFAULT_PHASES = [
  "Sharing context with Credit Karma...",
  "Credit Karma is analyzing your spending...",
  "Credit Karma is highlighting recurring transactions...",
];

const PHASE_INTERVAL_MS = 1500;

export interface ContextSharingIndicatorProps {
  /** Override phases (e.g. step 3: ["Credit Karma is calculating your savings allocation..."]) */
  phases?: string[];
}

/**
 * Inline chat element (no bubble) showing a thinking phase with cycling copy.
 * Uses text-secondary and global typography. Cycles every 1.5s; single phase = static text.
 */
export function ContextSharingIndicator({
  phases = DEFAULT_PHASES,
}: ContextSharingIndicatorProps) {
  const [phaseIndex, setPhaseIndex] = useState(0);

  useEffect(() => {
    if (phases.length <= 1) return;
    const id = setInterval(() => {
      setPhaseIndex((i) => (i + 1) % phases.length);
    }, PHASE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [phases.length]);

  const text = phases[phaseIndex] ?? phases[0];

  return (
    <div
      className="flex items-center gap-2 font-body text-[15px] text-[#6B7280]"
      role="status"
      aria-live="polite"
      aria-label={text}
    >
      <Sparkles
        className="h-4 w-4 flex-shrink-0 text-[#6B7280]"
        strokeWidth={2}
        aria-hidden
      />
      <span>{text}</span>
    </div>
  );
}
