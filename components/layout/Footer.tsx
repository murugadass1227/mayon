"use client";

import Link from "next/link";
import Image from "next/image";
import { CLINIC } from "@/lib/contact";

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
  { label: "Permanent Makeup", href: "#all-treatments" },
  { label: "Skin Rejuvenation", href: "#all-treatments" },
  { label: "Hair & Scalp", href: "#all-treatments" },
  { label: "Laser Therapies", href: "#all-treatments" },
  { label: "Body Contouring", href: "#all-treatments" },
  { label: "PMU Page", href: "/pmu" },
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
    label: "Pinterest",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 2a10 10 0 00-3.5 19.4c-.1-.8-.2-2 0-2.9l1.3-5.4s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.4.7 1.4 1.6 0 1-.6 2.5-.9 3.9-.3 1.1.6 2.1 1.7 2.1 2.1 0 3.7-2.2 3.7-5.3 0-2.8-2-4.7-4.9-4.7-3.3 0-5.3 2.5-5.3 5.1 0 1 .4 2 .9 2.6.1.1.1.2.1.4-.1.4-.3 1.2-.3 1.4-.1.2-.2.3-.4.2-1.5-.7-2.4-2.8-2.4-4.5 0-3.7 2.7-7.1 7.8-7.1 4.1 0 7.3 2.9 7.3 6.8 0 4.1-2.6 7.4-6.2 7.4-1.2 0-2.3-.6-2.7-1.4l-.8 3.1c-.3 1.1-1.1 2.5-1.6 3.3.5.1 1 .1 1.5.1a10 10 0 000-20z"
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
        <path d="M10 15.5V8.5L16 12l-6 3.5z" fill="#141414" />
      </svg>
    ),
  },
];

function Logo() {
  return (
    <div className="inline-flex items-center gap-3">
      <Image
        src="/images/logo.jpeg"
        alt="Mayon Aesthetic Centre"
        width={190}
        height={60}
        className="h-[40px] w-auto"
      />
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-[#141414] text-white">
      <div className="absolute inset-0 pointer-events-none opacity-70 bg-[radial-gradient(circle_at_30%_20%,rgba(201,168,76,0.12),transparent_45%),radial-gradient(circle_at_70%_80%,rgba(92,107,90,0.10),transparent_46%)]" />
      <div className="container-luxury relative py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-md font-body text-[15px] leading-[1.9] text-white/72">
              A premium destination for advanced aesthetic, PMU, skin, hair, and laser care — led by clinical expertise.
            </p>
            <div className="mt-8">
              <p className="label-luxury text-white/65">Social Media</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href === "#" ? undefined : "_blank"}
                    rel={s.href === "#" ? undefined : "noreferrer"}
                    aria-label={s.label}
                    className="focus-luxury inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="label-luxury text-white/65">Treatments</p>
              <ul className="mt-5 space-y-3">
                {treatmentLinks.map((l) => (
                  <li key={l.label}>
                    <a className="underline-luxury focus-luxury rounded-md px-1 py-1 font-body text-white/75 hover:text-white" href={l.href}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label-luxury text-white/65">Clinic</p>
              <ul className="mt-5 space-y-3">
                {clinicLinks.map((l) => (
                  <li key={l.href}>
                    <a className="underline-luxury focus-luxury rounded-md px-1 py-1 font-body text-white/75 hover:text-white" href={l.href}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label-luxury text-white/65">Visit</p>
              <ul className="mt-5 space-y-3 font-body text-white/75">
                <li className="px-1 py-1 leading-[1.8]">{CLINIC.addressShort}</li>
                <li>
                  <a className="underline-luxury focus-luxury rounded-md px-1 py-1" href={`tel:${CLINIC.phone}`}>
                    {CLINIC.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a className="underline-luxury focus-luxury rounded-md px-1 py-1" href={`mailto:${CLINIC.email}`}>
                    {CLINIC.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-[12px] uppercase tracking-[0.18em] text-white/55">
            © {new Date().getFullYear()} MAYON Aesthetic Centre
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href="/privacy-policy"
              className="focus-luxury rounded-md px-1 py-1 font-body text-[12px] uppercase tracking-[0.18em] text-white/55 hover:text-white/80"
            >
              Privacy Policy
            </Link>
            <Link
              href="/"
              className="focus-luxury rounded-md px-1 py-1 font-body text-[12px] uppercase tracking-[0.18em] text-white/55 hover:text-white/80"
            >
              Crafted with precision · Doctor-led care
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
