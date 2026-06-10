"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import type { BlogPost } from "@/lib/blog-content";
import BlogArticleBody from "@/components/blog/BlogArticleBody";
import { LuxuryBadge, SectionEyebrow } from "./shared";

type BlogArticleProps = {
  post: BlogPost;
};

export default function BlogArticle({ post }: BlogArticleProps) {
  return (
    <article className="relative overflow-hidden bg-[#F7F6F0]">
      <div className="section-ambient-gold opacity-35" aria-hidden />

      <div className="container-luxury relative pb-16 pt-10 sm:pb-20 sm:pt-12">
        <motion.div
          variants={staggerContainer(0.06, 0.1)}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={fadeInUp}>
            <Link
              href="/blog"
              className="focus-luxury inline-flex items-center gap-2 font-body text-[12px] font-[500] uppercase tracking-[0.12em] text-[color:var(--color-charcoal)]/65 transition-colors hover:text-[color:var(--color-forest)]"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M15 18l-6-6 6-6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Back to blog
            </Link>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-8 max-w-4xl">
            <SectionEyebrow tone="default">{post.category}</SectionEyebrow>
            <h1 className="mt-5 font-heading text-[32px] font-[400] leading-[1.12] tracking-[-0.03em] text-[color:var(--color-charcoal)] sm:text-[42px] lg:text-[48px]">
              {post.title}
            </h1>
            <p className="mt-4 font-body text-[13px] font-[500] uppercase tracking-[0.14em] text-[color:var(--color-sage)]">
              {post.readTime}
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-10">
            <div className="image-frame-luxury relative aspect-[21/9] max-w-5xl overflow-hidden rounded-[6px]">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1200px) 100vw, 1100px"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(45,74,62,0.18),transparent_45%)]" />
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="mx-auto mt-12 max-w-3xl">
            <BlogArticleBody blocks={post.blocks} />
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="mx-auto mt-14 max-w-3xl rounded-[6px] border border-[color:var(--color-gold)]/25 bg-[color:var(--color-forest)] px-6 py-8 text-[color:var(--color-cream)] shadow-[0_24px_60px_rgba(45,74,62,0.18)] sm:px-8 sm:py-10"
          >
            <LuxuryBadge className="!border-white/30 !bg-white/10 !text-white">Mayon Aesthetic Centre</LuxuryBadge>
            <h2 className="mt-5 font-heading text-[24px] font-[400] leading-[1.2] tracking-[-0.02em] sm:text-[28px]">
              Ready to book your consultation?
            </h2>
            <p className="mt-3 font-body text-[14px] leading-[1.8] text-white/82 sm:text-[15px]">
              Our dermatologist-led team will assess your skin and recommend the right treatment for your goals.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact#booking"
                className="btn-luxury focus-luxury inline-flex h-11 items-center rounded-full bg-[color:var(--color-cream)] px-6 font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-[color:var(--color-forest)] hover:bg-white"
              >
                Book consultation
              </Link>
              <Link
                href="/services"
                className="btn-luxury btn-luxury-outline focus-luxury inline-flex h-11 items-center rounded-full border-white/40 px-6 font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-white hover:border-white/70"
              >
                View services
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </article>
  );
}
