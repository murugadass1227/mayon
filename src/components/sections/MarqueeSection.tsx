import type { SectionWithItems } from "@/config/defaults";

export function MarqueeSection({ section }: { section: SectionWithItems }) {
  const strip =
    section.title?.trim() ||
    "India's 1st Hyper Realistic PMU ✦ Dermatologist-Led PMU & GFC ✦ Advanced Skin & Hair Technologies ✦ Luxury Clinical Experience ✦ Natural, Refined Results ✦";

  const repeated = Array.from({ length: 4 }).map(() => strip).join("   ");

  return (
    <section
      aria-label="Clinic highlights"
      className="group relative overflow-hidden border-y border-[#18382D] bg-[#234638] py-2.5 text-[#F8F5EF] sm:py-5"
    >
      <div className="flex overflow-hidden select-none">
        <div className="animate-marquee-track flex shrink-0 whitespace-nowrap will-change-transform">
          <p className="pr-6 font-heading text-[13.5px] font-medium tracking-[0.02em] text-[#F8F5EF]/95 sm:pr-8 sm:text-[22px]">
            {repeated}
          </p>
          <p
            aria-hidden
            className="pr-6 font-heading text-[13.5px] font-medium tracking-[0.02em] text-[#F8F5EF]/95 sm:pr-8 sm:text-[22px]"
          >
            {repeated}
          </p>
        </div>
      </div>
    </section>
  );
}
