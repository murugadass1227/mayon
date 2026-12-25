"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import type { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";
import { deleteTestimonialAction, upsertTestimonialAction } from "@/actions/content";
import { AppIcon } from "@/components/icons/IconRegistry";
import { AdminStatusBadge } from "@/components/badges/ClinicBadge";
import { AdminRowThumb } from "@/components/admin/AdminRowThumb";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable } from "@/components/admin/DataTable";
import { MediaPickerField } from "@/components/admin/MediaPickerField";
import type { BrandKey, TestimonialRow } from "@/types/database";

export function TestimonialsManagerClient({
  brandKey = "mayon",
  testimonials,
}: {
  brandKey?: BrandKey;
  testimonials: TestimonialRow[];
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [editing, setEditing] = useState<Partial<TestimonialRow> | null>(null);
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<TestimonialRow | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setConfirmSaveOpen(true);
  };

  const executeSave = () => {
    if (!editing) return;
    startTransition(async () => {
      const res = await upsertTestimonialAction({
        ...editing,
        brand_key: editing.brand_key ?? brandKey,
      });
      if (res.error) toast.error(res.error);
      else {
        toast.success("Testimonial saved.");
        setConfirmSaveOpen(false);
        setEditing(null);
        router.refresh();
      }
    });
  };

  const columns: ColumnDef<TestimonialRow, unknown>[] = [
    {
      accessorKey: "reviewer_name",
      header: "Reviewer",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          {row.original.photo_url ? (
            <AdminRowThumb
              src={row.original.photo_url}
              alt={row.original.photo_alt || row.original.reviewer_name}
              shape="circle"
            />
          ) : (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DDDCD5] bg-[#E1E8DF] font-body text-[13px] font-semibold text-[#234638]">
              {row.original.reviewer_name.charAt(0).toUpperCase()}
            </span>
          )}
          <div className="min-w-0">
            <p className="font-semibold text-[#262724]">{row.original.reviewer_name}</p>
            <p className="text-[12px] text-[#6B7069]">{row.original.treatment_tag || "—"}</p>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "quote",
      header: "Approved Testimonial",
      cell: ({ row }) => (
        <p className="line-clamp-2 max-w-md text-[13px] text-[#6B7069]">{row.original.quote}</p>
      ),
    },
    {
      accessorKey: "rating",
      header: "Rating",
      cell: ({ row }) => <span className="font-semibold">{row.original.rating} / 5</span>,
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
            aria-label={`Edit ${row.original.reviewer_name}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DDDCD5] text-[#234638]"
          >
            <AppIcon name="Pencil" className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row.original)}
            aria-label={`Delete ${row.original.reviewer_name}`}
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
            Client Testimonials
          </h2>
          <p className="mt-1 font-body text-[13px] text-[#6B7069]">
            Publish verified client reviews with real ratings and optional approved photos.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              brand_key: brandKey,
              reviewer_name: "",
              quote: "",
              rating: 5,
              treatment_tag: "",
              photo_url: "",
              photo_alt: "",
              display_order: testimonials.length + 1,
              is_published: true,
            })
          }
          className="btn-luxury btn-luxury-primary px-5 text-[12px]"
        >
          <AppIcon name="Plus" className="h-4 w-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      <DataTable
        columns={columns}
        data={testimonials}
        searchPlaceholder="Search testimonials…"
        renderMobileCard={(t) => (
          <div className="rounded-2xl border border-[#DDDCD5] bg-white p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                {t.photo_url ? (
                  <AdminRowThumb
                    src={t.photo_url}
                    alt={t.photo_alt || t.reviewer_name}
                    shape="circle"
                  />
                ) : (
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DDDCD5] bg-[#E1E8DF] font-body text-[12px] font-semibold text-[#234638]">
                    {t.reviewer_name.charAt(0).toUpperCase()}
                  </span>
                )}
                <p className="truncate font-heading text-[16px] font-semibold">{t.reviewer_name}</p>
              </div>
              <AdminStatusBadge status={t.is_published ? "published" : "draft"} />
            </div>
            <p className="line-clamp-3 text-[13px] text-[#6B7069]">{t.quote}</p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEditing(t)}
                className="btn-luxury btn-luxury-outline px-4 text-[11px]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(t)}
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
              {editing?.id ? "Edit Testimonial" : "Add Verified Testimonial"}
            </Dialog.Title>
            <form onSubmit={handleSave} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                    Reviewer Name *
                  </label>
                  <input
                    required
                    value={editing?.reviewer_name ?? ""}
                    onChange={(e) => setEditing((p) => ({ ...p, reviewer_name: e.target.value }))}
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                    Actual Rating (1–5) *
                  </label>
                  <select
                    value={editing?.rating ?? 5}
                    onChange={(e) =>
                      setEditing((p) => ({ ...p, rating: Number(e.target.value) }))
                    }
                    className="input-luxury"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Stars
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                    Treatment Tag
                  </label>
                  <input
                    value={editing?.treatment_tag ?? ""}
                    onChange={(e) => setEditing((p) => ({ ...p, treatment_tag: e.target.value }))}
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
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                  Approved Review Quote *
                </label>
                <textarea
                  required
                  rows={4}
                  value={editing?.quote ?? ""}
                  onChange={(e) => setEditing((p) => ({ ...p, quote: e.target.value }))}
                  className="input-luxury"
                />
              </div>
              <MediaPickerField
                label="Optional Approved Reviewer Photo"
                brandKey={editing?.brand_key ?? brandKey}
                value={editing?.photo_url ?? ""}
                onChange={(url) => setEditing((p) => ({ ...p, photo_url: url }))}
                altValue={editing?.photo_alt ?? ""}
                onAltChange={(alt) => setEditing((p) => ({ ...p, photo_alt: alt }))}
                bucket="general-media"
              />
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
                  Save Testimonial
                </button>
              </div>
            </form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <ConfirmDialog
        open={confirmSaveOpen}
        onOpenChange={setConfirmSaveOpen}
        title={editing?.id ? "Save Testimonial Changes?" : "Add New Testimonial?"}
        description={
          editing?.id
            ? `Save updates to the testimonial by "${editing.reviewer_name ?? "this reviewer"}"?`
            : `Publish a new testimonial by "${editing?.reviewer_name ?? "this reviewer"}"?`
        }
        confirmLabel={editing?.id ? "Save Changes" : "Add Testimonial"}
        destructive={false}
        loading={isPending}
        onConfirm={executeSave}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
        title="Delete Testimonial"
        description={`Delete testimonial from "${deleteTarget?.reviewer_name}"?`}
        confirmLabel="Delete"
        loading={isPending}
        onConfirm={() => {
          if (!deleteTarget) return;
          startTransition(async () => {
            const res = await deleteTestimonialAction(deleteTarget.id);
            if (res.error) toast.error(res.error);
            else {
              toast.success("Testimonial deleted.");
              setDeleteTarget(null);
              router.refresh();
            }
          });
        }}
      />
    </div>
  );
}
