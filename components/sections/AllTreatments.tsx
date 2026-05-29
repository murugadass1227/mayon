"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { SectionHeader } from "./shared";

const groups = [
  {
    title: "Permanent Makeup",
    items: [
      "Microblading",
      "Ombré Brows",
      "Powder Brows",
      "Combination Brows",
      "Lip Blush",
      "Dark Lip Neutralisation",
      "Eyeliner PMU",
      "SMP — Scalp Micropigmentation",
      "Hairline Refinement",
      "Camouflage of Thinning",
      "Vitiligo Camouflage Correction",
      "Scar Camouflage",
      "Stretch Mark Camouflage",
      "Areola Restoration",
      "Burn Mark Camouflage",
      "Custom Corrective Plans",
    ],
  },
  {
    title: "Skin Rejuvenation",
    items: [
      "Hydrafacial",
      "Medi Facials",
      "Advanced Skin Enhancement",
      "Event-Based Prep",
      "Condition-Based Correction",
      "Derma Polish Renewal",
      "Follicular Smoothening",
      "Back Acne Control Protocol",
      "Heel Regenesis Protocol",
      "Nail Matrix Restore",
      "Sole Renewal Protocol",
    ],
  },
  {
    title: "Hair & Scalp",
    items: [
      "GFC + Derma Root",
      "GFC Elite",
      "Scalp Density Plans",
      "Trico Detox",
      "Folly Revive",
      "Derma Root Infusion",
      "Active Hair Fall",
      "Early-Stage Thinning",
      "Post-Pregnancy Hair Loss",
      "Hairline Recession",
      "Weak Follicles",
      "Scalp Imbalance",
    ],
  },
  {
    title: "Laser Therapies",
    items: [
      "Q Switch Laser",
      "Pico Laser",
      "Tattoo Lightening",
      "Face & Upper Lip",
      "Underarms & Bikini",
      "Arms & Legs",
      "Full Body Plans",
    ],
  },
  {
    title: "Body Contouring — Aqualyx",
    items: ["Aqualyx Fat Dissolving", "Double Chin", "Arms", "Abdomen", "Waistline", "Thighs"],
  },
];

function Chevron() {
  return (
    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--color-gold)]/28 bg-[color:var(--color-gold)]/8 text-[color:var(--color-forest)] transition-colors duration-500 group-data-[state=open]:border-[color:var(--color-gold)]/45 group-data-[state=open]:bg-[color:var(--color-gold)]/14">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function AllTreatments() {
  return (
    <section id="all-treatments" className="relative section-space overflow-hidden">
      <div className="section-ambient opacity-45" aria-hidden />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp}>
            <SectionHeader
              label="All Treatments"
              title="Every signature service, one tap away."
              description="Browse our full catalogue of doctor-led aesthetic, PMU, skin, scalp, and laser services."
            />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-10 sm:mt-12">
            <Accordion.Root type="multiple" className="space-y-3">
              {groups.map((group) => (
                <Accordion.Item
                  key={group.title}
                  value={group.title}
                  className="card-luxury overflow-hidden transition-shadow duration-500 [transition-timing-function:var(--ease-luxury)] data-[state=open]:shadow-[0_28px_72px_rgba(0,0,0,0.08)]"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7 sm:py-6">
                      <span className="font-heading text-[20px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[22px]">
                        {group.title}
                      </span>
                      <span className="transition-transform duration-500 [transition-timing-function:var(--ease-luxury)] group-data-[state=open]:rotate-180">
                        <Chevron />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="accordion-content-luxury px-6 pb-6 sm:px-7 sm:pb-7">
                    <ul className="grid grid-cols-1 gap-2 border-t border-[#E8E2D6]/90 pt-5 sm:grid-cols-2 lg:grid-cols-3">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 font-body text-[14px] leading-[1.72] text-[color:var(--color-charcoal)]/76"
                        >
                          <span className="gold-dot mt-2" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
