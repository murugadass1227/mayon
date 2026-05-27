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

  const clip = useMemo(() => ({ clipPath: `inset(0 ${100 - value}% 0 0 round 28px)` }), [value]);

  return (
    <div className={`relative overflow-hidden rounded-[28px] bg-black/5 ${className ?? ""}`}>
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

        <div className="absolute inset-y-0 left-0 right-0 pointer-events-none">
          <div
            className="absolute top-0 h-full w-[2px] bg-[color:var(--color-gold)]/70 shadow-[0_0_0_6px_rgba(201,168,76,0.10)]"
            style={{ left: `${value}%` }}
          />
        </div>

        <div className="absolute inset-x-4 bottom-4 glass-luxury rounded-2xl px-4 py-3">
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

