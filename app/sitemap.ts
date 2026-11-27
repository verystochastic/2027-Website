import type { MetadataRoute } from "next";
import { getAllPosts, getAllTags, tagSlug } from "@/lib/posts";
import { site } from "@/lib/site";

// Required for static export: generate sitemap.xml once at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const abs = (p: string) => new URL(p, site.url).toString();
  const latest = posts[0]?.date;

  return [
    { url: abs("/"), lastModified: latest },
    { url: abs("/blog/"), lastModified: latest },
    { url: abs("/about/") },
    ...posts.map((p) => ({ url: abs(`/blog/${p.slug}/`), lastModified: p.date })),
    ...getAllTags().map(({ tag }) => ({ url: abs(`/blog/tags/${tagSlug(tag)}/`) })),
  ];
}
