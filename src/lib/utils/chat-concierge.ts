import type { AppIconName } from "@/components/icons/IconRegistry";
import { sanitizePlainText, sanitizeUrl } from "@/lib/security/sanitize";
import { buildWhatsAppConciergeMessage, validateIndianPhoneNumber } from "@/lib/utils/whatsapp";
import type { BrandKey, FaqRow, SiteSettingsRow, TreatmentRow } from "@/types/database";

export type ConciergeContextPayload = {
  faqs: Array<Pick<FaqRow, "question" | "answer">>;
  treatments: Array<Pick<TreatmentRow, "name" | "short_description" | "badge" | "whatsapp_message">>;
};

export type ConciergeTopic = {
  id: string;
  label: string;
  iconName: AppIconName;
  mode: "reply" | "start_booking";
  replyText: string;
  category: string;
  whatsappText: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export type ConciergeTheme = {
  headerTitle: string;
  onlineSubtitle: string;
  welcomeLine1: string;
  welcomeLine2: string;
  headerGradient: string;
  headerBorder: string;
  accentBadge: string;
  canvasBg: string;
  borderColor: string;
  botBubbleBorder: string;
  userBubbleBg: string;
  userBubbleText: string;
  topicLabelColor: string;
  topicBorder: string;
  topicIconColor: string;
  topicHoverBg: string;
  stripBg: string;
  stripText: string;
  stripActionText: string;
  sendButtonBg: string;
  sendButtonText: string;
  inputFocusBorder: string;
  launcherBg: string;
  launcherRing: string;
  statusDotRing: string;
};

export const CHAT_BRAND_THEMES: Record<BrandKey, ConciergeTheme> = {
  mayon: {
    headerTitle: "Mayon Aesthetic Centre Concierge",
    onlineSubtitle: "Online • Skin, Hair, Laser & PMU Desk",
    welcomeLine1: "Welcome to **Mayon Aesthetic Centre.**",
    welcomeLine2: "How can we assist you today? Choose a topic or ask a question below.",
    headerGradient: "from-[#18382D] via-[#234638] to-[#1D4032]",
    headerBorder: "border-[#C2A36B]/30",
    accentBadge: "#C2A36B",
    canvasBg: "bg-[#F8F5EF]",
    borderColor: "border-[#DDDCD5]",
    botBubbleBorder: "border-[#DDDCD5]",
    userBubbleBg: "bg-[#234638]",
    userBubbleText: "text-[#F8F5EF]",
    topicLabelColor: "text-[#234638]",
    topicBorder: "border-[#DDDCD5] hover:border-[#C2A36B]",
    topicIconColor: "text-[#234638]",
    topicHoverBg: "hover:bg-[#E1E8DF]/55",
    stripBg: "bg-[#E1E8DF]/55",
    stripText: "text-[#18382D]",
    stripActionText: "text-[#234638] hover:text-[#18382D]",
    sendButtonBg: "bg-[#234638] hover:bg-[#18382D]",
    sendButtonText: "text-[#F8F5EF]",
    inputFocusBorder: "focus-within:border-[#234638]",
    launcherBg: "bg-[#18382D] border-[#C2A36B]/75",
    launcherRing: "shadow-[0_14px_36px_rgba(24,56,45,0.34)]",
    statusDotRing: "border-[#18382D]",
  },
  elara: {
    headerTitle: "Mayon Elara Studio",
    onlineSubtitle: "Online • Nails, Brows, Lashes & PMU",
    welcomeLine1: "Welcome to **Mayon Elara Studio.**",
    welcomeLine2: "You are beauty, beautifully detailed. Select a treatment topic or ask us directly.",
    headerGradient: "from-[#240329] via-[#3A0642] to-[#4C0B57]",
    headerBorder: "border-[#C59B38]/40",
    accentBadge: "#C59B38",
    canvasBg: "bg-[#FCFBF8]",
    borderColor: "border-[#E6DCE8]",
    botBubbleBorder: "border-[#E6DCE8]",
    userBubbleBg: "bg-[#3A0642]",
    userBubbleText: "text-[#FCFBF8]",
    topicLabelColor: "text-[#3A0642]",
    topicBorder: "border-[#E6DCE8] hover:border-[#C59B38]",
    topicIconColor: "text-[#9A7422]",
    topicHoverBg: "hover:bg-[#F4EDF6]",
    stripBg: "bg-[#F4EDF6]",
    stripText: "text-[#3A0642]",
    stripActionText: "text-[#3A0642] hover:text-[#9A7422]",
    sendButtonBg: "bg-[#3A0642] hover:bg-[#240329]",
    sendButtonText: "text-[#FCFBF8]",
    inputFocusBorder: "focus-within:border-[#3A0642]",
    launcherBg: "bg-[#240329] border-[#C59B38]/85",
    launcherRing: "shadow-[0_14px_36px_rgba(58,6,66,0.34)]",
    statusDotRing: "border-[#240329]",
  },
  academy: {
    headerTitle: "MAP Academy Admissions",
    onlineSubtitle: "Online • Fellowships, Masterclasses & Batches",
    welcomeLine1: "Welcome to **MAP Academy** — Masterstroke Advanced PMU Academy.",
    welcomeLine2: "Explore our fellowships, workshops, upcoming batches, or ask admissions directly.",
    headerGradient: "from-[#062652] via-[#0B3C7A] to-[#124A94]",
    headerBorder: "border-[#93C5FD]/30",
    accentBadge: "#93C5FD",
    canvasBg: "bg-[#F7FAFE]",
    borderColor: "border-[#D6E3F2]",
    botBubbleBorder: "border-[#D6E3F2]",
    userBubbleBg: "bg-[#0B3C7A]",
    userBubbleText: "text-white",
    topicLabelColor: "text-[#0B3C7A]",
    topicBorder: "border-[#D6E3F2] hover:border-[#0B3C7A]",
    topicIconColor: "text-[#0B3C7A]",
    topicHoverBg: "hover:bg-[#EDF3FA]",
    stripBg: "bg-[#EDF3FA]",
    stripText: "text-[#062652]",
    stripActionText: "text-[#0B3C7A] hover:text-[#062652]",
    sendButtonBg: "bg-[#0B3C7A] hover:bg-[#062652]",
    sendButtonText: "text-white",
    inputFocusBorder: "focus-within:border-[#0B3C7A]",
    launcherBg: "bg-[#062652] border-[#93C5FD]/65",
    launcherRing: "shadow-[0_14px_36px_rgba(6,38,82,0.34)]",
    statusDotRing: "border-[#062652]",
  },
};

export function getBrandConciergeTopics(
  brandKey: BrandKey,
  settings: SiteSettingsRow,
  context?: ConciergeContextPayload
): ConciergeTopic[] {
  const clinic = settings.clinic_name;
  const hours = settings.clinic_hours || "Mon–Sat · 10:30 AM – 7:30 PM";
  const address = settings.address_short || settings.address || "Velachery, Chennai";
  const topFaq = context?.faqs?.[0];
  const brochureRaw =
    typeof settings.metadata?.brochure_url === "string" ? settings.metadata.brochure_url : "";
  const brochureUrl = sanitizeUrl(brochureRaw);
  const batchesNote =
    typeof settings.metadata?.upcoming_batches_note === "string" &&
    settings.metadata.upcoming_batches_note.trim()
      ? settings.metadata.upcoming_batches_note
      : "Upcoming fellowship & workshop batch schedules are shared by our academic counsellors.";

  if (brandKey === "elara") {
    return [
      {
        id: "elara-feather-brows",
        label: "Feather Brows & PMU",
        iconName: "Sparkles",
        mode: "reply",
        category: "Eyebrow Enhancement (PMU)",
        replyText:
          "**Signature PMU at Mayon Elara:** We specialise in flagship **Feather Brows**, **Ombré Shading**, **Combination Brows**, and **Microblading**, customised to your facial proportions and natural hair pattern.",
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: clinic,
          topic: "Feather Brows & Eyebrow PMU",
        }),
        ctaLabel: "Explore Brow & PMU Services",
        ctaHref: "/mayon-elara#elara-pmu",
      },
      {
        id: "elara-lips-eyeliner",
        label: "Dark Lip & Eyeliner",
        iconName: "Gem",
        mode: "reply",
        category: "Lip Enhancement & Neutralisation",
        replyText:
          "**Lip & Eye Artistry:** Explore flagship **Dark Lip Neutralisation**, **Lip Blush**, **Lip Colour Correction**, and flagship **Waterline Eyeliner** (plus Classic, Short/Long Wing & Powder Eyeliner).",
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: clinic,
          topic: "Lip Neutralisation & Permanent Eyeliner",
        }),
        ctaLabel: "View Lip & Eyeliner",
        ctaHref: "/mayon-elara#elara-pmu",
      },
      {
        id: "elara-brows-lashes",
        label: "Brows & Lash Studio",
        iconName: "Eye",
        mode: "reply",
        category: "Lash Services",
        replyText:
          "**Brows & Lashes:** Choose **Brow Lamination**, **Eyebrow Tinting**, **Classic / Hybrid / Volume Lash Extensions**, **Lash Lift**, **Lash Tinting**, and professional lash maintenance.",
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: clinic,
          topic: "Lash Extensions & Brow Styling",
        }),
        ctaLabel: "Explore Lash & Brow Menu",
        ctaHref: "/mayon-elara#elara-brow-beauty",
      },
      {
        id: "elara-nails",
        label: "Nail Studio & Art",
        iconName: "Star",
        mode: "reply",
        category: "Nail Studio",
        replyText:
          "**Nail Studio:** Classic Manicure, Gel Polish Application, Nail Extensions, Nail Refills & Maintenance, French Nails, Custom Nail Art, and safe Nail Removal & Care.",
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: clinic,
          topic: "Nail Studio & Extensions",
        }),
        ctaLabel: "View Nail Studio",
        ctaHref: "/mayon-elara#elara-nails",
      },
      {
        id: "elara-hand-foot",
        label: "Hand & Foot Protocols",
        iconName: "HeartPulse",
        mode: "reply",
        category: "Specialised Hand & Foot Care",
        replyText:
          "**Specialised Hand & Foot Care:** Featuring **Heel Regeneresis Protocol™**, **Nail Matrix Restore Therapy™**, **Soul Renewal Protocol™**, and intensive hand/cuticle restoration.",
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: clinic,
          topic: "Specialised Hand & Foot Care Protocols",
        }),
        ctaLabel: "View Hand & Foot Care",
        ctaHref: "/mayon-elara#elara-hand-foot",
      },
      {
        id: "elara-hours",
        label: "Studio Hours & Location",
        iconName: "MapPin",
        mode: "reply",
        category: "General Studio Consultation",
        replyText: `**Mayon Elara** is located at **${address}**. Working hours: **${hours}**. Phone/WhatsApp: **${settings.phone_display}**.`,
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: clinic,
          topic: "Studio Location & Availability",
        }),
        ctaLabel: "Open Studio Location",
        ctaHref: settings.maps_url || "/mayon-elara#elara-booking",
      },
      {
        id: "elara-book",
        label: "Book Studio Slot",
        iconName: "CalendarDays",
        mode: "start_booking",
        category: settings.booking_categories[0] ?? "Eyebrow Enhancement (PMU)",
        replyText:
          "I would be glad to help schedule your Mayon Elara appointment. Please enter your **10-digit mobile number** below.",
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: clinic,
          topic: "Studio Appointment Booking",
        }),
      },
    ];
  }

  if (brandKey === "academy") {
    return [
      {
        id: "acad-fellowship",
        label: "Fellowship Programmes",
        iconName: "GraduationCap",
        mode: "reply",
        category: "Fellowship in Cosmetic Science & Permanent Makeup (FCS & SPMU)",
        replyText:
          "**Fellowship Pathways:** **FCS & SPMU** (Cosmetic Science & Permanent Makeup), **FAPMU** (Advanced Permanent Makeup), and **FPMM** (PMU & Micropigmentation) — combining skin science, pigment chemistry & live hands-on practice.",
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: clinic,
          topic: "Fellowship Programmes (FCS & SPMU / FAPMU / FPMM)",
        }),
        ctaLabel: "Explore Fellowships",
        ctaHref: "/map-academy#academy-programmes",
      },
      {
        id: "acad-masterclass",
        label: "Pro Masterclasses",
        iconName: "Award",
        mode: "reply",
        category: "Professional Masterclasses",
        replyText:
          "**Professional Masterclasses:** Intensive modules in Hyper-realistic Nano Brows, Microblading & Hairstrokes, Ombre Powder Brows, Lip Blush, Dark Lip Neutralisation, Pigmentology & Scar Camouflage.",
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: clinic,
          topic: "Professional PMU Masterclasses",
        }),
        ctaLabel: "View Masterclasses",
        ctaHref: "/map-academy#academy-masterclasses",
      },
      {
        id: "acad-workshops",
        label: "Individual Workshops",
        iconName: "BookOpen",
        mode: "reply",
        category: "Individual Workshops",
        replyText:
          "**Individual 1-on-1 Workshops:** Personalised mentorship structured around your chosen PMU skill, suited for beginners and practising artists upgrading techniques.",
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: clinic,
          topic: "Individual PMU Workshops",
        }),
        ctaLabel: "Explore Workshops",
        ctaHref: "/map-academy#academy-workshops",
      },
      {
        id: "acad-global",
        label: "Global 25+ Countries",
        iconName: "Globe",
        mode: "reply",
        category: "International Training & Brochure Enquiry",
        replyText:
          "**International Training Opportunities:** Our professional network and industry collaborations span **25+ countries**, offering international masterclasses and global PMU standards.",
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: clinic,
          topic: "International Training Opportunities",
        }),
        ctaLabel: "Global Opportunities",
        ctaHref: "/map-academy#academy-international",
      },
      {
        id: "acad-brochure",
        label: "Course Brochure",
        iconName: "Download",
        mode: "reply",
        category: "International Training & Brochure Enquiry",
        replyText: brochureUrl
          ? "**Official MAP Academy Brochure:** You can download the course brochure directly below or request curriculum & fee details from Admissions on WhatsApp."
          : `**Course Brochure & Curriculum:** Request the latest MAP Academy syllabus, eligibility & fee schedule directly on WhatsApp or email **${settings.email}**.`,
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: clinic,
          topic: "Course Brochure, Eligibility & Fee Structure",
        }),
        ctaLabel: brochureUrl ? "Download Brochure PDF" : "Admissions Desk",
        ctaHref: brochureUrl || "/map-academy#academy-admissions",
      },
      {
        id: "acad-batches",
        label: "Upcoming Batches",
        iconName: "CalendarDays",
        mode: "reply",
        category: settings.booking_categories[0] ?? "Fellowship Programmes",
        replyText: `**Upcoming Batches & Hours:** ${batchesNote} Counsellor Desk: **${settings.phone_display}** (${hours}).`,
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: clinic,
          topic: "Upcoming Batch Dates & Seat Availability",
        }),
        ctaLabel: "Admissions Form",
        ctaHref: "/map-academy#academy-admissions",
      },
      {
        id: "acad-register",
        label: "Apply for Admission",
        iconName: "UserCheck",
        mode: "start_booking",
        category: settings.booking_categories[0] ?? "Fellowship Programmes",
        replyText:
          "Let us connect you with our Academic Counsellor. Please enter your **10-digit mobile number** below.",
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: clinic,
          topic: "MAP Academy Admission Application",
        }),
      },
    ];
  }

  return [
    {
      id: "mayon-skin",
      label: "Skin Rejuvenation",
      iconName: "Sparkles",
      mode: "reply",
      category: "Skin Rejuvenation",
      replyText:
        "**Dermatologist-Led Skin Care:** Customised clinical peels, medi-facials, microneedling, pigmentation protocols, and hydration therapies tailored after skin assessment.",
      whatsappText: buildWhatsAppConciergeMessage({
        clinicName: clinic,
        topic: "Skin Rejuvenation Consultation",
      }),
      ctaLabel: "Explore Skin Treatments",
      ctaHref: "/services#skin",
    },
    {
      id: "mayon-hair",
      label: "Hair & Scalp",
      iconName: "HeartPulse",
      mode: "reply",
      category: "Hair & Scalp",
      replyText:
        "**Hair & Scalp Therapies:** Clinical hair-fall evaluation, regenerative scalp treatments, growth-factor protocols, and density restoration planning.",
      whatsappText: buildWhatsAppConciergeMessage({
        clinicName: clinic,
        topic: "Hair & Scalp Consultation",
      }),
      ctaLabel: "Explore Hair & Scalp",
      ctaHref: "/services#hair-scalp",
    },
    {
      id: "mayon-laser",
      label: "Laser Therapies",
      iconName: "Zap",
      mode: "reply",
      category: "Laser Therapies",
      replyText:
        "**Laser Therapies:** Safe, clinical-grade laser hair reduction and targeted laser skin rejuvenation delivered under dermatologist supervision.",
      whatsappText: buildWhatsAppConciergeMessage({
        clinicName: clinic,
        topic: "Laser Therapy Consultation",
      }),
      ctaLabel: "Explore Laser Therapies",
      ctaHref: "/services#laser",
    },
    {
      id: "mayon-pmu",
      label: "Permanent Makeup",
      iconName: "Award",
      mode: "reply",
      category: "Permanent Makeup",
      replyText:
        "**Permanent Makeup (PMU):** Signature **Mayon Feather Brows**, Ombré & Combination Brows, Lip Blush, Dark Lip Neutralisation, Eyeliner, SMP, and Vitiligo/Scar Camouflage.",
      whatsappText: buildWhatsAppConciergeMessage({
        clinicName: clinic,
        topic: "Permanent Makeup (PMU)",
      }),
      ctaLabel: "Explore PMU Page",
      ctaHref: "/pmu",
    },
    {
      id: "mayon-foot",
      label: "Heel & Foot Care",
      iconName: "CheckCircle2",
      mode: "reply",
      category: "Heel & Foot Care",
      replyText:
        "**Heel & Nail Restoration:** **Heel Regeneresis Protocol™**, **Nail Matrix Restore Therapy™**, and **Soul Renewal Protocol™** for cracked heels and nail-bed restoration.",
      whatsappText: buildWhatsAppConciergeMessage({
        clinicName: clinic,
        topic: "Heel & Foot Care",
      }),
      ctaLabel: "Explore Foot Care",
      ctaHref: "/services#foot",
    },
    {
      id: "mayon-hours",
      label: "Clinic Hours & Location",
      iconName: "MapPin",
      mode: "reply",
      category: "General Consultation",
      replyText: `**${clinic}** is located at **${address}**. Clinic hours: **${hours}**. Helpline: **${settings.ivr_phone_display || settings.phone_display}** · WhatsApp: **${settings.phone_display}**.`,
      whatsappText: buildWhatsAppConciergeMessage({
        clinicName: clinic,
        topic: "Clinic Directions & Timings",
      }),
      ctaLabel: "Contact & Directions",
      ctaHref: "/contact",
    },
    {
      id: "mayon-faq",
      label: "FAQs & Consultation",
      iconName: "ShieldCheck",
      mode: "reply",
      category: "General Consultation",
      replyText: topFaq
        ? `**${topFaq.question}**\n${topFaq.answer} — All procedures follow thorough skin assessment and clinical consultation.`
        : "Every treatment at Mayon begins with an in-clinic clinical assessment so our dermatologist team recommends safe, individualised care.",
      whatsappText: buildWhatsAppConciergeMessage({
        clinicName: clinic,
        topic: "Clinical Consultation & FAQs",
      }),
      ctaLabel: "Read All FAQs",
      ctaHref: "/#faq",
    },
    {
      id: "mayon-book",
      label: "Book Appointment",
      iconName: "CalendarDays",
      mode: "start_booking",
      category: settings.booking_categories[0] ?? "General Consultation",
      replyText:
        "Please type your **10-digit mobile number** below so we can coordinate your consultation on WhatsApp.",
      whatsappText: buildWhatsAppConciergeMessage({
        clinicName: clinic,
        topic: "Consultation Appointment Booking",
      }),
    },
  ];
}

export type QueryMatchResult =
  | {
      kind: "phone_detected";
      normalizedPhone: string;
      displayPhone: string;
    }
  | {
      kind: "answer";
      topicLabel: string;
      replyText: string;
      whatsappText: string;
      category: string;
      ctaLabel?: string;
      ctaHref?: string;
      offerBookingAction: boolean;
    };

export function resolveConciergeUserQuery(
  rawQuery: string,
  brandKey: BrandKey,
  settings: SiteSettingsRow,
  topics: ConciergeTopic[],
  context?: ConciergeContextPayload
): QueryMatchResult {
  const cleanQuery = sanitizePlainText(rawQuery, 400);
  const lower = cleanQuery.toLowerCase();

  // Check if the user entered a pure phone number right away
  const looksLikePhoneInput = /^[+\d\s()-]{8,16}$/.test(cleanQuery);
  if (looksLikePhoneInput) {
    const phoneRes = validateIndianPhoneNumber(cleanQuery);
    if (phoneRes.valid) {
      return {
        kind: "phone_detected",
        normalizedPhone: phoneRes.normalized,
        displayPhone: phoneRes.display,
      };
    }
  }

  const cleanWords = lower
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(
      (w) =>
        w.length >= 4 &&
        !["what", "when", "where", "which", "your", "with", "about", "this", "that", "have", "studio", "clinic", "academy", "care", "services", "treatments"].includes(w)
    );

  // Intent keywords -> book/apply
  if (/\b(book|booking|appointment|appointments|slot|slots|schedule|apply|register|admission|admissions)\b/.test(lower)) {
    const bookingTopic = topics.find((t) => t.mode === "start_booking");
    if (bookingTopic) {
      return {
        kind: "answer",
        topicLabel: bookingTopic.label,
        replyText:
          "We would be happy to assist with your booking! Tap **Book Slot / Callback** below or open WhatsApp directly with our team.",
        whatsappText: buildWhatsAppConciergeMessage({
          clinicName: settings.clinic_name,
          topic: bookingTopic.label,
          question: cleanQuery,
        }),
        category: bookingTopic.category,
        offerBookingAction: true,
      };
    }
  }

  // Hours / location / address intent
  if (/\b(hours?|times?|timings?|open|close|closed|working|monday|sunday|location|address|where|maps?|velachery|chennai|directions?)\b/.test(lower)) {
    const hoursTopic = topics.find((t) => t.id.includes("hours")) ?? topics[0];
    return {
      kind: "answer",
      topicLabel: "Hours & Location",
      replyText: `**${settings.clinic_name}** is located at **${settings.address}**. Hours: **${settings.clinic_hours}**. Phone/WhatsApp: **${settings.phone_display}**.`,
      whatsappText: buildWhatsAppConciergeMessage({
        clinicName: settings.clinic_name,
        topic: "Timings & Location",
        question: cleanQuery,
      }),
      category: hoursTopic?.category ?? settings.booking_categories[0] ?? "General Consultation",
      ctaLabel: hoursTopic?.ctaLabel,
      ctaHref: hoursTopic?.ctaHref,
      offerBookingAction: true,
    };
  }

  // Match against live published treatments / programmes
  const matchedTreatment = context?.treatments?.find((t) => {
    const tName = t.name.toLowerCase();
    return tName.includes(lower) || cleanWords.some((w) => tName.includes(w));
  });

  if (matchedTreatment) {
    return {
      kind: "answer",
      topicLabel: matchedTreatment.name,
      replyText: `**${matchedTreatment.name}:** ${matchedTreatment.short_description || "Customised assessment and tailored planning are available with our specialist team."}`,
      whatsappText:
        matchedTreatment.whatsapp_message?.trim()
          ? encodeURIComponent(
              sanitizePlainText(matchedTreatment.whatsapp_message, 500).replaceAll(
                "{treatment}",
                matchedTreatment.name
              )
            )
          : buildWhatsAppConciergeMessage({
              clinicName: settings.clinic_name,
              topic: matchedTreatment.name,
              question: cleanQuery,
            }),
      category: matchedTreatment.name,
      ctaLabel: brandKey === "academy" ? "Explore Programmes" : "Request Booking",
      ctaHref:
        brandKey === "academy"
          ? "/map-academy#academy-programmes"
          : brandKey === "elara"
            ? "/mayon-elara#elara-booking"
            : "/services",
      offerBookingAction: true,
    };
  }

  // Match against live published FAQs
  const matchedFaq = context?.faqs?.find((faq) => {
    const haystack = `${faq.question} ${faq.answer}`.toLowerCase();
    return cleanWords.length > 0 && cleanWords.some((w) => haystack.includes(w));
  });

  if (matchedFaq) {
    return {
      kind: "answer",
      topicLabel: "FAQ Answer",
      replyText: `**${matchedFaq.question}**\n${matchedFaq.answer}`,
      whatsappText: buildWhatsAppConciergeMessage({
        clinicName: settings.clinic_name,
        topic: matchedFaq.question,
        question: cleanQuery,
      }),
      category: settings.booking_categories[0] ?? "General Consultation",
      offerBookingAction: true,
    };
  }

  // Match against Suggested Topics
  const matchedTopic = topics.find((t) => {
    const hay = `${t.label} ${t.category}`.toLowerCase();
    return hay.includes(lower) || cleanWords.some((w) => hay.includes(w));
  });

  if (matchedTopic) {
    return {
      kind: "answer",
      topicLabel: matchedTopic.label,
      replyText: matchedTopic.replyText,
      whatsappText: buildWhatsAppConciergeMessage({
        clinicName: settings.clinic_name,
        topic: matchedTopic.label,
        question: cleanQuery,
      }),
      category: matchedTopic.category,
      ctaLabel: matchedTopic.ctaLabel,
      ctaHref: matchedTopic.ctaHref,
      offerBookingAction: true,
    };
  }

  // Direct graceful WhatsApp handoff for custom questions (e.g. fees/custom clinical queries)
  return {
    kind: "answer",
    topicLabel: "Concierge Support",
    replyText: `Thank you for asking about **"${cleanQuery}"**. Our specialist team at **${settings.clinic_name}** can share personalised guidance on **WhatsApp (${settings.phone_display})** directly.`,
    whatsappText: buildWhatsAppConciergeMessage({
      clinicName: settings.clinic_name,
      question: cleanQuery,
    }),
    category: settings.booking_categories[0] ?? "General Consultation",
    offerBookingAction: true,
  };
}
