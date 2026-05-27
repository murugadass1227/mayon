"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { CLINIC } from "@/lib/contact";

export default function FindUs() {
  return (
    <section id="contact" className="relative section-space bg-[color:var(--color-ivory)]/50">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-5">
            <p className="label-luxury text-[color:var(--color-sage)]">Find Us</p>
            <h2 className="mt-4 font-heading text-[38px] font-[600] leading-[1.1] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[44px]">
              Visit Mayon Aesthetic Centre, Velachery.
            </h2>
            <p className="mt-5 font-body text-[16px] leading-[1.85] text-[color:var(--color-charcoal)]/78">
              {CLINIC.address}
            </p>
            <div className="mt-8 space-y-4 font-body text-[15px] text-[color:var(--color-charcoal)]/82">
              <p>
                <span className="font-[500] uppercase tracking-[0.12em] text-[#6B6B6B]">Phone · </span>
                <a href={`tel:${CLINIC.phone}`} className="underline-luxury focus-luxury rounded-md">
                  {CLINIC.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="font-[500] uppercase tracking-[0.12em] text-[#6B6B6B]">Email · </span>
                <a href={`mailto:${CLINIC.email}`} className="underline-luxury focus-luxury rounded-md">
                  {CLINIC.email}
                </a>
              </p>
              <p>
                <span className="font-[500] uppercase tracking-[0.12em] text-[#6B6B6B]">Hours · </span>
                {CLINIC.hours}
              </p>
            </div>
            <a
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-luxury focus-luxury mt-8 inline-flex h-11 items-center justify-center rounded-full bg-[color:var(--color-forest)] px-7 text-[color:var(--color-cream)]"
            >
              Open In Google Maps
            </a>
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-7">
            <div className="overflow-hidden rounded-[28px] border border-white/60 shadow-[0_24px_70px_rgba(0,0,0,0.06)]">
              <iframe
                title="Mayon Aesthetic Centre location map"
                src="https://www.google.com/maps?q=Mayon+Aesthetic+Centre+Velachery+Chennai&output=embed"
                className="h-[320px] w-full sm:h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
