import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { buildPageMetadata, getAboutSection, getSiteSettings } from "@/lib/queries/public";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/about");
}

export default async function AboutPage() {
  const [section, settings] = await Promise.all([getAboutSection(), getSiteSettings()]);

  return (
    <div className="pt-[70px] sm:pt-[84px]">
      <AboutSection section={section} settings={settings} />
    </div>
  );
}
