"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { getFeaturedPosts } from "@/lib/blog-content";
import BlogCard from "@/components/blog/BlogCard";
import { SectionHeader } from "./shared";

const featuredPosts = getFeaturedPosts(3);

export default function BlogPreview() {
  return (
    <section id="blog" className="relative overflow-hidden bg-[color:var(--color-ivory)]/35 py-6 sm:py-8">
      <div className="section-ambient-gold opacity-35" aria-hidden />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp} className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              label="Blog"
              title="Guidance that feels calm and clinical."
              description="Short, practical reads — designed to help you choose the right treatment with confidence."
              titleClassName="!mt-3 !text-[1.65rem] sm:!text-[1.875rem] !leading-tight"
              className="!max-w-2xl [&_p]:!mt-3 [&_p]:!text-[14px] [&_p]:!leading-[1.7]"
            />
            <Link
              href="/blog"
              className="btn-luxury btn-luxury-outline focus-luxury inline-flex h-11 shrink-0 items-center px-5"
            >
              <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">View all articles</span>
            </Link>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {featuredPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
