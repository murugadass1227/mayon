import { describe, expect, it } from "vitest";
import { appointmentSubmissionSchema } from "@/lib/validations/appointment";
import { seoSettingsSchema, siteSettingsSchema, treatmentSchema } from "@/lib/validations/cms";
import { DEFAULT_SITE_SETTINGS } from "@/config/defaults";

describe("Appointment Zod schema", () => {
  const futureDate = "2099-09-15";

  it("accepts a valid consultation submission", () => {
    const parsed = appointmentSubmissionSchema.safeParse({
      fullName: "Meera Krishnan",
      phone: "9840012345",
      email: "meera@example.com",
      preferredDate: futureDate,
      preferredTime: "11:00",
      treatmentCategory: "Skin",
      notes: "First visit",
      sourcePage: "/contact",
      consentAccepted: true,
      website: "",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects past dates, missing consent, and honeypot entries", () => {
    expect(
      appointmentSubmissionSchema.safeParse({
        fullName: "Meera Krishnan",
        phone: "9840012345",
        preferredDate: "2020-01-01",
        treatmentCategory: "Skin",
        consentAccepted: true,
      }).success
    ).toBe(false);

    expect(
      appointmentSubmissionSchema.safeParse({
        fullName: "Meera Krishnan",
        phone: "9840012345",
        preferredDate: futureDate,
        treatmentCategory: "Skin",
        consentAccepted: false,
      }).success
    ).toBe(false);

    expect(
      appointmentSubmissionSchema.safeParse({
        fullName: "Meera Krishnan",
        phone: "9840012345",
        preferredDate: futureDate,
        treatmentCategory: "Skin",
        consentAccepted: true,
        website: "https://spam.bot",
      }).success
    ).toBe(false);
  });
});

describe("CMS Zod schemas", () => {
  it("validates default clinic site settings without errors", () => {
    const parsed = siteSettingsSchema.safeParse(DEFAULT_SITE_SETTINGS);
    expect(parsed.success).toBe(true);
  });

  it("rejects invalid slug or unsafe URLs in treatments and SEO settings", () => {
    expect(
      treatmentSchema.safeParse({
        slug: "Invalid Slug!",
        name: "HydraFacial",
        category_id: "00000000-0000-4000-8000-000000000001",
        short_description: "Short copy",
        full_description: "Approved medical treatment description.",
      }).success
    ).toBe(false);

    expect(
      seoSettingsSchema.safeParse({
        id: "00000000-0000-4000-8000-000000000002",
        meta_title: "Mayon Services",
        meta_description: "Dermatologist-led skin, hair, foot and laser therapies in Chennai.",
        keywords: "aesthetic clinic chennai",
        canonical_url: "javascript:alert(1)",
        og_title: "Mayon Services",
        og_description: "Explore treatments.",
        og_image_url: "/images/hero.jpg",
        allow_indexing: true,
      }).success
    ).toBe(false);
  });
});
