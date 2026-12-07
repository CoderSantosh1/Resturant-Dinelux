import type { Metadata } from "next";
import data from "@/data/data.json";
import ChefProfileSection from "@/components/sections/Chef/ChefProfileSection";
import SignatureDishesSection from "@/components/sections/Chef/SignatureDishesSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.ChefProfile.variants.DineLuxChefProfile1.title };

export default function Chef() {
  return (
    <>
      <ChefProfileSection data={sections.ChefProfile.variants.DineLuxChefProfile1} />
      <SignatureDishesSection data={sections.SignatureDishes.variants.DineLuxSignatureDishes1} catalog={sections.MenuCatalog.variants.DineLuxMenuCatalog1} />
    </>
  );
}
