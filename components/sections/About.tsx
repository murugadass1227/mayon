"use client";

import { motion } from "framer-motion";
import { LogoMark } from "../ui/MayonLogo";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ABOUT } from "@/lib/site-content";
import { SectionEyebrow } from "./shared";

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="relative section-space overflow-hidden bg-[#F7F6F0]">
      <div className="section-ambient-gold opacity-50" aria-hidden />

      <div className="container-luxury relative">
        <motion.div
          className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-14 xl:gap-20"
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp} className="order-1">
            <div className="group relative flex h-full min-h-[480px] flex-col items-center justify-center overflow-hidden rounded-[6px] bg-[color:var(--color-forest)] px-8 py-12 text-center shadow-[0_32px_80px_rgba(45,74,62,0.28)] sm:px-10 sm:py-14 lg:min-h-[620px]">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(201,168,76,0.16),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.12),transparent_50%)]"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute left-4 top-4 h-10 w-10 rounded-tl-md border-l border-t border-[color:var(--color-gold)]/40"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute bottom-4 right-4 h-10 w-10 rounded-br-md border-b border-r border-[color:var(--color-gold)]/40"
                aria-hidden
              />

              <div className="relative flex flex-col items-center">
                <LogoMark size={80} variant="light" />
                <div className="mt-6 flex flex-col items-center gap-1">
                  <span className="font-logo text-[28px] font-[700] tracking-[0.08em] text-white sm:text-[32px]">MAYON</span>
                  <span className="font-body text-[11px] font-[400] tracking-[0.38em] uppercase text-white/75">
                    Aesthetic Centre
                  </span>
                </div>
              </div>

              <p className="relative mt-8 max-w-[320px] font-body text-[14px] leading-[1.88] text-white/84 sm:text-[15px]">
                {ABOUT.cardLine}
              </p>

              <div className="relative mt-8 flex w-full max-w-[320px] flex-col gap-3">
                {ABOUT.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/45 bg-white/8 px-5 py-3 font-body text-[10px] font-[500] uppercase tracking-[0.12em] text-white backdrop-blur-sm transition-colors duration-500 group-hover:border-white/60 sm:text-[11px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="order-2 flex flex-col justify-center py-4 lg:py-8">
            <SectionEyebrow tone="default">About Us</SectionEyebrow>

            <h2 className="mt-5 font-heading text-[34px] font-[400] leading-[1.1] tracking-[-0.025em] text-[color:var(--color-charcoal)] sm:text-[42px] lg:text-[48px] xl:text-[52px]">
              {ABOUT.title}
            </h2>

            {ABOUT.paragraphs.map((p, i) => (
              <p
                key={p.slice(0, 32)}
                className={`max-w-xl font-body text-[15px] leading-[1.88] text-[#4A4A4A] sm:text-[16px] sm:leading-[1.9] ${i === 0 ? "mt-6" : "mt-4"}`}
              >
                {p}
              </p>
            ))}

            <motion.a
              href="#why"
              className="btn-luxury btn-luxury-primary focus-luxury mt-10 inline-flex h-12 w-fit items-center gap-2 px-8"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">Why Choose Us</span>
              <ArrowIcon />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
