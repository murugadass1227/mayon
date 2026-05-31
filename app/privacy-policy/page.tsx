import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/layout/ChatWidget";
import SmoothScroll from "@/components/layout/SmoothScroll";

export const metadata: Metadata = {
  title: "Privacy Policy | Mayon Aesthetic Centre",
  description:
    "How Mayon Aesthetic Centre protects your personal, medical, and contact information during consultations, appointments, and treatments.",
};

const POLICY_SECTIONS = [
  {
    title: "Our commitment to your privacy",
    body: "At Mayon Aesthetic Centre, we respect and protect your privacy. Any personal, medical, or contact information shared with us during consultations, appointments, or treatments will be kept strictly confidential and used only for treatment planning, appointment management, and client communication.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3L4 7v5c0 5 3.5 9.2 8 10 4.5-.8 8-5 8-10V7l-8-4z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Records, photographs & disclosure",
    body: "Client photographs and treatment records will not be shared or used for promotional purposes without prior consent. We do not sell, rent, or disclose your personal information to third parties unless required by law.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Using our website & services",
    body: "By using our website and services, you agree to the terms of this Privacy Policy.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 8v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <ChatWidget />

      <main className="relative overflow-hidden bg-[#F7F6F0] pt-[72px] sm:pt-[76px]">
        <div className="section-ambient opacity-50" aria-hidden />

        <section className="relative section-space pb-8 sm:pb-12">
          <div className="container-luxury relative">
            <header className="mx-auto max-w-3xl text-center">
              <div className="flex items-center justify-center gap-4">
                <span className="section-eyebrow-line" aria-hidden />
                <p className="label-luxury text-[color:var(--color-sage)]">Legal</p>
                <span className="section-eyebrow-line" aria-hidden />
              </div>
              <h1 className="heading-section mt-5 text-[2.25rem] sm:text-[2.75rem] lg:text-[3.25rem]">
                Privacy Policy
              </h1>
              <p className="mt-6 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/78 sm:text-[16px] sm:leading-[1.92]">
                Your trust matters to us. This policy outlines how we handle your information with care,
                discretion, and respect at every step of your journey with Mayon Aesthetic Centre.
              </p>
              <div className="divider-gold mx-auto mt-8 max-w-[140px]" aria-hidden />
            </header>

            <div className="mx-auto mt-12 max-w-3xl space-y-4 sm:mt-14 sm:space-y-5">
              {POLICY_SECTIONS.map((section, index) => (
                <article
                  key={section.title}
                  className="glass-luxury overflow-hidden rounded-[1.15rem] border border-white/35 px-5 py-5 sm:rounded-[1.25rem] sm:px-7 sm:py-6"
                >
                  <div className="flex gap-4 sm:gap-5">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[color:var(--color-gold)]/30 bg-[color:var(--color-gold)]/10 text-[color:var(--color-forest)] sm:h-12 sm:w-12"
                      aria-hidden
                    >
                      {section.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-body text-[11px] font-medium uppercase tracking-[0.2em] text-[color:var(--color-sage)]">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h2 className="mt-1 font-heading text-[18px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[20px]">
                        {section.title}
                      </h2>
                      <p className="mt-3 font-body text-[14px] leading-[1.85] text-[color:var(--color-charcoal)]/76 sm:text-[15px] sm:leading-[1.9]">
                        {section.body}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mx-auto mt-10 max-w-3xl rounded-[1.15rem] border border-[color:var(--color-forest)]/12 bg-[color:var(--color-forest)]/[0.04] px-5 py-5 sm:mt-12 sm:rounded-[1.25rem] sm:px-7 sm:py-6">
              <p className="font-heading text-[16px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[17px]">
                Questions about your privacy?
              </p>
              <p className="mt-2 font-body text-[14px] leading-[1.85] text-[color:var(--color-charcoal)]/74 sm:text-[15px]">
                Reach us anytime through the details on our{" "}
                <Link href="/contact" className="underline-luxury focus-luxury rounded-md font-medium text-[color:var(--color-forest)]">
                  Contact page
                </Link>
                .
              </p>
            </div>

            <footer className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-6 border-t border-[color:var(--color-charcoal)]/8 pt-8 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-center font-body text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-charcoal)]/50 sm:text-left">
                Last updated · May 31, 2026
              </p>
              <Link
                href="/"
                className="btn-luxury focus-luxury h-11 bg-[color:var(--color-forest)] px-8 text-[color:var(--color-cream)] shadow-[0_8px_24px_rgba(26,46,31,0.18)]"
              >
                Back to Home
              </Link>
            </footer>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
