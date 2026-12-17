"use client";

import Image from "next/image";
import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  deleteMediaAssetAction,
  updateMediaAltAction,
  uploadMediaAssetAction,
} from "@/actions/media";
import { AppIcon } from "@/components/icons/IconRegistry";
import { AdminStatusBadge } from "@/components/badges/ClinicBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import type { BrandKey, MediaAssetRow, MediaBucket } from "@/types/database";

const BUCKETS: MediaBucket[] = [
  "branding",
  "hero-images",
  "treatment-images",
  "clinic-videos",
  "blog-images",
  "general-media",
  "private-drafts",
];

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function MediaLibraryClient({
  brandKey = "mayon",
  assets,
}: {
  brandKey?: BrandKey;
  assets: MediaAssetRow[];
}) {
  const router = useRouter();
  const [bucketFilter, setBucketFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [uploadBucket, setUploadBucket] = useState<MediaBucket>("general-media");
  const [altInput, setAltInput] = useState("");
  const [editingAltId, setEditingAltId] = useState<string | null>(null);
  const [editingAltValue, setEditingAltValue] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<MediaAssetRow | null>(null);
  const [isPending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    return assets.filter((a) => {
      if (bucketFilter !== "all" && a.bucket !== bucketFilter) return false;
      if (
        search &&
        !a.file_name.toLowerCase().includes(search.toLowerCase()) &&
        !a.alt_text.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [assets, bucketFilter, search]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.set("file", file);
    fd.set("bucket", uploadBucket);
    fd.set("brandKey", brandKey);
    fd.set("altText", altInput || file.name);

    startTransition(async () => {
      const res = await uploadMediaAssetAction(fd);
      if (res.error) toast.error(res.error);
      else {
        toast.success(`Uploaded "${file.name}" to ${uploadBucket}.`);
        setAltInput("");
        router.refresh();
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#DDDCD5] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-[22px] font-semibold text-[#262724]">
              Supabase Media Library
            </h2>
            <p className="mt-1 font-body text-[13px] text-[#6B7069]">
              Upload validated clinic images and videos across dedicated Storage buckets.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-[#DDDCD5] bg-[#F8F5EF]/60 p-4 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-4">
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Destination Bucket
            </label>
            <select
              value={uploadBucket}
              onChange={(e) => setUploadBucket(e.target.value as MediaBucket)}
              className="input-luxury text-[13px]"
            >
              {BUCKETS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-5">
            <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
              Alt Text / Description
            </label>
            <input
              value={altInput}
              onChange={(e) => setAltInput(e.target.value)}
              placeholder="Accessible image or video description"
              className="input-luxury text-[13px]"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="btn-luxury btn-luxury-primary w-full cursor-pointer px-4 text-[12px]">
              <AppIcon name="Upload" className="h-4 w-4" />
              <span>{isPending ? "Uploading…" : "Upload File"}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/avif,video/mp4,video/webm"
                disabled={isPending}
                onChange={handleUpload}
                className="sr-only"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <AppIcon
            name="Search"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7069]"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search media by filename or alt text…"
            className="input-luxury pl-10 text-[13px]"
          />
        </div>

        <select
          value={bucketFilter}
          onChange={(e) => setBucketFilter(e.target.value)}
          aria-label="Filter by storage bucket"
          className="input-luxury w-auto text-[13px]"
        >
          <option value="all">All Buckets ({assets.length})</option>
          {BUCKETS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#DDDCD5] bg-white p-10 text-center font-body text-[14px] text-[#6B7069]">
          No media assets recorded in database yet. Run `npm run supabase:setup` after migrations
          or upload a file above.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((asset) => (
            <div
              key={asset.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#DDDCD5] bg-white shadow-xs"
            >
              <div className="relative aspect-[4/3] bg-[#E1E8DF]/50">
                {asset.media_type === "video" ? (
                  <video
                    src={asset.public_url}
                    controls
                    muted
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                ) : asset.media_type === "document" ? (
                  <div className="flex h-full flex-col items-center justify-center gap-2 bg-[#EEF4FB] text-[#0B3C7A]">
                    <AppIcon name="FileText" className="h-9 w-9" />
                    <span className="font-body text-[11px] font-semibold uppercase tracking-wider">
                      PDF Document
                    </span>
                  </div>
                ) : asset.public_url ? (
                  <Image
                    src={asset.public_url}
                    alt={asset.alt_text || asset.file_name}
                    fill
                    sizes="(max-width: 640px) 92vw, 280px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-[12px] text-[#6B7069]">
                    Private Draft Asset
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E1E8DF] px-2 py-0.5 text-[10px] font-semibold text-[#18382D]">
                      {asset.bucket}
                    </span>
                    <AdminStatusBadge status={asset.is_public ? "published" : "draft"} />
                  </div>
                  <p className="mt-2 truncate font-body text-[13px] font-semibold text-[#262724]">
                    {asset.file_name}
                  </p>
                  <p className="text-[11.5px] text-[#6B7069]">
                    {asset.mime_type} · {formatBytes(asset.file_size_bytes)}
                  </p>

                  {editingAltId === asset.id ? (
                    <div className="mt-2 flex gap-1.5">
                      <input
                        value={editingAltValue}
                        onChange={(e) => setEditingAltValue(e.target.value)}
                        className="input-luxury min-h-[34px] py-1 text-[12px]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          startTransition(async () => {
                            const res = await updateMediaAltAction(asset.id, editingAltValue);
                            if (res.error) toast.error(res.error);
                            else {
                              toast.success("Alt text updated.");
                              setEditingAltId(null);
                              router.refresh();
                            }
                          })
                        }
                        className="rounded-lg bg-[#234638] px-2.5 text-[11px] font-medium text-white"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <p className="mt-1.5 line-clamp-1 font-body text-[12px] text-[#6B7069]">
                      Alt: {asset.alt_text || "—"}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DDDCD5] pt-3">
                  <div className="flex gap-1.5">
                    {asset.public_url ? (
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(asset.public_url);
                          toast.success("Public URL copied.");
                        }}
                        className="rounded-lg border border-[#DDDCD5] px-2.5 py-1 text-[11px] font-medium text-[#234638]"
                      >
                        Copy URL
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => {
                        setEditingAltId(asset.id);
                        setEditingAltValue(asset.alt_text);
                      }}
                      className="rounded-lg border border-[#DDDCD5] px-2.5 py-1 text-[11px]"
                    >
                      Edit Alt
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(asset)}
                    aria-label={`Delete ${asset.file_name}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-200 text-rose-700"
                  >
                    <AppIcon name="Trash2" className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
        title="Delete Media Asset"
        description={`Delete "${deleteTarget?.file_name}" permanently from ${deleteTarget?.bucket}?`}
        confirmLabel="Delete"
        loading={isPending}
        onConfirm={() => {
          if (!deleteTarget) return;
          startTransition(async () => {
            const res = await deleteMediaAssetAction(deleteTarget.id);
            if (res.error) toast.error(res.error);
            else {
              toast.success("Media asset deleted.");
              setDeleteTarget(null);
              router.refresh();
            }
          });
        }}
      />
    </div>
  );
}
