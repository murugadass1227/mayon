import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { AppIcon } from "@/components/icons/IconRegistry";
import { SectionHeader } from "@/components/website/SectionPrimitives";
import type { SectionWithItems } from "@/config/defaults";

export function WhyChooseSection({ section }: { section: SectionWithItems }) {
  const items = section.items ?? [];

  return (
    <section id="why" className="relative overflow-hidden bg-[#F8F5EF] section-space">
      <div className="container-luxury relative">
        <FadeIn>
          <SectionHeader
            eyebrow={section.eyebrow || "Why Choose Us"}
            title={section.title || "Why Choose Mayon Aesthetic Centre"}
            description={section.description}
          />
        </FadeIn>

        <StaggerContainer className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-8 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3">
          {items.map((item) => (
            <StaggerItem key={item.id}>
              <div className="card-luxury card-luxury-hover flex h-full items-center gap-3 px-3.5 py-3 sm:gap-3.5 sm:px-5 sm:py-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C2A36B]/30 bg-[#E1E8DF]/65 text-[#234638] sm:h-10 sm:w-10">
                  <AppIcon name={item.icon_name || "ShieldCheck"} className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                </div>
                <div className="min-w-0">
                  <p className="font-body text-[13px] font-medium leading-snug text-[#262724] sm:text-[14.5px]">
                    {item.title}
                  </p>
                  {item.description ? (
                    <p className="mt-0.5 font-body text-[12px] leading-relaxed text-[#6B7069] sm:mt-1 sm:text-[12.5px]">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
