import { AnimatedCounter, StaggerContainer, StaggerItem } from "@/components/animations";
import { AppIcon } from "@/components/icons/IconRegistry";
import type { SectionWithItems } from "@/config/defaults";

export function CredibilitySection({ section }: { section: SectionWithItems }) {
  const items = section.items ?? [];
  if (items.length === 0) return null;

  return (
    <section aria-label={section.eyebrow || "Clinic credibility"} className="relative bg-[#F8F5EF] py-2 sm:py-6">
      <div className="section-flow-divider mb-4 sm:mb-6" aria-hidden />
      <div className="container-luxury">
        <StaggerContainer className="grid grid-cols-3 gap-2 sm:gap-5">
          {items.map((item) => (
            <StaggerItem key={item.id}>
              <div className="card-luxury card-luxury-hover relative flex h-full flex-col items-center justify-center overflow-hidden px-2 py-3.5 text-center sm:px-5 sm:py-6">
                <span
                  className="pointer-events-none absolute inset-x-4 top-0 h-[2px] bg-[linear-gradient(to_right,transparent,#C2A36B,transparent)] sm:inset-x-8"
                  aria-hidden
                />
                <div className="mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#E1E8DF]/85 text-[#234638] sm:mb-2.5 sm:h-10 sm:w-10">
                  <AppIcon name={item.icon_name || "Award"} className="h-3.5 w-3.5 sm:h-4.5 sm:w-4.5" />
                </div>
                <p className="font-heading text-[14.5px] font-bold leading-tight tracking-[-0.02em] text-[#262724] sm:text-[26px]">
                  <AnimatedCounter value={item.title} />
                </p>
                <p className="mt-1 font-body text-[9px] font-semibold uppercase leading-tight tracking-[0.08em] text-[#4F6358] sm:mt-1.5 sm:text-[11px] sm:tracking-[0.18em]">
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
