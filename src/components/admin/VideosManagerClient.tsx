"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { toast } from "sonner";
import {
  deleteClinicVideoAction,
  reorderRecordsAction,
  upsertClinicVideoAction,
} from "@/actions/content";
import { AppIcon } from "@/components/icons/IconRegistry";
import { AdminStatusBadge } from "@/components/badges/ClinicBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { MediaPickerField } from "@/components/admin/MediaPickerField";
import type { ClinicVideoRow } from "@/types/database";

export function VideosManagerClient({ videos }: { videos: ClinicVideoRow[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [editing, setEditing] = useState<Partial<ClinicVideoRow> | null>(null);
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ClinicVideoRow | null>(null);
  const [pendingReorder, setPendingReorder] = useState<{ idx: number; dir: -1 | 1; title: string } | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setConfirmSaveOpen(true);
  };

  const executeSave = () => {
    if (!editing) return;
    startTransition(async () => {
      const res = await upsertClinicVideoAction(editing);
      if (res.error) toast.error(res.error);
      else {
        toast.success("Clinic video saved.");
        setConfirmSaveOpen(false);
        setEditing(null);
        router.refresh();
      }
    });
  };

  const executeMove = () => {
    if (!pendingReorder) return;
    const { idx, dir } = pendingReorder;
    const list = [...videos];
    const target = idx + dir;
    if (target < 0 || target >= list.length) return;
    const [moved] = list.splice(idx, 1);
    list.splice(target, 0, moved!);
    startTransition(async () => {
      const res = await reorderRecordsAction(
        "clinic_videos",
        list.map((v) => v.id)
      );
      if (res.error) toast.error(res.error);
      else {
        toast.success("Video order updated.");
        setPendingReorder(null);
        router.refresh();
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDDCD5] bg-white p-5">
        <div>
          <h2 className="font-heading text-[22px] font-semibold text-[#262724]">
            Inside Mayon Video Reels
          </h2>
          <p className="mt-1 font-body text-[13px] text-[#6B7069]">
            Upload MP4/WebM reels with poster thumbnails to Supabase Storage (`clinic-videos`).
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              title: "",
              caption: "",
              video_url: "",
              poster_url: "",
              display_order: videos.length + 1,
              is_published: true,
            })
          }
          className="btn-luxury btn-luxury-primary px-5 text-[12px]"
        >
          <AppIcon name="Plus" className="h-4 w-4" />
          <span>Add Clinic Video</span>
        </button>
      </div>

      {videos.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#DDDCD5] bg-white p-10 text-center font-body text-[14px] text-[#6B7069]">
          No clinic videos found yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, idx) => (
            <div
              key={video.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#DDDCD5] bg-white shadow-xs"
            >
              <div className="relative aspect-[9/12] bg-[#18382D]">
                <video
                  src={video.video_url}
                  poster={video.poster_url || undefined}
                  controls
                  muted
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-[18px] font-semibold text-[#262724]">
                      {video.title}
                    </h3>
                    <AdminStatusBadge status={video.is_published ? "published" : "draft"} />
                  </div>
                  {video.caption ? (
                    <p className="mt-1 font-body text-[13px] text-[#6B7069]">{video.caption}</p>
                  ) : null}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DDDCD5] pt-3">
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      disabled={idx === 0 || isPending}
                      onClick={() => setPendingReorder({ idx, dir: -1, title: video.title })}
                      className="rounded-lg border border-[#DDDCD5] px-2.5 py-1 text-[11.5px] disabled:opacity-40"
                    >
                      Up
                    </button>
                    <button
                      type="button"
                      disabled={idx === videos.length - 1 || isPending}
                      onClick={() => setPendingReorder({ idx, dir: 1, title: video.title })}
                      className="rounded-lg border border-[#DDDCD5] px-2.5 py-1 text-[11.5px] disabled:opacity-40"
                    >
                      Down
                    </button>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setEditing(video)}
                      aria-label={`Edit ${video.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DDDCD5] text-[#234638]"
                    >
                      <AppIcon name="Pencil" className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(video)}
                      aria-label={`Delete ${video.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-200 text-rose-700"
                    >
                      <AppIcon name="Trash2" className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog.Root open={Boolean(editing)} onOpenChange={(o) => !o && setEditing(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-[#18382D]/45 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] max-h-[90dvh] w-[min(94vw,560px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#DDDCD5] bg-white p-4 shadow-2xl sm:p-6">
            <Dialog.Title className="font-heading text-[20px] font-semibold">
              {editing?.id ? "Edit Clinic Video" : "Add Clinic Video"}
            </Dialog.Title>
            <form onSubmit={handleSave} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                  Title *
                </label>
                <input
                  required
                  value={editing?.title ?? ""}
                  onChange={(e) => setEditing((p) => ({ ...p, title: e.target.value }))}
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                  Caption (optional)
                </label>
                <input
                  value={editing?.caption ?? ""}
                  onChange={(e) => setEditing((p) => ({ ...p, caption: e.target.value }))}
                  className="input-luxury"
                />
              </div>
              <MediaPickerField
                label="Clinic Video File (MP4/WebM)"
                value={editing?.video_url ?? ""}
                onChange={(url) => setEditing((p) => ({ ...p, video_url: url }))}
                bucket="clinic-videos"
                accept="video/mp4,video/webm"
              />
              <MediaPickerField
                label="Poster Thumbnail Image"
                value={editing?.poster_url ?? ""}
                onChange={(url) => setEditing((p) => ({ ...p, poster_url: url }))}
                bucket="clinic-videos"
                accept="image/jpeg,image/png,image/webp"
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
                  {isPending ? "Saving…" : "Save Video"}
                </button>
              </div>
            </form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <ConfirmDialog
        open={confirmSaveOpen}
        onOpenChange={setConfirmSaveOpen}
        title={editing?.id ? "Save Video Changes?" : "Add Clinic Video?"}
        description={
          editing?.id
            ? `Save updates to "${editing.title ?? "this video"}"?`
            : `Add "${editing?.title ?? "this video"}" to Inside Mayon?`
        }
        confirmLabel={editing?.id ? "Save Changes" : "Add Video"}
        destructive={false}
        loading={isPending}
        onConfirm={executeSave}
      />

      <ConfirmDialog
        open={Boolean(pendingReorder)}
        onOpenChange={(o) => !o && setPendingReorder(null)}
        title="Reorder Video?"
        description={`Move "${pendingReorder?.title ?? ""}" ${pendingReorder?.dir === -1 ? "up" : "down"} in the Inside Mayon carousel?`}
        confirmLabel="Confirm Order"
        destructive={false}
        loading={isPending}
        onConfirm={executeMove}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
        title="Delete Clinic Video"
        description={`Remove "${deleteTarget?.title}" from Inside Mayon?`}
        confirmLabel="Delete"
        loading={isPending}
        onConfirm={() => {
          if (!deleteTarget) return;
          startTransition(async () => {
            const res = await deleteClinicVideoAction(deleteTarget.id);
            if (res.error) toast.error(res.error);
            else {
              toast.success("Video removed.");
              setDeleteTarget(null);
              router.refresh();
            }
          });
        }}
      />
    </div>
  );
}
