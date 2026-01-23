import { successStoryImages } from "@/constants/home/expertise-images";
import { useEffect, useRef, useState } from "react";
import NavigationButton from "@/components/NavigationButton";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

const SuccessStories = () => {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const swiperRef = useRef<any>(null);
  const [isLaptop, setIsLaptop] = useState<boolean>(false);
  const { t } = useLanguage();
  useEffect(() => {
    const swiper = swiperRef.current;
    swiper.on("reachEnd", () => {
      setIsEnd(true);
    });

    swiper.on("fromEdge", () => {
      setIsEnd(false);
    });
    setIsBeginning(swiper.isBeginning);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.outerWidth > 1024) {
        setIsLaptop(true);
      } else {
        setIsLaptop(false);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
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

  return (
    <div className="my-10 md:mt-20 md:mb-28 ">
      <div className="xl:pr-[70px] lg:pr-[30px]">
        <h5 className="mb-4 text-h5 text-white">
          {t("benefitContainer").storyTitle}
        </h5>
        <div className="flex flex-col md:flex-row">
          <p className="md:w-1/2 text-body-regular md:text-body-light text-[#8C8C8C]">
            {t("benefitContainer").storySummary}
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

      {/* Swiper Section */}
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
          className="lg:!pl-[26vw] lg:!pr-[70px] "
          onSlideChange={handleSlideChange}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {successStoryImages.map((image, index) => (
            <SwiperSlide key={index}>
              <Image
                src={image}
                alt={`success story ${index + 1}`}
                className="object-cover rounded-md w-full h-auto"
              />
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
};

export default SuccessStories;
