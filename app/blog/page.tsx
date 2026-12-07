import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import BlogListSection from "@/components/sections/Blog/BlogListSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxBlogPageBanner1.breadcrumbs[1].label };

export default function Blog() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxBlogPageBanner1} />
      <BlogListSection data={sections.BlogListing.variants.DineLuxBlogListing1} />
    </>
  );
}
