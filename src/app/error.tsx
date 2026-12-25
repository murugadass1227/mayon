"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AppIcon } from "@/components/icons/IconRegistry";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error("Application boundary error:", error.message, error.digest ?? "no-digest");
    } else {
      console.error("Application boundary error:", error.digest ?? "unknown");
    }
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F5EF] px-4 py-16">
      <div className="card-luxury max-w-md p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E1E8DF] text-[#234638]">
          <AppIcon name="AlertCircle" className="h-6 w-6" />
        </div>
        <h1 className="mt-4 font-heading text-[26px] font-semibold text-[#262724]">
          Something went wrong
        </h1>
        <p className="mt-2.5 font-body text-[14px] leading-relaxed text-[#6B7069]">
          We encountered a temporary issue loading this page. You can retry or return to the clinic
          homepage.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="btn-luxury btn-luxury-primary focus-luxury px-6"
          >
            Try Again
          </button>
          <Link href="/" className="btn-luxury btn-luxury-outline focus-luxury px-6">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
