import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ProfileCardProps } from "@/interfaces/HomePage";
import ButtonWithIcon from "./ButtonWithIcon";
import RightGrayArrow from "public/icon/right-arrow-gray.svg";
import RightBlackArrow from "public/icon/right-arrow-black.svg";

const ProfileCard: React.FC<ProfileCardProps> = ({
  title,
  content,
  textLink,
  href,
  image,
  isSwapped = false,
}) => {
  const [below1024, setBelow1024] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setBelow1024(window.innerWidth < 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Cleanup event listener on unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Define the title section
  const titleSection = (
    <h4
      className={`text-h4 text-141414 col-span-3 w-full mx-auto ${
        isSwapped ? "order-1 lg:order-1" : "lg:order-1 order-3"
      } `}
    >
      {title}
    </h4>
  );

  // Define the image section
  const imageSection = (
    <div
      className={`${
        isSwapped
          ? "col-span-5 order-3 lg:order-3 lg:col-start-9 lg:pl-[28px] w-full"
          : "col-span-5 order-2 w-full"
      } ${below1024 ? "order-1" : ""}`}
    >
      <Image
        src={image}
        alt={title}
        width={900}
        height={900}
        className={`rounded-lg shadow-lg object-cover w-full ${
          isSwapped
            ? "lg:h-[32vw] lg:w-[39vw] lg:object-[-16vw] w-full"
            : "h-full"
        }`}
      />
    </div>
  );

  // Define the text content section
  const textContentSection = (
    <div
      className={`flex flex-col gap-6 ${
        isSwapped
          ? "col-span-5 order-2 lg:order-2"
          : "col-span-4 order-3 lg:pl-[28px]"
      } ${below1024 ? "order-1" : ""}`}
    >
      <p className="text-gray-600 leading-relaxed">{content}</p>
      <ButtonWithIcon
        icon={below1024 ? RightBlackArrow : RightGrayArrow}
        textColor={below1024 ? "141414" : "8C8C8C"}
        textSize="body-medium"
        link={href}
        haveLineAnimation={true}
        alternativeIcon={RightBlackArrow}
      >
        {textLink}
      </ButtonWithIcon>
    </div>
  );

  return (
    <div className="lg:grid flex flex-col grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:py-16 lg:pr-16 xl:p-[70px] lg:p-[30px] p-3 bg-white lg:bg-F5F7FA">
      {/* Render sections based on isSwapped */}
      {titleSection}
      {imageSection}
      {textContentSection}
    </div>
  );
};

export default ProfileCard;
