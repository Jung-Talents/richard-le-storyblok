import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

const BenefitInfoCard = () => {
  const { t } = useLanguage();

  return (
    <div className="xl:pr-[70px] lg:pr-[30px]">
      {/* Benefit Info */}
      <p className="mb-10 md:mb-20 lg:max-w-[80%] xl:max-w-[60%] text-body lg:text-h5 text-[#8C8C8C] lg:text-[#F5F7FA]">
        {t("benefitContainer").summary}
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-8 bg-1F1F1F">
        {t("benefitInfo").map((data, index) => (
          //hidden the last benefit info on the mobile screen
          <div
            className={`flex flex-col text-[#F5F7FA] ${
              index === t("benefitInfo").length - 1 ? "hidden md:block" : ""
            }`}
            key={index}
          >
            <div className="flex flex-col min-h-[162px] lg:min-h-[122px] mb-4">
              <Image
                className="w-10 h-10"
                src={data.icon}
                alt={data.iconName}
              />
              <p className="pt-4 text-body text-left">{data.text}</p>
            </div>
            <div className="border-b-[1px] border-595959">
              <p className="pb-2 text-595959 text-subtext">{data.number}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BenefitInfoCard;
