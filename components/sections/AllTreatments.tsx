"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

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
    items: [
      "Aqualyx Fat Dissolving",
      "Double Chin",
      "Arms",
      "Abdomen",
      "Waistline",
      "Thighs",
    ],
  },
];

function Chevron() {
  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[color:var(--color-gold)]/25 bg-[color:var(--color-gold)]/8 text-[color:var(--color-forest)]">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function AllTreatments() {
  return (
    <section id="all-treatments" className="relative section-space">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp} className="max-w-2xl">
            <p className="label-luxury text-[color:var(--color-sage)]">All Treatments</p>
            <h2 className="mt-4 font-heading text-[38px] font-[600] leading-[1.1] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[48px]">
              Every signature service, one tap away.
            </h2>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-10">
            <Accordion.Root type="multiple" className="space-y-3">
              {groups.map((group) => (
                <Accordion.Item
                  key={group.title}
                  value={group.title}
                  className="overflow-hidden rounded-2xl border border-[#E8E2D6] bg-white/70"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
                      <span className="font-heading text-[22px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)]">
                        {group.title}
                      </span>
                      <span className="transition-transform duration-300 group-data-[state=open]:rotate-180">
                        <Chevron />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden px-6 pb-6 data-[state=open]:animate-[accordionDown_500ms_var(--ease-luxury)] data-[state=closed]:animate-[accordionUp_500ms_var(--ease-luxury)]">
                    <ul className="grid grid-cols-1 gap-2 border-t border-[#E8E2D6] px-6 py-5 sm:grid-cols-2 lg:grid-cols-3">
                      {group.items.map((item) => (
                        <li key={item} className="font-body text-[14px] leading-[1.7] text-[color:var(--color-charcoal)]/78">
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
