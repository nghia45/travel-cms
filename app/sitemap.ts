import type { MetadataRoute } from "next";
import { ROUTES, SITE_CONFIG } from "./lib/constants";
import { getAllPosts } from "./lib/api/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url.replace(/\/+$/, "");

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    ROUTES.POSTS,
    ROUTES.DESTINATIONS,
    ROUTES.EXPERIENCES,
    ROUTES.CONTACT,
  ].map((path) => ({
    url: `${baseUrl}${path || "/"}`,
    lastModified: new Date(),
  }));

  const posts = await getAllPosts();
  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}${ROUTES.POST_DETAIL(post.slug || post.id)}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...postRoutes];
}


