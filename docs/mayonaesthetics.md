# Mayonaesthetics

**Duration:** 1 Month  
**Live URL:** [www.mayonaesthetics.com](https://www.mayonaesthetics.com)

---

## Project Description

Premium, full-stack marketing website for **Mayon Aesthetic Centre** — a dermatologist-led luxury aesthetic clinic in Chennai, India. The platform showcases PMU (Permanent Makeup), skin rejuvenation, hair & scalp, laser therapies, and body treatments through a cinematic, high-end digital experience. Built to convert visitors into booked consultations via WhatsApp-first lead capture, rich service content, and SEO-optimized pages.

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS |
| **Animation & UX** | Framer Motion, GSAP, Lenis (smooth scroll), Embla Carousel |
| **UI Components** | Radix UI (Accordion, Dialog), custom luxury design system |
| **Backend** | Next.js API Routes (server-side image directory API) |
| **Content** | TypeScript content modules (services, blog, gallery, site copy) |
| **Integrations** | WhatsApp Business API (deep-link booking), Google Maps, Schema.org JSON-LD |
| **Deployment** | Static/SSR Next.js build, CDN-ready image caching |

---

## Feature Tags

`Luxury Brand UI` · `WhatsApp Booking Flow` · `Multi-Page Marketing Site` · `SEO & Local Business Schema` · `Dynamic Gallery` · `Blog & Content Library` · `Responsive & Accessible` · `Performance Optimized`

## Technology Badges

`Next.js` · `React` · `TypeScript` · `Tailwind CSS` · `Framer Motion` · `GSAP`

---

## Site Architecture (Pages)

| Route | Purpose |
|-------|---------|
| `/` | Homepage — hero, treatments overview, testimonials, booking, FAQ, CTA |
| `/about` | Clinic story, credentials, brand positioning |
| `/services` | Full treatment catalogue (PMU, skin, hair, laser, foot care, body) |
| `/pmu` | Dedicated Permanent Makeup experience page |
| `/gallery` | Treatment outcome gallery with category filters |
| `/blog` | Content library (13+ articles across 6 categories) |
| `/blog/[slug]` | Individual blog article pages with structured content blocks |
| `/contact` | Contact details, map embed, booking form |
| `/privacy-policy` | Legal & privacy compliance |

---

## Key Contributions & E2E Workflow

### Phase 1 — Discovery & Planning
- Gathered client requirements for a luxury aesthetic clinic brand (PMU-first positioning).
- Mapped user journeys: browse treatments → build trust → book via WhatsApp.
- Defined information architecture: 9 pages, 6 service categories, blog, gallery.

### Phase 2 — Design & Brand System
- Built a custom luxury design system: cream/charcoal/gold palette, glass-morphism cards, Bodoni/Playfair/Roboto typography.
- Designed reusable section patterns: hero, credibility strip, treatment cards, service blocks, FAQ accordion.
- Implemented cinematic preloader, cursor glow, marquee text, and scroll-triggered animations.

### Phase 3 — Frontend Development
- Scaffolded **Next.js 15 App Router** project with TypeScript and Tailwind CSS.
- Developed **30+ reusable React components** (Navbar, Footer, Hero, BookingForm, ChatWidget, TreatmentCard, etc.).
- Centralized all marketing copy in `lib/site-content.ts`, services in `lib/services-content.ts`, and blog posts in `lib/blog-content.ts` for maintainability.
- Built dynamic **Embla carousels** for treatments, testimonials, and inside-clinic video showcase.
- Integrated **Framer Motion** scroll animations and **GSAP** timeline effects with reduced-motion support.

### Phase 4 — Booking & Lead Capture (E2E User Flow)

```
Visitor lands on site
    ↓
Browses treatments / reads blog / views gallery
    ↓
Clicks "Book Consultation" OR uses floating Chat Widget
    ↓
Fills form (name, phone, email, date, time, category, notes)
    ↓
Form validates Indian phone number (chat widget)
    ↓
Pre-formatted WhatsApp message generated via lib/contact.ts
    ↓
Opens WhatsApp with booking details → clinic receives lead
    ↓
Clinic confirms appointment offline
```

- **Booking Form:** Category-based appointment form with date/time picker → WhatsApp deep link.
- **Chat Widget:** Conversational 3-step lead capture (phone → name → WhatsApp redirect).
- **Navbar quick actions:** Direct WhatsApp & phone call links.

### Phase 5 — Content & Media
- Structured **50+ treatment descriptions** across PMU, skin, hair, laser, foot care, and body contouring.
- Authored **13 SEO blog articles** with category filtering (Skin, PMU, Hair, Laser, Wellness, Advanced Skin).
- Built **dynamic image gallery API** (`/api/images`) that reads treatment folders from `public/images/` with CDN cache headers.
- Integrated clinic videos, rotating treatment images, and before/after gallery content.

### Phase 6 — SEO & Performance
- Configured **Next.js Metadata API** with Open Graph, Twitter cards, and canonical URLs.
- Added **JSON-LD LocalBusiness / MedicalClinic** structured data for Google rich results.
- Implemented dynamic favicon & apple-icon generation via Next.js `icon.tsx`.
- Used `next/image` for optimized image loading; dynamic imports for below-fold sections (Testimonials, FAQ).
- Lenis smooth scroll disabled on mobile/touch for performance; respects `prefers-reduced-motion`.

### Phase 7 — Launch & Delivery
- Production build (`next build`) with static generation where possible.
- Deployed to live domain with CDN caching for images and API responses.
- Handed off maintainable codebase with typed content modules for future updates.

---

## Technical Highlights

| Area | Implementation |
|------|---------------|
| **Smooth Scroll** | Lenis with anchor-link binding; auto-disabled on mobile |
| **Animations** | Framer Motion `whileInView` + GSAP `ScrollTrigger` init |
| **Image API** | Server-side folder scan with path-traversal protection |
| **Accessibility** | Reduced motion support, semantic HTML, ARIA labels |
| **State Management** | React hooks only (no external state library needed) |
| **Forms** | Client-side validation → WhatsApp message encoding (no backend DB) |

---

## Deliverables Summary

- ✅ Fully responsive luxury marketing website (9 pages)
- ✅ WhatsApp-integrated booking & chat lead capture
- ✅ Treatment catalogue with 6 service categories
- ✅ Blog with 13+ articles and category filtering
- ✅ Dynamic gallery with image API
- ✅ SEO metadata + Google Local Business schema
- ✅ Premium animations and smooth scroll experience
- ✅ Production-ready Next.js codebase

---

**[View Project →](https://www.mayonaesthetics.com)**
