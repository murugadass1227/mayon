"use client";

import Image from "next/image";
import { isVideoAssetUrl } from "@/lib/media/media-url";
import { cn } from "@/lib/utils/cn";

export function CardMedia({
  src,
  alt,
  sizes,
  priority = false,
  className,
  videoClassName,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  videoClassName?: string;
}) {
  if (isVideoAssetUrl(src)) {
    return (
      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={alt}
        className={cn("h-full w-full object-contain object-center", videoClassName)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={cn("object-contain object-center", className)}
    />
  );
}
