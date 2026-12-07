import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import TestimonialGridSection from "@/components/sections/Testimonials/TestimonialGridSection";
import FormSection from "@/components/sections/Forms/FormSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.PageBanner.variants.DineLuxTestimonialPageBanner1.breadcrumbs[1].label };

export default function Testimonials() {
  return (
    <>
      <PageBanner data={sections.PageBanner.variants.DineLuxTestimonialPageBanner1} />
      <TestimonialGridSection data={sections.Testimonial.variants.DineLuxTestimonialGrid1} />
      <FormSection data={sections.FormSection.variants.DineLuxReviewForm1} />
    </>
  );
}
