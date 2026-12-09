import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import AboutStorySection from "@/components/sections/About/AboutStorySection";
import CateringPackagesSection from "@/components/sections/Catering/CateringPackagesSection";
import StepsSection from "@/components/sections/Process/StepsSection";
import FormSection from "@/components/sections/Forms/FormSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxCateringPageBanner1.title };

export default function Catering() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxCateringPageBanner1} />
      <AboutStorySection data={sections.AboutStory.variants.DineLuxCateringIntro1} />
      <CateringPackagesSection data={sections.CateringPackages.variants.DineLuxCateringPackages1} />
      <StepsSection data={sections.ProcessSteps.variants.DineLuxCateringSteps1} />
      <FormSection data={sections.FormSection.variants.DineLuxCateringForm1} />
    </>
  );
}
