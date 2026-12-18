import { buildPageMetadata } from "@/lib/queries/public";
import { MapAcademyRouteView } from "./MapAcademyRouteView";

export const revalidate = 300;

export async function generateMetadata() {
  return buildPageMetadata("/map-academy", "academy");
}

export default async function MapAcademyPage() {
  return <MapAcademyRouteView />;
}
