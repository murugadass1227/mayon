"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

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
      className="glass-luxury rounded-2xl border border-white/25 px-6 py-6"
    >
      <h3 className="font-heading text-[20px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[22px]">
        {title}
      </h3>
      <p className="mt-3 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/78">{description}</p>
      {idealFor ? (
        <p className="mt-4 font-body text-[13px] font-[500] uppercase tracking-[0.12em] text-[color:var(--color-sage)]">
          Ideal for: <span className="normal-case tracking-normal text-[color:var(--color-charcoal)]/75">{idealFor}</span>
        </p>
      ) : null}
      {benefits && benefits.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {benefits.map((b) => (
            <li key={b} className="flex items-start gap-2 font-body text-[14px] text-[color:var(--color-charcoal)]/78">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[color:var(--color-gold)]" aria-hidden />
              {b}
            </li>
          ))}
        </ul>
      ) : null}
    </motion.article>
  );
}
