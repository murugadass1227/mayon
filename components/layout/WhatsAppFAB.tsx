"use client";

import { motion } from "framer-motion";
import { CLINIC } from "@/lib/contact";

export default function WhatsAppFAB() {
  return (
    <motion.a
      href={CLINIC.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="focus-luxury fixed bottom-5 right-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_50px_rgba(0,0,0,0.22)]"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0, transition: { delay: 1.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden fill="currentColor">
        <path d="M20.52 3.48A11.9 11.9 0 0 0 12 0C5.37 0 .01 5.36.01 12c0 2.11.55 4.17 1.6 6L0 24l6.2-1.62A11.98 11.98 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.2-3.48-8.52ZM12 22a9.94 9.94 0 0 1-5.1-1.4l-.37-.22-3.68.96.98-3.58-.24-.37A9.93 9.93 0 0 1 2 12C2 6.48 6.48 2 12 2c2.65 0 5.15 1.03 7.02 2.9A9.87 9.87 0 0 1 22 12c0 5.52-4.48 10-10 10Zm5.48-7.55c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15s-.77.97-.95 1.17c-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.88-.78-1.47-1.74-1.65-2.04-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.6-.92-2.2-.24-.57-.48-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.5 0 1.47 1.08 2.9 1.23 3.1.15.2 2.12 3.23 5.14 4.53.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
      </svg>
    </motion.a>
  );
}
