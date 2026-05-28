import type { Metadata } from "next";
import Link from "next/link";
import { CLINIC } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact Us | Mayon Aesthetic Centre",
  description: "Contact Mayon Aesthetic Centre in Velachery, Chennai. Prior appointment is mandatory.",
};

export default function ContactPage() {
  return (
    <main className="section-space bg-[#F7F6F0]">
      <div className="container-luxury">
        <p className="label-luxury text-[color:var(--color-sage)]">Contact</p>
        <h1 className="mt-4 font-heading text-[40px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)] sm:text-[54px]">
          Contact Us
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="glass-luxury rounded-[28px] border border-white/55 bg-white/55 p-7">
            <p className="font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/78">
              {CLINIC.address}
            </p>
            <div className="mt-6 space-y-3 font-body text-[15px] text-[color:var(--color-charcoal)]/82">
              <p>
                <span className="font-[600] uppercase tracking-[0.12em] text-[#6B6B6B]">Phone · </span>
                <a className="underline-luxury focus-luxury rounded-md" href={`tel:${CLINIC.phone}`}>
                  {CLINIC.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="font-[600] uppercase tracking-[0.12em] text-[#6B6B6B]">Email · </span>
                <a className="underline-luxury focus-luxury rounded-md" href={`mailto:${CLINIC.email}`}>
                  {CLINIC.email}
                </a>
              </p>
              <p>
                <span className="font-[600] uppercase tracking-[0.12em] text-[#6B6B6B]">Hours · </span>
                {CLINIC.hours}
              </p>
            </div>
            <p className="mt-6 font-body text-[13px] leading-[1.75] text-[color:var(--color-charcoal)]/70">
              Prior appointment is mandatory.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={CLINIC.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="focus-luxury inline-flex h-11 items-center justify-center rounded-full bg-[color:var(--color-forest)] px-7 text-[color:var(--color-cream)]"
              >
                Open in Google Maps
              </a>
              <Link
                href="/"
                className="focus-luxury inline-flex h-11 items-center justify-center rounded-full border border-[#E8E2D6] bg-white px-7 font-body text-[12px] font-[600] uppercase tracking-[0.12em] text-[color:var(--color-forest)]"
              >
                Back to Home
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-white/55 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.06)]">
            <iframe
              title="Mayon Aesthetic Centre location map"
              src="https://www.google.com/maps?q=Mayon+Aesthetic+Centre+Velachery+Chennai&output=embed"
              className="h-[360px] w-full sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </main>
  );
}

