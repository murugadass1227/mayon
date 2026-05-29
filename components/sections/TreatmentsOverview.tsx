"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { CLINIC } from "@/lib/contact";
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
    subtitle: "Visibly denser hair through doctor-led trichology.",
    description:
      "GFC, Derma Root infusion and detox protocols formulated to restore healthier scalp, denser hair and lasting confidence.",
    bullets: ["GFC growth factor", "Scalp detox & infusion", "Hair density protocols"],
    image: "/images/treatments/scalp.png",
    exploreHref: "#all-treatments",
    category: "Hair & Scalp",
  },
  {
    tag: "Face",
    title: "Skin Rejuvenation",
    subtitle: "Doctor-led facials & advanced skin correction.",
    description:
      "Hydrafacials, medi-facials, pigmentation correction and youth-restoring programs designed for clarity, hydration and refined radiance.",
    bullets: ["Hydrafacial & medi-facials", "Pigmentation correction", "Anti-ageing programs"],
    image: "/images/treatments/skin.png",
    exploreHref: "#all-treatments",
    category: "Skin Rejuvenation",
  },
  {
    tag: "Body",
    title: "Laser Therapies",
    subtitle: "Comfortable, precision laser for skin & hair.",
    description:
      "Painless full-body laser hair reduction, Pico for pigmentation and Q-Switch toning — performed on premium platforms.",
    bullets: ["Full-body LHR", "Pico pigmentation", "Q-Switch skin toning"],
    image: "/images/treatments/laser.png",
    exploreHref: "#all-treatments",
    category: "Laser Therapies",
  },
  {
    tag: "Heel",
    title: "Heel & Foot Care",
    subtitle: "Restorative care for cracked heels & tired feet.",
    description:
      "Medical foot therapies and luxury heel restoration designed to soften, smooth and renew — clinic-grade comfort.",
    bullets: ["Heel crack restoration", "Foot rejuvenation", "Medical pedicure"],
    image: "/images/treatments/heel-foot.png",
    exploreHref: "#all-treatments",
    category: "Heel & Foot Care",
  },
  {
    tag: "Body",
    title: "Aqualyx Body Contouring",
    subtitle: "Doctor-led non-surgical fat dissolving.",
    description:
      "Aqualyx targets stubborn localized fat deposits — double chin, arms, abdomen, waistline, and thighs — without surgery.",
    bullets: ["Non-surgical contouring", "Stubborn fat pockets", "Doctor-led Aqualyx"],
    image: "/images/treatments/slimming.png",
    exploreHref: "#body",
    category: "Aqualyx Body Contouring",
  },
  {
    tag: "PMU",
    title: "Permanent Makeup",
    subtitle: "World-record PMU artistry — naturally refined.",
    description:
      "Microblading, lip blush, eyeliner and paramedical pigmentation performed by a Guinness World Record PMU specialist with premium pigments and luxury healed results.",
    bullets: ["Microblading & ombré brows", "Lip blush & eyeliner PMU", "Paramedical camouflage"],
    image: "/images/treatments/pmu.png",
    exploreHref: "#pmu",
    category: "Permanent Makeup",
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
    <section id="treatments" className="relative section-space overflow-hidden bg-[color:var(--color-ivory)]/40">
      <div className="section-ambient-sage opacity-40" aria-hidden />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp} className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              label="Treatments"
              title="A complete spectrum of refined aesthetic care."
              description="Each discipline has its own dedicated specialty — explore the niche, then book directly on WhatsApp."
              className="!max-w-2xl"
            />
            <CarouselNav onPrev={onPrev} onNext={onNext} prevLabel="Previous treatment" nextLabel="Next treatment" />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12 overflow-hidden" ref={emblaRef}>
            <div className="flex gap-5 sm:gap-6">
              {treatments.map((t) => (
                <article
                  key={t.title}
                  className="min-w-0 flex-[0_0_92%] sm:flex-[0_0_78%] lg:flex-[0_0_62%] xl:flex-[0_0_54%]"
                >
                  <div className="card-luxury group grid h-full grid-cols-1 overflow-hidden md:grid-cols-2">
                    <div className="relative min-h-[260px] overflow-hidden md:min-h-[420px]">
                      <Image
                        src={t.image}
                        alt={t.title}
                        fill
                        className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 92vw, 480px"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.32),transparent_58%)]" />
                      <div className="absolute left-5 top-5 z-[1]">
                        <LuxuryBadge>{t.tag}</LuxuryBadge>
                      </div>
                    </div>

                    <div className="flex flex-col justify-center px-7 py-8 sm:px-9 sm:py-10">
                      <p className="label-luxury text-[color:var(--color-sage)]">{t.tag}</p>
                      <h3 className="mt-2 font-heading text-[26px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[30px]">
                        {t.title}
                      </h3>
                      <p className="mt-3 font-heading text-[16px] italic leading-[1.5] text-[color:var(--color-charcoal)]/82 sm:text-[17px]">
                        {t.subtitle}
                      </p>
                      <p className="mt-4 font-body text-[14px] leading-[1.88] text-[color:var(--color-charcoal)]/72 sm:text-[15px]">
                        {t.description}
                      </p>
                      <ul className="mt-5 space-y-2">
                        {t.bullets.map((b) => (
                          <li key={b} className="flex items-center gap-2.5 font-body text-[14px] text-[color:var(--color-charcoal)]/78">
                            <span className="gold-dot" aria-hidden />
                            {b}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <a
                          href={`${CLINIC.whatsappUrl}?text=${encodeURIComponent(`Hello, I would like to book ${t.category} at Mayon Aesthetic Centre.`)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-luxury btn-luxury-primary focus-luxury inline-flex h-11 items-center justify-center gap-2 px-6"
                        >
                          Book this treatment
                          <ArrowIcon />
                        </a>
                        <a
                          href={t.exploreHref}
                          className="btn-luxury btn-luxury-outline focus-luxury inline-flex h-11 items-center justify-center px-6"
                        >
                          Explore {t.tag} Treatments
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
