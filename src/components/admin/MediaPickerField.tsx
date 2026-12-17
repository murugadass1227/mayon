"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { uploadMediaAssetAction } from "@/actions/media";
import { AppIcon } from "@/components/icons/IconRegistry";
import type { MediaBucket } from "@/types/database";

export function MediaPickerField({
  label,
  value,
  onChange,
  bucket = "general-media",
  accept = "image/png,image/jpeg,image/webp,image/avif",
  altValue,
  onAltChange,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  bucket?: MediaBucket;
  accept?: string;
  altValue?: string;
  onAltChange?: (alt: string) => void;
}) {
  const [isUploading, startUpload] = useTransition();
  const [showUrlInput, setShowUrlInput] = useState(true);
  const isVideo = /\.(mp4|webm|mov)(\?.*)?$/i.test(value) || accept.includes("video");
  const isPdf = /\.pdf(\?.*)?$/i.test(value) || accept.includes("pdf");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fd = new FormData();
    fd.set("file", file);
    fd.set("bucket", bucket);
    fd.set("altText", altValue || label);

    startUpload(async () => {
      const res = await uploadMediaAssetAction(fd);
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
        <div className="flex items-center gap-2">
          <label className="focus-within:ring-2 focus-within:ring-[#C2A36B] inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[#234638]/25 bg-white px-3 py-1 font-body text-[11.5px] font-medium text-[#234638] hover:bg-[#E1E8DF]/50">
            <AppIcon name="Upload" className="h-3.5 w-3.5" />
            <span>{isUploading ? "Uploading…" : "Upload New"}</span>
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
            onClick={() => setShowUrlInput((v) => !v)}
            className="font-body text-[11px] text-[#6B7069] underline"
          >
            {showUrlInput ? "Hide URL" : "Edit URL"}
          </button>
        </div>
      </div>

      {value ? (
        <div className="relative h-32 w-full max-w-[240px] overflow-hidden rounded-lg border border-[#DDDCD5] bg-white">
          {isVideo ? (
            <video src={value} controls muted className="h-full w-full object-cover" />
          ) : isPdf ? (
            <div className="flex h-full flex-col items-center justify-center gap-1.5 bg-[#EEF4FB] px-3 text-center text-[#0B3C7A]">
              <AppIcon name="FileText" className="h-7 w-7" />
              <span className="truncate w-full font-body text-[11px] font-semibold">PDF Document Attached</span>
            </div>
          ) : (
            <Image
              src={value}
              alt={altValue || label}
              fill
              sizes="240px"
              className="object-cover"
            />
          )}
        </div>
      ) : null}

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
