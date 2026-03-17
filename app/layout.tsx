import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { PrototypeGate } from "@/components/PrototypeGate";

export const metadata: Metadata = {
  title: "Credit Karma × ChatGPT — A2A Prototype",
  description: "High-fidelity Agent-to-Agent integration prototype.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://mcp.figma.com/mcp/html-to-design/capture.js"
          strategy="beforeInteractive"
        />
      </head>
      <body className="min-h-screen bg-[#f7f7f8] antialiased font-sans">
        <PrototypeGate>{children}</PrototypeGate>
      </body>
    </html>
  );
}
