import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import DietaryInfoSection from "@/components/sections/Menu/DietaryInfoSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxDietaryPageBanner1.title };

export default function DietaryInfo() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxDietaryPageBanner1} />
      <DietaryInfoSection data={sections.DietaryInfo.variants.DineLuxDietary1} dishes={sections.MenuCatalog.variants.DineLuxMenuCatalog1.items} />
    </>
  );
}
