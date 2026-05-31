import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/layout/ChatWidget";
import SmoothScroll from "@/components/layout/SmoothScroll";
import PmuExperience from "@/components/sections/PmuExperience";
import BookingForm from "@/components/sections/BookingForm";
import { PMU_MARKETING, PMU_PAGE_URL } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Permanent Makeup (PMU) | Mayon Aesthetic Centre",
  description: `${PMU_MARKETING.badge} — ${PMU_MARKETING.shortDescription} Explore Mayon Feather Brows™, lip blush, eyeliner, scalp micropigmentation and paramedical PMU in Chennai.`,
  alternates: {
    canonical: PMU_PAGE_URL,
  },
};

export default function PmuPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <ChatWidget />

      <main className="bg-[#F7F6F0] pt-[72px] sm:pt-[76px]">
        <PmuExperience />
        <BookingForm />
      </main>

      <Footer />
    </>
  );
}
