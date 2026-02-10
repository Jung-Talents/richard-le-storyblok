import type { HomepageStoryblok } from '@/types/storyblok';
import { storyblokEditable, StoryblokComponent } from '@storyblok/react';
import dynamic from 'next/dynamic';
import DiscountBanner from '@/components/storyblok/DiscountBanner';

// Dynamically import ParallaxSection to avoid SSR issues
const ParallaxSection = dynamic(() => import('@/components/ParallaxSection'), {
  ssr: false,
  loading: () => <div className="min-h-screen" />
});

interface HomepagePageProps {
  blok: HomepageStoryblok;
}

export default function HomepagePage({ blok }: HomepagePageProps) {
  return (
    <main {...storyblokEditable(blok as any)}>
      {/* Section 1: Banner with Parallax Effect */}
      {blok.banner?.[0] && (
        <ParallaxSection>
          <StoryblokComponent blok={blok.banner[0]} />
        </ParallaxSection>
      )}

      {/* Section 2: Discount Banner */}
      {blok.discountBanner && blok.discountBanner.length > 0 && (
        <section className="bg-white">
          {/* Check if discountBanner[0] is a discount-banner component or discount-item components */}
          {blok.discountBanner[0]?.component === "discount-banner" ? (
            // Case 1: Nested structure - discount-banner component with items inside
            <StoryblokComponent blok={blok.discountBanner[0]} />
          ) : (
            // Case 2: Flat structure - discount-items at homepage level, wrap them
            <DiscountBanner blok={{
              component: "discount-banner",
              _uid: "homepage-discount-banner",
              items: blok.discountBanner as any
            }} />
          )}
        </section>
      )}

      {/* Section 3: Introduction */}
      {blok.introduction?.[0] && (
        <section className="bg-white">
          <StoryblokComponent blok={blok.introduction[0]} />
        </section>
      )}

      {/* Section 4: Our Story */}
      {blok.ourStory?.[0] && (
        <section className="bg-white">
          <StoryblokComponent blok={blok.ourStory[0]} />
        </section>
      )}

      {/* Section 5: Benefits (3 subsections with dark background) */}
      {blok.benefits?.[0] && <StoryblokComponent blok={blok.benefits[0]} />}

      {/* Section 6: Content Banner (between Success Stories and Testimonials) */}
      {blok.contentBanner?.[0] && (
        <StoryblokComponent blok={blok.contentBanner[0]} />
      )}

      {/* Section 7: Testimonials Carousel */}
      {blok.testimonials?.[0] && (
        <StoryblokComponent blok={blok.testimonials[0]} />
      )}

      {/* Section 8: Contact Banner Card */}
      {blok.contactBanner?.[0] && (
        <StoryblokComponent blok={blok.contactBanner[0]} />
      )}
    </main>
  );
}