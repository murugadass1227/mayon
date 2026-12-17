import Image from "next/image";
import { AnimatedCounter, FadeIn, RevealImage, StaggerContainer, StaggerItem } from "@/components/animations";
import { ClinicBadge } from "@/components/badges/ClinicBadge";
import { AppIcon } from "@/components/icons/IconRegistry";
import { SectionEyebrow } from "@/components/website/SectionPrimitives";
import type { SectionWithItems } from "@/config/defaults";

export function HeroSection({ section }: { section: SectionWithItems }) {
  const heroImage = section.image_url || "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/mayon/hero-indian-clinic.jpg";
  const heroAlt = section.image_alt || "Luxury aesthetic portrait at Mayon Aesthetic Centre";
  const paragraphs = Array.isArray(section.body_paragraphs) ? section.body_paragraphs : [];
  const badges = Array.isArray(section.badges) ? section.badges : [];
  const stats = section.items ?? [];

  return (
    <section
      id="top"
      aria-label="Hero"
      className="relative overflow-hidden bg-[#F8F5EF] pt-[64px] sm:pt-[78px]"
    >
      <div className="container-luxury relative py-5 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-5 sm:gap-9 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <FadeIn immediate>
              <SectionEyebrow tone="default">{section.eyebrow}</SectionEyebrow>
            </FadeIn>

            <h1 className="mt-3 font-heading text-[clamp(1.55rem,4.2vw+0.55rem,3.55rem)] font-semibold leading-[1.09] tracking-[-0.02em] text-[#262724] sm:mt-5 sm:leading-[1.06]">
              {section.title}
            </h1>

            <div className="mt-3 max-w-[600px] space-y-2.5 sm:mt-5 sm:space-y-3.5">
              {paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-body text-[13.5px] leading-[1.65] text-[#262724]/82 sm:text-[15.5px] sm:leading-[1.78]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {badges.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-2.5">
                {badges.map((badge, i) => (
                  <ClinicBadge
                    key={badge}
                    variant={i === 1 ? "gold" : "sage"}
                    icon={i === 1 ? "Award" : "ShieldCheck"}
                  >
                    {badge}
                  </ClinicBadge>
                ))}
              </div>
            ) : null}

            <div className="mt-5 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              {section.primary_cta_label ? (
                <a
                  href={section.primary_cta_href || "#booking"}
                  className="btn-luxury btn-luxury-primary focus-luxury group px-6 sm:px-7"
                >
                  <span>{section.primary_cta_label}</span>
                  <AppIcon
                    name="ArrowRight"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </a>
              ) : null}

              {section.secondary_cta_label ? (
                <a
                  href={section.secondary_cta_href || "#treatments"}
                  className="btn-luxury btn-luxury-outline focus-luxury px-6 sm:px-7"
                >
                  <span>{section.secondary_cta_label}</span>
                </a>
              ) : null}
            </div>

            {stats.length > 0 ? (
              <StaggerContainer
                immediate
                className="mt-6 grid grid-cols-3 gap-2 border-t border-[#DDDCD5] pt-4 sm:mt-9 sm:gap-4 sm:pt-6"
              >
                {stats.map((stat) => (
                  <StaggerItem key={stat.id}>
                    <div className="card-luxury card-luxury-hover flex h-full flex-col items-center justify-center px-2 py-2.5 text-center sm:px-4 sm:py-4">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E1E8DF] text-[#234638] sm:h-9 sm:w-9">
                        <AppIcon name={stat.icon_name || "Sparkles"} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </div>
                      <div className="mt-1.5 min-w-0 sm:mt-2">
                        <p className="font-heading text-[16px] font-bold leading-none text-[#234638] sm:text-[26px]">
                          <AnimatedCounter value={stat.title} />
                        </p>
                        <p className="mt-1 font-body text-[9px] font-semibold uppercase leading-tight tracking-[0.08em] text-[#6B7069] sm:text-[10px] sm:tracking-[0.14em]">
                          {stat.subtitle}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            ) : null}
          </div>

          {/* Editorial Portrait Column */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <RevealImage immediate>
              <div className="relative mx-auto max-w-[460px] lg:max-w-none">
                <div
                  className="pointer-events-none absolute -inset-2 hidden rounded-[1.5rem] border border-[#C2A36B]/35 sm:block sm:-inset-3"
                  aria-hidden
                />
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DDDCD5] bg-[#E1E8DF] shadow-[0_16px_40px_rgba(24,56,45,0.12)] sm:aspect-[4/4.4] sm:rounded-[1.25rem] lg:aspect-[4/4.6]">
                  <Image
                    src={heroImage}
                    alt={heroAlt}
                    fill
                    priority
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 460px, 42vw"
                    className="object-cover object-[center_20%]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(24,56,45,0.22),transparent_42%)]"
                    aria-hidden
                  />
                </div>
              </div>
            </RevealImage>
          </div>
        </div>
      </div>
    </section>
  );
}
