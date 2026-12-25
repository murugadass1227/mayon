"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { getBrandFromPathname } from "@/config/brands";
import { cn } from "@/lib/utils/cn";

export function BrandMain({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const brand = getBrandFromPathname(pathname);

  return (
    <main
      id="main-content"
      data-brand={brand}
      className={cn(
        "min-h-screen transition-colors duration-300",
        brand === "elara"
          ? "theme-elara bg-[#FCFBF8]"
          : brand === "academy"
            ? "theme-academy bg-[#FFFFFF]"
            : "theme-mayon bg-[#F8F5EF]"
      )}
    >
      {children}
    </main>
  );
}
