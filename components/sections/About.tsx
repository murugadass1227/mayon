"use client";

import { motion } from "framer-motion";
import { LogoMark } from "../ui/MayonLogo";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ABOUT } from "@/lib/site-content";

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="relative section-space bg-[#F7F6F0]">
      <div className="container-luxury relative">
        <motion.div
          className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20 lg:items-stretch"
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp} className="order-1">
            <div className="flex h-full min-h-[480px] flex-col items-center justify-center rounded-[4px] bg-[color:var(--color-forest)] px-8 py-12 text-center sm:px-10 sm:py-14 lg:min-h-[620px]">
              <div className="flex flex-col items-center">
                <LogoMark size={80} variant="light" />
                <div className="mt-6 flex flex-col items-center gap-1">
                  <span className="font-logo text-[28px] font-[700] tracking-[0.08em] text-white sm:text-[32px]">
                    MAYON
                  </span>
                  <span className="font-body text-[11px] font-[400] tracking-[0.38em] uppercase text-white/75">
                    Aesthetic Centre
                  </span>
                </div>
              </div>

              <p className="mt-8 max-w-[320px] font-body text-[14px] leading-[1.85] text-white/82 sm:text-[15px]">
                {ABOUT.cardLine}
              </p>

              <div className="mt-8 flex w-full max-w-[320px] flex-col gap-3">
                {ABOUT.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/55 px-5 py-3 font-body text-[10px] font-[500] uppercase tracking-[0.12em] text-white sm:text-[11px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="order-2 flex flex-col justify-center py-4 lg:py-8">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-[color:var(--color-charcoal)]/25 sm:w-14" aria-hidden />
              <p className="font-body text-[11px] font-[500] uppercase tracking-[0.28em] text-[#5C5C5C] sm:text-[12px]">
                About Us
              </p>
            </div>

            <h2 className="mt-5 font-heading text-[34px] font-[400] leading-[1.12] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[42px] lg:text-[46px] xl:text-[52px]">
              {ABOUT.title}
            </h2>

            {ABOUT.paragraphs.map((p, i) => (
              <p
                key={p.slice(0, 32)}
                className={`max-w-xl font-body text-[15px] leading-[1.85] text-[#4A4A4A] sm:text-[16px] ${i === 0 ? "mt-6" : "mt-4"}`}
              >
                {p}
              </p>
            ))}

            <motion.a
              href="#why"
              className="btn-luxury focus-luxury mt-10 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-[color:var(--color-forest)] px-7 text-[color:var(--color-cream)] shadow-[0_14px_36px_rgba(45,74,62,0.2)] hover:bg-[#264033]"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">
                Why Choose Us
              </span>
              <ArrowIcon />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
