"use client";

import React from "react";

export interface NotificationPillsProps {
  /** Called when the Credit Karma pill is clicked (e.g. start v2 flow) */
  onCreditKarmaClick?: () => void;
}

/** Image 922×138. Scale so row is scrollable and Gmail pill ~half off-screen; compact height. */
const ROW_WIDTH_PX = 500;
const ROW_HEIGHT_PX = Math.round((ROW_WIDTH_PX * 138) / 922);

/**
 * Notification row: exact PNG reference, full-width scrollable bar.
 * Content is wider than viewport so Gmail pill is half off-screen; user scrolls to see it.
 */
export function NotificationPills({ onCreditKarmaClick }: NotificationPillsProps) {
  return (
    <section aria-label="Notifications" className="w-full">
      <h2 className="mb-2 font-sans text-sm font-semibold text-[#6B7280]">
        Notifications
      </h2>
      <div className="no-scrollbar -mx-4 w-[calc(100%+2rem)] overflow-x-auto pb-2">
        <div className="relative inline-block pl-4 pr-4" style={{ width: ROW_WIDTH_PX, height: ROW_HEIGHT_PX }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/notification-pills.png"
            alt="Credit Karma, Apple News, and Gmail notifications"
            width={ROW_WIDTH_PX}
            height={ROW_HEIGHT_PX}
            className="block object-left object-contain outline-none"
            style={{ width: ROW_WIDTH_PX, height: ROW_HEIGHT_PX }}
          />
          <button
            type="button"
            onClick={onCreditKarmaClick}
            className="absolute left-0 top-0 h-full w-1/3 min-w-[100px] rounded-l-full outline-none hover:bg-black/5 focus:outline-none"
            aria-label="Credit Karma notification"
          />
          <button
            type="button"
            className="absolute left-1/3 top-0 h-full w-1/3 min-w-[100px] outline-none hover:bg-black/5 focus:outline-none"
            aria-label="Apple News notification"
          />
          <button
            type="button"
            className="absolute left-2/3 top-0 h-full w-1/3 min-w-[100px] rounded-r-full outline-none hover:bg-black/5 focus:outline-none"
            aria-label="Gmail notification"
          />
        </div>
      </div>
    </section>
  );
}
