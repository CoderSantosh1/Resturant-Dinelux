import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import TeamsGridSection from "@/components/sections/Team/TeamsGridSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxTeamPageBanner1.title };

export default function Team() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxTeamPageBanner1} />
      <TeamsGridSection data={sections.TeamMembers.variants.DineLuxTeamGrid1} social={data.common.Footer.variants.DineLuxFooter1.contact.social} />
      <CtaBanner data={sections.CtaBanner.variants.DineLuxCareersCta1} />
    </>
  );
}
