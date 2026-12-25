"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { AppIcon, SiWhatsapp } from "@/components/icons/IconRegistry";
import { MayonLogo } from "@/components/website/MayonLogo";
import { getBrandFromPathname } from "@/config/brands";
import {
  buildWhatsAppBookingMessage,
  validateIndianPhoneNumber,
} from "@/lib/utils/whatsapp";
import type { BrandKey, SiteSettingsRow } from "@/types/database";
import { cn } from "@/lib/utils/cn";

const POPUP_INTERVAL_MS = 2 * 60 * 1000; // Every 2 minutes

export function EnquiryPopupModal({
  settingsByBrand,
  fallbackSettings,
}: {
  settingsByBrand?: Record<BrandKey, SiteSettingsRow>;
  fallbackSettings: SiteSettingsRow;
}) {
  const pathname = usePathname();
  const activeBrand = getBrandFromPathname(pathname);
  const settings = settingsByBrand?.[activeBrand] ?? fallbackSettings;

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [treatment, setTreatment] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const timerRef = useRef<number | null>(null);

  const todayIso = new Date().toISOString().split("T")[0] ?? "";
  const categories = settings.booking_categories?.length
    ? settings.booking_categories
    : ["General Consultation"];

  // Derive valid selection so switching brands automatically resets stale treatment without an effect
  const resolvedTreatment = categories.includes(treatment) ? treatment : "";

  // Schedule popup every 2 minutes whenever closed
  useEffect(() => {
    if (open) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setError(null);
      setOpen(true);
    }, POPUP_INTERVAL_MS);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [open, pathname]);

  const theme =
    activeBrand === "elara"
      ? {
          headerBg: "bg-[#3A0642]",
          badge: "text-[#F9E3A1]",
          accentBtn: "bg-[#3A0642] hover:bg-[#240329] shadow-[0_10px_24px_rgba(58,6,66,0.28)]",
          border: "border-[#C59B38]/40",
          surface: "bg-[#FCFBF8]",
          heading: "text-[#3A0642]",
          subtitle: "MayonElara · Nails, Brows, Lashes & PMU Studio",
        }
      : activeBrand === "academy"
        ? {
            headerBg: "bg-[#0B3C7A]",
            badge: "text-[#BAE6FD]",
            accentBtn: "bg-[#0B3C7A] hover:bg-[#062652] shadow-[0_10px_24px_rgba(11,60,122,0.28)]",
            border: "border-[#0B3C7A]/30",
            surface: "bg-[#F7FAFE]",
            heading: "text-[#062652]",
            subtitle: "MAP Academy · Fellowships, Masterclasses & Workshops",
          }
        : {
            headerBg: "bg-[#234638]",
            badge: "text-[#E5C98E]",
            accentBtn: "bg-[#234638] hover:bg-[#18382D] shadow-[0_10px_24px_rgba(24,56,45,0.26)]",
            border: "border-[#C2A36B]/45",
            surface: "bg-[#F8F5EF]",
            heading: "text-[#18382D]",
            subtitle: "Mayon Aesthetic Centre · Velachery, Chennai",
          };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanName = name.trim();
    if (cleanName.length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!preferredDate) {
      setError("Please select your preferred date.");
      return;
    }
    if (!resolvedTreatment) {
      setError(
        activeBrand === "academy"
          ? "Please select a programme or course."
          : "Please select a treatment."
      );
      return;
    }
    const phoneCheck = validateIndianPhoneNumber(contactNumber);
    if (!phoneCheck.valid) {
      setError(phoneCheck.error || "Please enter a valid 10-digit mobile number.");
      return;
    }

    const encodedMsg = buildWhatsAppBookingMessage({
      clinicName: settings.clinic_name,
      name: cleanName,
      phone: phoneCheck.normalized,
      date: preferredDate,
      category: resolvedTreatment,
      notes: `Quick Popup Enquiry from ${pathname}`,
    });
    const waBase = settings.whatsapp_url || `https://wa.me/${settings.whatsapp_number}`;
    const whatsappHref = `${waBase}?text=${encodedMsg}`;

    // Open WhatsApp synchronously to avoid popup blockers
    window.open(whatsappHref, "_blank", "noopener,noreferrer");

    setSubmitting(true);
    try {
      await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: cleanName,
          phone: phoneCheck.normalized,
          email: "",
          preferredDate,
          preferredTime: "",
          treatmentCategory: resolvedTreatment,
          notes: `Quick 2-min Popup Enquiry (${activeBrand})`,
          sourcePage: pathname || "/",
          brandKey: activeBrand,
          enquiryType: activeBrand === "academy" ? "admission" : "appointment",
          consentAccepted: true,
          website: "",
        }),
      });
    } catch {
      // WhatsApp already opened; silently keep UX smooth
    } finally {
      setSubmitting(false);
      setName("");
      setPreferredDate("");
      setTreatment("");
      setContactNumber("");
      setOpen(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-[2px]" />
        <Dialog.Content
          className={cn(
            "fixed left-1/2 top-1/2 z-[81] max-h-[92dvh] w-[min(94vw,460px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border shadow-2xl focus:outline-none",
            theme.border,
            theme.surface
          )}
        >
          <div className={cn("relative px-4 py-3.5 text-white sm:px-6 sm:py-4.5", theme.headerBg)}>
            <Dialog.Close
              aria-label="Close enquiry popup"
              className="focus-luxury absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-3.5 sm:top-3.5 sm:h-9 sm:w-9"
            >
              <AppIcon name="X" className="h-4 w-4" />
            </Dialog.Close>

            <div
              className={cn(
                "mb-2 flex items-center pr-10",
                activeBrand === "mayon" ? "h-[40px] overflow-hidden sm:h-[46px]" : ""
              )}
            >
              <MayonLogo
                logoUrl={settings.logo_url}
                ivoryLogoUrl={
                  typeof settings.metadata?.logo_ivory_url === "string"
                    ? settings.metadata.logo_ivory_url
                    : undefined
                }
                alt={settings.logo_alt || settings.clinic_name}
                tone="ivory"
                className={
                  activeBrand === "mayon"
                    ? "w-[150px] translate-y-[2px] sm:w-[172px]"
                    : "w-[156px] sm:w-[180px]"
                }
              />
            </div>

            <p className={cn("font-body text-[9.5px] font-semibold uppercase tracking-[0.18em] sm:text-[10px] sm:tracking-[0.2em]", theme.badge)}>
              Quick WhatsApp Enquiry
            </p>
            <Dialog.Title className="mt-0.5 pr-8 font-heading text-[18px] font-semibold leading-tight text-white sm:mt-1 sm:text-[22px]">
              {activeBrand === "academy"
                ? "Enquire About PMU Courses"
                : "Book Your Appointment"}
            </Dialog.Title>
            <Dialog.Description className="mt-0.5 font-body text-[11px] text-white/80 sm:mt-1 sm:text-[12px]">
              {theme.subtitle}
            </Dialog.Description>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-2.5 p-4 sm:space-y-3.5 sm:p-6">
            {error ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 font-body text-[12.5px] text-rose-900"
              >
                <AppIcon name="AlertCircle" className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
                <span>{error}</span>
              </div>
            ) : null}

            <div>
              <label
                htmlFor="popup-name"
                className="mb-1 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B6059]"
              >
                Full Name *
              </label>
              <input
                id="popup-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="input-luxury"
              />
            </div>

            <div>
              <label
                htmlFor="popup-date"
                className="mb-1 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B6059]"
              >
                Preferred Appointment Date *
              </label>
              <input
                id="popup-date"
                type="date"
                min={todayIso}
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="input-luxury"
              />
            </div>

            <div>
              <label
                htmlFor="popup-treatment"
                className="mb-1 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B6059]"
              >
                {activeBrand === "academy" ? "Programme / Course *" : "Treatment Required *"}
              </label>
              <select
                id="popup-treatment"
                value={resolvedTreatment}
                onChange={(e) => setTreatment(e.target.value)}
                className="input-luxury"
              >
                <option value="">
                  {activeBrand === "academy" ? "Select a programme" : "Select a treatment"}
                </option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="popup-phone"
                className="mb-1 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B6059]"
              >
                Contact Number *
              </label>
              <input
                id="popup-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                placeholder="10-digit mobile number"
                className="input-luxury"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className={cn(
                "focus-luxury mt-2 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-all disabled:opacity-60",
                theme.accentBtn
              )}
            >
              <SiWhatsapp className="h-4 w-4 shrink-0" aria-hidden />
              <span>{submitting ? "Opening WhatsApp…" : "Enquire on WhatsApp"}</span>
            </button>

            <p className={cn("text-center font-body text-[11px] text-[#6B7069]")}>
              Directly connects with{" "}
              <strong className={theme.heading}>{settings.clinic_name}</strong> ({settings.phone_display}) on WhatsApp.
            </p>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
