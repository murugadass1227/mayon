"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { FAQS } from "@/lib/site-content";
import { SectionHeader } from "./shared";

function GoldIndicator() {
  return (
    <span
      aria-hidden
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--color-gold)]/30 bg-[color:var(--color-gold)]/8 shadow-[0_0_0_6px_rgba(201,168,76,0.06)] transition-all duration-500 [transition-timing-function:var(--ease-luxury)] group-data-[state=open]:rotate-45 group-data-[state=open]:border-[color:var(--color-gold)]/50 group-data-[state=open]:bg-[color:var(--color-gold)]/14"
    >
      <span className="relative h-[1px] w-4 bg-[color:var(--color-gold)]/85">
        <span className="absolute left-1/2 top-1/2 h-4 w-[1px] -translate-x-1/2 -translate-y-1/2 bg-[color:var(--color-gold)]/85" />
      </span>
    </span>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="relative section-space overflow-hidden">
      <div className="section-ambient opacity-40" aria-hidden />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeInUp}>
            <SectionHeader label="FAQ" title="Frequently Asked Questions" />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12">
            <Accordion.Root type="single" collapsible className="space-y-3">
              {FAQS.map((f, idx) => (
                <Accordion.Item
                  key={f.q}
                  value={`item-${idx}`}
                  className="glass-luxury glass-luxury-interactive overflow-hidden rounded-[1.25rem] border border-white/30"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 px-6 py-6 text-left focus-visible:outline-none sm:px-7">
                      <span className="font-heading text-[17px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[20px]">
                        {f.q}
                      </span>
                      <GoldIndicator />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="accordion-content-luxury px-6 pb-6 sm:px-7 sm:pb-7">
                    <p className="font-body text-[15px] leading-[1.92] text-[color:var(--color-charcoal)]/74">{f.a}</p>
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
