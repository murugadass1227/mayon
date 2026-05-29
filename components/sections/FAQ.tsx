"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { FAQS } from "@/lib/site-content";

function GoldIndicator() {
  return (
    <span
      aria-hidden
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--color-gold)]/30 bg-[color:var(--color-gold)]/8 shadow-[0_0_0_6px_rgba(201,168,76,0.06)]"
    >
      <span className="relative h-[1px] w-4 bg-[color:var(--color-gold)]/85">
        <span className="absolute left-1/2 top-1/2 h-4 w-[1px] -translate-x-1/2 -translate-y-1/2 bg-[color:var(--color-gold)]/85" />
      </span>
    </span>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="relative section-space">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeInUp} className="max-w-2xl">
            <p className="label-luxury text-[color:var(--color-sage)]">FAQ</p>
            <h2 className="mt-4 font-heading text-[40px] sm:text-[52px] lg:text-[58px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)]">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12">
            <Accordion.Root type="single" collapsible className="space-y-3">
              {FAQS.map((f, idx) => (
                <Accordion.Item
                  key={f.q}
                  value={`item-${idx}`}
                  className="glass-luxury rounded-2xl border border-white/25 overflow-hidden"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group w-full flex items-center justify-between gap-6 px-6 py-6 text-left focus-visible:outline-none focus-luxury">
                      <span className="font-heading text-[18px] sm:text-[20px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)]">
                        {f.q}
                      </span>
                      <span className="transition-transform duration-500 [transition-timing-function:var(--ease-luxury)] group-data-[state=open]:rotate-45">
                        <GoldIndicator />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="px-6 pb-6 data-[state=open]:animate-[accordionDown_500ms_var(--ease-luxury)] data-[state=closed]:animate-[accordionUp_500ms_var(--ease-luxury)] overflow-hidden">
                    <p className="font-body text-[15px] leading-[1.95] text-[color:var(--color-charcoal)]/75">{f.a}</p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </motion.div>
        </motion.div>
      </div>

      <style jsx global>{`
        @keyframes accordionDown {
          from {
            height: 0;
            opacity: 0;
          }
          to {
            height: var(--radix-accordion-content-height);
            opacity: 1;
          }
        }
        @keyframes accordionUp {
          from {
            height: var(--radix-accordion-content-height);
            opacity: 1;
          }
          to {
            height: 0;
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
