import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/mousewheel";
import { ServicesPageGetYourNeedsProps } from "@/interfaces/ServicesPage";

const ServicesPageGetYourNeeds = ({
  content,
  swiperData,
}: ServicesPageGetYourNeedsProps) => {
  return (
    <div id="services-page-get-your-needs" className="bg-F5F7FA relative">
      {/* Main Section */}
      <div className="lg:grid grid-cols-12 gap-4 lg:mt-12 md:mt-36 mt-24">
        <div className="col-span-7 relative">
          {/* Desktop Image */}
          <Image
            src={content.desktopImage}
            alt="Service Desktop Image"
            className="lg:block hidden w-full object-cover"
          />

          {/* Mobile Image */}
          <Image
            src={content.mobileImage}
            alt="Service Mobile Image"
            width={375}
            className="w-full h-auto object-cover lg:hidden block"
          />
        </div>

        {/* Floating Slider */}
        <div className="flex flex-col xl:gap-32 lg:gap-2 gap-8 my-auto lg:w-full absolute xl:top-1/2 lg:top-1/3 top-10 h-fit z-10">
          {/* Title */}
          <h1 className="absolute lg:left-[60%] left-[2%] md:text-h4 text-h5">
            {content.title}
          </h1>

          {/* Swiper Component */}
          <div className="w-[99.9vw] lg:w-[98vw]">
            <Swiper
              modules={[Mousewheel]}
              spaceBetween={20}
              loop={false}
              centeredSlides={false}
              mousewheel={false}
              className="lg:!pl-[50vw] !pl-[2vw] mt-24 max-h-[320px] w-full z-50"
              slidesPerView={1.15}
              breakpoints={{
                640: {
                  slidesPerView: 2.5,
                },
                1024: {
                  slidesPerView: 1.5,
                },
                1336: {
                  slidesPerView: 2.5,
                },
                1440: {
                  slidesPerView: 2.5,
                },
              }}
            >
              {swiperData.map((slide, index) => (
                <SwiperSlide
                  key={index}
                  className="bg-white p-6 rounded-md !xl:max-w-[326px] lg:max-w-[656px] space-y-4 !h-auto"
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-416788 text-white">
                      {index + 1}.
                    </div>
                    <h1 className="text-141414 text-h6">{slide.title}</h1>
                  </div>
                  <p className="text-body-light text-595959">{slide.content}</p>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPageGetYourNeeds;
