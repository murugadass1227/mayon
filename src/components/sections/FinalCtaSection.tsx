import Image from "next/image";
import { FadeIn } from "@/components/animations";
import { AppIcon } from "@/components/icons/IconRegistry";
import { SectionEyebrow } from "@/components/website/SectionPrimitives";
import type { SectionWithItems } from "@/config/defaults";

export function FinalCtaSection({ section }: { section: SectionWithItems }) {
  const bgImage = section.image_url || "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-skin-indian.jpg";

  return (
    <section
      id="final-cta"
      className="relative overflow-hidden bg-[#234638] section-space text-[#F8F5EF]"
    >
      <div className="absolute inset-0">
        <Image
          src={bgImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.15]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_32%,rgba(194,163,107,0.22),transparent_55%)]"
          aria-hidden
        />
        <div className="absolute inset-0 bg-[#18382D]/82" aria-hidden />
      </div>

      <div className="container-luxury relative">
        <FadeIn className="max-w-3xl">
          <SectionEyebrow tone="light">{section.eyebrow || "Begin Your Journey"}</SectionEyebrow>
          <h2 className="mt-4 font-heading text-[clamp(1.75rem,3vw+1rem,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F8F5EF]">
            {section.title || "Experience Refined Aesthetic Excellence"}
          </h2>
          {section.description ? (
            <p className="mt-4 max-w-2xl font-body text-[15px] leading-[1.75] text-[#E1E8DF]/88">
              {section.description}
            </p>
          ) : null}

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {section.primary_cta_label ? (
              <a
                href={section.primary_cta_href || "#booking"}
                className="btn-luxury btn-luxury-gold focus-luxury px-7"
              >
                <AppIcon name="CalendarDays" className="h-4 w-4" />
                <span>{section.primary_cta_label}</span>
              </a>
            ) : null}

            {section.secondary_cta_label ? (
              <a
                href={section.secondary_cta_href || "#all-treatments"}
                className="btn-luxury focus-luxury border border-[#F8F5EF]/30 bg-white/10 px-7 text-[#F8F5EF] hover:bg-white/15"
              >
                <span>{section.secondary_cta_label}</span>
              </a>
            ) : null}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
