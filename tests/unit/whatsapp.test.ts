import { describe, expect, it } from "vitest";
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppConciergeMessage,
  buildWhatsAppLeadMessage,
  buildWhatsAppQuickBookMessage,
  validateIndianPhoneNumber,
} from "@/lib/utils/whatsapp";
import {
  getBrandConciergeTopics,
  resolveConciergeUserQuery,
} from "@/lib/utils/chat-concierge";
import { DEFAULT_SITE_SETTINGS } from "@/config/defaults";
import {
  DEFAULT_ACADEMY_SITE_SETTINGS,
  DEFAULT_ELARA_SITE_SETTINGS,
} from "@/config/brands";

describe("validateIndianPhoneNumber", () => {
  it("accepts valid 10-digit Indian mobile numbers starting with 6-9", () => {
    expect(validateIndianPhoneNumber("7200605707")).toEqual({
      valid: true,
      normalized: "+917200605707",
      display: "72006 05707",
    });
    expect(validateIndianPhoneNumber("+91 98401 12345")).toEqual({
      valid: true,
      normalized: "+919840112345",
      display: "98401 12345",
    });
    expect(validateIndianPhoneNumber("09876543210")).toEqual({
      valid: true,
      normalized: "+919876543210",
      display: "98765 43210",
    });
  });

  it("rejects numbers starting below 6 or invalid lengths", () => {
    expect(validateIndianPhoneNumber("1234567890").valid).toBe(false);
    expect(validateIndianPhoneNumber("98765").valid).toBe(false);
    expect(validateIndianPhoneNumber("").valid).toBe(false);
  });
});

describe("WhatsApp message formatters", () => {
  it("formats booking message with reference code and safe text", () => {
    const encoded = buildWhatsAppBookingMessage({
      clinicName: "Mayon Aesthetic Centre",
      referenceCode: "MAY-2026-000101",
      name: "Ananya Rao",
      phone: "+919840112345",
      email: "ananya@example.com",
      date: "2099-05-20",
      time: "14:30",
      category: "Skin Rejuvenation",
      notes: "Consultation for glow peel",
    });
    const decoded = decodeURIComponent(encoded);
    expect(decoded).toContain("Enquiry Reference: MAY-2026-000101");
    expect(decoded).toContain("Name: Ananya Rao");
    expect(decoded).toContain("Preferred time: 2:30 PM");
    expect(decoded).toContain("Treatment: Skin Rejuvenation");
    expect(decoded).toContain("Prior appointment is mandatory");
  });

  it("formats quick-book message with custom template replacement", () => {
    const encoded = buildWhatsAppQuickBookMessage(
      "Mayon Feather Brows",
      "Mayon Aesthetic Centre",
      "Hello clinic, please share slots for {treatment}."
    );
    expect(decodeURIComponent(encoded)).toBe(
      "Hello clinic, please share slots for Mayon Feather Brows."
    );
  });

  it("formats lead concierge message cleanly", () => {
    const decoded = decodeURIComponent(
      buildWhatsAppLeadMessage({
        name: "Priya\u0007",
        phone: "+917200605707",
        topic: "Feather Brows",
        referenceCode: "ELR-2026-00012",
      })
    );
    expect(decoded).toContain("Name: Priya");
    expect(decoded).toContain("Phone: +917200605707");
    expect(decoded).toContain("Feather Brows");
    expect(decoded).toContain("Enquiry Reference: ELR-2026-00012");
  });

  it("formats custom concierge question cleanly", () => {
    const decoded = decodeURIComponent(
      buildWhatsAppConciergeMessage({
        clinicName: "MAP Academy",
        topic: "Fellowship Programmes",
        question: "Next Chennai batch schedule?",
      })
    );
    expect(decoded).toContain("Hi MAP Academy");
    expect(decoded).toContain("Fellowship Programmes");
    expect(decoded).toContain("My Question: Next Chennai batch schedule?");
  });
});

describe("Brand WhatsApp Concierge", () => {
  it("generates brand-specific topics and resolves queries dynamically", () => {
    const mayonTopics = getBrandConciergeTopics("mayon", DEFAULT_SITE_SETTINGS);
    const elaraTopics = getBrandConciergeTopics("elara", DEFAULT_ELARA_SITE_SETTINGS);
    const academyTopics = getBrandConciergeTopics("academy", DEFAULT_ACADEMY_SITE_SETTINGS);

    expect(mayonTopics.some((t) => t.label === "Skin Rejuvenation")).toBe(true);
    expect(elaraTopics.some((t) => t.label === "Feather Brows & PMU")).toBe(true);
    expect(academyTopics.some((t) => t.label === "Fellowship Programmes")).toBe(true);

    const hoursMatch = resolveConciergeUserQuery(
      "What are studio timings?",
      "elara",
      DEFAULT_ELARA_SITE_SETTINGS,
      elaraTopics
    );
    expect(hoursMatch.kind).toBe("answer");
    if (hoursMatch.kind === "answer") {
      expect(hoursMatch.replyText).toContain("10.30am to 7.30pm");
    }

    const phoneMatch = resolveConciergeUserQuery(
      "9840123456",
      "mayon",
      DEFAULT_SITE_SETTINGS,
      mayonTopics
    );
    expect(phoneMatch.kind).toBe("phone_detected");
  });
});
