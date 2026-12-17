import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getSiteSettings } from "@/lib/queries/public";
import { BRAND_WORKSPACES } from "@/config/brands";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { AppIcon } from "@/components/icons/IconRegistry";
import { BrandSquareCrest, MayonLogo } from "@/components/website/MayonLogo";
import type { BrandKey } from "@/types/database";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Login | Mayon Aesthetic Centre",
  robots: { index: false, follow: false },
};

const WORKSPACE_HIGHLIGHTS: {
  key: BrandKey;
  scope: string;
}[] = [
  {
    key: "mayon",
    scope: "Medical aesthetics, treatments, PMU showcase, videos & patient bookings.",
  },
  {
    key: "elara",
    scope: "Nails, brows, lashes, signature PMU & specialised hand/foot care studio.",
  },
  {
    key: "academy",
    scope: "PMU fellowships, masterclasses, brochures & student admissions.",
  },
];

export default async function AdminLoginPage() {
  const settings = await getSiteSettings();

  return (
    <div className="grid min-h-screen grid-cols-1 bg-[#F8F5EF] lg:grid-cols-12">
      {/* =================================================================== */}
      {/* LEFT PANEL — LUXURY EDITORIAL BRAND & WORKSPACE OVERVIEW             */}
      {/* =================================================================== */}
      <aside
        aria-label="Mayon portal overview"
        className="relative hidden overflow-hidden border-r border-[#234638] bg-[#18382D] text-[#F8F5EF] lg:col-span-6 lg:flex lg:flex-col lg:justify-between lg:p-10 xl:col-span-7 xl:p-14"
      >
        {/* Subtle luxury ambient lighting */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_12%,rgba(194,163,107,0.22),transparent_45%),radial-gradient(circle_at_90%_85%,rgba(225,232,223,0.12),transparent_52%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-5 rounded-3xl border border-[#C2A36B]/20"
          aria-hidden
        />

        {/* Top Crest & Clinic Location */}
        <div className="relative z-[1] flex items-center justify-between gap-4">
          <MayonLogo
            logoUrl={settings.logo_url}
            alt={settings.clinic_name}
            tone="ivory"
            className="w-[155px]"
          />
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C2A36B]/35 bg-[#234638]/75 px-3.5 py-1.5 font-body text-[11px] font-medium uppercase tracking-[0.14em] text-[#E1E8DF]">
            <AppIcon name="MapPin" className="h-3.5 w-3.5 text-[#C2A36B]" />
            <span>{settings.address_short}</span>
          </div>
        </div>

        {/* Central Editorial Copy + Brand Cards */}
        <div className="relative z-[1] my-auto max-w-xl py-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C2A36B]/40 bg-[#234638]/80 px-3.5 py-1 font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#C2A36B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C2A36B]" aria-hidden />
            <span>Executive Management Studio</span>
          </div>

          <h2 className="mt-5 font-heading text-[clamp(2rem,3.3vw,3rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-white">
            Precision governance across every aesthetic &amp; academic brand.
          </h2>

          <p className="mt-4 max-w-lg font-body text-[15px] leading-[1.78] text-[#E1E8DF]/85">
            One unified administrative workspace to curate published clinical copy, treatments,
            photography, SEO metadata, and incoming client &amp; student enquiries with real-time
            cache revalidation.
          </p>

          {/* Integrated Workspaces Preview */}
          <div className="mt-8 grid grid-cols-1 gap-3.5">
            {WORKSPACE_HIGHLIGHTS.map(({ key, scope }) => {
              const ws = BRAND_WORKSPACES[key];
              return (
                <div
                  key={key}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 backdrop-blur-xs"
                >
                  <BrandSquareCrest
                    brandKey={key}
                    logoUrl={ws.logoUrl}
                    alt={ws.label}
                    className="h-11 w-11 border-white/25 bg-[#F8F5EF]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-heading text-[15px] font-semibold text-white">
                        {ws.label}
                      </p>
                      <span
                        className="rounded-full px-2 py-0.5 font-body text-[9.5px] font-semibold uppercase tracking-[0.12em] text-white/95"
                        style={{ backgroundColor: ws.badgeColor }}
                      >
                        {key === "mayon" ? "Clinic" : key === "elara" ? "Studio" : "Academy"}
                      </span>
                    </div>
                    <p className="mt-0.5 font-body text-[12.5px] leading-snug text-[#E1E8DF]/80">
                      {scope}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Security & Compliance Guarantees */}
        <div className="relative z-[1] flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5 font-body text-[12px] text-[#E1E8DF]/80">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <AppIcon name="ShieldCheck" className="h-4 w-4 text-[#C2A36B]" />
              <span>Supabase Row Level Security</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <AppIcon name="Lock" className="h-4 w-4 text-[#C2A36B]" />
              <span>Role-Verified Sessions &amp; MFA</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <AppIcon name="CheckCircle2" className="h-4 w-4 text-[#C2A36B]" />
              <span>Audit Logged</span>
            </span>
          </div>
        </div>
      </aside>

      {/* =================================================================== */}
      {/* RIGHT PANEL — SECURE SIGN-IN FORM                                    */}
      {/* =================================================================== */}
      <main className="relative flex min-h-screen flex-col justify-between overflow-y-auto px-4 py-7 sm:px-8 sm:py-10 lg:col-span-6 lg:px-12 xl:col-span-5">
        <div
          className="pointer-events-none absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_85%_12%,rgba(194,163,107,0.16),transparent_48%),radial-gradient(circle_at_15%_90%,rgba(35,70,56,0.08),transparent_50%)]"
          aria-hidden
        />

        {/* Top Bar Navigation */}
        <div className="relative z-[1] mx-auto flex w-full max-w-[460px] items-center justify-between gap-3">
          <Link
            href="/"
            className="focus-luxury inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#DDDCD5] bg-white/80 px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#234638] transition-colors hover:border-[#234638] hover:bg-white"
          >
            <AppIcon name="ArrowLeft" className="h-3.5 w-3.5" />
            <span>Back to Public Website</span>
          </Link>

          <span className="hidden items-center gap-1.5 font-body text-[11px] font-medium text-[#6B7069] sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
            <span>Encrypted Portal</span>
          </span>
        </div>

        {/* Center Sign-In Form */}
        <div className="relative z-[1] mx-auto my-auto w-full max-w-[460px] py-8">
          <Suspense fallback={<div className="h-[460px] animate-pulse rounded-3xl bg-white" />}>
            <AdminLoginForm
              clinicName={settings.clinic_name}
              logoUrl={settings.logo_url}
            />
          </Suspense>
        </div>

        {/* Compact Footer Note on Right Column */}
        <div className="relative z-[1] mx-auto flex w-full max-w-[460px] flex-wrap items-center justify-between gap-2 border-t border-[#DDDCD5] pt-4 font-body text-[11.5px] text-[#6B7069]">
          <span>{settings.clinic_name}</span>
          <span>{settings.phone_display}</span>
        </div>
      </main>
    </div>
  );
}
