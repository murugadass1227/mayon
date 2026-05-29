import type { Metadata } from "next";
import { Bodoni_Moda, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-logo",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["italic", "normal"],
  variable: "--font-heading",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mayonaestheticcentre.com"),
  title: "Mayon Aesthetic Centre | Premium Doctor-Led Treatments",
  description:
    "Mayon Aesthetic Centre — premium PMU, skin, hair, laser and doctor-led aesthetic treatments in Chennai. Where medical aesthetics meets luxury beauty.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/icon", type: "image/png", sizes: "32x32" }],
    apple: [{ url: "/apple-icon", type: "image/png", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Mayon Aesthetic Centre | Premium Doctor-Led Treatments",
    description:
      "Mayon Aesthetic Centre — premium PMU, skin, hair, laser and doctor-led aesthetic treatments in Chennai.",
    url: "https://www.mayonaestheticcentre.com",
    siteName: "Mayon Aesthetic Centre",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/logo.jpeg",
        width: 512,
        height: 512,
        alt: "Mayon Aesthetic Centre logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mayon Aesthetic Centre | Premium Doctor-Led Treatments",
    description:
      "Advanced aesthetic, PMU, skin, scalp and laser treatments — refined, doctor-led and crafted around you.",
    images: ["/images/logo.jpeg"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "MedicalClinic"],
  name: "Mayon Aesthetic Centre",
  description:
    "Mayon Aesthetic Centre — premium PMU, skin, hair, laser and doctor-led aesthetic treatments in Chennai. Where medical aesthetics meets luxury beauty.",
  url: "https://www.mayonaestheticcentre.com",
  image: "https://www.mayonaestheticcentre.com/images/logo.jpeg",
  telephone: "+91-7200605707",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1st Floor, Lingavel Towers, Velachery Bypass Rd",
    addressLocality: "Velachery, Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600042",
    addressCountry: "IN",
  },
  openingHours: "Mo-Sa 10:00-20:00",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`font-body antialiased ${bodoniModa.variable} ${playfair.variable} ${poppins.variable}`}
      >
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </body>
    </html>
  );
}
