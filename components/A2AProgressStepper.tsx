"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Check, Loader2, ChevronDown, ChevronUp } from "lucide-react";

export type StepStatus = "pending" | "active" | "complete";

export interface A2AStep {
  label: string;
}

export interface A2AProgressStepperProps {
  /** Step labels; status is driven internally (pending → active → complete in sequence) */
  steps: A2AStep[];
  /** High-level header text (e.g. "Sharing context with Credit Karma..." or "Planning") */
  headerLabel: string;
  /** Called when all steps are complete and stepper has auto-collapsed */
  onComplete?: () => void;
  /** Delay in ms before moving to next step */
  stepDurationMs?: number;
  /** Number of steps to show as complete on mount (e.g. 1 = first step complete, second active) */
  initialCompleteCount?: number;
  /** When true, start expanded; when false and all complete on mount, start collapsed (for re-expandable summary) */
  initialExpanded?: boolean;
  /** When set, controls expanded state (e.g. parent collapses when user proceeds to next step). No auto-collapse when used. */
  expanded?: boolean;
  /** When set, parent controls progress: 0 = first step active, 1 = first complete/second active, ..., steps.length = all complete. Timer runs in parent. */
  activeIndex?: number;
}

const DEFAULT_STEP_MS = 1600;
const AUTO_COLLAPSE_DELAY_MS = 600;

/**
 * Background processing state: header lockup (ChatGPT + ck) + expandable vertical stepper.
 * By default shows only active/summary; expand reveals full list. Auto-collapses when all complete.
 */
function initialStatuses(steps: A2AStep[], initialCompleteCount = 0): StepStatus[] {
  return steps.map((_, i) => {
    if (i < initialCompleteCount) return "complete";
    if (i === initialCompleteCount) return "active";
    return "pending";
  });
}

export function A2AProgressStepper({
  steps,
  headerLabel,
  onComplete,
  stepDurationMs = DEFAULT_STEP_MS,
  initialCompleteCount = 0,
  initialExpanded = true,
  expanded: expandedProp,
  activeIndex: controlledActiveIndex,
}: A2AProgressStepperProps) {
  const initialStatus = initialStatuses(steps, initialCompleteCount);
  const allCompleteOnMount = initialStatus.every((s) => s === "complete");
  const [statuses, setStatuses] = useState<StepStatus[]>(() => initialStatus);
  const [expandedState, setExpandedState] = useState(() =>
    allCompleteOnMount ? initialExpanded : true
  );
  const isExpandedControlled = expandedProp !== undefined;
  const expanded = isExpandedControlled ? (expandedProp || expandedState) : expandedState;
  const setExpanded = (v: boolean) => setExpandedState(v);
  const [allDone, setAllDone] = useState(allCompleteOnMount);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const stepDurationMsRef = useRef(stepDurationMs);
  stepDurationMsRef.current = stepDurationMs;
  const timeoutIdRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isProgressControlled = controlledActiveIndex !== undefined;
  const statusesDerived: StepStatus[] = isProgressControlled
    ? steps.map((_, i) => {
        if (controlledActiveIndex >= steps.length) return "complete";
        if (i < controlledActiveIndex) return "complete";
        if (i === controlledActiveIndex) return "active";
        return "pending";
      })
    : statuses;
  const statusesToUse = isProgressControlled ? statusesDerived : statuses;

  useEffect(() => {
    if (!isProgressControlled) return;
    if (controlledActiveIndex >= steps.length) {
      setAllDone(true);
      onCompleteRef.current?.();
    }
  }, [isProgressControlled, controlledActiveIndex, steps.length]);

  useEffect(() => {
    if (isProgressControlled) return;
    const allComplete = statuses.every((s) => s === "complete");
    if (allComplete && !allDone) {
      setAllDone(true);
      onCompleteRef.current?.();
      if (!isExpandedControlled) {
        const collapseId = setTimeout(() => setExpandedState(false), AUTO_COLLAPSE_DELAY_MS);
        return () => clearTimeout(collapseId);
      }
    }
  }, [statuses, allDone, isExpandedControlled, isProgressControlled]);

  useEffect(() => {
    if (isProgressControlled) return;
    const activeIndex = statuses.findIndex((s) => s === "active");
    if (activeIndex === -1) {
      timeoutIdRef.current = null;
      return;
    }
    const duration = stepDurationMsRef.current;
    timeoutIdRef.current = window.setTimeout(() => {
      timeoutIdRef.current = null;
      setStatuses((prev) => {
        const next = [...prev];
        next[activeIndex] = "complete";
        if (activeIndex + 1 < next.length) {
          next[activeIndex + 1] = "active";
        }
        return next;
      });
    }, duration);
    return () => {
      if (timeoutIdRef.current !== null) {
        window.clearTimeout(timeoutIdRef.current);
        timeoutIdRef.current = null;
      }
    };
  }, [statuses, isProgressControlled]);

  const activeIndex = statusesToUse.findIndex((s) => s === "active");
  const currentLabel = activeIndex >= 0 ? steps[activeIndex]?.label : steps[steps.length - 1]?.label;
  const isFullyComplete = statusesToUse.every((s) => s === "complete");

  return (
    <div
      className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
      aria-label="A2A progress"
      role="status"
      aria-live="polite"
    >
      {/* Header: composite ChatGPT + Credit Karma logo (same size as previous circles) + label */}
      <div className="mb-3 flex items-center gap-2">
        <div className="relative h-7 w-11 flex-shrink-0">
          <Image
            src="/thinking-logos.png"
            alt=""
            width={44}
            height={28}
            className="object-contain object-left"
            aria-hidden
            unoptimized
          />
        </div>
        <span className="font-sans text-sm font-semibold text-[#6B7280]">
          {isFullyComplete ? "Done" : headerLabel}
        </span>
      </div>

      {/* Collapsed: show only current/summary */}
      {!expanded && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="flex w-full items-center justify-between rounded-lg bg-gray-50 py-2 px-3 font-sans text-xs text-[#4B5563] hover:bg-gray-100"
          aria-expanded="false"
          aria-label="Expand timeline"
        >
          <span className="min-w-0 break-words">{isFullyComplete ? "All steps complete" : currentLabel}</span>
          <ChevronDown className="h-4 w-4 flex-shrink-0" strokeWidth={2} />
        </button>
      )}

      {/* Expanded: sequential list — only show complete + active so box expands as each line loads */}
      {expanded && (
        <>
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="mb-2 flex w-full items-center justify-end gap-1 font-sans text-xs text-[#6B7280] hover:underline disabled:opacity-50"
            aria-label="Collapse timeline"
          >
            <ChevronUp className="h-3.5 w-3.5" strokeWidth={2} />
            Collapse
          </button>
          <ul className="list-none space-y-2 p-0" role="list">
            {steps
              .map((s, i) => ({ step: s, index: i }))
              .filter(({ index }) => (statusesToUse[index] ?? "pending") === "complete" || (statusesToUse[index] ?? "pending") === "active")
              .map(({ step, index }) => {
                const status = statusesToUse[index] ?? "pending";
                return (
                <li
                  key={index}
                  className="flex items-center gap-3 font-sans text-xs text-[#4B5563]"
                >
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full">
                    {status === "complete" && (
                      <Check className="h-4 w-4 text-[#008600]" strokeWidth={2.5} />
                    )}
                    {status === "active" && (
                      <Loader2
                        className="h-4 w-4 animate-spin text-[#008600]"
                        strokeWidth={2}
                        aria-hidden
                      />
                    )}
                  </span>
                  <span className="min-w-0 break-words">
                    {step.label}
                  </span>
                </li>
                );
              })}
          </ul>
        </>
      )}
    </div>
  );
}
