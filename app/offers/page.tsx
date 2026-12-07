import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import OffersGridSection from "@/components/sections/Offers/OffersGridSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxOffersPageBanner1.breadcrumbs[1].label };

export default function Offers() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxOffersPageBanner1} />
      <OffersGridSection data={sections.OffersGrid.variants.DineLuxOffers1} />
    </>
  );
}
