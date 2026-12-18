"use client";

import Image from "next/image";
import { ArrowDown, ArrowUp, History, MonitorSmartphone } from "lucide-react";
import { useState, useTransition } from "react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { saveStory } from "@/lib/academy/actions";
import {
  anchors, assetKinds, assetUrl, captions, defaults, qualities, storySchema,
  type AssetKind, type Chapter, type Story,
} from "@/lib/academy/story";
import { StoryPreview } from "./StoryPreview";

const panel = "min-w-0 rounded-2xl border border-[#DDDCD5] bg-white p-4 shadow-xs sm:p-6";
const title = "font-heading text-xl font-semibold text-[#062652]";
const button = "focus-luxury inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-300 px-4 text-xs font-semibold hover:bg-slate-100 disabled:opacity-50";
const label = "grid min-w-0 gap-1 text-xs font-medium text-slate-700";
const files = {
  model: { name: "Environment", accept: ".glb", limit: 12 },
  poster: { name: "Still image", accept: ".jpg,.jpeg,.png,.webp", limit: 4 },
  video: { name: "Fallback video", accept: ".mp4", limit: 24 },
};

type Versions = { draft: Story | null; published: Story | null; archived: Story | null };

export function StoryEditor({ draft, published, archived }: Versions) {
  const [story, setStory] = useState(draft ?? published ?? defaults);
  const [index, setIndex] = useState(0);
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState(draft ? "Saved draft" : published ? "Published story" : "Original story");
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState<"publish" | "restore" | null>(null);
  const [preview, setPreview] = useState("");
  const scene = story.scenes[index]!;

  function change(fields: Partial<Story>) {
    setStory((old) => ({ ...old, ...fields }));
    setMessage("Unsaved changes");
    setError("");
  }

  function editScene(fields: Partial<Chapter>) {
    change({ scenes: story.scenes.map((row, i) => i === index ? { ...row, ...fields } : row) });
  }

  function move(to: number) {
    const next = [...story.scenes];
    next.splice(index, 1);
    next.splice(to, 0, scene);
    change({ scenes: next.map((item, i) => ({ ...item, start: i / next.length, end: (i + 1) / next.length })) });
    setIndex(to);
  }

  function upload(kind: AssetKind, file: File) {
    const { limit, name } = files[kind];
    setError("");
    if (!file.size || file.size > limit * 1024 * 1024) {
      setError(`Choose a non-empty ${name.toLowerCase()} file up to ${limit} MiB.`);
      return;
    }
    const data = new FormData();
    data.set("file", file);
    data.set("kind", kind);
    data.set("alt", scene.title);
    startTransition(async () => {
      try {
        const response = await fetch("/api/admin/academy-assets", {
          method: "POST", body: data, signal: AbortSignal.timeout(90000),
        });
        const result = await response.json();
        if (!response.ok || !result.id) {
          setError(result.error || "Upload failed. Check the file and try again.");
          return;
        }
        editScene({ [kind]: result.id });
        setMessage(`${name} uploaded. Save the draft to keep this change.`);
      } catch {
        setError("Upload failed. Check your connection and administrator session.");
      }
    });
  }

  function save(mode: "draft" | "preview" | "publish") {
    setConfirm(null);
    setError("");
    const result = storySchema.safeParse(story);
    if (!result.success) {
      const path = result.error.issues[0]!.path;
      if (path[0] === "scenes" && typeof path[1] === "number") setIndex(path[1]);
      setError("Check " + path.join(" / ") + ". Use plain text, complete all fields and stay within the limits.");
      return;
    }
    startTransition(async () => {
      try {
        const { error, revision } = await saveStory(result.data, mode === "publish");
        if (error || !revision) {
          setError(error || "Unable to save this story.");
          return;
        }
        setStory(result.data);
        setMessage(mode === "publish" ? "Story published" : "Draft saved");
        if (mode === "preview") setPreview(revision);
      } catch {
        setError("Unable to save. Check your connection and administrator session.");
      }
    });
  }

  function restore() {
    setConfirm(null);
    change(archived ?? defaults);
    setIndex(0);
    setMessage("Previous settings loaded. Review and publish to apply them.");
  }

  return (
    <div className="mx-auto max-w-6xl space-y-5 text-sm text-[#10243D]" aria-busy={pending}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-[#062652]">MAP Academy student journey</h2>
          <p className="mt-1 text-sm text-slate-600">
            Check the draft on desktop and mobile before publishing to /map-academy.
          </p>
        </div>
        <button type="button" disabled={pending} className={button} onClick={() => setConfirm("restore")}>
          <History aria-hidden size={16} /> Restore {archived ? "previous version" : "original story"}
        </button>
      </div>

      <fieldset disabled={pending} className="min-w-0 space-y-5">
        <section className={panel}>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <h3 className={title}>Story settings</h3>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {(["enabled", "skip"] as const).map((key) => (
                <label key={key} className="flex min-h-11 items-center gap-2 font-medium">
                  <input type="checkbox" className="size-4 accent-[#0D427D]" checked={story[key]}
                    onChange={(e) => change({ [key]: e.target.checked })} />
                  {key === "enabled" ? "Enable story" : "Show Skip Story"}
                </label>
              ))}
            </div>
          </div>
          <p className="mt-1 mb-4 text-xs text-slate-600">
            Scroll distance uses the height of the screen. A value of 300 covers three screens.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {(["desktop", "mobile"] as const).map((device) => {
              const duration = device === "desktop" ? "desktopDuration" : "mobileDuration";
              const [min, max] = device === "desktop" ? [250, 900] : [150, 500];
              return (
                <div className="grid gap-3" key={device}>
                  <label className={label}>
                    <span className="capitalize">{device} quality</span>
                    <select
                      className="input-luxury"
                      value={story[device]}
                      onChange={(e) => change({ [device]: e.target.value as Story["desktop"] })}
                    >
                      {qualities.map((quality) => <option key={quality} value={quality}>{quality}</option>)}
                    </select>
                  </label>
                  <label className={label}>
                    <span className="capitalize">{device} scroll distance ({min}–{max}%)</span>
                    <input
                      className="input-luxury"
                      type="number"
                      min={min}
                      max={max}
                      value={story[duration] || ""}
                      onChange={(e) =>
                        change({ [duration]: Number(e.target.value) } as Partial<Story>)
                      }
                    />
                  </label>
                </div>
              );
            })}
            <div>
              <label className={label}>
                Fallback media
                <select className="input-luxury" value={story.fallback}
                  onChange={(e) => change({ fallback: e.target.value === "video" ? "video" : "posters" })}>
                  <option value="posters">Still images</option>
                  <option value="video">Video when available</option>
                </select>
              </label>
              <p className="mt-2 text-xs text-slate-600">Reduced motion always uses still images.</p>
            </div>
          </div>
        </section>

        <section className={panel}>
          <h3 className={title}>Chapters</h3>
          <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(200px,1fr)_3fr]">
            <div className="flex flex-col gap-2" role="group" aria-label="Choose a chapter">
              {story.scenes.map((row, i) => (
                <button key={row.slug} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}
                  className="focus-luxury flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 p-2 text-left text-xs hover:border-slate-400 aria-pressed:border-[#0D427D] aria-pressed:bg-[#F2F6FA]">
                  <Image unoptimized width={76} height={48} className="h-12 shrink-0 rounded-md object-cover object-[70%_center]"
                    src={assetUrl(row, "poster")!} alt="" />
                  <span className="min-w-0">
                    <span className="block text-[11px] text-slate-600">{i + 1} / 5</span>
                    <span className="block truncate font-semibold">{row.title || captions[row.slug]}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="min-w-0 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">{captions[scene.slug]} · {index * 20}–{(index + 1) * 20}%</p>
                <div className="flex gap-2">
                  <button type="button" className={button} onClick={() => move(index - 1)} disabled={!index}>
                    <ArrowUp aria-hidden size={15} /> Move up
                  </button>
                  <button type="button" className={button} onClick={() => move(index + 1)} disabled={index === story.scenes.length - 1}>
                    <ArrowDown aria-hidden size={15} /> Move down
                  </button>
                </div>
              </div>
              <label className={label}>
                Heading
                <input className="input-luxury" maxLength={36} value={scene.title}
                  onChange={(e) => editScene({ title: e.target.value })} />
              </label>
              <label className={label}>
                Description
                <textarea className="input-luxury" rows={3} maxLength={155} value={scene.description}
                  onChange={(e) => editScene({ description: e.target.value.replace(/[\r\n]+/g, " ") })} />
              </label>
              <p className="text-xs text-slate-600">Use approved files only. GLB models must contain all their resources.</p>
              <div className="grid min-w-0 gap-3 xl:grid-cols-3">
                {assetKinds.map((kind) => {
                  const spec = files[kind];
                  const custom = scene[kind];
                  return (
                    <div key={kind} className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                      <label className={label}>
                        {spec.name}
                        <input className="focus-luxury w-full min-w-0 cursor-pointer truncate py-1 file:mr-2 file:rounded-lg file:bg-white file:p-2"
                          type="file" accept={spec.accept} onChange={(event) => {
                            const file = event.target.files?.[0];
                            event.target.value = "";
                            if (file) upload(kind, file);
                          }} />
                      </label>
                      <p className="text-slate-600">{spec.accept.split(",").join(" ")} · {spec.limit} MiB</p>
                      {custom ? (
                        <button className="focus-luxury mt-2 text-left text-[#0D427D] underline" type="button"
                          onClick={() => editScene({ [kind]: null })}>
                          Remove custom {spec.name.toLowerCase()}
                        </button>
                      ) : <p className="mt-2">{kind === "video" ? "No video" : "Original asset"}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className={panel}>
          <h3 className={title}>Story buttons</h3>
          {(["primary", "secondary"] as const).map((key) => (
            <div key={key} className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className={label}>
                <span className="capitalize">{key} button label</span>
                <input className="input-luxury" maxLength={25} value={story[key].label}
                  onChange={(e) => change({ [key]: { ...story[key], label: e.target.value } })} />
              </label>
              <label className={label}>
                <span className="capitalize">{key} destination</span>
                <select
                  className="input-luxury"
                  value={story[key].href}
                  onChange={(e) =>
                    change({
                      [key]: { ...story[key], href: e.target.value as Story["primary"]["href"] },
                    })
                  }
                >
                  {anchors.map((href) => <option key={href}>{href}</option>)}
                </select>
              </label>
            </div>
          ))}
        </section>
      </fieldset>

      <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white p-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-sm">
        {error ? <p role="alert" className="text-xs font-semibold text-rose-700">{error}</p>
          : <p role="status" className="text-xs text-slate-600">{pending ? "Saving changes…" : message}</p>}
        <div className="flex flex-wrap gap-2">
          <button type="button" className={button} disabled={pending} onClick={() => save("draft")}>Save draft</button>
          <button type="button" className={button} disabled={pending} onClick={() => save("preview")}>
            <MonitorSmartphone size={17} aria-hidden /> Save &amp; preview
          </button>
          <button type="button" className="focus-luxury min-h-11 rounded-full bg-[#062652] px-5 text-xs font-semibold text-white hover:bg-[#0D427D] disabled:opacity-50"
            disabled={pending} onClick={() => setConfirm("publish")}>Publish</button>
        </div>
      </div>

      <ConfirmDialog open={!!confirm} onOpenChange={(open) => { if (!open) setConfirm(null); }}
        title={confirm === "restore" ? "Restore the editor?" : "Publish to MAP Academy?"}
        description={confirm === "restore"
          ? "This replaces unsaved edits. Review the restored version before publishing."
          : "These settings will appear on /map-academy for all visitors to this site."}
        confirmLabel={confirm === "restore" ? "Restore" : "Publish changes"} destructive={false}
        onConfirm={() => confirm === "restore" ? restore() : save("publish")} />
      {preview && <StoryPreview revision={preview} onClose={() => setPreview("")} />}
    </div>
  );
}
