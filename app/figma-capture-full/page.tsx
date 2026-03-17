"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

const FIGMA_ENDPOINT_BASE = "https://mcp.figma.com/mcp/capture";

/**
 * Helper so you can capture /v2/full to Figma using whatever port your dev server is on.
 * Open with ?id=CAPTURE_ID to pre-fill (e.g. .../figma-capture-full?id=92d9c2d3-7e83-41a2-8ae0-bf766d41e1fe), then click the button.
 */
export default function FigmaCaptureFullPage() {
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
          Use this page so the capture URL uses <strong>this app’s port</strong>.
          Your server: <code className="rounded bg-gray-700 px-1">{origin || "…"}</code>
        </p>
        <label className="block text-sm text-gray-400">
          Paste the capture ID (from the agent):
        </label>
        <input
          type="text"
          value={captureId}
          onChange={(e) => setCaptureId(e.target.value)}
          placeholder="e.g. cbe6e60a-f33b-4302-894e-fe92ac320c10"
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
            A new tab should have opened. Wait ~5 seconds for the capture to submit, then the agent can poll for the Figma file.
          </p>
        )}
      </div>
    </div>
  );
}
