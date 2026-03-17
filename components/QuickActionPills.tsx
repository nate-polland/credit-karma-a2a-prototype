"use client";

import React from "react";

export const QUICK_ACTIONS = ["My Score", "Loan Match", "Spending Insights"] as const;
export type QuickActionId = (typeof QUICK_ACTIONS)[number];

export interface QuickActionPillsProps {
  onSelect?: (action: QuickActionId) => void;
}

/**
 * Horizontally scrolling navigational pills above the chat input.
 * Uses global tokens: font-sans, text-primary (#111827), white surface, gray border.
 */
export function QuickActionPills({ onSelect }: QuickActionPillsProps) {
  return (
    <div
      className="no-scrollbar absolute bottom-20 left-0 w-full overflow-x-auto px-4"
      role="navigation"
      aria-label="Quick actions"
    >
      <div className="flex gap-2">
        {QUICK_ACTIONS.map((action) => (
          <button
            key={action}
            type="button"
            onClick={() => onSelect?.(action)}
            className="whitespace-nowrap rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-sans text-[#111827] shadow-sm hover:bg-gray-50 active:bg-gray-100"
            aria-label={`Quick action: ${action}`}
          >
            {action}
          </button>
        ))}
      </div>
    </div>
  );
}
