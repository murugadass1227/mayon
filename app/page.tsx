"use client";

import dynamic from "next/dynamic";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import WhatsAppFAB from "../components/layout/WhatsAppFAB";
import MarqueeText from "../components/ui/MarqueeText";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import CredibilityStrip from "@/components/sections/CredibilityStrip";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import TreatmentsOverview from "../components/sections/TreatmentsOverview";
import Transformations from "../components/sections/Transformations";
import InsideMayon from "../components/sections/InsideMayon";
import MediaShowcase from "@/components/sections/MediaShowcase";
import SkinTreatments from "@/components/sections/SkinTreatments";
import ScalpTherapies from "@/components/sections/ScalpTherapies";
import LaserTreatments from "@/components/sections/LaserTreatments";
import BodyContouring from "@/components/sections/BodyContouring";
import BookingForm from "../components/sections/BookingForm";
import FindUs from "../components/sections/FindUs";
import AllTreatments from "../components/sections/AllTreatments";
import FinalCTA from "../components/sections/FinalCTA";
import BlogPreview from "../components/sections/BlogPreview";
import SmoothScroll from "../components/layout/SmoothScroll";
import { initGSAP } from "../lib/gsap";
import PMU from "../components/sections/PMU";
import ParamedicalPMU from "../components/sections/ParamedicalPMU";
import SMP from "../components/sections/SMP";

const Testimonials = dynamic(() => import("../components/sections/Testimonials"), { ssr: false });
const FAQ = dynamic(() => import("../components/sections/FAQ"), { ssr: false });

const MARQUEE_TOP =
  "Doctor-Led Aesthetic Centre ✦ Premium Skin · Hair · Laser · PMU · Slimming ✦ Advanced Medical-Grade Technology ✦ Personalized Treatment Plans ✦ Trusted by 10,000+ Clients ✦ Now Booking Premium Consultations ✦";

const MARQUEE_MID =
  "Doctor-Led Care ✦ Premium Aesthetic Centre ✦ Advanced Skin & Hair Therapies ✦ Painless Laser Technology ✦ Customized Slimming Programs ✦ Luxury Clinic Experience ✦ 10,000+ Happy Clients ✦";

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
                className="flex items-center justify-center gap-4"
              >
                <span className="relative inline-flex h-10 w-10 items-center justify-center">
                  <span className="absolute inset-0 rounded-[14px] bg-[color:var(--color-forest)]/90" />
                  <span className="absolute inset-[7px] rounded-[12px] border border-[color:var(--color-gold)]/55" />
                  <span className="absolute left-[14px] top-[9px] h-[20px] w-[14px] rounded-full bg-[color:var(--color-cream)]/90 rotate-[-12deg]" />
                </span>
                <div className="leading-none">
                  <p className="font-logo text-[18px] font-[700] tracking-[0.12em] text-[color:var(--color-charcoal)]">
                    MAYON
                  </p>
                  <p className="font-body text-[10px] font-[400] tracking-[0.38em] uppercase text-[color:var(--color-charcoal)]/70">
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
                Luxury beauty meets precision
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

      <MarqueeText text={MARQUEE_TOP} />
      <Navbar />
      <WhatsAppFAB />

      <main>
        <Hero />
        <CredibilityStrip />
        <MarqueeText text={MARQUEE_MID} />
        <InsideMayon />
        <WhyChooseUs />
        <About />
        <TreatmentsOverview />
        <SkinTreatments />
        <ScalpTherapies />
        <LaserTreatments />
        <BodyContouring />
        <Transformations />
        
        <MediaShowcase />
        <Testimonials />
        <BookingForm />
        <FindUs />
        <FinalCTA />
        <AllTreatments />
        <BlogPreview />
        <FAQ />
        <PMU />
        <ParamedicalPMU />
        <SMP />
        <Footer />
      </main>
    </>
  );
}
