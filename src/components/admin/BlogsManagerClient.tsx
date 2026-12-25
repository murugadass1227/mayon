"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import type { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";
import { deleteBlogPostAction, upsertBlogPostAction } from "@/actions/content";
import { AppIcon } from "@/components/icons/IconRegistry";
import { AdminStatusBadge } from "@/components/badges/ClinicBadge";
import { AdminRowThumb } from "@/components/admin/AdminRowThumb";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable } from "@/components/admin/DataTable";
import { MediaPickerField } from "@/components/admin/MediaPickerField";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import type { BlogPostRow } from "@/types/database";

export function BlogsManagerClient({ posts }: { posts: BlogPostRow[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [editing, setEditing] = useState<Partial<BlogPostRow> | null>(null);
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<BlogPostRow | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setConfirmSaveOpen(true);
  };

  const executeSave = () => {
    if (!editing) return;
    startTransition(async () => {
      const slug =
        editing.slug?.trim() ||
        (editing.title ?? "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");

      const res = await upsertBlogPostAction({ ...editing, slug });
      if (res.error) toast.error(res.error);
      else {
        toast.success("Blog preview saved.");
        setConfirmSaveOpen(false);
        setEditing(null);
        router.refresh();
      }
    });
  };

  const columns: ColumnDef<BlogPostRow, unknown>[] = [
    {
      accessorKey: "title",
      header: "Article Title",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <AdminRowThumb
            src={row.original.image_url}
            alt={row.original.image_alt || row.original.title}
          />
          <div className="min-w-0">
            <p className="font-semibold text-[#262724]">{row.original.title}</p>
            <p className="text-[12px] text-[#6B7069]">{row.original.category}</p>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "summary",
      header: "Summary",
      cell: ({ row }) => (
        <p className="line-clamp-2 max-w-md text-[13px] text-[#6B7069]">{row.original.summary}</p>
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
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setEditing(row.original)}
            aria-label={`Edit ${row.original.title}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DDDCD5] text-[#234638]"
          >
            <AppIcon name="Pencil" className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row.original)}
            aria-label={`Delete ${row.original.title}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-200 text-rose-700"
          >
            <AppIcon name="Trash2" className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDDCD5] bg-white p-5">
        <div>
          <h2 className="font-heading text-[22px] font-semibold text-[#262724]">
            Homepage Blog Preview Content
          </h2>
          <p className="mt-1 font-body text-[13px] text-[#6B7069]">
            Rendered inside the homepage <code className="text-[#234638]">/#blog</code> section.
            Separate public blog routes are intentionally disabled.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              slug: "",
              title: "",
              category: "PMU",
              summary: "",
              body_html: "",
              image_url: "",
              image_alt: "",
              display_order: posts.length + 1,
              is_published: true,
            })
          }
          className="btn-luxury btn-luxury-primary px-5 text-[12px]"
        >
          <AppIcon name="Plus" className="h-4 w-4" />
          <span>Add Blog Preview</span>
        </button>
      </div>

      <DataTable
        columns={columns}
        data={posts}
        searchPlaceholder="Search blog entries…"
        renderMobileCard={(post) => (
          <div className="rounded-2xl border border-[#DDDCD5] bg-white p-4 space-y-2">
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex min-w-0 items-center gap-3">
                <AdminRowThumb src={post.image_url} alt={post.image_alt || post.title} />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase text-[#4F6358]">
                    {post.category}
                  </p>
                  <p className="line-clamp-2 font-heading text-[16px] font-semibold leading-snug">
                    {post.title}
                  </p>
                </div>
              </div>
              <AdminStatusBadge status={post.is_published ? "published" : "draft"} />
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEditing(post)}
                className="btn-luxury btn-luxury-outline px-4 text-[11px]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(post)}
                className="btn-luxury border border-rose-200 px-4 text-[11px] text-rose-700"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      />

      <Dialog.Root open={Boolean(editing)} onOpenChange={(o) => !o && setEditing(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-[#18382D]/45 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] max-h-[90dvh] w-[min(94vw,680px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#DDDCD5] bg-white p-4 shadow-2xl sm:p-6">
            <Dialog.Title className="font-heading text-[20px] font-semibold">
              {editing?.id ? "Edit Blog Content" : "Add Blog Content"}
            </Dialog.Title>
            <form onSubmit={handleSave} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                    Category Badge *
                  </label>
                  <input
                    required
                    value={editing?.category ?? ""}
                    onChange={(e) => setEditing((p) => ({ ...p, category: e.target.value }))}
                    placeholder="PMU, Laser, Skin…"
                    className="input-luxury"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                    Identifier Slug *
                  </label>
                  <input
                    required
                    value={editing?.slug ?? ""}
                    onChange={(e) => setEditing((p) => ({ ...p, slug: e.target.value }))}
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
                    value={editing?.display_order ?? 1}
                    onChange={(e) =>
                      setEditing((p) => ({ ...p, display_order: Number(e.target.value) }))
                    }
                    className="input-luxury"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                  Approved Summary *
                </label>
                <textarea
                  required
                  rows={2}
                  value={editing?.summary ?? ""}
                  onChange={(e) => setEditing((p) => ({ ...p, summary: e.target.value }))}
                  className="input-luxury"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                  Guidance Modal Body (Sanitized Rich Text)
                </label>
                <RichTextEditor
                  value={editing?.body_html ?? ""}
                  onChange={(html) => setEditing((p) => ({ ...p, body_html: html }))}
                />
              </div>

              <MediaPickerField
                label="Blog Preview Image"
                value={editing?.image_url ?? ""}
                onChange={(url) => setEditing((p) => ({ ...p, image_url: url }))}
                altValue={editing?.image_alt ?? ""}
                onAltChange={(alt) => setEditing((p) => ({ ...p, image_alt: alt }))}
                bucket="blog-images"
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
                  Save Blog Entry
                </button>
              </div>
            </form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <ConfirmDialog
        open={confirmSaveOpen}
        onOpenChange={setConfirmSaveOpen}
        title={editing?.id ? "Save Blog Changes?" : "Create Blog Entry?"}
        description={
          editing?.id
            ? `Save updates to "${editing.title ?? "this blog entry"}"?`
            : `Add "${editing?.title ?? "this blog entry"}" to the homepage blog section?`
        }
        confirmLabel={editing?.id ? "Save Changes" : "Create Blog"}
        destructive={false}
        loading={isPending}
        onConfirm={executeSave}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
        title="Delete Blog Entry"
        description={`Delete "${deleteTarget?.title}"?`}
        confirmLabel="Delete"
        loading={isPending}
        onConfirm={() => {
          if (!deleteTarget) return;
          startTransition(async () => {
            const res = await deleteBlogPostAction(deleteTarget.id);
            if (res.error) toast.error(res.error);
            else {
              toast.success("Blog post deleted.");
              setDeleteTarget(null);
              router.refresh();
            }
          });
        }}
      />
    </div>
  );
}
