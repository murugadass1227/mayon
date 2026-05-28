"use client";

import { motion } from "framer-motion";
import TreatmentCard from "../ui/TreatmentCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const treatments = [
  {
    title: "HydraFacial",
    description: "A luminous reset — deep hydration and refined glow with minimal downtime.",
    imageSrc: "/images/skin-hydra.jpg",
    imageFolder: "HydraFacial  Glow Treatments",
    tag: "Glow",
  },
  {
    title: "Chemical Peels",
    description: "Balanced resurfacing to smooth texture, brighten tone, and keep the finish sophisticated.",
    imageSrc: "/images/skin-peel.jpg",
    imageFolder: "Chemical Peels  Skin Refinement",
    tag: "Refine",
  },
  {
    title: "Microneedling",
    description: "Precision stimulation to support collagen and elevate skin texture naturally over time.",
    imageSrc: "/images/skin-needling.jpg",
    imageFolder: "Microneedling  Texture Enhancement",
    tag: "Texture",
  },
  {
    title: "PRP Therapy",
    description: "Regenerative care designed to enhance clarity, firmness, and vitality with your own biology.",
    imageSrc: "/images/skin-prp.jpg",
    imageFolder: "PRP Therapy  Regenerative Care",
    tag: "Regenerate",
  },
  {
    title: "Dermaplaning",
    description: "A soft, editorial polish for smoothness and enhanced product absorption.",
    imageSrc: "/images/skin-dermaplaning.jpg",
    imageFolder: "Dermaplaning  Editorial Polish",
    tag: "Polish",
  },
  {
    title: "LED Therapy",
    description: "Calming light-based support to soothe and refresh, perfect after advanced treatments.",
    imageSrc: "/images/skin-led.jpg",
    imageFolder: "LED Therapy  Calm & Recovery",
    tag: "Calm",
  },
];

export default function SkinTreatments() {
  return (
    <section id="skin" className="relative section-space">
      <div className="absolute inset-0 pointer-events-none opacity-60 bg-[radial-gradient(circle_at_15%_70%,rgba(201,168,76,0.10),transparent_55%),radial-gradient(circle_at_90%_20%,rgba(92,107,90,0.10),transparent_55%)]" />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeInUp} className="max-w-2xl">
            <p className="label-luxury text-[color:var(--color-sage)]">Skin Treatments</p>
            <h2 className="mt-4 font-heading text-[40px] sm:text-[52px] lg:text-[62px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)]">
              Skin that looks expensive
            </h2>
            <p className="mt-6 font-body text-[16px] sm:text-[18px] text-[color:var(--color-charcoal)]/78">
              Texture, tone, and luminosity — built gradually, intentionally, and with a finish that feels editorial
              under natural light.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((t) => (
              <TreatmentCard
                key={t.title}
                title={t.title}
                description={t.description}
                imageSrc={t.imageSrc}
                imageFolder={t.imageFolder}
                tag={t.tag}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

