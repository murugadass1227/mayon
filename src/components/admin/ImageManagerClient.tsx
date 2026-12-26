"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { toast } from "sonner";
import { updateImageSlotAction } from "@/actions/images";
import { AppIcon } from "@/components/icons/IconRegistry";
import { MediaPickerField } from "@/components/admin/MediaPickerField";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { BRAND_WORKSPACES } from "@/config/brands";
import { isVideoAssetUrl } from "@/lib/media/media-url";
import type { ImageSlotGroup, ImageSlotItem } from "@/lib/queries/admin";
import type { BrandKey } from "@/types/database";
import { cn } from "@/lib/utils/cn";

const GROUP_LABELS: Record<"all" | ImageSlotGroup, string> = {
  all: "All Images",
  branding: "Logos & Branding",
  sections: "Heroes & Banners",
  treatments: "Services & Cards",
  blogs: "Blogs",
  videos: "Video Posters",
  testimonials: "Testimonials",
  seo: "SEO / OG Images",
  academy_story: "Academy Journey (1–5)",
};

function SlotThumbnail({ slot }: { slot: ImageSlotItem }) {
  const [failed, setFailed] = useState(false);

  if (!slot.imageUrl) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-[#F4F2EC] text-[#6B7069]">
        <AppIcon name="Image" className="h-6 w-6 opacity-50" />
        <span className="font-body text-[10px] uppercase tracking-wider">No image set</span>
      </div>
    );
  }

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-amber-50 px-2 text-center text-amber-800">
        <AppIcon name="AlertCircle" className="h-5 w-5" />
        <span className="font-body text-[10px]">Broken preview — replace</span>
      </div>
    );
  }

  if (isVideoAssetUrl(slot.imageUrl)) {
    return (
      <video
        src={slot.imageUrl}
        muted
        playsInline
        preload="metadata"
        aria-label={slot.altText || slot.label}
        className="h-full w-full bg-[#F4F2EC] object-contain object-center"
      />
    );
  }

  return (
    <Image
      src={slot.imageUrl}
      alt={slot.altText || slot.label}
      fill
      unoptimized
      sizes="(max-width: 640px) 92vw, (max-width: 1280px) 45vw, 300px"
      onError={() => setFailed(true)}
      className={cn(
        "transition-transform duration-300 group-hover:scale-[1.03]",
        slot.group === "branding"
          ? "bg-[#FAF9F6] object-contain p-3"
          : "bg-[#F4F2EC] object-contain object-center"
      )}
    />
  );
}

export function ImageManagerClient({
  initialBrand,
  slots,
}: {
  initialBrand: BrandKey;
  slots: ImageSlotItem[];
}) {
  const router = useRouter();
  const [brandFilter, setBrandFilter] = useState<BrandKey | "all">(initialBrand);
  const [groupFilter, setGroupFilter] = useState<"all" | ImageSlotGroup>("all");
  const [search, setSearch] = useState("");
  const [onlyMissing, setOnlyMissing] = useState(false);

  const [editing, setEditing] = useState<ImageSlotItem | null>(null);
  const [draftUrl, setDraftUrl] = useState("");
  const [draftAlt, setDraftAlt] = useState("");
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const brandCounts = useMemo(() => {
    const counts: Record<BrandKey | "all", number> = {
      all: slots.length,
      mayon: 0,
      elara: 0,
      academy: 0,
    };
    for (const s of slots) counts[s.brandKey] += 1;
    return counts;
  }, [slots]);

  const brandSlots = useMemo(
    () => (brandFilter === "all" ? slots : slots.filter((s) => s.brandKey === brandFilter)),
    [slots, brandFilter]
  );

  const groupCounts = useMemo(() => {
    const map: Record<string, number> = { all: brandSlots.length };
    for (const s of brandSlots) {
      map[s.group] = (map[s.group] ?? 0) + 1;
    }
    return map;
  }, [brandSlots]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return brandSlots.filter((s) => {
      if (groupFilter !== "all" && s.group !== groupFilter) return false;
      if (onlyMissing && s.imageUrl.trim() !== "") return false;
      if (term) {
        const hay = `${s.label} ${s.context} ${s.imageUrl} ${s.altText}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }, [brandSlots, groupFilter, onlyMissing, search]);

  const openEditor = (slot: ImageSlotItem) => {
    setEditing(slot);
    setDraftUrl(slot.imageUrl);
    setDraftAlt(slot.altText);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || editing.slotKind === "academy_story_frame") return;
    setConfirmSaveOpen(true);
  };

  const executeSave = () => {
    if (!editing) return;
    const slotKind = editing.slotKind;
    if (slotKind === "academy_story_frame") return;

    startTransition(async () => {
      const res = await updateImageSlotAction({
        slotKind,
        entityId: editing.entityId,
        brandKey: editing.brandKey,
        metaKey: editing.metaKey,
        pageSlug: editing.pageSlug,
        imageUrl: draftUrl,
        altText: editing.supportsAlt ? draftAlt : undefined,
        label: editing.label,
      });
      if (res.error) {
        toast.error(res.error);
        return;
      }
      toast.success(`Updated "${editing.label}" live on the website.`);
      setConfirmSaveOpen(false);
      setEditing(null);
      router.refresh();
    });
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header Summary Card */}
      <div className="rounded-2xl border border-[#DDDCD5] bg-white p-4 shadow-xs sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <h2 className="font-heading text-[20px] font-semibold leading-tight text-[#262724] sm:text-[24px]">
              Universal Image Manager
            </h2>
            <p className="mt-1 max-w-2xl font-body text-[12.5px] leading-relaxed text-[#6B7069] sm:text-[13.5px]">
              Every logo, hero banner, service card, blog cover, video poster, testimonial photo,
              and SEO share image across <strong>Mayon Aesthetic Centre</strong>,{" "}
              <strong>MayonElara</strong>, and <strong>MAP Academy</strong> — upload a new image,
              paste a URL, or edit alt text in one click.
            </p>
          </div>
          <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap">
            <Link
              href="/admin/media"
              className="btn-luxury btn-luxury-outline justify-center px-3 text-[11px] sm:px-4 sm:text-[12px]"
            >
              <AppIcon name="FolderOpen" className="h-3.5 w-3.5 shrink-0 text-[#234638] sm:h-4 sm:w-4" />
              <span className="truncate">Media Library</span>
            </Link>
            <Link
              href="/admin/map-academy/story"
              className="btn-luxury btn-luxury-outline justify-center px-3 text-[11px] sm:px-4 sm:text-[12px]"
            >
              <AppIcon name="GraduationCap" className="h-3.5 w-3.5 shrink-0 text-[#0B3C7A] sm:h-4 sm:w-4" />
              <span className="truncate">Academy Story</span>
            </Link>
          </div>
        </div>

        {/* Always-visible 3-brand color tabs */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:flex sm:flex-wrap">
          <button
            type="button"
            onClick={() => {
              setBrandFilter("all");
              setGroupFilter("all");
            }}
            className={cn(
              "inline-flex min-w-0 items-center justify-between gap-1.5 rounded-xl border px-3 py-2 font-body text-[11px] font-semibold transition-all sm:justify-start sm:gap-2 sm:px-4 sm:text-[12px]",
              brandFilter === "all"
                ? "border-[#262724] bg-[#262724] text-white shadow-sm"
                : "border-[#DDDCD5] bg-[#F8F5EF] text-[#262724] hover:border-[#262724]"
            )}
          >
            <span className="truncate">All Brands</span>
            <span className="shrink-0 rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
              {brandCounts.all}
            </span>
          </button>

          {(["mayon", "elara", "academy"] as BrandKey[]).map((bk) => {
            const ws = BRAND_WORKSPACES[bk];
            const active = brandFilter === bk;
            return (
              <button
                key={bk}
                type="button"
                onClick={() => {
                  setBrandFilter(bk);
                  setGroupFilter("all");
                }}
                style={{
                  backgroundColor: ws.badgeColor,
                  borderColor: active ? ws.accentColor : "transparent",
                }}
                className={cn(
                  "inline-flex min-w-0 items-center justify-between gap-1.5 rounded-xl border-2 px-3 py-2 font-body text-[11px] font-semibold text-white transition-all hover:brightness-110 sm:justify-start sm:gap-2 sm:px-4 sm:text-[12px]",
                  active ? "shadow-md ring-2 ring-[#C2A36B]/40" : "opacity-85 hover:opacity-100"
                )}
              >
                <span className="truncate">{ws.label}</span>
                <span className="shrink-0 rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
                  {brandCounts[bk]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Filters & Search */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#DDDCD5] bg-white p-3.5 shadow-xs sm:p-4">
        <div className="no-scrollbar flex touch-pan-x items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:pb-0">
          {(Object.keys(GROUP_LABELS) as Array<"all" | ImageSlotGroup>).map((gk) => {
            const count = groupCounts[gk] ?? 0;
            if (gk !== "all" && count === 0) return null;
            const active = groupFilter === gk;
            return (
              <button
                key={gk}
                type="button"
                onClick={() => setGroupFilter(gk)}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 font-body text-[10.5px] font-semibold uppercase tracking-[0.07em] transition-colors sm:text-[11px] sm:tracking-[0.08em]",
                  active
                    ? "border-[#234638] bg-[#234638] text-white"
                    : "border-[#DDDCD5] bg-[#F8F5EF] text-[#4F6358] hover:border-[#234638]"
                )}
              >
                {GROUP_LABELS[gk]} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <AppIcon
              name="Search"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7069]"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search hero, logo, eyebrow, lip blush, blog, SEO…"
              className="input-luxury pl-10 text-[13px]"
            />
          </div>
          <label className="flex items-center gap-2 font-body text-[12.5px] font-medium text-[#262724]">
            <input
              type="checkbox"
              checked={onlyMissing}
              onChange={(e) => setOnlyMissing(e.target.checked)}
              className="h-4 w-4 accent-[#234638]"
            />
            <span>Show empty slots only</span>
          </label>
        </div>
      </div>

      {/* Image Slot Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#DDDCD5] bg-white p-12 text-center font-body text-[14px] text-[#6B7069]">
          No image slots match your current filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((slot) => {
            const ws = BRAND_WORKSPACES[slot.brandKey];
            const isStoryFrame = slot.slotKind === "academy_story_frame";
            return (
              <div
                key={slot.id}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#DDDCD5] bg-white shadow-xs transition-all hover:border-[#C2A36B] hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F4F2EC]">
                  <SlotThumbnail key={slot.imageUrl || "empty"} slot={slot} />
                  <span
                    className="absolute left-1.5 top-1.5 rounded-full px-2 py-0.5 font-body text-[8.5px] font-semibold uppercase tracking-wider text-white shadow-xs sm:left-2 sm:top-2 sm:px-2.5 sm:text-[9.5px]"
                    style={{ backgroundColor: ws.badgeColor }}
                  >
                    {slot.brandKey === "mayon"
                      ? "Mayon"
                      : slot.brandKey === "elara"
                        ? "MayonElara"
                        : "MAP Academy"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3.5">
                  <div className="min-w-0">
                    <p className="truncate font-body text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#6B7069] sm:text-[10px] sm:tracking-[0.12em]">
                      {slot.context}
                    </p>
                    <h3 className="mt-0.5 line-clamp-2 font-heading text-[13.5px] font-semibold leading-snug text-[#262724] sm:text-[16px]">
                      {slot.label}
                    </h3>
                    {slot.imageUrl ? (
                      <p className="mt-1 truncate font-mono text-[9.5px] text-[#6B7069] sm:text-[10px]">
                        {slot.imageUrl.split("/").pop()?.split("?")[0]}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#DDDCD5] pt-2.5 sm:mt-3 sm:pt-3">
                    {isStoryFrame ? (
                      <Link
                        href="/admin/map-academy/story"
                        className="btn-luxury btn-luxury-outline min-h-[36px] w-full justify-center px-2.5 py-1.5 text-[10.5px] sm:px-3 sm:text-[11px]"
                      >
                        <AppIcon name="ExternalLink" className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">Story Editor</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openEditor(slot)}
                        className="btn-luxury btn-luxury-primary min-h-[36px] w-full justify-center px-2.5 py-1.5 text-[10.5px] sm:px-3 sm:text-[11px]"
                      >
                        <AppIcon name="Pencil" className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{slot.imageUrl ? "Change Image" : "Add Image"}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Edit Image Slot Dialog */}
      <Dialog.Root open={Boolean(editing)} onOpenChange={(o) => !o && setEditing(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-[#18382D]/50 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] max-h-[90dvh] w-[min(94vw,600px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#DDDCD5] bg-white p-4 shadow-2xl sm:p-6">
            {editing ? (
              <form onSubmit={handleSave} className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className="inline-block rounded-full px-2.5 py-0.5 font-body text-[9.5px] font-semibold uppercase tracking-wider text-white"
                      style={{ backgroundColor: BRAND_WORKSPACES[editing.brandKey].badgeColor }}
                    >
                      {BRAND_WORKSPACES[editing.brandKey].label}
                    </span>
                    <Dialog.Title className="mt-1.5 font-heading text-[22px] font-semibold text-[#262724]">
                      {editing.label}
                    </Dialog.Title>
                    <p className="font-body text-[12px] text-[#6B7069]">{editing.context}</p>
                  </div>
                  <Dialog.Close
                    aria-label="Close image editor"
                    className="focus-luxury inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DDDCD5] text-[#234638]"
                  >
                    <AppIcon name="X" className="h-4 w-4" />
                  </Dialog.Close>
                </div>

                <MediaPickerField
                  label={editing.group === "treatments" ? "Live Image or Video Asset" : "Live Image Asset"}
                  value={draftUrl}
                  onChange={setDraftUrl}
                  brandKey={editing.brandKey}
                  bucket={editing.bucket}
                  accept={
                    editing.group === "treatments"
                      ? "image/png,image/jpeg,image/webp,image/avif,video/mp4,video/webm"
                      : undefined
                  }
                  altValue={editing.supportsAlt ? draftAlt : undefined}
                  onAltChange={editing.supportsAlt ? setDraftAlt : undefined}
                  allowClear={editing.allowClear}
                />

                {editing.helperNote ? (
                  <p className="rounded-xl border border-[#DDDCD5] bg-[#F8F5EF] px-3.5 py-2.5 font-body text-[12px] text-[#4F6358]">
                    {editing.helperNote}
                  </p>
                ) : null}

                <div className="flex flex-col-reverse gap-2 border-t border-[#DDDCD5] pt-4 sm:flex-row sm:flex-wrap sm:justify-end">
                  <Dialog.Close asChild>
                    <button type="button" className="btn-luxury btn-luxury-outline w-full px-5 text-[12px] sm:w-auto">
                      Cancel
                    </button>
                  </Dialog.Close>
                  <button
                    type="submit"
                    disabled={isPending}
                    className="btn-luxury btn-luxury-primary w-full px-6 text-[12px] sm:w-auto"
                  >
                    {isPending ? "Saving…" : "Save & Publish Live"}
                  </button>
                </div>
              </form>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <ConfirmDialog
        open={confirmSaveOpen}
        onOpenChange={setConfirmSaveOpen}
        title="Publish Image Change?"
        description={`Replace the live image for "${editing?.label ?? "this item"}" across ${editing ? BRAND_WORKSPACES[editing.brandKey].label : "the website"}?`}
        confirmLabel="Publish Live"
        destructive={false}
        loading={isPending}
        onConfirm={executeSave}
      />
    </div>
  );
}
