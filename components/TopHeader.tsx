"use client";

import React from "react";
import Image from "next/image";
import {
  Menu,
  Pencil,
  MoreVertical,
  UserPlus,
  MessageCircle,
} from "lucide-react";

export interface TopHeaderProps {
  /** false = Homepage (Get Plus, profile, chat); true = Active Chat (INTUIT creditkarma, New Chat, options) */
  isActiveChat?: boolean;
}

/**
 * Fixed top shell. Sits below status bar (top-11). Two states: Homepage vs Active Chat (Credit Karma connection).
 * Top overlay matches bottom: gradient from-white via-white/95 to-transparent, no blur.
 */
export function TopHeader({ isActiveChat = false }: TopHeaderProps) {
  return (
    <header
      className="absolute left-0 right-0 top-0 z-50 flex w-full items-center justify-between bg-gradient-to-b from-white via-white/95 to-transparent px-4 py-3"
      aria-label="ChatGPT app header"
    >
      <button
        type="button"
        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-[#111827] hover:bg-black/5"
        aria-label="Menu"
      >
        <Menu className="h-5 w-5" strokeWidth={2} />
      </button>

      {!isActiveChat ? (
        /* Homepage: center-left Get Plus pill */
        <div className="flex flex-1 justify-start pl-2">
          <button
            type="button"
            className="rounded-full bg-indigo-50 px-4 py-2 font-sans text-sm font-medium text-indigo-600"
            aria-label="Get Plus"
          >
            ✦ Get Plus
          </button>
        </div>
      ) : (
        /* Active Chat: center Intuit Credit Karma logo (original image shape, same overall size) */
        <div className="flex flex-1 justify-center px-2">
          <Image
            src="/intuit-creditkarma-logo.png"
            alt="Intuit Credit Karma"
            width={140}
            height={40}
            className="h-10 w-auto object-contain"
            unoptimized
          />
        </div>
      )}

      <div className="flex flex-shrink-0 items-center gap-1">
        {!isActiveChat ? (
          <>
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#111827] hover:bg-black/5"
              aria-label="Profile"
            >
              <UserPlus className="h-5 w-5" strokeWidth={2} />
            </button>
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#111827] hover:bg-black/5"
              aria-label="Chats"
            >
              <MessageCircle className="h-5 w-5" strokeWidth={2} strokeDasharray="4 2" />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm text-[#111827] hover:bg-gray-50"
              aria-label="New chat"
            >
              <Pencil className="h-4 w-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm text-[#111827] hover:bg-gray-50"
              aria-label="Options"
            >
              <MoreVertical className="h-4 w-4" strokeWidth={2} />
            </button>
          </>
        )}
      </div>
    </header>
  );
}
