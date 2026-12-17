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

  const effectiveBrandButtons: NavigationItemRow[] =
    brandItems.length > 0
      ? brandItems
      : [
          {
            id: "fallback-elara",
            brand_key: "elara",
            placement: "header_brand",
            label: "MAYON ELARA",
            href: "/mayon-elara",
            open_in_new_tab: false,
            display_order: 1,
            is_published: true,
            created_at: "",
            updated_at: "",
          },
          {
            id: "fallback-academy",
            brand_key: "academy",
            placement: "header_brand",
            label: "MAP ACADEMY",
            href: "/map-academy",
            open_in_new_tab: false,
            display_order: 2,
            is_published: true,
            created_at: "",
            updated_at: "",
          },
        ];

  const isActiveHref = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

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
        ? "border-[#E6DCE8] bg-[#FCFBF8]/95 shadow-[0_8px_30px_rgba(58,6,66,0.08)] backdrop-blur-md"
        : "border-[#E6DCE8]/75 bg-[#FCFBF8]/92 backdrop-blur-sm"
      : activeBrand === "academy"
        ? scrolled
          ? "border-[#D2DFEE] bg-[#FFFFFF]/95 shadow-[0_8px_30px_rgba(11,60,122,0.08)] backdrop-blur-md"
          : "border-[#D2DFEE]/80 bg-[#FFFFFF]/92 backdrop-blur-sm"
        : scrolled
          ? "border-[#DDDCD5] bg-[#F8F5EF]/95 shadow-[0_8px_30px_rgba(24,56,45,0.08)] backdrop-blur-md"
          : "border-[#DDDCD5]/70 bg-[#F8F5EF]/90 backdrop-blur-sm";

  const logoDestination =
    activeBrand === "elara" ? "/mayon-elara" : activeBrand === "academy" ? "/map-academy" : "/";

  return (
    <>
      <header className={cn("fixed inset-x-0 top-0 z-50 border-b transition-all duration-300", headerThemeClass)}>
        <nav
          aria-label="Primary navigation"
          className="container-luxury relative flex h-[64px] items-center justify-between gap-2.5 sm:h-[78px] sm:gap-3"
        >
          {/* Mobile / Tablet Hamburger (shown up to 1279px so 768/820/1024 tablets have clean space) */}
          <button
            type="button"
            onClick={() => setOpenForPathname((prev) => (prev === pathname ? null : pathname))}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className={cn(
              "focus-luxury inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border bg-white/85 transition-colors hover:bg-white xl:hidden",
              activeBrand === "elara"
                ? "border-[#E6DCE8] text-[#3A0642]"
                : activeBrand === "academy"
                  ? "border-[#D2DFEE] text-[#0B3C7A]"
                  : "border-[#DDDCD5] text-[#234638]"
            )}
          >
            <AppIcon name={menuOpen ? "X" : "Menu"} className="h-5 w-5" />
          </button>

          {/* Brand Logo */}
          <Link
            href={logoDestination}
            className="focus-luxury flex min-w-0 shrink-0 items-center rounded-lg py-1"
            aria-label={`${activeSettings.clinic_name} — Home`}
          >
            <MayonLogo
              logoUrl={activeSettings.logo_url}
              alt={activeSettings.logo_alt || activeSettings.clinic_name}
              tone="forest"
              className={
                activeBrand === "mayon"
                  ? "w-[128px] sm:w-[152px] xl:w-[172px]"
                  : "max-w-[162px] sm:max-w-[196px]"
              }
            />
          </Link>

          {/* Desktop Navigation (1280px+) */}
          <ul className="hidden items-center gap-5 xl:flex">
            {navItems.map((item) => {
              const active = isActiveHref(item.href);
              const external = item.href.startsWith("http://") || item.href.startsWith("https://");

              return (
                <li key={item.id}>
                  {external ? (
                    <a
                      href={item.href}
                      target={item.open_in_new_tab ? "_blank" : undefined}
                      rel={item.open_in_new_tab ? "noopener noreferrer" : undefined}
                      className="underline-luxury focus-luxury inline-flex min-h-[44px] items-center px-1 font-body text-[11.5px] font-medium uppercase tracking-[0.13em] text-[#6B7069] transition-colors hover:text-[#234638]"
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
                        "underline-luxury focus-luxury inline-flex min-h-[44px] items-center px-1 font-body text-[11.5px] font-medium uppercase tracking-[0.13em] transition-colors whitespace-nowrap",
                        active ? "text-[#234638] font-semibold" : "text-[#6B7069] hover:text-[#234638]"
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Tablet (768px+) & Desktop Brand Wing Buttons + Call CTA */}
          <div className="hidden shrink-0 items-center gap-2 md:flex">
            {effectiveBrandButtons.map((btn) => {
              const isElaraBtn = btn.href === "/mayon-elara" || btn.brand_key === "elara";
              const isAcademyBtn = btn.href === "/map-academy" || btn.brand_key === "academy";
              const active = isActiveHref(btn.href);

              return (
                <Link
                  key={btn.id}
                  href={btn.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "focus-luxury inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3 py-1.5 font-body text-[10.5px] font-semibold uppercase tracking-[0.11em] transition-all whitespace-nowrap xl:px-3.5 xl:text-[11px]",
                    isElaraBtn &&
                      (active
                        ? "border-[#3A0642] bg-[#3A0642] text-[#FCFBF8] shadow-[0_6px_18px_rgba(58,6,66,0.28)]"
                        : "border-[#C59B38]/65 bg-[#3A0642]/5 text-[#3A0642] hover:border-[#3A0642] hover:bg-[#3A0642] hover:text-[#FCFBF8]"),
                    isAcademyBtn &&
                      (active
                        ? "border-[#0B3C7A] bg-[#0B3C7A] text-white shadow-[0_6px_18px_rgba(11,60,122,0.28)]"
                        : "border-[#0B3C7A]/45 bg-[#0B3C7A]/5 text-[#0B3C7A] hover:border-[#0B3C7A] hover:bg-[#0B3C7A] hover:text-white"),
                    !isElaraBtn &&
                      !isAcademyBtn &&
                      (active
                        ? "border-[#234638] bg-[#234638] text-white"
                        : "border-[#DDDCD5] bg-white text-[#234638] hover:border-[#234638]")
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      isElaraBtn
                        ? active
                          ? "bg-[#C59B38]"
                          : "bg-[#C59B38]"
                        : isAcademyBtn
                          ? active
                            ? "bg-white"
                            : "bg-[#0B3C7A]"
                          : "bg-[#C2A36B]"
                    )}
                    aria-hidden
                  />
                  <span>{btn.label}</span>
                </Link>
              );
            })}

            <a
              href={callHref}
              aria-label={`Call us at ${callDisplay}`}
              className={cn(
                "focus-luxury inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-sm transition-all whitespace-nowrap xl:px-4",
                activeBrand === "elara"
                  ? "bg-[#3A0642] hover:bg-[#240329]"
                  : activeBrand === "academy"
                    ? "bg-[#0B3C7A] hover:bg-[#062652]"
                    : "bg-[#234638] hover:bg-[#18382D]"
              )}
            >
              <AppIcon name="Phone" className="h-3.5 w-3.5" />
              <span>{activeSettings.header_cta_label || "Call Now"}</span>
            </a>
          </div>

          {/* Mobile Call Button (< 768px) */}
          <a
            href={callHref}
            aria-label={`Call us at ${callDisplay}`}
            className={cn(
              "focus-luxury inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-[0_8px_20px_rgba(24,56,45,0.22)] transition-colors md:hidden",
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
              className="fixed inset-x-0 bottom-0 top-[64px] z-[48] bg-[#18382D]/45 backdrop-blur-[2px] sm:top-[78px] xl:hidden"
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
                "fixed inset-x-0 top-[64px] z-[49] max-h-[calc(100dvh-64px)] overflow-y-auto border-b shadow-[0_24px_48px_rgba(24,56,45,0.16)] sm:top-[78px] sm:max-h-[calc(100dvh-78px)] xl:hidden",
                activeBrand === "elara"
                  ? "border-[#E6DCE8] bg-[#FCFBF8]"
                  : activeBrand === "academy"
                    ? "border-[#D2DFEE] bg-[#F7FAFE]"
                    : "border-[#DDDCD5] bg-[#F8F5EF]"
              )}
            >
              <div className="container-luxury py-6 safe-bottom">
                {/* Brand Wing Buttons in Mobile Drawer */}
                <div className="mb-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {effectiveBrandButtons.map((btn) => {
                    const isElaraBtn = btn.href === "/mayon-elara" || btn.brand_key === "elara";
                    const isAcademyBtn = btn.href === "/map-academy" || btn.brand_key === "academy";
                    const active = isActiveHref(btn.href);

                    return (
                      <Link
                        key={btn.id}
                        href={btn.href}
                        onClick={closeMenu}
                        className={cn(
                          "focus-luxury flex min-h-[48px] items-center justify-between rounded-xl border px-4 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.14em] transition-all",
                          isElaraBtn
                            ? active
                              ? "border-[#3A0642] bg-[#3A0642] text-[#FCFBF8]"
                              : "border-[#C59B38]/60 bg-[#3A0642]/5 text-[#3A0642]"
                            : isAcademyBtn
                              ? active
                                ? "border-[#0B3C7A] bg-[#0B3C7A] text-white"
                                : "border-[#0B3C7A]/40 bg-[#0B3C7A]/5 text-[#0B3C7A]"
                              : "border-[#DDDCD5] bg-white text-[#234638]"
                        )}
                      >
                        <span>{btn.label}</span>
                        <AppIcon name="ArrowRight" className="h-4 w-4" />
                      </Link>
                    );
                  })}
                </div>

                <ul className="divide-y divide-[#DDDCD5]">
                  {navItems.map((item) => {
                    const active = isActiveHref(item.href);
                    return (
                      <li key={item.id}>
                        <Link
                          href={item.href}
                          onClick={() => handleNavClick(item.href)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "focus-luxury flex min-h-[48px] items-center justify-between py-3 font-body text-[14px] font-medium uppercase tracking-[0.14em] transition-colors",
                            active ? "text-[#234638] font-semibold" : "text-[#262724] hover:text-[#234638]"
                          )}
                        >
                          <span>{item.label}</span>
                          <AppIcon name="ArrowRight" className="h-4 w-4 text-[#C2A36B]" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={callHref}
                    onClick={closeMenu}
                    className="btn-luxury btn-luxury-primary focus-luxury w-full"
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
