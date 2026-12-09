import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import AwardsSection from "@/components/sections/Awards/AwardsSection";
import PressSection from "@/components/sections/Awards/PressSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxAwardsPageBanner1.title };

export default function AwardsPress() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxAwardsPageBanner1} />
      <AwardsSection data={sections.AwardsList.variants.DineLuxAwards1} />
      <PressSection data={sections.PressQuotes.variants.DineLuxPress1} />
      <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
    </>
  );
}
