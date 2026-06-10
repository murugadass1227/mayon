"use client";

import Link from "next/link";
import { CLINIC } from "@/lib/contact";
import { MayonLogoImage } from "../ui/MayonLogo";

type SocialLink = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

const clinicLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "FAQ", href: "#faq" },
];

const treatmentLinks = [
  { label: "All Services", href: "/services" },
  { label: "Skin", href: "/services#skin" },
  { label: "Hair", href: "/services#hair" },
  { label: "Anti Aging", href: "/services#anti-aging" },
  { label: "Laser", href: "/services#laser" },
  { label: "Body", href: "/services#body" },
  { label: "Foot", href: "/services#foot" },
  { label: "PMU", href: "/services#pmu" },
  { label: "Vitiligo Camouflage", href: "/services#vitiligo-camouflage" },
  { label: "Wellness", href: "/services#wellness" },
];

const socialLinks: SocialLink[] = [
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M14 8h2V5h-2c-2.2 0-4 1.8-4 4v2H8v3h2v6h3v-6h3l1-3h-4V9c0-.6.4-1 1-1z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/mayon.aesthetic.centre?igsh=MW9xcDh3eHk5ZW9ybw==",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm10 2H7a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3z"
          fill="currentColor"
        />
        <path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" fill="currentColor" />
        <path d="M17.5 6.5a1 1 0 11-2 0 1 1 0 012 0z" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.1l7.3-8.4L1 2h6.4l4.4 5.8L18.9 2zm-1.1 18h1.7L7.1 3.9H5.3L17.8 20z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M6.5 6.5a2 2 0 110-4 2 2 0 010 4zM4 21h5V9H4v12zM10 9h4.8v1.7h.1c.7-1.2 2.2-2.2 4.3-2.2 4.7 0 5.6 3.1 5.6 7.2V21h-5v-4.8c0-1.1 0-2.6-1.6-2.6-1.6 0-1.9 1.2-1.9 2.5V21h-5V9z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  
  {
    label: "YouTube",
    href: "https://youtube.com/@mayonaestheticcentre?si=EV8cuBYRanT7Y1Nb",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M21.6 7.2a2.7 2.7 0 00-1.9-1.9C18 5 12 5 12 5s-6 0-7.7.3A2.7 2.7 0 002.4 7.2 28 28 0 002 12a28 28 0 00.4 4.8 2.7 2.7 0 001.9 1.9C6 19 12 19 12 19s6 0 7.7-.3a2.7 2.7 0 001.9-1.9A28 28 0 0022 12a28 28 0 00-.4-4.8z"
          fill="currentColor"
        />
        <path d="M10 15.5V8.5L16 12l-6 3.5z" fill="currentColor" />
      </svg>
    ),
  },
];

function isExternalHref(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

function FooterLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
}) {
  if (isExternalHref(href)) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

function Logo() {
  return (
    <div className="inline-flex items-center">
      <MayonLogoImage className="h-auto w-[172px] sm:w-[200px] lg:w-[228px]" />
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#E8E2D6] bg-[#F7F6F0] text-[color:var(--color-charcoal)]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        aria-hidden
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(45,74,62,0.12) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(201,168,76,0.1),transparent_48%),radial-gradient(circle_at_82%_78%,rgba(92,107,90,0.1),transparent_50%)]"
        aria-hidden
      />
      <div className="container-luxury relative py-7 sm:py-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-2 max-w-md font-body text-[12px] leading-[1.6] text-[color:var(--color-charcoal)]/74 sm:text-[13px]">
              A premium destination for advanced aesthetic, skin, hair, laser and permanent makeup care — led by clinical expertise.
            </p>
            <div className="mt-4">
              <p className="label-luxury text-[10px] text-[color:var(--color-sage)]">Social Media</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href === "#" ? undefined : "_blank"}
                    rel={s.href === "#" ? undefined : "noreferrer"}
                    aria-label={s.label}
                    className="focus-luxury inline-flex h-8 w-8 items-center justify-center rounded-full border border-[color:var(--color-forest)]/15 bg-white/70 text-[color:var(--color-forest)] transition-colors hover:border-[color:var(--color-forest)]/30 hover:bg-white hover:text-[color:var(--color-charcoal)]"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className="label-luxury text-[10px] text-[color:var(--color-sage)]">Treatments</p>
              <ul className="mt-2 space-y-1.5">
                {treatmentLinks.map((l) => (
                  <li key={l.label}>
                    <FooterLink
                      href={l.href}
                      className="underline-luxury focus-luxury rounded-md px-1 py-0 font-body text-[12px] text-[color:var(--color-charcoal)]/76 hover:text-[color:var(--color-forest)]"
                    >
                      {l.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label-luxury text-[10px] text-[color:var(--color-sage)]">Clinic</p>
              <ul className="mt-2 space-y-1.5">
                {clinicLinks.map((l) => (
                  <li key={l.href}>
                    <FooterLink
                      href={l.href}
                      className="underline-luxury focus-luxury rounded-md px-1 py-0 font-body text-[12px] text-[color:var(--color-charcoal)]/76 hover:text-[color:var(--color-forest)]"
                    >
                      {l.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label-luxury text-[10px] text-[color:var(--color-sage)]">Visit</p>
              <ul className="mt-2 space-y-1.5 font-body text-[12px] text-[color:var(--color-charcoal)]/76">
                <li className="px-1 leading-[1.55]">{CLINIC.addressShort}</li>
                <li>
                  <a className="underline-luxury focus-luxury rounded-md px-1 py-0.5" href={`tel:${CLINIC.phone}`}>
                    {CLINIC.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a className="underline-luxury focus-luxury rounded-md px-1 py-0.5" href={`mailto:${CLINIC.email}`}>
                    {CLINIC.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-1.5 border-t border-[color:var(--color-charcoal)]/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-[11px] uppercase tracking-[0.16em] text-[color:var(--color-charcoal)]/55">
            © {new Date().getFullYear()} MAYON Aesthetic Centre
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href="/privacy-policy"
              className="focus-luxury rounded-md px-1 py-0.5 font-body text-[11px] uppercase tracking-[0.16em] text-[color:var(--color-charcoal)]/55 hover:text-[color:var(--color-forest)]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/"
              className="focus-luxury rounded-md px-1 py-0.5 font-body text-[11px] uppercase tracking-[0.16em] text-[color:var(--color-charcoal)]/55 hover:text-[color:var(--color-forest)]"
            >
              Crafted with precision · Dermatologist-led care
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
