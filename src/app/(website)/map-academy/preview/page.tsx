import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdminPage } from "@/lib/auth/admin";
import { getStory } from "@/lib/academy/queries";
import { MapAcademyRouteView } from "../MapAcademyRouteView";

export const metadata: Metadata = {
  title: "MAP Academy Story Preview",
  robots: { index: false, follow: false },
};

export default async function MapAcademyPreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ revision?: string; storyPreview?: string }>;
}) {
  await requireAdminPage();
  const params = await searchParams;
  const revision = params.revision ?? params.storyPreview;
  if (!revision || !z.string().uuid().safeParse(revision).success) {
    notFound();
  }

  const story = await getStory("draft", revision);
  if (!story) {
    notFound();
  }

  return <MapAcademyRouteView storyOverride={story} />;
}
