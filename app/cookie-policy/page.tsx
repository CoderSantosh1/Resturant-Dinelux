import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PolicyContentSection from "@/components/sections/Legal/PolicyContentSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxCookiePageBanner1.title };

export default function CookiePolicy() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxCookiePageBanner1} />
      <PolicyContentSection data={sections.LegalContent.variants.DineLuxCookieContent1} />
    </>
  );
}
