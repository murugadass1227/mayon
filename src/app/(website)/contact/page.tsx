import type { Metadata } from "next";
import { BookingSection } from "@/components/sections/BookingSection";
import {
  buildPageMetadata,
  getContactBookingSection,
  getSiteSettings,
} from "@/lib/queries/public";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/contact");
}

export default async function ContactPage() {
  const [section, settings] = await Promise.all([
    getContactBookingSection(),
    getSiteSettings(),
  ]);

  return (
    <div className="pt-[70px] sm:pt-[84px]">
      <BookingSection section={section} settings={settings} sourcePage="/contact" />
    </div>
  );
}
