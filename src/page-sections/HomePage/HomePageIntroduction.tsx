import ProfileCard from "@/components/ProfileCard";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";
import AwardIcon from "public/icon/award.svg";
import { useEffect, useState } from "react";

const Introduction = () => {
  const { t } = useLanguage();

  const discountItems = [
    { text: "We have coupon/discount 10%" },
    { text: "We have coupon/discount 10%" },
    { text: "We have coupon/discount 10%" },
    { text: "We have coupon/discount 10%" },
    { text: "We have coupon/discount 10%" },
    { text: "We have coupon/discount 10%" },
  ];

  const [visibleItemsCount, setVisibleItemsCount] = useState(4); // Default count

  useEffect(() => {
    const updateVisibleItemsCount = () => {
      const screenWidth = window.innerWidth;

      if (screenWidth > 1920) {
        setVisibleItemsCount(6); // Show all items for large screens
      } else if (screenWidth >= 768) {
        setVisibleItemsCount(4); // Medium screens
      } else {
        setVisibleItemsCount(2); // Small screens
      }
    };

    updateVisibleItemsCount(); // Run on mount
    window.addEventListener("resize", updateVisibleItemsCount); // Adjust on resize

    return () => window.removeEventListener("resize", updateVisibleItemsCount);
  }, []);

  return (
    <div>
      {/* Discount Section */}
      <div className="cursor-default select-none flex gap-6 py-2 px-3 md:px-10 xl:justify-between bg-CFDCE8 overflow-hidden justify-start">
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

      {/* Profile Card Section */}
      <div className="lg:pt-6 lg:pb-7 pb-10 space-y-20 bg-white lg:bg-F5F7FA">
        {t("homePageIntroduction").map((content, index) => (
          <ProfileCard {...content} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Introduction;
