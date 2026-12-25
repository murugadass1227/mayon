"use client";

import { useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { FadeIn } from "@/components/animations";
import { AppIcon } from "@/components/icons/IconRegistry";
import { SectionHeader } from "@/components/website/SectionPrimitives";
import type { SectionWithItems } from "@/config/defaults";
import type { FaqRow } from "@/types/database";

export function FaqSection({
  section,
  faqs,
}: {
  section: SectionWithItems;
  faqs: FaqRow[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  if (faqs.length === 0) return null;

  const categories = [
    "All",
    ...Array.from(new Set(faqs.map((f) => f.category).filter(Boolean))),
  ];
  const visibleFaqs =
    activeCategory === "All"
      ? faqs
      : faqs.filter((f) => f.category === activeCategory);

  return (
    <section id="faq" className="relative overflow-hidden bg-[#F8F5EF] section-space">
      <div className="container-luxury relative">
        <FadeIn>
          <SectionHeader
            eyebrow={section.eyebrow || "FAQ"}
            title={section.title || "Frequently Asked Questions"}
          />
        </FadeIn>

        {categories.length > 2 ? (
          <div
            className="no-scrollbar mt-5 flex touch-pan-x items-center gap-2 overflow-x-auto pb-1 sm:mt-7 sm:flex-wrap"
            role="tablist"
            aria-label="Filter frequently asked questions"
          >
            {categories.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(cat)}
                  className={
                    selected
                      ? "focus-luxury inline-flex min-h-[38px] shrink-0 items-center rounded-full border border-[#234638] bg-[#234638] px-4 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F8F5EF] transition-all"
                      : "focus-luxury inline-flex min-h-[38px] shrink-0 items-center rounded-full border border-[#DDDCD5] bg-white px-4 py-1.5 font-body text-[11px] font-medium uppercase tracking-[0.12em] text-[#234638] transition-all hover:border-[#C2A36B] hover:bg-[#E1E8DF]/35"
                  }
                >
                  {cat}
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="mt-5 sm:mt-7">
          <Accordion.Root type="single" collapsible className="space-y-2.5 sm:space-y-3">
            {visibleFaqs.map((faq) => (
              <Accordion.Item
                key={faq.id}
                value={faq.id}
                className="card-luxury overflow-hidden transition-shadow data-[state=open]:border-[#C2A36B]/55"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="focus-luxury group flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left sm:min-h-[56px] sm:gap-4 sm:px-6 sm:py-4">
                    <span className="min-w-0 flex-1 font-heading text-[14.5px] font-semibold leading-snug tracking-[-0.015em] text-[#262724] sm:text-[18px]">
                      {faq.question}
                    </span>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C2A36B]/40 bg-[#F8F5EF] text-[#234638] transition-transform duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:bg-[#E1E8DF] sm:h-9 sm:w-9">
                      <AppIcon name="ChevronDown" className="h-4 w-4" />
                    </span>
                  </Accordion.Trigger>
                </Accordion.Header>

                <Accordion.Content className="accordion-content-luxury px-4 pb-4 sm:px-6 sm:pb-6">
                  <p className="border-t border-[#DDDCD5] pt-3 font-body text-[13px] leading-[1.68] text-[#6B7069] sm:pt-3.5 sm:text-[14.5px] sm:leading-[1.75]">
                    {faq.answer}
                  </p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}
