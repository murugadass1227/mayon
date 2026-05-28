"use client";

import { motion } from "framer-motion";
import BeforeAfterSlider from "../ui/BeforeAfterSlider";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import RotatingImage from "@/components/ui/RotatingImage";
import { useEffect, useState } from "react";

export default function SMP() {
  const [showBeforeAfter, setShowBeforeAfter] = useState(true);

  useEffect(() => {
    let ignore = false;
    (async () => {
      try {
        const res = await fetch(
          `/api/images?folder=${encodeURIComponent("SMP — Scalp Micropigmentation")}`,
          { cache: "force-cache" }
        );
        if (!res.ok) return;
        const data = (await res.json()) as { images?: unknown };
        const list = Array.isArray(data.images) ? data.images.filter((x): x is string => typeof x === "string") : [];

        // If we only have a single SMP image, the before/after slider is not useful.
        if (!ignore) setShowBeforeAfter(list.length >= 2);
      } catch {
        // ignore
      }
    })();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section id="smp" className="relative section-space bg-[color:var(--color-forest)] text-[color:var(--color-cream)]">
      <div className="absolute inset-0 pointer-events-none opacity-70 bg-[radial-gradient(circle_at_25%_25%,rgba(201,168,76,0.18),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(245,240,232,0.08),transparent_50%)]" />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-5">
            <p className="label-luxury text-[color:var(--color-cream)]/75">SMP</p>
            <h2 className="mt-4 font-heading text-[44px] sm:text-[56px] lg:text-[64px] font-[700] tracking-[-0.03em]">
              Scalp Micropigmentation
            </h2>
            <p className="mt-6 font-body text-[16px] sm:text-[18px] text-[color:var(--color-cream)]/78">
              Designed for realism and softness — a treatment that restores the look of density with precision
              micro-impressions and refined pigment selection.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#final-cta"
                className="btn-luxury focus-luxury h-12 px-7 bg-[color:var(--color-gold)] text-[color:var(--color-forest)] shadow-[0_22px_60px_rgba(0,0,0,0.22)]"
              >
                Book SMP Consult
              </a>
              <a
                href="#faq"
                className="btn-luxury focus-luxury h-12 px-7 border border-white/25 bg-white/10 text-[color:var(--color-cream)] hover:bg-white/16"
              >
                Read FAQ
              </a>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-6">
              <div className="relative overflow-hidden rounded-[28px]">
                <div className="relative h-[280px] w-full sm:h-[340px] lg:h-[360px]">
                  <RotatingImage
                    folder="SMP — Scalp Micropigmentation"
                    alt="Cinematic scalp visuals"
                    className="absolute inset-0"
                    sizes="(max-width: 1024px) 92vw, 860px"
                  />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.28),transparent_60%)]" />
              </div>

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

