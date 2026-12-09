import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import DrinksMenuSection from "@/components/sections/Menu/DrinksMenuSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxDrinksPageBanner1.title };

export default function Drinks() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxDrinksPageBanner1} />
      <DrinksMenuSection data={sections.DrinksMenu.variants.DineLuxDrinks1} />
      <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
    </>
  );
}
