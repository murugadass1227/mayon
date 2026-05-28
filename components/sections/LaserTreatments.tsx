"use client";

import { motion } from "framer-motion";
import TreatmentCard from "../ui/TreatmentCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const lasers = [
  {
    title: "Laser Hair Removal",
    desc: "Comfort-focused sessions for silky clarity and long-term ease.",
    imageSrc: "/images/laser-hair.jpg",
    imageFolder: "Laser Hair Removal",
    tag: "Silky",
  },
  {
    title: "Skin Rejuvenation",
    desc: "Refined resurfacing to support tone, pores, and photodamage.",
    imageSrc: "/images/laser-rejuvenation.jpg",
    imageFolder: "Skin Rejuvenation",
    tag: "Renew",
  },
  {
    title: "Pigmentation Treatment",
    desc: "Targeted correction for spots, sun marks, and unevenness.",
    imageSrc: "/images/laser-pigmentation.jpg",
    imageFolder: "Pigmentation Treatment",
    tag: "Even",
  },
  {
    title: "Tattoo Removal",
    desc: "Gradual, careful fading with safety and skin integrity first.",
    imageSrc: "/images/laser-tattoo.jpg",
    imageFolder: "Tattoo Removal",
    tag: "Fade",
  },
  {
    title: "Carbon Laser Peel",
    desc: "An instant polish for clarity, oil balance, and a smooth finish.",
    imageSrc: "/images/laser-carbon.jpg",
    imageFolder: "Carbon Laser Peel",
    tag: "Polish",
  },
  {
    title: "Vascular Treatment",
    desc: "Precision care for redness and visible vessels with a calm approach.",
    imageSrc: "/images/laser-vascular.jpg",
    imageFolder: "Vascular Treatment",
    tag: "Calm",
  },
];

export default function LaserTreatments() {
  return (
    <section id="laser" className="relative section-space">
      <div className="absolute inset-0 pointer-events-none opacity-60 bg-[radial-gradient(circle_at_20%_20%,rgba(201,168,76,0.10),transparent_55%),radial-gradient(circle_at_85%_70%,rgba(92,107,90,0.10),transparent_55%)]" />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeInUp} className="max-w-2xl">
            <p className="label-luxury text-[color:var(--color-sage)]">Laser Treatments</p>
            <h2 className="mt-4 font-heading text-[40px] sm:text-[52px] lg:text-[62px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)]">
              Technology, with restraint
            </h2>
            <p className="mt-6 font-body text-[16px] sm:text-[18px] text-[color:var(--color-charcoal)]/78">
              Advanced devices used thoughtfully — focused targets, refined outcomes, and a finish that stays natural.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lasers.map((l) => (
              <TreatmentCard
                key={l.title}
                title={l.title}
                description={l.desc}
                imageSrc={l.imageSrc}
                imageFolder={l.imageFolder}
                tag={l.tag}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
