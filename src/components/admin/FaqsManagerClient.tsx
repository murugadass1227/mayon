"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import type { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";
import { deleteFaqAction, upsertFaqAction } from "@/actions/content";
import { AppIcon } from "@/components/icons/IconRegistry";
import { AdminStatusBadge } from "@/components/badges/ClinicBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable } from "@/components/admin/DataTable";
import type { BrandKey, FaqRow } from "@/types/database";

export function FaqsManagerClient({
  brandKey = "mayon",
  faqs,
}: {
  brandKey?: BrandKey;
  faqs: FaqRow[];
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [editing, setEditing] = useState<Partial<FaqRow> | null>(null);
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<FaqRow | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setConfirmSaveOpen(true);
  };

  const executeSave = () => {
    if (!editing) return;
    startTransition(async () => {
      const res = await upsertFaqAction({
        ...editing,
        brand_key: editing.brand_key ?? brandKey,
      });
      if (res.error) toast.error(res.error);
      else {
        toast.success("FAQ saved.");
        setConfirmSaveOpen(false);
        setEditing(null);
        router.refresh();
      }
    });
  };

  const columns: ColumnDef<FaqRow, unknown>[] = [
    {
      accessorKey: "question",
      header: "Question & Answer",
      cell: ({ row }) => (
        <div>
          <p className="font-semibold text-[#262724]">{row.original.question}</p>
          <p className="mt-0.5 line-clamp-2 max-w-xl text-[13px] text-[#6B7069]">
            {row.original.answer}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "category",
      header: "Category",
    },
    {
      accessorKey: "display_order",
      header: "Order",
    },
    {
      accessorKey: "is_published",
      header: "Status",
      cell: ({ row }) => (
        <AdminStatusBadge status={row.original.is_published ? "published" : "draft"} />
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setEditing(row.original)}
            aria-label={`Edit FAQ`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DDDCD5] text-[#234638]"
          >
            <AppIcon name="Pencil" className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row.original)}
            aria-label={`Delete FAQ`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-200 text-rose-700"
          >
            <AppIcon name="Trash2" className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDDCD5] bg-white p-5">
        <div>
          <h2 className="font-heading text-[22px] font-semibold text-[#262724]">
            Frequently Asked Questions
          </h2>
          <p className="mt-1 font-body text-[13px] text-[#6B7069]">
            Ensure all medical statements are reviewed and approved by clinic doctors before
            publishing to <code className="text-[#234638]">/#faq</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              brand_key: brandKey,
              question: "",
              answer: "",
              category: "PMU",
              display_order: faqs.length + 1,
              is_published: true,
            })
          }
          className="btn-luxury btn-luxury-primary px-5 text-[12px]"
        >
          <AppIcon name="Plus" className="h-4 w-4" />
          <span>Add FAQ</span>
        </button>
      </div>

      <DataTable
        columns={columns}
        data={faqs}
        searchPlaceholder="Search FAQs…"
        renderMobileCard={(faq) => (
          <div className="rounded-2xl border border-[#DDDCD5] bg-white p-4 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <p className="font-heading text-[16px] font-semibold">{faq.question}</p>
              <AdminStatusBadge status={faq.is_published ? "published" : "draft"} />
            </div>
            <p className="text-[13px] text-[#6B7069]">{faq.answer}</p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEditing(faq)}
                className="btn-luxury btn-luxury-outline px-4 text-[11px]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(faq)}
                className="btn-luxury border border-rose-200 px-4 text-[11px] text-rose-700"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      />

      <Dialog.Root open={Boolean(editing)} onOpenChange={(o) => !o && setEditing(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-[#18382D]/45 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] max-h-[90dvh] w-[min(94vw,540px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#DDDCD5] bg-white p-4 shadow-2xl sm:p-6">
            <Dialog.Title className="font-heading text-[20px] font-semibold">
              {editing?.id ? "Edit FAQ" : "Add FAQ"}
            </Dialog.Title>
            <form onSubmit={handleSave} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                  Question *
                </label>
                <input
                  required
                  value={editing?.question ?? ""}
                  onChange={(e) => setEditing((p) => ({ ...p, question: e.target.value }))}
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                  Approved Answer *
                </label>
                <textarea
                  required
                  rows={4}
                  value={editing?.answer ?? ""}
                  onChange={(e) => setEditing((p) => ({ ...p, answer: e.target.value }))}
                  className="input-luxury"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                    Category
                  </label>
                  <input
                    value={editing?.category ?? "General"}
                    onChange={(e) => setEditing((p) => ({ ...p, category: e.target.value }))}
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={editing?.display_order ?? 1}
                    onChange={(e) =>
                      setEditing((p) => ({ ...p, display_order: Number(e.target.value) }))
                    }
                    className="input-luxury"
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 text-[13px]">
                <input
                  type="checkbox"
                  checked={editing?.is_published ?? true}
                  onChange={(e) =>
                    setEditing((p) => ({ ...p, is_published: e.target.checked }))
                  }
                  className="h-4 w-4 accent-[#234638]"
                />
                <span>Published</span>
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <Dialog.Close asChild>
                  <button type="button" className="btn-luxury btn-luxury-outline px-5 text-[12px]">
                    Cancel
                  </button>
                </Dialog.Close>
                <button
                  type="submit"
                  disabled={isPending}
                  className="btn-luxury btn-luxury-primary px-6 text-[12px]"
                >
                  Save FAQ
                </button>
              </div>
            </form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <ConfirmDialog
        open={confirmSaveOpen}
        onOpenChange={setConfirmSaveOpen}
        title={editing?.id ? "Save FAQ Changes?" : "Create New FAQ?"}
        description={
          editing?.id
            ? `Save updates to "${editing.question ?? "this FAQ"}"?`
            : `Add "${editing?.question ?? "this FAQ"}" to the published list?`
        }
        confirmLabel={editing?.id ? "Save Changes" : "Create FAQ"}
        destructive={false}
        loading={isPending}
        onConfirm={executeSave}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
        title="Delete FAQ"
        description={`Remove "${deleteTarget?.question}"?`}
        confirmLabel="Delete"
        loading={isPending}
        onConfirm={() => {
          if (!deleteTarget) return;
          startTransition(async () => {
            const res = await deleteFaqAction(deleteTarget.id);
            if (res.error) toast.error(res.error);
            else {
              toast.success("FAQ removed.");
              setDeleteTarget(null);
              router.refresh();
            }
          });
        }}
      />
    </div>
  );
}
