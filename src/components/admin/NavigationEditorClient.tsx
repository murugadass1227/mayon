"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import * as Dialog from "@radix-ui/react-dialog";
import {
  deleteNavigationItemAction,
  updateSiteSettingsAction,
  upsertNavigationItemAction,
} from "@/actions/cms";
import { reorderRecordsAction } from "@/actions/content";
import { AppIcon } from "@/components/icons/IconRegistry";
import { AdminStatusBadge } from "@/components/badges/ClinicBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { MediaPickerField } from "@/components/admin/MediaPickerField";
import type {
  BrandKey,
  NavigationItemRow,
  NavigationPlacement,
  SiteSettingsRow,
  SocialLinkItem,
} from "@/types/database";

export function NavigationEditorClient({
  mode,
  brandKey = "mayon",
  settings,
  items,
}: {
  mode: "header" | "footer";
  brandKey?: BrandKey;
  settings: SiteSettingsRow;
  items: NavigationItemRow[];
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Header / Footer settings fields
  const [logoUrl, setLogoUrl] = useState(settings.logo_url);
  const [logoAlt, setLogoAlt] = useState(settings.logo_alt);
  const [headerCtaLabel, setHeaderCtaLabel] = useState(settings.header_cta_label);
  const [headerCtaPhone, setHeaderCtaPhone] = useState(settings.header_cta_phone);

  const [footerTagline, setFooterTagline] = useState(settings.footer_tagline);
  const [footerNote, setFooterNote] = useState(settings.footer_note);
  const [copyrightText, setCopyrightText] = useState(settings.copyright_text);
  const [socialLinks, setSocialLinks] = useState<SocialLinkItem[]>(settings.social_links ?? []);

  // Nav item modal
  const [editing, setEditing] = useState<Partial<NavigationItemRow> | null>(null);
  const [confirmChromeOpen, setConfirmChromeOpen] = useState(false);
  const [confirmNavSaveOpen, setConfirmNavSaveOpen] = useState(false);
  const [pendingReorder, setPendingReorder] = useState<{
    list: NavigationItemRow[];
    index: number;
    dir: -1 | 1;
    label: string;
  } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<NavigationItemRow | null>(null);

  const placements: NavigationPlacement[] =
    mode === "header"
      ? brandKey === "mayon"
        ? ["header", "header_brand"]
        : ["header_brand"]
      : ["footer_treatment", "footer_clinic"];

  const handleSaveGlobalChrome = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmChromeOpen(true);
  };

  const executeSaveGlobalChrome = () => {
    startTransition(async () => {
      const payload = {
        ...settings,
        logo_url: logoUrl,
        logo_alt: logoAlt,
        header_cta_label: headerCtaLabel,
        header_cta_phone: headerCtaPhone,
        footer_tagline: footerTagline,
        footer_note: footerNote,
        copyright_text: copyrightText,
        social_links: socialLinks,
      };
      const res = await updateSiteSettingsAction(payload);
      if (res.error) {
        toast.error(res.error);
        return;
      }
      toast.success(`${mode === "header" ? "Header" : "Footer"} branding updated.`);
      setConfirmChromeOpen(false);
      router.refresh();
    });
  };

  const handleSaveNavItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setConfirmNavSaveOpen(true);
  };

  const executeSaveNavItem = () => {
    if (!editing) return;
    startTransition(async () => {
      const res = await upsertNavigationItemAction({
        id: editing.id,
        brand_key: editing.brand_key ?? brandKey,
        placement: editing.placement ?? placements[0],
        label: editing.label ?? "",
        href: editing.href ?? "/",
        open_in_new_tab: Boolean(editing.open_in_new_tab),
        display_order: Number(editing.display_order ?? 1),
        is_published: editing.is_published ?? true,
      });
      if (res.error) {
        toast.error(res.error);
        return;
      }
      toast.success("Navigation link saved.");
      setConfirmNavSaveOpen(false);
      setEditing(null);
      router.refresh();
    });
  };

  const executeMove = () => {
    if (!pendingReorder) return;
    const { list, index, dir } = pendingReorder;
    const targetIdx = index + dir;
    if (targetIdx < 0 || targetIdx >= list.length) return;
    const reordered = [...list];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, moved!);
    startTransition(async () => {
      const res = await reorderRecordsAction(
        "navigation_items",
        reordered.map((r) => r.id)
      );
      if (res.error) toast.error(res.error);
      else {
        toast.success("Order updated.");
        setPendingReorder(null);
        router.refresh();
      }
    });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    startTransition(async () => {
      const res = await deleteNavigationItemAction(deleteTarget.id);
      if (res.error) toast.error(res.error);
      else {
        toast.success("Navigation link deleted.");
        setDeleteTarget(null);
        router.refresh();
      }
    });
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSaveGlobalChrome}
        className="rounded-2xl border border-[#DDDCD5] bg-white p-5 shadow-xs sm:p-6"
      >
        <h2 className="font-heading text-[20px] font-semibold text-[#262724]">
          {mode === "header" ? "Header Brand & Call CTA" : "Footer Content & Social Links"}
        </h2>

        {mode === "header" ? (
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <MediaPickerField
              label="Brand Logo"
              brandKey={brandKey}
              value={logoUrl}
              onChange={setLogoUrl}
              altValue={logoAlt}
              onAltChange={setLogoAlt}
              bucket="branding"
              allowClear={false}
            />
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7069]">
                  Call CTA Label
                </label>
                <input
                  value={headerCtaLabel}
                  onChange={(e) => setHeaderCtaLabel(e.target.value)}
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7069]">
                  Call CTA Phone Target (tel:)
                </label>
                <input
                  value={headerCtaPhone}
                  onChange={(e) => setHeaderCtaPhone(e.target.value)}
                  className="input-luxury"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-1.5 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7069]">
                  Footer Clinic Tagline
                </label>
                <textarea
                  rows={2}
                  value={footerTagline}
                  onChange={(e) => setFooterTagline(e.target.value)}
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7069]">
                  Copyright Notice (use &#123;YEAR&#125; for dynamic year)
                </label>
                <input
                  value={copyrightText}
                  onChange={(e) => setCopyrightText(e.target.value)}
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7069]">
                  Footer Bottom Note
                </label>
                <input
                  value={footerNote}
                  onChange={(e) => setFooterNote(e.target.value)}
                  className="input-luxury"
                />
              </div>
            </div>

            <div className="border-t border-[#DDDCD5] pt-4">
              <p className="font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[#4F6358]">
                Social Media Links (blank links stay hidden automatically)
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {socialLinks.map((social, idx) => (
                  <div
                    key={`${social.platform}-${social.label}-${idx}`}
                    className="rounded-xl border border-[#DDDCD5] p-3"
                  >
                    <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
                      {social.label} ({social.platform})
                    </label>
                    <input
                      type="url"
                      value={social.url}
                      placeholder="https://... (leave empty to hide)"
                      onChange={(e) => {
                        const next = [...socialLinks];
                        next[idx] = { ...social, url: e.target.value };
                        setSocialLinks(next);
                      }}
                      className="input-luxury text-[13px]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            disabled={isPending}
            className="btn-luxury btn-luxury-primary focus-luxury px-6 text-[12px]"
          >
            {isPending ? "Saving…" : "Save & Publish"}
          </button>
        </div>
      </form>

      {/* Navigation link groups */}
      {placements.map((placement) => {
        const list = items
          .filter((i) => i.placement === placement)
          .sort((a, b) => a.display_order - b.display_order);

        const groupTitle =
          placement === "header"
            ? "Header Navigation Links"
            : placement === "header_brand"
              ? "Header Brand Switcher Buttons (MAYONELARA / MAP ACADEMY)"
              : placement === "footer_treatment"
                ? "Footer Treatments / Programmes Links"
                : "Footer Quick Links";

        return (
          <div
            key={placement}
            className="rounded-2xl border border-[#DDDCD5] bg-white p-5 shadow-xs sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-heading text-[19px] font-semibold text-[#262724]">
                {groupTitle}
              </h3>
              <button
                type="button"
                onClick={() =>
                  setEditing({
                    placement,
                    label: "",
                    href: "/",
                    open_in_new_tab: false,
                    display_order: list.length + 1,
                    is_published: true,
                  })
                }
                className="btn-luxury btn-luxury-primary focus-luxury px-4 text-[11px]"
              >
                <AppIcon name="Plus" className="h-3.5 w-3.5" />
                <span>Add Link</span>
              </button>
            </div>

            <div className="mt-4 divide-y divide-[#DDDCD5]/70">
              {list.length === 0 ? (
                <p className="py-6 text-center font-body text-[13px] text-[#6B7069]">
                  No links configured in this group yet.
                </p>
              ) : (
                list.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span className="font-body text-[14px] font-semibold text-[#262724]">
                          {item.label}
                        </span>
                        <AdminStatusBadge status={item.is_published ? "published" : "draft"} />
                      </div>
                      <p className="mt-0.5 font-body text-[12.5px] text-[#6B7069]">{item.href}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={idx === 0 || isPending}
                        onClick={() => setPendingReorder({ list, index: idx, dir: -1, label: item.label })}
                        className="rounded-lg border border-[#DDDCD5] px-2.5 py-1.5 font-body text-[12px] text-[#262724] disabled:opacity-40"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={idx === list.length - 1 || isPending}
                        onClick={() => setPendingReorder({ list, index: idx, dir: 1, label: item.label })}
                        className="rounded-lg border border-[#DDDCD5] px-2.5 py-1.5 font-body text-[12px] text-[#262724] disabled:opacity-40"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditing(item)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DDDCD5] text-[#234638] hover:bg-[#F8F5EF]"
                        aria-label={`Edit ${item.label}`}
                      >
                        <AppIcon name="Pencil" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50"
                        aria-label={`Delete ${item.label}`}
                      >
                        <AppIcon name="Trash2" className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}

      {/* Add/Edit Dialog */}
      <Dialog.Root open={Boolean(editing)} onOpenChange={(o) => !o && setEditing(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-[#18382D]/45 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] max-h-[90dvh] w-[min(92vw,460px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#DDDCD5] bg-white p-4 shadow-2xl sm:p-6">
            <Dialog.Title className="font-heading text-[20px] font-semibold text-[#262724]">
              {editing?.id ? "Edit Navigation Link" : "Add Navigation Link"}
            </Dialog.Title>
            <form onSubmit={handleSaveNavItem} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
                  Label
                </label>
                <input
                  required
                  value={editing?.label ?? ""}
                  onChange={(e) => setEditing((prev) => ({ ...prev, label: e.target.value }))}
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="mb-1 block font-body text-[11px] font-semibold uppercase text-[#6B7069]">
                  Destination Path or URL
                </label>
                <input
                  required
                  value={editing?.href ?? ""}
                  onChange={(e) => setEditing((prev) => ({ ...prev, href: e.target.value }))}
                  className="input-luxury"
                />
              </div>
              <label className="flex items-center gap-2.5 font-body text-[13px] text-[#262724]">
                <input
                  type="checkbox"
                  checked={editing?.is_published ?? true}
                  onChange={(e) =>
                    setEditing((prev) => ({ ...prev, is_published: e.target.checked }))
                  }
                  className="h-4 w-4 accent-[#234638]"
                />
                <span>Published (visible on live website)</span>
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
                  {isPending ? "Saving…" : "Save Link"}
                </button>
              </div>
            </form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <ConfirmDialog
        open={confirmChromeOpen}
        onOpenChange={setConfirmChromeOpen}
        title={mode === "header" ? "Save Header Branding?" : "Save Footer Content?"}
        description={`Publish updated ${mode === "header" ? "header logo and CTA" : "footer text and social links"} live on the website?`}
        confirmLabel="Save & Publish"
        destructive={false}
        loading={isPending}
        onConfirm={executeSaveGlobalChrome}
      />

      <ConfirmDialog
        open={confirmNavSaveOpen}
        onOpenChange={setConfirmNavSaveOpen}
        title={editing?.id ? "Save Navigation Link?" : "Add Navigation Link?"}
        description={
          editing?.id
            ? `Save changes to navigation link "${editing.label ?? ""}"?`
            : `Add "${editing?.label ?? ""}" to site navigation?`
        }
        confirmLabel={editing?.id ? "Save Link" : "Add Link"}
        destructive={false}
        loading={isPending}
        onConfirm={executeSaveNavItem}
      />

      <ConfirmDialog
        open={Boolean(pendingReorder)}
        onOpenChange={(o) => !o && setPendingReorder(null)}
        title="Reorder Navigation Link?"
        description={`Move "${pendingReorder?.label ?? ""}" ${pendingReorder?.dir === -1 ? "up" : "down"} in the menu order?`}
        confirmLabel="Confirm Order"
        destructive={false}
        loading={isPending}
        onConfirm={executeMove}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
        title="Delete Navigation Link"
        description={`Are you sure you want to remove "${deleteTarget?.label}" from navigation?`}
        confirmLabel="Delete"
        loading={isPending}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
