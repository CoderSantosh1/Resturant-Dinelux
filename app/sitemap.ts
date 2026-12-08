import type { MetadataRoute } from "next";
import data from "@/data/data.json";

export const dynamic = "force-static";

const header = data.common.Header.variants.DineLuxHeader1;
const blogs = data.categories.Restaurant.sections.BlogListing.variants.DineLuxBlogListing1.blogs;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dinelux.example.com";
  const links = header.navigation.flatMap((n) => (n.dropdown ? n.dropdownItems ?? [] : [n]));
  const paths = [...links.map((l) => l.url), header.ctaUrl, "/privacy-policy", "/terms", ...blogs.map((b) => `/blog/${b.slug}`)];
  return [...new Set(paths)].map((p) => ({ url: base + p, lastModified: new Date() }));
}
