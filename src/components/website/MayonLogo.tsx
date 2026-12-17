import Image from "next/image";
import { BRAND_WORKSPACES } from "@/config/brands";
import type { BrandKey } from "@/types/database";
import { cn } from "@/lib/utils/cn";

export function BrandSquareCrest({
  brandKey,
  logoUrl,
  alt,
  shape = "square",
  size = "sm",
  className,
}: {
  brandKey: BrandKey;
  logoUrl?: string;
  alt?: string;
  shape?: "square" | "circle";
  size?: "xs" | "sm" | "md";
  className?: string;
}) {
  const ws = BRAND_WORKSPACES[brandKey];
  const resolvedUrl = logoUrl || ws.logoUrl;
  const label = alt || ws.label;
  const isDefaultMayon =
    brandKey === "mayon" &&
    (!logoUrl || logoUrl === "/images/mayonlogo.PNG" || logoUrl.endsWith("/mayonlogo.PNG"));

  const boxSize =
    size === "xs"
      ? "h-7 w-7"
      : size === "md"
        ? "h-11 w-11"
        : "h-9 w-9";
  const maskWidth = size === "xs" ? "w-5" : size === "md" ? "w-8" : "w-7";
  const radiusClass = shape === "circle" ? "rounded-full" : "rounded-xl";

  return (
    <span
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden border border-[#DDDCD5] bg-[#FCFBF8]",
        boxSize,
        radiusClass,
        className
      )}
    >
      {isDefaultMayon ? (
        <span
          className={cn("logo-mask-forest block", maskWidth)}
          role="img"
          aria-label={label}
        />
      ) : (
        <Image
          src={resolvedUrl}
          alt={label}
          fill
          sizes="48px"
          className={brandKey === "academy" ? "scale-[1.52] object-cover" : "object-contain p-0.5"}
        />
      )}
    </span>
  );
}

export function MayonLogo({
  logoUrl = "/images/mayonlogo.PNG",
  alt = "Mayon Aesthetic Centre",
  tone = "forest",
  className,
}: {
  logoUrl?: string;
  alt?: string;
  tone?: "forest" | "ivory";
  className?: string;
}) {
  const usesDefaultMask =
    !logoUrl || logoUrl === "/images/mayonlogo.PNG" || logoUrl.endsWith("/mayonlogo.PNG");

  if (usesDefaultMask) {
    return (
      <div
        className={cn(
          tone === "ivory" ? "logo-mask-ivory" : "logo-mask-forest",
          "shrink-0",
          className
        )}
        role="img"
        aria-label={alt}
      />
    );
  }

  const isElara = logoUrl.includes("mayon-elara");
  const isAcademy = logoUrl.includes("map-academy");

  if (isElara || isAcademy) {
    return (
      <div className={cn("flex items-center gap-2.5 shrink-0", className)}>
        <div
          className={cn(
            "relative h-10 w-10 sm:h-11 sm:w-11 shrink-0 overflow-hidden bg-white shadow-xs",
            isAcademy ? "rounded-full ring-1 ring-[#0B3C7A]/20" : "rounded-lg ring-1 ring-[#C59B38]/40"
          )}
        >
          <Image
            src={logoUrl}
            alt={alt}
            fill
            sizes="48px"
            className={cn("object-cover", isAcademy ? "scale-[1.6]" : "object-contain p-0.5")}
            priority
          />
        </div>
        <div className="min-w-0 leading-tight">
          <p
            className={cn(
              "truncate font-logo text-[15px] font-bold tracking-[0.06em] sm:text-[17px]",
              tone === "ivory"
                ? "text-white"
                : isAcademy
                  ? "text-[#0B3C7A]"
                  : "text-[#3A0642]"
            )}
          >
            {isElara ? "MAYON ELARA" : "MAP ACADEMY"}
          </p>
          <p
            className={cn(
              "truncate font-body text-[9px] font-semibold uppercase tracking-[0.18em]",
              tone === "ivory"
                ? "text-white/75"
                : isAcademy
                  ? "text-[#2563A8]"
                  : "text-[#C59B38]"
            )}
          >
            {isElara ? "Nails · Brows · Lashes" : "MasterStroke PMU"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative aspect-[6249/4545] shrink-0 overflow-hidden", className)}>
      <Image
        src={logoUrl}
        alt={alt}
        fill
        sizes="220px"
        className="object-contain"
        priority={tone === "forest"}
      />
    </div>
  );
}
