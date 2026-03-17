import { Suspense } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="flex min-h-dvh items-center justify-center bg-[#1c1c1e] text-white">Loading…</div>}>
      {children}
    </Suspense>
  );
}
