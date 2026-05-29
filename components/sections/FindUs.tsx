"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { CLINIC } from "@/lib/contact";
import { SectionHeader } from "./shared";

export default function FindUs() {
  return (
    <section id="contact" className="relative section-space overflow-hidden bg-[color:var(--color-ivory)]/50">
      <div className="section-ambient-sage opacity-40" aria-hidden />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-5">
            <SectionHeader
              label="Find Us"
              title="Visit Mayon Aesthetic Centre, Velachery."
              description={CLINIC.address}
            />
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
              className="btn-luxury btn-luxury-primary focus-luxury mt-8 inline-flex h-11 items-center justify-center px-8"
            >
              Open In Google Maps
            </a>
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-7">
            <div className="image-frame-luxury overflow-hidden">
              <iframe
                title="Mayon Aesthetic Centre location map"
                src="https://www.google.com/maps?q=Mayon+Aesthetic+Centre+Velachery+Chennai&output=embed"
                className="relative z-[1] h-[320px] w-full sm:h-[420px]"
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
