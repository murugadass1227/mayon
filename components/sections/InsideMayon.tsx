"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion, useReducedMotion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { resolveInsideMayonVideos } from "@/lib/inside-mayon-videos";
import { INSIDE_MAYON_VIDEOS } from "@/lib/site-content";
import { SectionEyebrow } from "./shared";

const VIDEOS = resolveInsideMayonVideos(INSIDE_MAYON_VIDEOS);

function CornerFrame() {
  return (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute -left-3 -top-3 h-9 w-9 rounded-[14px] border-l-2 border-t-2 border-[color:var(--color-gold)]/55 transition-colors duration-500 group-hover/frame:border-[color:var(--color-gold)]/80"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-3 -top-3 h-9 w-9 rounded-[14px] border-r-2 border-t-2 border-[color:var(--color-gold)]/55 transition-colors duration-500 group-hover/frame:border-[color:var(--color-gold)]/80"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-3 -left-3 h-9 w-9 rounded-[14px] border-b-2 border-l-2 border-[color:var(--color-gold)]/55 transition-colors duration-500 group-hover/frame:border-[color:var(--color-gold)]/80"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-3 -right-3 h-9 w-9 rounded-[14px] border-b-2 border-r-2 border-[color:var(--color-gold)]/55 transition-colors duration-500 group-hover/frame:border-[color:var(--color-gold)]/80"
      />
    </>
  );
}

function VideoControlBtn({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className="focus-luxury inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--color-gold)]/35 bg-[#F7F6F0]/90 text-[color:var(--color-forest)] shadow-[0_14px_36px_rgba(0,0,0,0.12)] transition-all duration-500 [transition-timing-function:var(--ease-luxury)] hover:scale-[1.04] hover:border-[color:var(--color-gold)]/55 hover:bg-white"
      aria-label={label}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function PhoneFrame({ src, poster }: { title: string; src: string; poster?: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    setPlaying(false);
    setMuted(true);
    videoRef.current?.pause();
  }, [src]);

  return (
    <div className="group/frame relative px-3 py-3 sm:px-4 sm:py-4">
      <CornerFrame />
      <div className="relative overflow-hidden rounded-[34px] bg-[#EFE5DB] shadow-[0_28px_80px_rgba(10,10,10,0.14)] transition-shadow duration-600 [transition-timing-function:var(--ease-luxury)] group-hover/frame:shadow-[0_36px_96px_rgba(10,10,10,0.18)]">
        <div className="relative p-[10px] sm:p-[12px]">
          <div className="relative overflow-hidden rounded-[28px] bg-[#0b0f0d]/10 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
            <div className="relative h-[420px] w-full sm:h-[460px] lg:h-[380px] 2xl:h-[400px]">
              <video
                ref={videoRef}
                src={src}
                poster={poster}
                playsInline
                muted={muted}
                preload="none"
                className="absolute inset-0 h-full w-full object-cover"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
              />

              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.22),transparent_50%)] opacity-80" aria-hidden />

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                <VideoControlBtn
                  label={playing ? "Pause video" : "Play video"}
                  onClick={async () => {
                    const el = videoRef.current;
                    if (!el) return;
                    if (el.paused) {
                      try {
                        await el.play();
                      } catch {
                        /* ignore */
                      }
                    } else {
                      el.pause();
                    }
                  }}
                >
                  {playing ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M7 6v12M17 6v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M9 7l10 5-10 5V7z" fill="currentColor" />
                    </svg>
                  )}
                </VideoControlBtn>

                <VideoControlBtn label={muted ? "Unmute video" : "Mute video"} onClick={() => setMuted((v) => !v)}>
                  {muted ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path
                        d="M11 5l-4 4H4v6h3l4 4V5zM16 9l4 6M20 9l-4 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path
                        d="M11 5l-4 4H4v6h3l4 4V5zM16 9a4 4 0 010 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </VideoControlBtn>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InsideMayon() {
  const reduceMotion = useReducedMotion();
  const autoplay = useRef(Autoplay({ delay: 5200, stopOnInteraction: true, stopOnMouseEnter: true }));
  const plugins = useMemo(() => (reduceMotion ? [] : [autoplay.current]), [reduceMotion]);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, plugins);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => autoplay.current?.reset?.();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section id="inside" className="relative section-space overflow-hidden bg-[color:var(--color-cream)]">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(45,74,62,0.10) 1px, transparent 0)",
          backgroundSize: "30px 30px",
        }}
      />
      <div className="section-ambient opacity-80" aria-hidden />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp}>
            <SectionEyebrow centered tone="default">
              Inside Mayon
            </SectionEyebrow>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-10">
            <div ref={emblaRef} className="cursor-grab overflow-hidden active:cursor-grabbing" data-lenis-prevent>
              <div className="flex items-stretch gap-1">
                {VIDEOS.map((r) => (
                  <div key={r.key} className="min-w-0 flex-[0_0_78%] sm:flex-[0_0_48%] lg:flex-[0_0_25%]">
                    <PhoneFrame title={r.label} src={r.src} poster={r.poster} />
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
