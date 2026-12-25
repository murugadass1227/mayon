"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition, type ReactNode } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { logoutAdminAction, switchAdminBrandAction } from "@/actions/auth";
import { AppIcon } from "@/components/icons/IconRegistry";
import { BrandSquareCrest, MayonLogo } from "@/components/website/MayonLogo";
import { AdminStatusBadge } from "@/components/badges/ClinicBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { BRAND_WORKSPACES } from "@/config/brands";
import type { BrandKey, ProfileRow } from "@/types/database";
import { cn } from "@/lib/utils/cn";

type NavEntry = {
  label: string;
  href: string;
  icon: string;
  children?: { label: string; href: string }[];
};

function buildSidebarNav(brand: BrandKey): NavEntry[] {
  if (brand === "elara") {
    return [
      { label: "Dashboard", href: "/admin", icon: "LayoutDashboard" },
      {
        label: "Website Management",
        href: "/admin/content/mayon-elara",
        icon: "Globe",
        children: [
          { label: "Header & Branding", href: "/admin/content/header" },
          { label: "MayonElara Page", href: "/admin/content/mayon-elara" },
          { label: "Footer & Socials", href: "/admin/content/footer" },
        ],
      },
      {
        label: "Elara Services",
        href: "/admin/services",
        icon: "Gem",
        children: [
          { label: "Categories", href: "/admin/services?tab=categories" },
          { label: "Subcategories", href: "/admin/services?tab=subcategories" },
          { label: "Procedures & Protocols", href: "/admin/services" },
        ],
      },
      { label: "Testimonials", href: "/admin/testimonials", icon: "HeartPulse" },
      { label: "FAQ Management", href: "/admin/faqs", icon: "MessageCircle" },
      { label: "Booking Enquiries", href: "/admin/appointments", icon: "CalendarDays" },
      { label: "Image Manager", href: "/admin/images", icon: "Sparkles" },
      { label: "Media Library", href: "/admin/media", icon: "Image" },
      { label: "SEO Management", href: "/admin/seo", icon: "Search" },
      { label: "Elara Settings", href: "/admin/settings", icon: "Settings" },
    ];
  }

  if (brand === "academy") {
    return [
      { label: "Dashboard", href: "/admin", icon: "LayoutDashboard" },
      {
        label: "Website Management",
        href: "/admin/content/map-academy",
        icon: "Globe",
        children: [
          { label: "Header & Branding", href: "/admin/content/header" },
          { label: "MAP Academy Page", href: "/admin/content/map-academy" },
          { label: "Student Journey", href: "/admin/map-academy/story" },
          { label: "Footer & Contacts", href: "/admin/content/footer" },
        ],
      },
      {
        label: "Academic Programmes",
        href: "/admin/services",
        icon: "GraduationCap",
        children: [
          { label: "Programme Categories", href: "/admin/services?tab=categories" },
          { label: "Tracks", href: "/admin/services?tab=subcategories" },
          { label: "Fellowships & Workshops", href: "/admin/services" },
        ],
      },
      { label: "Student Reviews", href: "/admin/testimonials", icon: "HeartPulse" },
      { label: "Admissions FAQs", href: "/admin/faqs", icon: "MessageCircle" },
      { label: "Admissions & Brochures", href: "/admin/appointments", icon: "CalendarDays" },
      { label: "Image Manager", href: "/admin/images", icon: "Sparkles" },
      { label: "Media & Brochures", href: "/admin/media", icon: "Image" },
      { label: "SEO Management", href: "/admin/seo", icon: "Search" },
      { label: "Academy Settings", href: "/admin/settings", icon: "Settings" },
    ];
  }

  return [
    { label: "Dashboard", href: "/admin", icon: "LayoutDashboard" },
    {
      label: "Website Management",
      href: "/admin/content/home",
      icon: "Globe",
      children: [
        { label: "Header & Navigation", href: "/admin/content/header" },
        { label: "Home Page", href: "/admin/content/home" },
        { label: "About Page", href: "/admin/content/about" },
        { label: "Contact Page", href: "/admin/content/contact" },
        { label: "Footer", href: "/admin/content/footer" },
        { label: "Privacy Policy", href: "/admin/content/privacy-policy" },
      ],
    },
    {
      label: "Treatments",
      href: "/admin/services",
      icon: "Stethoscope",
      children: [
        { label: "Categories", href: "/admin/services?tab=categories" },
        { label: "Subcategories", href: "/admin/services?tab=subcategories" },
        { label: "Services", href: "/admin/services" },
      ],
    },
    {
      label: "PMU Management",
      href: "/admin/pmu",
      icon: "Award",
      children: [
        { label: "Cosmetic PMU", href: "/admin/pmu?tab=cosmetic" },
        { label: "Paramedical PMU", href: "/admin/pmu?tab=paramedical" },
        { label: "Aftercare", href: "/admin/pmu?tab=aftercare" },
      ],
    },
    { label: "Inside Mayon Videos", href: "/admin/videos", icon: "Video" },
    { label: "Testimonials", href: "/admin/testimonials", icon: "HeartPulse" },
    { label: "Blog Content", href: "/admin/blogs", icon: "FileText" },
    { label: "FAQ Management", href: "/admin/faqs", icon: "MessageCircle" },
    { label: "Appointment Enquiries", href: "/admin/appointments", icon: "CalendarDays" },
    { label: "Image Manager", href: "/admin/images", icon: "Sparkles" },
    { label: "Media Library", href: "/admin/media", icon: "Image" },
    { label: "SEO Management", href: "/admin/seo", icon: "Search" },
    { label: "Website Settings", href: "/admin/settings", icon: "Settings" },
  ];
}

function getBreadcrumbs(pathname: string): { label: string; href?: string }[] {
  const parts = pathname.split("/").filter(Boolean);
  const crumbs: { label: string; href?: string }[] = [{ label: "Admin", href: "/admin" }];
  if (parts.length <= 1) return crumbs;

  const map: Record<string, string> = {
    content: "Website Management",
    header: "Header & Navigation",
    home: "Home Page",
    about: "About Page",
    contact: "Contact Page",
    footer: "Footer",
    "privacy-policy": "Privacy Policy",
    "mayon-elara": "MayonElara Page",
    "map-academy": "MAP Academy Page",
    story: "Student Journey",
    services: "Services & Programmes",
    pmu: "PMU Management",
    videos: "Inside Mayon Videos",
    testimonials: "Testimonials",
    blogs: "Blog Content",
    faqs: "FAQ Management",
    appointments: "Enquiries & Admissions",
    images: "Image Manager",
    media: "Media Library",
    seo: "SEO Management",
    settings: "Website Settings",
  };

  let acc = "";
  for (let i = 1; i < parts.length; i += 1) {
    const seg = parts[i]!;
    acc += `/${seg}`;
    crumbs.push({
      label: map[seg] ?? seg,
      href: acc === "/map-academy" ? "/admin/content/map-academy" : i < parts.length - 1 ? `/admin${acc}` : undefined,
    });
  }
  return crumbs;
}

export function AdminShell({
  profile,
  clinicName,
  logoUrl,
  activeBrand,
  children,
}: {
  profile: ProfileRow;
  clinicName: string;
  logoUrl: string;
  activeBrand: BrandKey;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [isLoggingOut, startLogout] = useTransition();
  const [isSwitchingBrand, startBrandSwitch] = useTransition();
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    "Website Management": true,
    Treatments: true,
    "Elara Services": true,
    "Academic Programmes": true,
    "PMU Management": true,
  });

  const brandMeta = BRAND_WORKSPACES[activeBrand];
  const sidebarNav = buildSidebarNav(activeBrand);

  const toggleGroup = (label: string) =>
    setExpandedGroups((prev) => ({ ...prev, [label]: !prev[label] }));

  const handleSelectBrand = (nextBrand: BrandKey) => {
    setMobileOpen(false);
    startBrandSwitch(async () => {
      await switchAdminBrandAction(nextBrand);

      if (pathname.startsWith("/admin/content/")) {
        const slug = pathname.split("/")[3] ?? "";
        if (slug !== "header" && slug !== "footer") {
          const defaultContentTarget =
            nextBrand === "elara"
              ? "/admin/content/mayon-elara"
              : nextBrand === "academy"
                ? "/admin/content/map-academy"
                : "/admin/content/home";
          router.push(defaultContentTarget);
          router.refresh();
          return;
        }
      }

      if (
        nextBrand !== "mayon" &&
        (pathname === "/admin/pmu" || pathname === "/admin/videos" || pathname === "/admin/blogs")
      ) {
        router.push("/admin");
        router.refresh();
        return;
      }

      router.refresh();
    });
  };

  const breadcrumbs = getBreadcrumbs(pathname);
  const currentTitle = breadcrumbs[breadcrumbs.length - 1]?.label ?? "Dashboard";

  const sidebarBgClass =
    activeBrand === "elara"
      ? "bg-[#240329]"
      : activeBrand === "academy"
        ? "bg-[#062652]"
        : "bg-[#18382D]";

  const renderSidebarContent = (isMobile = false) => (
    <div className={cn("flex h-full flex-col text-[#F8F5EF] transition-colors duration-300", sidebarBgClass)}>
      {/* Top Brand Logo + Collapse */}
      <div className="flex h-[68px] items-center justify-between border-b border-white/10 px-4">
        <Link
          href="/admin"
          onClick={() => isMobile && setMobileOpen(false)}
          className="focus-luxury flex items-center gap-2.5 overflow-hidden rounded-lg"
        >
          {!sidebarCollapsed || isMobile ? (
            <MayonLogo logoUrl={logoUrl} alt={clinicName} tone="ivory" className="w-[156px]" />
          ) : (
            <span className="font-logo text-lg font-bold text-[#C2A36B]">
              {activeBrand === "elara" ? "E" : activeBrand === "academy" ? "A" : "M"}
            </span>
          )}
        </Link>
        {isMobile ? (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="focus-luxury inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#E1E8DF] hover:bg-white/10"
          >
            <AppIcon name="X" className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="focus-luxury hidden h-9 w-9 items-center justify-center rounded-lg text-[#E1E8DF] hover:bg-white/10 lg:inline-flex"
          >
            <AppIcon
              name={sidebarCollapsed ? "ChevronRight" : "ChevronLeft"}
              className="h-4 w-4"
            />
          </button>
        )}
      </div>

      {/* Sidebar Header Workspace Selector — always-dark 3-brand color boxes */}
      <div className="space-y-2 border-b border-white/10 px-3 py-3">
        {!sidebarCollapsed || isMobile ? (
          <div className="space-y-1.5" role="group" aria-label="Switch brand workspace">
            <p className="px-1 font-body text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/60">
              Brand Workspaces
            </p>
            {(["mayon", "elara", "academy"] as BrandKey[]).map((key) => {
              const item = BRAND_WORKSPACES[key];
              const isSelected = key === activeBrand;
              const solidBg =
                key === "elara" ? "#3A0642" : key === "academy" ? "#0B3C7A" : "#234638";
              const accentRing =
                key === "elara" ? "#C59B38" : key === "academy" ? "#93C5FD" : "#C2A36B";
              return (
                <button
                  key={key}
                  type="button"
                  disabled={isSwitchingBrand}
                  onClick={() => handleSelectBrand(key)}
                  data-testid={`admin-brand-pill-${key}`}
                  data-active={isSelected}
                  style={{
                    backgroundColor: solidBg,
                    borderColor: isSelected ? accentRing : "rgba(255,255,255,0.22)",
                  }}
                  className={cn(
                    "focus-luxury flex w-full items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left text-white transition-all hover:brightness-110",
                    isSelected ? "shadow-md ring-1 ring-white/25" : "opacity-90 hover:opacity-100"
                  )}
                >
                  <BrandSquareCrest
                    brandKey={key}
                    logoUrl={item.logoUrl}
                    alt={item.label}
                    className="h-8 w-8 rounded-lg border-white/25 bg-[#F8F5EF]"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-body text-[11.5px] font-semibold leading-tight text-white">
                      {item.label}
                    </span>
                    <span className="block truncate font-body text-[9.5px] text-white/75">
                      {item.subtitle}
                    </span>
                  </span>
                  {isSelected ? (
                    <AppIcon name="Check" className="h-3.5 w-3.5 shrink-0 text-white" />
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button
              type="button"
              disabled={isSwitchingBrand}
              aria-label="Switch active brand workspace"
              data-testid="admin-brand-switcher"
              className={cn(
                "focus-luxury w-full items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/10 p-2 text-left transition-colors hover:bg-white/15",
                sidebarCollapsed && !isMobile ? "flex justify-center" : "hidden"
              )}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <BrandSquareCrest
                  brandKey={activeBrand}
                  logoUrl={brandMeta.logoUrl}
                  alt={brandMeta.label}
                  className="h-8 w-8 rounded-lg border-white/25 bg-[#F8F5EF]"
                />
              </span>
            </button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Portal>
            <DropdownMenu.Content
              align="start"
              sideOffset={6}
              className="z-[90] w-68 rounded-2xl border border-[#DDDCD5] bg-white p-1.5 text-[#262724] shadow-2xl"
            >
              <div className="px-2.5 py-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B7069]">
                Select Brand Workspace
              </div>
              {(["mayon", "elara", "academy"] as BrandKey[]).map((key) => {
                const item = BRAND_WORKSPACES[key];
                const isSelected = key === activeBrand;
                const solidBg =
                  key === "elara" ? "#3A0642" : key === "academy" ? "#0B3C7A" : "#234638";
                return (
                  <DropdownMenu.Item
                    key={key}
                    onSelect={() => handleSelectBrand(key)}
                    style={{ backgroundColor: solidBg }}
                    className="mb-1 flex cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-white outline-none transition-all hover:brightness-110 last:mb-0"
                  >
                    <BrandSquareCrest
                      brandKey={key}
                      logoUrl={item.logoUrl}
                      alt={item.label}
                      className="h-8 w-8 rounded-lg border-white/25 bg-[#F8F5EF]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-body text-[12.5px] font-semibold text-white">
                        {item.label}
                      </p>
                      <p className="truncate font-body text-[10px] text-white/75">
                        {item.subtitle}
                      </p>
                    </div>
                    {isSelected ? (
                      <AppIcon name="Check" className="h-4 w-4 shrink-0 text-white" />
                    ) : null}
                  </DropdownMenu.Item>
                );
              })}
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>

      {/* Navigation Links */}
      <nav aria-label="Admin sidebar" className="no-scrollbar flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {sidebarNav.map((entry) => {
          const isGroupActive =
            pathname === entry.href ||
            (entry.children?.some((c) => pathname === c.href.split("?")[0]) ?? false);
          const isOpen = expandedGroups[entry.label] ?? false;

          if (entry.children && (!sidebarCollapsed || isMobile)) {
            return (
              <div key={entry.label} className="space-y-1">
                <button
                  type="button"
                  onClick={() => toggleGroup(entry.label)}
                  className={cn(
                    "focus-luxury flex min-h-[42px] w-full items-center justify-between rounded-xl px-3 py-2 font-body text-[13px] font-medium transition-colors",
                    isGroupActive
                      ? "bg-white/15 text-white"
                      : "text-[#E1E8DF]/85 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <AppIcon name={entry.icon} className="h-4 w-4 text-[#C2A36B]" />
                    <span>{entry.label}</span>
                  </span>
                  <AppIcon
                    name="ChevronDown"
                    className={cn("h-3.5 w-3.5 transition-transform", isOpen && "rotate-180")}
                  />
                </button>

                {isOpen ? (
                  <ul className="ml-4 space-y-0.5 border-l border-white/15 pl-3">
                    {entry.children.map((child) => {
                      const baseHref = child.href.split("?")[0]!;
                      const active = pathname === baseHref && !child.href.includes("?");
                      return (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            onClick={() => isMobile && setMobileOpen(false)}
                            className={cn(
                              "focus-luxury flex min-h-[36px] items-center rounded-lg px-2.5 py-1.5 font-body text-[12.5px] transition-colors",
                              active
                                ? "bg-[#C2A36B]/20 font-semibold text-[#C2A36B]"
                                : "text-[#E1E8DF]/80 hover:bg-white/5 hover:text-white"
                            )}
                          >
                            {child.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </div>
            );
          }

          const active = pathname === entry.href;
          return (
            <Link
              key={entry.label}
              href={entry.href}
              onClick={() => isMobile && setMobileOpen(false)}
              title={sidebarCollapsed && !isMobile ? entry.label : undefined}
              className={cn(
                "focus-luxury flex min-h-[42px] items-center gap-2.5 rounded-xl px-3 py-2 font-body text-[13px] font-medium transition-colors",
                active
                  ? "bg-[#C2A36B] font-semibold text-[#18382D]"
                  : "text-[#E1E8DF]/88 hover:bg-white/10 hover:text-white"
              )}
            >
              <AppIcon
                name={entry.icon}
                className={cn("h-4 w-4 shrink-0", active ? "text-[#18382D]" : "text-[#C2A36B]")}
              />
              {!sidebarCollapsed || isMobile ? <span className="truncate">{entry.label}</span> : null}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-3">
        <button
          type="button"
          onClick={() => {
            if (isMobile) setMobileOpen(false);
            setLogoutConfirmOpen(true);
          }}
          className="focus-luxury flex min-h-[42px] w-full items-center gap-2.5 rounded-xl px-3 py-2 font-body text-[13px] font-medium text-[#E1E8DF] transition-colors hover:bg-rose-500/20 hover:text-white"
        >
          <AppIcon name="LogOut" className="h-4 w-4 text-[#C2A36B]" />
          {!sidebarCollapsed || isMobile ? <span>Logout</span> : null}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F8F5EF] text-[#262724]">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 transition-all duration-300 lg:block",
          sidebarCollapsed ? "w-[74px]" : "w-[272px]"
        )}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-[75] flex lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-[#18382D]/50 backdrop-blur-xs"
          />
          <aside className="relative z-[76] h-full w-[min(86vw,284px)] shadow-2xl">
            {renderSidebarContent(true)}
          </aside>
        </div>
      ) : null}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-[60px] items-center justify-between gap-2.5 border-b border-[#DDDCD5] bg-white/95 px-3 backdrop-blur-md sm:h-[68px] sm:gap-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open admin navigation"
              className="focus-luxury inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DDDCD5] text-[#234638] sm:h-11 sm:w-11 lg:hidden"
            >
              <AppIcon name="Menu" className="h-5 w-5" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex items-center rounded-full px-2 py-0.5 font-body text-[10px] font-semibold uppercase tracking-[0.12em] text-white"
                  style={{ backgroundColor: brandMeta.badgeColor }}
                >
                  {brandMeta.label}
                </span>
                <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-[11px] text-[#6B7069] sm:flex">
                  {breadcrumbs.map((crumb, idx) => (
                    <span key={crumb.label} className="inline-flex items-center gap-1.5">
                      {idx > 0 ? <span>/</span> : null}
                      {crumb.href ? (
                        <Link href={crumb.href} className="hover:text-[#234638]">
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="font-medium text-[#234638]">{crumb.label}</span>
                      )}
                    </span>
                  ))}
                </nav>
              </div>
              <h1 className="truncate font-heading text-[16px] font-semibold text-[#262724] sm:text-[22px]">
                {currentTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href={brandMeta.routePath}
              target="_blank"
              className="focus-luxury hidden items-center gap-1.5 rounded-full border border-[#DDDCD5] px-3.5 py-2 font-body text-[12px] font-medium text-[#234638] hover:bg-[#F8F5EF] sm:inline-flex"
            >
              <AppIcon name="ExternalLink" className="h-3.5 w-3.5" />
              <span>View {brandMeta.label}</span>
            </Link>

            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  type="button"
                  className="focus-luxury inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#DDDCD5] bg-[#F8F5EF] px-3 py-1.5 text-left hover:border-[#C2A36B]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#234638] font-body text-[12px] font-semibold text-white">
                    {(profile.full_name || profile.email).charAt(0).toUpperCase()}
                  </span>
                  <span className="hidden text-left sm:block">
                    <span className="block max-w-[140px] truncate font-body text-[12px] font-semibold text-[#262724]">
                      {profile.full_name || profile.email}
                    </span>
                  </span>
                  <AppIcon name="ChevronDown" className="h-3.5 w-3.5 text-[#6B7069]" />
                </button>
              </DropdownMenu.Trigger>

              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  align="end"
                  sideOffset={8}
                  className="z-[60] w-64 rounded-2xl border border-[#DDDCD5] bg-white p-2 shadow-xl"
                >
                  <div className="border-b border-[#DDDCD5] px-3 py-2.5">
                    <p className="truncate font-body text-[13px] font-semibold text-[#262724]">
                      {profile.full_name || "Clinic Administrator"}
                    </p>
                    <p className="truncate font-body text-[12px] text-[#6B7069]">{profile.email}</p>
                    <div className="mt-2">
                      <AdminStatusBadge
                        status={profile.role === "super_admin" ? "active" : "confirmed"}
                      />
                      <span className="ml-2 font-body text-[11px] uppercase tracking-wider text-[#6B7069]">
                        {profile.role.replace("_", " ")}
                      </span>
                    </div>
                  </div>

                  <DropdownMenu.Item asChild>
                    <Link
                      href="/admin/settings"
                      className="mt-1 flex items-center gap-2 rounded-xl px-3 py-2 font-body text-[13px] text-[#262724] outline-none hover:bg-[#F8F5EF]"
                    >
                      <AppIcon name="Settings" className="h-4 w-4 text-[#234638]" />
                      <span>Website & Security Settings</span>
                    </Link>
                  </DropdownMenu.Item>

                  <DropdownMenu.Separator className="my-1 h-px bg-[#DDDCD5]" />

                  <DropdownMenu.Item
                    onSelect={() => setLogoutConfirmOpen(true)}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 font-body text-[13px] font-medium text-rose-700 outline-none hover:bg-rose-50"
                  >
                    <AppIcon name="LogOut" className="h-4 w-4" />
                    <span>Sign Out</span>
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </div>
        </header>

        <main className="min-w-0 flex-1 overflow-x-clip p-3 sm:p-6 lg:p-8">{children}</main>
      </div>

      <ConfirmDialog
        open={logoutConfirmOpen}
        onOpenChange={setLogoutConfirmOpen}
        title="Confirm Sign Out"
        description="Are you sure you want to log out of the admin portal? Any unsaved changes will be lost."
        confirmLabel="Log Out"
        destructive
        loading={isLoggingOut}
        onConfirm={() => {
          startLogout(async () => {
            await logoutAdminAction();
          });
        }}
      />
    </div>
  );
}
