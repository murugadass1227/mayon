"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion, useReducedMotion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

type VideoItem = {
  src: string;
  label: string;
};

// Hardcoded local videos from `public/videos/`
const VIDEOS: VideoItem[] = [
  { src: "/videos/Clinic%20Reel%20(1).mp4", label: "Clinic Reel 1" },
  { src: "/videos/Clinic%20Reel%20(2).mp4", label: "Clinic Reel 2" },
  { src: "/videos/Clinic%20Reel%203.mp4", label: "Clinic Reel 3" },
  { src: "/videos/model%203.mp4", label: "Model 3" },
  { src: "/videos/model%204.mp4", label: "Model 4" },
];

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
  src,
}: {
  title: string;
  src: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    // Reset state when slide changes / src changes
    setReady(false);
    setPlaying(false);
    setMuted(true);
  }, [src]);

  return (
    <div className="relative px-3 py-3 sm:px-4 sm:py-4">
      <CornerFrame />
      <div className="relative overflow-hidden rounded-[34px] bg-[#EFE5DB] shadow-[0_28px_80px_rgba(10,10,10,0.12)]">
        <div className="relative p-[10px] sm:p-[12px]">
          <div className="relative overflow-hidden rounded-[28px] bg-[#0b0f0d]/10 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
            {/* Fixed height keeps the row compact while preserving phone look */}
            <div className="relative h-[420px] w-full sm:h-[460px] lg:h-[380px] 2xl:h-[400px]">
              <video
                ref={videoRef}
                src={src}
                playsInline
                muted={muted}
                preload="metadata"
                className="absolute inset-0 h-full w-full object-cover"
                onLoadedMetadata={() => setReady(true)}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
              />

              {/* Loader overlay removed (it looked like a white circle on the video) */}

              {/* Controls */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  className="focus-luxury inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--color-gold)]/35 bg-[#F7F6F0]/85 text-[color:var(--color-forest)] shadow-[0_18px_45px_rgba(0,0,0,0.12)]"
                  aria-label={playing ? "Pause video" : "Play video"}
                  onClick={async () => {
                    const el = videoRef.current;
                    if (!el) return;
                    if (el.paused) {
                      try {
                        await el.play();
                      } catch {
                        // ignore autoplay/play errors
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
                </button>

                <button
                  type="button"
                  className="focus-luxury inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--color-gold)]/35 bg-[#F7F6F0]/85 text-[color:var(--color-forest)] shadow-[0_18px_45px_rgba(0,0,0,0.12)]"
                  aria-label={muted ? "Unmute video" : "Mute video"}
                  onClick={() => {
                    setMuted((v) => !v);
                  }}
                >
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
                </button>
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
  const autoplay = useRef(
    Autoplay({
      delay: 5200,
      stopOnInteraction: true,
      stopOnMouseEnter: true,
    }),
  );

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
                {VIDEOS.map((r) => (
                  <div
                    key={r.src}
                    className="min-w-0 flex-[0_0_78%] sm:flex-[0_0_48%] lg:flex-[0_0_25%]"
                  >
                    <PhoneFrame title={r.label} src={r.src} />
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

