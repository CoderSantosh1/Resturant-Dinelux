import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import ContactFormSection from "@/components/sections/Contact/ContactFormSection";
import MapSection from "@/components/sections/Contact/MapSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxContactPageBanner1.title };

export default function Contact() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxContactPageBanner1} />
      <ContactFormSection data={sections.ContactFormSection.variants.DineLuxContactForm1} />
      <MapSection data={sections.Map.variants.DineLuxMap1} />
    </>
  );
}
