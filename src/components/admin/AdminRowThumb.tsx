"use client";

import Image from "next/image";
import { useState } from "react";
import { AppIcon } from "@/components/icons/IconRegistry";
import { cn } from "@/lib/utils/cn";

export function AdminRowThumb({
  src,
  alt,
  shape = "landscape",
  fallbackIcon = "Image",
  className,
}: {
  src?: string | null;
  alt: string;
  shape?: "landscape" | "square" | "circle";
  fallbackIcon?: string;
  className?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const url = (src ?? "").trim();
  const isVideo = /\.(mp4|webm|mov)(\?.*)?$/i.test(url);
  const broken = Boolean(url && failedSrc === url);

  const sizeClass =
    shape === "circle"
      ? "h-9 w-9 rounded-full sm:h-10 sm:w-10"
      : shape === "square"
        ? "h-10 w-10 rounded-xl sm:h-11 sm:w-11"
        : "h-11 w-14 rounded-lg sm:h-12 sm:w-16 sm:rounded-xl";

  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden border border-[#DDDCD5] bg-[#F4F2EC]",
        sizeClass,
        className
      )}
    >
      {!url || broken ? (
        <div className="flex h-full w-full items-center justify-center text-[#6B7069]/70">
          <AppIcon name={broken ? "AlertCircle" : fallbackIcon} className="h-4 w-4" />
        </div>
      ) : isVideo ? (
        <video
          src={url}
          muted
          preload="metadata"
          className="h-full w-full object-contain object-center"
          aria-label={alt}
        />
      ) : (
        <Image
          src={url}
          alt={alt}
          fill
          unoptimized
          sizes="80px"
          onError={() => setFailedSrc(url)}
          className="object-contain object-center"
        />
      )}
    </div>
  );
}
