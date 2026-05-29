"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import RotatingImage from "@/components/ui/RotatingImage";
import ServiceBlock from "@/components/ui/ServiceBlock";
import {
  PMU_INTRO,
  PMU_BROWS,
  PMU_LIPS,
  PMU_EYELINER,
  PMU_MEDIA,
} from "@/lib/site-content";
import { ImageFrame, SectionEyebrow, SubsectionHeader } from "./shared";

type PMUMediaKey = keyof typeof PMU_MEDIA;

function PMUVisual({ category }: { category: PMUMediaKey }) {
  const media = PMU_MEDIA[category];

  return (
    <ImageFrame aspectClassName="relative h-[280px] w-full sm:h-[340px] lg:h-[400px]">
      <RotatingImage
        folder={media.imageFolder}
        alt={media.alt}
        fallbackSrc={media.fallbackSrc}
        className="absolute inset-0 transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover/frame:scale-[1.03]"
        sizes="(max-width: 1024px) 92vw, 480px"
        priority={category === "brows"}
      />
    </ImageFrame>
  );
}

function PMUCategorySection({
  label,
  title,
  category,
  reversed = false,
  children,
}: {
  label: string;
  title: string;
  category: PMUMediaKey;
  reversed?: boolean;
  children: ReactNode;
}) {
  return (
    <motion.div variants={fadeInUp} className="border-t border-[color:var(--color-charcoal)]/8 pt-14 first:border-t-0 first:pt-0 sm:pt-16">
      <SubsectionHeader label={label} title={title} />
      <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <div
          className={
            reversed
              ? "order-2 lg:order-2 lg:col-span-5"
              : "order-2 lg:order-1 lg:col-span-5"
          }
        >
          <PMUVisual category={category} />
        </div>
        <div
          className={
            reversed
              ? "order-1 lg:order-1 lg:col-span-7"
              : "order-1 lg:order-2 lg:col-span-7"
          }
        >
          {children}
        </div>
      </div>
    </motion.div>
  );
}

export default function PMU() {
  return (
    <section id="pmu" className="relative section-space overflow-hidden">
      <div className="section-ambient opacity-60" aria-hidden />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeInUp} className="max-w-3xl">
            <SectionEyebrow>PMU</SectionEyebrow>
            <h2 className="heading-section mt-5">{PMU_INTRO.title}</h2>
            <p className="mt-3 font-heading text-[18px] italic leading-[1.45] text-[color:var(--color-charcoal)]/85 sm:text-[22px]">
              {PMU_INTRO.subtitle}
            </p>
            {PMU_INTRO.paragraphs.map((p, i) => (
              <p
                key={p.slice(0, 32)}
                className={`font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/76 sm:text-[16px] ${i === 0 ? "mt-6" : "mt-4"}`}
              >
                {p}
              </p>
            ))}
          </motion.div>

          {/* Intro visual — full width, sets tone before category blocks */}
          <motion.div variants={fadeInUp} className="mt-10 lg:mt-12">
            <div className="image-frame-luxury relative h-[220px] overflow-hidden sm:h-[280px] lg:h-[320px]">
              <Image
                src="/images/pmu-editorial.jpg"
                alt="Permanent makeup artistry at Mayon Aesthetic Centre"
                fill
                className="object-cover object-[center_25%]"
                sizes="(max-width: 768px) 100vw, 1280px"
                priority
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(44,44,44,0.35),transparent_55%)]" aria-hidden />
            </div>
          </motion.div>

          <div className="mt-14 space-y-14 sm:mt-16 sm:space-y-16">
            <PMUCategorySection label="Brow PMU" title="Signature Brow Enhancements" category="brows">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {PMU_BROWS.map((item) => (
                  <ServiceBlock
                    key={item.title}
                    title={item.title}
                    description={item.description}
                    idealFor={"idealFor" in item ? item.idealFor : undefined}
                  />
                ))}
              </div>
            </PMUCategorySection>

            <PMUCategorySection
              label="Lip PMU"
              title="Lip Enhancements with Natural Elegance"
              category="lips"
              reversed
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {PMU_LIPS.map((item) => (
                  <ServiceBlock key={item.title} title={item.title} description={item.description} />
                ))}
              </div>
            </PMUCategorySection>

            <PMUCategorySection label="Eyeliner PMU" title={PMU_EYELINER.subtitle} category="eyeliner">
              <ServiceBlock
                title="Semi-Permanent Eyeliner"
                description={PMU_EYELINER.description}
                benefits={PMU_EYELINER.benefits}
              />
            </PMUCategorySection>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
