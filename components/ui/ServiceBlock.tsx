"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";
import { GoldDot } from "@/components/sections/shared";
import BookTreatmentButton from "@/components/ui/BookTreatmentButton";

function isVideoSrc(src: string) {
  return /\.(mp4|webm|mov)(\?.*)?$/i.test(src);
}

type ServiceBlockProps = {
  title: string;
  description: string;
  idealFor?: string;
  benefits?: string[];
  image?: string;
  imageAlt?: string;
};

export default function ServiceBlock({
  title,
  description,
  idealFor,
  benefits,
  image,
  imageAlt,
}: ServiceBlockProps) {
  if (image) {
    return (
      <motion.article
        variants={fadeInUp}
        className="card-luxury group flex h-full flex-col overflow-hidden sm:flex-row"
      >
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-auto sm:h-auto sm:w-[40%] sm:min-h-[220px] md:min-h-[240px]">
          {isVideoSrc(image) ? (
            <video
              src={image}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.05]"
              autoPlay
              muted
              loop
              playsInline
              aria-label={imageAlt ?? title}
            />
          ) : (
            <Image
              src={image}
              alt={imageAlt ?? title}
              fill
              className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.05]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
            />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(45,74,62,0.18),transparent_50%)] sm:bg-[linear-gradient(to_right,rgba(45,74,62,0.12),transparent_55%)]" />
          <span
            className="pointer-events-none absolute left-3 top-3 h-6 w-6 rounded-tl-md border-l border-t border-[color:var(--color-gold)]/45 opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:left-4 sm:top-4"
            aria-hidden
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6 lg:p-7">
          <h3 className="font-heading text-[18px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[20px]">
            {title}
          </h3>
          <div className="divider-gold mt-3 max-w-[40px]" aria-hidden />
          <p className="mt-4 font-body text-[14px] leading-[1.88] text-[color:var(--color-charcoal)]/76 sm:text-[15px] sm:leading-[1.9]">
            {description}
          </p>
          {idealFor ? (
            <p className="mt-4 font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-[color:var(--color-sage)]">
              Ideal for:{" "}
              <span className="normal-case tracking-normal text-[color:var(--color-charcoal)]/72">{idealFor}</span>
            </p>
          ) : null}
          {benefits && benefits.length > 0 ? (
            <ul className="mt-5 space-y-2.5 border-t border-[color:var(--color-charcoal)]/6 pt-4">
              {benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 font-body text-[14px] leading-[1.7] text-[color:var(--color-charcoal)]/76"
                >
                  <GoldDot className="mt-2" />
                  {b}
                </li>
              ))}
            </ul>
          ) : null}
          <BookTreatmentButton treatment={title} className="mt-5 sm:mt-6" />
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      variants={fadeInUp}
      className="glass-luxury glass-luxury-interactive group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] px-6 py-6 sm:px-7 sm:py-7"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,rgba(201,168,76,0.35),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      />
      <h3 className="font-heading text-[19px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[21px]">
        {title}
      </h3>
      <p className="mt-3 font-body text-[14px] leading-[1.88] text-[color:var(--color-charcoal)]/76 sm:text-[15px] sm:leading-[1.9]">
        {description}
      </p>
      {idealFor ? (
        <p className="mt-4 font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-[color:var(--color-sage)]">
          Ideal for:{" "}
          <span className="normal-case tracking-normal text-[color:var(--color-charcoal)]/72">{idealFor}</span>
        </p>
      ) : null}
      {benefits && benefits.length > 0 ? (
        <ul className="mt-5 space-y-2.5 border-t border-[color:var(--color-charcoal)]/6 pt-4">
          {benefits.map((b) => (
            <li
              key={b}
              className="flex items-start gap-2.5 font-body text-[14px] leading-[1.7] text-[color:var(--color-charcoal)]/76"
            >
              <GoldDot className="mt-2" />
              {b}
            </li>
          ))}
        </ul>
      ) : null}
      <BookTreatmentButton treatment={title} className="mt-5 sm:mt-6" />
    </motion.article>
  );
}
