"use client";

import { motion } from "framer-motion";
import TreatmentCard from "../ui/TreatmentCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const treatments = [
  {
    title: "Scar Camouflage",
    description: "Tone-matched pigment work designed to soften visible contrast and restore visual continuity.",
    imageSrc: "/images/paramedical-scar.jpg",
    imageFolder: "Scar Camouflage",
    tag: "Precision",
  },
  {
    title: "Areola Restoration",
    description: "A delicate approach that prioritises realism, symmetry, and refined colour theory.",
    imageSrc: "/images/paramedical-areola.jpg",
    imageFolder: "Areola Restoration",
    tag: "Artistry",
  },
  {
    title: "Stretch Mark Camouflage",
    description: "Subtle blending to reduce contrast and support a smoother, more even appearance.",
    imageSrc: "/images/paramedical-stretch.jpg",
    imageFolder: "Stretch Mark Camouflage",
    tag: "Refinement",
  },
  {
    title: "Vitiligo Camouflage",
    description: "Carefully customised pigments to help soften boundaries and create a more balanced look.",
    imageSrc: "/images/paramedical-vitiligo.jpg",
    imageFolder: "Vitiligo Camouflage",
    tag: "Calm",
  },
  {
    title: "Post-surgical Tattooing",
    description: "Restorative detailing guided by clinical judgement and respectful, minimal technique.",
    imageSrc: "/images/paramedical-surgical.jpg",
    imageFolder: "Post-Surgical Tattooing",
    tag: "Doctor-Led",
  },
  {
    title: "Skin Tone Correction",
    description: "Advanced colour correction for nuanced results that remain elegant under natural light.",
    imageSrc: "/images/paramedical-tone.jpg",
    imageFolder: "Skin Tone Correction",
    tag: "Balance",
  },
];

export default function ParamedicalPMU() {
  return (
    <section id="treatments" className="relative section-space">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeInUp} className="max-w-2xl">
            <p className="label-luxury text-[color:var(--color-sage)]">Paramedical PMU</p>
            <h2 className="mt-4 font-heading text-[40px] sm:text-[52px] lg:text-[62px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)]">
              Restorative artistry, medically grounded
            </h2>
            <p className="mt-6 font-body text-[16px] sm:text-[18px] text-[color:var(--color-charcoal)]/78">
              Techniques designed to restore confidence with subtle realism — guided by clinical assessment, executed
              with restraint.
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

