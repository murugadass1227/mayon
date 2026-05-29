"use client";

import { motion } from "framer-motion";
import BeforeAfterSlider from "../ui/BeforeAfterSlider";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import RotatingImage from "@/components/ui/RotatingImage";
import { useEffect, useState } from "react";
import { SMP as SMP_CONTENT } from "@/lib/site-content";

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
            <p className="label-luxury text-[color:var(--color-cream)]/75">Scalp Micropigmentation</p>
            <h2 className="mt-4 font-heading text-[40px] sm:text-[52px] lg:text-[56px] font-[700] tracking-[-0.03em]">
              {SMP_CONTENT.title}
            </h2>
            <p className="mt-3 font-heading text-[18px] italic text-[color:var(--color-cream)]/85 sm:text-[20px]">
              {SMP_CONTENT.subtitle}
            </p>
            <p className="mt-6 font-body text-[16px] sm:text-[17px] leading-[1.9] text-[color:var(--color-cream)]/78">
              {SMP_CONTENT.description}
            </p>

            <ul className="mt-8 space-y-3">
              {SMP_CONTENT.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 font-body text-[15px] text-[color:var(--color-cream)]/82">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-gold)]" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#booking"
                className="btn-luxury focus-luxury h-12 px-7 bg-[color:var(--color-gold)] text-[color:var(--color-forest)] shadow-[0_22px_60px_rgba(0,0,0,0.22)]"
              >
                Book SMP Consultation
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
                    alt="Scalp micropigmentation at Mayon Aesthetic Centre"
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
