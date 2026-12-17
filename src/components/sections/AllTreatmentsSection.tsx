"use client";

import Link from "next/link";
import * as Accordion from "@radix-ui/react-accordion";
import { FadeIn } from "@/components/animations";
import { AppIcon } from "@/components/icons/IconRegistry";
import { SectionHeader } from "@/components/website/SectionPrimitives";
import type { SectionWithItems } from "@/config/defaults";

export function AllTreatmentsSection({ section }: { section: SectionWithItems }) {
  const groups = section.items ?? [];
  if (groups.length === 0) return null;

  return (
    <section id="all-treatments" className="relative overflow-hidden bg-[#F8F5EF] section-space">
      <div className="container-luxury relative">
        <FadeIn>
          <SectionHeader
            eyebrow={section.eyebrow || "All Treatments"}
            title={section.title || "Every signature service, one tap away."}
            description={section.description}
          />
        </FadeIn>

        <div className="mt-5 sm:mt-8">
          <Accordion.Root type="multiple" className="space-y-2.5 sm:space-y-3">
            {groups.map((group) => {
              const targetHref =
                group.link_href ||
                (group.item_key === "pmu"
                  ? "/pmu"
                  : group.item_key
                    ? `/services#${group.item_key}`
                    : "/services");

              return (
                <Accordion.Item
                  key={group.id}
                  value={group.id}
                  className="card-luxury overflow-hidden transition-shadow data-[state=open]:border-[#C2A36B]/55"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="focus-luxury group flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left sm:min-h-[56px] sm:gap-4 sm:px-6 sm:py-4">
                      <span className="font-heading text-[16px] font-semibold tracking-[-0.02em] text-[#262724] sm:text-[21px]">
                        {group.title}
                      </span>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C2A36B]/40 bg-[#F8F5EF] text-[#234638] transition-transform duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:bg-[#E1E8DF] sm:h-9 sm:w-9">
                        <AppIcon name="ChevronDown" className="h-4 w-4" />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>

                  <Accordion.Content className="accordion-content-luxury px-4 pb-4 sm:px-6 sm:pb-6">
                    <div className="border-t border-[#DDDCD5] pt-3 sm:pt-4">
                      <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-2 lg:grid-cols-3">
                        {(group.bullets ?? []).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 font-body text-[13px] leading-relaxed text-[#262724]/85 sm:gap-2.5 sm:text-[14px]"
                          >
                            <span className="gold-dot mt-2" aria-hidden />
                            <Link
                              href={targetHref}
                              className="underline-luxury focus-luxury rounded hover:text-[#234638]"
                            >
                              {item}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 pt-2">
                        <Link
                          href={targetHref}
                          className="focus-luxury inline-flex items-center gap-1.5 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[#234638] hover:text-[#18382D]"
                        >
                          <span>Explore {group.title}</span>
                          <AppIcon name="ArrowRight" className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              );
            })}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}
