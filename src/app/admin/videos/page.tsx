import { getAdminVideos } from "@/lib/queries/admin";
import { VideosManagerClient } from "@/components/admin/VideosManagerClient";

export default async function AdminVideosPage() {
  const videos = await getAdminVideos();
  return <VideosManagerClient videos={videos} />;
}
