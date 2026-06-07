"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { CLINIC, buildWhatsAppQuickBookMessage } from "@/lib/contact";
import { TREATMENT_PMU_OVERVIEW } from "@/lib/site-content";
import { CarouselNav, LuxuryBadge, SectionHeader } from "./shared";

type Treatment = {
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  image: string;
  exploreHref: string;
  category: string;
};

const treatments: Treatment[] = [
  {
    tag: "Scalp",
    title: "Hair & Scalp",
    subtitle: "Visibly denser hair through dermatologist-led trichology.",
    description:
      "GFC, Derma Root infusion and detox protocols formulated to restore healthier scalp, denser hair and lasting confidence.",
    bullets: ["GFC growth factor", "Scalp detox & infusion", "Hair density protocols"],
    image: "/images/Hair and scalp treatment.jpeg",
    exploreHref: "/services#hair-scalp",
    category: "Hair & Scalp",
  },
  {
    tag: "Face",
    title: "Skin Rejuvenation",
    subtitle: "Dermatologist-led facials & advanced skin correction.",
    description:
      "Hydrafacials, medi-facials, pigmentation correction and youth-restoring programs designed for clarity, hydration and refined radiance.",
    bullets: ["Hydrafacial & medi-facials", "Pigmentation correction", "Anti-ageing programs"],
    image: "/images/Skin rejuvenation (2).jpeg",
    exploreHref: "/services#skin",
    category: "Skin Rejuvenation",
  },
  {
    tag: "Body",
    title: "Laser Therapies",
    subtitle: "Comfortable, precision laser for skin & hair.",
    description:
      "Painless full-body laser hair reduction, Pico for pigmentation and Q-Switch toning — performed on premium platforms.",
    bullets: ["Full-body LHR", "Pico pigmentation", "Q-Switch skin toning"],
    image: "/images/laser.png",
    exploreHref: "/services#laser",
    category: "Laser Therapies",
  },
  {
    tag: "Heel",
    title: "Heel & Foot Care",
    subtitle: "Restorative care for cracked heels & tired feet.",
    description:
      "Medical foot therapies and luxury heel restoration designed to soften, smooth and renew — clinic-grade comfort.",
    bullets: ["Heel crack restoration", "Foot rejuvenation", "Medical pedicure"],
    image: "/images/feet care.png",
    exploreHref: "/services#foot",
    category: "Heel & Foot Care",
  },
  {
    ...TREATMENT_PMU_OVERVIEW,
    bullets: [...TREATMENT_PMU_OVERVIEW.bullets],
  },
];

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function TreatmentsOverview() {
  const autoplay = useRef(Autoplay({ delay: 5500, stopOnInteraction: false, stopOnMouseEnter: true }));
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, [autoplay.current]);

  const onPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const onNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => autoplay.current.reset();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section id="treatments" className="relative overflow-hidden bg-[color:var(--color-ivory)]/40 py-6 sm:py-8">
      <div className="section-ambient-sage opacity-40" aria-hidden />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp} className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              label="Treatments"
              title="A complete spectrum of refined aesthetic care."
              description="Each discipline has its own dedicated specialty — explore the niche, then book directly on WhatsApp."
              titleClassName="!mt-3 !text-[1.65rem] sm:!text-[1.875rem] !leading-tight"
              className="!max-w-2xl [&_p]:!mt-3 [&_p]:!text-[14px] [&_p]:!leading-[1.7]"
            />
            <CarouselNav onPrev={onPrev} onNext={onNext} prevLabel="Previous treatment" nextLabel="Next treatment" />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-5 w-full">
            <div className="overflow-hidden touch-pan-x" ref={emblaRef}>
              <div className="flex items-start">
                {treatments.map((t) => (
                  <article
                    key={t.title}
                    className="min-w-0 shrink-0 grow-0 basis-[min(86vw,420px)] self-start pr-4 sm:basis-[min(72vw,520px)] sm:pr-5 lg:basis-[min(58vw,560px)] xl:basis-[min(50vw,640px)]"
                  >
                  <div className="card-luxury group flex flex-col overflow-hidden md:grid md:grid-cols-2 md:items-stretch">
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden md:aspect-auto md:min-h-[280px] md:h-full">
                      <Image
                        src={t.image}
                        alt={t.title}
                        fill
                        className="object-cover object-center transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 92vw, 480px"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.32),transparent_58%)]" />
                      <div className="absolute left-4 top-4 z-[1]">
                        <LuxuryBadge>{t.tag}</LuxuryBadge>
                      </div>
                    </div>

                    <div className="flex flex-col justify-center px-5 py-5 sm:px-6 sm:py-5">
                      <p className="label-luxury text-[color:var(--color-sage)]">{t.tag}</p>
                      <h3 className="mt-1 font-heading text-[22px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[24px]">
                        {t.title}
                      </h3>
                      <p className="mt-1.5 font-heading text-[14px] italic leading-[1.45] text-[color:var(--color-charcoal)]/82 sm:text-[15px]">
                        {t.subtitle}
                      </p>
                      <p className="mt-2 font-body text-[13px] leading-[1.65] text-[color:var(--color-charcoal)]/72 sm:text-[14px]">
                        {t.description}
                      </p>
                      <ul className="mt-3 space-y-1">
                        {t.bullets.map((b) => (
                          <li key={b} className="flex items-center gap-2 font-body text-[12px] text-[color:var(--color-charcoal)]/78 sm:text-[13px]">
                            <span className="gold-dot" aria-hidden />
                            {b}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                        <a
                          href={`${CLINIC.whatsappUrl}?text=${buildWhatsAppQuickBookMessage(t.category)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-luxury btn-luxury-primary focus-luxury inline-flex h-10 items-center justify-center gap-2 px-5 text-[13px]"
                        >
                          Book this treatment
                          <ArrowIcon />
                        </a>
                        <a
                          href={t.exploreHref}
                          {...(t.exploreHref.startsWith("http")
                            ? { target: "_blank", rel: "noreferrer" }
                            : {})}
                          className="btn-luxury btn-luxury-outline focus-luxury inline-flex h-10 items-center justify-center px-5 text-[13px]"
                        >
                          Explore {t.tag} Treatments
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
