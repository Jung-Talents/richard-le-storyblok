import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";
import MyJourneyCard from "./MyJorneyCard";
import { Autoplay } from "swiper/modules";

const MyJourneySection = () => {
  const { t } = useLanguage();
  const { MY_JOURNEY_CONTENT } = t("aboutUsContent");

  // Track the "revealed" state of each card
  const [revealedStates, setRevealedStates] = useState<boolean[]>(
    MY_JOURNEY_CONTENT.map((_, index) => index === 0)
  );

  const handleSlideChange = (swiper: any) => {
    const activeIndex = swiper.activeIndex;

    // Update revealed state for the active card
    setRevealedStates((prevStates) =>
      prevStates.map((state, index) => (index === activeIndex ? true : state))
    );
  };

  return (
    <div
      id="my-journey"
      className="relative w-[calc(100%+12px)] lg:-left-[56px] lg:w-[calc(100%+56px*2)]"
    >
      <hr className="w-full h-px bg-BFBFBF top-[13.4px] absolute border-0"></hr>

      <Swiper
        spaceBetween={0}
        slidesPerView="auto"
        autoplay={{ delay: 2000, disableOnInteraction: true }}
        //Make it smoother when next slide is shown
        speed={1000}
        modules={[Autoplay]}
        className="md:!-ml-[75vw] lg:!-ml-[63vw] mbl:!-ml-[53.167vw] !-ml-[40.167vw]"
        breakpoints={{
          0: {
            centeredSlides: true,
            slidesPerView: "auto",
          },
          768: {
            centeredSlides: true,
            slidesPerView: "auto",
          },
        }}
        onSlideChange={handleSlideChange}
      >
        {MY_JOURNEY_CONTENT.map((content, index) => (
          <SwiperSlide key={index} className="!w-fit">
            <MyJourneyCard {...content} isRevealed={revealedStates[index]} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default MyJourneySection;
