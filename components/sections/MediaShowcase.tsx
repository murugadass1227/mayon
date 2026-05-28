"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

type MediaItem = {
  title: string;
  description: string;
  kind: "video" | "gif";
  src: string;
  downloadName: string;
};

const items: MediaItem[] = [
  {
    title: "Clinic Reel 1 — performing video",
    description: "Clinic reel footage. Download to repost with credit.",
    kind: "video",
    src: "/videos/Clinic%20Reel%20(1).mp4",
    downloadName: "mayon-clinic-reel-1.mp4",
  },
  {
    title: "Clinic Reel 2 — performing video",
    description: "Clinic reel footage. Download to repost with credit.",
    kind: "video",
    src: "/videos/Clinic%20Reel%20(2).mp4",
    downloadName: "mayon-clinic-reel-2.mp4",
  },
  {
    title: "Laser — treatment demo video",
    description: "Laser content slot. Replace this file with your real laser MP4 anytime.",
    kind: "video",
    src: "/videos/model%204.mp4",
    downloadName: "mayon-laser-demo.mp4",
  },
  {
    title: "Cracked heel — treatment photo",
    description: "Replace with real image(s) of cracked heel care.",
    kind: "gif",
    src: "/images/treatments/heel-foot.png",
    downloadName: "mayon-heel-foot.png",
  },
  {
    title: "Trico Detox — scalp detox video",
    description: "Trico Detox content slot. Replace this file with your real Trico Detox MP4 anytime.",
    kind: "video",
    src: "/videos/model%203.mp4",
    downloadName: "mayon-trico-detox.mp4",
  },
  {
    title: "Body Contouring — hip inch-tape image",
    description: "Replace with your real hip inch-tape measurement image (before/after or measurement).",
    kind: "gif",
    src: "/images/Body%20Contouring/UHYflCKpXTa8Z1q9kkIEAR2Wuw-171Y3GHNG4_SvC0N-68ir8Vk_0nDYVXb4gUQQ07ibCdebsrDd3Jm73NFzyaa-_71lckyU4mCHMU38D2hpwRuXkHFN_WnGl0C4KWuQYNx4rRQh7jXVrrWiCw06MjBoJ9G0M3ZQo6-AC34dh12yuzz2cryq6vyjsBGMdMxY.jpg",
    downloadName: "mayon-body-hip-inch-tape.jpg",
  },
  
];

function ShareRow({ title, url }: { title: string; url: string }) {
  const wa = `https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <a
        href={url}
        download
        className="btn-luxury focus-luxury inline-flex h-10 items-center justify-center rounded-full bg-[color:var(--color-forest)] px-5 text-[color:var(--color-cream)]"
      >
        Download
      </a>
      <a
        href={wa}
        target="_blank"
        rel="noreferrer"
        className="focus-luxury inline-flex h-10 items-center justify-center rounded-full border border-[#E8E2D6] bg-white px-5 font-body text-[12px] font-[600] uppercase tracking-[0.12em] text-[color:var(--color-forest)]"
      >
        Share WhatsApp
      </a>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
          } catch {
            // Ignore clipboard errors (e.g., non-HTTPS or permission denied).
          }
        }}
        className="focus-luxury inline-flex h-10 items-center justify-center rounded-full border border-[#E8E2D6] bg-white px-5 font-body text-[12px] font-[600] uppercase tracking-[0.12em] text-[color:var(--color-forest)]"
      >
        Copy link
      </button>
    </div>
  );
}

function MediaCard({ item }: { item: MediaItem }) {
  const url = item.src;

  return (
    <div className="glass-luxury rounded-[28px] border border-white/55 bg-white/55 p-6 shadow-[0_22px_70px_rgba(0,0,0,0.06)]">
      <p className="label-luxury text-[color:var(--color-sage)]">Real media</p>
      <h3 className="mt-3 font-heading text-[22px] font-[700] tracking-[-0.02em] text-[color:var(--color-charcoal)]">
        {item.title}
      </h3>
      <p className="mt-3 font-body text-[15px] leading-[1.85] text-[color:var(--color-charcoal)]/75">
        {item.description}
      </p>

      <div className="mt-6 overflow-hidden rounded-[22px] border border-white/65 bg-white">
        {item.kind === "video" ? (
          <video
            src={item.src}
            controls
            playsInline
            preload="metadata"
            className="h-[260px] w-full object-cover sm:h-[300px]"
          />
        ) : (
          // Using <img> keeps it simple for gif/jpg placeholders.
          <img src={item.src} alt={item.title} className="h-[260px] w-full object-cover sm:h-[300px]" />
        )}
      </div>

      <ShareRow title={item.title} url={url} />
      <p className="mt-3 font-body text-[12px] leading-[1.7] text-[color:var(--color-charcoal)]/55">
        Please credit: MAYON Aesthetic Centre.
      </p>
    </div>
  );
}

export default function MediaShowcase() {
  return (
    <section id="media" className="relative section-space bg-[#F7F6F0]">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp} className="max-w-2xl">
            <p className="label-luxury text-[color:var(--color-sage)]">Real Images & Videos</p>
            <h2 className="mt-4 font-heading text-[38px] font-[600] leading-[1.1] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[48px]">
              Download & repost clinic content.
            </h2>
            <p className="mt-5 font-body text-[16px] leading-[1.85] text-[color:var(--color-charcoal)]/78">
              Replace the placeholder files in <span className="font-[600]">public/videos</span> and{" "}
              <span className="font-[600]">public/images</span> with your real media.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {items.map((item) => (
              <MediaCard key={item.title} item={item} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

