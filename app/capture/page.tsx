"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

const FIGMA_ENDPOINT_BASE = "https://mcp.figma.com/mcp/capture";

export default function CapturePage() {
  const searchParams = useSearchParams();
  const idFromUrl = searchParams?.get("id") || searchParams?.get("captureId") || "";
  const [captureId, setCaptureId] = useState("");
  const [used, setUsed] = useState(false);

  useEffect(() => {
    if (idFromUrl) setCaptureId(idFromUrl);
  }, [idFromUrl]);

  const origin =
    typeof window !== "undefined" ? window.location.origin : "";
  const fullUrl = captureId.trim()
    ? `${origin}/full#figmacapture=${captureId.trim()}&figmaendpoint=${encodeURIComponent(
        `${FIGMA_ENDPOINT_BASE}/${captureId.trim()}/submit`
      )}&figmadelay=2000`
    : "";

  const handleOpen = () => {
    if (fullUrl) {
      window.open(fullUrl, "_blank");
      setUsed(true);
    }
  };

  return (
    <div className="min-h-dvh bg-[#1c1c1e] p-6 font-sans text-white">
      <div className="mx-auto max-w-md space-y-4">
        <h1 className="text-xl font-bold">Capture V2 full flow to Figma</h1>
        <p className="text-sm text-gray-300">
          Your server: <code className="rounded bg-gray-700 px-1">{origin || "…"}</code>
        </p>
        <label className="block text-sm text-gray-400">
          Capture ID:
        </label>
        <input
          type="text"
          value={captureId}
          onChange={(e) => setCaptureId(e.target.value)}
          placeholder="Paste or use ?id= in URL"
          className="w-full rounded-lg border border-gray-600 bg-gray-800 px-3 py-2 text-white placeholder-gray-500 focus:border-[#008600] focus:outline-none"
        />
        <button
          type="button"
          onClick={handleOpen}
          disabled={!captureId.trim()}
          className="w-full rounded-lg bg-[#008600] px-4 py-3 font-medium text-white disabled:opacity-50"
        >
          Open /full with capture (same port)
        </button>
        {used && (
          <p className="text-sm text-gray-400">
            New tab opened. Wait ~10s, then tell the agent to poll for the Figma file.
          </p>
        )}
      </div>
    </div>
  );
}
