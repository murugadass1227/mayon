"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { BLOG_CATEGORIES, BLOG_INDEX, BLOG_POSTS } from "@/lib/blog-content";
import BlogCard from "@/components/blog/BlogCard";
import { SectionHeader } from "./shared";

const tabClass =
  "focus-luxury shrink-0 rounded-full border px-4 py-2 font-body text-[11px] font-[500] uppercase tracking-[0.12em] transition-colors duration-300 sm:px-5 sm:text-[12px]";

function activeTabClass(active: boolean) {
  return active
    ? `${tabClass} border-[color:var(--color-forest)] bg-[color:var(--color-forest)] text-[color:var(--color-cream)]`
    : `${tabClass} border-[#E8E2D6] bg-white/60 text-[color:var(--color-charcoal)]/75 hover:border-[color:var(--color-gold)]/50 hover:text-[color:var(--color-charcoal)]`;
}

export default function BlogListing() {
  const [activeCategory, setActiveCategory] = useState<(typeof BLOG_CATEGORIES)[number]>("All");

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") return BLOG_POSTS;
    return BLOG_POSTS.filter((post) => post.category === activeCategory);
  }, [activeCategory]);

  const [featured, ...rest] = filteredPosts;

  return (
    <section className="relative section-space overflow-hidden bg-[#F7F6F0]">
      <div className="section-ambient-gold opacity-40" aria-hidden />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.div variants={fadeInUp}>
            <SectionHeader
              label={BLOG_INDEX.eyebrow}
              title={BLOG_INDEX.title}
              description={BLOG_INDEX.description}
            />
            <p className="mt-4 font-body text-[12px] font-[500] uppercase tracking-[0.18em] text-[color:var(--color-charcoal)]/55">
              11 ready-to-publish articles · Skin · PMU · Hair & Scalp · Laser · Wellness
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-10 -mx-1 overflow-x-auto px-1 pb-1">
            <div className="flex w-max min-w-full gap-2 sm:gap-2.5">
              {BLOG_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={activeTabClass(activeCategory === category)}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-10">
            {filteredPosts.length === 0 ? (
              <p className="font-body text-[15px] text-[color:var(--color-charcoal)]/70">
                No articles in this category yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
                {featured ? <BlogCard post={featured} featured={activeCategory === "All"} /> : null}
                {rest.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
