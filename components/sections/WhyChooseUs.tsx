"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { WHY_CHOOSE } from "@/lib/site-content";
import { GoldDot, ImageFrame, SectionHeader } from "./shared";

export default function WhyChooseUs() {
  return (
    <section className="relative section-space overflow-hidden" id="why">
      <div className="section-ambient" aria-hidden />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14"
        >
          <div className="lg:col-span-7">
            <motion.div variants={fadeInUp}>
              <SectionHeader
                label="Why Choose Us"
                title="Why Choose Mayon Aesthetic Centre"
                description="Premium safety, personalized planning, and natural refined results — crafted around you at every visit."
              />
            </motion.div>

            <motion.ul variants={fadeInUp} className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {WHY_CHOOSE.map((item) => (
                <li
                  key={item}
                  className="glass-luxury glass-luxury-interactive flex items-start gap-3.5 rounded-[1.25rem] px-5 py-4 sm:px-6 sm:py-5"
                >
                  <GoldDot className="mt-2" />
                  <span className="font-body text-[14px] leading-[1.7] text-[color:var(--color-charcoal)]/86 sm:text-[15px] sm:leading-[1.72]">
                    {item}
                  </span>
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div variants={fadeInUp} className="lg:col-span-5 lg:sticky lg:top-[108px]">
            <ImageFrame aspectClassName="relative min-h-[320px] w-full sm:min-h-[420px] lg:min-h-[640px]">
              <Image
                src="/images/Laser%20Hair%20Removal/HBwDYmbbzLVyO-0abDB_LkJvhA_z9lhwYutP5SKQoYoaXp6ZzacHtKXTlJp_rCf-Wo1LzJ5mVjqN2dcETYSUCfVqd3T4yMb23Y2SSOYHLldW9UOnOsMr4VmdT_4AR5cX40BNJEE4xOu46dLdoc0S4yxT-xXW2k5loyMDaHFbjl8eJBjZeF2tdre4oJ0rAUVm.jpg"
                alt="Luxury clinic interior at Mayon Aesthetic Centre"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 92vw, 480px"
              />
              <div className="absolute inset-0 z-[3] bg-[linear-gradient(to_top,rgba(0,0,0,0.28),transparent_58%)]" />
              <div className="absolute bottom-6 left-6 right-6 z-[4] glass-luxury rounded-2xl px-5 py-5 sm:px-6">
                <p className="label-luxury text-[color:var(--color-sage)]">Luxury Clinical Experience</p>
                <p className="mt-2.5 font-body text-[14px] leading-[1.88] text-[color:var(--color-charcoal)]/76 sm:text-[15px]">
                  Premium safety, personalized planning, and natural refined results — every visit.
                </p>
              </div>
            </ImageFrame>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
