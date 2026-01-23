import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { ReviewCard } from "@/components/ReviewCard";
import ReviewOnGoogleButton from "@/components/ReviewOnGoogleButton";
import NavigationButton from "@/components/NavigationButton";
import { TestimonialContent } from "@/types/translations";

export interface TestimonialProps extends TestimonialContent {}

const Testimonial = ({ title, reviews }: TestimonialProps) => {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [isLaptop, setIsLaptop] = useState<boolean>(false);
  const swiperRef = useRef<any>(null);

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
      if (window.innerWidth >= 1024) {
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
    <div className="flex flex-col xl:px-[10px] md:pl-[30px] pl-[10px]  pt-[80px] pb-[110px] bg-F5F7FA">
      <div className="lg:flex lg:justify-between">
        <h5 className="text-h5 text-1F1F1F mb-4 lg:max-w-48 xl:ml-[70px]">
          {title}
        </h5>
        <div className="flex flex-col lg:w-[75%] gap-4">
          <div className="mb-4">
            <NavigationButton
              onNext={handleNext}
              onPrev={handlePrev}
              isBegin={isBeginning}
              isEnd={isEnd}
            />
          </div>
          <div className="mb-8">
            <ReviewOnGoogleButton />
          </div>
        </div>
      </div>
      <div className="relative">
        <Swiper
          modules={[Navigation]}
          slidesPerView={"auto"}
          centeredSlides={isLaptop}
          spaceBetween={40}
          onSlideChange={handleSlideChange}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          className="lg:w-full relative pr-52"
          style={
            isLaptop
              ? {
                  right: "calc(50% - 270px)",
                  width: "calc(150% - 270px)",
                }
              : {}
          }
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={index} className="!w-[270px]">
              <ReviewCard review={review} key={index} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Testimonial;
