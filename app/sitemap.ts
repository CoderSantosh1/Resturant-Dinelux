import type { MetadataRoute } from "next";
import data from "@/data/data.json";

export const dynamic = "force-static";

const header = data.common.Header.variants.DineLuxHeader1;
const blogs = data.categories.Restaurant.sections.BlogListing.variants.DineLuxBlogListing1.blogs;
const dishes = data.categories.Restaurant.sections.MenuCatalog.variants.DineLuxMenuCatalog1.items;
const legal = data.common.Footer.variants.DineLuxFooter1.legalLinks;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dinelux.example.com";
  const links = header.navigation.flatMap((n) => (n.dropdown ? n.dropdownItems ?? [] : [n]));
  const paths = [...links.map((l) => l.url), header.ctaUrl, ...legal.map((l) => l.url), ...blogs.map((b) => `/blog/${b.slug}`), ...dishes.map((d) => `/menu/${d.slug}`)];
  return [...new Set(paths)].map((p) => ({ url: base + p, lastModified: new Date() }));
}
