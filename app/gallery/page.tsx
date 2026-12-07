import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import GalleryGridSection from "@/components/sections/Gallery/GalleryGridSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxGalleryPageBanner1.title };

export default function Gallery() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxGalleryPageBanner1} />
      <GalleryGridSection data={sections.GalleryCollection.variants.DineLuxGallery1} />
    </>
  );
}
