"use client";

import { motion } from "framer-motion";
import RotatingImage from "./RotatingImage";
import BookTreatmentButton from "./BookTreatmentButton";
import { LuxuryBadge } from "@/components/sections/shared";
import type { ParamedicalTreatment } from "@/lib/site-content";

type ParamedicalCardProps = ParamedicalTreatment & {
  variant: "featured" | "compact";
};

function BenefitsList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2 border-t border-[color:var(--color-charcoal)]/8 pt-4 sm:mt-5">
      {items.map((b) => (
        <li key={b} className="flex items-start gap-2 font-body text-[13px] leading-[1.65] text-[color:var(--color-charcoal)]/76 sm:text-[14px]">
          <span className="gold-dot mt-1.5 shrink-0" aria-hidden />
          {b}
        </li>
      ))}
    </ul>
  );
}

function CardImage({
  title,
  imageFolder,
  imageSrc,
  className,
  sizes,
  priority,
}: {
  title: string;
  imageFolder: string;
  imageSrc: string;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden ${className ?? ""}`}>
      <RotatingImage
        folder={imageFolder}
        alt={title}
        fallbackSrc={imageSrc}
        intervalMs={20000}
        className="absolute inset-0 transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.04]"
        sizes={sizes}
        priority={priority}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.32),transparent_55%)]" />
    </div>
  );
}

export default function ParamedicalCard({
  variant,
  title,
  description,
  descriptionFollowUp,
  imageFolder,
  tag,
  benefits,
  fallbackSrc,
}: ParamedicalCardProps) {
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
              imageSrc={fallbackSrc}
              className="relative min-h-[260px] lg:min-h-[420px]"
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
            <p className="mt-3 font-body text-[14px] leading-[1.88] text-[color:var(--color-charcoal)]/74 sm:text-[15px]">
              {description}
            </p>
            {descriptionFollowUp ? (
              <p className="mt-3 font-body text-[14px] leading-[1.88] text-[color:var(--color-charcoal)]/74 sm:text-[15px]">
                {descriptionFollowUp}
              </p>
            ) : null}
            {benefits && benefits.length > 0 ? <BenefitsList items={benefits} /> : null}
            <BookTreatmentButton treatment={title} className="mt-6 sm:mt-8" />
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
      <div className="relative aspect-[16/10] w-full shrink-0 sm:aspect-auto sm:h-auto sm:w-[38%] sm:min-h-[200px] md:min-h-[220px]">
        <CardImage
          title={title}
          imageFolder={imageFolder}
          imageSrc={fallbackSrc}
          className="absolute inset-0 h-full w-full"
          sizes="(max-width: 640px) 100vw, 280px"
        />
        <div className="absolute left-3 top-3 z-[1] sm:left-4 sm:top-4">
          <LuxuryBadge className="!px-3 !py-1 !text-[9px]">{tag}</LuxuryBadge>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-heading text-[18px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[19px]">
          {title}
        </h3>
        <p className="mt-2.5 font-body text-[13px] leading-[1.82] text-[color:var(--color-charcoal)]/74 sm:text-[14px] sm:leading-[1.85]">
          {description}
        </p>
        {descriptionFollowUp ? (
          <p className="mt-2 font-body text-[13px] leading-[1.82] text-[color:var(--color-charcoal)]/72 sm:text-[14px]">
            {descriptionFollowUp}
          </p>
        ) : null}
        {benefits && benefits.length > 0 ? <BenefitsList items={benefits} /> : null}
        <BookTreatmentButton treatment={title} className="mt-5 sm:mt-6" />
      </div>
    </motion.article>
  );
}
