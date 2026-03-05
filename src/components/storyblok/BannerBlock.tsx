import type { BannerBlockStoryblok } from '@/types/storyblok';
import { storyblokEditable } from '@storyblok/react';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';

interface BannerBlockProps {
  blok: BannerBlockStoryblok;
}

export default function BannerBlock({ blok }: BannerBlockProps) {
  const [isMobile, setIsMobile] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Get language-specific text
  const largeText = language === 'VI' ? blok.largeText_vi : blok.largeText_en;
  const shortText = language === 'VI' ? blok.shortText_vi : blok.shortText_en;

  // Handle both string and object image formats from Storyblok
  const backgroundImageUrl = blok.backgroundImage
    ? typeof blok.backgroundImage === 'string'
      ? blok.backgroundImage
      : (blok.backgroundImage as any).filename
    : undefined;

  return (
    <div
      {...storyblokEditable(blok as any)}
      className="relative w-auto md:h-[100vh] h-[50vh] bg-gray-800"
    >
      {/* Background Image with brightness filter - matching original design */}
      {backgroundImageUrl ? (
        <div
          className="absolute inset-0 filter brightness-75 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${backgroundImageUrl})`,
          }}
        ></div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-900"></div>
      )}

      {/* Content and Overlay - positioned at bottom like original */}
      <div className="absolute inset-0 z-10 flex h-full items-end md:p-14 p-3">
        <h1 className="md:text-h1 text-h3 text-white max-w-[65%] md:max-w-[75%] xl:max-w-[60%]">
          {isMobile ? shortText : largeText}
        </h1>
      </div>
    </div>
  );
}