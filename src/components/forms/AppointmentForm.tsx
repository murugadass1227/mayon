"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppIcon, SiWhatsapp } from "@/components/icons/IconRegistry";
import {
  appointmentSubmissionSchema,
  type AppointmentSubmissionInput,
} from "@/lib/validations/appointment";
import { buildWhatsAppBookingMessage } from "@/lib/utils/whatsapp";
import type { BrandKey, EnquiryType, SiteSettingsRow } from "@/types/database";
import { cn } from "@/lib/utils/cn";

type SubmissionSuccess = {
  referenceCode: string;
  whatsappHref: string;
};

export function AppointmentForm({
  settings,
  categories,
  sourcePage = "/",
  brandKey = "mayon",
  defaultEnquiryType = "appointment",
  accentVariant,
  formTitle = "Book Appointment",
  submitLabel = "Send on WhatsApp",
  helperText = "Your enquiry is securely recorded and opens WhatsApp with a clear booking message — just review and tap send. Clinic staff will confirm your slot.",
  consentLabel = "I consent to Mayon Aesthetic Centre storing my contact and enquiry details solely to schedule and coordinate my consultation.",
  defaultCategory = "",
  categoryLabel = "Treatment Category *",
}: {
  settings: SiteSettingsRow;
  categories: string[];
  sourcePage?: string;
  brandKey?: BrandKey;
  defaultEnquiryType?: EnquiryType;
  accentVariant?: BrandKey;
  formTitle?: string;
  submitLabel?: string;
  helperText?: string;
  consentLabel?: string;
  defaultCategory?: string;
  categoryLabel?: string;
}) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmissionSuccess | null>(null);
  const themeKey = accentVariant ?? brandKey;

  const todayIso = new Date().toISOString().split("T")[0] ?? "";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentSubmissionInput>({
    resolver: zodResolver(appointmentSubmissionSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      preferredDate: "",
      preferredTime: "",
      treatmentCategory: defaultCategory,
      notes: "",
      sourcePage,
      brandKey,
      enquiryType: defaultEnquiryType,
      consentAccepted: true,
      website: "",
    },
  });

  const onSubmit = async (values: AppointmentSubmissionInput) => {
    setServerError(null);

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          sourcePage,
          brandKey,
          enquiryType: values.enquiryType ?? defaultEnquiryType,
        }),
      });

      const result = (await response.json()) as {
        error?: string;
        referenceCode?: string;
      };

      if (!response.ok || !result.referenceCode) {
        setServerError(result.error ?? "Could not save your booking request. Please try again.");
        return;
      }

      const encodedText = buildWhatsAppBookingMessage({
        clinicName: settings.clinic_name,
        referenceCode: result.referenceCode,
        name: values.fullName,
        phone: values.phone,
        email: values.email || undefined,
        date: values.preferredDate,
        time: values.preferredTime || undefined,
        category: values.treatmentCategory,
        notes: values.notes || undefined,
      });

      const waBase = settings.whatsapp_url || `https://wa.me/${settings.whatsapp_number}`;
      const whatsappHref = `${waBase}?text=${encodedText}`;

      setSubmitted({
        referenceCode: result.referenceCode,
        whatsappHref,
      });

      window.open(whatsappHref, "_blank", "noopener,noreferrer");
      reset({
        fullName: "",
        phone: "",
        email: "",
        preferredDate: "",
        preferredTime: "",
        treatmentCategory: defaultCategory,
        notes: "",
        sourcePage,
        brandKey,
        enquiryType: defaultEnquiryType,
        consentAccepted: true,
        website: "",
      });
    } catch {
      setServerError("Network error while submitting your enquiry. Please try again or call our clinic.");
    }
  };

  const labelClass =
    "mb-1 block font-body text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#6B7069] sm:mb-1.5 sm:text-[11px] sm:tracking-[0.14em]";

  return (
    <form
      id="booking"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="card-luxury rounded-xl p-3.5 sm:rounded-2xl sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="label-luxury text-[#4F6358]">{formTitle}</p>
        <span className="inline-flex items-center gap-1 font-body text-[10px] text-[#6B7069] sm:gap-1.5 sm:text-[11px]">
          <AppIcon name="CalendarDays" className="h-3 w-3 text-[#C2A36B] sm:h-3.5 sm:w-3.5" />
          <span>Confirmation by clinic staff</span>
        </span>
      </div>

      {submitted ? (
        <div
          role="status"
          className="mt-5 rounded-xl border border-[#234638]/25 bg-[#E1E8DF]/55 p-5 text-[#18382D]"
        >
          <div className="flex items-start gap-3">
            <AppIcon name="CheckCircle2" className="mt-0.5 h-5 w-5 shrink-0 text-[#234638]" />
            <div className="min-w-0 flex-1">
              <p className="font-heading text-[18px] font-semibold">
                Enquiry Recorded · Ref {submitted.referenceCode}
              </p>
              <p className="mt-1.5 font-body text-[13.5px] leading-relaxed text-[#262724]">
                Thank you. Your consultation request is logged as pending clinic confirmation. Please
                review and send your pre-filled WhatsApp message so our team can confirm an
                available date and time.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={submitted.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury btn-luxury-primary focus-luxury px-5 py-2.5 text-[12px]"
                >
                  <SiWhatsapp className="h-4 w-4" aria-hidden />
                  <span>Open WhatsApp Message</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="btn-luxury btn-luxury-outline focus-luxury px-5 py-2.5 text-[12px]"
                >
                  Book Another Slot
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {serverError ? (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-[13px] text-rose-900"
        >
          <AppIcon name="AlertCircle" className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
          <span>{serverError}</span>
        </div>
      ) : null}

      {/* Honeypot anti-spam trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-hp">Leave this empty</label>
        <input id="website-hp" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4">
        <div>
          <label htmlFor="booking-name" className={labelClass}>
            Full Name *
          </label>
          <input
            id="booking-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={errors.fullName ? "true" : "false"}
            aria-describedby={errors.fullName ? "booking-name-err" : undefined}
            className={cn("input-luxury", errors.fullName && "border-rose-500")}
            {...register("fullName")}
          />
          {errors.fullName ? (
            <p id="booking-name-err" role="alert" className="mt-1 font-body text-[12px] text-rose-700">
              {errors.fullName.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="booking-phone" className={labelClass}>
            Phone Number *
          </label>
          <input
            id="booking-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            aria-invalid={errors.phone ? "true" : "false"}
            aria-describedby={errors.phone ? "booking-phone-err" : undefined}
            className={cn("input-luxury", errors.phone && "border-rose-500")}
            {...register("phone")}
          />
          {errors.phone ? (
            <p id="booking-phone-err" role="alert" className="mt-1 font-body text-[12px] text-rose-700">
              {errors.phone.message}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="booking-email" className={labelClass}>
            Email (optional)
          </label>
          <input
            id="booking-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "booking-email-err" : undefined}
            className={cn("input-luxury", errors.email && "border-rose-500")}
            {...register("email")}
          />
          {errors.email ? (
            <p id="booking-email-err" role="alert" className="mt-1 font-body text-[12px] text-rose-700">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label htmlFor="booking-date" className={labelClass}>
            Preferred Date *
          </label>
          <input
            id="booking-date"
            type="date"
            min={todayIso}
            aria-invalid={errors.preferredDate ? "true" : "false"}
            aria-describedby={errors.preferredDate ? "booking-date-err" : undefined}
            className={cn("input-luxury max-w-full min-w-0", errors.preferredDate && "border-rose-500")}
            {...register("preferredDate")}
          />
          {errors.preferredDate ? (
            <p id="booking-date-err" role="alert" className="mt-1 font-body text-[12px] text-rose-700">
              {errors.preferredDate.message}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label htmlFor="booking-time" className={labelClass}>
            Preferred Time (optional)
          </label>
          <input
            id="booking-time"
            type="time"
            aria-invalid={errors.preferredTime ? "true" : "false"}
            aria-describedby={errors.preferredTime ? "booking-time-err" : undefined}
            className={cn("input-luxury max-w-full min-w-0", errors.preferredTime && "border-rose-500")}
            {...register("preferredTime")}
          />
          {errors.preferredTime ? (
            <p id="booking-time-err" role="alert" className="mt-1 font-body text-[12px] text-rose-700">
              {errors.preferredTime.message}
            </p>
          ) : null}
        </div>

        <div className="min-w-0 sm:col-span-2">
          <label htmlFor="booking-category" className={labelClass}>
            {categoryLabel}
          </label>
          <select
            id="booking-category"
            aria-invalid={errors.treatmentCategory ? "true" : "false"}
            aria-describedby={errors.treatmentCategory ? "booking-cat-err" : undefined}
            className={cn("input-luxury max-w-full min-w-0 truncate", errors.treatmentCategory && "border-rose-500")}
            {...register("treatmentCategory")}
          >
            <option value="">Select a category first</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.treatmentCategory ? (
            <p id="booking-cat-err" role="alert" className="mt-1 font-body text-[12px] text-rose-700">
              {errors.treatmentCategory.message}
            </p>
          ) : null}
        </div>

        {brandKey === "academy" ? (
          <div className="sm:col-span-2">
            <label htmlFor="booking-enquiry-type" className={labelClass}>
              Enquiry Purpose
            </label>
            <select id="booking-enquiry-type" className="input-luxury" {...register("enquiryType")}>
              <option value="admission">Apply for Fellowship / Admission</option>
              <option value="brochure">Request Course Brochure & Fees</option>
              <option value="masterclass">Upcoming Masterclasses</option>
              <option value="workshop">Individual Skill Workshop</option>
            </select>
          </div>
        ) : null}

        <div className="sm:col-span-2">
          <label htmlFor="booking-notes" className={labelClass}>
            Notes
          </label>
          <textarea
            id="booking-notes"
            rows={2}
            placeholder="Concerns, allergies, anything we should know…"
            aria-invalid={errors.notes ? "true" : "false"}
            className={cn("input-luxury min-h-[78px] resize-y", errors.notes && "border-rose-500")}
            {...register("notes")}
          />
          {errors.notes ? (
            <p role="alert" className="mt-1 font-body text-[12px] text-rose-700">
              {errors.notes.message}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#DDDCD5] bg-[#F8F5EF]/70 p-2.5 sm:gap-3 sm:p-3">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#DDDCD5] accent-[#234638] sm:h-5 sm:w-5"
              {...register("consentAccepted")}
            />
            <span className="font-body text-[11px] leading-snug text-[#262724]/85 sm:text-[12.5px] sm:leading-relaxed">
              {consentLabel}
            </span>
          </label>
          {errors.consentAccepted ? (
            <p role="alert" className="mt-1 font-body text-[12px] text-rose-700">
              {errors.consentAccepted.message}
            </p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          "btn-luxury focus-luxury mt-4 min-h-[42px] w-full px-6 text-white sm:mt-5 sm:min-h-[46px] sm:w-auto sm:px-8 disabled:opacity-60",
          themeKey === "elara"
            ? "bg-[#3A0642] hover:bg-[#240329] shadow-[0_12px_28px_rgba(58,6,66,0.22)]"
            : themeKey === "academy"
              ? "bg-[#0B3C7A] hover:bg-[#062652] shadow-[0_12px_28px_rgba(11,60,122,0.22)]"
              : "btn-luxury-primary"
        )}
      >
        <SiWhatsapp className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
        <span>{isSubmitting ? "Recording Enquiry…" : submitLabel}</span>
      </button>

      <p className="mt-2 font-body text-[10.5px] leading-snug text-[#6B7069] sm:mt-2.5 sm:text-[12px] sm:leading-relaxed">{helperText}</p>
    </form>
  );
}
