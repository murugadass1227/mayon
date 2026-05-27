"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";

type VideoModalProps = {
  triggerLabel: string;
  videoSrc: string;
  title?: string;
  className?: string;
};

export default function VideoModal({ triggerLabel, videoSrc, title, className }: VideoModalProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className={`btn-luxury focus-luxury h-12 px-6 border border-[color:var(--color-forest)]/18 bg-white/65 text-[color:var(--color-forest)] hover:bg-white/85 ${className ?? ""}`}
        >
          {triggerLabel}
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <motion.div
            className="fixed inset-0 z-[80] bg-black/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } }}
          />
        </Dialog.Overlay>

        <Dialog.Content asChild>
          <AnimatePresence>
            <motion.div
              className="fixed left-1/2 top-1/2 z-[90] w-[min(100vw-32px,980px)] -translate-x-1/2 -translate-y-1/2"
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
              exit={{ opacity: 0, y: 10, scale: 0.99, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } }}
            >
              <div className="glass-luxury rounded-[28px] overflow-hidden border border-white/25">
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/20">
                  <Dialog.Title className="font-heading text-[14px] font-[600] tracking-[0.14em] uppercase text-[color:var(--color-charcoal)]">
                    {title ?? "Clinic Film"}
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="focus-luxury rounded-full border border-white/35 bg-white/60 px-4 py-2 text-[12px] font-body font-[500] uppercase tracking-[0.16em] text-[color:var(--color-forest)]"
                      aria-label="Close video"
                    >
                      Close
                    </button>
                  </Dialog.Close>
                </div>

                <div className="relative aspect-video bg-black">
                  <video
                    src={videoSrc}
                    controls
                    playsInline
                    className="h-full w-full object-cover"
                    preload="metadata"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

