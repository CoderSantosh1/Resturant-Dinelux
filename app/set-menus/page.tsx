import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import SetMenusSection from "@/components/sections/Menu/SetMenusSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxSetMenusPageBanner1.title };

export default function SetMenus() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxSetMenusPageBanner1} />
      <SetMenusSection data={sections.SetMenus.variants.DineLuxSetMenus1} />
      <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
    </>
  );
}
