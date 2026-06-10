import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/layout/ChatWidget";
import SmoothScroll from "@/components/layout/SmoothScroll";
import BlogArticle from "@/components/sections/BlogArticle";
import { getAllBlogSlugs, getBlogPost } from "@/lib/blog-content";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Blog | Mayon Aesthetic Centre" };

  return {
    title: `${post.title} | Mayon Aesthetic Centre`,
    description: post.metaDescription,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <>
      <SmoothScroll />
      <Navbar />
      <ChatWidget />

      <main className="bg-[#F7F6F0] pt-[72px] sm:pt-[76px]">
        <BlogArticle post={post} />
      </main>

      <Footer />
    </>
  );
}
