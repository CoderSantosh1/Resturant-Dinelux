import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import OccasionsSection from "@/components/sections/Celebrations/OccasionsSection";
import FormSection from "@/components/sections/Forms/FormSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxCelebrationsPageBanner1.title };

export default function Celebrations() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxCelebrationsPageBanner1} />
      <OccasionsSection data={sections.Occasions.variants.DineLuxCelebrations1} />
      <FormSection data={sections.FormSection.variants.DineLuxCelebrationForm1} />
    </>
  );
}
