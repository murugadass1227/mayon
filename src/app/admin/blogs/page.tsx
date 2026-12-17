import { getAdminBlogPosts } from "@/lib/queries/admin";
import { BlogsManagerClient } from "@/components/admin/BlogsManagerClient";

export default async function AdminBlogsPage() {
  const posts = await getAdminBlogPosts();
  return <BlogsManagerClient posts={posts} />;
}
