"use client";

import React from "react";
import { TopHeader } from "@/components/TopHeader";
import {
  BottomChatInput,
  type BottomPillActionId,
} from "@/components/BottomChatInput";
import { Signal, Wifi, Battery } from "lucide-react";

export interface ChatLayoutProps {
  children: React.ReactNode;
  /** false = Homepage state; true = Active Chat (Credit Karma) */
  isActiveChat?: boolean;
  onQuickActionClick?: (action: BottomPillActionId) => void;
  onInputClick?: () => void;
  /** When true, layout expands to full content height (no viewport clip). Use for Figma capture so all content appears in one tall frame. */
  fullHeightCapture?: boolean;
}

/** Phone status bar: time, signal, wifi, battery. Renders at top of phone frame. */
function PhoneStatusBar() {
  const time = "2:21";
  const batteryPercent = 81;
  return (
    <div
      className="flex h-11 flex-shrink-0 items-center justify-between px-5"
      style={{ paddingTop: "max(env(safe-area-inset-top), 12px)" }}
      role="img"
      aria-label="Status bar"
    >
      <span className="font-sans text-[15px] font-medium text-[#111827]">
        {time}
      </span>
      <div className="flex items-center gap-1">
        <Signal className="h-4 w-4 text-[#111827]" strokeWidth={2} />
        <Wifi className="h-4 w-4 text-[#111827]" strokeWidth={2} />
        <span className="flex items-center gap-0.5 font-sans text-[15px] text-[#111827]">
          <Battery className="h-5 w-5" strokeWidth={2} />
          {batteryPercent}
        </span>
      </div>
    </div>
  );
}

/**
 * Anchored Layout Shell: status bar (phone chrome, above app), then app container with
 * fixed TopHeader, scrollable main, fixed BottomChatInput. App ends below status bar.
 */
export function ChatLayout({
  children,
  isActiveChat = false,
  onQuickActionClick,
  onInputClick,
  fullHeightCapture = false,
}: ChatLayoutProps) {
  return (
    <div
      className="relative mx-auto flex w-full max-w-[390px] flex-col rounded-[2rem] bg-white shadow-xl"
      style={
        fullHeightCapture
          ? { minHeight: "min(100dvh - 2rem, 844px)" }
          : {
              height: "min(100dvh - 2rem, 844px)",
              maxHeight: "844px",
            }
      }
    >
      <PhoneStatusBar />
      <div
        className={
          fullHeightCapture
            ? "relative flex flex-1 flex-col rounded-b-[2rem]"
            : "relative flex flex-1 flex-col overflow-hidden rounded-b-[2rem]"
        }
        aria-label="App content"
      >
        <div
          className={
            fullHeightCapture
              ? "flex flex-col rounded-b-[2rem]"
              : "absolute inset-0 flex flex-col overflow-hidden rounded-b-[2rem]"
          }
        >
          <TopHeader isActiveChat={isActiveChat} />
        <main
          className={
            fullHeightCapture
              ? "px-4 pb-40 pt-14"
              : "flex-1 overflow-y-auto px-4 pb-40 pt-14"
          }
          role="main"
          aria-label="Chat conversation"
        >
          {children}
        </main>
        <BottomChatInput
          isActiveChat={isActiveChat}
          onQuickActionClick={onQuickActionClick}
          onInputClick={onInputClick}
        />
        <div
          className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-[#111827]/30"
          aria-hidden
        />
        </div>
      </div>
    </div>
  );
}