import MetaTags from "@/components/MetaTag";
import ContentBanner from "@/components/ContentBanner";
import HomePageBanner from "@/page-sections/HomePage/HomePageBanner";
import BenifitContainer from "@/page-sections/HomePage/BenifitContainer";
import Testimonial from "@/page-sections/HomePage/Testimonial";
import Introduction from "@/page-sections/HomePage/HomePageIntroduction";
import Parallax from "@/components/ParallaxSection";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  const testimonialContent = t("testimonialContent");

  return (
    <>
      <MetaTag />
      <Parallax>
        <HomePageBanner />
      </Parallax>
      <Introduction />
      <BenifitContainer />
      <ContentBanner />
      <Testimonial {...testimonialContent} />
    </>
  );
}

const MetaTag = () => {
  return (
    <MetaTags
      page="Homepage"
      title="Richard Property Adviser | Home Page"
      description="Welcome to Richard Property Adviser, a trusted buyer’s agent in Australia offering reliable, stress-free, and personalized home buying services."
      url={process.env.NEXT_PUBLIC_URL + "/"}
    />
  );
};
