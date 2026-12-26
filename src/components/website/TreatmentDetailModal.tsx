"use client";

import Image from "next/image";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AppIcon, SiWhatsapp } from "@/components/icons/IconRegistry";
import { MayonLogo } from "@/components/website/MayonLogo";
import { isVideoAssetUrl } from "@/lib/media/media-url";
import { buildWhatsAppQuickBookMessage } from "@/lib/utils/whatsapp";
import type { BrandKey, SiteSettingsRow, TreatmentRow } from "@/types/database";
import { cn } from "@/lib/utils/cn";

const THEME_MAP: Record<
  BrandKey,
  {
    surface: string;
    mediaBg: string;
    border: string;
    eyebrow: string;
    heading: string;
    body: string;
    badgeBg: string;
    badgeText: string;
    divider: string;
    check: string;
    primaryBtn: string;
    secondaryBtn: string;
    closeBtn: string;
    overlay: string;
    benefitHeading: string;
    ctaLabel: string;
  }
> = {
  mayon: {
    surface: "bg-[#F8F5EF]",
    mediaBg: "bg-[#EEF1EC]",
    border: "border-[#DDDCD5]",
    eyebrow: "text-[#967843]",
    heading: "text-[#262724]",
    body: "text-[#4E524C]",
    badgeBg: "bg-[#234638]",
    badgeText: "text-[#F8F5EF]",
    divider: "bg-[#C2A36B]",
    check: "text-[#234638]",
    primaryBtn: "bg-[#234638] text-[#F8F5EF] hover:bg-[#18382D]",
    secondaryBtn: "border-[#234638]/30 bg-white text-[#234638] hover:bg-[#E1E8DF]/60",
    closeBtn: "border-[#DDDCD5] bg-white/95 text-[#234638] hover:bg-[#E1E8DF]",
    overlay: "bg-[#18382D]/55",
    benefitHeading: "Key Benefits & Protocol Highlights",
    ctaLabel: "Enquire on WhatsApp",
  },
  elara: {
    surface: "bg-[#FCFBF8]",
    mediaBg: "bg-[#F4EDF6]",
    border: "border-[#E6DCE8]",
    eyebrow: "text-[#9A7422]",
    heading: "text-[#3A0642]",
    body: "text-[#4F4352]",
    badgeBg: "bg-[#3A0642]",
    badgeText: "text-[#F9E3A1]",
    divider: "bg-[#C59B38]",
    check: "text-[#C59B38]",
    primaryBtn: "bg-[#3A0642] text-[#FCFBF8] hover:bg-[#240329]",
    secondaryBtn: "border-[#3A0642]/30 bg-white text-[#3A0642] hover:bg-[#F4EDF6]",
    closeBtn: "border-[#E6DCE8] bg-white/95 text-[#3A0642] hover:bg-[#F4EDF6]",
    overlay: "bg-[#240329]/60",
    benefitHeading: "What This Procedure Covers",
    ctaLabel: "Enquire on WhatsApp",
  },
  academy: {
    surface: "bg-[#F7FAFD]",
    mediaBg: "bg-[#EEF4FB]",
    border: "border-[#D2DFEE]",
    eyebrow: "text-[#2563A8]",
    heading: "text-[#062652]",
    body: "text-[#3B4C66]",
    badgeBg: "bg-[#0B3C7A]",
    badgeText: "text-[#F1CF8D]",
    divider: "bg-[#C5A45E]",
    check: "text-[#0B3C7A]",
    primaryBtn: "bg-[#0B3C7A] text-white hover:bg-[#062652]",
    secondaryBtn: "border-[#0B3C7A]/30 bg-white text-[#0B3C7A] hover:bg-[#EEF4FB]",
    closeBtn: "border-[#D2DFEE] bg-white/95 text-[#0B3C7A] hover:bg-[#EEF4FB]",
    overlay: "bg-[#062652]/60",
    benefitHeading: "Key Learning Areas",
    ctaLabel: "Request Syllabus & Batches",
  },
};

export function TreatmentDetailModal({
  treatment,
  open,
  onOpenChange,
  brandKey = "mayon",
  settings,
  categoryLabel,
  imageAliasMap,
  customWhatsAppHref,
}: {
  treatment: TreatmentRow | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  brandKey?: BrandKey;
  settings: SiteSettingsRow;
  categoryLabel?: string;
  imageAliasMap?: Record<string, string>;
  customWhatsAppHref?: string;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const theme = THEME_MAP[brandKey];

  const handleOpenChange = (next: boolean) => {
    if (!next) setSelectedIdx(0);
    onOpenChange(next);
  };

  if (!treatment) return null;

  const primaryRaw = treatment.image_url ? (imageAliasMap?.[treatment.image_url] ?? treatment.image_url) : "";
  const extraImages = (treatment.gallery_images ?? []).filter((u) => u && u !== primaryRaw);
  const allMedia = [primaryRaw, ...extraImages].filter(Boolean);
  const activeMedia = allMedia[Math.min(selectedIdx, Math.max(allMedia.length - 1, 0))] ?? "";

  const encodedMessage = buildWhatsAppQuickBookMessage(
    treatment.name,
    settings.clinic_name,
    treatment.whatsapp_message
  );
  const waHref =
    customWhatsAppHref ||
    `${settings.whatsapp_url}${settings.whatsapp_url.includes("?") ? "&" : "?"}text=${encodedMessage}`;

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className={cn("fixed inset-0 z-[100] backdrop-blur-xs", theme.overlay)}
        />
        <Dialog.Content
          className={cn(
            "fixed left-1/2 top-1/2 z-[101] flex max-h-[90dvh] w-[min(94vw,660px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border shadow-2xl focus:outline-none sm:rounded-3xl",
            theme.surface,
            theme.border
          )}
        >
          {/* Floating Close Button */}
          <Dialog.Close
            aria-label="Close treatment details"
            className={cn(
              "focus-luxury absolute right-3 top-3 z-[3] inline-flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-colors sm:right-4 sm:top-4 sm:h-10 sm:w-10",
              theme.closeBtn
            )}
          >
            <AppIcon name="X" className="h-4 w-4" />
          </Dialog.Close>

          <div className="overflow-y-auto overscroll-contain">
            {/* Hero Media — full uncropped view for portrait, square, and landscape uploads */}
            {activeMedia ? (
              <div
                className={cn(
                  "relative h-[min(54dvh,420px)] min-h-[220px] w-full overflow-hidden",
                  theme.mediaBg
                )}
              >
                {isVideoAssetUrl(activeMedia) ? (
                  <video
                    src={activeMedia}
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain object-center"
                    aria-label={treatment.image_alt || treatment.name}
                  />
                ) : (
                  <Image
                    src={activeMedia}
                    alt={treatment.image_alt || treatment.name}
                    fill
                    sizes="(max-width: 640px) 94vw, 660px"
                    className="object-contain object-center"
                  />
                )}
                {treatment.badge ? (
                  <span
                    className={cn(
                      "absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full px-3 py-1 font-body text-[9.5px] font-semibold uppercase tracking-[0.12em] shadow-sm sm:bottom-4 sm:left-5 sm:text-[10.5px]",
                      theme.badgeBg,
                      theme.badgeText
                    )}
                  >
                    {treatment.badge}
                  </span>
                ) : null}
              </div>
            ) : null}

            {/* Optional Gallery Thumbnails */}
            {allMedia.length > 1 ? (
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto border-b border-black/5 px-4 py-2.5 sm:px-7">
                {allMedia.map((url, idx) => (
                  <button
                    key={`${url}-${idx}`}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    aria-label={`View image ${idx + 1} of ${treatment.name}`}
                    className={cn(
                      "relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all",
                      idx === selectedIdx
                        ? "border-current opacity-100"
                        : "border-transparent opacity-65 hover:opacity-95"
                    )}
                  >
                    {isVideoAssetUrl(url) ? (
                      <video
                        src={url}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                        aria-hidden
                      />
                    ) : (
                      <Image src={url} alt="" fill sizes="64px" className="object-cover" />
                    )}
                  </button>
                ))}
              </div>
            ) : null}

            {/* Details Copy */}
            <div className="p-4 sm:p-7">
              <div
                className={cn(
                  "mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-3",
                  theme.border
                )}
              >
                <div
                  className={cn(
                    "flex items-center",
                    brandKey === "mayon" ? "h-[36px] overflow-hidden sm:h-[42px]" : ""
                  )}
                >
                  <MayonLogo
                    logoUrl={settings.logo_url}
                    alt={settings.logo_alt || settings.clinic_name}
                    tone="forest"
                    className={
                      brandKey === "mayon"
                        ? "w-[136px] translate-y-[2px] sm:w-[158px]"
                        : "w-[138px] sm:w-[162px]"
                    }
                  />
                </div>
                {categoryLabel ? (
                  <p
                    className={cn(
                      "font-body text-[9.5px] font-semibold uppercase tracking-[0.14em] sm:text-[10.5px]",
                      theme.eyebrow
                    )}
                  >
                    {categoryLabel}
                  </p>
                ) : null}
              </div>

              <Dialog.Title
                className={cn(
                  "pr-8 font-heading text-[21px] font-bold leading-snug tracking-[-0.02em] sm:text-[28px]",
                  theme.heading
                )}
              >
                {treatment.name}
              </Dialog.Title>

              <div className={cn("mt-2.5 h-[2px] w-12 rounded-full", theme.divider)} aria-hidden />

              <Dialog.Description
                className={cn(
                  "mt-3.5 font-body text-[13.5px] leading-[1.72] sm:mt-4 sm:text-[15px] sm:leading-[1.82]",
                  theme.body
                )}
              >
                {treatment.full_description}
              </Dialog.Description>

              {treatment.follow_up_description ? (
                <p
                  className={cn(
                    "mt-3 font-body text-[13px] leading-[1.7] sm:text-[14.5px] sm:leading-[1.78]",
                    theme.body
                  )}
                >
                  {treatment.follow_up_description}
                </p>
              ) : null}

              {treatment.benefits && treatment.benefits.length > 0 ? (
                <div className={cn("mt-4 border-t pt-4 sm:mt-5 sm:pt-5", theme.border)}>
                  <p
                    className={cn(
                      "font-body text-[10px] font-semibold uppercase tracking-[0.15em] sm:text-[11px]",
                      theme.eyebrow
                    )}
                  >
                    {theme.benefitHeading}
                  </p>
                  <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:mt-3 sm:grid-cols-2 sm:gap-2.5">
                    {treatment.benefits.map((b) => (
                      <li
                        key={b}
                        className={cn(
                          "flex items-start gap-2 font-body text-[12.5px] leading-snug sm:text-[13.5px]",
                          theme.body
                        )}
                      >
                        <AppIcon
                          name="CheckCircle2"
                          className={cn("mt-0.5 h-4 w-4 shrink-0", theme.check)}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Sticky-style bottom action row inside scroll view */}
              <div
                className={cn(
                  "mt-5 flex flex-col-reverse gap-2 border-t pt-4 sm:mt-6 sm:flex-row sm:items-center sm:justify-end sm:gap-3",
                  theme.border
                )}
              >
                <Dialog.Close asChild>
                  <button
                    type="button"
                    className={cn(
                      "focus-luxury inline-flex min-h-[42px] w-full items-center justify-center rounded-full border px-5 font-body text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors sm:w-auto sm:text-[12px]",
                      theme.secondaryBtn
                    )}
                  >
                    Close
                  </button>
                </Dialog.Close>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "focus-luxury inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-6 font-body text-[11px] font-semibold uppercase tracking-[0.12em] shadow-sm transition-colors sm:w-auto sm:text-[12px]",
                    theme.primaryBtn
                  )}
                >
                  <SiWhatsapp className="h-4 w-4 shrink-0" aria-hidden />
                  <span>{theme.ctaLabel}</span>
                </a>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
