import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/layout/ChatWidget";
import SmoothScroll from "@/components/layout/SmoothScroll";
import BlogListing from "@/components/sections/BlogListing";
import { BLOG_INDEX } from "@/lib/blog-content";

export const metadata: Metadata = {
  title: "Blog | Mayon Aesthetic Centre",
  description: BLOG_INDEX.description,
};

export default function BlogPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <ChatWidget />

      <main className="bg-[#F7F6F0] pt-[72px] sm:pt-[76px]">
        <BlogListing />
      </main>

      <Footer />
    </>
  );
}
