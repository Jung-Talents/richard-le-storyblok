import type { BenefitsBlockStoryblok } from "@/types/storyblok";
import { storyblokEditable, StoryblokComponent } from "@storyblok/react";
import ButtonWithIcon from "@/components/ButtonWithIcon";
import RightArrowGray from "public/icon/right-arrow-gray.svg";
import RightArrow from "public/icon/right-arrow.svg";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useLanguage } from "@/context/LanguageContext";

// Dynamically import SuccessStoriesCarousel to match original design
const SuccessStoriesCarousel = dynamic(
  () => import("./SuccessStoriesCarousel"),
  { ssr: false }
);

interface BenefitsBlockProps {
  blok: BenefitsBlockStoryblok;
}

export default function BenefitsBlock({ blok }: BenefitsBlockProps) {
  const [isLaptop, setIsLaptop] = useState<boolean>(false);
  const { language } = useLanguage();

  // Get language-specific text
  const title = language === 'VI' ? blok.title_vi : blok.title_en;
  const summary = language === 'VI' ? blok.summary_vi : blok.summary_en;
  const expertiseTitle = language === 'VI' ? blok.expertiseTitle_vi : blok.expertiseTitle_en;
  const expertiseSummary = language === 'VI' ? blok.expertiseSummary_vi : blok.expertiseSummary_en;
  const expertiseButtonText = language === 'VI' ? blok.expertiseButtonText_vi : blok.expertiseButtonText_en;
  const storyTitle = language === 'VI' ? blok.storyTitle_vi : blok.storyTitle_en;
  const storySummary = language === 'VI' ? blok.storySummary_vi : blok.storySummary_en;

  useEffect(() => {
    const handleScreenSize = () => {
      if (window.outerWidth > 1024) {
        setIsLaptop(true);
      } else {
        setIsLaptop(false);
      }
    };

    handleScreenSize();
    window.addEventListener("resize", handleScreenSize);
    return () => {
      window.removeEventListener("resize", handleScreenSize);
    };
  }, []);

  return (
    <div
      {...storyblokEditable(blok as any)}
      className="relative md:grid grid-cols-1 lg:grid-cols-12 lg:gap-0 gap-4 lg:px-0 px-[10px] xl:pt-[150px] md:pt-[90px] pt-20 pb-[100px] bg-[#1F1F1F]"
    >
      {/* Left Section - Title */}
      <div className="col-span-3 relative z-10 xl:pl-[70px] lg:pl-[30px]">
        <h4 className="text-h5 lg:text-h4 text-white max-w-[190px]">
          {title}
        </h4>
      </div>

      {/* Right Section - All three subsections */}
      <div className="relative lg:col-span-9 lg:pr-0 xl:pr-0 space-y-20">
        {/* Subsection 1: Benefit Items */}
        <div>
          <p className="mb-10 md:mb-20 lg:max-w-[80%] xl:max-w-[60%] text-body lg:text-h5 text-[#8C8C8C] lg:text-[#F5F7FA]">
            {summary}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-8">
            {blok.benefitItems?.map((item) => (
              <StoryblokComponent blok={item} key={item._uid} />
            ))}
          </div>
        </div>

        {/* Subsection 2: Expertise Items */}
        <div className="space-y-4 xl:pr-[70px] lg:pr-[30px]">
          <h5 className="text-h5 text-F5F7FA">{expertiseTitle}</h5>
          <div className="flex flex-col md:flex-row">
            <p className="md:w-1/2 text-body-regular md:text-body-light text-8C8C8C">
              {expertiseSummary}
            </p>
            {/* OUR SERVICES Button - matching original design */}
            <div className="md:w-1/2 flex md:justify-end my-10 md:my-0">
              {expertiseButtonText && blok.expertiseButtonLink && (
                isLaptop ? (
                  <ButtonWithIcon
                    icon={RightArrowGray}
                    textColor="8C8C8C"
                    textSize="body-medium"
                    link={blok.expertiseButtonLink}
                    haveLineAnimation={true}
                    isLineWhite={true}
                  >
                    {expertiseButtonText}
                  </ButtonWithIcon>
                ) : (
                  <ButtonWithIcon
                    icon={RightArrow}
                    textColor="white"
                    textSize="body-medium"
                    link={blok.expertiseButtonLink}
                    haveLineAnimation={true}
                    isLineWhite={true}
                  >
                    {expertiseButtonText}
                  </ButtonWithIcon>
                )
              )}
            </div>
          </div>
          {/* Expertise Items Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-2 gap-y-2">
            {blok.expertiseItems?.map((item) => (
              <StoryblokComponent blok={item} key={item._uid} />
            ))}
          </div>
        </div>

        {/* Subsection 3: Success Stories - Using Carousel Component */}
        {blok.successImages && blok.successImages.length > 0 && (
          <SuccessStoriesCarousel
            blok={{
              title_en: blok.storyTitle_en,
              title_vi: blok.storyTitle_vi,
              summary_en: blok.storySummary_en,
              summary_vi: blok.storySummary_vi,
              successImages: blok.successImages,
              _uid: `carousel-${blok._uid}`,
              component: "success-stories-carousel",
            } as any}
          />
        )}
      </div>
    </div>
  );
}