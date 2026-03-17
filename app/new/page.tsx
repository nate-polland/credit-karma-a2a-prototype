"use client";

import React, { useState } from "react";
import { ChatLayout } from "@/components/ChatLayout";

/**
 * New prototype – minimal flow. Add steps, widgets, and copy per your user story.
 * Design system: no avatars, no AI bubbles, mobile max-w-md, primary-green #008600.
 */
export default function NewPrototypePage() {
  const [step, setStep] = useState(0);

  return (
    <ChatLayout onQuickActionClick={() => {}}>
      <div className="relative mx-auto flex max-w-md flex-col gap-8 pb-40">
        {/* Step 0: Opening – AI on canvas, user bubble */}
        <div className="pr-2">
          <p className="font-body text-[16px] leading-relaxed text-[#111827]">
            What would you like to work on today? I can help with your credit,
            spending, or savings goals.
          </p>
        </div>

        <div className="flex justify-end">
          <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#e5e5e5] px-4 py-3.5 font-sans text-[16px] leading-relaxed text-[#111827]">
            I want to see my spending and save for a trip.
          </div>
        </div>

        {/* Add more steps here: ContextSharingIndicator, ToolCallHeader + widgets, etc. */}
        {step >= 1 && (
          <div className="pr-2">
            <p className="font-body text-[16px] leading-relaxed text-[#111827]">
              Next step content goes here.
            </p>
          </div>
        )}

        {/* Hidden overlay to advance demo */}
        <button
          type="button"
          onClick={() => setStep((s) => s + 1)}
          className="fixed bottom-36 left-0 right-0 z-10 mx-auto h-16 max-w-md cursor-pointer border-0 bg-transparent"
          aria-label="Advance to next step"
        />
      </div>
    </ChatLayout>
  );
}
