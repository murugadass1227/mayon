export const CLINIC = {
  name: "Mayon Aesthetic Centre",
  phone: "+917200605707",
  phoneDisplay: "+91 72006 05707",
  email: "mayonbeauty@gmail.com",
  address: "1st Floor, Lingavel Towers, Velachery Bypass Rd, Velachery, Chennai, Tamil Nadu 600042",
  addressShort: "Velachery, Chennai",
  mapsUrl: "https://maps.google.com/?q=Mayon+Aesthetic+Centre+Velachery+Chennai",
  whatsappUrl: "https://wa.me/917200605707",
  hours: "Mon–Sat · 10:00 – 20:00",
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
