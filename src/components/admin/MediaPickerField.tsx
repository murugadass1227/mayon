"use client";

import Image from "next/image";
import { useEffect, useState, useTransition } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { toast } from "sonner";
import { uploadMediaFileDirect } from "@/lib/media/upload-client";
import { listMediaAssetsForPickerAction } from "@/actions/images";
import { AppIcon } from "@/components/icons/IconRegistry";
import { BRAND_WORKSPACES } from "@/config/brands";
import type { BrandKey, MediaAssetRow, MediaBucket } from "@/types/database";
import { cn } from "@/lib/utils/cn";

export function MediaPickerField({
  label,
  value,
  onChange,
  brandKey = "mayon",
  bucket = "general-media",
  accept = "image/png,image/jpeg,image/webp,image/avif",
  altValue,
  onAltChange,
  allowClear = true,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  brandKey?: BrandKey;
  bucket?: MediaBucket;
  accept?: string;
  altValue?: string;
  onAltChange?: (alt: string) => void;
  allowClear?: boolean;
}) {
  const [isUploading, startUpload] = useTransition();
  const [showUrlInput, setShowUrlInput] = useState(true);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  // Library Picker Modal
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [libraryBrand, setLibraryBrand] = useState<BrandKey | "all">("all");
  const [librarySearch, setLibrarySearch] = useState("");
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [libraryAssets, setLibraryAssets] = useState<MediaAssetRow[]>([]);

  const isVideo = /\.(mp4|webm|mov)(\?.*)?$/i.test(value) || accept.startsWith("video/");
  const isPdf = /\.pdf(\?.*)?$/i.test(value) || accept === "application/pdf";
  const pickerMediaType = accept.startsWith("video/")
    ? "video"
    : accept === "application/pdf"
      ? "document"
      : "image";

  const previewFailed = Boolean(value && failedUrl === value);
  const currentQueryKey = `${libraryBrand}|${pickerMediaType}|${librarySearch}`;
  const libraryLoading = libraryOpen && loadedKey !== currentQueryKey;

  useEffect(() => {
    if (!libraryOpen) return;
    let active = true;
    const reqKey = currentQueryKey;
    listMediaAssetsForPickerAction({
      brandFilter: libraryBrand,
      mediaType: pickerMediaType,
      search: librarySearch,
    })
      .then((res) => {
        if (!active) return;
        if (res.error) toast.error(res.error);
        setLibraryAssets(res.assets);
        setLoadedKey(reqKey);
      })
      .catch(() => {
        if (!active) return;
        setLibraryAssets([]);
        setLoadedKey(reqKey);
      });
    return () => {
      active = false;
    };
  }, [libraryOpen, libraryBrand, librarySearch, pickerMediaType, currentQueryKey]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    startUpload(async () => {
      const res = await uploadMediaFileDirect({
        file,
        bucket,
        brandKey,
        altText: altValue || label,
      });
      if (res.error || !res.asset) {
        toast.error(res.error ?? "Upload failed.");
        return;
      }
      if (res.asset.public_url) {
        onChange(res.asset.public_url);
        if (onAltChange && !altValue) {
          onAltChange(res.asset.alt_text);
        }
      }
      toast.success(`Uploaded "${file.name}" to ${bucket}.`);
    });
  };

  return (
    <div className="space-y-2.5 rounded-xl border border-[#DDDCD5] bg-[#F8F5EF]/50 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7069]">
          {label}
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <label className="focus-within:ring-2 focus-within:ring-[#C2A36B] inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-full border border-[#234638]/25 bg-white px-3 py-1 font-body text-[11.5px] font-medium text-[#234638] hover:bg-[#E1E8DF]/50">
            <AppIcon name="Upload" className="h-3.5 w-3.5" />
            <span>{isUploading ? "Uploading…" : value ? "Replace Upload" : "Upload New"}</span>
            <input
              type="file"
              accept={accept}
              disabled={isUploading}
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>

          <button
            type="button"
            onClick={() => setLibraryOpen(true)}
            className="focus-luxury inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-[#C2A36B]/50 bg-white px-3 py-1 font-body text-[11.5px] font-medium text-[#234638] hover:bg-[#F4EEE1]"
          >
            <AppIcon name="Image" className="h-3.5 w-3.5 text-[#967843]" />
            <span>Choose from Library</span>
          </button>

          {allowClear && value ? (
            <button
              type="button"
              onClick={() => onChange("")}
              className="focus-luxury inline-flex min-h-[32px] items-center gap-1 rounded-full border border-rose-200 bg-white px-2.5 py-1 font-body text-[11px] font-medium text-rose-700 hover:bg-rose-50"
            >
              <AppIcon name="X" className="h-3 w-3" />
              <span>Clear</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => setShowUrlInput((v) => !v)}
            className="px-1 font-body text-[11px] text-[#6B7069] underline"
          >
            {showUrlInput ? "Hide URL" : "Edit URL"}
          </button>
        </div>
      </div>

      {value ? (
        <div className="relative h-36 w-full max-w-[280px] overflow-hidden rounded-lg border border-[#DDDCD5] bg-white">
          {isVideo ? (
            <video src={value} controls muted className="h-full w-full object-cover" />
          ) : isPdf ? (
            <div className="flex h-full flex-col items-center justify-center gap-1.5 bg-[#EEF4FB] px-3 text-center text-[#0B3C7A]">
              <AppIcon name="FileText" className="h-7 w-7" />
              <span className="w-full truncate font-body text-[11px] font-semibold">
                PDF Document Attached
              </span>
            </div>
          ) : previewFailed ? (
            <div className="flex h-full flex-col items-center justify-center gap-1 px-3 text-center text-[11.5px] text-amber-800 bg-amber-50">
              <AppIcon name="AlertCircle" className="h-5 w-5" />
              <span>Preview unavailable — check URL or upload a new image.</span>
            </div>
          ) : (
            <Image
              src={value}
              alt={altValue || label}
              fill
              unoptimized
              sizes="280px"
              onError={() => setFailedUrl(value)}
              className="object-contain bg-[#FAF9F6]"
            />
          )}
        </div>
      ) : (
        <p className="rounded-lg border border-dashed border-[#DDDCD5] bg-white/70 px-3 py-3 text-center font-body text-[12px] text-[#6B7069]">
          No file selected — upload a new file or pick from your Media Library.
        </p>
      )}

      {showUrlInput ? (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/... or https://..."
          aria-label={`${label} URL`}
          className="input-luxury text-[13px]"
        />
      ) : null}

      {onAltChange ? (
        <input
          type="text"
          value={altValue ?? ""}
          onChange={(e) => onAltChange(e.target.value)}
          placeholder="Descriptive alt text for accessibility & SEO"
          aria-label={`${label} alt text`}
          className="input-luxury text-[13px]"
        />
      ) : null}

      {/* Media Library Picker Dialog */}
      <Dialog.Root open={libraryOpen} onOpenChange={setLibraryOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[95] bg-[#18382D]/50 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[96] flex max-h-[86vh] w-[min(94vw,860px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-[#DDDCD5] bg-white shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-[#DDDCD5] px-5 py-4">
              <div>
                <Dialog.Title className="font-heading text-[20px] font-semibold text-[#262724]">
                  Choose from Media Library
                </Dialog.Title>
                <p className="font-body text-[12px] text-[#6B7069]">
                  Select any previously uploaded asset across Mayon, MayonElara, or MAP Academy.
                </p>
              </div>
              <Dialog.Close
                aria-label="Close library picker"
                className="focus-luxury inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DDDCD5] text-[#234638] hover:bg-[#F8F5EF]"
              >
                <AppIcon name="X" className="h-4 w-4" />
              </Dialog.Close>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDDCD5] bg-[#F8F5EF]/60 px-5 py-3">
              <div className="flex flex-wrap gap-1.5">
                {(["all", "mayon", "elara", "academy"] as const).map((bk) => (
                  <button
                    key={bk}
                    type="button"
                    onClick={() => setLibraryBrand(bk)}
                    className={cn(
                      "rounded-full border px-3 py-1 font-body text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors",
                      libraryBrand === bk
                        ? "border-[#234638] bg-[#234638] text-white"
                        : "border-[#DDDCD5] bg-white text-[#6B7069] hover:text-[#234638]"
                    )}
                  >
                    {bk === "all" ? "All Brands" : BRAND_WORKSPACES[bk].label}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-64">
                <AppIcon
                  name="Search"
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B7069]"
                />
                <input
                  type="search"
                  value={librarySearch}
                  onChange={(e) => setLibrarySearch(e.target.value)}
                  placeholder="Search filename or alt text…"
                  className="input-luxury min-h-[36px] py-1 pl-9 text-[12.5px]"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {libraryLoading ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="aspect-[4/3] animate-pulse rounded-xl bg-[#E1E8DF]/60" />
                  ))}
                </div>
              ) : libraryAssets.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#DDDCD5] p-10 text-center font-body text-[13px] text-[#6B7069]">
                  No matching files found in Media Library. Try switching brand filter or upload a new file.
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {libraryAssets.map((asset) => {
                    const selected = value === asset.public_url;
                    const ws = BRAND_WORKSPACES[asset.brand_key];
                    return (
                      <button
                        key={asset.id}
                        type="button"
                        onClick={() => {
                          onChange(asset.public_url);
                          if (onAltChange && !altValue && asset.alt_text) {
                            onAltChange(asset.alt_text);
                          }
                          setLibraryOpen(false);
                          toast.success(`Selected "${asset.file_name}".`);
                        }}
                        className={cn(
                          "group flex flex-col overflow-hidden rounded-xl border text-left transition-all hover:shadow-md",
                          selected
                            ? "border-[#234638] ring-2 ring-[#C2A36B]"
                            : "border-[#DDDCD5] hover:border-[#234638]"
                        )}
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F2EC]">
                          {asset.media_type === "video" ? (
                            <video
                              src={asset.public_url}
                              muted
                              preload="metadata"
                              className="h-full w-full object-cover"
                            />
                          ) : asset.media_type === "document" ? (
                            <div className="flex h-full items-center justify-center bg-[#EEF4FB] text-[#0B3C7A]">
                              <AppIcon name="FileText" className="h-8 w-8" />
                            </div>
                          ) : (
                            <Image
                              src={asset.public_url}
                              alt={asset.alt_text || asset.file_name}
                              fill
                              unoptimized
                              sizes="200px"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          )}
                          <span
                            className="absolute left-1.5 top-1.5 rounded-full px-2 py-0.5 font-body text-[9px] font-semibold uppercase tracking-wider text-white shadow-xs"
                            style={{ backgroundColor: ws.badgeColor }}
                          >
                            {asset.brand_key}
                          </span>
                        </div>
                        <div className="p-2">
                          <p className="truncate font-body text-[11.5px] font-semibold text-[#262724]">
                            {asset.file_name}
                          </p>
                          <p className="truncate font-body text-[10px] text-[#6B7069]">
                            {asset.bucket}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
