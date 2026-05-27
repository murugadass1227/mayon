"use client";

import { motion } from "framer-motion";
import { LogoMark } from "../ui/MayonLogo";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const tags = ["Doctor-Led Procedures", "Global PMU Expertise", "Advanced Skin & Hair"];

const features = [
  { label: "Global PMU Educator Expertise", icon: "spark" },
  { label: "Doctor-Led PMU, GFC & Aqualyx Procedures", icon: "shield" },
  { label: "Advanced Skin & Hair Technologies", icon: "pulse" },
  { label: "Luxury Clinical Experience", icon: "leaf" },
  { label: "Personalized Treatment Planning", icon: "plan" },
  { label: "Premium Safety & Hygiene Standards", icon: "check" },
];

function FeatureIcon({ type }: { type: string }) {
  const common = "stroke-[color:var(--color-forest)]";
  switch (type) {
    case "spark":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden className={common}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "shield":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden className={common}>
          <path d="M12 3l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V6l8-3z" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "pulse":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden className={common}>
          <path d="M4 12h4l2-6 4 12 2-6h4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "leaf":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden className={common}>
          <path d="M4 20c8-1 14-7 16-16-9 2-15 8-16 16z" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M8 16c3-1 6-4 8-8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "plan":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden className={common}>
          <rect x="4" y="5" width="16" height="14" rx="2" strokeWidth="1.5" />
          <path d="M8 9h8M8 13h5" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden className={common}>
          <path d="M5 12l4 4 10-10" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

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
          {/* Left — forest green brand card */}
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
                Our clinic combines clinical expertise, modern technology, and luxury care to deliver refined,
                natural-looking transformations tailored to every individual.
              </p>

              <div className="mt-8 flex w-full max-w-[320px] flex-col gap-3">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/55 px-5 py-3 font-body text-[10px] font-[500] uppercase tracking-[0.14em] text-white sm:text-[11px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — editorial content */}
          <motion.div variants={fadeInUp} className="order-2 flex flex-col justify-center py-4 lg:py-8">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-[color:var(--color-charcoal)]/25 sm:w-14" aria-hidden />
              <p className="font-body text-[11px] font-[500] uppercase tracking-[0.28em] text-[#5C5C5C] sm:text-[12px]">
                About Us
              </p>
            </div>

            <h2 className="mt-5 font-heading text-[34px] font-[400] leading-[1.12] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[42px] lg:text-[46px] xl:text-[52px]">
              Advanced aesthetic care with{" "}
              <em className="font-heading italic text-[color:var(--color-charcoal)]">precision</em> & expertise.
            </h2>

            <p className="mt-6 max-w-xl font-body text-[15px] leading-[1.85] text-[#4A4A4A] sm:text-[16px]">
              Mayon Aesthetic Centre is a luxury aesthetic and PMU clinic dedicated to enhancing confidence through
              advanced beauty, skin, scalp, and rejuvenation treatments.
            </p>
            <p className="mt-4 max-w-xl font-body text-[15px] leading-[1.85] text-[#4A4A4A] sm:text-[16px]">
              Our clinic is recognized for delivering sophisticated, customized aesthetic solutions using premium
              technologies, international techniques, and personalized treatment planning.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
              {features.map((f) => (
                <div key={f.label} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[color:var(--color-forest)]/15 bg-white/60">
                    <FeatureIcon type={f.icon} />
                  </span>
                  <p className="font-body text-[14px] leading-[1.65] text-[color:var(--color-charcoal)]/85 sm:text-[15px]">
                    {f.label}
                  </p>
                </div>
              ))}
            </div>

            <motion.a
              href="#treatments"
              className="btn-luxury focus-luxury mt-10 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-[color:var(--color-forest)] px-7 text-[color:var(--color-cream)] shadow-[0_14px_36px_rgba(45,74,62,0.2)] hover:bg-[#264033]"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">
                Discover Our Clinic
              </span>
              <ArrowIcon />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
