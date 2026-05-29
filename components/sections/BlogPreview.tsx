"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { LuxuryBadge, SectionHeader } from "./shared";

const posts = [
  {
    title: "How to choose the right PMU brow style",
    excerpt:
      "Microblading vs ombré vs powder — understand what suits your face, skin type, and lifestyle for natural healed results.",
    image: "/images/treatments/pmu.png",
    tag: "PMU",
  },
  {
    title: "Laser hair reduction: what to expect",
    excerpt:
      "Comfort, safety, and timelines — a clear guide to sessions, aftercare, and why device quality matters.",
    image: "/images/treatments/laser.png",
    tag: "Laser",
  },
  {
    title: "Glow protocols: facials vs medi-facials",
    excerpt:
      "Hydration, pigmentation, texture — learn which facial route works best based on your goal and skin behaviour.",
    image: "/images/treatments/skin.png",
    tag: "Skin",
  },
];

export default function BlogPreview() {
  return (
    <section id="blog" className="relative section-space overflow-hidden bg-[color:var(--color-ivory)]/35">
      <div className="section-ambient-gold opacity-35" aria-hidden />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp}>
            <SectionHeader
              label="Blog"
              title="Guidance that feels calm and clinical."
              description="Short, practical reads — designed to help you choose the right treatment with confidence."
            />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {posts.map((p) => (
              <article
                key={p.title}
                className="card-luxury glass-luxury-interactive group overflow-hidden"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.05]"
                    sizes="(max-width: 768px) 92vw, 420px"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.3),transparent_62%)]" />
                  <div className="absolute left-5 top-5 z-[1]">
                    <LuxuryBadge>{p.tag}</LuxuryBadge>
                  </div>
                </div>
                <div className="px-6 py-6 sm:px-7 sm:py-7">
                  <h3 className="font-heading text-[19px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[20px]">
                    {p.title}
                  </h3>
                  <p className="mt-3 font-body text-[14px] leading-[1.85] text-[color:var(--color-charcoal)]/72">
                    {p.excerpt}
                  </p>
                  <div className="divider-gold mt-6" aria-hidden />
                  <p className="mt-5 font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-[color:var(--color-forest)]/85">
                    Coming soon
                  </p>
                </div>
              </article>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
