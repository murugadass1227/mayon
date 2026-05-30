import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/layout/ChatWidget";
import SmoothScroll from "@/components/layout/SmoothScroll";
import About from "@/components/sections/About";
import { ABOUT } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "About Us | Mayon Aesthetic Centre",
  description: ABOUT.paragraphs[0],
};

export default function AboutPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <ChatWidget />

      <main className="bg-[#F7F6F0] pt-[72px] sm:pt-[76px]">
        <About />
      </main>

      <Footer />
    </>
  );
}
