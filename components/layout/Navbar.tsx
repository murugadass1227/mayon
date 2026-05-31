"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PhoneIcon } from "../ui/MayonLogo";
import { getLenis, scrollToTarget } from "@/lib/lenis";

const BOOKING_SECTION_ID = "booking";
const BOOKING_PAGE_HREF = "/contact#booking";
const NAV_SCROLL_OFFSET = -88;
type NavItem = { label: string; href: string };

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "/contact" },
];

const navLinkClass =
  "focus-luxury whitespace-nowrap rounded-md px-1 py-1 font-body text-[11px] font-[500] uppercase tracking-[0.1em] text-[#5C5C5C] transition-colors duration-300 hover:text-[color:var(--color-charcoal)] 2xl:text-[12px] 2xl:tracking-[0.12em]";

const mobileNavLinkClass =
  "focus-luxury block border-b border-[#E8E2D6]/70 px-1 py-4 font-body text-[14px] font-[500] uppercase tracking-[0.14em] text-[#5C5C5C] transition-colors duration-300 hover:text-[color:var(--color-charcoal)] last:border-b-0";

const mobileActionClass =
  "focus-luxury flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[color:var(--color-charcoal)] transition-colors duration-300 hover:bg-[#EDE8DC]";

const mobileOnlyActionClass = `${mobileActionClass} xl:hidden`;

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0">
      {open ? (
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ) : (
        <>
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const scrollToBooking = useCallback(() => {
    const booking = document.getElementById(BOOKING_SECTION_ID);
    if (!(booking instanceof HTMLElement)) return false;

    window.requestAnimationFrame(() =>
      scrollToTarget(booking, { offset: NAV_SCROLL_OFFSET })
    );
    return true;
  }, []);

  const handleBookingNavigate = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      closeMenu();
      if (scrollToBooking()) return;
      window.location.href = BOOKING_PAGE_HREF;
    },
    [closeMenu, scrollToBooking]
  );

  const handleAnchor =
    (href: string) =>
    (e: React.MouseEvent) => {
      if (!href.startsWith("#") || href.length < 2) return;

      const target = document.querySelector(href);
      if (!(target instanceof HTMLElement)) {
        closeMenu();
        window.location.href = href === `#${BOOKING_SECTION_ID}` ? BOOKING_PAGE_HREF : `/${href}`;
        return;
      }

      e.preventDefault();
      closeMenu();
      window.requestAnimationFrame(() => scrollToTarget(target));
    };

  const renderNavLink = (item: NavItem, className: string, onNavigate?: () => void) => {
    if (item.href.startsWith("http://") || item.href.startsWith("https://")) {
      return (
        <a href={item.href} className={className} onClick={onNavigate}>
          {item.label}
        </a>
      );
    }

    if (item.href.startsWith("/")) {
      return (
        <Link href={item.href} className={className} onClick={onNavigate}>
          {item.label}
        </Link>
      );
    }

    return (
      <a
        href={item.href.startsWith("#") ? item.href : `/${item.href}`}
        onClick={(e) => {
          handleAnchor(item.href)(e);
          onNavigate?.();
        }}
        className={className}
      >
        {item.label}
      </a>
    );
  };

  useEffect(() => {
    if (window.location.hash !== `#${BOOKING_SECTION_ID}`) return;
    const timer = window.setTimeout(() => scrollToBooking(), 150);
    return () => window.clearTimeout(timer);
  }, [scrollToBooking]);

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
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };

    const onResize = () => {
      if (window.matchMedia("(min-width: 1280px)").matches) closeMenu();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen, closeMenu]);

  const headerClass = useMemo(() => {
    const base =
      "fixed top-0 left-0 right-0 z-50 border-b border-[#E8E2D6] bg-[#F7F6F0] transition-shadow duration-500 [transition-timing-function:var(--ease-luxury)]";
    const shadow = scrolled ? "shadow-[0_8px_30px_rgba(0,0,0,0.06)]" : "shadow-none";
    return `${base} ${shadow}`;
  }, [scrolled]);

  return (
    <>
    <header className={headerClass}>
      <nav className="container-luxury relative flex h-[72px] items-center justify-between sm:h-[76px]">
        <button
          type="button"
          className={`${mobileOnlyActionClass} relative z-[51]`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon open={menuOpen} />
        </button>

        <Link
          href="/"
          className="focus-luxury pointer-events-none absolute left-1/2 z-[2] shrink-0 -translate-x-1/2 rounded-xl xl:pointer-events-auto xl:static xl:translate-x-0"
        >
          <Image
            src="/images/mayonlogo.PNG"
            alt="Mayon Aesthetic Centre"
            width={640}
            height={160}
            priority
            className="pointer-events-auto h-auto w-[min(248px,calc(100vw-7rem))] invert sm:w-[190px] md:w-[210px] xl:w-[240px]"
          />
        </Link>

        <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 xl:block">
          <ul className="flex items-center gap-4 2xl:gap-6">
            {navItems.map((item) => (
              <li key={item.href}>{renderNavLink(item, navLinkClass)}</li>
            ))}
          </ul>
        </div>

        <div className="relative z-[2] hidden shrink-0 items-center xl:flex">
          <a
            href="#booking"
            onClick={handleAnchor("#booking")}
            className="btn-luxury focus-luxury inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[color:var(--color-forest)] px-5 text-[color:var(--color-cream)] shadow-[0_10px_28px_rgba(45,74,62,0.22)] hover:bg-[#264033]"
            aria-label="Book a consultation"
          >
            <PhoneIcon />
            <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">Book Consultation</span>
          </a>
        </div>

        <a
          href={BOOKING_PAGE_HREF}
          onClick={handleBookingNavigate}
          className={`${mobileOnlyActionClass} relative z-[51] bg-[color:var(--color-forest)] text-[color:var(--color-cream)] hover:bg-[#264033]`}
          aria-label="Book and visit"
        >
          <PhoneIcon />
        </a>
      </nav>

      <div
        id="mobile-nav-menu"
        className={`absolute left-0 right-0 top-full z-[51] overflow-hidden border-b border-[#E8E2D6] bg-[#F7F6F0] shadow-[0_16px_40px_rgba(0,0,0,0.08)] transition-[max-height,opacity] duration-500 [transition-timing-function:var(--ease-luxury)] xl:hidden ${
          menuOpen
            ? "pointer-events-auto max-h-[calc(100dvh-72px)] opacity-100 sm:max-h-[calc(100dvh-76px)]"
            : "pointer-events-none max-h-0 opacity-0 border-b-0 shadow-none"
        }`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="container-luxury overflow-y-auto py-6">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                {renderNavLink(item, mobileNavLinkClass, closeMenu)}
              </li>
            ))}
          </ul>

          <a
            href={BOOKING_PAGE_HREF}
            onClick={handleBookingNavigate}
            className="btn-luxury focus-luxury mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[color:var(--color-forest)] px-5 text-[color:var(--color-cream)] shadow-[0_10px_28px_rgba(45,74,62,0.22)] hover:bg-[#264033]"
            aria-label="Book and visit"
          >
            <PhoneIcon />
            <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">Book Consultation</span>
          </a>

          <Link
            href="/privacy-policy"
            onClick={closeMenu}
            className="btn-luxury btn-luxury-outline focus-luxury mt-3 inline-flex h-11 w-full items-center justify-center px-5"
          >
            <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">Privacy Policy</span>
          </Link>
        </div>
      </div>
    </header>

    <button
      type="button"
      className={`fixed inset-x-0 bottom-0 top-[72px] z-[49] bg-[#2D2D2D]/40 backdrop-blur-[2px] transition-opacity duration-500 [transition-timing-function:var(--ease-luxury)] sm:top-[76px] xl:hidden ${
        menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-label="Close menu"
      tabIndex={menuOpen ? 0 : -1}
      onClick={closeMenu}
    />
    </>
  );
}
