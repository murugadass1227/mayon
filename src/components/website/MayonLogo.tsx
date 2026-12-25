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
  size?: "xs" | "sm" | "md" | "lg";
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
      ? "h-8 w-8"
      : size === "lg"
        ? "h-14 w-14"
        : size === "md"
          ? "h-12 w-12"
          : "h-10 w-10";
  const maskWidth = size === "xs" ? "w-6" : size === "lg" ? "w-11" : size === "md" ? "w-9" : "w-8";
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
          sizes="64px"
          className={brandKey === "academy" ? "scale-[1.55] object-cover" : "object-contain p-0.5"}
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
      <div className={cn("flex shrink-0 items-center gap-2 sm:gap-3", className)}>
        <div
          className={cn(
            "relative h-9 w-9 shrink-0 overflow-hidden bg-white shadow-xs sm:h-[50px] sm:w-[50px]",
            isAcademy
              ? "rounded-full ring-2 ring-[#0B3C7A]/25"
              : "rounded-lg ring-2 ring-[#C59B38]/45 sm:rounded-xl"
          )}
        >
          <Image
            src={logoUrl}
            alt={alt}
            fill
            sizes="56px"
            className={cn("object-cover", isAcademy ? "scale-[1.62]" : "object-contain p-0.5")}
            priority
          />
        </div>
        <div className="shrink-0 leading-tight">
          <p
            className={cn(
              "whitespace-nowrap font-logo text-[13.5px] font-bold tracking-[0.04em] sm:text-[18.5px] sm:tracking-[0.05em]",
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
              "whitespace-nowrap font-body text-[8px] font-semibold uppercase tracking-[0.12em] sm:text-[10px] sm:tracking-[0.16em]",
              tone === "ivory"
                ? "text-white/80"
                : isAcademy
                  ? "text-[#2563A8]"
                  : "text-[#9A7422]"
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
        sizes="260px"
        className="object-contain"
        priority={tone === "forest"}
      />
    </div>
  );
}
