import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/layout/ChatWidget";
import SmoothScroll from "@/components/layout/SmoothScroll";
import BookingForm from "@/components/sections/BookingForm";

export const metadata: Metadata = {
  title: "Contact Us | Mayon Aesthetic Centre",
  description:
    "Book a consultation at Mayon Aesthetic Centre in Velachery, Chennai. Contact us by phone, email, or WhatsApp.",
};

export default function ContactPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <ChatWidget />

      <main className="bg-[#F7F6F0] pt-[72px] sm:pt-[76px]">
        <BookingForm />
      </main>

      <Footer />
    </>
  );
}
