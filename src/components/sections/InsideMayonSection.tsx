"use client";

import { useEffect, useRef, useState } from "react";
import { FadeIn } from "@/components/animations";
import { AppIcon } from "@/components/icons/IconRegistry";
import {
  CarouselDots,
  CarouselNav,
  SectionHeader,
} from "@/components/website/SectionPrimitives";
import { useCarouselRail } from "@/hooks/useCarouselRail";
import type { SectionWithItems } from "@/config/defaults";
import type { ClinicVideoRow } from "@/types/database";

function VideoReelCard({
  video,
  isPlaying,
  onPlayStart,
  onPlayStop,
}: {
  video: ClinicVideoRow;
  isPlaying: boolean;
  onPlayStart: () => void;
  onPlayStop: () => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (!isPlaying && !el.paused) {
      el.pause();
    }
  }, [isPlaying]);

  // Pause off-screen reels automatically
  useEffect(() => {
    const node = containerRef.current;
    const vid = videoRef.current;
    if (!node || !vid) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && !vid.paused) {
            vid.pause();
            onPlayStop();
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [onPlayStop]);

  const togglePlay = async () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      try {
        onPlayStart();
        await vid.play();
      } catch {
        onPlayStop();
      }
    } else {
      vid.pause();
      onPlayStop();
    }
  };

  return (
    <div ref={containerRef} className="group relative p-1 sm:p-1.5">
      <div className="relative overflow-hidden rounded-[1.1rem] border border-[#C2A36B]/40 bg-[#18382D] p-1.5 shadow-[0_14px_34px_rgba(24,56,45,0.12)] sm:rounded-[1.5rem] sm:p-2 sm:shadow-[0_20px_48px_rgba(24,56,45,0.12)]">
        <div className="relative aspect-[9/15] w-full overflow-hidden rounded-[0.85rem] bg-[#18382D] sm:rounded-[1.125rem]">
          <video
            ref={videoRef}
            src={video.video_url}
            poster={video.poster_url || undefined}
            playsInline
            muted={muted}
            preload="none"
            aria-label={video.title}
            className="h-full w-full object-cover"
            onPlay={onPlayStart}
            onPause={onPlayStop}
            onEnded={onPlayStop}
          />

          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(24,56,45,0.68),transparent_48%)]"
            aria-hidden
          />

          {/* Bottom Controls */}
          <div className="absolute inset-x-2 bottom-2 z-[3] flex items-center justify-between gap-1.5 sm:inset-x-3 sm:bottom-3 sm:gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? `Pause ${video.title}` : `Play ${video.title}`}
                className="focus-luxury inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C2A36B]/80 bg-[#18382D]/85 text-[#F8F5EF] backdrop-blur-sm transition-transform hover:scale-105 sm:h-11 sm:w-11"
              >
                <AppIcon name={isPlaying ? "Pause" : "Play"} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>

              <button
                type="button"
                onClick={() => setMuted((prev) => !prev)}
                aria-label={muted ? `Unmute ${video.title}` : `Mute ${video.title}`}
                className="focus-luxury inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#18382D]/75 text-[#F8F5EF] backdrop-blur-sm transition-transform hover:scale-105 sm:h-11 sm:w-11"
              >
                <AppIcon name={muted ? "VolumeX" : "Volume2"} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
            </div>

            {video.caption ? (
              <span className="max-w-[100px] truncate rounded-full bg-[#18382D]/75 px-2 py-0.5 font-body text-[9.5px] font-medium text-[#F8F5EF]/90 backdrop-blur-sm sm:max-w-[180px] sm:px-3 sm:py-1 sm:text-[11px]">
                {video.caption}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export function InsideMayonSection({
  section,
  videos,
}: {
  section: SectionWithItems;
  videos: ClinicVideoRow[];
}) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const { railRef, activeIndex, onPrev, onNext, scrollToIndex, railProps } = useCarouselRail(
    videos.length
  );

  if (videos.length === 0) return null;

  return (
    <section id="inside" className="relative overflow-hidden bg-[#F8F5EF] section-space">
      <div className="container-luxury relative">
        <FadeIn className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow={section.eyebrow || "Inside Mayon"}
            title={section.title || "Step inside our Velachery clinic"}
            description={section.description}
          />
          <CarouselNav
            onPrev={onPrev}
            onNext={onNext}
            prevLabel="Previous clinic video"
            nextLabel="Next clinic video"
          />
        </FadeIn>

        <div
          ref={railRef}
          data-carousel-rail="inside"
          {...railProps}
          className="no-scrollbar mt-5 min-w-0 w-full cursor-grab overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-smooth active:cursor-grabbing sm:mt-8"
        >
          <div className="flex items-stretch gap-2 sm:gap-4">
            {videos.map((video) => (
              <div
                key={video.id}
                className="min-w-0 shrink-0 grow-0 snap-start basis-[54%] sm:basis-[44%] lg:basis-[30%] xl:basis-[24%]"
              >
                <VideoReelCard
                  video={video}
                  isPlaying={playingId === video.id}
                  onPlayStart={() => setPlayingId(video.id)}
                  onPlayStop={() =>
                    setPlayingId((prev) => (prev === video.id ? null : prev))
                  }
                />
              </div>
            ))}
          </div>
        </div>

        <CarouselDots
          count={videos.length}
          activeIndex={activeIndex}
          onSelect={scrollToIndex}
          label="Clinic reels pagination"
        />
      </div>
    </section>
  );
}
