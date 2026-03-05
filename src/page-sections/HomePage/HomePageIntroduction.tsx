import ProfileCard from "@/components/ProfileCard";
import { useLanguage } from "@/context/LanguageContext";

const Introduction = () => {
  const { t } = useLanguage();

  return (
    <div>
      {/* Profile Card Section - Discount Banner is now in separate component */}
      <div className="lg:pt-6 lg:pb-7 pb-10 space-y-20 bg-white lg:bg-F5F7FA">
        {t("homePageIntroduction").map((content, index) => (
          <ProfileCard {...content} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Introduction;
