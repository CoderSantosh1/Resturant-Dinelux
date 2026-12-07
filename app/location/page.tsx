import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import LocationDetailsSection from "@/components/sections/Location/LocationDetailsSection";
import DirectionsSection from "@/components/sections/Location/DirectionsSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxLocationPageBanner1.breadcrumbs[1].label };

export default function Location() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxLocationPageBanner1} />
      <LocationDetailsSection data={sections.LocationDetails.variants.DineLuxLocation1} />
      <DirectionsSection data={sections.Directions.variants.DineLuxDirections1} />
    </>
  );
}
