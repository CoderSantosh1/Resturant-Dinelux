import type { Metadata } from "next";
import data from "@/data/data.json";
import PrivateDiningHeroSection from "@/components/sections/PrivateDining/PrivateDiningHeroSection";
import RoomsGridSection from "@/components/sections/PrivateDining/RoomsGridSection";
import FormSection from "@/components/sections/Forms/FormSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PrivateDiningHero.variants.DineLuxPrivateHero1.title };

export default function PrivateDining() {
  return (
    <>
      <PrivateDiningHeroSection data={sections.PrivateDiningHero.variants.DineLuxPrivateHero1} />
      <RoomsGridSection data={sections.RoomsGrid.variants.DineLuxRooms1} />
      <FormSection data={sections.FormSection.variants.DineLuxPrivateEnquiry1} />
    </>
  );
}
