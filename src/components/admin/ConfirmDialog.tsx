"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AppIcon } from "@/components/icons/IconRegistry";

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirm",
  destructive = true,
  loading = false,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  destructive?: boolean;
  loading?: boolean;
  onConfirm: () => void | Promise<void>;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-[#18382D]/45 backdrop-blur-xs" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[81] w-[min(92vw,440px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#DDDCD5] bg-white p-6 shadow-2xl focus:outline-none">
          <div className="flex items-start gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                destructive ? "bg-rose-100 text-rose-700" : "bg-[#E1E8DF] text-[#234638]"
              }`}
            >
              <AppIcon name="AlertCircle" className="h-5 w-5" />
            </div>
            <div>
              <Dialog.Title className="font-heading text-[20px] font-semibold text-[#262724]">
                {title}
              </Dialog.Title>
              <Dialog.Description className="mt-1.5 font-body text-[13.5px] leading-relaxed text-[#6B7069]">
                {description}
              </Dialog.Description>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-2.5">
            <Dialog.Close asChild>
              <button
                type="button"
                disabled={loading}
                className="btn-luxury btn-luxury-outline focus-luxury px-5 text-[12px]"
              >
                Cancel
              </button>
            </Dialog.Close>
            <button
              type="button"
              disabled={loading}
              onClick={onConfirm}
              className={`btn-luxury focus-luxury px-5 text-[12px] text-white disabled:opacity-60 ${
                destructive
                  ? "bg-rose-700 hover:bg-rose-800"
                  : "bg-[#234638] hover:bg-[#18382D]"
              }`}
            >
              {loading ? "Processing…" : confirmLabel}
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
