"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import RotatingImage from "@/components/ui/RotatingImage";
import { AQUALYX } from "@/lib/site-content";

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
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-6">
            <p className="label-luxury text-[color:var(--color-sage)]">Body Contouring</p>
            <h2 className="mt-4 font-heading text-[36px] sm:text-[48px] lg:text-[52px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)]">
              {AQUALYX.title}
            </h2>
            <p className="mt-3 font-heading text-[20px] italic text-[color:var(--color-charcoal)]/85">
              {AQUALYX.subtitle}
            </p>
            <p className="mt-6 font-body text-[16px] sm:text-[17px] leading-[1.9] text-[color:var(--color-charcoal)]/78">
              {AQUALYX.description}
            </p>

            <p className="mt-8 font-body text-[12px] font-[600] uppercase tracking-[0.2em] text-[color:var(--color-sage)]">
              Common Areas
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {AQUALYX.areas.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-[color:var(--color-charcoal)]/12 bg-white/60 px-4 py-2 font-body text-[13px] text-[color:var(--color-charcoal)]/85"
                >
                  {area}
                </li>
              ))}
            </ul>

            <p className="mt-8 font-body text-[12px] font-[600] uppercase tracking-[0.2em] text-[color:var(--color-sage)]">
              Benefits
            </p>
            <ul className="mt-4 space-y-3">
              {AQUALYX.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 font-body text-[15px] text-[color:var(--color-charcoal)]/82">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-gold)]" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>

            <a
              href="#booking"
              className="btn-luxury focus-luxury mt-10 inline-flex h-12 items-center justify-center rounded-full bg-[color:var(--color-forest)] px-8 text-[color:var(--color-cream)]"
            >
              Book Aqualyx Consultation
            </a>
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[28px]">
              <div className="relative h-[360px] w-full sm:h-[420px] lg:h-[520px]">
                <RotatingImage
                  folder="Body Contouring"
                  alt="Aqualyx body contouring at Mayon Aesthetic Centre"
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
