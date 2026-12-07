import type { Metadata } from "next";
import data from "@/data/data.json";
import CareerIntroSection from "@/components/sections/Career/CareerIntroSection";
import ValuesSection from "@/components/sections/About/ValuesSection";
import CareerListSection from "@/components/sections/Career/CareerListSection";
import FormSection from "@/components/sections/Forms/FormSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.CareersHero.variants.DineLuxCareersHero1.tagline };

export default function Careers() {
  return (
    <>
      <CareerIntroSection data={sections.CareersHero.variants.DineLuxCareersHero1} />
      <ValuesSection data={sections.EmployeeBenefits.variants.DineLuxBenefits1} center={false} />
      <CareerListSection data={sections.OpenPositions.variants.DineLuxJobs1} />
      <FormSection data={sections.FormSection.variants.DineLuxCareerApply1} />
    </>
  );
}
