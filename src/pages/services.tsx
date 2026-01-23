import Banner from "@/components/Banner";
import SideNavigation from "@/components/SideNavigation";
import { useLanguage } from "@/context/LanguageContext";
import ParallaxSection from "@/components/ParallaxSection";
import MetaTags from "@/components/MetaTag";
import ContentBanner from "@/components/ContentBanner";
import ServicesPageGetYourNeeds from "@/page-sections/ServicesPage/ServicesPageGetYourNeeds";
import ServicesPageWorth from "@/page-sections/ServicesPage/ServicesPageWorth";
import ServicesPageBenefits from "@/page-sections/ServicesPage/ServicesPageBenefits";

const ServicePage = () => {
  const { t } = useLanguage();
  const {
    servicesPageNeeds,
    servicesPageWorth,
    swiperData,
    frame,
    servicesPageSubscribe,
    servicesPageBenefits,
    mobileServicesBenefits,
    desktopServicesBenefits,
    sideNavItems,
  } = t("servicesContent");

  
  return (
    <>
      <MetaTag />
      <ParallaxSection>
        <Banner title="Services" />
      </ParallaxSection>
      <div className="grid grid-cols-6 grid-rows-1">
        <div className="lg:col-span-5 col-span-6 flex flex-col">
          <ServicesPageGetYourNeeds
            content={servicesPageNeeds}
            swiperData={swiperData}
          />
          <ServicesPageWorth
            content={servicesPageWorth}
            frameData={frame}
            subscribeData={servicesPageSubscribe}
          />
          <ServicesPageBenefits
            title={servicesPageBenefits.title}
            mobileData={mobileServicesBenefits}
            desktopData={desktopServicesBenefits}
          />
        </div>
        <div className="hidden lg:block">
          <SideNavigation items={sideNavItems} />
        </div>
      </div>
      <ContentBanner />
    </>
  );
};

export default ServicePage;

const MetaTag = () => {
  return (
    <MetaTags
      page="Services"
      title="Richard Property Adviser | Services"
      description="Explore the comprehensive services offered by Richard Property Adviser, a trusted buyer’s agent in Australia. From initial consultation to property inspection and negotiation, we provide personalized and stress-free home buying services."
      url={process.env.NEXT_PUBLIC_URL + "/services"}
    />
  );
};
