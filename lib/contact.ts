export const CLINIC = {
  name: "Mayon Aesthetic Centre",
  phone: "+917200605707",
  phoneDisplay: "+91 72006 05707",
  ivrPhone: "08044481920",
  ivrPhoneDisplay: "080-44481920",
  email: "mayonaestheticcentre@gmail.com",
  address: "1st Floor, Lingavel Towers, Velachery Bypass Rd, Velachery, Chennai, Tamil Nadu 600042",
  addressShort: "Velachery, Chennai",
  mapsUrl: "https://maps.google.com/?q=Mayon+Aesthetic+Centre+Velachery+Chennai",
  whatsappUrl: "https://wa.me/917200605707",
  hours: "Mon–Sat · 10:30 – 07:30",
} as const;

function formatPreferredDate(isoDate: string): string {
  const d = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatPreferredTime(time: string): string {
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
      .filter((line): line is string => Boolean(line))
      .join("\n")
  );
}

/** Navbar / quick action — general consultation booking. */
export function buildWhatsAppNavBookMessage(): string {
  return encodeWhatsAppMessage([
    `Hi ${CLINIC.name},`,
    "",
    "I'd like to book a consultation.",
    "",
    "Could you please share your available dates and times?",
    "",
    "Thank you.",
  ]);
}

/** Quick book from a treatment card (category only). */
export function buildWhatsAppQuickBookMessage(treatment: string): string {
  return encodeWhatsAppMessage([
    `Hi ${CLINIC.name},`,
    "",
    `I'd like to book an appointment for *${treatment}*.`,
    "",
    "Could you please share your available dates and times?",
    "",
    "Thank you.",
  ]);
}

export function buildWhatsAppBookingMessage(data: {
  name: string;
  phone: string;
  email?: string;
  date: string;
  time?: string;
  category: string;
  notes?: string;
}): string {
  return encodeWhatsAppMessage([
    `Hi ${CLINIC.name},`,
    "",
    "I'd like to book a consultation. Here are my details:",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.email ? `Email: ${data.email}` : null,
    `Preferred date: ${formatPreferredDate(data.date)}`,
    data.time ? `Preferred time: ${formatPreferredTime(data.time)}` : null,
    `Treatment: ${data.category}`,
    data.notes ? `Notes: ${data.notes}` : null,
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

export function buildWhatsAppLeadMessage(data: { name: string; phone: string }): string {
  return encodeWhatsAppMessage([
    `Hi ${CLINIC.name},`,
    "",
    "I'm interested in your treatments and would love to know more.",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    "",
    "Please reach out when convenient. Thank you.",
  ]);
}
