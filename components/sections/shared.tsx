"use client";

import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

/* ——— Section chrome ——— */

type SectionEyebrowProps = {
  children: ReactNode;
  centered?: boolean;
  className?: string;
  tone?: "default" | "light" | "sage";
};

export function SectionEyebrow({
  children,
  centered = false,
  className = "",
  tone = "sage",
}: SectionEyebrowProps) {
  const toneClass =
    tone === "light"
      ? "text-[color:var(--color-cream)]/75"
      : tone === "default"
        ? "text-[color:var(--color-charcoal)]/70"
        : "text-[color:var(--color-sage)]";

  if (centered) {
    return (
      <div className={`flex items-center justify-center gap-4 ${className}`}>
        <span className="section-eyebrow-line" aria-hidden />
        <p className={`label-luxury ${toneClass}`}>{children}</p>
        <span className="section-eyebrow-line" aria-hidden />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="section-eyebrow-line" aria-hidden />
      <p className={`label-luxury ${toneClass}`}>{children}</p>
    </div>
  );
}

type SectionHeaderProps = {
  label: string;
  title: string;
  description?: string;
  centered?: boolean;
  tone?: SectionEyebrowProps["tone"];
  className?: string;
  titleClassName?: string;
};

export function SectionHeader({
  label,
  title,
  description,
  centered = false,
  tone = "sage",
  className = "",
  titleClassName = "",
}: SectionHeaderProps) {
  return (
    <header className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}>
      <SectionEyebrow centered={centered} tone={tone}>
        {label}
      </SectionEyebrow>
      <h2 className={`heading-section mt-5 ${titleClassName}`}>{title}</h2>
      {description ? (
        <p className="mt-6 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/78 sm:text-[16px] sm:leading-[1.92]">
          {description}
        </p>
      ) : null}
    </header>
  );
}

type SectionAmbientProps = {
  variant?: "gold" | "sage" | "mixed" | "none";
  className?: string;
};

export function SectionAmbient({ variant = "mixed", className = "" }: SectionAmbientProps) {
  if (variant === "none") return null;

  const variantClass =
    variant === "gold"
      ? "section-ambient-gold"
      : variant === "sage"
        ? "section-ambient-sage"
        : "section-ambient";

  return <div className={`${variantClass} ${className}`} aria-hidden />;
}

type SubsectionHeaderProps = {
  label: string;
  title: string;
  className?: string;
};

export function SubsectionHeader({ label, title, className = "" }: SubsectionHeaderProps) {
  return (
    <div className={className}>
      <p className="label-luxury text-[color:var(--color-sage)]">{label}</p>
      <h3 className="heading-subsection mt-3">{title}</h3>
      <div className="divider-gold mt-5 max-w-[120px]" aria-hidden />
    </div>
  );
}

/* ——— Media & UI atoms ——— */

export function LuxuryBadge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`badge-luxury ${className}`}>{children}</span>;
}

type ImageFrameProps = {
  children: ReactNode;
  className?: string;
  aspectClassName?: string;
};

export function ImageFrame({ children, className = "", aspectClassName }: ImageFrameProps) {
  return (
    <div className={`image-frame-luxury group/frame ${className}`}>
      <div className={aspectClassName ?? "relative w-full"}>{children}</div>
      <div className="image-frame-luxury-overlay" aria-hidden />
    </div>
  );
}

type CarouselNavProps = {
  onPrev: () => void;
  onNext: () => void;
  prevLabel?: string;
  nextLabel?: string;
  variant?: "light" | "dark";
};

export function CarouselNav({
  onPrev,
  onNext,
  prevLabel = "Previous",
  nextLabel = "Next",
  variant = "light",
}: CarouselNavProps) {
  const btnClass = variant === "dark" ? "carousel-nav-btn-dark" : "carousel-nav-btn";

  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      <button type="button" onClick={onPrev} className={btnClass} aria-label={prevLabel}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button type="button" onClick={onNext} className={btnClass} aria-label={nextLabel}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}

export function MotionReveal({
  children,
  className = "",
  ...props
}: HTMLMotionProps<"div"> & { children: ReactNode }) {
  return (
    <motion.div variants={fadeInUp} className={className} {...props}>
      {children}
    </motion.div>
  );
}

export function SectionDivider({ className = "" }: { className?: string }) {
  return <div className={`section-flow-divider ${className}`} aria-hidden />;
}

export function GoldDot({ className = "" }: { className?: string }) {
  return <span className={`gold-dot ${className}`} aria-hidden />;
}
