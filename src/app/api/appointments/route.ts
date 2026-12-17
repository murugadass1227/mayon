import { NextResponse, type NextRequest } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/server";
import { appointmentSubmissionSchema } from "@/lib/validations/appointment";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { maskPhoneForLog, sanitizePlainText } from "@/lib/security/sanitize";
import { validateIndianPhoneNumber } from "@/lib/utils/whatsapp";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`appointments:${ip}`, 8, 10 * 60 * 1000);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: "Too many booking requests. Please wait a few minutes or call our clinic directly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = appointmentSubmissionSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message ?? "Please check your booking details.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  // Honeypot anti-spam check
  if (data.website && data.website.length > 0) {
    return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
  }

  const phoneCheck = validateIndianPhoneNumber(data.phone);
  const normalizedPhone = phoneCheck.valid
    ? phoneCheck.normalized
    : sanitizePlainText(data.phone, 24);

  const admin = createAdminSupabaseClient();
  if (!admin) {
    return NextResponse.json(
      { error: "Clinic booking service is temporarily unavailable." },
      { status: 503 }
    );
  }

  const { data: created, error } = await admin.rpc("create_appointment_enquiry", {
    p_full_name: sanitizePlainText(data.fullName, 80),
    p_phone: normalizedPhone,
    p_email: sanitizePlainText(data.email ?? "", 120),
    p_preferred_date: data.preferredDate,
    p_preferred_time: sanitizePlainText(data.preferredTime ?? "", 10),
    p_treatment_category: sanitizePlainText(data.treatmentCategory, 120),
    p_treatment_id: data.treatmentId ?? null,
    p_notes: sanitizePlainText(data.notes ?? "", 600),
    p_source_page: sanitizePlainText(data.sourcePage ?? "/", 120),
    p_consent_accepted: true,
    p_brand_key: data.brandKey ?? "mayon",
    p_enquiry_type: data.enquiryType ?? "appointment",
  });

  if (error || !created || created.length === 0) {
    console.error("Failed to record appointment enquiry", {
      code: error?.code,
      phoneHint: maskPhoneForLog(normalizedPhone),
    });
    return NextResponse.json(
      { error: "Unable to save your enquiry right now. Please try WhatsApp or call us directly." },
      { status: 500 }
    );
  }

  const row = created[0]!;

  return NextResponse.json(
    {
      success: true,
      enquiryId: row.id,
      referenceCode: row.reference_code,
      status: "new",
    },
    { status: 201 }
  );
}
