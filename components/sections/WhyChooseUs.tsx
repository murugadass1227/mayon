"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { WHY_CHOOSE } from "@/lib/site-content";

export default function WhyChooseUs() {
  return (
    <section className="relative section-space" id="why">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-7">
            <motion.div variants={fadeInUp} className="max-w-2xl">
              <p className="label-luxury text-[color:var(--color-sage)]">Why Choose Us</p>
              <h2 className="mt-4 font-heading text-[38px] font-[600] leading-[1.1] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[48px]">
                Why Choose Mayon Aesthetic Centre
              </h2>
            </motion.div>

            <motion.ul variants={fadeInUp} className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {WHY_CHOOSE.map((item) => (
                <li
                  key={item}
                  className="glass-luxury flex items-start gap-3 rounded-2xl border border-white/25 px-5 py-4"
                >
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[color:var(--color-gold)]"
                    aria-hidden
                  />
                  <span className="font-body text-[15px] leading-[1.65] text-[color:var(--color-charcoal)]/88">
                    {item}
                  </span>
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div variants={fadeInUp} className="lg:col-span-5 lg:sticky lg:top-[108px]">
            <div className="relative overflow-hidden rounded-[28px]">
              <Image
                src="/images/Laser%20Hair%20Removal/HBwDYmbbzLVyO-0abDB_LkJvhA_z9lhwYutP5SKQoYoaXp6ZzacHtKXTlJp_rCf-Wo1LzJ5mVjqN2dcETYSUCfVqd3T4yMb23Y2SSOYHLldW9UOnOsMr4VmdT_4AR5cX40BNJEE4xOu46dLdoc0S4yxT-xXW2k5loyMDaHFbjl8eJBjZeF2tdre4oJ0rAUVm.jpg"
                alt="Luxury clinic interior at Mayon Aesthetic Centre"
                width={900}
                height={1100}
                className="h-full w-full object-cover min-h-[320px] sm:min-h-[420px] lg:min-h-[640px]"
                sizes="(max-width: 1024px) 92vw, 480px"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.22),transparent_55%)]" />
              <div className="absolute bottom-6 left-6 right-6 glass-luxury rounded-2xl px-5 py-4">
                <p className="label-luxury text-[color:var(--color-sage)]">Luxury Clinical Experience</p>
                <p className="mt-2 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/78">
                  Premium safety, personalized planning, and natural refined results — every visit.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
