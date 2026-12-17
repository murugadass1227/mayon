import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const rpcMock = vi.fn();

vi.mock("@/lib/supabase/server", () => ({
  createAdminSupabaseClient: () => ({
    rpc: rpcMock,
  }),
}));

import { POST } from "@/app/api/appointments/route";

function makeRequest(body: unknown, ip = "203.0.113.10") {
  return new NextRequest("http://localhost:3000/api/appointments", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("POST /api/appointments", () => {
  beforeEach(() => {
    rpcMock.mockReset();
  });

  it("rejects malformed JSON with 400", async () => {
    const res = await POST(makeRequest("{invalid-json", "203.0.113.11"));
    expect(res.status).toBe(400);
  });

  it("rejects unconsented or incomplete bookings", async () => {
    const res = await POST(
      makeRequest(
        {
          fullName: "A",
          phone: "12345",
          preferredDate: "2099-05-20",
          treatmentCategory: "Skin",
          consentAccepted: false,
        },
        "203.0.113.12"
      )
    );
    expect(res.status).toBe(400);
    expect(rpcMock).not.toHaveBeenCalled();
  });

  it("rejects honeypot spam submissions cleanly", async () => {
    const res = await POST(
      makeRequest(
        {
          fullName: "Bot User",
          phone: "9840012345",
          preferredDate: "2099-05-20",
          treatmentCategory: "Skin",
          consentAccepted: true,
          website: "http://spam.example",
        },
        "203.0.113.13"
      )
    );
    expect(res.status).toBe(400);
    expect(rpcMock).not.toHaveBeenCalled();
  });

  it("logs a valid booking via RPC and returns referenceCode without auto-confirming", async () => {
    rpcMock.mockResolvedValueOnce({
      data: [
        {
          id: "11111111-1111-4111-8111-111111111111",
          reference_code: "MAY-2026-000042",
          created_at: "2026-12-17T08:00:00Z",
        },
      ],
      error: null,
    });

    const res = await POST(
      makeRequest(
        {
          fullName: "Kavya Nair",
          phone: "9840123456",
          email: "kavya@example.com",
          preferredDate: "2099-06-01",
          preferredTime: "15:00",
          treatmentCategory: "Permanent Makeup",
          notes: "Interested in Mayon Feather Brows",
          sourcePage: "/pmu",
          consentAccepted: true,
          website: "",
        },
        "203.0.113.14"
      )
    );

    expect(res.status).toBe(201);
    const json = (await res.json()) as {
      success: boolean;
      referenceCode: string;
      status: string;
    };
    expect(json.success).toBe(true);
    expect(json.referenceCode).toBe("MAY-2026-000042");
    expect(rpcMock).toHaveBeenCalledWith(
      "create_appointment_enquiry",
      expect.objectContaining({
        p_full_name: "Kavya Nair",
        p_phone: "+919840123456",
        p_treatment_category: "Permanent Makeup",
        p_source_page: "/pmu",
        p_consent_accepted: true,
        p_brand_key: "mayon",
        p_enquiry_type: "appointment",
      })
    );
  });

  it("logs MAP Academy admissions enquiries with academy brand_key and enquiry_type", async () => {
    rpcMock.mockResolvedValueOnce({
      data: [
        {
          id: "22222222-2222-4222-8222-222222222222",
          reference_code: "MAY-2026-000108",
          created_at: "2026-12-17T08:30:00Z",
        },
      ],
      error: null,
    });

    const res = await POST(
      makeRequest(
        {
          fullName: "Nandini Subramanian",
          phone: "9840987654",
          email: "nandini@example.com",
          preferredDate: "2099-07-10",
          treatmentCategory: "Fellowship in Advanced Permanent Makeup (FAPMU)",
          sourcePage: "/map-academy",
          brandKey: "academy",
          enquiryType: "admission",
          consentAccepted: true,
        },
        "203.0.113.15"
      )
    );

    expect(res.status).toBe(201);
    expect(rpcMock).toHaveBeenCalledWith(
      "create_appointment_enquiry",
      expect.objectContaining({
        p_source_page: "/map-academy",
        p_brand_key: "academy",
        p_enquiry_type: "admission",
      })
    );
  });

  it("enforces rate limiting after repeated requests from the same IP", async () => {
    rpcMock.mockResolvedValue({
      data: [{ id: "id-1", reference_code: "MAY-2026-000099", created_at: "2026-12-17T08:00:00Z" }],
      error: null,
    });

    const spamIp = `198.51.100.${Math.floor(Math.random() * 200) + 10}`;
    for (let i = 0; i < 8; i += 1) {
      const okRes = await POST(
        makeRequest(
          {
            fullName: "Patient Check",
            phone: "9840123456",
            preferredDate: "2099-06-01",
            treatmentCategory: "Skin",
            consentAccepted: true,
          },
          spamIp
        )
      );
      expect(okRes.status).toBe(201);
    }

    const throttled = await POST(
      makeRequest(
        {
          fullName: "Patient Check",
          phone: "9840123456",
          preferredDate: "2099-06-01",
          treatmentCategory: "Skin",
          consentAccepted: true,
        },
        spamIp
      )
    );
    expect(throttled.status).toBe(429);
    expect(throttled.headers.get("Retry-After")).toBeTruthy();
  });
});
