import "swiper/css";
import "swiper/css/navigation";
import BenefitInfoCard from "@/components/BenefitInfoCard";
import AgentExpertise from "./AgentExpertise";
import SuccessStories from "./SucessStories";
import { useLanguage } from "@/context/LanguageContext";

const BenefitContainer = () => {
  const { t } = useLanguage();

  return (
    <div className="relative md:grid grid-cols-1 lg:grid-cols-12 lg:gap-0 gap-4 lg:px-0 px-[10px] xl:pt-[150px] md:pt-[90px] pt-20 pb-[100px] bg-[#1F1F1F]">
      {/* Left Section */}
      <div className="col-span-3 relative z-10 xl:pl-[70px] lg:pl-[30px]">
        <h4 className="text-h5 lg:text-h4 text-white max-w-[190px]">
          {t("benefitContainer").title}
        </h4>
      </div>

      {/* Right Section */}
      <div className="relative lg:col-span-9 lg:pr-0 xl:pr-0 space-y-20">
        <BenefitInfoCard />
        <AgentExpertise />
        <SuccessStories />
      </div>
    </div>
  );
};

export default BenefitContainer;
