import type { Metadata } from "next";
import data from "@/data/data.json";
import ChefProfileSection from "@/components/sections/Chef/ChefProfileSection";
import TeamsGridSection from "@/components/sections/Team/TeamsGridSection";
const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.ChefProfile.variants.DineLuxChefProfile1.title };

export default function Chef() {
  return (
    <>
      <ChefProfileSection data={sections.ChefProfile.variants.DineLuxChefProfile1} />
      <TeamsGridSection data={sections.TeamMembers.variants.DineLuxTeamGrid1} social={data.common.Footer.variants.DineLuxFooter1.contact.social} />
    </>
  );
}
