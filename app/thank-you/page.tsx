import type { Metadata } from "next";
import data from "@/data/data.json";
import ThankYouSection from "@/components/sections/ThankYou/ThankYouSection";

const sections = data.categories.Restaurant.sections;

// A confirmation page: kept out of search results.
export const metadata: Metadata = { title: sections.ThankYou.variants.DineLuxThankYou1.title, robots: { index: false } };

export default function ThankYou() {
  return <ThankYouSection data={sections.ThankYou.variants.DineLuxThankYou1} />;
}
