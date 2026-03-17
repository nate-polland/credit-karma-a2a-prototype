"use client";

import React from "react";

/**
 * Contextual anchor: fixed top nav with Credit Karma brand, connection status,
 * and high-level score metric. Uses global tokens: primary-green (#008600),
 * font-sans, text-primary/text-secondary.
 */
export function AppShellHeader() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 mx-auto w-full max-w-md border-0 border-b border-gray-200 bg-white px-4 py-3"
      aria-label="Credit Karma app shell"
    >
      <div className="flex items-center justify-between">
        {/* Left: Brand & status */}
        <div className="flex items-center gap-2">
          <div
            className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
            style={{ backgroundColor: "#008600" }}
            aria-hidden
          >
            ck
          </div>
          <span
            className="inline-block h-2 w-2 flex-shrink-0 animate-pulse rounded-full"
            style={{ backgroundColor: "#008600" }}
            aria-hidden
          />
          <span className="font-sans text-[10px] font-bold uppercase tracking-wide text-[#6B7280]">
            CONNECTED
          </span>
        </div>
        {/* Right: Score + bureau badge */}
        <div className="flex items-center gap-1.5">
          <span className="font-sans text-2xl font-bold text-[#111827]">
            742
          </span>
          <span className="rounded bg-gray-100 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-[#6B7280]">
            TU
          </span>
        </div>
      </div>
    </header>
  );
}
