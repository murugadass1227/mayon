# Deployment, Security, Backup & Cutover Guide

## 1. Environment Variables (Vercel & Local)

Set the following environment variables in Vercel (Preview/Staging and Production) and `.env.local`:

| Variable | Visibility | Purpose |
|----------|-----------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Supabase publishable/anon key (enforced by RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only | Privileged key for `/api/appointments` and server-verified admin writes |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical domain (`https://www.mayonaesthetics.com` in prod) |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Public | Optional Cloudinary cloud reference for existing video reels |

## 2. Database Migrations & Storage Provisioning

1. Execute `supabase/migrations/001_initial_schema.sql` to create all 18 tables, constraints, triggers, indexes, and transactional RPCs.
2. Execute `supabase/migrations/002_rls_and_storage.sql` to enable RLS on all 18 tables, anti-privilege-escalation triggers on `profiles`, and configure all 7 Storage buckets (`branding`, `hero-images`, `treatment-images`, `clinic-videos`, `blog-images`, `general-media`, `private-drafts`).
3. Execute `supabase/seed.sql` to load verified clinic content, services, PMU treatments, videos, testimonials, blog previews, FAQs, and SEO settings.
4. Run `npm run supabase:setup` once to upload initial clinic media into Storage, register metadata in `media_assets`, and provision the initial `super_admin` user in Supabase Auth and `profiles`.

## 3. Staging Verification Checklist

Deploy first to a Vercel Preview/Staging URL before touching DNS for `www.mayonaesthetics.com`:
- Verify all 6 public pages (`/`, `/about`, `/services`, `/pmu`, `/contact`, `/privacy-policy`) and all anchors (`/#blog`, `/#faq`, `/#booking`, `/#treatments`, `/#all-treatments`, `/services#skin`, `/services#hair-scalp`, `/services#foot`, `/services#laser`).
- Confirm `/adminlogin` blocks unauthorized logins, supports password recovery, and does not permit public registration.
- Confirm `/admin` rejects unauthenticated requests (`src/proxy.ts` + server-side `requireAdminPage()`).
- Submit a test consultation enquiry on `/contact`, confirm DB persistence + `MAY-YYYY-NNNNNN` reference + WhatsApp pre-filled deep-link + admin status transition in `/admin/appointments`.
- Edit a CMS field and verify immediate cache revalidation (`updateTag` / `revalidatePath`) on the public site.
- Verify `/sitemap.xml` excludes `/admin` and `/adminlogin`, and `/robots.txt` disallows `/admin`, `/adminlogin`, and `/api/`.

## 4. Backup, Recovery & Data Retention

- **Supabase Automated Backups**: Enable daily Point-in-Time Recovery (PITR) / daily snapshots in Supabase Cloud Dashboard -> Database -> Backups.
- **Migration Rollback**: Maintain SQL schema changes strictly through numbered migrations in `supabase/migrations/`.
- **Data Minimization & Retention**: Client appointment enquiries store only booking-essential fields (`full_name`, `phone`, optional `email`, preferred slot, category, optional notes, consent timestamp). Configure retention window (`enquiry_retention_days`, default 365 days) in `/admin/settings` and run periodic cleanup via `/admin/appointments` (`Run Retention Cleanup`, Super Admin only) to purge expired `completed`/`cancelled` enquiries.
- **Privacy Compliance**: Never log customer phone numbers, emails, or notes to server logs.
