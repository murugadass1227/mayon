import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/layout/ChatWidget";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Gallery from "@/components/sections/Gallery";
import { GALLERY } from "@/lib/gallery-content";

export const metadata: Metadata = {
  title: "Gallery | Mayon Aesthetic Centre",
  description: GALLERY.description,
};

export default function GalleryPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <ChatWidget />

      <main className="bg-[#F7F6F0] pt-[72px] sm:pt-[76px]">
        <Gallery />
      </main>

      <Footer />
    </>
  );
}
