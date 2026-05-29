import type { InsideMayonVideoConfig } from "@/lib/site-content";

export type ResolvedInsideMayonVideo = {
  label: string;
  src: string;
  poster?: string;
  key: string;
};

function posterFromCloudinaryVideoUrl(src: string): string | undefined {
  if (!src.includes("res.cloudinary.com") || !src.includes("/video/upload/")) {
    return undefined;
  }
  return src
    .replace("/video/upload/", "/video/upload/so_0,w_720,q_auto,f_jpg/")
    .replace(/\.mp4(\?.*)?$/i, ".jpg");
}

export function resolveInsideMayonVideo(item: InsideMayonVideoConfig): ResolvedInsideMayonVideo {
  const poster = posterFromCloudinaryVideoUrl(item.src);

  return {
    label: item.label,
    src: item.src,
    poster,
    key: item.src,
  };
}

export function resolveInsideMayonVideos(items: InsideMayonVideoConfig[]): ResolvedInsideMayonVideo[] {
  return items.map(resolveInsideMayonVideo);
}
