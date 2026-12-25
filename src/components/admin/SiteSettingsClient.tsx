"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateSiteSettingsAction } from "@/actions/cms";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { AppIcon } from "@/components/icons/IconRegistry";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { MediaPickerField } from "@/components/admin/MediaPickerField";
import type { SiteSettingsRow } from "@/types/database";

export function SiteSettingsClient({
  settings,
  adminEmail,
  adminRole,
}: {
  settings: SiteSettingsRow;
  adminEmail: string;
  adminRole: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [form, setForm] = useState({
    clinic_name: settings.clinic_name,
    brand_tagline: settings.brand_tagline,
    phone: settings.phone,
    phone_display: settings.phone_display,
    ivr_phone: settings.ivr_phone,
    ivr_phone_display: settings.ivr_phone_display,
    whatsapp_number: settings.whatsapp_number,
    whatsapp_url: settings.whatsapp_url,
    email: settings.email,
    address: settings.address,
    address_short: settings.address_short,
    clinic_hours: settings.clinic_hours,
    maps_url: settings.maps_url,
    maps_embed_url: settings.maps_embed_url,
    logo_url: settings.logo_url,
    logo_alt: settings.logo_alt,
    chat_avatar_url: settings.chat_avatar_url,
    about_logo_url: settings.about_logo_url,
    chat_widget_enabled: settings.chat_widget_enabled,
    enquiry_retention_days: settings.enquiry_retention_days,
  });

  const [logoIvoryUrl, setLogoIvoryUrl] = useState(
    String(settings.metadata?.logo_ivory_url ?? "")
  );
  const [handFootBannerUrl, setHandFootBannerUrl] = useState(
    String(settings.metadata?.hand_foot_banner_url ?? "")
  );

  const [bookingCategoriesText, setBookingCategoriesText] = useState(
    (settings.booking_categories ?? []).join("\n")
  );
  const [chatIntroText, setChatIntroText] = useState(
    (settings.chat_intro_messages ?? []).join("\n")
  );

  const [brochureUrl, setBrochureUrl] = useState(
    String(settings.metadata?.brochure_url ?? "")
  );
  const [secondaryEmailsText, setSecondaryEmailsText] = useState(
    Array.isArray(settings.metadata?.secondary_emails)
      ? (settings.metadata.secondary_emails as string[]).join("\n")
      : ""
  );

  // Optional Administrator TOTP MFA setup
  const [mfaQr, setMfaQr] = useState<string | null>(null);
  const [mfaFactorId, setMfaFactorId] = useState<string | null>(null);
  const [mfaVerifyCode, setMfaVerifyCode] = useState("");
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmSaveOpen(true);
  };

  const executeSave = () => {
    startTransition(async () => {
      const nextMetadata = { ...(settings.metadata ?? {}) };
      nextMetadata.logo_ivory_url = logoIvoryUrl.trim();
      if (settings.brand_key === "elara") {
        nextMetadata.hand_foot_banner_url = handFootBannerUrl.trim();
      }
      if (settings.brand_key === "academy") {
        nextMetadata.brochure_url = brochureUrl.trim();
        nextMetadata.secondary_emails = secondaryEmailsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
      }

      const res = await updateSiteSettingsAction({
        ...settings,
        ...form,
        metadata: nextMetadata,
        booking_categories: bookingCategoriesText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        chat_intro_messages: chatIntroText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      });

      if (res.error) toast.error(res.error);
      else {
        toast.success("Website settings saved and revalidated.");
        setConfirmSaveOpen(false);
        router.refresh();
      }
    });
  };

  const handleEnrollMfa = async () => {
    try {
      const supabase = createBrowserSupabaseClient();
      const { data, error } = await supabase.auth.mfa.enroll({
        factorType: "totp",
        friendlyName: "Mayon Admin Authenticator",
      });
      if (error || !data) {
        toast.error(error?.message ?? "Unable to initialize MFA setup.");
        return;
      }
      setMfaFactorId(data.id);
      setMfaQr(data.totp.qr_code);
    } catch {
      toast.error("Unable to initialize MFA setup.");
    }
  };

  const handleVerifyMfa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mfaFactorId) return;
    try {
      const supabase = createBrowserSupabaseClient();
      const { data: chal, error: chalErr } = await supabase.auth.mfa.challenge({
        factorId: mfaFactorId,
      });
      if (chalErr || !chal) {
        toast.error(chalErr?.message ?? "Failed to start challenge.");
        return;
      }
      const { error: verErr } = await supabase.auth.mfa.verify({
        factorId: mfaFactorId,
        challengeId: chal.id,
        code: mfaVerifyCode.trim(),
      });
      if (verErr) {
        toast.error(verErr.message);
        return;
      }
      toast.success("Two-factor authentication enabled for your admin account!");
      setMfaQr(null);
      setMfaFactorId(null);
      setMfaVerifyCode("");
    } catch {
      toast.error("Verification failed.");
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-[#DDDCD5] bg-white p-5 shadow-xs sm:p-6"
      >
        <h2 className="font-heading text-[22px] font-semibold text-[#262724]">
          Clinic Contact, Hours, WhatsApp & General Settings
        </h2>
        <p className="mt-1 font-body text-[13px] text-[#6B7069]">
          Changes propagate across Header, Footer, Booking Form, Contact Page, Schema.org JSON-LD,
          and Chat Widget.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Clinic Name *
            </label>
            <input
              required
              value={form.clinic_name}
              onChange={(e) => setForm((f) => ({ ...f, clinic_name: e.target.value }))}
              className="input-luxury"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Brand Tagline
            </label>
            <input
              value={form.brand_tagline}
              onChange={(e) => setForm((f) => ({ ...f, brand_tagline: e.target.value }))}
              className="input-luxury"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Clinic Phone (tel:) *
            </label>
            <input
              required
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              className="input-luxury"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Phone Display *
            </label>
            <input
              required
              value={form.phone_display}
              onChange={(e) => setForm((f) => ({ ...f, phone_display: e.target.value }))}
              className="input-luxury"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Header IVR Phone (tel:)
            </label>
            <input
              value={form.ivr_phone}
              onChange={(e) => setForm((f) => ({ ...f, ivr_phone: e.target.value }))}
              className="input-luxury"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              IVR Display
            </label>
            <input
              value={form.ivr_phone_display}
              onChange={(e) => setForm((f) => ({ ...f, ivr_phone_display: e.target.value }))}
              className="input-luxury"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              WhatsApp Number (digits only) *
            </label>
            <input
              required
              value={form.whatsapp_number}
              onChange={(e) => setForm((f) => ({ ...f, whatsapp_number: e.target.value }))}
              className="input-luxury"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              WhatsApp Base URL *
            </label>
            <input
              required
              value={form.whatsapp_url}
              onChange={(e) => setForm((f) => ({ ...f, whatsapp_url: e.target.value }))}
              className="input-luxury"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Clinic Email *
            </label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="input-luxury"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Working Hours *
            </label>
            <input
              required
              value={form.clinic_hours}
              onChange={(e) => setForm((f) => ({ ...f, clinic_hours: e.target.value }))}
              className="input-luxury"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Full Clinic Address *
            </label>
            <input
              required
              value={form.address}
              onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
              className="input-luxury"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Short Address (Footer) *
            </label>
            <input
              required
              value={form.address_short}
              onChange={(e) => setForm((f) => ({ ...f, address_short: e.target.value }))}
              className="input-luxury"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Enquiry Data Retention (Days)
            </label>
            <input
              type="number"
              min={30}
              max={3650}
              value={form.enquiry_retention_days}
              onChange={(e) =>
                setForm((f) => ({ ...f, enquiry_retention_days: Number(e.target.value) }))
              }
              className="input-luxury"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Google Maps Link *
            </label>
            <input
              required
              value={form.maps_url}
              onChange={(e) => setForm((f) => ({ ...f, maps_url: e.target.value }))}
              className="input-luxury"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Google Maps Embed Iframe URL *
            </label>
            <input
              required
              value={form.maps_embed_url}
              onChange={(e) => setForm((f) => ({ ...f, maps_embed_url: e.target.value }))}
              className="input-luxury"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Booking Form Categories (one per line)
            </label>
            <textarea
              rows={5}
              value={bookingCategoriesText}
              onChange={(e) => setBookingCategoriesText(e.target.value)}
              className="input-luxury text-[13px]"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Floating Chat Intro Messages (one per line, **bold** supported)
            </label>
            <textarea
              rows={5}
              value={chatIntroText}
              onChange={(e) => setChatIntroText(e.target.value)}
              className="input-luxury text-[13px]"
            />
          </div>

          <MediaPickerField
            label="Primary Header Logo"
            brandKey={settings.brand_key}
            value={form.logo_url}
            onChange={(url) => setForm((f) => ({ ...f, logo_url: url }))}
            altValue={form.logo_alt}
            onAltChange={(alt) => setForm((f) => ({ ...f, logo_alt: alt }))}
            bucket="branding"
            allowClear={false}
          />

          <MediaPickerField
            label="Footer Logo (Light/Ivory Override)"
            brandKey={settings.brand_key}
            value={logoIvoryUrl}
            onChange={setLogoIvoryUrl}
            bucket="branding"
          />

          <MediaPickerField
            label="Chat Widget Avatar"
            brandKey={settings.brand_key}
            value={form.chat_avatar_url}
            onChange={(url) => setForm((f) => ({ ...f, chat_avatar_url: url }))}
            bucket="branding"
          />

          <MediaPickerField
            label={
              settings.brand_key === "academy"
                ? "MAP Academy Hero Crest Emblem"
                : "About Page Brand Emblem"
            }
            brandKey={settings.brand_key}
            value={form.about_logo_url}
            onChange={(url) => setForm((f) => ({ ...f, about_logo_url: url }))}
            bucket="branding"
          />

          {settings.brand_key === "elara" ? (
            <MediaPickerField
              label="MayonElara Hand & Foot Care Suite Banner"
              brandKey="elara"
              value={handFootBannerUrl}
              onChange={setHandFootBannerUrl}
              bucket="treatment-images"
            />
          ) : null}

          {settings.brand_key === "academy" ? (
            <>
              <MediaPickerField
                label="MAP Academy Course Brochure PDF URL"
                brandKey="academy"
                value={brochureUrl}
                onChange={setBrochureUrl}
                bucket="general-media"
                accept="application/pdf"
              />
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                  Secondary Admissions Emails (one per line)
                </label>
                <textarea
                  rows={4}
                  value={secondaryEmailsText}
                  onChange={(e) => setSecondaryEmailsText(e.target.value)}
                  className="input-luxury text-[13px]"
                />
              </div>
            </>
          ) : null}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#DDDCD5] pt-4">
          <label className="flex items-center gap-2.5 text-[13.5px]">
            <input
              type="checkbox"
              checked={form.chat_widget_enabled}
              onChange={(e) =>
                setForm((f) => ({ ...f, chat_widget_enabled: e.target.checked }))
              }
              className="h-4 w-4 accent-[#234638]"
            />
            <span>Enable Floating WhatsApp Chat Widget</span>
          </label>

          <button
            type="submit"
            disabled={isPending}
            className="btn-luxury btn-luxury-primary px-7 text-[12px]"
          >
            {isPending ? "Saving…" : "Save Website Settings"}
          </button>
        </div>
      </form>

      <ConfirmDialog
        open={confirmSaveOpen}
        onOpenChange={setConfirmSaveOpen}
        title="Save Website Settings?"
        description={`Publish updated contact info, logos, hours, and settings for ${settings.clinic_name}? Changes apply immediately across the live website.`}
        confirmLabel="Save & Publish"
        destructive={false}
        loading={isPending}
        onConfirm={executeSave}
      />

      {/* Administrator Security & Optional MFA */}
      <div className="rounded-2xl border border-[#DDDCD5] bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-[20px] font-semibold text-[#262724]">
              Administrator Security & Multi-Factor Authentication
            </h2>
            <p className="mt-1 font-body text-[13px] text-[#6B7069]">
              Signed in as <strong>{adminEmail}</strong> ({adminRole.replace("_", " ")}).
            </p>
          </div>
          {!mfaQr ? (
            <button
              type="button"
              onClick={handleEnrollMfa}
              className="btn-luxury btn-luxury-outline px-5 text-[12px]"
            >
              <AppIcon name="ShieldCheck" className="h-4 w-4 text-[#234638]" />
              <span>Enable TOTP Authenticator MFA</span>
            </button>
          ) : null}
        </div>

        {mfaQr ? (
          <form
            onSubmit={handleVerifyMfa}
            className="mt-5 flex flex-col gap-5 rounded-xl border border-[#DDDCD5] bg-[#F8F5EF]/60 p-5 sm:flex-row sm:items-center"
          >
            {/* Supabase MFA enroll returns an inline SVG data URI */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={mfaQr}
              alt="Scan QR code with authenticator app"
              className="h-40 w-40 rounded-lg border border-[#DDDCD5] bg-white p-2"
            />
            <div className="flex-1 space-y-3">
              <p className="font-body text-[13.5px] text-[#262724]">
                Scan this QR code in Google Authenticator, 1Password, or Authy, then enter the
                6-digit code below to activate MFA.
              </p>
              <input
                required
                inputMode="numeric"
                maxLength={6}
                value={mfaVerifyCode}
                onChange={(e) => setMfaVerifyCode(e.target.value.replace(/\D/g, ""))}
                placeholder="6-digit code"
                className="input-luxury max-w-xs tracking-[0.3em]"
              />
              <div className="flex gap-2">
                <button type="submit" className="btn-luxury btn-luxury-primary px-5 text-[12px]">
                  Verify & Enable MFA
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMfaQr(null);
                    setMfaFactorId(null);
                  }}
                  className="btn-luxury btn-luxury-outline px-5 text-[12px]"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        ) : null}
      </div>
    </div>
  );
}
