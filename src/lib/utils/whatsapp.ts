import { sanitizePlainText } from "@/lib/security/sanitize";

export const DEFAULT_WHATSAPP_URL = "https://wa.me/917200605707";
export const DEFAULT_CLINIC_NAME = "Mayon Aesthetic Centre";

export function formatPreferredDate(isoDate: string): string {
  const d = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatPreferredTime(time: string): string {
  const [hourStr, minuteStr] = time.split(":");
  const hour = Number(hourStr);
  const minute = Number(minuteStr);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return time;
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${hour12}:${String(minute).padStart(2, "0")} ${period}`;
}

function encodeWhatsAppMessage(lines: Array<string | null | undefined>): string {
  return encodeURIComponent(
    lines
      .filter((line): line is string => Boolean(line !== null && line !== undefined))
      .join("\n")
  );
}

export function buildWhatsAppQuickBookMessage(
  treatment: string,
  clinicName = DEFAULT_CLINIC_NAME,
  customTemplate?: string
): string {
  const cleanTreatment = sanitizePlainText(treatment, 120);
  if (customTemplate?.trim()) {
    return encodeURIComponent(
      sanitizePlainText(customTemplate, 700).replaceAll("{treatment}", cleanTreatment)
    );
  }
  return encodeWhatsAppMessage([
    `Hi ${clinicName},`,
    "",
    `I'd like to book an appointment for *${cleanTreatment}*.`,
    "",
    "Could you please share your available dates and times?",
    "",
    "Thank you.",
  ]);
}

export function buildWhatsAppBookingMessage(data: {
  clinicName?: string;
  referenceCode?: string;
  name: string;
  phone: string;
  email?: string;
  date: string;
  time?: string;
  category: string;
  notes?: string;
}): string {
  const clinicName = sanitizePlainText(data.clinicName ?? DEFAULT_CLINIC_NAME, 100);
  const reference = data.referenceCode ? sanitizePlainText(data.referenceCode, 40) : "";
  const name = sanitizePlainText(data.name, 80);
  const phone = sanitizePlainText(data.phone, 24);
  const email = data.email ? sanitizePlainText(data.email, 120) : "";
  const category = sanitizePlainText(data.category, 100);
  const notes = data.notes ? sanitizePlainText(data.notes, 400) : "";

  return encodeWhatsAppMessage([
    `Hi ${clinicName},`,
    "",
    "I'd like to book a consultation. Here are my details:",
    "",
    reference ? `Enquiry Reference: ${reference}` : null,
    `Name: ${name}`,
    `Phone: ${phone}`,
    email ? `Email: ${email}` : null,
    `Preferred date: ${formatPreferredDate(data.date)}`,
    data.time ? `Preferred time: ${formatPreferredTime(data.time)}` : null,
    `Treatment: ${category}`,
    notes ? `Notes: ${notes}` : null,
    "",
    "Prior appointment is mandatory — please confirm my slot when possible.",
    "",
    "Thank you.",
  ]);
}

export type IndianPhoneValidation = {
  valid: boolean;
  normalized: string;
  display: string;
  error?: string;
};

/** Validates Indian mobile numbers (10 digits, starts with 6–9). Accepts +91 / 91 / leading 0. */
export function validateIndianPhoneNumber(input: string): IndianPhoneValidation {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, normalized: "", display: "", error: "Please enter your mobile number." };
  }

  let digits = trimmed.replace(/\D/g, "");

  if (digits.length > 10) {
    if (digits.startsWith("91") && digits.length === 12) {
      digits = digits.slice(2);
    } else if (digits.startsWith("0") && digits.length === 11) {
      digits = digits.slice(1);
    } else {
      return {
        valid: false,
        normalized: "",
        display: "",
        error: "Please enter a valid 10-digit mobile number.",
      };
    }
  }

  if (digits.length !== 10) {
    return {
      valid: false,
      normalized: "",
      display: "",
      error: "Please enter a valid 10-digit mobile number.",
    };
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return {
      valid: false,
      normalized: "",
      display: "",
      error: "Mobile number must start with 6, 7, 8, or 9.",
    };
  }

  const display = `${digits.slice(0, 5)} ${digits.slice(5)}`;

  return {
    valid: true,
    normalized: `+91${digits}`,
    display,
  };
}

export function buildWhatsAppLeadMessage(
  data: { name: string; phone: string; topic?: string; referenceCode?: string },
  clinicName = DEFAULT_CLINIC_NAME
): string {
  const cleanTopic = data.topic ? sanitizePlainText(data.topic, 120) : "";
  const cleanRef = data.referenceCode ? sanitizePlainText(data.referenceCode, 40) : "";

  return encodeWhatsAppMessage([
    `Hi ${sanitizePlainText(clinicName, 100)},`,
    "",
    cleanTopic
      ? `I'd like assistance with *${cleanTopic}* via your WhatsApp Concierge.`
      : "I'm interested in your services and would love to know more.",
    "",
    cleanRef ? `Enquiry Reference: ${cleanRef}` : null,
    `Name: ${sanitizePlainText(data.name, 80)}`,
    `Phone: ${sanitizePlainText(data.phone, 24)}`,
    "",
    "Please reach out when convenient. Thank you.",
  ]);
}

export function buildWhatsAppConciergeMessage(data: {
  clinicName?: string;
  topic?: string;
  question?: string;
}): string {
  const clinicName = sanitizePlainText(data.clinicName ?? DEFAULT_CLINIC_NAME, 100);
  const topic = data.topic ? sanitizePlainText(data.topic, 120) : "";
  const question = data.question ? sanitizePlainText(data.question, 400) : "";

  return encodeWhatsAppMessage([
    `Hi ${clinicName},`,
    "",
    topic ? `Topic: *${topic}*` : null,
    question ? `My Question: ${question}` : "I'd like to speak with your team regarding appointments and details.",
    "",
    "Could you please assist me? Thank you.",
  ]);
}
