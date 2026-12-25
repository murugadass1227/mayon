"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import type { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";
import {
  deleteTreatmentAction,
  toggleTreatmentPublishAction,
  upsertTreatmentAction,
  upsertTreatmentCategoryAction,
  upsertTreatmentSubcategoryAction,
} from "@/actions/treatments";
import { AppIcon } from "@/components/icons/IconRegistry";
import { AdminStatusBadge } from "@/components/badges/ClinicBadge";
import { AdminRowThumb } from "@/components/admin/AdminRowThumb";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable } from "@/components/admin/DataTable";
import { MediaPickerField } from "@/components/admin/MediaPickerField";
import type {
  BrandKey,
  TreatmentCategoryRow,
  TreatmentRow,
  TreatmentSubcategoryRow,
} from "@/types/database";
import { cn } from "@/lib/utils/cn";

export function TreatmentsManagerClient({
  brandKey = "mayon",
  categories,
  subcategories,
  treatments,
  scope = "services",
}: {
  brandKey?: BrandKey;
  categories: TreatmentCategoryRow[];
  subcategories: TreatmentSubcategoryRow[];
  treatments: TreatmentRow[];
  scope?: "services" | "pmu" | "elara" | "academy";
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "services";
  const [tab, setTab] = useState(initialTab);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isPending, startTransition] = useTransition();

  const [editingTreatment, setEditingTreatment] = useState<Partial<TreatmentRow> | null>(null);
  const [benefitsText, setBenefitsText] = useState("");
  const [galleryText, setGalleryText] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<TreatmentRow | null>(null);

  const [editingCategory, setEditingCategory] = useState<Partial<TreatmentCategoryRow> | null>(null);
  const [editingSub, setEditingSub] = useState<Partial<TreatmentSubcategoryRow> | null>(null);
  const [confirmTreatmentSaveOpen, setConfirmTreatmentSaveOpen] = useState(false);
  const [confirmCatSaveOpen, setConfirmCatSaveOpen] = useState(false);
  const [confirmSubSaveOpen, setConfirmSubSaveOpen] = useState(false);
  const [publishToggleTarget, setPublishToggleTarget] = useState<TreatmentRow | null>(null);

  const catMap = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories]);
  const subMap = useMemo(() => new Map(subcategories.map((s) => [s.id, s])), [subcategories]);

  const filteredTreatments = useMemo(() => {
    return treatments.filter((t) => {
      if (categoryFilter !== "all" && t.category_id !== categoryFilter) return false;
      if (statusFilter === "published" && !t.is_published) return false;
      if (statusFilter === "draft" && t.is_published) return false;
      return true;
    });
  }, [treatments, categoryFilter, statusFilter]);

  const openTreatmentEditor = (t?: TreatmentRow) => {
    if (t) {
      setEditingTreatment(t);
      setBenefitsText((t.benefits ?? []).join("\n"));
      setGalleryText((t.gallery_images ?? []).join("\n"));
    } else {
      const defaultCatId = categories[0]?.id ?? "";
      const defaultSubId = subcategories.find((s) => s.category_id === defaultCatId)?.id ?? null;
      setEditingTreatment({
        brand_key: brandKey,
        slug: "",
        name: "",
        category_id: defaultCatId,
        subcategory_id: defaultSubId,
        short_description: "",
        full_description: "",
        follow_up_description: "",
        image_url: "",
        image_alt: "",
        badge: "",
        is_featured: false,
        is_trademarked: false,
        whatsapp_message: "",
        display_order: treatments.length + 1,
        is_published: true,
      });
      setBenefitsText("");
      setGalleryText("");
    }
  };

  const handleSaveTreatment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTreatment) return;
    setConfirmTreatmentSaveOpen(true);
  };

  const executeSaveTreatment = () => {
    if (!editingTreatment) return;
    startTransition(async () => {
      const slug =
        editingTreatment.slug?.trim() ||
        (editingTreatment.name ?? "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");

      const res = await upsertTreatmentAction({
        ...editingTreatment,
        brand_key: editingTreatment.brand_key ?? brandKey,
        slug,
        short_description:
          editingTreatment.short_description || editingTreatment.full_description?.slice(0, 220),
        benefits: benefitsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        gallery_images: galleryText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      });

      if (res.error) {
        toast.error(res.error);
        return;
      }

      toast.success("Treatment saved.");
      setConfirmTreatmentSaveOpen(false);
      setEditingTreatment(null);
      router.refresh();
    });
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;
    setConfirmCatSaveOpen(true);
  };

  const executeSaveCategory = () => {
    if (!editingCategory) return;
    startTransition(async () => {
      const res = await upsertTreatmentCategoryAction(editingCategory);
      if (res.error) toast.error(res.error);
      else {
        toast.success("Category updated.");
        setConfirmCatSaveOpen(false);
        setEditingCategory(null);
        router.refresh();
      }
    });
  };

  const handleSaveSubcategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSub) return;
    setConfirmSubSaveOpen(true);
  };

  const executeSaveSubcategory = () => {
    if (!editingSub) return;
    startTransition(async () => {
      const res = await upsertTreatmentSubcategoryAction(editingSub);
      if (res.error) toast.error(res.error);
      else {
        toast.success("Subcategory updated.");
        setConfirmSubSaveOpen(false);
        setEditingSub(null);
        router.refresh();
      }
    });
  };

  const columns: ColumnDef<TreatmentRow, unknown>[] = [
    {
      accessorKey: "name",
      header: "Treatment",
      cell: ({ row }) => {
        const t = row.original;
        return (
          <div className="flex items-center gap-3">
            <AdminRowThumb src={t.image_url} alt={t.image_alt || t.name} />
            <div className="min-w-0">
              <p className="font-semibold text-[#262724]">{t.name}</p>
              <p className="text-[12px] text-[#6B7069]">
                {catMap.get(t.category_id)?.name ?? "—"}
                {t.subcategory_id ? ` · ${subMap.get(t.subcategory_id)?.name ?? ""}` : ""}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "badge",
      header: "Badge",
      cell: ({ row }) =>
        row.original.badge ? (
          <span className="rounded-full bg-[#E1E8DF] px-2.5 py-0.5 text-[11px] font-semibold text-[#18382D]">
            {row.original.badge}
          </span>
        ) : (
          <span className="text-[12px] text-[#6B7069]">—</span>
        ),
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
      cell: ({ row }) => {
        const t = row.original;
        return (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={isPending}
              onClick={() => setPublishToggleTarget(t)}
              className="rounded-lg border border-[#DDDCD5] px-2.5 py-1 text-[11.5px] font-medium hover:bg-[#F8F5EF]"
            >
              {t.is_published ? "Unpublish" : "Publish"}
            </button>
            <button
              type="button"
              onClick={() => openTreatmentEditor(t)}
              aria-label={`Edit ${t.name}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DDDCD5] text-[#234638] hover:bg-[#F8F5EF]"
            >
              <AppIcon name="Pencil" className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setDeleteTarget(t)}
              aria-label={`Delete ${t.name}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50"
            >
              <AppIcon name="Trash2" className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDDCD5] bg-white p-5">
        <div className="flex flex-wrap gap-2">
          {[
            {
              id: "services",
              label:
                scope === "pmu"
                  ? "PMU Treatments"
                  : scope === "academy"
                    ? "Fellowships & Courses"
                    : scope === "elara"
                      ? "Procedures & Protocols"
                      : "Services",
            },
            { id: "categories", label: "Categories" },
            { id: "subcategories", label: "Subcategories" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                "rounded-full border px-4 py-1.5 font-body text-[12px] font-semibold uppercase tracking-[0.12em] transition-colors",
                tab === item.id
                  ? "border-[#234638] bg-[#234638] text-white"
                  : "border-[#DDDCD5] bg-[#F8F5EF] text-[#6B7069] hover:text-[#234638]"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => openTreatmentEditor()}
          className="btn-luxury btn-luxury-primary px-5 text-[12px]"
        >
          <AppIcon name="Plus" className="h-4 w-4" />
          <span>Add Treatment</span>
        </button>
      </div>

      {tab === "services" ? (
        <DataTable
          columns={columns}
          data={filteredTreatments}
          searchPlaceholder="Search treatments by name or description…"
          filterSlot={
            <>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by category"
                className="input-luxury w-full text-[13px] sm:w-auto"
              >
                <option value="all">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
                className="input-luxury w-full text-[13px] sm:w-auto"
              >
                <option value="all">All Statuses</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </>
          }
          renderMobileCard={(t) => (
            <div className="rounded-2xl border border-[#DDDCD5] bg-white p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex min-w-0 items-center gap-3">
                  <AdminRowThumb src={t.image_url} alt={t.image_alt || t.name} />
                  <div className="min-w-0">
                    <p className="truncate font-heading text-[16px] font-semibold text-[#262724]">
                      {t.name}
                    </p>
                    <p className="truncate text-[12px] text-[#6B7069]">
                      {catMap.get(t.category_id)?.name}
                    </p>
                  </div>
                </div>
                <AdminStatusBadge status={t.is_published ? "published" : "draft"} />
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => openTreatmentEditor(t)}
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
      ) : null}

      {tab === "categories" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-[#DDDCD5] bg-white p-5 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="label-luxury text-[#4F6358]">#{cat.anchor_id}</p>
                  <h3 className="mt-1 font-heading text-[20px] font-semibold text-[#262724]">
                    {cat.name}
                  </h3>
                </div>
                <AdminStatusBadge status={cat.is_published ? "published" : "draft"} />
              </div>
              <p className="mt-2 font-body text-[13.5px] text-[#6B7069]">{cat.description}</p>
              <button
                type="button"
                onClick={() => setEditingCategory(cat)}
                className="btn-luxury btn-luxury-outline mt-4 px-4 text-[11px]"
              >
                Edit Category
              </button>
            </div>
          ))}
        </div>
      ) : null}

      {tab === "subcategories" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {subcategories.map((sub) => (
            <div
              key={sub.id}
              className="rounded-2xl border border-[#DDDCD5] bg-white p-5 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4F6358]">
                    {catMap.get(sub.category_id)?.name}
                  </p>
                  <h3 className="mt-1 font-heading text-[19px] font-semibold text-[#262724]">
                    {sub.name}
                  </h3>
                </div>
                <AdminStatusBadge status={sub.is_published ? "published" : "draft"} />
              </div>
              <button
                type="button"
                onClick={() => setEditingSub(sub)}
                className="btn-luxury btn-luxury-outline mt-4 px-4 text-[11px]"
              >
                Edit Subcategory
              </button>
            </div>
          ))}
        </div>
      ) : null}

      {/* Treatment Editor Dialog */}
      <Dialog.Root
        open={Boolean(editingTreatment)}
        onOpenChange={(o) => !o && setEditingTreatment(null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-[#18382D]/45 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] max-h-[90dvh] w-[min(94vw,680px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#DDDCD5] bg-white p-4 shadow-2xl sm:p-6">
            <Dialog.Title className="font-heading text-[22px] font-semibold text-[#262724]">
              {editingTreatment?.id ? `Edit ${editingTreatment.name}` : "Add Treatment"}
            </Dialog.Title>

            <form onSubmit={handleSaveTreatment} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                    Treatment Name *
                  </label>
                  <input
                    required
                    value={editingTreatment?.name ?? ""}
                    onChange={(e) =>
                      setEditingTreatment((p) => ({ ...p, name: e.target.value }))
                    }
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                    Stable Slug *
                  </label>
                  <input
                    required
                    value={editingTreatment?.slug ?? ""}
                    onChange={(e) =>
                      setEditingTreatment((p) => ({ ...p, slug: e.target.value }))
                    }
                    placeholder="e.g. tone-balance-therapy"
                    className="input-luxury"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                    Category *
                  </label>
                  <select
                    required
                    value={editingTreatment?.category_id ?? ""}
                    onChange={(e) =>
                      setEditingTreatment((p) => ({ ...p, category_id: e.target.value }))
                    }
                    className="input-luxury"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                    Subcategory
                  </label>
                  <select
                    value={editingTreatment?.subcategory_id ?? ""}
                    onChange={(e) =>
                      setEditingTreatment((p) => ({
                        ...p,
                        subcategory_id: e.target.value || null,
                      }))
                    }
                    className="input-luxury"
                  >
                    <option value="">None</option>
                    {subcategories
                      .filter((s) => s.category_id === editingTreatment?.category_id)
                      .map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                    Approved Badge (optional)
                  </label>
                  <input
                    value={editingTreatment?.badge ?? ""}
                    onChange={(e) =>
                      setEditingTreatment((p) => ({ ...p, badge: e.target.value }))
                    }
                    placeholder="Dermatologist-Led, Signature, Brows…"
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
                    value={editingTreatment?.display_order ?? 1}
                    onChange={(e) =>
                      setEditingTreatment((p) => ({
                        ...p,
                        display_order: Number(e.target.value),
                      }))
                    }
                    className="input-luxury"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                  Full Approved Description *
                </label>
                <textarea
                  required
                  rows={4}
                  value={editingTreatment?.full_description ?? ""}
                  onChange={(e) =>
                    setEditingTreatment((p) => ({ ...p, full_description: e.target.value }))
                  }
                  className="input-luxury"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                  Benefits / Features (one per line)
                </label>
                <textarea
                  rows={3}
                  value={benefitsText}
                  onChange={(e) => setBenefitsText(e.target.value)}
                  className="input-luxury"
                />
              </div>

              <MediaPickerField
                label="Treatment Image or Video"
                brandKey={editingTreatment?.brand_key ?? brandKey}
                value={editingTreatment?.image_url ?? ""}
                onChange={(url) => setEditingTreatment((p) => ({ ...p, image_url: url }))}
                altValue={editingTreatment?.image_alt ?? ""}
                onAltChange={(alt) => setEditingTreatment((p) => ({ ...p, image_alt: alt }))}
                bucket="treatment-images"
                accept="image/png,image/jpeg,image/webp,image/avif,video/mp4"
              />

              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                  Additional Gallery URLs (for Paramedical rotation, one per line)
                </label>
                <textarea
                  rows={2}
                  value={galleryText}
                  onChange={(e) => setGalleryText(e.target.value)}
                  className="input-luxury text-[12.5px]"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                  Custom WhatsApp Message Template (optional, use &#123;treatment&#125;)
                </label>
                <input
                  value={editingTreatment?.whatsapp_message ?? ""}
                  onChange={(e) =>
                    setEditingTreatment((p) => ({ ...p, whatsapp_message: e.target.value }))
                  }
                  className="input-luxury"
                />
              </div>

              <div className="flex flex-wrap gap-5">
                <label className="flex items-center gap-2 text-[13px]">
                  <input
                    type="checkbox"
                    checked={editingTreatment?.is_published ?? true}
                    onChange={(e) =>
                      setEditingTreatment((p) => ({ ...p, is_published: e.target.checked }))
                    }
                    className="h-4 w-4 accent-[#234638]"
                  />
                  <span>Published</span>
                </label>
                <label className="flex items-center gap-2 text-[13px]">
                  <input
                    type="checkbox"
                    checked={editingTreatment?.is_featured ?? false}
                    onChange={(e) =>
                      setEditingTreatment((p) => ({ ...p, is_featured: e.target.checked }))
                    }
                    className="h-4 w-4 accent-[#234638]"
                  />
                  <span>Featured</span>
                </label>
                <label className="flex items-center gap-2 text-[13px]">
                  <input
                    type="checkbox"
                    checked={editingTreatment?.is_trademarked ?? false}
                    onChange={(e) =>
                      setEditingTreatment((p) => ({ ...p, is_trademarked: e.target.checked }))
                    }
                    className="h-4 w-4 accent-[#234638]"
                  />
                  <span>Trademarked</span>
                </label>
              </div>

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
                  {isPending ? "Saving…" : "Save Treatment"}
                </button>
              </div>
            </form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Category Edit Dialog */}
      <Dialog.Root
        open={Boolean(editingCategory)}
        onOpenChange={(o) => !o && setEditingCategory(null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-[#18382D]/45 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] max-h-[90dvh] w-[min(94vw,520px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#DDDCD5] bg-white p-4 shadow-2xl sm:p-6">
            <Dialog.Title className="font-heading text-[20px] font-semibold">
              Edit Category
            </Dialog.Title>
            <form onSubmit={handleSaveCategory} className="mt-4 space-y-3">
              <input
                required
                value={editingCategory?.name ?? ""}
                onChange={(e) => setEditingCategory((p) => ({ ...p, name: e.target.value }))}
                placeholder="Category Name"
                className="input-luxury"
              />
              <input
                required
                value={editingCategory?.nav_label ?? ""}
                onChange={(e) => setEditingCategory((p) => ({ ...p, nav_label: e.target.value }))}
                placeholder="Sticky Nav Label"
                className="input-luxury"
              />
              <input
                value={editingCategory?.title ?? ""}
                onChange={(e) => setEditingCategory((p) => ({ ...p, title: e.target.value }))}
                placeholder="Section Heading"
                className="input-luxury"
              />
              <textarea
                rows={3}
                value={editingCategory?.description ?? ""}
                onChange={(e) =>
                  setEditingCategory((p) => ({ ...p, description: e.target.value }))
                }
                placeholder="Description"
                className="input-luxury"
              />
              <label className="flex items-center gap-2 text-[13px]">
                <input
                  type="checkbox"
                  checked={editingCategory?.is_published ?? true}
                  onChange={(e) =>
                    setEditingCategory((p) => ({ ...p, is_published: e.target.checked }))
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
                  Save Category
                </button>
              </div>
            </form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Subcategory Edit Dialog */}
      <Dialog.Root open={Boolean(editingSub)} onOpenChange={(o) => !o && setEditingSub(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-[#18382D]/45 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] max-h-[90dvh] w-[min(94vw,460px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#DDDCD5] bg-white p-4 shadow-2xl sm:p-6">
            <Dialog.Title className="font-heading text-[20px] font-semibold">
              Edit Subcategory
            </Dialog.Title>
            <form onSubmit={handleSaveSubcategory} className="mt-4 space-y-3">
              <input
                required
                value={editingSub?.name ?? ""}
                onChange={(e) => setEditingSub((p) => ({ ...p, name: e.target.value }))}
                className="input-luxury"
              />
              <label className="flex items-center gap-2 text-[13px]">
                <input
                  type="checkbox"
                  checked={editingSub?.is_published ?? true}
                  onChange={(e) =>
                    setEditingSub((p) => ({ ...p, is_published: e.target.checked }))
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
                  Save
                </button>
              </div>
            </form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <ConfirmDialog
        open={confirmTreatmentSaveOpen}
        onOpenChange={setConfirmTreatmentSaveOpen}
        title={editingTreatment?.id ? "Save Treatment Changes?" : "Create New Treatment?"}
        description={
          editingTreatment?.id
            ? `Save updates to "${editingTreatment.name ?? "this treatment"}" and publish to the live site?`
            : `Add "${editingTreatment?.name ?? "this treatment"}" to the catalogue?`
        }
        confirmLabel={editingTreatment?.id ? "Save Changes" : "Create Treatment"}
        destructive={false}
        loading={isPending}
        onConfirm={executeSaveTreatment}
      />

      <ConfirmDialog
        open={confirmCatSaveOpen}
        onOpenChange={setConfirmCatSaveOpen}
        title="Save Category Changes?"
        description={`Save updates to category "${editingCategory?.name ?? ""}"?`}
        confirmLabel="Save Category"
        destructive={false}
        loading={isPending}
        onConfirm={executeSaveCategory}
      />

      <ConfirmDialog
        open={confirmSubSaveOpen}
        onOpenChange={setConfirmSubSaveOpen}
        title="Save Subcategory Changes?"
        description={`Save updates to subcategory "${editingSub?.name ?? ""}"?`}
        confirmLabel="Save Subcategory"
        destructive={false}
        loading={isPending}
        onConfirm={executeSaveSubcategory}
      />

      <ConfirmDialog
        open={Boolean(publishToggleTarget)}
        onOpenChange={(o) => !o && setPublishToggleTarget(null)}
        title={publishToggleTarget?.is_published ? "Unpublish Treatment?" : "Publish Treatment?"}
        description={
          publishToggleTarget?.is_published
            ? `Move "${publishToggleTarget.name}" to draft and hide it from the public website?`
            : `Publish "${publishToggleTarget?.name ?? ""}" so it is visible on the live website?`
        }
        confirmLabel={publishToggleTarget?.is_published ? "Unpublish" : "Publish Live"}
        destructive={Boolean(publishToggleTarget?.is_published)}
        loading={isPending}
        onConfirm={() => {
          if (!publishToggleTarget) return;
          startTransition(async () => {
            const res = await toggleTreatmentPublishAction(
              publishToggleTarget.id,
              !publishToggleTarget.is_published
            );
            if (res.error) toast.error(res.error);
            else {
              toast.success(
                publishToggleTarget.is_published ? "Moved to draft." : "Published live."
              );
              setPublishToggleTarget(null);
              router.refresh();
            }
          });
        }}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
        title="Delete Treatment"
        description={`Are you sure you want to delete "${deleteTarget?.name}"?`}
        confirmLabel="Delete"
        loading={isPending}
        onConfirm={() => {
          if (!deleteTarget) return;
          startTransition(async () => {
            const res = await deleteTreatmentAction(deleteTarget.id);
            if (res.error) toast.error(res.error);
            else {
              toast.success("Treatment deleted.");
              setDeleteTarget(null);
              router.refresh();
            }
          });
        }}
      />
    </div>
  );
}
