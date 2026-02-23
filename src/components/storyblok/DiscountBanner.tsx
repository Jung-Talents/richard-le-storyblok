import Image from "next/image";
import { useEffect, useState } from "react";
import AwardIcon from "public/icon/award.svg";
import { storyblokEditable } from "@storyblok/react";
import type { DiscountBannerStoryblok } from "@/types/storyblok";
import { useLanguage } from "@/context/LanguageContext";

interface DiscountBannerProps {
  blok?: DiscountBannerStoryblok;
}

export default function DiscountBanner({ blok }: DiscountBannerProps) {
  const { language } = useLanguage();

  // Default items matching original design
  const defaultItems = [
    { text_en: "We have coupon/discount 10%", text_vi: "Chúng tôi có phiếu/giảm giá 10%" },
    { text_en: "We have coupon/discount 10%", text_vi: "Chúng tôi có phiếu/giảm giá 10%" },
    { text_en: "We have coupon/discount 10%", text_vi: "Chúng tôi có phiếu/giảm giá 10%" },
    { text_en: "We have coupon/discount 10%", text_vi: "Chúng tôi có phiếu/giảm giá 10%" },
    { text_en: "We have coupon/discount 10%", text_vi: "Chúng tôi có phiếu/giảm giá 10%" },
    { text_en: "We have coupon/discount 10%", text_vi: "Chúng tôi có phiếu/giảm giá 10%" },
  ];

  // Extract items from Storyblok - handle nested block structure
  // Items come as array of objects with {text_en, text_vi, _uid, component} from Storyblok
  const itemsList = blok?.items && Array.isArray(blok.items) && blok.items.length > 0
    ? blok.items
    : defaultItems;

  // Convert items to displayable format - handle both string and object formats
  const discountItems = itemsList.map((item: any) => {
    // Item could be: string OR {text_en, text_vi, _uid, component} object
    if (typeof item === 'string') {
      return { text: item };
    }
    // For Storyblok nested block structure with bilingual fields
    const text = language === 'VI' ? (item?.text_vi || item?.text || '') : (item?.text_en || item?.text || '');
    return { text };
  }).filter(item => item.text); // Only show items with valid text
  
  const [visibleItemsCount, setVisibleItemsCount] = useState(4);

  useEffect(() => {
    const updateVisibleItemsCount = () => {
      const screenWidth = window.innerWidth;

      if (screenWidth > 1920) {
        setVisibleItemsCount(6);
      } else if (screenWidth >= 768) {
        setVisibleItemsCount(4);
      } else {
        setVisibleItemsCount(2);
      }
    };

    updateVisibleItemsCount();
    window.addEventListener("resize", updateVisibleItemsCount);

    return () => window.removeEventListener("resize", updateVisibleItemsCount);
  }, []);

  return (
    <div 
      {...(blok ? storyblokEditable(blok as any) : {})}
      className="cursor-default select-none flex gap-6 py-2 px-3 md:px-10 xl:justify-between bg-CFDCE8 overflow-hidden justify-start"
    >
      {discountItems.slice(0, visibleItemsCount).map((item, index) => (
        <div
          className="flex items-center flex-shrink-0 gap-2 min-w-fit"
          key={index}
        >
          <Image src={AwardIcon} alt="Award Icon" width={24} height={24} />
          <span className="text-body-medium">{item.text}</span>
        </div>
      ))}
    </div>
  );
}
