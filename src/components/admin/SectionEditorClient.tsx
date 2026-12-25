"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { toast } from "sonner";
import {
  deleteSectionItemAction,
  updatePageSectionAction,
  upsertSectionItemAction,
} from "@/actions/cms";
import { reorderRecordsAction } from "@/actions/content";
import { AppIcon, CMS_CLINIC_ICON_OPTIONS } from "@/components/icons/IconRegistry";
import { AdminStatusBadge } from "@/components/badges/ClinicBadge";
import { AdminRowThumb } from "@/components/admin/AdminRowThumb";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { MediaPickerField } from "@/components/admin/MediaPickerField";
import type { ApprovedPageSlug, PageSectionItemRow, PageSectionRow } from "@/types/database";

type FullSection = PageSectionRow & { items: PageSectionItemRow[] };

function SectionCard({
  pageSlug,
  section,
}: {
  pageSlug: ApprovedPageSlug;
  section: FullSection;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const initialSource = (section.draft_data ?? section) as Partial<PageSectionRow>;
  const [eyebrow, setEyebrow] = useState(initialSource.eyebrow ?? section.eyebrow);
  const [title, setTitle] = useState(initialSource.title ?? section.title);
  const [subtitle, setSubtitle] = useState(initialSource.subtitle ?? section.subtitle);
  const [description, setDescription] = useState(
    initialSource.description ?? section.description
  );
  const [paragraphsText, setParagraphsText] = useState(
    (initialSource.body_paragraphs ?? section.body_paragraphs ?? []).join("\n\n")
  );
  const [primaryLabel, setPrimaryLabel] = useState(
    initialSource.primary_cta_label ?? section.primary_cta_label
  );
  const [primaryHref, setPrimaryHref] = useState(
    initialSource.primary_cta_href ?? section.primary_cta_href
  );
  const [secondaryLabel, setSecondaryLabel] = useState(
    initialSource.secondary_cta_label ?? section.secondary_cta_label
  );
  const [secondaryHref, setSecondaryHref] = useState(
    initialSource.secondary_cta_href ?? section.secondary_cta_href
  );
  const [imageUrl, setImageUrl] = useState(initialSource.image_url ?? section.image_url);
  const [imageAlt, setImageAlt] = useState(initialSource.image_alt ?? section.image_alt);
  const [badgesText, setBadgesText] = useState(
    (initialSource.badges ?? section.badges ?? []).join(", ")
  );
  const [isPublished, setIsPublished] = useState(section.is_published);
  const [isEnabled, setIsEnabled] = useState(section.is_enabled);

  // Child item modal
  const [editingItem, setEditingItem] = useState<Partial<PageSectionItemRow> | null>(null);
  const [itemBulletsText, setItemBulletsText] = useState("");
  const [pendingSectionSave, setPendingSectionSave] = useState<null | boolean>(null);
  const [confirmItemSaveOpen, setConfirmItemSaveOpen] = useState(false);
  const [pendingReorder, setPendingReorder] = useState<{ index: number; dir: -1 | 1; title: string } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PageSectionItemRow | null>(null);

  const saveSection = (asDraft: boolean) => {
    setPendingSectionSave(asDraft);
  };

  const executeSaveSection = () => {
    if (pendingSectionSave === null) return;
    const asDraft = pendingSectionSave;
    startTransition(async () => {
      const body_paragraphs = paragraphsText
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean);
      const badges = badgesText
        .split(",")
        .map((b) => b.trim())
        .filter(Boolean);

      const res = await updatePageSectionAction(
        pageSlug,
        {
          id: section.id,
          eyebrow,
          title,
          subtitle,
          description,
          body_paragraphs,
          primary_cta_label: primaryLabel,
          primary_cta_href: primaryHref,
          secondary_cta_label: secondaryLabel,
          secondary_cta_href: secondaryHref,
          image_url: imageUrl,
          image_alt: imageAlt,
          badges,
          metadata: section.metadata,
          is_published: isPublished,
          is_enabled: isEnabled,
        },
        asDraft
      );

      if (res.error) {
        toast.error(res.error);
        return;
      }

      toast.success(asDraft ? "Draft saved." : "Section published live.");
      setPendingSectionSave(null);
      router.refresh();
    });
  };

  const openItemEditor = (item?: PageSectionItemRow) => {
    if (item) {
      setEditingItem(item);
      setItemBulletsText((item.bullets ?? []).join("\n"));
    } else {
      setEditingItem({
        section_id: section.id,
        title: "",
        subtitle: "",
        description: "",
        badge_text: "",
        icon_name: "Sparkles",
        image_url: "",
        image_alt: "",
        link_label: "",
        link_href: "",
        display_order: (section.items?.length ?? 0) + 1,
        is_published: true,
      });
      setItemBulletsText("");
    }
  };

  const saveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    setConfirmItemSaveOpen(true);
  };

  const executeSaveItem = () => {
    if (!editingItem) return;
    startTransition(async () => {
      const bullets = itemBulletsText
        .split("\n")
        .map((b) => b.trim())
        .filter(Boolean);

      const res = await upsertSectionItemAction(pageSlug, {
        ...editingItem,
        section_id: section.id,
        bullets,
      });
      if (res.error) {
        toast.error(res.error);
        return;
      }
      toast.success("Section item saved.");
      setConfirmItemSaveOpen(false);
      setEditingItem(null);
      router.refresh();
    });
  };

  const executeMoveItem = () => {
    if (!pendingReorder) return;
    const { index, dir } = pendingReorder;
    const list = [...(section.items ?? [])];
    const target = index + dir;
    if (target < 0 || target >= list.length) return;
    const [moved] = list.splice(index, 1);
    list.splice(target, 0, moved!);
    startTransition(async () => {
      const res = await reorderRecordsAction(
        "page_section_items",
        list.map((i) => i.id)
      );
      if (res.error) toast.error(res.error);
      else {
        toast.success("Item order updated.");
        setPendingReorder(null);
        router.refresh();
      }
    });
  };

  const confirmDeleteItem = () => {
    if (!deleteTarget) return;
    startTransition(async () => {
      const res = await deleteSectionItemAction(pageSlug, deleteTarget.id);
      if (res.error) toast.error(res.error);
      else {
        toast.success("Item deleted.");
        setDeleteTarget(null);
        router.refresh();
      }
    });
  };

  const derivedBrandKey =
    pageSlug === "mayon-elara" ? "elara" : pageSlug === "map-academy" ? "academy" : "mayon";

  return (
    <div className="rounded-2xl border border-[#DDDCD5] bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDDCD5] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-heading text-[20px] font-semibold capitalize text-[#262724]">
              {section.section_key.replace(/_/g, " ")}
            </h2>
            <AdminStatusBadge status={isPublished && isEnabled ? "published" : "draft"} />
            {section.draft_data ? (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-body text-[11px] font-semibold text-amber-900">
                Unsaved Draft
              </span>
            ) : null}
          </div>
          <p className="mt-1 font-body text-[12px] text-[#6B7069]">
            Updated {new Date(section.updated_at).toLocaleString()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 font-body text-[12.5px] font-medium text-[#262724]">
            <input
              type="checkbox"
              checked={isEnabled}
              onChange={(e) => setIsEnabled(e.target.checked)}
              className="h-4 w-4 accent-[#234638]"
            />
            <span>Section Enabled</span>
          </label>
          <label className="flex items-center gap-2 font-body text-[12.5px] font-medium text-[#262724]">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="h-4 w-4 accent-[#234638]"
            />
            <span>Published</span>
          </label>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
            Eyebrow Label
          </label>
          <input value={eyebrow} onChange={(e) => setEyebrow(e.target.value)} className="input-luxury" />
        </div>
        <div>
          <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
            Section Title / Heading
          </label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="input-luxury" />
        </div>
        <div>
          <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
            Subtitle / Note
          </label>
          <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} className="input-luxury" />
        </div>
        <div>
          <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
            Verified Badges (comma-separated)
          </label>
          <input
            value={badgesText}
            onChange={(e) => setBadgesText(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
            Description
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
            Body Paragraphs (separate paragraphs with a blank line)
          </label>
          <textarea
            rows={4}
            value={paragraphsText}
            onChange={(e) => setParagraphsText(e.target.value)}
            className="input-luxury"
          />
        </div>

        <div>
          <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
            Primary CTA Label
          </label>
          <input
            value={primaryLabel}
            onChange={(e) => setPrimaryLabel(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
            Primary CTA Link
          </label>
          <input
            value={primaryHref}
            onChange={(e) => setPrimaryHref(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
            Secondary CTA Label
          </label>
          <input
            value={secondaryLabel}
            onChange={(e) => setSecondaryLabel(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
            Secondary CTA Link
          </label>
          <input
            value={secondaryHref}
            onChange={(e) => setSecondaryHref(e.target.value)}
            className="input-luxury"
          />
        </div>

        <div className="md:col-span-2">
          <MediaPickerField
            label="Section Image"
            brandKey={derivedBrandKey}
            value={imageUrl}
            onChange={setImageUrl}
            altValue={imageAlt}
            onAltChange={setImageAlt}
            bucket={section.section_key.includes("hero") ? "hero-images" : "general-media"}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap justify-end gap-2.5">
        <button
          type="button"
          disabled={isPending}
          onClick={() => saveSection(true)}
          className="btn-luxury btn-luxury-outline px-5 text-[12px]"
        >
          Save Draft
        </button>
        <button
          type="button"
          disabled={isPending}
          onClick={() => saveSection(false)}
          className="btn-luxury btn-luxury-primary px-6 text-[12px]"
        >
          {isPending ? "Saving…" : "Publish Section"}
        </button>
      </div>

      {/* Section Items Manager */}
      <div className="mt-6 border-t border-[#DDDCD5] pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-heading text-[17px] font-semibold text-[#234638]">
            Section Items ({section.items?.length ?? 0})
          </h3>
          <button
            type="button"
            onClick={() => openItemEditor()}
            className="btn-luxury btn-luxury-outline px-4 text-[11px]"
          >
            <AppIcon name="Plus" className="h-3.5 w-3.5" />
            <span>Add Item</span>
          </button>
        </div>

        {section.items && section.items.length > 0 ? (
          <div className="mt-3 divide-y divide-[#DDDCD5]/70">
            {section.items.map((item, idx) => (
              <div
                key={item.id}
                className="flex flex-col gap-2.5 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  {item.image_url ? (
                    <AdminRowThumb
                      src={item.image_url}
                      alt={item.image_alt || item.title}
                      className="mt-0.5"
                    />
                  ) : (
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E1E8DF] text-[#234638]">
                      <AppIcon name={item.icon_name || "Sparkles"} className="h-4 w-4" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-body text-[13.5px] font-semibold text-[#262724]">
                        {item.title}
                      </span>
                      {item.subtitle ? (
                        <span className="font-body text-[12px] text-[#6B7069]">
                          · {item.subtitle}
                        </span>
                      ) : null}
                      <AdminStatusBadge status={item.is_published ? "published" : "draft"} />
                    </div>
                    {item.description ? (
                      <p className="mt-0.5 line-clamp-1 font-body text-[12px] text-[#6B7069]">
                        {item.description}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0 || isPending}
                    onClick={() => setPendingReorder({ index: idx, dir: -1, title: item.title })}
                    className="rounded-lg border border-[#DDDCD5] px-2.5 py-1 font-body text-[11.5px] disabled:opacity-40"
                  >
                    Up
                  </button>
                  <button
                    type="button"
                    disabled={idx === section.items.length - 1 || isPending}
                    onClick={() => setPendingReorder({ index: idx, dir: 1, title: item.title })}
                    className="rounded-lg border border-[#DDDCD5] px-2.5 py-1 font-body text-[11.5px] disabled:opacity-40"
                  >
                    Down
                  </button>
                  <button
                    type="button"
                    onClick={() => openItemEditor(item)}
                    aria-label={`Edit ${item.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DDDCD5] text-[#234638]"
                  >
                    <AppIcon name="Pencil" className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    aria-label={`Delete ${item.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-200 text-rose-700"
                  >
                    <AppIcon name="Trash2" className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 font-body text-[12.5px] text-[#6B7069]">
            No repeatable items attached to this section.
          </p>
        )}
      </div>

      {/* Item Dialog */}
      <Dialog.Root open={Boolean(editingItem)} onOpenChange={(o) => !o && setEditingItem(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-[#18382D]/45 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] max-h-[90dvh] w-[min(94vw,580px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#DDDCD5] bg-white p-4 shadow-2xl sm:p-6">
            <Dialog.Title className="font-heading text-[20px] font-semibold text-[#262724]">
              {editingItem?.id ? "Edit Section Item" : "Add Section Item"}
            </Dialog.Title>
            <form onSubmit={saveItem} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
                    Title *
                  </label>
                  <input
                    required
                    value={editingItem?.title ?? ""}
                    onChange={(e) => setEditingItem((p) => ({ ...p, title: e.target.value }))}
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
                    Subtitle / Label
                  </label>
                  <input
                    value={editingItem?.subtitle ?? ""}
                    onChange={(e) => setEditingItem((p) => ({ ...p, subtitle: e.target.value }))}
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
                    Badge Text
                  </label>
                  <input
                    value={editingItem?.badge_text ?? ""}
                    onChange={(e) => setEditingItem((p) => ({ ...p, badge_text: e.target.value }))}
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
                    Icon (Approved Registry)
                  </label>
                  <select
                    value={editingItem?.icon_name ?? "Sparkles"}
                    onChange={(e) => setEditingItem((p) => ({ ...p, icon_name: e.target.value }))}
                    className="input-luxury"
                  >
                    {CMS_CLINIC_ICON_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editingItem?.description ?? ""}
                  onChange={(e) => setEditingItem((p) => ({ ...p, description: e.target.value }))}
                  className="input-luxury"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
                    Link Label
                  </label>
                  <input
                    value={editingItem?.link_label ?? ""}
                    onChange={(e) => setEditingItem((p) => ({ ...p, link_label: e.target.value }))}
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
                    Link URL
                  </label>
                  <input
                    value={editingItem?.link_href ?? ""}
                    onChange={(e) => setEditingItem((p) => ({ ...p, link_href: e.target.value }))}
                    className="input-luxury"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
                  Bullet Points (one per line)
                </label>
                <textarea
                  rows={3}
                  value={itemBulletsText}
                  onChange={(e) => setItemBulletsText(e.target.value)}
                  className="input-luxury"
                />
              </div>

              <MediaPickerField
                label="Item Image (optional)"
                brandKey={derivedBrandKey}
                value={editingItem?.image_url ?? ""}
                onChange={(url) => setEditingItem((p) => ({ ...p, image_url: url }))}
                altValue={editingItem?.image_alt ?? ""}
                onAltChange={(alt) => setEditingItem((p) => ({ ...p, image_alt: alt }))}
                bucket="general-media"
              />

              <label className="flex items-center gap-2 font-body text-[13px]">
                <input
                  type="checkbox"
                  checked={editingItem?.is_published ?? true}
                  onChange={(e) =>
                    setEditingItem((p) => ({ ...p, is_published: e.target.checked }))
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
                  {isPending ? "Saving…" : "Save Item"}
                </button>
              </div>
            </form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <ConfirmDialog
        open={pendingSectionSave !== null}
        onOpenChange={(o) => !o && setPendingSectionSave(null)}
        title={pendingSectionSave ? "Save Section Draft?" : "Publish Section Live?"}
        description={
          pendingSectionSave
            ? `Save draft changes for "${section.section_key.replace(/_/g, " ")}" without publishing live yet?`
            : `Publish updated "${section.section_key.replace(/_/g, " ")}" directly to the live website?`
        }
        confirmLabel={pendingSectionSave ? "Save Draft" : "Publish Section"}
        destructive={false}
        loading={isPending}
        onConfirm={executeSaveSection}
      />

      <ConfirmDialog
        open={confirmItemSaveOpen}
        onOpenChange={setConfirmItemSaveOpen}
        title={editingItem?.id ? "Save Item Changes?" : "Add Section Item?"}
        description={
          editingItem?.id
            ? `Save updates to "${editingItem.title ?? "this item"}"?`
            : `Add "${editingItem?.title ?? "this item"}" to this section?`
        }
        confirmLabel={editingItem?.id ? "Save Item" : "Add Item"}
        destructive={false}
        loading={isPending}
        onConfirm={executeSaveItem}
      />

      <ConfirmDialog
        open={Boolean(pendingReorder)}
        onOpenChange={(o) => !o && setPendingReorder(null)}
        title="Reorder Section Item?"
        description={`Move "${pendingReorder?.title ?? ""}" ${pendingReorder?.dir === -1 ? "up" : "down"}?`}
        confirmLabel="Confirm Order"
        destructive={false}
        loading={isPending}
        onConfirm={executeMoveItem}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
        title="Delete Section Item"
        description={`Remove "${deleteTarget?.title}" from this section?`}
        confirmLabel="Delete"
        loading={isPending}
        onConfirm={confirmDeleteItem}
      />
    </div>
  );
}

export function SectionEditorClient({
  pageSlug,
  pageTitle,
  routePath,
  sections,
}: {
  pageSlug: ApprovedPageSlug;
  pageTitle: string;
  routePath: string;
  sections: FullSection[];
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDDCD5] bg-white p-5">
        <div>
          <h2 className="font-heading text-[22px] font-semibold text-[#262724]">
            {pageTitle} Content
          </h2>
          <p className="mt-1 font-body text-[13px] text-[#6B7069]">
            Edit structured sections for <code className="text-[#234638]">{routePath}</code>.
            New public pages cannot be created without clinic approval.
          </p>
        </div>
        <a
          href={routePath}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-luxury btn-luxury-outline px-5 text-[12px]"
        >
          Preview Live Page
        </a>
      </div>

      {sections.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#DDDCD5] bg-white p-8 text-center font-body text-[14px] text-[#6B7069]">
          No CMS sections seeded yet for this page. Run the Supabase database migrations and seed
          SQL first.
        </div>
      ) : (
        <div className="space-y-6">
          {sections.map((section) => (
            <SectionCard key={section.id} pageSlug={pageSlug} section={section} />
          ))}
        </div>
      )}
    </div>
  );
}
