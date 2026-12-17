import type { Metadata } from "next";
import localFont from "next/font/local";
import { Toaster } from "sonner";
import { getSiteBaseUrl } from "@/lib/supabase/env";
import { getSiteSettings } from "@/lib/queries/public";
import "./globals.css";

const bodoniModa = localFont({
  src: [
    { path: "./fonts/bodoni-moda-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/bodoni-moda-latin-wght-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-bodoni",
  display: "swap",
});

const playfair = localFont({
  src: [
    { path: "./fonts/playfair-display-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/playfair-display-latin-wght-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
});

const inter = localFont({
  src: [{ path: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = getSiteBaseUrl();
  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: "Mayon Aesthetic Centre | India's 1st Hyper Realistic PMU",
      template: "%s",
    },
    icons: {
      icon: [{ url: "/icon", type: "image/png", sizes: "32x32" }],
      apple: [{ url: "/apple-icon", type: "image/png", sizes: "180x180" }],
      shortcut: "/favicon.ico",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const settings = await getSiteSettings();
  const siteUrl = getSiteBaseUrl();

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "MedicalClinic"],
    name: settings.clinic_name,
    description:
      "Mayon Aesthetic Centre — India's 1st hyper realistic PMU. Premium dermatologist-led PMU, skin, hair, laser and aesthetic treatments in Chennai.",
    url: siteUrl,
    image: `${siteUrl}/images/logo.jpeg`,
    telephone: settings.phone,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1st Floor, Lingavel Towers, Velachery Bypass Rd",
      addressLocality: "Velachery, Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600042",
      addressCountry: "IN",
    },
    openingHours: "Mo-Sa 10:30-19:30",
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`font-body antialiased ${bodoniModa.variable} ${playfair.variable} ${inter.variable}`}
      >
        {children}
        <Toaster richColors position="top-right" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </body>
    </html>
  );
}
