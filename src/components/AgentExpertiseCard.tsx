import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

const AgentExpertiseCard = () => {
  const { t } = useLanguage();
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-x-2 gap-y-2">
      {t("inclusiveServices").map((data, index) => (
        <div
          className="relative flex flex-col min-h-[260px] bg-252525 select-none"
          key={index}
        >
          <Image src={data.image} alt={data.title} />
          <div className="absolute bottom-8 px-3">
            <p className="text-h6 text-white mb-2">{data.title}</p>
            <p className="text-body text-BFBFBF">{data.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AgentExpertiseCard;
