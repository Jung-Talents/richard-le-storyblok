import AgentExpertiseCard from "@/components/AgentExpertiseCard";
import ButtonWithIcon from "@/components/ButtonWithIcon";
import { useLanguage } from "@/context/LanguageContext";
import RightArrowGray from "public/icon/right-arrow-gray.svg";
import RightArrow from "public/icon/right-arrow.svg";
import { useEffect, useState } from "react";

const AgentExpertise = () => {
  const [isLaptop, setIsLaptop] = useState<boolean>(false);
  const { t } = useLanguage();
  useEffect(() => {
    const handleScreenSize = () => {
      if (window.outerWidth > 1024) {
        setIsLaptop(true);
      } else {
        setIsLaptop(false);
      }
    };

    window.addEventListener("resize", handleScreenSize);
    return () => {
      window.removeEventListener("resize", handleScreenSize);
    };
  }, []);

  return (
    <div className="space-y-4 xl:pr-[70px] lg:pr-[30px]">
      <h5 className="text-h5 text-F5F7FA">
        {t("benefitContainer").expertiseTitle}
      </h5>
      <div className="flex flex-col md:flex-row">
        <p className="md:w-1/2 text-body-regular md:text-body-light text-8C8C8C">
          {t("benefitContainer").expertiseSummary}
        </p>
        <div className="md:w-1/2 flex md:justify-end my-10 md:my-0">
          {isLaptop ? (
            <ButtonWithIcon
              icon={RightArrowGray}
              textColor="8C8C8C"
              textSize="body-medium"
              link="/services"
              haveLineAnimation={true}
              isLineWhite={true}
            >
              OUR SERVICES
            </ButtonWithIcon>
          ) : (
            <ButtonWithIcon
              icon={RightArrow}
              textColor="white"
              textSize="body-medium"
              link="/services"
              haveLineAnimation={true}
              isLineWhite={true}
            >
              OUR SERVICES
            </ButtonWithIcon>
          )}
        </div>
      </div>
      <AgentExpertiseCard />
    </div>
  );
};

export default AgentExpertise;
