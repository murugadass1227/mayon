"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PhoneIcon } from "../ui/MayonLogo";
import { getLenis, scrollToTarget } from "@/lib/lenis";

type NavItem = { label: string; href: string };

const navItems: NavItem[] = [
  { label: "Home", href: "#top" },

  { label: "Services", href: "#all-treatments" },
  { label: "Skin", href: "#skin" },
  { label: "Scalp & Hair", href: "#scalp" },
  { label: "Laser", href: "#laser" },
  { label: "Body", href: "#body" },
  { label: "Media", href: "#media" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
  { label: "PMU", href: "/pmu" },
  
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const handleAnchor =
    (href: string, closeMenu?: boolean) =>
    (e: React.MouseEvent) => {
      if (!href.startsWith("#") || href.length < 2) return;

      const target = document.querySelector(href);
      if (!(target instanceof HTMLElement)) return;

      e.preventDefault();
      if (closeMenu) setOpen(false);

      // Defer scroll slightly so mobile overlay can animate out.
      window.requestAnimationFrame(() => scrollToTarget(target));
    };

  useEffect(() => {
    const update = (y: number) => setScrolled(y > 8);
    const instance = getLenis();

    if (instance) {
      const onLenisScroll = ({ scroll }: { scroll: number }) => update(scroll);
      update(instance.scroll);
      instance.on("scroll", onLenisScroll);
      return () => instance.off("scroll", onLenisScroll);
    }

    const onScroll = () => update(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const instance = getLenis();
    if (instance) {
      if (open) instance.stop();
      else instance.start();
      return;
    }

    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const headerClass = useMemo(() => {
    const base =
      "fixed top-0 left-0 right-0 z-50 border-b border-[#E8E2D6] bg-[#F7F6F0] transition-shadow duration-500 [transition-timing-function:var(--ease-luxury)]";
    const shadow = scrolled ? "shadow-[0_8px_30px_rgba(0,0,0,0.06)]" : "shadow-none";
    return `${base} ${shadow}`;
  }, [scrolled]);

  return (
    <header className={headerClass}>
      <nav className="container-luxury relative flex h-[76px] items-center justify-between sm:h-[88px]">
        <Link href="/" className="focus-luxury relative z-[2] shrink-0 rounded-xl py-1 pr-2">
          <span className="inline-flex items-center gap-3">
            <Image
              src="/images/logo.jpeg"
              alt="Mayon Aesthetic Centre"
              width={176}
              height={56}
              priority
              className="h-[34px] w-auto sm:h-[40px]"
            />
            <span className="leading-none">
              <span className="block font-logo text-[15px] font-[700] tracking-[0.12em] text-[color:var(--color-charcoal)] sm:text-[16px]">
                MAYON
              </span>
              <span className="mt-1 block font-body text-[9px] font-[500] uppercase tracking-[0.34em] text-[color:var(--color-charcoal)]/70 sm:text-[10px]">
                Aesthetic Centre
              </span>
            </span>
          </span>
        </Link>

        <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 xl:block">
          <ul className="flex items-center gap-4 2xl:gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleAnchor(item.href)}
                  className="focus-luxury whitespace-nowrap rounded-md px-1 py-1 font-body text-[11px] font-[500] uppercase tracking-[0.1em] text-[#5C5C5C] transition-colors duration-300 hover:text-[color:var(--color-charcoal)] 2xl:text-[12px] 2xl:tracking-[0.12em]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-[2] flex shrink-0 items-center gap-3">
          <a
            href="#booking"
            onClick={handleAnchor("#booking")}
            className="btn-luxury focus-luxury inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-[color:var(--color-forest)] px-3 text-[color:var(--color-cream)] shadow-[0_10px_28px_rgba(45,74,62,0.22)] hover:bg-[#264033] sm:h-11 sm:px-4 lg:px-5"
            aria-label="Book a consultation"
          >
            <PhoneIcon />
            <span className="font-body text-[11px] font-[600] uppercase tracking-[0.12em] sm:text-[12px] sm:font-[500] sm:tracking-[0.14em]">
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book Consultation</span>
            </span>
          </a>

          <button
            type="button"
            className="xl:hidden focus-luxury inline-flex h-11 items-center justify-center rounded-full border border-[#E0DAD0] bg-white px-4 text-[12px] font-body font-[500] uppercase tracking-[0.14em] text-[color:var(--color-forest)]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[60] bg-[#F7F6F0] xl:hidden overflow-y-auto overscroll-contain no-scrollbar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
          >
            <div className="container-luxury flex min-h-full flex-col py-8">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-3">
                  <Image
                    src="/images/logo.jpeg"
                    alt="Mayon Aesthetic Centre"
                    width={176}
                    height={56}
                    priority
                    className="h-[34px] w-auto"
                  />
                  <span className="leading-none">
                    <span className="block font-logo text-[15px] font-[700] tracking-[0.12em] text-[color:var(--color-charcoal)]">
                      MAYON
                    </span>
                    <span className="mt-1 block font-body text-[9px] font-[500] uppercase tracking-[0.34em] text-[color:var(--color-charcoal)]/70">
                      Aesthetic Centre
                    </span>
                  </span>
                </div>
                <button
                  type="button"
                  className="focus-luxury rounded-full border border-[#E0DAD0] bg-white px-5 py-2 text-[12px] font-body font-[500] uppercase tracking-[0.14em] text-[color:var(--color-forest)]"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                >
                  Close
                </button>
              </div>

              <motion.ul
                className="mt-10 flex-1 space-y-1"
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.06, delayChildren: 0.06 } },
                }}
              >
                {navItems.map((item) => (
                  <motion.li
                    key={item.href}
                    variants={{
                      hidden: { opacity: 0, y: 12 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={handleAnchor(item.href, true)}
                      className="focus-luxury block rounded-2xl border border-[#E8E2D6] bg-white px-5 py-4 font-body text-[14px] font-[500] uppercase tracking-[0.14em] text-[#5C5C5C]"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>

              <a
                href="#booking"
                onClick={handleAnchor("#booking", true)}
                className="btn-luxury focus-luxury mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[color:var(--color-forest)] text-[color:var(--color-cream)]"
              >
                <PhoneIcon />
                <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">
                  Book Consultation
                </span>
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
