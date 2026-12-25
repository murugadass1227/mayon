"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { AnimatedCounter, LUXURY_EASE } from "@/components/animations";
import { ClinicBadge } from "@/components/badges/ClinicBadge";
import { AppIcon } from "@/components/icons/IconRegistry";
import { SectionEyebrow } from "@/components/website/SectionPrimitives";
import type { SectionWithItems } from "@/config/defaults";

export function HeroSection({ section }: { section: SectionWithItems }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Image remains still behind while words glide gently upward over it as user scrolls
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -44]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, reduceMotion ? 1 : 0.72]);

  const heroImage =
    section.image_url ||
    "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/mayon/hero-indian-luxury-modern.jpg";
  const heroAlt =
    section.image_alt ||
    "Radiant modern Indian woman in minimalist ivory attire at Mayon Aesthetic Centre";
  const paragraphs = Array.isArray(section.body_paragraphs) ? section.body_paragraphs : [];
  const badges = Array.isArray(section.badges) ? section.badges : [];
  const stats = section.items ?? [];

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Hero"
      className="relative min-h-[auto] overflow-hidden bg-[#F8F5EF] pt-[60px] sm:min-h-[92dvh] sm:pt-[78px] lg:min-h-[100dvh]"
    >
      {/* Subtle architectural dot texture */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.26]"
        aria-hidden
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(45,74,62,0.16) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Still Full-Bleed Background Portrait shifted cleanly right on mobile so subject stays visible */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-y-0 left-[14%] right-0 sm:left-[22%] lg:left-[24%]">
          <Image
            src={heroImage}
            alt={heroAlt}
            fill
            priority
            sizes="(max-width: 640px) 92vw, 100vw"
            className="object-cover object-[72%_14%] opacity-[0.72] sm:object-[68%_14%] sm:opacity-[0.74] lg:object-[70%_14%] lg:opacity-[0.84]"
          />
        </div>

        {/* Seamless ivory scrim — crisp left text readability while keeping the right portrait clearly visible */}
        <div className="absolute inset-0 bg-[linear-gradient(96deg,#F8F5EF_0%,rgba(248,245,239,0.92)_28%,rgba(248,245,239,0.58)_52%,rgba(248,245,239,0.14)_78%,rgba(248,245,239,0.04)_100%)] lg:bg-[linear-gradient(108deg,#F8F5EF_0%,#F8F5EF_34%,rgba(248,245,239,0.92)_46%,rgba(248,245,239,0.62)_60%,rgba(248,245,239,0.18)_78%,rgba(248,245,239,0.06)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(248,245,239,0.48)_0%,transparent_24%,transparent_76%,rgba(248,245,239,0.92)_100%)]" />
        <div
          className="absolute inset-0 opacity-45 bg-[radial-gradient(circle_at_80%_28%,rgba(194,163,107,0.12),transparent_48%)]"
          aria-hidden
        />
      </div>

      {/* Editorial Copy Layer gently scrolling above the still background image */}
      <div className="container-luxury relative z-[2] flex min-h-0 flex-col justify-center py-7 sm:min-h-[calc(92dvh-78px)] sm:py-14 lg:min-h-[calc(100dvh-78px)] lg:py-16">
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="max-w-[780px] will-change-transform"
        >
          <SectionEyebrow tone="default">{section.eyebrow}</SectionEyebrow>

          <h1 className="mt-3 font-heading text-[clamp(1.62rem,4.9vw+0.3rem,4.5rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#262724] sm:mt-6 sm:leading-[1.04]">
            {section.title}
          </h1>

          <div className="mt-3 max-w-[630px] space-y-2 sm:mt-6 sm:space-y-4">
            {paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="font-body text-[12.5px] leading-[1.62] text-[#262724]/86 sm:text-[15.5px] sm:leading-[1.82] lg:text-[16.5px] lg:leading-[1.88]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {badges.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-7 sm:gap-2.5">
              {badges.map((badge, i) => (
                <ClinicBadge
                  key={badge}
                  variant={i === 1 ? "gold" : "sage"}
                  icon={i === 1 ? "Award" : "ShieldCheck"}
                >
                  {badge}
                </ClinicBadge>
              ))}
            </div>
          ) : null}

          <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-9 sm:gap-3.5">
            {section.primary_cta_label ? (
              <a
                href={section.primary_cta_href || "#booking"}
                className="btn-luxury btn-luxury-primary focus-luxury group px-4 whitespace-nowrap sm:px-8"
              >
                <span>{section.primary_cta_label}</span>
                <AppIcon
                  name="ArrowRight"
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 sm:h-4 sm:w-4"
                />
              </a>
            ) : null}

            {section.secondary_cta_label ? (
              <a
                href={section.secondary_cta_href || "#treatments"}
                className="btn-luxury btn-luxury-outline focus-luxury bg-white/75 px-4 whitespace-nowrap backdrop-blur-[2px] sm:px-8"
              >
                <span>{section.secondary_cta_label}</span>
              </a>
            ) : null}
          </div>

          {stats.length > 0 ? (
            <div className="mt-6 grid max-w-[580px] grid-cols-3 gap-2 border-t border-[#262724]/12 pt-4 sm:mt-11 sm:gap-4 sm:pt-7">
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  className="glass-luxury flex h-full flex-col items-center justify-center px-2 py-2.5 text-center sm:px-5 sm:py-5"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E1E8DF] text-[#234638] sm:h-9 sm:w-9">
                    <AppIcon name={stat.icon_name || "Sparkles"} className="h-3 w-3 sm:h-4 sm:w-4" />
                  </div>
                  <p className="mt-1.5 font-heading text-[15px] font-bold leading-none text-[#234638] sm:mt-2 sm:text-[28px]">
                    <AnimatedCounter value={stat.title} />
                  </p>
                  <p className="mt-1 font-body text-[8px] font-semibold uppercase leading-tight tracking-[0.06em] text-[#5B6059] sm:mt-1.5 sm:text-[10.5px] sm:tracking-[0.14em]">
                    {stat.subtitle}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
