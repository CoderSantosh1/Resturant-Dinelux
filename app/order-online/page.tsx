import type { Metadata } from "next";
import data from "@/data/data.json";
import OrderHeroSection from "@/components/sections/Order/OrderHeroSection";
import MenuShowcaseSection from "@/components/sections/Menu/MenuShowcaseSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.OrderHero.variants.DineLuxOrderHero1.title };

export default function OrderOnline() {
  return (
    <>
      <OrderHeroSection data={sections.OrderHero.variants.DineLuxOrderHero1} />
      <MenuShowcaseSection data={sections.MenuShowcase.variants.DineLuxOrderMenu1} catalog={sections.MenuCatalog.variants.DineLuxMenuCatalog1} />
    </>
  );
}
