"use client";

import { motion } from "framer-motion";
import BeforeAfterSlider from "../ui/BeforeAfterSlider";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import RotatingImage from "@/components/ui/RotatingImage";
import { useEffect, useState } from "react";
import { SMP as SMP_CONTENT } from "@/lib/site-content";
import { GoldDot, ImageFrame, SectionEyebrow } from "./shared";

export default function SMP() {
  const [showBeforeAfter, setShowBeforeAfter] = useState(true);

  useEffect(() => {
    let ignore = false;
    (async () => {
      try {
        const res = await fetch(`/api/images?folder=${encodeURIComponent("SMP — Scalp Micropigmentation")}`, {
          cache: "force-cache",
        });
        if (!res.ok) return;
        const data = (await res.json()) as { images?: unknown };
        const list = Array.isArray(data.images) ? data.images.filter((x): x is string => typeof x === "string") : [];
        if (!ignore) setShowBeforeAfter(list.length >= 2);
      } catch {
        /* ignore */
      }
    })();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section id="smp" className="relative section-space overflow-hidden bg-[color:var(--color-forest)] text-[color:var(--color-cream)]">
      <div
        className="pointer-events-none absolute inset-0 opacity-75 bg-[radial-gradient(circle_at_25%_25%,rgba(201,168,76,0.2),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(245,240,232,0.08),transparent_50%)]"
        aria-hidden
      />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-5">
            <SectionEyebrow tone="light">Scalp Micropigmentation</SectionEyebrow>
            <h2 className="mt-5 font-heading text-[40px] font-[700] leading-[1.06] tracking-[-0.03em] sm:text-[52px] lg:text-[56px]">
              {SMP_CONTENT.title}
            </h2>
            <p className="mt-3 font-heading text-[18px] italic leading-[1.45] text-[color:var(--color-cream)]/85 sm:text-[20px]">
              {SMP_CONTENT.subtitle}
            </p>
            <p className="mt-6 font-body text-[15px] leading-[1.9] text-[color:var(--color-cream)]/76 sm:text-[16px]">
              {SMP_CONTENT.description}
            </p>

            <ul className="mt-8 space-y-3">
              {SMP_CONTENT.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 font-body text-[15px] text-[color:var(--color-cream)]/82">
                  <GoldDot />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#booking" className="btn-luxury btn-luxury-gold focus-luxury h-12 px-8">
                Book SMP Consultation
              </a>
              <a
                href="#faq"
                className="btn-luxury focus-luxury h-12 border border-white/25 bg-white/10 px-8 text-[color:var(--color-cream)] hover:bg-white/16"
              >
                Read FAQ
              </a>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-6">
              <ImageFrame aspectClassName="relative h-[280px] w-full sm:h-[340px] lg:h-[360px]">
                <RotatingImage
                  folder="SMP — Scalp Micropigmentation"
                  alt="Scalp micropigmentation at Mayon Aesthetic Centre"
                  className="absolute inset-0 transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover/frame:scale-[1.03]"
                  sizes="(max-width: 1024px) 92vw, 860px"
                />
                <div className="absolute inset-0 z-[3] bg-[linear-gradient(to_top,rgba(0,0,0,0.32),transparent_62%)]" />
              </ImageFrame>

              {showBeforeAfter ? (
                <BeforeAfterSlider
                  beforeSrc="/images/smp-before.jpg"
                  afterSrc="/images/smp-after.jpg"
                  alt="SMP before and after"
                />
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
