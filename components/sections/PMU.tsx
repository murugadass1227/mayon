"use client";

import { motion } from "framer-motion";
import { clipReveal, fadeInUp, staggerContainer } from "@/lib/animations";
import RotatingImage from "@/components/ui/RotatingImage";
import ServiceBlock from "@/components/ui/ServiceBlock";
import {
  PMU_INTRO,
  PMU_BROWS,
  PMU_LIPS,
  PMU_EYELINER,
} from "@/lib/site-content";

function SubsectionHeader({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-6">
      <p className="label-luxury text-[color:var(--color-sage)]">{label}</p>
      <h3 className="mt-2 font-heading text-[28px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[32px]">
        {title}
      </h3>
    </div>
  );
}

export default function PMU() {
  return (
    <section id="pmu" className="relative section-space">
      <div className="absolute inset-0 pointer-events-none opacity-60 bg-[radial-gradient(circle_at_18%_20%,rgba(201,168,76,0.10),transparent_55%),radial-gradient(circle_at_85%_70%,rgba(92,107,90,0.10),transparent_55%)]" />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeInUp} className="max-w-3xl">
            <p className="label-luxury text-[color:var(--color-sage)]">PMU</p>
            <h2 className="mt-4 font-heading text-[40px] sm:text-[52px] lg:text-[58px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)]">
              {PMU_INTRO.title}
            </h2>
            <p className="mt-3 font-heading text-[20px] italic text-[color:var(--color-charcoal)]/85 sm:text-[22px]">
              {PMU_INTRO.subtitle}
            </p>
            {PMU_INTRO.paragraphs.map((p, i) => (
              <p
                key={p.slice(0, 32)}
                className={`font-body text-[16px] sm:text-[17px] leading-[1.9] text-[color:var(--color-charcoal)]/78 ${i === 0 ? "mt-6" : "mt-4"}`}
              >
                {p}
              </p>
            ))}
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <motion.div variants={clipReveal} className="lg:col-span-5 lg:sticky lg:top-[108px]">
              <div className="relative overflow-hidden rounded-[28px]">
                <div className="relative h-[360px] w-full sm:h-[420px] lg:h-[480px]">
                  <RotatingImage
                    folder="PMU — Permanent Makeup"
                    alt="PMU artistry at Mayon Aesthetic Centre"
                    className="absolute inset-0"
                    sizes="(max-width: 1024px) 92vw, 480px"
                    priority
                  />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.22),transparent_65%)]" />
              </div>
            </motion.div>

            <div className="lg:col-span-7 space-y-14">
              <div>
                <SubsectionHeader label="Brow PMU" title="Signature Brow Enhancements" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {PMU_BROWS.map((item) => (
                    <ServiceBlock
                      key={item.title}
                      title={item.title}
                      description={item.description}
                      idealFor={"idealFor" in item ? item.idealFor : undefined}
                    />
                  ))}
                </div>
              </div>

              <div>
                <SubsectionHeader label="Lip PMU" title="Lip Enhancements with Natural Elegance" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {PMU_LIPS.map((item) => (
                    <ServiceBlock key={item.title} title={item.title} description={item.description} />
                  ))}
                </div>
              </div>

              <div>
                <SubsectionHeader label="Eyeliner PMU" title={PMU_EYELINER.subtitle} />
                <ServiceBlock
                  title="Semi-Permanent Eyeliner"
                  description={PMU_EYELINER.description}
                  benefits={PMU_EYELINER.benefits}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
