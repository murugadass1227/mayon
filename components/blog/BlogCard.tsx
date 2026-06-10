import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/blog-content";
import { LuxuryBadge } from "@/components/sections/shared";

type BlogCardProps = {
  post: BlogPost;
  featured?: boolean;
};

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  return (
    <article
      className={`card-luxury glass-luxury-interactive group overflow-hidden ${
        featured ? "md:col-span-2 md:grid md:grid-cols-2 md:items-stretch" : ""
      }`}
    >
      <Link href={`/blog/${post.slug}`} className={featured ? "relative block min-h-[220px] md:min-h-full" : "block"}>
        <div className={`relative overflow-hidden ${featured ? "h-full min-h-[220px]" : "aspect-[16/10]"}`}>
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.05]"
            sizes={featured ? "(max-width: 768px) 92vw, 640px" : "(max-width: 768px) 92vw, 420px"}
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(45,74,62,0.42),transparent_58%)]" />
          <div className="absolute left-4 top-4 z-[1] flex flex-wrap gap-2">
            <LuxuryBadge>{post.category}</LuxuryBadge>
          </div>
        </div>
      </Link>

      <div className={`flex flex-col px-4 py-4 sm:px-5 sm:py-5 ${featured ? "justify-center" : ""}`}>
        <p className="font-body text-[11px] font-[500] uppercase tracking-[0.14em] text-[color:var(--color-sage)]">
          {post.readTime}
        </p>
        <Link href={`/blog/${post.slug}`} className="focus-luxury mt-2 block rounded-sm">
          <h3
            className={`font-heading font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] transition-colors duration-300 group-hover:text-[color:var(--color-forest)] ${
              featured ? "text-[22px] leading-[1.2] sm:text-[26px]" : "text-[17px] sm:text-[18px]"
            }`}
          >
            {post.title}
          </h3>
        </Link>
        <p className="mt-2 font-body text-[13px] leading-[1.65] text-[color:var(--color-charcoal)]/72 sm:text-[14px]">
          {post.excerpt}
        </p>
        <Link
          href={`/blog/${post.slug}`}
          className="focus-luxury mt-4 inline-flex items-center gap-2 font-body text-[12px] font-[500] uppercase tracking-[0.12em] text-[color:var(--color-forest)] transition-colors hover:text-[#264033]"
        >
          Read article
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
        <div className="divider-gold mt-4" aria-hidden />
      </div>
    </article>
  );
}
