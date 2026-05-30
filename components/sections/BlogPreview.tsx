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
    <section id="blog" className="relative overflow-hidden bg-[color:var(--color-ivory)]/35 py-6 sm:py-8">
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
              titleClassName="!mt-3 !text-[1.65rem] sm:!text-[1.875rem] !leading-tight"
              className="!max-w-2xl [&_p]:!mt-3 [&_p]:!text-[14px] [&_p]:!leading-[1.7]"
            />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {posts.map((p) => (
              <article
                key={p.title}
                className="card-luxury glass-luxury-interactive group overflow-hidden"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.05]"
                    sizes="(max-width: 768px) 92vw, 420px"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.3),transparent_62%)]" />
                  <div className="absolute left-4 top-4 z-[1]">
                    <LuxuryBadge>{p.tag}</LuxuryBadge>
                  </div>
                </div>
                <div className="px-4 py-4 sm:px-5 sm:py-4">
                  <h3 className="font-heading text-[17px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[18px]">
                    {p.title}
                  </h3>
                  <p className="mt-2 font-body text-[13px] leading-[1.65] text-[color:var(--color-charcoal)]/72 sm:text-[14px]">
                    {p.excerpt}
                  </p>
                  <div className="divider-gold mt-4" aria-hidden />
                  <p className="mt-3 font-body text-[11px] font-[500] uppercase tracking-[0.14em] text-[color:var(--color-forest)]/85">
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
