import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import EventsListSection from "@/components/sections/Events/EventsListSection";
import EventHostingSection from "@/components/sections/Events/EventHostingSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxEventsPageBanner1.breadcrumbs[1].label };

export default function Events() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxEventsPageBanner1} />
      <EventsListSection data={sections.EventsListing.variants.DineLuxEvents1} />
      <EventHostingSection data={sections.EventHosting.variants.DineLuxEventHost1} />
    </>
  );
}
