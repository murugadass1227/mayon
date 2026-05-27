"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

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
    <section id="blog" className="relative section-space bg-[color:var(--color-ivory)]/35">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp} className="max-w-2xl">
            <p className="label-luxury text-[color:var(--color-sage)]">Blog</p>
            <h2 className="mt-4 font-heading text-[38px] font-[600] leading-[1.1] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[48px]">
              Guidance that feels calm and clinical.
            </h2>
            <p className="mt-6 font-body text-[16px] sm:text-[18px] text-[color:var(--color-charcoal)]/78">
              Short, practical reads — designed to help you choose the right treatment with confidence.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {posts.map((p) => (
              <article
                key={p.title}
                className="group overflow-hidden rounded-[28px] border border-white/60 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.06)]"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover transition-transform duration-500 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 92vw, 420px"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.26),transparent_60%)]" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/40 bg-white/70 px-4 py-1.5 font-body text-[10px] font-[500] uppercase tracking-[0.28em] text-[color:var(--color-forest)] backdrop-blur-md">
                    {p.tag}
                  </span>
                </div>
                <div className="px-6 py-6">
                  <h3 className="font-heading text-[20px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)]">
                    {p.title}
                  </h3>
                  <p className="mt-3 font-body text-[14px] leading-[1.85] text-[color:var(--color-charcoal)]/72">
                    {p.excerpt}
                  </p>
                  <div className="mt-6 h-px w-full bg-[linear-gradient(to_right,rgba(201,168,76,0.0),rgba(201,168,76,0.26),rgba(201,168,76,0.0))]" />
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

