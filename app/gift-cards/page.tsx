import type { Metadata } from "next";
import data from "@/data/data.json";
import GiftCardSection from "@/components/sections/GiftCards/GiftCardSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.GiftCards.variants.DineLuxGiftCards1.tagline };

export default function GiftCards() {
  return (
    <>
      <GiftCardSection data={sections.GiftCards.variants.DineLuxGiftCards1} brand={data.common.Header.variants.DineLuxHeader1} />
    </>
  );
}
