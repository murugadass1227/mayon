import fs from "node:fs";
import path from "node:path";
import { Client } from "pg";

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

const REGIONS = [
  "ap-south-1",
  "ap-southeast-1",
  "us-east-1",
  "us-west-1",
  "eu-west-1",
  "eu-central-1",
  "ap-southeast-2",
  "ap-northeast-1",
  "us-east-2",
  "eu-west-2",
];

function buildCandidates() {
  if (process.env.DATABASE_URL) {
    return [
      {
        label: "DATABASE_URL",
        connectionString: process.env.DATABASE_URL,
      },
    ];
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const password = process.env.SUPABASE_DB_PASSWORD;
  if (!supabaseUrl || !password) {
    throw new Error("Set DATABASE_URL or NEXT_PUBLIC_SUPABASE_URL + SUPABASE_DB_PASSWORD.");
  }

  const hostMatch = new URL(supabaseUrl).hostname.split(".")[0];
  const candidates = [
    {
      label: `direct db.${hostMatch}.supabase.co:5432`,
      host: `db.${hostMatch}.supabase.co`,
      port: 5432,
      user: "postgres",
      password,
      database: "postgres",
    },
  ];

  for (const region of REGIONS) {
    for (const cluster of ["aws-0", "aws-1"]) {
      candidates.push({
        label: `pooler ${cluster}-${region}:5432`,
        host: `${cluster}-${region}.pooler.supabase.com`,
        port: 5432,
        user: `postgres.${hostMatch}`,
        password,
        database: "postgres",
      });
    }
  }

  return candidates;
}

async function connectFirstWorking() {
  const candidates = buildCandidates();
  let lastErr;
  for (const cfg of candidates) {
    const client = new Client({
      ...cfg,
      ssl: { rejectUnauthorized: false },
      connectionTimeoutMillis: 6000,
    });
    try {
      await client.connect();
      await client.query("SELECT 1");
      console.log(`Connected to Supabase Postgres via ${cfg.label}`);
      return client;
    } catch (err) {
      lastErr = err;
      try {
        await client.end();
      } catch {}
    }
  }
  throw new Error(`Could not connect to Supabase Postgres: ${lastErr?.message ?? "unknown error"}`);
}

async function main() {
  const client = await connectFirstWorking();
  try {
    const { rows } = await client.query("SELECT to_regclass('public.pages') AS pages_tbl");
    const alreadyInitialized = Boolean(rows[0]?.pages_tbl);

    if (!alreadyInitialized) {
      const m1 = fs.readFileSync(
        path.join(process.cwd(), "supabase/migrations/001_initial_schema.sql"),
        "utf8"
      );
      const m2 = fs.readFileSync(
        path.join(process.cwd(), "supabase/migrations/002_rls_and_storage.sql"),
        "utf8"
      );
      console.log("Applying supabase/migrations/001_initial_schema.sql...");
      await client.query(m1);
      console.log("Applying supabase/migrations/002_rls_and_storage.sql...");
      await client.query(m2);
    } else {
      console.log("Schema tables already present; skipping 001/002.");
    }

    const seed = fs.readFileSync(path.join(process.cwd(), "supabase/seed.sql"), "utf8");
    console.log("Applying supabase/seed.sql...");
    await client.query(seed);

    const { rows: brandCols } = await client.query(`
      SELECT 1 FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'brand_key'
    `);
    if (brandCols.length === 0) {
      const m3 = fs.readFileSync(
        path.join(process.cwd(), "supabase/migrations/003_multi_brand_elara_academy.sql"),
        "utf8"
      );
      console.log("Applying supabase/migrations/003_multi_brand_elara_academy.sql...");
      await client.query(m3);
    } else {
      console.log("Multi-brand schema (003) already present; skipping.");
    }

    const seedBrands = fs.readFileSync(
      path.join(process.cwd(), "supabase/seed_elara_academy.sql"),
      "utf8"
    );
    console.log("Applying supabase/seed_elara_academy.sql...");
    await client.query(seedBrands);

    const summary = await client.query(`
      SELECT
        (SELECT count(*)::int FROM public.pages) AS pages_count,
        (SELECT count(*)::int FROM public.site_settings) AS brands_settings_count,
        (SELECT count(*)::int FROM public.page_sections) AS sections_count,
        (SELECT count(*)::int FROM public.treatments) AS treatments_count,
        (SELECT count(*)::int FROM public.clinic_videos) AS videos_count,
        (SELECT count(*)::int FROM public.testimonials) AS testimonials_count,
        (SELECT count(*)::int FROM public.blog_posts) AS blogs_count,
        (SELECT count(*)::int FROM public.faqs) AS faqs_count
    `);
    console.log("Database verified:", summary.rows[0]);
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error("SQL apply error:", err.message);
  process.exit(1);
});
