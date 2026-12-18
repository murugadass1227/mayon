"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Monitor, Smartphone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const screens = {
  desktop: { width: 1440, height: 900, icon: Monitor, label: "Desktop" },
  mobile: { width: 390, height: 844, icon: Smartphone, label: "Mobile" },
};

export function StoryPreview({ revision, onClose }: { revision: string; onClose: () => void }) {
  const [device, setDevice] = useState<keyof typeof screens>("desktop");
  const [scale, setScale] = useState(1);
  const frame = useRef<HTMLDivElement>(null);
  const { width, height } = screens[device];

  useEffect(() => {
    if (!frame.current) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setScale(Math.min(1, entry.contentRect.width / width, entry.contentRect.height / height));
    });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, [height, width]);

  return (
    <Dialog.Root open onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-slate-950/80" />
        <Dialog.Content className="fixed inset-2 z-[81] flex flex-col gap-3 rounded-2xl bg-slate-100 p-3 sm:inset-5 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Dialog.Title className="font-heading text-lg font-semibold text-[#062652]">
              Private draft preview
            </Dialog.Title>
            <div className="flex gap-1">
              {(["desktop", "mobile"] as const).map((key) => {
                const Icon = screens[key].icon;
                return (
                  <button
                    key={key}
                    type="button"
                    className="focus-luxury inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-xs font-medium capitalize aria-pressed:bg-[#062652] aria-pressed:text-white"
                    aria-pressed={device === key}
                    onClick={() => setDevice(key)}
                  >
                    <Icon aria-hidden size={16} /> {screens[key].label}
                  </button>
                );
              })}
            </div>
            <Dialog.Close asChild>
              <button type="button" aria-label="Close preview" className="focus-luxury rounded-lg p-3 hover:bg-white">
                <X aria-hidden size={20} />
              </button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="text-xs text-slate-600">
            {width} × {height} px. Scroll inside the preview to check the story. The admissions form
            connects to this site’s enquiry system.
          </Dialog.Description>
          <div ref={frame} className="relative min-h-0 flex-1 overflow-hidden rounded-xl bg-slate-300">
            <iframe
              key={device}
              title="MAP Academy saved draft"
              src={`/map-academy?storyPreview=${encodeURIComponent(revision)}`}
              className="absolute left-1/2 top-1/2 border-0 bg-white"
              style={{ width, height, transform: `translate(-50%, -50%) scale(${scale})` }}
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
