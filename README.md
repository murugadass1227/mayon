# Mayon Aesthetic Centre — Full-Stack Luxury Clinic Platform

Production-ready website and full-stack CMS for **Mayon Aesthetic Centre** (Chennai, India), built with **Next.js 16 (App Router)**, **React 19**, **TypeScript (strict mode)**, **Tailwind CSS v4**, and **Supabase** (PostgreSQL, Auth, Storage, and Row Level Security).

## Architecture & Routes

### Public Routes
Only the verified existing public routes are exposed:
- `/` — Home (Hero, Credibility Strip, Brand Marquee, Why Choose Us, Inside Mayon Videos, Treatments Overview, Testimonials, Book Appointment, All Treatments Accordion, Blog Preview, FAQ, Final CTA)
- `/about` — About Us
- `/services` — Full Treatment Catalogue (`#skin`, `#hair-scalp`, `#foot`, `#laser`)
- `/pmu` — Permanent Makeup & Paramedical Experience (`#pmu-treatments`, `#pmu-aftercare`, `#pmu-paramedical`)
- `/contact` — Consultation Booking & Velachery Location Map
- `/privacy-policy` — Privacy & Enquiry Data Policy

### Admin & Security Routes
- `/adminlogin` — Restricted administrator login, password recovery, and optional MFA challenge (`noindex, nofollow`)
- `/admin` — Full CMS, Treatment Catalogue, PMU, Videos, Testimonials, Blog Preview, FAQ, Appointment Enquiries, Media Library, SEO, and Settings dashboard
- `POST /api/appointments` — Zod-validated, rate-limited, honeypot-protected enquiry ingestion returning a unique reference code (`MAY-YYYY-NNNNNN`)

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and supply your Supabase keys:
   ```bash
   cp .env.example .env.local
   ```
   Never commit `.env.local` or expose `SUPABASE_SERVICE_ROLE_KEY` in client code.

3. **Apply Supabase SQL migrations & seed content:**
   Apply `supabase/migrations/001_initial_schema.sql`, `supabase/migrations/002_rls_and_storage.sql`, and `supabase/seed.sql` using the Supabase CLI or Supabase SQL Editor:
   ```bash
   npx supabase link --project-ref <your-project-ref>
   npx supabase db push
   ```
   Then run the storage & initial Super Admin provisioning script:
   ```bash
   npm run supabase:setup
   ```

4. **Run locally:**
   ```bash
   npm run dev
   ```

## Verification Commands

- TypeScript strict check: `npm run typecheck`
- ESLint check: `npm run lint`
- Unit & Integration tests (Vitest): `npm run test`
- End-to-End & Responsive Viewport tests (Playwright): `npm run test:e2e`
- Production build: `npm run build`

See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for staging, production cutover, backup/recovery, and retention procedures.
