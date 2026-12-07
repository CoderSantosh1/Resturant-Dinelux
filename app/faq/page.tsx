import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import FaqAccordionSection from "@/components/sections/FAQ/FaqAccordionSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxFaqPageBanner1.breadcrumbs[1].label };

export default function Faq() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxFaqPageBanner1} />
      <FaqAccordionSection data={sections.FAQ.variants.DineLuxFAQ1} />
    </>
  );
}
