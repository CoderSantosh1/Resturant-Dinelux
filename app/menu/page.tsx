import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import MenuShowcaseSection from "@/components/sections/Menu/MenuShowcaseSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxMenuPageBanner1.title };

export default function MenuPage() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxMenuPageBanner1} />
      <MenuShowcaseSection data={sections.MenuShowcase.variants.DineLuxMenuFull1} catalog={sections.MenuCatalog.variants.DineLuxMenuCatalog1} />
      <CtaBanner data={sections.CtaBanner.variants.DineLuxOrderCta1} />
    </>
  );
}
