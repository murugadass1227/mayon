"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import RotatingImage from "./RotatingImage";
import { LuxuryBadge } from "@/components/sections/shared";

type TreatmentCardProps = {
  title: string;
  description: string;
  descriptionFollowUp?: string;
  imageSrc: string;
  imageFolder?: string;
  tag?: string;
  benefits?: string[];
  className?: string;
};

export default function TreatmentCard({
  title,
  description,
  descriptionFollowUp,
  imageSrc,
  imageFolder,
  tag,
  benefits,
  className,
}: TreatmentCardProps) {
  return (
    <motion.article
      className={`group card-luxury glass-luxury-interactive overflow-hidden ${className ?? ""}`}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative aspect-[16/11] overflow-hidden">
        {imageFolder ? (
          <RotatingImage
            folder={imageFolder}
            alt={title}
            fallbackSrc={imageSrc}
            intervalMs={20000}
            className="absolute inset-0 transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.05]"
            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 44vw, 360px"
          />
        ) : (
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.05]"
            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 44vw, 360px"
          />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.38),rgba(0,0,0,0.04)_45%,transparent_68%)]" />
        <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_20%,rgba(201,168,76,0.12),transparent_55%)]" aria-hidden />
        {tag ? (
          <div className="absolute left-4 top-4 z-[1]">
            <LuxuryBadge>{tag}</LuxuryBadge>
          </div>
        ) : null}
      </div>

      <div className="px-5 py-5 sm:px-6 sm:py-6">
        <h3 className="font-heading text-[19px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[21px]">
          {title}
        </h3>
        <p className="mt-3 font-body text-[14px] leading-[1.88] text-[color:var(--color-charcoal)]/74 sm:text-[15px] sm:leading-[1.9]">
          {description}
        </p>
        {descriptionFollowUp ? (
          <p className="mt-3 font-body text-[14px] leading-[1.88] text-[color:var(--color-charcoal)]/74 sm:text-[15px]">
            {descriptionFollowUp}
          </p>
        ) : null}
        {benefits && benefits.length > 0 ? (
          <ul className="mt-5 space-y-2.5 border-t border-[color:var(--color-charcoal)]/8 pt-4">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-2.5 font-body text-[14px] leading-[1.7] text-[color:var(--color-charcoal)]/76">
                <span className="gold-dot mt-2" aria-hidden />
                {b}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </motion.article>
  );
}
