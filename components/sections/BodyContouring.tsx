"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import RotatingImage from "@/components/ui/RotatingImage";

const treatments = [
  { title: "Cryolipolysis", desc: "Targeted sculpting with controlled cooling — designed for subtle refinement." },
  { title: "RF Body Tightening", desc: "Heat-based firmness support for a smoother, tighter appearance." },
  { title: "Ultrasound Cavitation", desc: "A gentle approach to contouring — focus on finesse, not extremes." },
  { title: "Lymphatic Drainage", desc: "A calming reset for fluid balance, comfort, and post-treatment support." },
];

export default function BodyContouring() {
  return (
    <section id="body" className="relative section-space overflow-hidden">
      <div className="absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(201,168,76,0.18),transparent_65%)] blur-3xl" />
      <div className="absolute -bottom-32 -left-28 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(92,107,90,0.16),transparent_65%)] blur-3xl" />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-6">
            <p className="label-luxury text-[color:var(--color-sage)]">Body Contouring</p>
            <h2 className="mt-4 font-heading text-[40px] sm:text-[52px] lg:text-[62px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)]">
              Sculpted, never severe
            </h2>
            <p className="mt-6 font-body text-[16px] sm:text-[18px] text-[color:var(--color-charcoal)]/78">
              Contouring is a study in proportion. We focus on subtle refinement — a smoother silhouette, a calmer
              profile, and results that feel quietly confident.
            </p>

            <div className="mt-10 relative">
              <p
                aria-hidden
                className="pointer-events-none select-none absolute -top-10 -left-2 font-heading text-[74px] sm:text-[92px] font-[800] tracking-[-0.06em] text-[color:var(--color-charcoal)]/5"
              >
                MAYON
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3">
                {treatments.map((t) => (
                  <div key={t.title} className="glass-luxury rounded-2xl px-6 py-5">
                    <p className="font-heading text-[18px] font-[600] text-[color:var(--color-charcoal)]">
                      {t.title}
                    </p>
                    <p className="mt-2 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/74">{t.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[28px]">
              <div className="relative h-[360px] w-full sm:h-[420px] lg:h-[520px]">
                <RotatingImage
                  folder="Body Contouring"
                  alt="Luxury body contouring experience"
                  className="absolute inset-0"
                  sizes="(max-width: 1024px) 92vw, 860px"
                />
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.20),transparent_60%)]" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

