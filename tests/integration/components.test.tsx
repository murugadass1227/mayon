import React from "react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...props} alt={props.alt ?? ""} />
  ),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/",
}));

import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { FaqSection } from "@/components/sections/FaqSection";
import { AllTreatmentsSection } from "@/components/sections/AllTreatmentsSection";
import { ChatWidget } from "@/components/website/ChatWidget";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import {
  DEFAULT_FAQS,
  DEFAULT_HOME_SECTIONS,
  DEFAULT_SITE_SETTINGS,
} from "@/config/defaults";

describe("AppointmentForm", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("shows validation messages on empty submit", async () => {
    render(
      <AppointmentForm
        settings={DEFAULT_SITE_SETTINGS}
        categories={DEFAULT_SITE_SETTINGS.booking_categories}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /send on whatsapp/i }));

    await waitFor(() => {
      expect(screen.getByText(/please enter your full name/i)).toBeInTheDocument();
      expect(screen.getByText(/please enter a valid 10-digit mobile number/i)).toBeInTheDocument();
      expect(screen.getByText(/please select a treatment category/i)).toBeInTheDocument();
    });
  });

  it("records enquiry and opens sanitized WhatsApp booking URL", async () => {
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          referenceCode: "MAY-2026-000101",
        }),
        { status: 201, headers: { "Content-Type": "application/json" } }
      )
    );

    render(
      <AppointmentForm
        settings={DEFAULT_SITE_SETTINGS}
        categories={DEFAULT_SITE_SETTINGS.booking_categories}
        sourcePage="/contact"
      />
    );

    fireEvent.input(screen.getByLabelText(/full name \*/i), { target: { value: "Divya S" } });
    fireEvent.input(screen.getByLabelText(/phone number \*/i), { target: { value: "9840123456" } });
    fireEvent.input(screen.getByLabelText(/preferred date \*/i), { target: { value: "2099-07-15" } });
    fireEvent.change(screen.getByLabelText(/treatment category \*/i), {
      target: { value: "Skin Rejuvenation" },
    });

    fireEvent.click(screen.getByRole("button", { name: /send on whatsapp/i }));

    await waitFor(() => {
      expect(screen.getByText(/Enquiry Recorded · Ref MAY-2026-000101/i)).toBeInTheDocument();
    });

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/appointments",
      expect.objectContaining({ method: "POST" })
    );
    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining("https://wa.me/917200605707?text="),
      "_blank",
      "noopener,noreferrer"
    );
  });
});

describe("FaqSection and AllTreatmentsSection", () => {
  it("expands FAQ accordion item when clicked", () => {
    const faqSection = DEFAULT_HOME_SECTIONS.faq_header!;
    render(<FaqSection section={faqSection} faqs={DEFAULT_FAQS} />);

    const firstQuestion = DEFAULT_FAQS[0]!;
    const trigger = screen.getByRole("button", { name: firstQuestion.question });
    fireEvent.click(trigger);

    expect(screen.getByText(firstQuestion.answer)).toBeVisible();
  });

  it("renders treatment accordions with approved destination links", () => {
    const allTreatmentsSection = DEFAULT_HOME_SECTIONS.all_treatments_header!;
    render(<AllTreatmentsSection section={allTreatmentsSection} />);

    const pmuTrigger = screen.getByRole("button", { name: /Permanent Makeup/i });
    fireEvent.click(pmuTrigger);

    expect(screen.getByRole("link", { name: /Explore Permanent Makeup/i })).toHaveAttribute(
      "href",
      "/pmu"
    );
  });
});

describe("ChatWidget", () => {
  it("renders suggested topics, answers questions live, and completes WhatsApp + DB workflow", async () => {
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          referenceCode: "MAY-2026-000202",
        }),
        { status: 201, headers: { "Content-Type": "application/json" } }
      )
    );

    render(<ChatWidget settings={DEFAULT_SITE_SETTINGS} />);

    fireEvent.click(screen.getByRole("button", { name: /open whatsapp chat/i }));

    // Shows header title, logo role, suggested topics & direct bar
    expect(screen.getByText("Mayon Aesthetic Centre Concierge")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Skin Rejuvenation/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Direct Chat/i })).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/917200605707?text=")
    );

    // Click Book Appointment topic -> collects mobile number & full name -> dispatches WhatsApp
    fireEvent.click(screen.getByRole("button", { name: /Book Appointment/i }));

    const phoneInput = await screen.findByLabelText(/mobile number/i);
    fireEvent.change(phoneInput, { target: { value: "9840123456" } });
    fireEvent.submit(phoneInput.closest("form")!);

    const nameInput = await screen.findByLabelText(/full name/i);
    fireEvent.change(nameInput, { target: { value: "Lakshmi Menon" } });
    fireEvent.submit(nameInput.closest("form")!);

    const consentCheckbox = await screen.findByRole("checkbox");
    fireEvent.click(consentCheckbox);

    const saveBtn = await screen.findByRole("button", { name: /Save & Open WhatsApp/i });
    fireEvent.click(saveBtn);

    await waitFor(() => {
      expect(screen.getByText(/Enquiry Recorded \(MAY-2026-000202\)/i)).toBeInTheDocument();
    });

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/appointments",
      expect.objectContaining({ method: "POST" })
    );
    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining("https://wa.me/917200605707?text="),
      "_blank",
      "noopener,noreferrer"
    );
  });
});

describe("AdminLoginForm", () => {
  it("validates missing email/password and renders recovery toggle", () => {
    render(
      <AdminLoginForm
        clinicName={DEFAULT_SITE_SETTINGS.clinic_name}
        logoUrl={DEFAULT_SITE_SETTINGS.logo_url}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /sign in to dashboard/i }));
    expect(
      screen.getByText(/please enter both your email address and password/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /forgot password\?/i }));
    expect(screen.getByRole("button", { name: /send recovery link/i })).toBeInTheDocument();
  });
});
