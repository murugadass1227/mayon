import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Mayon Aesthetic Centre",
  description: "Privacy policy for Mayon Aesthetic Centre website visitors and enquiries.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="section-space bg-[#F7F6F0]">
      <div className="container-luxury">
        <p className="label-luxury text-[color:var(--color-sage)]">Legal</p>
        <h1 className="mt-4 font-heading text-[40px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)] sm:text-[54px]">
          Privacy Policy
        </h1>

        <div className="mt-8 space-y-6 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/78">
          <p>
            This Privacy Policy explains how Mayon Aesthetic Centre ("Mayon", "we", "us") collects and uses information
            when you visit our website or contact us for appointments.
          </p>

          <section>
            <h2 className="font-heading text-[22px] font-[700] text-[color:var(--color-charcoal)]">Information we collect</h2>
            <ul className="mt-3 list-disc pl-5">
              <li>Name, phone number, email address (if provided)</li>
              <li>Appointment preferences (date/time/treatment category)</li>
              <li>Notes you submit (concerns, allergies, etc.)</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-[22px] font-[700] text-[color:var(--color-charcoal)]">How we use it</h2>
            <ul className="mt-3 list-disc pl-5">
              <li>To respond to your enquiry and coordinate appointments</li>
              <li>To improve our website and services</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-[22px] font-[700] text-[color:var(--color-charcoal)]">Sharing</h2>
            <p className="mt-3">
              We do not sell your personal information. We may share information only when required to provide services
              or comply with applicable law.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-[22px] font-[700] text-[color:var(--color-charcoal)]">Contact</h2>
            <p className="mt-3">
              For privacy questions, contact us via the details on the{" "}
              <Link href="/contact" className="underline-luxury focus-luxury rounded-md">
                Contact page
              </Link>
              .
            </p>
          </section>

          <p className="text-[12px] uppercase tracking-[0.18em] text-[color:var(--color-charcoal)]/55">
            Last updated: May 28, 2026
          </p>
        </div>

        <div className="mt-10">
          <Link
            href="/"
            className="focus-luxury inline-flex h-11 items-center justify-center rounded-full bg-[color:var(--color-forest)] px-7 text-[color:var(--color-cream)]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

