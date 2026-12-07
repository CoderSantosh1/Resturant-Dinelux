import data from "@/data/data.json";
import HomeHero from "@/components/sections/Home/HomeHero";
import FeaturesSection from "@/components/sections/Home/FeaturesSection";
import WeAreSection from "@/components/sections/Home/WeAreSection";
import MenuShowcaseSection from "@/components/sections/Menu/MenuShowcaseSection";
import OfferBannerSection from "@/components/sections/Home/OfferBannerSection";
import TeamSection from "@/components/sections/Team/TeamSection";
import TestimonialsSection from "@/components/sections/Testimonials/TestimonialsSection";
import EventsBlogSection from "@/components/sections/Home/EventsBlogSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Restaurant.sections;

export default function Home() {
  return (
    <>
      <HomeHero data={sections.Banner.variants.DineLuxBanner1} />
      <FeaturesSection data={sections.Features.variants.DineLuxFeatures1} />
      <WeAreSection data={sections.AboutStory.variants.DineLuxHomeAbout1} />
      <MenuShowcaseSection data={sections.MenuShowcase.variants.DineLuxMenuHome1} catalog={sections.MenuCatalog.variants.DineLuxMenuCatalog1} />
      <OfferBannerSection data={sections.OfferBanner.variants.DineLuxOfferBanner1} />
      <TeamSection data={sections.TeamMembers.variants.DineLuxChefsPreview1} />
      <TestimonialsSection data={sections.Testimonial.variants.DineLuxTestimonial1} />
      <EventsBlogSection
        data={sections.EventsBlogPreview.variants.DineLuxEventsBlog1}
        events={sections.EventsListing.variants.DineLuxEvents1.events}
        blogs={sections.BlogListing.variants.DineLuxBlogListing1.blogs}
      />
      <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
    </>
  );
}
