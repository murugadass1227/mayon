"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ChatWidget from "../components/layout/ChatWidget";
import MarqueeText from "../components/ui/MarqueeText";
import Hero from "../components/sections/Hero";
import CredibilityStrip from "@/components/sections/CredibilityStrip";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import TreatmentsOverview from "../components/sections/TreatmentsOverview";
import InsideMayon from "../components/sections/InsideMayon";
import BookingForm from "../components/sections/BookingForm";
import AllTreatments from "../components/sections/AllTreatments";
import FinalCTA from "../components/sections/FinalCTA";
import BlogPreview from "../components/sections/BlogPreview";
import SmoothScroll from "../components/layout/SmoothScroll";
import { initGSAP } from "../lib/gsap";

const Testimonials = dynamic(() => import("../components/sections/Testimonials"), { ssr: false });
const FAQ = dynamic(() => import("../components/sections/FAQ"), { ssr: false });

import { PMU_MARKETING } from "@/lib/site-content";

const MARQUEE_MID =
  `${PMU_MARKETING.badge} ✦ Dermatologist-Led PMU & GFC ✦ Advanced Skin & Hair Technologies ✦ Luxury Clinical Experience ✦ Natural, Refined Results ✦`;

function Preloader() {
  const reduceMotion = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const minMs = reduceMotion ? 350 : 950;
    const t0 = window.setTimeout(() => setDone(true), minMs);

    const onLoad = () => setDone(true);
    window.addEventListener("load", onLoad);
    return () => {
      window.clearTimeout(t0);
      window.removeEventListener("load", onLoad);
    };
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          className="fixed inset-0 z-[100] bg-[color:var(--color-cream)]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
        >
          <div className="h-full w-full flex items-center justify-center">
            <div className="w-[min(92vw,520px)]">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
                className="flex flex-col items-center"
              >
                <div className="relative h-28 w-28 overflow-hidden rounded-2xl bg-[#1A1A1A] shadow-[0_12px_40px_rgba(45,74,62,0.18)] ring-1 ring-[color:var(--color-gold)]/25">
                  <Image
                    src="/images/chatlogo.png"
                    alt="Mayon Aesthetic Centre"
                    width={112}
                    height={112}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-6 leading-none text-center">
                  <p className="font-logo text-[20px] font-[700] tracking-[0.12em] text-[color:var(--color-charcoal)]">
                    MAYON
                  </p>
                  <p className="mt-1.5 font-body text-[10px] font-[400] tracking-[0.38em] uppercase text-[color:var(--color-charcoal)]/70">
                    Aesthetic Centre
                  </p>
                </div>
              </motion.div>

              <div className="mt-10 h-[2px] w-full overflow-hidden rounded-full bg-[color:var(--color-gold)]/12">
                {reduceMotion ? (
                  <div className="h-full w-full bg-[color:var(--color-gold)]/60" />
                ) : (
                  <motion.div
                    className="h-full w-full origin-left bg-[color:var(--color-gold)]/70"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </div>

              <p className="mt-5 text-center font-body text-[12px] font-[400] uppercase tracking-[0.32em] text-[color:var(--color-sage)]">
                Where medical aesthetics meets luxury beauty
              </p>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function CursorGlow() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const enabled = useMemo(() => !reduceMotion, [reduceMotion]);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia("(min-width: 1024px)");
    if (!mq.matches) return;

    const onMove = (e: PointerEvent) => {
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 z-[3] hidden h-[520px] w-[520px] rounded-full lg:block"
      style={{
        background: "radial-gradient(circle, rgba(201,168,76,0.08), transparent 60%)",
        filter: "blur(18px)",
        transform: "translate(-9999px, -9999px)",
      }}
      aria-hidden
    />
  );
}

export default function Page() {
  useEffect(() => {
    initGSAP();
  }, []);

  return (
    <>
      <SmoothScroll />
      <Preloader />
      <CursorGlow />

      <Navbar />
      <ChatWidget />

      <main>
        <Hero />
        <CredibilityStrip />
        <MarqueeText text={MARQUEE_MID} />
      
        <WhyChooseUs />
        <InsideMayon />
        <TreatmentsOverview />

        <Testimonials />
        <BookingForm />
        <AllTreatments />
        <BlogPreview />
        <FAQ />
        <FinalCTA />
        <Footer />
      </main>
    </>
  );
}
