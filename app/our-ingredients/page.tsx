import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import AboutStorySection from "@/components/sections/About/AboutStorySection";
import ValuesSection from "@/components/sections/About/ValuesSection";
import StepsSection from "@/components/sections/Process/StepsSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxIngredientsPageBanner1.title };

export default function OurIngredients() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxIngredientsPageBanner1} />
      <AboutStorySection data={sections.AboutStory.variants.DineLuxIngredientsStory1} />
      <ValuesSection data={sections.CompanyValues.variants.DineLuxIngredientSources1} />
      <StepsSection data={sections.ProcessSteps.variants.DineLuxFarmSteps1} />
      <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
    </>
  );
}
