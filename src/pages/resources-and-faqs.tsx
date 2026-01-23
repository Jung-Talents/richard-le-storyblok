import MetaTags from "@/components/MetaTag";
import Banner from "@/components/Banner";
import ParallaxSection from "@/components/ParallaxSection";
import ContentBanner from "@/components/ContentBanner";
import { useLanguage } from "@/context/LanguageContext";
import BlogList from "@/page-sections/Resources&FaqPage/BlogList";
import Faq from "@/page-sections/Resources&FaqPage/Faq";
import { FaqProps } from "@/interfaces/Resource&Faq";

const ResourcesAndFaqsPage = () => {
  const { t } = useLanguage();
  const blogListContent = t("blogListContent");
  const faqContent = t("faqContent");

  return (
    <>
      <MetaTag faqContent={faqContent.content} />
      <ParallaxSection>
        <Banner title="Resources & FAQs" />
      </ParallaxSection>
      <BlogList
        blogList={blogListContent.content}
        title={blogListContent.title}
      />
      <Faq faqs={faqContent.content} title={faqContent.title} />
      <ContentBanner />
    </>
  );
};

const MetaTag = ({ faqContent }: { faqContent: FaqProps[] }) => {
  return (
    <MetaTags
      page="ResourcesFAQ"
      title="Richard Property Adviser | Resources & FAQ"
      description="Additional resources and Frequently Asked Questions about buyer's agent and home buying."
      url={process.env.NEXT_PUBLIC_URL + "/resources-and-faqs"}
      faqs={faqContent}
    />
  );
};

export default ResourcesAndFaqsPage;
