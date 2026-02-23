import type { SuccessStoriesCarouselStoryblok } from "@/types/storyblok";
import { storyblokEditable, StoryblokComponent } from "@storyblok/react";
import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import NavigationButton from "@/components/NavigationButton";
import { useLanguage } from "@/context/LanguageContext";
import "swiper/css";
import "swiper/css/navigation";

interface SuccessStoriesCarouselProps {
  blok: SuccessStoriesCarouselStoryblok;
}

export default function SuccessStoriesCarousel({
  blok,
}: SuccessStoriesCarouselProps) {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const swiperRef = useRef<any>(null);
  const { language } = useLanguage();

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper) return;

    swiper.on("reachEnd", () => {
      setIsEnd(true);
    });

    swiper.on("fromEdge", () => {
      setIsEnd(false);
    });
    setIsBeginning(swiper.isBeginning);
  }, []);

  const handleSlideChange = (swiper: any) => {
    setIsBeginning(swiper.isBeginning);
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  // Get language-specific text
  const title = language === 'VI' ? blok.title_vi : blok.title_en;
  const summary = language === 'VI' ? blok.summary_vi : blok.summary_en;

  return (
    <div
      {...storyblokEditable(blok as any)}
      className="my-10 md:mt-20 md:mb-28"
    >
      <div className="xl:pr-[70px] lg:pr-[30px]">
        <h5 className="mb-4 text-h5 text-white">
          {title}
        </h5>
        <div className="flex flex-col md:flex-row">
          <p className="md:w-1/2 text-body-regular md:text-body-light text-[#8C8C8C]">
            {summary}
          </p>

          {/* Navigation Button for Desktop */}
          <div className="hidden md:flex md:w-1/2 items-end justify-end">
            <NavigationButton
              onNext={handleNext}
              onPrev={handlePrev}
              isBegin={isBeginning}
              isEnd={isEnd}
              forSuccessStory={true}
            />
          </div>
        </div>
      </div>

      {/* Swiper Section - matching original SucessStories.tsx carousel */}
      <div className="relative mt-16 lg:-ml-[26vw] lg:mr-[0vw] z-20">
        <Swiper
          modules={[Navigation]}
          slidesPerView={1.5}
          spaceBetween={32}
          breakpoints={{
            425: { slidesPerView: 1.5 },
            1024: { slidesPerView: 2.5 },
            1440: { slidesPerView: 2.5 },
            1920: { slidesPerView: 2.5 },
          }}
          className="lg:!pl-[26vw] lg:!pr-[70px]"
          onSlideChange={handleSlideChange}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {blok.successImages?.map((image) => (
            <SwiperSlide key={image._uid}>
              <StoryblokComponent blok={image} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Navigation Button for Mobile */}
      <div className="md:hidden mt-8">
        <NavigationButton
          onNext={handleNext}
          onPrev={handlePrev}
          isBegin={isBeginning}
          isEnd={isEnd}
          forSuccessStory={true}
        />
      </div>
    </div>
  );
}
