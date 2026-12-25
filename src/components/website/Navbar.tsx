"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AppIcon } from "@/components/icons/IconRegistry";
import { MayonLogo } from "./MayonLogo";
import { LUXURY_EASE } from "@/components/animations";
import { getBrandFromPathname } from "@/config/brands";
import type { BrandKey, NavigationItemRow, SiteSettingsRow } from "@/types/database";
import { cn } from "@/lib/utils/cn";

type BrandBox = {
  brandKey: BrandKey;
  label: string;
  href: string;
  baseClass: string;
  activeRingClass: string;
  dotClass: string;
};

const BRAND_SWITCH_BOXES: BrandBox[] = [
  {
    brandKey: "mayon",
    label: "Mayon Aesthetic Centre",
    href: "/",
    baseClass:
      "border-[#234638] bg-[#234638] text-[#F8F5EF] hover:bg-[#18382D] shadow-[0_6px_16px_rgba(24,56,45,0.22)]",
    activeRingClass: "ring-2 ring-[#C2A36B] ring-offset-2 ring-offset-[#F8F5EF]",
    dotClass: "bg-[#C2A36B]",
  },
  {
    brandKey: "elara",
    label: "MayonElara",
    href: "/mayon-elara",
    baseClass:
      "border-[#3A0642] bg-[#3A0642] text-[#FCFBF8] hover:bg-[#240329] shadow-[0_6px_16px_rgba(58,6,66,0.24)]",
    activeRingClass: "ring-2 ring-[#C59B38] ring-offset-2 ring-offset-[#FCFBF8]",
    dotClass: "bg-[#C59B38]",
  },
  {
    brandKey: "academy",
    label: "MAP Academy",
    href: "/map-academy",
    baseClass:
      "border-[#0B3C7A] bg-[#0B3C7A] text-white hover:bg-[#062652] shadow-[0_6px_16px_rgba(11,60,122,0.24)]",
    activeRingClass: "ring-2 ring-[#93C5FD] ring-offset-2 ring-offset-white",
    dotClass: "bg-[#93C5FD]",
  },
];

export function Navbar({
  settings,
  settingsByBrand,
  navItems,
  brandItems = [],
}: {
  settings: SiteSettingsRow;
  settingsByBrand?: Record<BrandKey, SiteSettingsRow>;
  navItems: NavigationItemRow[];
  brandItems?: NavigationItemRow[];
}) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [openForPathname, setOpenForPathname] = useState<string | null>(null);
  const menuOpen = openForPathname === pathname;

  const activeBrand = getBrandFromPathname(pathname);
  const activeSettings = settingsByBrand?.[activeBrand] ?? settings;

  const callPhone =
    activeSettings.header_cta_phone || activeSettings.ivr_phone || activeSettings.phone;
  const callHref = `tel:${callPhone}`;
  const callDisplay = activeSettings.ivr_phone_display || activeSettings.phone_display;

  const closeMenu = useCallback(() => setOpenForPathname(null), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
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
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen, closeMenu]);

  // Filter out "Home" because Mayon Aesthetic Centre is now a dedicated always-dark green box
  const filteredNavItems = navItems.filter((item) => {
    const lower = item.label.trim().toLowerCase();
    return item.href !== "/" && lower !== "home";
  });

  // Allow CMS overrides for brand button labels while preserving all 3 separate always-dark boxes
  const cmsElaraLabel = brandItems.find(
    (b) => b.brand_key === "elara" || b.href === "/mayon-elara"
  )?.label;
  const cmsAcademyLabel = brandItems.find(
    (b) => b.brand_key === "academy" || b.href === "/map-academy"
  )?.label;

  const resolvedBrandBoxes: BrandBox[] = BRAND_SWITCH_BOXES.map((box) => {
    if (box.brandKey === "elara" && cmsElaraLabel) return { ...box, label: cmsElaraLabel };
    if (box.brandKey === "academy" && cmsAcademyLabel) return { ...box, label: cmsAcademyLabel };
    return box;
  });

  const isActiveHref = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isBrandActive = (brandKey: BrandKey) => activeBrand === brandKey;

  const handleNavClick = (href: string) => {
    closeMenu();
    if (href.startsWith("/#") && pathname === "/") {
      const id = href.slice(2);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      }
    }
  };

  const headerThemeClass =
    activeBrand === "elara"
      ? scrolled
        ? "border-[#D8C5DC] bg-[#FCFBF8]/96 shadow-[0_8px_30px_rgba(58,6,66,0.1)] backdrop-blur-md"
        : "border-[#E6DCE8]/85 bg-[#FCFBF8]/94 backdrop-blur-sm"
      : activeBrand === "academy"
        ? scrolled
          ? "border-[#C4D6EC] bg-[#FFFFFF]/96 shadow-[0_8px_30px_rgba(11,60,122,0.1)] backdrop-blur-md"
          : "border-[#D2DFEE]/85 bg-[#FFFFFF]/94 backdrop-blur-sm"
        : scrolled
          ? "border-[#D3D1C8] bg-[#F8F5EF]/96 shadow-[0_8px_30px_rgba(24,56,45,0.1)] backdrop-blur-md"
          : "border-[#DDDCD5]/80 bg-[#F8F5EF]/94 backdrop-blur-sm";

  const navLinkTone =
    activeBrand === "elara"
      ? {
          idle: "text-[#5B4F5E] hover:text-[#3A0642]",
          active: "text-[#3A0642] font-semibold",
          drawerText: "text-[#221A24] hover:text-[#3A0642]",
          drawerDivider: "divide-[#E6DCE8]",
          drawerArrow: "text-[#C59B38]",
        }
      : activeBrand === "academy"
        ? {
            idle: "text-[#3B4C66] hover:text-[#0B3C7A]",
            active: "text-[#0B3C7A] font-semibold",
            drawerText: "text-[#101E33] hover:text-[#0B3C7A]",
            drawerDivider: "divide-[#D2DFEE]",
            drawerArrow: "text-[#2563A8]",
          }
        : {
            idle: "text-[#6B7069] hover:text-[#234638]",
            active: "text-[#234638] font-semibold",
            drawerText: "text-[#262724] hover:text-[#234638]",
            drawerDivider: "divide-[#DDDCD5]",
            drawerArrow: "text-[#C2A36B]",
          };

  const logoDestination =
    activeBrand === "elara" ? "/mayon-elara" : activeBrand === "academy" ? "/map-academy" : "/";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
          headerThemeClass
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="relative mx-auto flex h-[60px] w-full max-w-[1440px] items-center justify-between gap-2 px-2.5 sm:h-[78px] sm:gap-3 sm:px-5 xl:px-7"
        >
          {/* Left cluster: Hamburger (mobile/tablet) + Brand Logo (dead-center on mobile/tablet, left-aligned on lg+) */}
          <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setOpenForPathname((prev) => (prev === pathname ? null : pathname))}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className={cn(
                "focus-luxury inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-white/90 transition-colors hover:bg-white sm:h-11 sm:w-11 xl:hidden",
                activeBrand === "elara"
                  ? "border-[#D8C5DC] text-[#3A0642]"
                  : activeBrand === "academy"
                    ? "border-[#C4D6EC] text-[#0B3C7A]"
                    : "border-[#DDDCD5] text-[#234638]"
              )}
            >
              <AppIcon name={menuOpen ? "X" : "Menu"} className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
            </button>

            <Link
              href={logoDestination}
              className={cn(
                "focus-luxury absolute left-1/2 top-1/2 flex shrink-0 -translate-x-1/2 -translate-y-1/2 items-center rounded-lg lg:static lg:translate-x-0 lg:translate-y-0",
                activeBrand === "mayon" ? "h-[58px] overflow-hidden sm:h-[74px]" : "py-0.5 sm:py-1"
              )}
              aria-label={`${activeSettings.clinic_name} — Home`}
            >
              <MayonLogo
                logoUrl={activeSettings.logo_url}
                alt={activeSettings.logo_alt || activeSettings.clinic_name}
                tone="forest"
                className={
                  activeBrand === "mayon"
                    ? "w-[min(246px,calc(100vw-108px))] translate-y-[2px] sm:w-[248px] xl:w-[236px] 2xl:w-[268px]"
                    : "w-[min(234px,calc(100vw-108px))] sm:w-[248px] xl:w-[232px] 2xl:w-[264px]"
                }
              />
            </Link>
          </div>

          {/* Center cluster: Desktop Navigation Links (1280px+) */}
          <ul className="hidden shrink-0 items-center gap-3.5 2xl:gap-6 xl:flex">
            {filteredNavItems.map((item) => {
              const active = isActiveHref(item.href);
              const external = item.href.startsWith("http://") || item.href.startsWith("https://");

              return (
                <li key={item.id}>
                  {external ? (
                    <a
                      href={item.href}
                      target={item.open_in_new_tab ? "_blank" : undefined}
                      rel={item.open_in_new_tab ? "noopener noreferrer" : undefined}
                      className={cn(
                        "underline-luxury focus-luxury inline-flex min-h-[44px] items-center px-1 font-body text-[11.5px] font-medium uppercase tracking-[0.12em] transition-colors whitespace-nowrap",
                        navLinkTone.idle
                      )}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      data-active={active ? "true" : "false"}
                      onClick={() => handleNavClick(item.href)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "underline-luxury focus-luxury inline-flex min-h-[44px] items-center px-1 font-body text-[11.5px] font-medium uppercase tracking-[0.12em] transition-colors whitespace-nowrap",
                        active ? navLinkTone.active : navLinkTone.idle
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right cluster: 3 ALWAYS-DARK Colored Brand Boxes + Call CTA */}
          <div className="hidden shrink-0 items-center gap-1.5 2xl:gap-2 lg:flex">
            {resolvedBrandBoxes.map((box) => {
              const active = isBrandActive(box.brandKey);
              return (
                <Link
                  key={box.brandKey}
                  href={box.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "focus-luxury inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-body text-[9.5px] font-semibold uppercase tracking-[0.07em] transition-all whitespace-nowrap xl:px-3 xl:text-[10px] 2xl:px-3.5 2xl:text-[10.5px]",
                    box.baseClass,
                    active ? box.activeRingClass : "opacity-95 hover:opacity-100"
                  )}
                >
                  <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", box.dotClass)} aria-hidden />
                  <span>{box.label}</span>
                </Link>
              );
            })}

            <a
              href={callHref}
              aria-label={`Call us at ${callDisplay}`}
              className={cn(
                "focus-luxury inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full border bg-white px-3.5 py-1.5 font-body text-[10.5px] font-semibold uppercase tracking-[0.11em] shadow-xs transition-all whitespace-nowrap",
                activeBrand === "elara"
                  ? "border-[#3A0642] text-[#3A0642] hover:bg-[#3A0642] hover:text-white"
                  : activeBrand === "academy"
                    ? "border-[#0B3C7A] text-[#0B3C7A] hover:bg-[#0B3C7A] hover:text-white"
                    : "border-[#234638] text-[#234638] hover:bg-[#234638] hover:text-white"
              )}
            >
              <AppIcon name="Phone" className="h-3.5 w-3.5" />
              <span>{activeSettings.header_cta_label || "Call Now"}</span>
            </a>
          </div>

          {/* Mobile / Small-Tablet Call Button (< 1024px) */}
          <a
            href={callHref}
            aria-label={`Call us at ${callDisplay}`}
            className={cn(
              "focus-luxury inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-[0_6px_16px_rgba(24,56,45,0.22)] transition-colors sm:h-11 sm:w-11 lg:hidden",
              activeBrand === "elara"
                ? "bg-[#3A0642] hover:bg-[#240329]"
                : activeBrand === "academy"
                  ? "bg-[#0B3C7A] hover:bg-[#062652]"
                  : "bg-[#234638] hover:bg-[#18382D]"
            )}
          >
            <AppIcon name="Phone" className="h-4 w-4" />
          </a>
        </nav>
      </header>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.25 }}
              className="fixed inset-x-0 bottom-0 top-[60px] z-[48] bg-black/45 backdrop-blur-[2px] sm:top-[78px] xl:hidden"
            />
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.3, ease: LUXURY_EASE }}
              className={cn(
                "fixed inset-x-0 top-[60px] z-[49] max-h-[calc(100dvh-60px)] overflow-y-auto border-b shadow-[0_24px_48px_rgba(0,0,0,0.18)] sm:top-[78px] sm:max-h-[calc(100dvh-78px)] xl:hidden",
                activeBrand === "elara"
                  ? "border-[#E6DCE8] bg-[#FCFBF8]"
                  : activeBrand === "academy"
                    ? "border-[#D2DFEE] bg-[#F7FAFE]"
                    : "border-[#DDDCD5] bg-[#F8F5EF]"
              )}
            >
              <div className="container-luxury py-4 safe-bottom sm:py-6">
                {/* All 3 Separate ALWAYS-DARK Colored Brand Boxes */}
                <p className="mb-2 font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#6B7069] sm:mb-2.5 sm:text-[10px]">
                  Our Three Worlds
                </p>
                <div className="mb-4 grid grid-cols-1 gap-2 sm:mb-6 sm:grid-cols-3 sm:gap-2.5">
                  {resolvedBrandBoxes.map((box) => {
                    const active = isBrandActive(box.brandKey);
                    return (
                      <Link
                        key={box.brandKey}
                        href={box.href}
                        onClick={closeMenu}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "focus-luxury flex min-h-[42px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2 font-body text-[10.5px] font-semibold uppercase tracking-[0.1em] transition-all sm:min-h-[48px] sm:px-4 sm:py-3 sm:text-[11.5px]",
                          box.baseClass,
                          active ? "ring-2 ring-[#C59B38] ring-offset-1" : ""
                        )}
                      >
                        <span className="flex items-center gap-2">
                          <span className={cn("h-2 w-2 shrink-0 rounded-full", box.dotClass)} aria-hidden />
                          <span>{box.label}</span>
                        </span>
                        <AppIcon name="ArrowRight" className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                      </Link>
                    );
                  })}
                </div>

                <ul className={cn("divide-y", navLinkTone.drawerDivider)}>
                  {filteredNavItems.map((item) => {
                    const active = isActiveHref(item.href);
                    return (
                      <li key={item.id}>
                        <Link
                          href={item.href}
                          onClick={() => handleNavClick(item.href)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "focus-luxury flex min-h-[42px] items-center justify-between py-2.5 font-body text-[12.5px] font-medium uppercase tracking-[0.13em] transition-colors sm:min-h-[48px] sm:py-3 sm:text-[14px]",
                            active ? navLinkTone.active : navLinkTone.drawerText
                          )}
                        >
                          <span>{item.label}</span>
                          <AppIcon name="ArrowRight" className={cn("h-3.5 w-3.5 sm:h-4 sm:w-4", navLinkTone.drawerArrow)} />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-4 flex flex-col gap-2.5 sm:mt-6 sm:gap-3">
                  <a
                    href={callHref}
                    onClick={closeMenu}
                    className={cn(
                      "focus-luxury inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-sm sm:min-h-[48px] sm:px-6 sm:py-3 sm:text-[12px]",
                      activeBrand === "elara"
                        ? "bg-[#3A0642] hover:bg-[#240329]"
                        : activeBrand === "academy"
                          ? "bg-[#0B3C7A] hover:bg-[#062652]"
                          : "bg-[#234638] hover:bg-[#18382D]"
                    )}
                    aria-label={`Call us at ${callDisplay}`}
                  >
                    <AppIcon name="Phone" className="h-4 w-4" />
                    <span>
                      {activeSettings.header_cta_label || "Call Now"} · {callDisplay}
                    </span>
                  </a>
                  <Link
                    href="/privacy-policy"
                    onClick={closeMenu}
                    className="btn-luxury btn-luxury-outline focus-luxury w-full"
                  >
                    <span>Privacy Policy</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
