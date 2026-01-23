import Image from "next/image";
import rightArrow from "../../public/icon/homepage/right-arrow.svg";
import leftArrow from "../../public/icon/homepage/left-arrow.svg";
import whiteRightArrow from "../../public/icon/homepage/white-right-arrow.svg"
import whiteLeftArrow from "../../public/icon/homepage/white-left-arrow.svg"


interface NavigationButtonProps {
  isBegin: boolean;
  isEnd: boolean;
  onNext: () => void;
  onPrev: () => void;
  forSuccessStory?: boolean;
}

const NavigationButton: React.FC<NavigationButtonProps> = ({
  onNext,
  onPrev,
  isBegin,
  isEnd,
  forSuccessStory,
}) => {
  return (
    <div className="flex gap-[10px]">
      <Image
        src={forSuccessStory ? whiteLeftArrow : leftArrow}
        className={`${isBegin ? "opacity-40" : "cursor-pointer"}`}
        alt="Previous"
        width={44}
        height={44}
        onClick={onPrev}
      />
      <Image
        src={forSuccessStory ? whiteRightArrow : rightArrow}
        className={`${isEnd ? "opacity-40" : "cursor-pointer"}`}
        alt="Next"
        width={44}
        height={44}
        onClick={onNext}
      />
    </div>
  );
};

export default NavigationButton;
