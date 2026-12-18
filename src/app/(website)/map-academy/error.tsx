"use client";

import Link from "next/link";
import { useEffect } from "react";
import { GraduationCap } from "lucide-react";

export default function MapAcademyError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    const digest =
      typeof error === "object" && error !== null && "digest" in error
        ? String((error as { digest?: string }).digest ?? "unknown")
        : "unknown";
    console.error("MAP Academy boundary error:", digest);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F2F6FA] px-4 py-16">
      <div className="max-w-md rounded-3xl border border-[#D2DFEE] bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF4FB] text-[#0D427D]">
          <GraduationCap className="h-6 w-6" aria-hidden />
        </div>
        <h1 className="mt-4 font-heading text-[26px] font-semibold text-[#062652]">
          MAP Academy temporarily unavailable
        </h1>
        <p className="mt-2.5 font-body text-[14px] leading-relaxed text-[#3B4C66]">
          Please retry loading the academy page, or return to the Mayon Aesthetic Centre homepage.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => retry()}
            className="focus-luxury inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0D427D] px-6 font-body text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#062652]"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="focus-luxury inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#0D427D]/30 px-6 font-body text-xs font-semibold uppercase tracking-wider text-[#0D427D] hover:bg-[#EEF4FB]"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
