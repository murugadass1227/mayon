import type { Metadata } from "next";
import { PrivacyPolicySection } from "@/components/sections/PrivacyPolicySection";
import { buildPageMetadata, getPrivacySection } from "@/lib/queries/public";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/privacy-policy");
}

export default async function PrivacyPolicyPage() {
  const section = await getPrivacySection();

  return (
    <div className="pt-[60px] sm:pt-[78px]">
      <PrivacyPolicySection section={section} />
    </div>
  );
}
