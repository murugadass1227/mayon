import { FadeIn } from "@/components/animations";
import { AppIcon, SiGooglemaps } from "@/components/icons/IconRegistry";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { SectionHeader } from "@/components/website/SectionPrimitives";
import type { SectionWithItems } from "@/config/defaults";
import type { SiteSettingsRow } from "@/types/database";
import { sanitizeUrl } from "@/lib/security/sanitize";

export function BookingSection({
  section,
  settings,
  sourcePage = "/",
}: {
  section: SectionWithItems;
  settings: SiteSettingsRow;
  sourcePage?: string;
}) {
  const meta = (section.metadata ?? {}) as Record<string, string | undefined>;
  const categories = settings.booking_categories?.length
    ? settings.booking_categories
    : [
        "Permanent Makeup",
        "Skin Rejuvenation",
        "Hair & Scalp",
        "Laser Therapies",
        "Heel & Foot Care",
        "Body Contouring",
        "General Consultation",
      ];

  const mapsEmbed = sanitizeUrl(settings.maps_embed_url);
  const mapsUrl = sanitizeUrl(settings.maps_url);

  return (
    <section id="contact" className="relative overflow-hidden bg-[#F8F5EF] section-space">
      <div className="container-luxury relative">
        <FadeIn>
          <SectionHeader
            eyebrow={section.eyebrow || "Book & Visit"}
            title={section.title || "Reserve your consultation and find us in Velachery."}
            description={section.description}
          />
          {section.subtitle ? (
            <p className="mt-2.5 inline-flex items-center gap-2 font-body text-[13px] font-medium text-[#234638]">
              <AppIcon name="Clock" className="h-3.5 w-3.5 text-[#C2A36B]" />
              <span>{section.subtitle}</span>
            </p>
          ) : null}
        </FadeIn>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          <FadeIn delay={0.05} className="lg:col-span-7">
            <AppointmentForm
              settings={settings}
              categories={categories}
              sourcePage={sourcePage}
              formTitle={meta.form_title || "Book Appointment"}
              submitLabel={section.primary_cta_label || "Send on WhatsApp"}
              helperText={meta.helper_text}
              consentLabel={meta.consent_label}
            />
          </FadeIn>

          <FadeIn delay={0.1} className="flex flex-col gap-3.5 sm:gap-5 lg:col-span-5">
            <div className="card-luxury rounded-xl p-4 sm:rounded-2xl sm:p-7">
              <p className="label-luxury text-[#4F6358]">Find Us</p>
              <p className="mt-2.5 flex items-start gap-2 font-body text-[12.5px] leading-[1.6] text-[#262724] sm:mt-3 sm:gap-2.5 sm:text-[14px] sm:leading-[1.7]">
                <AppIcon name="MapPin" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2A36B] sm:mt-1 sm:h-4 sm:w-4" />
                <span>{settings.address}</span>
              </p>

              <div className="mt-3 space-y-2 border-t border-[#DDDCD5] pt-3 font-body text-[12.5px] text-[#262724] sm:mt-4 sm:space-y-3 sm:pt-4 sm:text-[14px]">
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <AppIcon name="Phone" className="h-3.5 w-3.5 shrink-0 text-[#234638] sm:h-4 sm:w-4" />
                  <a
                    href={`tel:${settings.phone}`}
                    className="underline-luxury focus-luxury rounded font-medium hover:text-[#234638]"
                  >
                    {settings.phone_display}
                  </a>
                </div>
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <AppIcon name="Mail" className="h-3.5 w-3.5 shrink-0 text-[#234638] sm:h-4 sm:w-4" />
                  <a
                    href={`mailto:${settings.email}`}
                    className="underline-luxury focus-luxury break-all rounded font-medium hover:text-[#234638]"
                  >
                    {settings.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <AppIcon name="Clock" className="h-3.5 w-3.5 shrink-0 text-[#234638] sm:h-4 sm:w-4" />
                  <span>{settings.clinic_hours}</span>
                </div>
              </div>

              {mapsUrl ? (
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury btn-luxury-outline focus-luxury mt-4 w-full px-5 sm:mt-5 sm:w-auto sm:px-6"
                >
                  <SiGooglemaps className="h-3.5 w-3.5 text-[#234638] sm:h-4 sm:w-4" aria-hidden />
                  <span>Open In Google Maps</span>
                </a>
              ) : null}
            </div>

            {mapsEmbed ? (
              <div className="overflow-hidden rounded-xl border border-[#DDDCD5] bg-white shadow-sm sm:rounded-2xl">
                <iframe
                  title={`${settings.clinic_name} location map`}
                  src={mapsEmbed}
                  className="h-[195px] w-full sm:h-[260px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : null}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
