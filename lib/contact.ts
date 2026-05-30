export const CLINIC = {
  name: "Mayon Aesthetic Centre",
  phone: "+917200605707",
  phoneDisplay: "+91 72006 05707",
  email: "mayonaestheticcentre@gmail.com",
  address: "1st Floor, Lingavel Towers, Velachery Bypass Rd, Velachery, Chennai, Tamil Nadu 600042",
  addressShort: "Velachery, Chennai",
  mapsUrl: "https://maps.google.com/?q=Mayon+Aesthetic+Centre+Velachery+Chennai",
  whatsappUrl: "https://wa.me/917200605707",
  hours: "Mon–Sat · 10:30 – 07:30",
} as const;

export function buildWhatsAppBookingMessage(data: {
  name: string;
  phone: string;
  email?: string;
  date: string;
  time?: string;
  category: string;
  notes?: string;
}) {
  const lines = [
    "Hello Mayon Aesthetic Centre,",
    "I would like to book a consultation.",
    "Prior appointment is mandatory.",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.email ? `Email: ${data.email}` : null,
    `Preferred Date: ${data.date}`,
    data.time ? `Preferred Time: ${data.time}` : null,
    `Treatment: ${data.category}`,
    data.notes ? `Notes: ${data.notes}` : null,
  ].filter(Boolean);

  return encodeURIComponent(lines.join("\n"));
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

export function buildWhatsAppLeadMessage(data: { name: string; phone: string }) {
  const lines = [
    "Hello Mayon Aesthetic Centre,",
    "I would like to enquire about your treatments.",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
  ];

  return encodeURIComponent(lines.join("\n"));
}
