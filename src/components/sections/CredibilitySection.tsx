import { AnimatedCounter, StaggerContainer, StaggerItem } from "@/components/animations";
import { AppIcon } from "@/components/icons/IconRegistry";
import type { SectionWithItems } from "@/config/defaults";

export function CredibilitySection({ section }: { section: SectionWithItems }) {
  const items = section.items ?? [];
  if (items.length === 0) return null;

  return (
    <section aria-label={section.eyebrow || "Clinic credibility"} className="relative bg-[#F8F5EF] py-1.5 sm:py-6">
      <div className="section-flow-divider mb-3 sm:mb-6" aria-hidden />
      <div className="container-luxury">
        <StaggerContainer className="grid grid-cols-3 gap-1.5 sm:gap-5">
          {items.map((item) => (
            <StaggerItem key={item.id}>
              <div className="card-luxury card-luxury-hover relative flex h-full flex-col items-center justify-center overflow-hidden px-1.5 py-2.5 text-center sm:px-5 sm:py-6">
                <span
                  className="pointer-events-none absolute inset-x-3 top-0 h-[2px] bg-[linear-gradient(to_right,transparent,#C2A36B,transparent)] sm:inset-x-8"
                  aria-hidden
                />
                <div className="mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#E1E8DF]/85 text-[#234638] sm:mb-2.5 sm:h-10 sm:w-10">
                  <AppIcon name={item.icon_name || "Award"} className="h-3 w-3 sm:h-4.5 sm:w-4.5" />
                </div>
                <p className="font-heading text-[11.5px] font-bold leading-snug tracking-[-0.015em] text-[#262724] sm:text-[24px] sm:leading-tight sm:tracking-[-0.02em] lg:text-[26px]">
                  <AnimatedCounter value={item.title} />
                </p>
                <p className="mt-0.5 font-body text-[8px] font-semibold uppercase leading-tight tracking-[0.06em] text-[#4F6358] sm:mt-1.5 sm:text-[11px] sm:tracking-[0.18em]">
                  {item.subtitle}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
