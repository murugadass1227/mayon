"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { PhoneIcon } from "../ui/MayonLogo";
import { getLenis, scrollToTarget } from "@/lib/lenis";
import { PMU_PAGE_URL } from "@/lib/site-content";

type NavItem = { label: string; href: string };

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "PMU", href: PMU_PAGE_URL },
  { label: "Skin", href: "#skin" },
  { label: "Scalp & Hair", href: "#scalp" },
  { label: "Laser", href: "#laser" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "/contact" },
];

const navLinkClass =
  "focus-luxury whitespace-nowrap rounded-md px-1 py-1 font-body text-[11px] font-[500] uppercase tracking-[0.1em] text-[#5C5C5C] transition-colors duration-300 hover:text-[color:var(--color-charcoal)] 2xl:text-[12px] 2xl:tracking-[0.12em]";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  const handleAnchor =
    (href: string) =>
    (e: React.MouseEvent) => {
      if (!href.startsWith("#") || href.length < 2) return;

      const target = document.querySelector(href);
      if (!(target instanceof HTMLElement)) {
        window.location.href = `/${href}`;
        return;
      }

      e.preventDefault();
      window.requestAnimationFrame(() => scrollToTarget(target));
    };

  const renderNavLink = (item: NavItem, className: string) => {
    if (item.href.startsWith("http://") || item.href.startsWith("https://")) {
      return (
        <a href={item.href} className={className}>
          {item.label}
        </a>
      );
    }

    if (item.href.startsWith("/")) {
      return (
        <Link href={item.href} className={className}>
          {item.label}
        </Link>
      );
    }

    return (
      <a
        href={item.href.startsWith("#") ? item.href : `/${item.href}`}
        onClick={handleAnchor(item.href)}
        className={className}
      >
        {item.label}
      </a>
    );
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

  const headerClass = useMemo(() => {
    const base =
      "fixed top-0 left-0 right-0 z-50 border-b border-[#E8E2D6] bg-[#F7F6F0] transition-shadow duration-500 [transition-timing-function:var(--ease-luxury)]";
    const shadow = scrolled ? "shadow-[0_8px_30px_rgba(0,0,0,0.06)]" : "shadow-none";
    return `${base} ${shadow}`;
  }, [scrolled]);

  return (
    <header className={headerClass}>
      <nav className="container-luxury relative flex h-[72px] items-center justify-center sm:h-[76px] xl:justify-between">
        <Link href="/" className="focus-luxury relative z-[2] shrink-0 rounded-xl">
          <Image
            src="/images/mayonlogo.PNG"
            alt="Mayon Aesthetic Centre"
            width={640}
            height={160}
            priority
            className="h-auto w-[190px] invert sm:w-[210px] xl:w-[240px]"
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
      </nav>
    </header>
  );
}
