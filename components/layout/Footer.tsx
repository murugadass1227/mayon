"use client";

import Link from "next/link";
import { CLINIC } from "@/lib/contact";

const clinicLinks = [
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "FAQ", href: "#faq" },
];

const treatmentLinks = [
  { label: "Permanent Makeup", href: "#all-treatments" },
  { label: "Skin Rejuvenation", href: "#all-treatments" },
  { label: "Hair & Scalp", href: "#all-treatments" },
  { label: "Laser Therapies", href: "#all-treatments" },
  { label: "Body Contouring", href: "#all-treatments" },
];

function Logo() {
  return (
    <div className="inline-flex items-center gap-3">
      <span className="relative inline-flex h-9 w-9 items-center justify-center">
        <span className="absolute inset-0 rounded-[12px] bg-[color:var(--color-forest)]/90" />
        <span className="absolute inset-[6px] rounded-[10px] border border-[color:var(--color-gold)]/55" />
        <span className="absolute left-[12px] top-[7px] h-[18px] w-[12px] rounded-full bg-[color:var(--color-cream)]/90 rotate-[-12deg]" />
      </span>
      <span className="leading-none">
        <span className="block font-logo text-[16px] font-[700] tracking-[0.1em] text-white">MAYON</span>
        <span className="block font-body text-[10px] font-[400] tracking-[0.38em] uppercase text-white/70">
          Aesthetic Centre
        </span>
      </span>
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
          <Link
            href="/"
            className="focus-luxury rounded-md px-1 py-1 font-body text-[12px] uppercase tracking-[0.18em] text-white/55 hover:text-white/80"
          >
            Crafted with precision · Doctor-led care
          </Link>
        </div>
      </div>
    </footer>
  );
}
