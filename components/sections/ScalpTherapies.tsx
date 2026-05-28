"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import RotatingImage from "@/components/ui/RotatingImage";

const therapies = [
  { title: "PRP Hair", desc: "Targeted regenerative support for density, strength, and scalp vitality." },
  { title: "GFC Therapy", desc: "Advanced growth-factor care designed to support follicles and scalp health." },
  { title: "Mesotherapy", desc: "Micro-infusions tailored to your scalp’s needs — calm, balanced, consistent." },
  { title: "Low-Level Laser Therapy", desc: "Non-invasive stimulation designed to support a healthier growth cycle." },
];

export default function ScalpTherapies() {
  return (
    <section id="scalp" className="relative section-space">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-5">
            <p className="label-luxury text-[color:var(--color-sage)]">Scalp Therapies</p>
            <h2 className="mt-4 font-heading text-[40px] sm:text-[52px] lg:text-[62px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)]">
              Doctor-led scalp health
            </h2>
            <p className="mt-6 font-body text-[16px] sm:text-[18px] text-[color:var(--color-charcoal)]/78">
              Density begins with a calm, balanced scalp. We approach hair restoration as a clinical story — diagnosis,
              targeted therapy, and consistent follow-through.
            </p>

            <div className="mt-8 space-y-3">
              {therapies.map((t) => (
                <div key={t.title} className="glass-luxury rounded-2xl px-6 py-5">
                  <p className="font-heading text-[18px] font-[600] text-[color:var(--color-charcoal)]">
                    {t.title}
                  </p>
                  <p className="mt-2 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/74">{t.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[28px]">
              <div className="relative h-[360px] w-full sm:h-[420px] lg:h-[520px]">
                <RotatingImage
                  folder="Scalp Therapies"
                  alt="Scalp therapy consultation"
                  className="absolute inset-0"
                  sizes="(max-width: 1024px) 92vw, 860px"
                />
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.18),transparent_65%)]" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

