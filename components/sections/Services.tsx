"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { scrollToTarget } from "@/lib/lenis";
import { PMU_PAGE_URL } from "@/lib/site-content";
import { SERVICE_NAV_SCROLL, SERVICE_SECTIONS } from "@/lib/services-content";
import ServiceBlock from "@/components/ui/ServiceBlock";
import { SectionHeader } from "./shared";

const NAV_OFFSET = 76;
const STICKY_NAV_HEIGHT = 52;

const tabClass =
  "focus-luxury shrink-0 rounded-full border px-4 py-2 font-body text-[11px] font-[500] uppercase tracking-[0.12em] transition-colors duration-300 sm:px-5 sm:text-[12px]";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  window.requestAnimationFrame(() =>
    scrollToTarget(el, { offset: -(NAV_OFFSET + STICKY_NAV_HEIGHT + 12) })
  );
}

export default function Services() {
  const [activeId, setActiveId] = useState(SERVICE_SECTIONS[0]?.id ?? "skin");

  const scrollFromHash = useCallback(() => {
    const raw = window.location.hash.replace("#", "");
    const hash = raw === "hair-scalp" ? "hair" : raw;
    if (!hash || !SERVICE_SECTIONS.some((s) => s.id === hash)) return;
    window.setTimeout(() => scrollToSection(hash), 120);
    setActiveId(hash);
  }, []);

  useEffect(() => {
    scrollFromHash();
    window.addEventListener("hashchange", scrollFromHash);
    return () => window.removeEventListener("hashchange", scrollFromHash);
  }, [scrollFromHash]);

  useEffect(() => {
    const ids = SERVICE_SECTIONS.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el instanceof HTMLElement);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];
        if (top?.target.id) setActiveId(top.target.id);
      },
      {
        rootMargin: `-${NAV_OFFSET + STICKY_NAV_HEIGHT + 24}px 0px -45% 0px`,
        threshold: [0, 0.15, 0.35, 0.55],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const onTabClick = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveId(id);
    window.history.replaceState(null, "", `/services#${id}`);
    scrollToSection(id);
  };

  return (
    <>
      <div
        className="sticky z-40 border-b border-[#E8E2D6] bg-[#F7F6F0]/95 backdrop-blur-md"
        style={{ top: NAV_OFFSET }}
      >
        <div className="container-luxury">
          <nav
            className="flex gap-2 overflow-x-auto py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Service categories"
          >
            {SERVICE_NAV_SCROLL.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={onTabClick(item.id)}
                  className={`${tabClass} ${
                    active
                      ? "border-[color:var(--color-forest)] bg-[color:var(--color-forest)] text-[color:var(--color-cream)]"
                      : "border-[#E8E2D6] bg-white/60 text-[#5C5C5C] hover:border-[color:var(--color-forest)]/35 hover:text-[color:var(--color-charcoal)]"
                  }`}
                  aria-current={active ? "true" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="relative section-space overflow-hidden bg-[#F7F6F0] pb-16 sm:pb-20">
        <div className="section-ambient-gold opacity-40" aria-hidden />

        <div className="container-luxury relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <SectionHeader
              label="Our Services"
              title="Dermatologist-led treatments, curated for you."
              description="Explore skin, hair, anti-ageing, laser, body, foot, PMU, vitiligo camouflage, and wellness — dermatologist-led care across every specialty."
            />
          </motion.div>

          <div className="mt-14 space-y-20 sm:mt-16 sm:space-y-24">
            {SERVICE_SECTIONS.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-[calc(76px+52px+1rem)]"
              >
                <motion.div
                  variants={staggerContainer(0.05, 0.1)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.12 }}
                >
                  <motion.div variants={fadeInUp}>
                    <SectionHeader
                      label={section.eyebrow}
                      title={section.title}
                      description={section.description}
                      titleClassName="!text-[1.5rem] sm:!text-[1.75rem]"
                    />
                  </motion.div>

                  <div className="mt-10 space-y-12 sm:mt-12 sm:space-y-14">
                    {section.groups.map((group) => (
                      <div key={group.title}>
                        <motion.h3
                          variants={fadeInUp}
                          className="font-heading text-[1.125rem] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[1.25rem]"
                        >
                          {group.title}
                        </motion.h3>
                        <motion.div
                          variants={staggerContainer(0.04, 0.08)}
                          className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6"
                        >
                          {group.therapies.map((therapy) => (
                            <ServiceBlock
                              key={therapy.title}
                              title={therapy.title}
                              description={therapy.description}
                              image={therapy.image}
                              imageAlt={therapy.imageAlt}
                              benefits={therapy.benefits}
                            />
                          ))}
                          {section.id === "pmu" ? (
                            <div className="lg:col-span-2">
                              <Link
                                href={PMU_PAGE_URL}
                                className="btn-luxury btn-luxury-outline focus-luxury inline-flex h-11 items-center gap-2 px-6"
                              >
                                <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">
                                  Explore full PMU experience
                                </span>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                                  <path
                                    d="M5 12h14M13 6l6 6-6 6"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </Link>
                            </div>
                          ) : null}
                        </motion.div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
