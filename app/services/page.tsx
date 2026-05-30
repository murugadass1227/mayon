import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/layout/ChatWidget";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Services from "@/components/sections/Services";

export const metadata: Metadata = {
  title: "Services | Mayon Aesthetic Centre",
  description:
    "Explore dermatologist-led skin enhancement, scalp therapies, foot restoration, laser treatments, and permanent makeup at Mayon Aesthetic Centre, Chennai.",
};

export default function ServicesPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <ChatWidget />

      <main className="bg-[#F7F6F0] pt-[72px] sm:pt-[76px]">
        <Services />
      </main>

      <Footer />
    </>
  );
}
