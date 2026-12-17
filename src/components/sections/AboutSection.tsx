import Image from "next/image";
import Link from "next/link";
import { FadeIn, RevealImage } from "@/components/animations";
import { ClinicBadge } from "@/components/badges/ClinicBadge";
import { AppIcon } from "@/components/icons/IconRegistry";
import { SectionEyebrow } from "@/components/website/SectionPrimitives";
import type { SectionWithItems } from "@/config/defaults";
import type { SiteSettingsRow } from "@/types/database";

export function AboutSection({
  section,
  settings,
}: {
  section: SectionWithItems;
  settings: SiteSettingsRow;
}) {
  const paragraphs = Array.isArray(section.body_paragraphs) ? section.body_paragraphs : [];
  const badges = Array.isArray(section.badges) ? section.badges : [];
  const brandImage = section.image_url || settings.about_logo_url || "/images/logo.jpeg";

  return (
    <section id="about" className="relative overflow-hidden bg-[#F8F5EF] section-space">
      <div className="container-luxury relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Editorial Brand Card */}
          <RevealImage immediate className="lg:col-span-5">
            <div className="relative flex h-full min-h-0 flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#234638] bg-[#18382D] px-5 py-7 text-center text-[#F8F5EF] shadow-[0_20px_50px_rgba(24,56,45,0.2)] sm:min-h-[380px] sm:px-8 sm:py-10 lg:min-h-[440px] lg:py-12">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(194,163,107,0.18),transparent_55%)]"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute left-4 top-4 h-9 w-9 rounded-tl-lg border-l border-t border-[#C2A36B]/50"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute bottom-4 right-4 h-9 w-9 rounded-br-lg border-b border-r border-[#C2A36B]/50"
                aria-hidden
              />

              <div className="relative overflow-hidden rounded-xl border border-[#C2A36B]/30 bg-white/5 p-2 shadow-lg">
                <Image
                  src={brandImage}
                  alt={section.image_alt || settings.clinic_name}
                  width={260}
                  height={260}
                  priority
                  className="h-auto w-[min(165px,48vw)] rounded-lg object-contain sm:w-[min(230px,68vw)]"
                />
              </div>

              {section.subtitle ? (
                <p className="relative mt-5 max-w-[320px] font-body text-[13px] leading-[1.68] text-[#E1E8DF]/90 sm:mt-7 sm:text-[14px] sm:leading-[1.8]">
                  {section.subtitle}
                </p>
              ) : null}

              {badges.length > 0 ? (
                <div className="relative mt-6 flex w-full max-w-[320px] flex-col gap-2.5">
                  {badges.map((tag) => (
                    <ClinicBadge
                      key={tag}
                      variant="outline"
                      icon="ShieldCheck"
                      className="justify-center py-2"
                    >
                      {tag}
                    </ClinicBadge>
                  ))}
                </div>
              ) : null}
            </div>
          </RevealImage>

          {/* Right Clinical Narrative */}
          <FadeIn immediate className="flex flex-col justify-center lg:col-span-7 lg:py-4">
            <SectionEyebrow tone="default">{section.eyebrow || "About Us"}</SectionEyebrow>

            <h1 className="mt-3 font-heading text-[clamp(1.5rem,3.2vw+0.6rem,3.1rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#262724] sm:mt-4">
              {section.title}
            </h1>

            <div className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
              {paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="max-w-2xl font-body text-[13.5px] leading-[1.7] text-[#262724]/82 sm:text-[15.5px] sm:leading-[1.85]"
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 border-y border-[#DDDCD5] py-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <AppIcon name="MapPin" className="mt-1 h-4 w-4 shrink-0 text-[#C2A36B]" />
                <div>
                  <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7069]">
                    Clinic Location
                  </p>
                  <p className="mt-0.5 font-body text-[13.5px] text-[#262724]">
                    {settings.address}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <AppIcon name="Clock" className="mt-1 h-4 w-4 shrink-0 text-[#C2A36B]" />
                <div>
                  <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7069]">
                    Clinic Hours & Contact
                  </p>
                  <p className="mt-0.5 font-body text-[13.5px] text-[#262724]">
                    {settings.clinic_hours} ·{" "}
                    <a href={`tel:${settings.phone}`} className="underline-luxury font-medium text-[#234638]">
                      {settings.phone_display}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={section.primary_cta_href || "/#why"}
                className="btn-luxury btn-luxury-primary focus-luxury px-7"
              >
                <span>{section.primary_cta_label || "Why Choose Us"}</span>
                <AppIcon name="ArrowRight" className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-luxury btn-luxury-outline focus-luxury px-7">
                <span>Book Consultation</span>
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
