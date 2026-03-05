import type { StoryblokStory } from "storyblok-generate-ts";

export interface BannerBlockStoryblok {
  largeText_en: string;
  largeText_vi: string;
  shortText_en: string;
  shortText_vi: string;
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
    text_en: string;
    text_vi: string;
    _uid: string;
  }> | string[];
  _uid: string;
  component: "discount-banner";
}

export interface IntroductionBlockStoryblok {
  title_en: string;
  title_vi: string;
  content_en: any; // Richtext field
  content_vi: any; // Richtext field
  textLink_en: string;
  textLink_vi: string;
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
  title_en: string;
  title_vi: string;
  content_en: any; // Richtext field
  content_vi: any; // Richtext field
  textLink_en: string;
  textLink_vi: string;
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
  title_en: string;
  title_vi: string;
  buttonText_en: string;
  buttonText_vi: string;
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
  text_en: string;
  text_vi: string;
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
  title_en: string;
  title_vi: string;
  summary_en: string;
  summary_vi: string;
  benefitItems: BenefitItemBlockStoryblok[];
  expertiseTitle_en: string;
  expertiseTitle_vi: string;
  expertiseSummary_en: string;
  expertiseSummary_vi: string;
  expertiseItems: ExpertiseItemBlockStoryblok[];
  expertiseButtonText_en: string;
  expertiseButtonText_vi: string;
  expertiseButtonLink: string;
  storyTitle_en: string;
  storyTitle_vi: string;
  storySummary_en: string;
  storySummary_vi: string;
  successImages: SuccessImageBlockStoryblok[];
  _uid: string;
  component: "benefits";
  [key: string]: any;
}

export interface ExpertiseItemBlockStoryblok {
  title_en: string;
  title_vi: string;
  detail_en: string;
  detail_vi: string;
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
  title_en: string;
  title_vi: string;
  summary_en: string;
  summary_vi: string;
  successImages: SuccessImageBlockStoryblok[];
  _uid: string;
  component: "success-stories-carousel";
}

export interface ReviewBlockStoryblok {
  name: string;
  title_en: string;
  title_vi: string;
  content_en: string;
  content_vi: string;
  rating: number;
  _uid: string;
  component: "review";
}

export interface TestimonialsBlockStoryblok {
  title_en: string;
  title_vi: string;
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