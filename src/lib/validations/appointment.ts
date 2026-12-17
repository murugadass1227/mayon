import { z } from "zod";
import { validateIndianPhoneNumber } from "@/lib/utils/whatsapp";

export const appointmentStatusEnum = z.enum([
  "new",
  "contacted",
  "confirmed",
  "completed",
  "cancelled",
]);

export const appointmentSubmissionSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer.")
    .regex(/^[a-zA-Z\s.'-]+$/, "Name can only contain letters, spaces, dots, hyphens, and apostrophes."),
  phone: z
    .string()
    .trim()
    .refine((val) => {
      const cleaned = val.replace(/\D/g, "");
      return cleaned.length >= 10 && cleaned.length <= 15;
    }, "Please enter a valid 10-digit mobile number.")
    .refine((val) => {
      // Allow Indian mobile validation cleanly, plus standard E.164 international numbers if 11-15 digits
      const res = validateIndianPhoneNumber(val);
      if (res.valid) return true;
      const digits = val.replace(/\D/g, "");
      return val.trim().startsWith("+") && digits.length >= 11 && digits.length <= 15;
    }, "Please enter a valid Indian mobile number (10 digits starting with 6–9) or international +number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120)
    .optional()
    .or(z.literal("")),
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid preferred date.")
    .refine((val) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(`${val}T00:00:00`);
      return !Number.isNaN(chosen.getTime()) && chosen >= today;
    }, "Preferred date cannot be in the past."),
  preferredTime: z
    .string()
    .trim()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Please select a valid time.")
    .optional()
    .or(z.literal("")),
  treatmentCategory: z
    .string()
    .trim()
    .min(2, "Please select a treatment category.")
    .max(120),
  treatmentId: z.string().uuid().nullable().optional(),
  notes: z
    .string()
    .trim()
    .max(600, "Notes must be 600 characters or fewer.")
    .optional()
    .or(z.literal("")),
  sourcePage: z.string().trim().max(120).optional(),
  brandKey: z.enum(["mayon", "elara", "academy"]).optional(),
  enquiryType: z.enum(["appointment", "admission", "brochure", "workshop", "masterclass"]).optional(),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm your consent so we can coordinate your appointment.",
    }),
  }),
  website: z.string().max(0, "Spam check failed.").optional().or(z.literal("")), // Honeypot
});

export type AppointmentSubmissionInput = z.infer<typeof appointmentSubmissionSchema>;

export const appointmentStatusUpdateSchema = z.object({
  enquiryId: z.string().uuid(),
  status: appointmentStatusEnum,
  adminNotes: z.string().trim().max(1500).optional(),
  historyNote: z.string().trim().max(400).optional().default(""),
});
