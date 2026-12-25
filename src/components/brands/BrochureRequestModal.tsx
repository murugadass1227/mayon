"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AppIcon, SiWhatsapp } from "@/components/icons/IconRegistry";
import { MayonLogo } from "@/components/website/MayonLogo";
import { sanitizePlainText } from "@/lib/security/sanitize";
import { validateIndianPhoneNumber } from "@/lib/utils/whatsapp";
import type { SiteSettingsRow } from "@/types/database";

export function BrochureRequestModal({
  open,
  onOpenChange,
  settings,
  brochureUrl,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  settings: SiteSettingsRow;
  brochureUrl?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [experience, setExperience] = useState("None (Beginner)");
  const [qualification, setQualification] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanName = sanitizePlainText(name, 80);
    const cleanQualification = sanitizePlainText(qualification, 120);
    const cleanCity = sanitizePlainText(city, 80);
    const cleanExperience = sanitizePlainText(experience, 120);

    if (cleanName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    const phoneCheck = validateIndianPhoneNumber(phone);
    if (!phoneCheck.valid) {
      setError(phoneCheck.error || "Please enter a valid 10-digit WhatsApp / mobile number.");
      return;
    }
    if (cleanQualification.length < 2) {
      setError("Please enter your qualification.");
      return;
    }
    if (cleanCity.length < 2) {
      setError("Please enter your city.");
      return;
    }

    const message = [
      `Hi ${settings.clinic_name} Admissions Team,`,
      "",
      "I would like to request the *Course Brochure*, syllabus & fee structure. Here are my details:",
      "",
      `Name: ${cleanName}`,
      `Phone: ${phoneCheck.normalized}`,
      `Previous PMU Experience: ${cleanExperience}`,
      `Qualification: ${cleanQualification}`,
      `City: ${cleanCity}`,
      "",
      "Please share the brochure PDF and upcoming batch dates. Thank you!",
    ].join("\n");

    const waBase = settings.whatsapp_url || `https://wa.me/${settings.whatsapp_number}`;
    const waHref = `${waBase}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp synchronously so browsers never block the redirect
    window.open(waHref, "_blank", "noopener,noreferrer");

    setSubmitting(true);
    try {
      const todayIso = new Date().toISOString().split("T")[0] ?? "";
      await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: cleanName,
          phone: phoneCheck.normalized,
          email: "",
          preferredDate: todayIso,
          preferredTime: "",
          treatmentCategory: "MAP Academy Course Brochure",
          notes: `PMU Experience: ${cleanExperience} | Qualification: ${cleanQualification} | City: ${cleanCity}`,
          sourcePage: "/map-academy",
          brandKey: "academy",
          enquiryType: "brochure",
          consentAccepted: true,
          website: "",
        }),
      });
    } catch {
      // WhatsApp already launched
    } finally {
      setSubmitting(false);
      if (brochureUrl) {
        window.open(brochureUrl, "_blank", "noopener,noreferrer");
      }
      setName("");
      setPhone("");
      setExperience("None (Beginner)");
      setQualification("");
      setCity("");
      onOpenChange(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-[#062652]/60 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[81] max-h-[92dvh] w-[min(94vw,490px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#0B3C7A]/30 bg-[#F7FAFE] shadow-2xl focus:outline-none">
          <div className="relative bg-[#0B3C7A] px-4 py-3.5 text-white sm:px-6 sm:py-4.5">
            <Dialog.Close
              aria-label="Close brochure form"
              className="focus-luxury absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:right-3.5 sm:top-3.5 sm:h-9 sm:w-9"
            >
              <AppIcon name="X" className="h-4 w-4" />
            </Dialog.Close>

            <div className="mb-2 flex items-center pr-10">
              <MayonLogo
                logoUrl={settings.logo_url}
                ivoryLogoUrl={
                  typeof settings.metadata?.logo_ivory_url === "string"
                    ? settings.metadata.logo_ivory_url
                    : undefined
                }
                alt={settings.logo_alt || settings.clinic_name}
                tone="ivory"
                className="w-[156px] sm:w-[180px]"
              />
            </div>

            <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#BAE6FD] sm:text-[10px] sm:tracking-[0.2em]">
              MAP Academy · Course Brochure
            </p>
            <Dialog.Title className="mt-0.5 pr-8 font-heading text-[18px] font-semibold text-white sm:mt-1 sm:text-[22px]">
              Request Course Brochure
            </Dialog.Title>
            <Dialog.Description className="mt-0.5 font-body text-[11px] text-white/80 sm:mt-1 sm:text-[12.5px]">
              Share a few quick details below — our admissions desk will send the brochure on WhatsApp immediately.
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
                htmlFor="brochure-name"
                className="mb-1 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B4C66]"
              >
                Full Name *
              </label>
              <input
                id="brochure-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="input-luxury"
              />
            </div>

            <div>
              <label
                htmlFor="brochure-phone"
                className="mb-1 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B4C66]"
              >
                WhatsApp / Contact Number *
              </label>
              <input
                id="brochure-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="input-luxury"
              />
            </div>

            <div>
              <label
                htmlFor="brochure-exp"
                className="mb-1 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B4C66]"
              >
                Previous Experience in PMU (if any)
              </label>
              <select
                id="brochure-exp"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="input-luxury"
              >
                <option value="None (Beginner)">None (Beginner)</option>
                <option value="Beauty / Makeup Background (New to PMU)">
                  Beauty / Makeup Background (New to PMU)
                </option>
                <option value="Less than 1 Year in PMU">Less than 1 Year in PMU</option>
                <option value="1–3 Years in PMU">1–3 Years in PMU</option>
                <option value="3+ Years in PMU">3+ Years in PMU</option>
              </select>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="brochure-qual"
                  className="mb-1 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B4C66]"
                >
                  Qualification *
                </label>
                <input
                  id="brochure-qual"
                  type="text"
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
                  placeholder="e.g. Beautician, Doctor, Graduate"
                  className="input-luxury"
                />
              </div>

              <div>
                <label
                  htmlFor="brochure-city"
                  className="mb-1 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B4C66]"
                >
                  City *
                </label>
                <input
                  id="brochure-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Chennai, Bengaluru"
                  className="input-luxury"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="focus-luxury mt-2 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0B3C7A] px-6 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_12px_28px_rgba(11,60,122,0.28)] transition-all hover:bg-[#062652] disabled:opacity-60"
            >
              <SiWhatsapp className="h-4 w-4 shrink-0" aria-hidden />
              <span>{submitting ? "Sending…" : "Submit & Get Brochure on WhatsApp"}</span>
            </button>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
