import type { TestimonialsBlockStoryblok, ReviewBlockStoryblok } from "@/types/storyblok";
import { storyblokEditable, renderRichText } from "@storyblok/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ReviewCard } from "@/components/ReviewCard";
import { Review } from "@/interfaces/testimonial";
import NavigationButton from "@/components/NavigationButton";
import ReviewOnGoogleButton from "@/components/ReviewOnGoogleButton";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import "swiper/css";
import "swiper/css/navigation";

// Helper function to extract text content from Storyblok rich text
function extractTextFromRichText(node: any): string {
  if (typeof node === 'string') {
    return node;
  }
  if (node.text) {
    return node.text;
  }
  if (Array.isArray(node)) {
    return node.map(extractTextFromRichText).join('');
  }
  if (node.children && Array.isArray(node.children)) {
    return node.children.map(extractTextFromRichText).join('');
  }
  return '';
}

interface TestimonialBlockProps {
  blok: TestimonialsBlockStoryblok;
}

export default function TestimonialBlock({ blok }: TestimonialBlockProps) {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [isLaptop, setIsLaptop] = useState<boolean>(false);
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

  // Get language-specific title
  const title = language === 'VI' ? blok.title_vi : blok.title_en;

  // Convert Storyblok reviews to Review format
  const reviews = blok.reviews.map((review: ReviewBlockStoryblok) => {
    // Get language-specific content
    const contentRaw = language === 'VI' ? review.content_vi : review.content_en;
    const reviewTitle = language === 'VI' ? review.title_vi : review.title_en;

    // Convert rich text content to plain text by rendering and extracting text
    const renderedContent = typeof contentRaw === 'string' 
      ? contentRaw 
      : renderRichText(contentRaw) as any;
    
    // If it's an object with children, extract text content
    let contentText = '';
    if (typeof renderedContent === 'string') {
      contentText = renderedContent;
    } else if (renderedContent?.children) {
      // Extract text from rendered structure
      contentText = extractTextFromRichText(renderedContent);
    } else {
      contentText = String(contentRaw || '');
    }

    return {
      title: reviewTitle,
      content: contentText,
      rating: review.rating,
      userName: review.name,
    } as Review;
  });

  return (
    <div
      {...storyblokEditable(blok as any)}
      className="flex flex-col xl:px-[10px] md:pl-[30px] pl-[10px] pt-[80px] pb-[110px] bg-F5F7FA"
    >
      {/* Header with title and controls */}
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

      {/* Testimonials Carousel - matching original design */}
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
              <ReviewCard review={review} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}