"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type RotatingImageProps = {
  folder: string;
  alt: string;
  fallbackSrc?: string;
  intervalMs?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export default function RotatingImage({
  folder,
  alt,
  fallbackSrc,
  intervalMs = 20000,
  className,
  sizes,
  priority,
}: RotatingImageProps) {
  const [images, setImages] = useState<string[]>([]);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    let ignore = false;
    setImages([]);
    setIdx(0);

    (async () => {
      try {
        const res = await fetch(`/api/images?folder=${encodeURIComponent(folder)}`, { cache: "force-cache" });
        if (!res.ok) return;
        const data = (await res.json()) as { images?: unknown };
        const list = Array.isArray(data.images) ? data.images.filter((x): x is string => typeof x === "string") : [];
        if (!ignore) setImages(list);
      } catch {
        // ignore
      }
    })();

    return () => {
      ignore = true;
    };
  }, [folder]);

  const activeSrc = images[idx] ?? fallbackSrc ?? "";
  const canRotate = images.length > 1;

  useEffect(() => {
    if (!canRotate) return;
    const t = window.setInterval(() => {
      setIdx((v) => (v + 1) % images.length);
    }, intervalMs);
    return () => window.clearInterval(t);
  }, [canRotate, images.length, intervalMs]);

  const key = useMemo(() => `${folder}::${activeSrc}`, [folder, activeSrc]);

  if (!activeSrc) {
    return <div className={className} aria-hidden />;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={key}
        className={className}
        initial={{ opacity: 0.0, scale: 1.01 }}
        animate={{ opacity: 1, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
        exit={{ opacity: 0.0, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } }}
      >
        {/* Use <img> to avoid Next Image optimizer edge-cases with unicode paths */}
        <img
          src={activeSrc}
          alt={alt}
          className="h-full w-full object-cover"
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </motion.div>
    </AnimatePresence>
  );
}

