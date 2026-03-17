"use client";

import React, { useState, useEffect } from "react";

const COOKIE_NAME = "ck_a2a_prototype";
const COOKIE_MAX_AGE_DAYS = 7;

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? match[2] : null;
}

function setCookie(name: string, value: string, days: number) {
  if (typeof document === "undefined") return;
  const maxAge = days * 24 * 60 * 60;
  document.cookie = `${name}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function PrototypeGate({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const expectedPassword = process.env.NEXT_PUBLIC_PROTOTYPE_PASSWORD;

  useEffect(() => {
    if (!expectedPassword) {
      setUnlocked(true);
      return;
    }
    setUnlocked(getCookie(COOKIE_NAME) === "1");
  }, [expectedPassword]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password === expectedPassword) {
      setCookie(COOKIE_NAME, "1", COOKIE_MAX_AGE_DAYS);
      setUnlocked(true);
    } else {
      setError("Incorrect password. Try again.");
    }
  };

  if (unlocked === null) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#1c1c1e]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
      </div>
    );
  }

  if (unlocked) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-[#1c1c1e] px-6">
      <div className="w-full max-w-sm rounded-2xl border border-gray-700 bg-white p-8 shadow-xl">
        <h1 className="mb-1 font-sans text-lg font-semibold text-[#111827]">
          Private prototype
        </h1>
        <p className="mb-6 font-sans text-sm text-[#6B7280]">
          Enter the password to view.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="rounded-lg border border-gray-300 px-4 py-3 font-sans text-[15px] text-[#111827] placeholder:text-gray-400 focus:border-[#008600] focus:outline-none focus:ring-2 focus:ring-[#008600]/20"
            autoFocus
            aria-label="Password"
          />
          {error && (
            <p className="font-sans text-sm text-[#FF818C]" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="rounded-full bg-[#008600] py-3 font-sans text-sm font-semibold text-white transition-opacity hover:opacity-95 active:opacity-90"
          >
            View prototype
          </button>
        </form>
      </div>
    </div>
  );
}
