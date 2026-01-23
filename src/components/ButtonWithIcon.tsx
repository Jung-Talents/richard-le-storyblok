import React, { useState } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface ButtonWithIconProps {
  link: string;
  icon: StaticImageData | null;
  alternativeIcon?: StaticImageData;
  children: string;
  textColor: string;
  textSize: string;
  haveLineAnimation: boolean;
  isLineWhite?: boolean;
  haveGap?: boolean;
}

const ButtonWithIcon: React.FC<ButtonWithIconProps> = ({
  link,
  icon,
  alternativeIcon,
  children,
  textColor,
  textSize,
  haveLineAnimation,
  isLineWhite = false,
  haveGap = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const textHoverClass = haveLineAnimation
    ? isLineWhite
      ? "hover:opacity-50"
      : "hover:text-black"
    : "hover:opacity-50";

  const lineColorClass = isLineWhite ? "bg-white" : "bg-black";

  return (
    <Link
      href={link}
      className={`group relative flex ${
        haveGap ? "w-full" : "w-fit"
      } items-center bg-transparent text-${textSize} text-${textColor} ${textHoverClass} focus:outline-none`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className="relative flex items-center justify-between w-full">
        <span className="mr-2">{children}</span>
        {isHovered && alternativeIcon ? (
          <Image src={alternativeIcon} alt="icon" width={20} height={20} />
        ) : (
          icon && <Image src={icon} alt="icon" width={20} height={20} />
        )}

        {haveLineAnimation && (
          <span
            className={`absolute -bottom-3 left-0 w-full h-[1px] lg:w-0 ${lineColorClass} transition-all duration-500 ease-in-out lg:group-hover:w-full`}
          />
        )}
      </span>
    </Link>
  );
};

export default ButtonWithIcon;
