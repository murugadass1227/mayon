"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { uploadMediaFileDirect } from "@/lib/media/upload-client";
import { AppIcon } from "@/components/icons/IconRegistry";
import type { BrandKey, MediaBucket } from "@/types/database";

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

  const isVideo = /\.(mp4|webm|mov)(\?.*)?$/i.test(value) || accept.startsWith("video/");
  const isPdf = /\.pdf(\?.*)?$/i.test(value) || accept === "application/pdf";
  const previewFailed = Boolean(value && failedUrl === value);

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
    <div className="space-y-2.5 rounded-xl border border-[#DDDCD5] bg-[#F8F5EF]/50 p-3 sm:p-3.5">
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
        <div className="relative h-32 w-full overflow-hidden rounded-lg border border-[#DDDCD5] bg-white sm:h-36 sm:max-w-[280px]">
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
            <div className="flex h-full flex-col items-center justify-center gap-1 bg-amber-50 px-3 text-center text-[11.5px] text-amber-800">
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
              className="bg-[#FAF9F6] object-contain"
            />
          )}
        </div>
      ) : (
        <p className="rounded-lg border border-dashed border-[#DDDCD5] bg-white/70 px-3 py-3 text-center font-body text-[12px] text-[#6B7069]">
          No file selected — upload a new file or paste a URL below.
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
    </div>
  );
}
