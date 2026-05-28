import type { Metadata } from "next";
import Link from "next/link";
import PMU from "@/components/sections/PMU";
import ParamedicalPMU from "@/components/sections/ParamedicalPMU";
import SMP from "@/components/sections/SMP";
import BookingForm from "@/components/sections/BookingForm";
import FindUs from "@/components/sections/FindUs";

export const metadata: Metadata = {
  title: "India’s 1st Hyper-Realistic PMU | Mayon Aesthetic Centre",
  description:
    "India’s 1st hyper-realistic permanent makeup (PMU) and paramedical PMU at Mayon Aesthetic Centre — refined, realistic results with doctor-led care. Prior appointment is mandatory.",
  keywords: ["best PMU services in India", "hyper realistic PMU", "permanent makeup", "paramedical PMU", "microblading"],
};

export default function PMUPage() {
  return (
    <main>
      <div className="bg-[#F7F6F0] pt-[92px]">
        <div className="container-luxury py-10">
          <p className="label-luxury text-[color:var(--color-sage)]">PMU</p>
          <h1 className="mt-4 font-heading text-[42px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)] sm:text-[56px]">
            Permanent Makeup
          </h1>
          <p className="mt-4 max-w-2xl font-body text-[16px] leading-[1.9] text-[color:var(--color-charcoal)]/78">
            India’s 1st hyper-realistic PMU — refined, natural-looking results with careful mapping, calm technique, and thoughtful aftercare.
          </p>
          <p className="mt-3 max-w-2xl font-body text-[13px] leading-[1.75] text-[color:var(--color-charcoal)]/70">
            Keywords: best PMU services in India.
          </p>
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
      <ParamedicalPMU />
      <SMP />
      <BookingForm />
      <FindUs />
    </main>
  );
}

