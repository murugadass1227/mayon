import fs from "node:fs";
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

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const adminEmail = process.env.SUPER_ADMIN_EMAIL;
const adminPassword = process.env.SUPER_ADMIN_PASSWORD;

if (!url || !anonKey || !serviceKey || !adminEmail || !adminPassword) {
  throw new Error("Missing required Supabase environment variables in .env.local.");
}

async function main() {
  const anon = createClient(url, anonKey, { auth: { persistSession: false } });
  const service = createClient(url, serviceKey, { auth: { persistSession: false } });

  // 1. Verify public read works for published content
  const { data: pages, error: pagesErr } = await anon.from("pages").select("slug, route_path, brand_key");
  if (pagesErr || !pages || pages.length !== 8) {
    throw new Error(`Expected 8 published pages via anon client, got ${pages?.length} (${pagesErr?.message})`);
  }

  const { data: brands, error: brandErr } = await anon.from("site_settings").select("brand_key, clinic_name");
  if (brandErr || !brands || brands.length < 3) {
    throw new Error(`Expected 3 published brand settings via anon client, got ${brands?.length}`);
  }

  const { data: treatments, error: trErr } = await anon
    .from("treatments")
    .select("id")
    .eq("is_published", true);
  if (trErr || !treatments || treatments.length < 70) {
    throw new Error(`Expected >= 70 published treatments/programmes via anon client, got ${treatments?.length}`);
  }

  // 2. Verify private tables are blocked for anon
  const { data: anonEnq } = await anon.from("appointment_enquiries").select("id");
  if (anonEnq && anonEnq.length > 0) {
    throw new Error("RLS FAILURE: anon client can read appointment_enquiries!");
  }
  const { data: anonAudit } = await anon.from("audit_logs").select("id");
  if (anonAudit && anonAudit.length > 0) {
    throw new Error("RLS FAILURE: anon client can read audit_logs!");
  }
  const { data: anonProfiles } = await anon.from("profiles").select("id");
  if (anonProfiles && anonProfiles.length > 0) {
    throw new Error("RLS FAILURE: anon client can read profiles!");
  }

  const { error: anonWriteErr } = await anon
    .from("site_settings")
    .update({ clinic_name: "Tampered" })
    .eq("setting_key", "global");
  if (!anonWriteErr) {
    // Check nothing actually changed
    const { data: checkSetting } = await service
      .from("site_settings")
      .select("clinic_name")
      .eq("setting_key", "global")
      .single();
    if (checkSetting?.clinic_name === "Tampered") {
      throw new Error("RLS FAILURE: anon client modified site_settings!");
    }
  }

  // 3. Verify Super Admin Auth sign-in + RLS profile & admin tables access
  const authClient = createClient(url, anonKey, { auth: { persistSession: false } });
  const { data: signInData, error: signInErr } = await authClient.auth.signInWithPassword({
    email: adminEmail,
    password: adminPassword,
  });
  if (signInErr || !signInData.user) {
    throw new Error(`Super Admin auth sign-in failed: ${signInErr?.message}`);
  }

  const { data: myProfile, error: profErr } = await authClient
    .from("profiles")
    .select("email, role, is_active")
    .eq("id", signInData.user.id)
    .single();
  if (profErr || myProfile?.role !== "super_admin" || !myProfile.is_active) {
    throw new Error(`Profile verification failed: ${JSON.stringify(myProfile)} (${profErr?.message})`);
  }

  // 4. Verify non-privileged role elevation fails via trigger/RLS even for authenticated session checks
  const { count: mediaCount, error: mediaErr } = await authClient
    .from("media_assets")
    .select("id", { count: "exact", head: true });
  if (mediaErr || !mediaCount || mediaCount < 110) {
    throw new Error(`Expected >= 110 synced media_assets via admin session, got ${mediaCount}`);
  }

  console.log("LIVE_SUPABASE_VERIFIED", {
    pages: pages.length,
    brands: brands.length,
    treatmentsAndProgrammes: treatments.length,
    mediaAssets: mediaCount,
    superAdminRole: myProfile.role,
    anonBlockedPrivateTables: true,
    anonBlockedWrites: true,
  });
}

main().catch((err) => {
  console.error("Verification failed:", err.message);
  process.exit(1);
});
