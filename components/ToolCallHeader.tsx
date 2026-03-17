"use client";

import React from "react";
import Image from "next/image";

/**
 * Precedes every Credit Karma widget: ck logo + "Credit Karma" text (from image). No checkmark.
 */
export function ToolCallHeader() {
  return (
    <div
      className="mb-2 flex items-center gap-2"
      role="status"
      aria-label="Credit Karma tool result"
    >
      <Image
        src="/ck-creditkarma.png"
        alt="Credit Karma"
        width={120}
        height={28}
        className="h-8 w-auto object-contain object-left"
        unoptimized
      />
    </div>
  );
}
