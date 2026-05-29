"use client";

import { motion } from "framer-motion";
import RotatingImage from "./RotatingImage";
import { LuxuryBadge } from "@/components/sections/shared";
import type { SkinMainTreatment } from "@/lib/site-content";

type SkinTreatmentCardProps = SkinMainTreatment & {
  variant: "featured" | "compact";
};

function HighlightsList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2 border-t border-[color:var(--color-charcoal)]/8 pt-4 sm:mt-5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-[color:var(--color-charcoal)]/10 bg-[color:var(--color-cream)]/80 px-3 py-1.5 font-body text-[11px] font-[500] uppercase tracking-[0.08em] text-[color:var(--color-charcoal)]/72 sm:text-[12px]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function CardImage({
  title,
  imageFolder,
  fallbackSrc,
  className,
  sizes,
  priority,
}: {
  title: string;
  imageFolder: string;
  fallbackSrc: string;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden ${className ?? ""}`}>
      <RotatingImage
        folder={imageFolder}
        alt={title}
        fallbackSrc={fallbackSrc}
        intervalMs={20000}
        className="absolute inset-0 transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.04]"
        sizes={sizes}
        priority={priority}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.34),transparent_58%)]" />
    </div>
  );
}

export default function SkinTreatmentCard({
  variant,
  title,
  description,
  imageFolder,
  fallbackSrc,
  tag,
  highlights,
}: SkinTreatmentCardProps) {
  if (variant === "featured") {
    return (
      <motion.article
        className="group card-luxury overflow-hidden"
        whileHover={{ y: -3 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <CardImage
              title={title}
              imageFolder={imageFolder}
              fallbackSrc={fallbackSrc}
              className="relative min-h-[260px] lg:min-h-[400px]"
              sizes="(max-width: 1024px) 100vw, 520px"
              priority
            />
            <div className="absolute left-4 top-4 z-[1]">
              <LuxuryBadge>{tag}</LuxuryBadge>
            </div>
          </div>
          <div className="flex flex-col p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <h3 className="font-heading text-[24px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[28px]">
              {title}
            </h3>
            <p className="mt-3 font-body text-[14px] leading-[1.88] text-[color:var(--color-charcoal)]/74 sm:text-[16px] sm:leading-[1.9]">
              {description}
            </p>
            {highlights && highlights.length > 0 ? <HighlightsList items={highlights} /> : null}
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      className="group card-luxury flex h-auto flex-col overflow-hidden sm:flex-row"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative aspect-[16/10] w-full shrink-0 sm:aspect-auto sm:w-[40%] sm:min-h-[210px] md:min-h-[220px]">
        <CardImage
          title={title}
          imageFolder={imageFolder}
          fallbackSrc={fallbackSrc}
          className="absolute inset-0 h-full w-full"
          sizes="(max-width: 640px) 100vw, 300px"
        />
        <div className="absolute left-3 top-3 z-[1] sm:left-4 sm:top-4">
          <LuxuryBadge className="!px-3 !py-1 !text-[9px]">{tag}</LuxuryBadge>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-heading text-[18px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[19px]">
          {title}
        </h3>
        <p className="mt-2.5 font-body text-[13px] leading-[1.82] text-[color:var(--color-charcoal)]/74 sm:text-[14px]">
          {description}
        </p>
        {highlights && highlights.length > 0 ? <HighlightsList items={highlights} /> : null}
      </div>
    </motion.article>
  );
}
