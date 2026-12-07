import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import AboutStorySection from "@/components/sections/About/AboutStorySection";
import ValuesSection from "@/components/sections/About/ValuesSection";
import HistoryTimelineSection from "@/components/sections/About/HistoryTimelineSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxAboutPageBanner1.title };

export default function About() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxAboutPageBanner1} />
      <AboutStorySection data={sections.AboutStory.variants.DineLuxAboutStory1} />
      <ValuesSection data={sections.CompanyValues.variants.DineLuxValues1} />
      <HistoryTimelineSection data={sections.HistoryTabs.variants.DineLuxTimeline1} />
      <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
    </>
  );
}
