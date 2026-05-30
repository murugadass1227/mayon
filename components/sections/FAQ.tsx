"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { FAQS } from "@/lib/site-content";
import { SectionHeader } from "./shared";

function ChevronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FaqToggleIcon() {
  return (
    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[color:var(--color-gold)]/30 bg-[color:var(--color-gold)]/10 text-[color:var(--color-forest)] transition-all duration-500 [transition-timing-function:var(--ease-luxury)] group-data-[state=open]:rotate-180 group-data-[state=open]:border-[color:var(--color-gold)]/50 group-data-[state=open]:bg-[color:var(--color-gold)]/16">
      <ChevronIcon />
    </span>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="relative overflow-hidden py-6 sm:py-8">
      <div className="section-ambient opacity-40" aria-hidden />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeInUp}>
            <SectionHeader
              label="FAQ"
              title="Frequently Asked Questions"
              titleClassName="!mt-3 !text-[1.65rem] sm:!text-[1.875rem] !leading-tight"
            />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-6">
            <Accordion.Root type="single" collapsible className="space-y-2">
              {FAQS.map((f, idx) => (
                <Accordion.Item
                  key={f.q}
                  value={`item-${idx}`}
                  className="glass-luxury glass-luxury-interactive overflow-hidden rounded-[1rem] border border-white/30"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center gap-4 px-4 py-3.5 text-left focus-visible:outline-none sm:px-5 sm:py-4">
                      <span className="min-w-0 flex-1 font-heading text-[15px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[17px]">
                        {f.q}
                      </span>
                      <FaqToggleIcon />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="accordion-content-luxury px-4 pb-4 sm:px-5 sm:pb-5">
                    <p className="font-body text-[13px] leading-[1.7] text-[color:var(--color-charcoal)]/74 sm:text-[14px]">{f.a}</p>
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
