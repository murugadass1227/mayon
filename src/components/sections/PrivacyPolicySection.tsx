import Link from "next/link";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { AppIcon } from "@/components/icons/IconRegistry";
import { SectionEyebrow } from "@/components/website/SectionPrimitives";
import type { SectionWithItems } from "@/config/defaults";

export function PrivacyPolicySection({ section }: { section: SectionWithItems }) {
  const items = section.items ?? [];
  const meta = (section.metadata ?? {}) as Record<string, string | undefined>;

  return (
    <section className="relative overflow-hidden bg-[#F8F5EF] section-space">
      <div className="container-luxury">
        <FadeIn immediate className="mx-auto max-w-3xl text-center">
          <SectionEyebrow centered tone="sage">
            {section.eyebrow || "Legal"}
          </SectionEyebrow>
          <h1 className="mt-3 font-heading text-[clamp(1.55rem,3.2vw+0.7rem,3.15rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#262724] sm:mt-4">
            {section.title || "Privacy Policy"}
          </h1>
          <p className="mt-3 font-body text-[13.5px] leading-[1.68] text-[#6B7069] sm:mt-4 sm:text-[15.5px] sm:leading-[1.82]">
            {section.description}
          </p>
          <div className="divider-gold mx-auto mt-5 max-w-[140px] sm:mt-7" aria-hidden />
        </FadeIn>

        <StaggerContainer className="mx-auto mt-7 max-w-3xl space-y-3 sm:mt-10 sm:space-y-4">
          {items.map((item, idx) => (
            <StaggerItem key={item.id}>
              <article className="card-luxury p-4 sm:p-7">
                <div className="flex items-start gap-3 sm:gap-5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C2A36B]/40 bg-[#E1E8DF]/65 text-[#234638] sm:h-11 sm:w-11">
                    <AppIcon name={item.icon_name || "ShieldCheck"} className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4F6358] sm:text-[11px]">
                      {String(idx + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-0.5 font-heading text-[16.5px] font-semibold tracking-[-0.02em] text-[#262724] sm:mt-1 sm:text-[20px]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 font-body text-[13px] leading-[1.68] text-[#6B7069] sm:mt-2.5 sm:text-[14.5px] sm:leading-[1.8]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mx-auto mt-6 max-w-3xl rounded-2xl border border-[#234638]/15 bg-[#E1E8DF]/45 p-4 sm:mt-8 sm:p-6">
          <h2 className="font-heading text-[16px] font-semibold text-[#262724] sm:text-[18px]">
            {meta.contact_heading || "Questions about your privacy?"}
          </h2>
          <p className="mt-1.5 font-body text-[13px] text-[#6B7069] sm:mt-2 sm:text-[14.5px]">
            {meta.contact_body || "Reach us anytime through the details on our"}{" "}
            <Link href="/contact" className="underline-luxury focus-luxury font-medium text-[#234638]">
              Contact page
            </Link>
            .
          </p>
        </div>

        <div className="mx-auto mt-6 flex max-w-3xl flex-col items-center justify-between gap-4 border-t border-[#DDDCD5] pt-5 sm:mt-8 sm:flex-row sm:pt-6">
          <p className="font-body text-[11px] uppercase tracking-[0.18em] text-[#6B7069]">
            Last updated · {meta.last_updated || "May 31, 2026"}
          </p>
          <Link href="/" className="btn-luxury btn-luxury-primary focus-luxury px-7">
            <AppIcon name="ArrowLeft" className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
