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
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!loading) onOpenChange(next);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[110] bg-[#18382D]/50 backdrop-blur-xs" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[111] max-h-[90dvh] w-[min(92vw,440px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#DDDCD5] bg-white p-4 shadow-2xl focus:outline-none sm:p-6">
          <div className="flex items-start gap-3">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10 ${
                destructive ? "bg-rose-100 text-rose-700" : "bg-[#E1E8DF] text-[#234638]"
              }`}
            >
              <AppIcon
                name={destructive ? "AlertCircle" : "CheckCircle2"}
                className="h-4.5 w-4.5 sm:h-5 sm:w-5"
              />
            </div>
            <div className="min-w-0 flex-1">
              <Dialog.Title className="font-heading text-[18px] font-semibold leading-snug text-[#262724] sm:text-[20px]">
                {title}
              </Dialog.Title>
              <Dialog.Description className="mt-1.5 break-words font-body text-[13px] leading-relaxed text-[#6B7069] sm:text-[13.5px]">
                {description}
              </Dialog.Description>
            </div>
          </div>

          <div className="mt-5 flex flex-col-reverse gap-2 sm:mt-6 sm:flex-row sm:flex-wrap sm:justify-end sm:gap-2.5">
            <Dialog.Close asChild>
              <button
                type="button"
                disabled={loading}
                className="btn-luxury btn-luxury-outline focus-luxury w-full px-5 text-[12px] sm:w-auto"
              >
                Cancel
              </button>
            </Dialog.Close>
            <button
              type="button"
              disabled={loading}
              onClick={onConfirm}
              className={`btn-luxury focus-luxury w-full px-5 text-[12px] text-white disabled:opacity-60 sm:w-auto ${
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
