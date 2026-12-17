import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvLocal();

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const SUPER_ADMIN_EMAIL = process.env.SUPER_ADMIN_EMAIL;
const SUPER_ADMIN_PASSWORD = process.env.SUPER_ADMIN_PASSWORD;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const BUCKETS = [
  { name: "branding", public: true, fileSizeLimit: 10 * 1024 * 1024, allowedMimeTypes: ["image/png", "image/jpeg", "image/webp", "image/avif"] },
  { name: "hero-images", public: true, fileSizeLimit: 15 * 1024 * 1024, allowedMimeTypes: ["image/png", "image/jpeg", "image/webp", "image/avif"] },
  { name: "treatment-images", public: true, fileSizeLimit: 15 * 1024 * 1024, allowedMimeTypes: ["image/png", "image/jpeg", "image/webp", "image/avif", "video/mp4"] },
  { name: "clinic-videos", public: true, fileSizeLimit: 50 * 1024 * 1024, allowedMimeTypes: ["video/mp4", "video/webm", "image/jpeg", "image/png", "image/webp"] },
  { name: "blog-images", public: true, fileSizeLimit: 10 * 1024 * 1024, allowedMimeTypes: ["image/png", "image/jpeg", "image/webp", "image/avif"] },
  { name: "general-media", public: true, fileSizeLimit: 15 * 1024 * 1024, allowedMimeTypes: ["image/png", "image/jpeg", "image/webp", "image/avif", "application/pdf"] },
  { name: "private-drafts", public: false, fileSizeLimit: 50 * 1024 * 1024, allowedMimeTypes: ["image/png", "image/jpeg", "image/webp", "image/avif", "video/mp4", "video/webm", "application/pdf"] },
];

const MIME_BY_EXT = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".pdf": "application/pdf",
};

function sanitizeStoragePath(relPath) {
  return relPath
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9/._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^\/+/, "");
}

function classifyBucket(relPath) {
  const lower = relPath.toLowerCase();
  if (lower.startsWith("branding/") || lower.includes("mayonlogo") || lower.includes("logo.jpeg") || lower.includes("chatlogo")) {
    return "branding";
  }
  if (lower.includes("hero") || lower.includes("pmu-editorial")) {
    return "hero-images";
  }
  if (lower.endsWith(".mp4") || lower.endsWith(".webm")) {
    return "clinic-videos";
  }
  if (lower.endsWith(".pdf")) {
    return "general-media";
  }
  return "treatment-images";
}

function classifyBrand(relPath) {
  const lower = relPath.toLowerCase();
  if (lower.startsWith("elara/") || lower.includes("elara-logo")) return "elara";
  if (lower.startsWith("academy/") || lower.includes("academy-logo")) return "academy";
  return "mayon";
}

async function walkFiles(dir, baseDir) {
  const entries = await fsp.readdir(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await walkFiles(full, baseDir)));
    } else if (entry.isFile()) {
      results.push(path.relative(baseDir, full).replace(/\\/g, "/"));
    }
  }
  return results;
}

async function ensureBuckets() {
  const { data: existing, error } = await supabase.storage.listBuckets();
  if (error) throw error;
  const existingMap = new Map((existing ?? []).map((b) => [b.name, b]));

  for (const bucket of BUCKETS) {
    if (!existingMap.has(bucket.name)) {
      const { error: createErr } = await supabase.storage.createBucket(bucket.name, {
        public: bucket.public,
        fileSizeLimit: bucket.fileSizeLimit,
        allowedMimeTypes: bucket.allowedMimeTypes,
      });
      if (createErr) throw createErr;
      console.log(`Created storage bucket: ${bucket.name}`);
    } else {
      const { error: updateErr } = await supabase.storage.updateBucket(bucket.name, {
        public: bucket.public,
        fileSizeLimit: bucket.fileSizeLimit,
        allowedMimeTypes: bucket.allowedMimeTypes,
      });
      if (updateErr) throw updateErr;
      console.log(`Verified storage bucket: ${bucket.name}`);
    }
  }
}

async function ensureSuperAdmin() {
  if (!SUPER_ADMIN_EMAIL || !SUPER_ADMIN_PASSWORD) {
    console.log("Skipping Super Admin auth provisioning (SUPER_ADMIN_EMAIL/PASSWORD not set).");
    return null;
  }

  const { data: listData, error: listErr } = await supabase.auth.admin.listUsers();
  if (listErr) throw listErr;

  let user = (listData?.users ?? []).find((u) => u.email?.toLowerCase() === SUPER_ADMIN_EMAIL.toLowerCase());
  if (!user) {
    const { data: created, error: createErr } = await supabase.auth.admin.createUser({
      email: SUPER_ADMIN_EMAIL,
      password: SUPER_ADMIN_PASSWORD,
      email_confirm: true,
      user_metadata: { full_name: "Mayon Super Admin" },
    });
    if (createErr) throw createErr;
    user = created.user;
    console.log(`Created Super Admin auth user: ${SUPER_ADMIN_EMAIL}`);
  } else {
    const { error: updErr } = await supabase.auth.admin.updateUserById(user.id, {
      password: SUPER_ADMIN_PASSWORD,
      email_confirm: true,
    });
    if (updErr) throw updErr;
    console.log(`Verified Super Admin auth user: ${SUPER_ADMIN_EMAIL}`);
  }

  // Upsert profile if profiles table is migrated
  const { error: profErr } = await supabase
    .from("profiles")
    .upsert(
      {
        id: user.id,
        email: SUPER_ADMIN_EMAIL,
        full_name: "Mayon Super Admin",
        role: "super_admin",
        is_active: true,
      },
      { onConflict: "id" }
    );

  if (profErr) {
    console.log(`Profiles table not ready yet (${profErr.message}). Run SQL migrations then re-run setup.`);
  } else {
    console.log("Verified Super Admin profile role=super_admin.");
  }

  return user;
}

async function uploadMediaAssets(adminUserId) {
  const imagesRoot = path.join(process.cwd(), "public", "images");
  if (!fs.existsSync(imagesRoot)) return;

  const files = await walkFiles(imagesRoot, imagesRoot);
  const { error: mediaTableErr } = await supabase.from("media_assets").select("id").limit(1);
  const mediaTableReady = !mediaTableErr;

  let uploaded = 0;
  for (const relPath of files) {
    const ext = path.extname(relPath).toLowerCase();
    const mimeType = MIME_BY_EXT[ext];
    if (!mimeType) continue;

    const bucket = classifyBucket(relPath);
    const storagePath = `clinic/${sanitizeStoragePath(relPath)}`;
    const absPath = path.join(imagesRoot, relPath);
    const fileBuf = await fsp.readFile(absPath);

    const { error: upErr } = await supabase.storage.from(bucket).upload(storagePath, fileBuf, {
      contentType: mimeType,
      upsert: true,
      cacheControl: "31536000",
    });

    if (upErr) {
      console.warn(`Upload warning for ${relPath}: ${upErr.message}`);
      continue;
    }

    uploaded += 1;
    if (mediaTableReady) {
      const { data: pub } = supabase.storage.from(bucket).getPublicUrl(storagePath);
      await supabase.from("media_assets").upsert(
        {
          brand_key: classifyBrand(relPath),
          bucket,
          storage_path: storagePath,
          public_url: pub.publicUrl,
          file_name: path.basename(relPath),
          alt_text: path.basename(relPath, ext).replace(/[-_]+/g, " "),
          mime_type: mimeType,
          file_size_bytes: fileBuf.byteLength,
          media_type: mimeType.startsWith("video/")
            ? "video"
            : mimeType === "application/pdf"
              ? "document"
              : "image",
          is_public: true,
          uploaded_by: adminUserId ?? null,
        },
        { onConflict: "bucket,storage_path" }
      );
    }
  }
  console.log(`Synced ${uploaded}/${files.length} authorized clinic assets to Supabase Storage.`);
}

async function main() {
  await ensureBuckets();
  const user = await ensureSuperAdmin();
  await uploadMediaAssets(user?.id);
}

main().catch((err) => {
  console.error("Setup failed:", err);
  process.exit(1);
});
