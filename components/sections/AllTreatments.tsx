"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { SectionHeader } from "./shared";

const groups = [
 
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
];

function Chevron() {
  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[color:var(--color-gold)]/28 bg-[color:var(--color-gold)]/8 text-[color:var(--color-forest)] transition-colors duration-500 group-data-[state=open]:border-[color:var(--color-gold)]/45 group-data-[state=open]:bg-[color:var(--color-gold)]/14">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function AllTreatments() {
  return (
    <section id="all-treatments" className="relative overflow-hidden py-6 sm:py-8">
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
              description="Browse our full catalogue of dermatologist-led aesthetic, PMU, skin, scalp, and laser services."
              titleClassName="!mt-3 !text-[1.65rem] sm:!text-[1.875rem] !leading-tight"
              className="!max-w-2xl [&_p]:!mt-3 [&_p]:!text-[14px] [&_p]:!leading-[1.7]"
            />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-6 sm:mt-7">
            <Accordion.Root type="multiple" className="space-y-2">
              {groups.map((group) => (
                <Accordion.Item
                  key={group.title}
                  value={group.title}
                  className="card-luxury overflow-hidden transition-shadow duration-500 [transition-timing-function:var(--ease-luxury)] data-[state=open]:shadow-[0_28px_72px_rgba(0,0,0,0.08)]"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left sm:px-5 sm:py-4">
                      <span className="font-heading text-[18px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[20px]">
                        {group.title}
                      </span>
                      <span className="transition-transform duration-500 [transition-timing-function:var(--ease-luxury)] group-data-[state=open]:rotate-180">
                        <Chevron />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="accordion-content-luxury px-4 pb-4 sm:px-5 sm:pb-5">
                    <ul className="grid grid-cols-1 gap-1.5 border-t border-[#E8E2D6]/90 pt-3 sm:grid-cols-2 lg:grid-cols-3">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 font-body text-[13px] leading-[1.65] text-[color:var(--color-charcoal)]/76 sm:text-[14px]"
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
