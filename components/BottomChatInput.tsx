"use client";

import React from "react";
import { Plus, Mic, AudioLines, Search, CreditCard, Sparkles } from "lucide-react";

export const BOTTOM_PILL_ACTIONS = [
  { id: "find-loan" as const, label: "Find a loan", icon: Search },
  { id: "see-credit" as const, label: "See my credit", icon: CreditCard },
  { id: "get" as const, label: "Get...", icon: Sparkles },
] as const;
export type BottomPillActionId = (typeof BOTTOM_PILL_ACTIONS)[number]["id"];

export interface BottomChatInputProps {
  /** false = Homepage (Ask ChatGPT, no pills); true = Active Chat (Reply to ChatGPT, show pills) */
  isActiveChat?: boolean;
  onQuickActionClick?: (action: BottomPillActionId) => void;
  /** Called when user clicks the input area (e.g. to advance to next step) */
  onInputClick?: () => void;
}

/**
 * Fixed bottom shell. Quick action pills only in Active Chat. Placeholder: "Ask ChatGPT" vs "Reply to ChatGPT".
 */
export function BottomChatInput({
  isActiveChat = false,
  onQuickActionClick,
  onInputClick,
}: BottomChatInputProps) {
  const placeholder = isActiveChat ? "Reply to ChatGPT" : "Ask ChatGPT";

  return (
    <div
      className="absolute bottom-0 left-0 right-0 z-[100] mx-auto flex w-full max-w-[390px] flex-col gap-3 bg-gradient-to-t from-white via-white/95 to-transparent px-4 pb-6 pt-4"
      aria-label="Chat input area"
    >
      {isActiveChat && (
        <div
          className="no-scrollbar flex gap-2 overflow-x-auto"
          role="navigation"
          aria-label="Quick actions"
        >
          {BOTTOM_PILL_ACTIONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onQuickActionClick?.(id)}
              className="flex flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-sans text-[#111827] shadow-sm hover:bg-gray-50 active:bg-gray-100"
              aria-label={label}
            >
              <Icon className="h-4 w-4 flex-shrink-0 text-[#6B7280]" strokeWidth={2} />
              {label}
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onInputClick?.();
        }}
        className="flex w-full cursor-pointer items-center gap-3 rounded-full bg-gray-100 px-4 py-3 text-left hover:bg-gray-200/80 active:bg-gray-200 touch-manipulation"
        aria-label="Chat input — tap to continue"
      >
        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-[#111827]">
          <Plus className="h-5 w-5" strokeWidth={2} />
        </span>
        <span className="min-w-0 flex-1 truncate font-sans text-[15px] text-gray-500">
          {placeholder}
        </span>
        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-[#111827]">
          <Mic className="h-5 w-5" strokeWidth={2} />
        </span>
        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#111827] text-white">
          <AudioLines className="h-4 w-4" strokeWidth={2} />
        </span>
      </button>
    </div>
  );
}
