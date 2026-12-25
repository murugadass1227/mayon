"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AppIcon, SocialPlatformIcon } from "@/components/icons/IconRegistry";
import { sanitizeUrl } from "@/lib/security/sanitize";
import { getBrandFromPathname } from "@/config/brands";
import type { BrandKey, NavigationItemRow, SiteSettingsRow } from "@/types/database";
import { cn } from "@/lib/utils/cn";
import { MayonLogo } from "./MayonLogo";

export function Footer({
  settings,
  settingsByBrand,
  treatmentLinks,
  clinicLinks,
  allNavItems = [],
}: {
  settings: SiteSettingsRow;
  settingsByBrand?: Record<BrandKey, SiteSettingsRow>;
  treatmentLinks: NavigationItemRow[];
  clinicLinks: NavigationItemRow[];
  allNavItems?: NavigationItemRow[];
}) {
  const pathname = usePathname();
  const activeBrand = getBrandFromPathname(pathname);
  const activeSettings = settingsByBrand?.[activeBrand] ?? settings;

  const year = new Date().getFullYear();
  const copyrightText = (activeSettings.copyright_text || "© {YEAR} MAYON Aesthetic Centre").replace(
    "{YEAR}",
    String(year)
  );

  const brandTreatmentLinks = allNavItems.filter(
    (item) => item.brand_key === activeBrand && item.placement === "footer_treatment"
  );
  const brandClinicLinks = allNavItems.filter(
    (item) => item.brand_key === activeBrand && item.placement === "footer_clinic"
  );

  const resolvedTreatmentLinks = brandTreatmentLinks.length > 0 ? brandTreatmentLinks : treatmentLinks;
  const resolvedClinicLinks = brandClinicLinks.length > 0 ? brandClinicLinks : clinicLinks;

  // Strictly hide social links without valid destinations
  const validSocialLinks = (activeSettings.social_links ?? []).filter((item) => {
    const safe = sanitizeUrl(item.url);
    return Boolean(safe && (safe.startsWith("http://") || safe.startsWith("https://")));
  });

  const secondaryEmails = Array.isArray(activeSettings.metadata?.secondary_emails)
    ? (activeSettings.metadata.secondary_emails as string[])
    : [];

  const footerTheme =
    activeBrand === "elara"
      ? {
          wrapper: "border-[#3A0642] bg-[#240329] text-[#FCFBF8]",
          glow: "bg-[radial-gradient(circle_at_15%_15%,rgba(197,155,56,0.22),transparent_48%),radial-gradient(circle_at_88%_85%,rgba(244,237,246,0.12),transparent_50%)]",
          heading: "text-[#D6B463]",
          socialBtn:
            "border-[#C59B38]/40 bg-[#3A0642]/85 text-[#FCFBF8] hover:border-[#C59B38] hover:bg-[#C59B38] hover:text-[#240329]",
          iconColor: "text-[#D6B463]",
          divider: "border-[#FCFBF8]/15",
          col1Label: "Studio Services",
          col2Label: "MayonElara",
          logoHref: "/mayon-elara",
        }
      : activeBrand === "academy"
        ? {
            wrapper: "border-[#0B3C7A] bg-[#062652] text-white",
            glow: "bg-[radial-gradient(circle_at_15%_15%,rgba(59,130,246,0.22),transparent_48%),radial-gradient(circle_at_88%_85%,rgba(255,255,255,0.1),transparent_50%)]",
            heading: "text-[#93C5FD]",
            socialBtn:
              "border-[#93C5FD]/35 bg-[#0B3C7A]/80 text-white hover:border-white hover:bg-white hover:text-[#062652]",
            iconColor: "text-[#93C5FD]",
            divider: "border-white/15",
            col1Label: "Programmes",
            col2Label: "MAP Academy",
            logoHref: "/map-academy",
          }
        : {
            wrapper: "border-[#234638] bg-[#18382D] text-[#F8F5EF]",
            glow: "bg-[radial-gradient(circle_at_15%_15%,rgba(194,163,107,0.18),transparent_48%),radial-gradient(circle_at_88%_85%,rgba(225,232,223,0.1),transparent_50%)]",
            heading: "text-[#C2A36B]",
            socialBtn:
              "border-[#C2A36B]/35 bg-[#234638]/80 text-[#F8F5EF] hover:border-[#C2A36B] hover:bg-[#C2A36B] hover:text-[#18382D]",
            iconColor: "text-[#C2A36B]",
            divider: "border-[#E1E8DF]/15",
            col1Label: "Treatments",
            col2Label: "Clinic",
            logoHref: "/",
          };

  return (
    <footer className={cn("relative overflow-hidden border-t", footerTheme.wrapper)}>
      <div className={cn("pointer-events-none absolute inset-0 opacity-50", footerTheme.glow)} aria-hidden />

      <div className="container-luxury relative py-8 sm:py-14">
        <div className="grid grid-cols-1 gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href={footerTheme.logoHref}
              className={cn(
                "focus-luxury inline-flex items-center rounded-lg",
                activeBrand === "mayon" ? "h-[66px] overflow-hidden sm:h-[78px]" : ""
              )}
              aria-label={activeSettings.clinic_name}
            >
              <MayonLogo
                logoUrl={activeSettings.logo_url}
                ivoryLogoUrl={
                  typeof activeSettings.metadata?.logo_ivory_url === "string"
                    ? activeSettings.metadata.logo_ivory_url
                    : undefined
                }
                alt={activeSettings.logo_alt || activeSettings.clinic_name}
                tone="ivory"
                className={
                  activeBrand === "mayon"
                    ? "w-[256px] translate-y-[3px] sm:w-[286px]"
                    : "w-[248px] sm:w-[286px]"
                }
              />
            </Link>
            <p className="mt-3 max-w-sm font-body text-[12px] leading-[1.65] text-white/85 sm:mt-4 sm:text-[13.5px] sm:leading-[1.75]">
              {activeSettings.footer_tagline}
            </p>

            {validSocialLinks.length > 0 ? (
              <div className="mt-6">
                <p
                  className={cn(
                    "font-body text-[10px] font-semibold uppercase tracking-[0.2em]",
                    footerTheme.heading
                  )}
                >
                  Connect With Us
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  {validSocialLinks.map((social, idx) => (
                    <a
                      key={`${social.platform}-${idx}`}
                      href={sanitizeUrl(social.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className={cn(
                        "focus-luxury inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border px-3 transition-all duration-300",
                        footerTheme.socialBtn
                      )}
                    >
                      <SocialPlatformIcon platform={social.platform} className="h-4 w-4 shrink-0" />
                      {activeBrand === "elara" && social.label ? (
                        <span className="font-body text-[11px] font-medium">{social.label}</span>
                      ) : null}
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8 lg:col-span-8">
            <div>
              <p
                className={cn(
                  "font-body text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-[11px] sm:tracking-[0.2em]",
                  footerTheme.heading
                )}
              >
                {footerTheme.col1Label}
              </p>
              <ul className="mt-2.5 space-y-1 sm:mt-4 sm:space-y-2.5">
                {resolvedTreatmentLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className="underline-luxury focus-luxury inline-flex min-h-[28px] items-center rounded font-body text-[12px] text-white/88 transition-colors hover:text-white sm:min-h-[32px] sm:text-[13.5px]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p
                className={cn(
                  "font-body text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-[11px] sm:tracking-[0.2em]",
                  footerTheme.heading
                )}
              >
                {footerTheme.col2Label}
              </p>
              <ul className="mt-2.5 space-y-1 sm:mt-4 sm:space-y-2.5">
                {resolvedClinicLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className="underline-luxury focus-luxury inline-flex min-h-[28px] items-center rounded font-body text-[12px] text-white/88 transition-colors hover:text-white sm:min-h-[32px] sm:text-[13.5px]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p
                className={cn(
                  "font-body text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-[11px] sm:tracking-[0.2em]",
                  footerTheme.heading
                )}
              >
                Visit & Contact
              </p>
              <ul className="mt-2.5 space-y-2 font-body text-[12px] text-white/88 sm:mt-4 sm:space-y-3 sm:text-[13.5px]">
                <li className="flex items-start gap-2.5 leading-[1.6]">
                  <AppIcon name="MapPin" className={cn("mt-1 h-4 w-4 shrink-0", footerTheme.iconColor)} />
                  <span>{activeSettings.address_short}</span>
                </li>
                <li>
                  <a
                    href={`tel:${activeSettings.phone}`}
                    className="focus-luxury inline-flex items-center gap-2.5 rounded transition-colors hover:text-white"
                  >
                    <AppIcon name="Phone" className={cn("h-4 w-4 shrink-0", footerTheme.iconColor)} />
                    <span>{activeSettings.phone_display}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${activeSettings.email}`}
                    className="focus-luxury inline-flex items-center gap-2.5 break-all rounded transition-colors hover:text-white"
                  >
                    <AppIcon name="Mail" className={cn("h-4 w-4 shrink-0", footerTheme.iconColor)} />
                    <span>{activeSettings.email}</span>
                  </a>
                </li>
                {secondaryEmails.map((extraEmail) => (
                  <li key={extraEmail}>
                    <a
                      href={`mailto:${extraEmail}`}
                      className="focus-luxury inline-flex items-center gap-2.5 break-all rounded transition-colors hover:text-white"
                    >
                      <AppIcon name="Mail" className={cn("h-4 w-4 shrink-0", footerTheme.iconColor)} />
                      <span>{extraEmail}</span>
                    </a>
                  </li>
                ))}
                <li className="flex items-center gap-2.5">
                  <AppIcon name="Clock" className={cn("h-4 w-4 shrink-0", footerTheme.iconColor)} />
                  <span>{activeSettings.clinic_hours}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "mt-10 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between",
            footerTheme.divider
          )}
        >
          <p className="font-body text-[11px] uppercase tracking-[0.16em] text-white/75">
            {copyrightText}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacy-policy"
              className="focus-luxury rounded font-body text-[11px] uppercase tracking-[0.16em] text-white/80 transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <span className="font-body text-[11px] uppercase tracking-[0.16em] text-white/70">
              {activeSettings.footer_note}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
