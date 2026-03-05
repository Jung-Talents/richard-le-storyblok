import { apiPlugin, storyblokInit } from "@storyblok/react";
import type { SbReactComponentsMap } from "@storyblok/react";

// Import all Storyblok components
import HomepagePage from "@/components/storyblok/HomepagePage";
import BannerBlock from "@/components/storyblok/BannerBlock";
import DiscountBanner from "@/components/storyblok/DiscountBanner";
import IntroductionBlock from "@/components/storyblok/IntroductionBlock";
import OurStoryBlock from "@/components/storyblok/OurStoryBlock";
import BenefitsBlock from "@/components/storyblok/BenefitsBlock";
import BenefitItem from "@/components/storyblok/BenefitItem";
import ExpertiseItem from "@/components/storyblok/ExpertiseItem";
import SuccessImage from "@/components/storyblok/SuccessImage";
import TestimonialBlock from "@/components/storyblok/TestimonialBlock";
import SuccessStoriesCarousel from "@/components/storyblok/SuccessStoriesCarousel";
import ContentBannerCard from "@/components/storyblok/ContentBannerCard";
import ContactBannerCard from "@/components/storyblok/ContactBannerCard";

const components: SbReactComponentsMap = {
  homepage: HomepagePage,
  banner: BannerBlock,
  "discount-banner": DiscountBanner,
  introduction: IntroductionBlock,
  "our-story": OurStoryBlock,
  benefits: BenefitsBlock,
  "benefit-item": BenefitItem,
  "expertise-item": ExpertiseItem,
  "success-image": SuccessImage,
  testimonials: TestimonialBlock,
  "success-stories-carousel": SuccessStoriesCarousel,
  "content-banner": ContentBannerCard,
  "contact-banner": ContactBannerCard,
};

export const getStoryblokApi = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_CONTENT_API_ACCESS_TOKEN!,
  use: [apiPlugin],
  components,
  apiOptions: {
    region: "eu", // Change to 'us' if your space is in US region
  },
});