"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import RotatingImage from "@/components/ui/RotatingImage";
import { AQUALYX } from "@/lib/site-content";
import { GoldDot, ImageFrame, SectionEyebrow } from "./shared";

export default function BodyContouring() {
  return (
    <section id="body" className="relative section-space overflow-hidden">
      <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(201,168,76,0.18),transparent_65%)] blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-32 -left-28 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(92,107,90,0.16),transparent_65%)] blur-3xl" aria-hidden />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-6">
            <SectionEyebrow>Body Contouring</SectionEyebrow>
            <h2 className="heading-section mt-5">{AQUALYX.title}</h2>
            <p className="mt-3 font-heading text-[18px] italic leading-[1.45] text-[color:var(--color-charcoal)]/85 sm:text-[20px]">
              {AQUALYX.subtitle}
            </p>
            <p className="mt-6 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/76 sm:text-[16px]">
              {AQUALYX.description}
            </p>

            <p className="mt-8 font-body text-[12px] font-[600] uppercase tracking-[0.2em] text-[color:var(--color-sage)]">
              Common Areas
            </p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {AQUALYX.areas.map((area) => (
                <li key={area}>
                  <span className="badge-luxury !tracking-[0.1em] !text-[11px] normal-case">{area}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 font-body text-[12px] font-[600] uppercase tracking-[0.2em] text-[color:var(--color-sage)]">
              Benefits
            </p>
            <ul className="mt-4 space-y-3">
              {AQUALYX.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 font-body text-[15px] text-[color:var(--color-charcoal)]/82">
                  <GoldDot className="mt-2" />
                  {b}
                </li>
              ))}
            </ul>

            <a
              href="#booking"
              className="btn-luxury btn-luxury-primary focus-luxury mt-10 inline-flex h-12 items-center justify-center px-8"
            >
              Book Aqualyx Consultation
            </a>
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-6">
            <ImageFrame aspectClassName="relative h-[360px] w-full sm:h-[420px] lg:h-[520px]">
              <RotatingImage
                folder="Body Contouring"
                alt="Aqualyx body contouring at Mayon Aesthetic Centre"
                className="absolute inset-0 transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover/frame:scale-[1.03]"
                sizes="(max-width: 1024px) 92vw, 860px"
              />
            </ImageFrame>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
