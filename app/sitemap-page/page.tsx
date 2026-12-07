import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import SitemapListSection from "@/components/sections/Sitemap/SitemapListSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxSitemapPageBanner1.title };

export default function Sitemap() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxSitemapPageBanner1} />
      <SitemapListSection data={sections.SitemapLinks.variants.DineLuxSitemapLinks1} blogs={sections.BlogListing.variants.DineLuxBlogListing1.blogs} />
    </>
  );
}
