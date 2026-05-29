"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

type Testimonial = {
  name: string;
  quote: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Arsh",
    quote:
      "I had an amazing experience at the Mayon Aesthetic Centre. The doctor carefully listened to my skin concerns and explained the treatment plan clearly. Within a few sessions, I noticed visible improvement in my acne and pigmentation. The clinic is very clean, the staff is friendly, and the overall service is highly professional. I truly feel more confident about my skin now.",
  },
  {
    name: "Varsha Rajan",
    quote:
      "I've done my eyebrow microblading at Mayon Aesthetic Centre — trust me, the final output looks so natural and enhances my overall appearance rather than looking artificial. As a new mom, due to hormonal changes I had acne, pigmentation and skin texture issues. I underwent combination treatment with the doctor's advice and in a span of 3 months I can see tremendous changes. Dr. Subashini Balaraman is such a sweetheart — 10/10 for the consultation and service.",
  },
  {
    name: "Sashikala Vijaykumar",
    quote:
      "I recently got my Hydra Facial done here, and the results were amazing! My skin feels deeply cleansed, hydrated, and glowing. The staff explained each step clearly and made sure I was comfortable throughout the procedure. The clinic is very clean and hygienic. Highly recommend this place for anyone looking for professional skin treatments.",
  },
  {
    name: "Priya Dharshini",
    quote:
      "I underwent dark lip neutralization treatment at Mayon Aesthetic Centre, Chennai and the improvement is clearly visible. My lip pigmentation has reduced significantly, and the tone looks more even and natural. The procedure was explained properly and carried out in a very professional manner. Highly recommended for lip pigmentation treatment in Chennai.",
  },
  {
    name: "Suprajaa Chandru",
    quote:
      "I had my non-surgical nose filler done at Mayon Aesthetic Centre and I'm extremely happy with the outcome. The results look very natural and well balanced with my face. The procedure was comfortable with minimal downtime. A great place for anyone searching for nose fillers in Chennai or non-surgical rhinoplasty with natural results.",
  },
];

function Stars() {
  return (
    <div className="flex shrink-0 items-center gap-1 text-[color:var(--color-gold)]" aria-label="5 star rating">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ name, quote }: Testimonial) {
  return (
    <article className="glass-luxury flex h-full min-h-[280px] flex-col rounded-2xl border border-white/18 bg-white/12 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.18)] sm:min-h-[300px] sm:p-7">
      <Stars />
      <div className="mt-5 min-h-0 flex-1 overflow-y-auto pr-1">
        <p className="font-body text-[15px] leading-[1.85] text-[color:var(--color-cream)]/82">
          &ldquo;{quote}&rdquo;
        </p>
      </div>
      <div className="mt-5 shrink-0 h-px w-full bg-[linear-gradient(to_right,rgba(201,168,76,0.0),rgba(201,168,76,0.30),rgba(201,168,76,0.0))]" />
      <p className="mt-4 shrink-0 font-heading text-[14px] font-[600] tracking-[0.08em]">— {name}</p>
    </article>
  );
}

export default function Testimonials() {
  const autoplay = useRef(
    Autoplay({ delay: 4500, stopOnInteraction: true, stopOnMouseEnter: true }),
  );
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      axis: "x",
      loop: true,
      align: "start",
      containScroll: "trimSnaps",
      dragFree: true,
      skipSnaps: false,
    },
    [autoplay.current],
  );

  const onSelect = useCallback(() => {
    autoplay.current.reset();
  }, []);

  const onPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const onNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="testimonials" className="relative section-space bg-[color:var(--color-forest)] text-[color:var(--color-cream)]">
      <div className="absolute inset-0 pointer-events-none opacity-70 bg-[radial-gradient(circle_at_22%_18%,rgba(201,168,76,0.18),transparent_55%),radial-gradient(circle_at_85%_80%,rgba(245,240,232,0.08),transparent_52%)]" />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeInUp} className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="label-luxury text-[color:var(--color-cream)]/75">Voices of Trust</p>
              <h2 className="mt-4 font-heading text-[38px] font-[600] leading-[1.1] tracking-[-0.02em] sm:text-[48px]">
                Loved by clients who value refined results.
              </h2>
              
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onPrev}
                className="focus-luxury rounded-full border border-white/25 bg-white/10 px-5 py-2 font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-[color:var(--color-cream)] hover:bg-white/14"
                aria-label="Scroll testimonials left"
              >
                ← Left
              </button>
              <button
                type="button"
                onClick={onNext}
                className="focus-luxury rounded-full border border-white/25 bg-white/10 px-5 py-2 font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-[color:var(--color-cream)] hover:bg-white/14"
                aria-label="Scroll testimonials right"
              >
                Right →
              </button>
            </div>
          </motion.div>

          {/* Single horizontal track — swipe / drag / scroll left → right */}
          <motion.div variants={fadeInUp} className="mt-10 w-full">
            <div
              className="cursor-grab overflow-hidden touch-pan-x active:cursor-grabbing"
              ref={emblaRef}
              data-lenis-prevent
            >
              <div className="flex items-stretch gap-5">
                {testimonials.map((t) => (
                  <div
                    key={t.name}
                    className="min-w-0 flex-[0_0_min(88vw,380px)] sm:flex-[0_0_min(72vw,420px)] lg:flex-[0_0_calc((100%-2.5rem)/2)] xl:flex-[0_0_calc((100%-5rem)/3)]"
                  >
                    <TestimonialCard name={t.name} quote={t.quote} />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
