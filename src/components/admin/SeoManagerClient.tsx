"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateSeoSettingsAction } from "@/actions/cms";
import { AdminStatusBadge } from "@/components/badges/ClinicBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { MediaPickerField } from "@/components/admin/MediaPickerField";
import type { SeoSettingsRow } from "@/types/database";

function SeoRouteCard({ seo }: { seo: SeoSettingsRow }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [metaTitle, setMetaTitle] = useState(seo.meta_title);
  const [metaDescription, setMetaDescription] = useState(seo.meta_description);
  const [keywords, setKeywords] = useState(seo.keywords);
  const [canonicalUrl, setCanonicalUrl] = useState(seo.canonical_url);
  const [ogTitle, setOgTitle] = useState(seo.og_title);
  const [ogDescription, setOgDescription] = useState(seo.og_description);
  const [ogImageUrl, setOgImageUrl] = useState(seo.og_image_url);
  const [allowIndexing, setAllowIndexing] = useState(seo.allow_indexing);
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmSaveOpen(true);
  };

  const executeSave = () => {
    startTransition(async () => {
      const res = await updateSeoSettingsAction({
        id: seo.id,
        meta_title: metaTitle,
        meta_description: metaDescription,
        keywords,
        canonical_url: canonicalUrl,
        og_title: ogTitle,
        og_description: ogDescription,
        og_image_url: ogImageUrl,
        allow_indexing: allowIndexing,
      });

      if (res.error) toast.error(res.error);
      else {
        toast.success(`SEO metadata updated for ${seo.route_path}.`);
        setConfirmSaveOpen(false);
        router.refresh();
      }
    });
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded-2xl border border-[#DDDCD5] bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDDCD5] pb-4">
        <div>
          <span className="font-mono text-[13px] font-semibold text-[#234638]">
            {seo.route_path}
          </span>
          <h3 className="font-heading text-[20px] font-semibold text-[#262724]">{metaTitle}</h3>
        </div>
        <AdminStatusBadge status={allowIndexing ? "published" : "draft"} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
            Meta Title *
          </label>
          <input
            required
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
            Canonical Path or URL
          </label>
          <input
            value={canonicalUrl}
            onChange={(e) => setCanonicalUrl(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
            Meta Description *
          </label>
          <textarea
            required
            rows={2}
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
            Keywords (comma-separated)
          </label>
          <input
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
            Open Graph Title
          </label>
          <input
            value={ogTitle}
            onChange={(e) => setOgTitle(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
            Open Graph Description
          </label>
          <input
            value={ogDescription}
            onChange={(e) => setOgDescription(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div className="md:col-span-2">
          <MediaPickerField
            label="Open Graph Preview Image"
            brandKey={seo.brand_key}
            value={ogImageUrl}
            onChange={setOgImageUrl}
            bucket="branding"
          />
        </div>
      </div>

      {/* Live Search Snippet Preview */}
      <div className="mt-4 rounded-xl border border-[#DDDCD5] bg-[#F8F5EF]/70 p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B7069]">
          Search Result Preview
        </p>
        <p className="mt-1 font-body text-[15px] font-medium text-[#1a0dab]">{metaTitle}</p>
        <p className="text-[12px] text-[#006621]">
          https://www.mayonaesthetics.com{seo.route_path === "/" ? "" : seo.route_path}
        </p>
        <p className="mt-1 text-[13px] text-[#545454]">{metaDescription}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-[13px]">
          <input
            type="checkbox"
            checked={allowIndexing}
            onChange={(e) => setAllowIndexing(e.target.checked)}
            className="h-4 w-4 accent-[#234638]"
          />
          <span>Allow Search Engine Indexing</span>
        </label>

        <button
          type="submit"
          disabled={isPending}
          className="btn-luxury btn-luxury-primary px-6 text-[12px]"
        >
          {isPending ? "Saving…" : "Save SEO Settings"}
        </button>
      </div>

      <ConfirmDialog
        open={confirmSaveOpen}
        onOpenChange={setConfirmSaveOpen}
        title="Save SEO Settings?"
        description={`Publish updated meta tags and Open Graph image for "${seo.route_path}"?`}
        confirmLabel="Save & Publish"
        destructive={false}
        loading={isPending}
        onConfirm={executeSave}
      />
    </form>
  );
}

export function SeoManagerClient({ records }: { records: SeoSettingsRow[] }) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#DDDCD5] bg-white p-5">
        <h2 className="font-heading text-[22px] font-semibold text-[#262724]">
          Public Page SEO & Open Graph Management
        </h2>
        <p className="mt-1 font-body text-[13px] text-[#6B7069]">
          Manage metadata for all 6 approved public routes. Admin & login routes are strictly
          excluded from sitemap and search indexing.
        </p>
      </div>

      {records.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#DDDCD5] bg-white p-8 text-center font-body text-[14px] text-[#6B7069]">
          No SEO entries seeded yet. Run Supabase migrations and seed SQL first.
        </div>
      ) : (
        <div className="space-y-6">
          {records.map((seo) => (
            <SeoRouteCard key={seo.id} seo={seo} />
          ))}
        </div>
      )}
    </div>
  );
}
