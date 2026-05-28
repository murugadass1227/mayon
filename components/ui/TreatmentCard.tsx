"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import RotatingImage from "./RotatingImage";

type TreatmentCardProps = {
  title: string;
  description: string;
  imageSrc: string;
  imageFolder?: string;
  tag?: string;
  className?: string;
};

export default function TreatmentCard({
  title,
  description,
  imageSrc,
  imageFolder,
  tag,
  className,
}: TreatmentCardProps) {
  return (
    <motion.article
      className={`group glass-luxury rounded-2xl overflow-hidden ${className ?? ""}`}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative aspect-[16/11] overflow-hidden">
        {imageFolder ? (
          <RotatingImage
            folder={imageFolder}
            alt={title}
            intervalMs={20000}
            className="absolute inset-0 transition-transform duration-500 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 44vw, 360px"
          />
        ) : (
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 44vw, 360px"
          />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.34),transparent_60%)]" />
        {tag ? (
          <div className="absolute left-4 top-4 rounded-full border border-white/35 bg-white/55 backdrop-blur-xl px-3 py-1">
            <span className="font-body text-[11px] font-[500] tracking-[0.32em] uppercase text-[color:var(--color-forest)]">
              {tag}
            </span>
          </div>
        ) : null}
      </div>

      <div className="px-5 py-5">
        <h3 className="font-heading text-[20px] sm:text-[22px] font-[600] text-[color:var(--color-charcoal)]">{title}</h3>
        <p className="mt-3 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/75">{description}</p>
      </div>
    </motion.article>
  );
}

