"use client";

import Image from "next/image";
import { useId, useMemo, useState } from "react";

type BeforeAfterSliderProps = {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
  className?: string;
  beforeClassName?: string;
};

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  alt,
  className,
  beforeClassName,
}: BeforeAfterSliderProps) {
  const id = useId();
  const [value, setValue] = useState(55);

  const clip = useMemo(() => ({ clipPath: `inset(0 ${100 - value}% 0 0 round 1.75rem)` }), [value]);

  return (
    <div className={`image-frame-luxury relative bg-black/5 ${className ?? ""}`}>
      <div className="relative aspect-[16/10] w-full">
        <Image src={afterSrc} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 92vw, 720px" />
        <div className="absolute inset-0" style={clip}>
          <Image
            src={beforeSrc}
            alt={alt}
            fill
            className={`object-cover ${beforeClassName ?? ""}`}
            sizes="(max-width: 768px) 92vw, 720px"
          />
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 right-0">
          <div
            className="absolute top-0 h-full w-[2px] bg-[color:var(--color-gold)] shadow-[0_0_0_8px_rgba(201,168,76,0.12),0_0_24px_rgba(201,168,76,0.25)]"
            style={{ left: `${value}%` }}
          />
          <div
            className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[color:var(--color-gold)]/40 bg-[#F7F6F0]/92 text-[color:var(--color-forest)] shadow-[0_12px_32px_rgba(0,0,0,0.14)]"
            style={{ left: `${value}%` }}
            aria-hidden
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M8 8l-4 4 4 4M16 8l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div className="absolute inset-x-4 bottom-4 glass-luxury rounded-2xl px-4 py-3.5 sm:px-5">
          <label htmlFor={id} className="label-luxury text-[color:var(--color-sage)]">
            Before / After
          </label>
          <input
            id={id}
            type="range"
            min={0}
            max={100}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="mt-3 w-full accent-[color:var(--color-gold)]"
            aria-label="Before after slider"
          />
        </div>
      </div>
    </div>
  );
}
