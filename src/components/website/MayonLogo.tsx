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
  const resolvedUrl =
    brandKey === "academy" && (!logoUrl || logoUrl.endsWith("map-academy-logo.jpg"))
      ? "/images/branding/map-academy-crest-4k.png"
      : logoUrl || ws.logoUrl;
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
          className="object-contain p-0.5"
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
    const horizontalSrc = isElara
      ? tone === "ivory"
        ? "/images/branding/mayonelara-logo-horizontal-ivory.png"
        : "/images/branding/mayonelara-logo-horizontal.png"
      : tone === "ivory"
        ? "/images/branding/map-academy-logo-horizontal-ivory.png"
        : "/images/branding/map-academy-logo-horizontal.png";

    return (
      <div className={cn("relative aspect-[9/2] shrink-0", className)}>
        <Image
          src={horizontalSrc}
          alt={alt}
          fill
          sizes="(max-width: 640px) 190px, (max-width: 1280px) 225px, 260px"
          className="object-contain object-center"
          priority
        />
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
