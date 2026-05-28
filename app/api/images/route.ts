import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif"]);

function isSafeFolderName(folder: string): boolean {
  // no slashes, no traversal, no absolute paths
  if (!folder) return false;
  if (folder.includes("..")) return false;
  if (folder.includes("/") || folder.includes("\\")) return false;
  if (folder.startsWith(".") || folder.startsWith("~")) return false;
  return true;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const folder = searchParams.get("folder")?.trim() ?? "";

  if (!isSafeFolderName(folder)) {
    return NextResponse.json({ images: [] }, { status: 400 });
  }

  const absDir = path.join(process.cwd(), "public", "images", folder);

  try {
    const entries = await fs.readdir(absDir, { withFileTypes: true });
    const files = entries
      .filter((e) => e.isFile())
      .map((e) => e.name)
      .filter((name) => IMAGE_EXTENSIONS.has(path.extname(name).toLowerCase()))
      .sort((a, b) => a.localeCompare(b));

    const images = files.map((name) => encodeURI(`/images/${folder}/${name}`));
    return NextResponse.json(
      { images },
      {
        headers: {
          // Cache in browser/CDN; changes will still show after revalidate interval.
          "Cache-Control": "public, max-age=60, s-maxage=600, stale-while-revalidate=3600",
        },
      }
    );
  } catch {
    return NextResponse.json({ images: [] }, { status: 404 });
  }
}

