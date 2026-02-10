import type { StoryblokStory } from "storyblok-generate-ts";

export interface BannerBlockStoryblok {
  largeText: string;
  shortText: string;
  backgroundImage: {
    alt?: string;
    copyright?: string;
    fieldtype: "asset";
    filename: string;
    focus?: string;
    id: number;
    name: string;
    title?: string;
  };
  _uid: string;
  component: "banner";
}

export interface DiscountBannerStoryblok {
  items?: Array<{
    text: string;
    _uid: string;
  }> | string[];
  _uid: string;
  component: "discount-banner";
}

export interface IntroductionBlockStoryblok {
  title: string;
  content: any; // Richtext field
  textLink: string;
  image: {
    alt?: string;
    copyright?: string;
    fieldtype: "asset";
    filename: string;
    id: number;
    name: string;
  };
  href: string;
  _uid: string;
  component: "introduction";
}

export interface OurStoryBlockStoryblok {
  title: string;
  content: any; // Richtext field
  textLink: string;
  image: {
    alt?: string;
    copyright?: string;
    fieldtype: "asset";
    filename: string;
    id: number;
    name: string;
  };
  href: string;
  _uid: string;
  component: "our-story";
}

export interface ContentBannerStoryblok {
  title: string;
  buttonText: string;
  buttonLink: string;
  logoLink?: string;
  backgroundImage?: {
    alt?: string;
    filename: string;
    id?: number;
  } | string;
  _uid: string;
  component: "content-banner";
}

export interface BenefitItemBlockStoryblok {
  number: string;
  text: string;
  iconName: string;
  icon: {
    alt?: string;
    filename: string;
    id: number;
  };
  _uid: string;
  component: "benefit-item";
}

export interface BenefitsBlockStoryblok {
  title: string;
  summary: string;
  benefitItems: BenefitItemBlockStoryblok[];
  expertiseTitle: string;
  expertiseSummary: string;
  expertiseItems: ExpertiseItemBlockStoryblok[];
  expertiseButtonText: string;
  expertiseButtonLink: string;
  storyTitle: string;
  storySummary: string;
  successImages: SuccessImageBlockStoryblok[];
  _uid: string;
  component: "benefits";
  [key: string]: any;
}

export interface ExpertiseItemBlockStoryblok {
  title: string;
  detail: string;
  image:
    | {
        filename: string;
        id: number;
      }
    | string;
  _uid: string;
  component: "expertise-item";
}

export interface SuccessImageBlockStoryblok {
  image:
    | {
        filename: string;
        id: number;
      }
    | string;
  alt: string;
  _uid: string;
  component: "success-image";
}

export interface SuccessStoriesCarouselStoryblok {
  title: string;
  summary: string;
  successImages: SuccessImageBlockStoryblok[];
  _uid: string;
  component: "success-stories-carousel";
}

export interface ReviewBlockStoryblok {
  name: string;
  title: string;
  content: string;
  rating: number;
  image?: {
    filename: string;
    id: number;
  };
  _uid: string;
  component: "review";
}

export interface TestimonialsBlockStoryblok {
  title: string;
  reviews: ReviewBlockStoryblok[];
  _uid: string;
  component: "testimonials";
}

export interface HomepageStoryblok {
  banner: BannerBlockStoryblok[];
  discountBanner?: DiscountBannerStoryblok[];
  introduction: IntroductionBlockStoryblok[];
  ourStory?: OurStoryBlockStoryblok[];
  benefits: BenefitsBlockStoryblok[];
  contentBanner?: ContentBannerStoryblok[];
  testimonials: TestimonialsBlockStoryblok[];
  contactBanner?: any[];
  _uid: string;
  component: "homepage";
}

export type HomepageStory = StoryblokStory<HomepageStoryblok>;