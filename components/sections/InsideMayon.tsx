"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion, useReducedMotion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

type ReelItem = {
  url: string;
  label: string;
};

const REELS: ReelItem[] = [
  { url: "https://www.instagram.com/reel/DT-VFD4D2Jm/?igsh=MWs1eWpkcmp1YWZhZw==", label: "Mayon Reel 1" },
  { url: "https://www.instagram.com/reel/DYmyDzOtxTl/?igsh=NWVrZmZ1dndwemxy", label: "Mayon Reel 2" },
  { url: "https://www.instagram.com/reel/DYlu1r8zOqv/?igsh=MXFrYWFobHNqbTRtNg==", label: "Mayon Reel 3" },
  { url: "https://www.instagram.com/reel/DYjxt99x2M2/?igsh=MXZiem04cXMzdzhzNw==", label: "Mayon Reel 4" },
  { url: "https://www.instagram.com/reel/DYhdk7cxl7n/?igsh=M2VnbnV2aXdwZW43", label: "Mayon Reel 5" },
  { url: "https://www.instagram.com/reel/DYbx2tQRmep/?igsh=Y3JxMXF6cGVkdGZ6", label: "Mayon Reel 6" },
  { url: "https://www.instagram.com/reel/DYXH5SoRMMW/?igsh=MWR6NTl4OTJqdHRndA==", label: "Mayon Reel 7" },
  { url: "https://www.instagram.com/reel/DYPTJm-xOL8/?igsh=MThiZXh4OHBkYTNjdQ==", label: "Mayon Reel 8" },
];

function toEmbedUrl(url: string) {
  const cleaned = url.split("?")[0].replace(/\/+$/, "");
  return `${cleaned}/embed`;
}

function CornerFrame() {
  return (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute -left-3 -top-3 h-9 w-9 rounded-[14px] border-l-2 border-t-2 border-[color:var(--color-gold)]/55"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-3 -top-3 h-9 w-9 rounded-[14px] border-r-2 border-t-2 border-[color:var(--color-gold)]/55"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -left-3 -bottom-3 h-9 w-9 rounded-[14px] border-b-2 border-l-2 border-[color:var(--color-gold)]/55"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-3 -bottom-3 h-9 w-9 rounded-[14px] border-b-2 border-r-2 border-[color:var(--color-gold)]/55"
      />
    </>
  );
}

function PhoneFrame({
  title,
  embedUrl,
}: {
  title: string;
  embedUrl: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [crop, setCrop] = useState<{ heightPct: number; translatePct: number; scale: number }>({
    heightPct: 230,
    translatePct: -42,
    scale: 1.12,
  });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const apply = () => {
      // Desktop embed tends to have more vertical room; mobile needs stronger crop.
      setCrop(
        mq.matches
          ? { heightPct: 220, translatePct: 6, scale: 1.08 }
          : { heightPct: 245, translatePct: 8, scale: 1.1 },
      );
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <div className="relative px-4 py-4 sm:px-6 sm:py-6">
      <CornerFrame />
      <div className="relative overflow-hidden rounded-[34px] bg-[#EFE5DB] shadow-[0_28px_80px_rgba(10,10,10,0.12)]">
        <div className="relative p-[10px] sm:p-[12px]">
          <div className="relative overflow-hidden rounded-[28px] bg-[#0b0f0d]/10 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
            <div className="relative aspect-[9/16] w-full">
              {/* Instagram embed includes top/bottom chrome; crop to show video-only frame */}
              <div className="absolute inset-0 overflow-hidden">
                <iframe
                  title={title}
                  src={embedUrl}
                  className="absolute left-0 top-0 w-full"
                  style={{
                    height: `${crop.heightPct}%`,
                    transform: `translateY(${crop.translatePct}%) scale(${crop.scale})`,
                    transformOrigin: "center",
                  }}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                  onLoad={() => setLoaded(true)}
                />
              </div>

              {/* Loader overlay (never hides the iframe) */}
              {!loaded ? (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-[color:var(--color-gold)]/12 blur-xl" aria-hidden />
                    <div className="h-11 w-11 rounded-full border border-[color:var(--color-gold)]/35 bg-white/70 shadow-[0_18px_45px_rgba(0,0,0,0.10)]" />
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InsideMayon() {
  const reduceMotion = useReducedMotion();
  const autoplay = useRef(
    Autoplay({
      delay: 5200,
      stopOnInteraction: true,
      stopOnMouseEnter: true,
    }),
  );

  const plugins = useMemo(() => (reduceMotion ? [] : [autoplay.current]), [reduceMotion]);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" }, plugins);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => autoplay.current?.reset?.();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section id="inside" className="relative section-space bg-[color:var(--color-cream)]">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(45,74,62,0.10) 1px, transparent 0)",
          backgroundSize: "30px 30px",
        }}
      />
      <div className="absolute inset-0 pointer-events-none opacity-70 bg-[radial-gradient(circle_at_18%_20%,rgba(201,168,76,0.12),transparent_55%),radial-gradient(circle_at_85%_70%,rgba(92,107,90,0.10),transparent_55%)]" />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[color:var(--color-charcoal)]/18 sm:w-14" aria-hidden />
            <p className="font-body text-[11px] font-[600] uppercase tracking-[0.34em] text-[color:var(--color-charcoal)]/70">
              Inside Mayon
            </p>
            <span className="h-px w-10 bg-[color:var(--color-charcoal)]/18 sm:w-14" aria-hidden />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-10">
            <div ref={emblaRef} className="overflow-hidden">
              <div className="flex items-stretch">
                {REELS.map((r) => (
                  <div
                    key={r.url}
                    className="min-w-0 flex-[0_0_92%] sm:flex-[0_0_60%] lg:flex-[0_0_36%] 2xl:flex-[0_0_32%]"
                  >
                    <PhoneFrame title={r.label} embedUrl={toEmbedUrl(r.url)} />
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

