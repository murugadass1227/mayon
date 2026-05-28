import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Mayon Aesthetic Centre",
  description: "About Mayon Aesthetic Centre — doctor-led aesthetic, skin, hair, laser and PMU care.",
};

export default function AboutPage() {
  return (
    <main className="section-space bg-[#F7F6F0]">
      <div className="container-luxury">
        <p className="label-luxury text-[color:var(--color-sage)]">About</p>
        <h1 className="mt-4 font-heading text-[40px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)] sm:text-[54px]">
          Mayon Aesthetic Centre
        </h1>

        <div className="mt-8 max-w-3xl space-y-5 font-body text-[16px] leading-[1.9] text-[color:var(--color-charcoal)]/78">
          <p>
            Mayon Aesthetic Centre is a dermatologist-led, doctor-led aesthetic clinic in Velachery, Chennai — focused on
            refined, natural-looking results across skin, scalp & hair, laser, body contouring, and PMU.
          </p>
          <p>
            We combine clinical assessment, safety-first protocols, and modern technology with luxury care. Every plan is
            personalized based on your concerns, skin type, and goals.
          </p>
          <p className="font-[600] text-[color:var(--color-charcoal)]">
            Prior appointment is mandatory.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/"
            className="focus-luxury inline-flex h-11 items-center justify-center rounded-full bg-[color:var(--color-forest)] px-7 text-[color:var(--color-cream)]"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="focus-luxury inline-flex h-11 items-center justify-center rounded-full border border-[#E8E2D6] bg-white px-7 font-body text-[12px] font-[600] uppercase tracking-[0.12em] text-[color:var(--color-forest)]"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}

