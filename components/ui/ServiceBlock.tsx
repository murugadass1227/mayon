"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";
import { GoldDot } from "@/components/sections/shared";

type ServiceBlockProps = {
  title: string;
  description: string;
  idealFor?: string;
  benefits?: string[];
};

export default function ServiceBlock({ title, description, idealFor, benefits }: ServiceBlockProps) {
  return (
    <motion.article
      variants={fadeInUp}
      className="glass-luxury glass-luxury-interactive group relative overflow-hidden rounded-[1.25rem] px-6 py-6 sm:px-7 sm:py-7"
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
            <li key={b} className="flex items-start gap-2.5 font-body text-[14px] leading-[1.7] text-[color:var(--color-charcoal)]/76">
              <GoldDot className="mt-2" />
              {b}
            </li>
          ))}
        </ul>
      ) : null}
    </motion.article>
  );
}
