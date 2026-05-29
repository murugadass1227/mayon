import type { Metadata } from "next";
import Link from "next/link";
import PMU from "@/components/sections/PMU";
import ParamedicalPMU from "@/components/sections/ParamedicalPMU";
import SMP from "@/components/sections/SMP";
import BookingForm from "@/components/sections/BookingForm";
import FindUs from "@/components/sections/FindUs";
import { PMU_INTRO } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Permanent Makeup (PMU) | Mayon Aesthetic Centre",
  description: PMU_INTRO.paragraphs.join(" "),
  keywords: [
    "permanent makeup Chennai",
    "PMU microblading",
    "paramedical PMU",
    "lip blush",
    "scalp micropigmentation",
    "doctor-led PMU",
  ],
};

export default function PMUPage() {
  return (
    <main>
      <div className="bg-[#F7F6F0] pt-[92px]">
        <div className="container-luxury py-10">
          <p className="label-luxury text-[color:var(--color-sage)]">PMU</p>
          <h1 className="mt-4 font-heading text-[42px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)] sm:text-[56px]">
            {PMU_INTRO.title}
          </h1>
          <p className="mt-3 font-heading text-[20px] italic text-[color:var(--color-charcoal)]/85">
            {PMU_INTRO.subtitle}
          </p>
          {PMU_INTRO.paragraphs.map((p, i) => (
            <p
              key={p.slice(0, 32)}
              className={`max-w-3xl font-body text-[16px] leading-[1.9] text-[color:var(--color-charcoal)]/78 ${i === 0 ? "mt-4" : "mt-3"}`}
            >
              {p}
            </p>
          ))}
          <p className="mt-3 font-body text-[13px] leading-[1.75] text-[color:var(--color-charcoal)]/70">
            Prior appointment is mandatory.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="focus-luxury inline-flex h-11 items-center justify-center rounded-full bg-[color:var(--color-forest)] px-7 text-[color:var(--color-cream)]"
            >
              Back to Home
            </Link>
            <a
              href="#booking"
              className="focus-luxury inline-flex h-11 items-center justify-center rounded-full border border-[#E8E2D6] bg-white px-7 font-body text-[12px] font-[600] uppercase tracking-[0.12em] text-[color:var(--color-forest)]"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </div>

      <PMU />
      <SMP />
      <ParamedicalPMU />
      <BookingForm />
      <FindUs />
    </main>
  );
}
