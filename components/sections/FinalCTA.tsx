"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { CLINIC } from "@/lib/contact";

export default function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="relative min-h-[88dvh] flex items-center overflow-hidden bg-[color:var(--color-forest)] text-[color:var(--color-cream)]"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/treatments/skin.png"
          alt=""
          fill
          className="object-cover opacity-[0.16]"
          sizes="100vw"
          aria-hidden
        />
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_30%_40%,rgba(201,168,76,0.20),transparent_58%),radial-gradient(circle_at_70%_60%,rgba(245,240,232,0.08),transparent_52%)]" />
        <div className="absolute inset-0 bg-[color:var(--color-forest)]/88" />
      </div>
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,168,76,0.12),transparent_65%)] blur-2xl"
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="container-luxury relative py-20 lg:py-28">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-3xl"
        >
          <motion.p variants={fadeInUp} className="label-luxury text-[color:var(--color-cream)]/75">
            Begin Your Transformation
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="mt-4 font-heading text-[44px] font-[600] leading-[1.08] tracking-[-0.02em] sm:text-[58px] lg:text-[68px]"
          >
            Experience refined aesthetic excellence.
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-6 font-body text-[16px] leading-[1.85] text-[color:var(--color-cream)]/80 sm:text-[18px]">
            Discover advanced aesthetic treatments designed with luxury, precision and medical expertise.
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#booking"
              className="btn-luxury focus-luxury h-12 px-8 bg-[color:var(--color-gold)] text-[color:var(--color-forest)] shadow-[0_22px_60px_rgba(0,0,0,0.22)]"
            >
              Book Your Personalized Consultation
            </a>
            <a
              href="#treatments"
              className="btn-luxury focus-luxury h-12 px-8 border border-white/25 bg-white/10 text-[color:var(--color-cream)] hover:bg-white/16"
            >
              All Treatments
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
