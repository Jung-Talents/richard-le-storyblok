import MetaTags from "@/components/MetaTag";
import Banner from "@/components/Banner";
import ParallaxSection from "@/components/ParallaxSection";
import SideNavigation from "@/components/SideNavigation";
import { useLanguage } from "@/context/LanguageContext";
import ContentBanner from "@/components/ContentBanner";
import OurStorySection from "@/page-sections/AboutUs/OurStorySection";
import MyJourneySection from "@/page-sections/AboutUs/MyJourneySection";

const AboutUsPage = () => {
  const { t } = useLanguage();
  const { SECTION_TITLE, HEADINGS } = t("aboutUsContent");
  const SectionComponents = [OurStorySection, MyJourneySection];

  return (
    <>
      <MetaTag />
      <div className="bg-F5F7FA">
        <ParallaxSection>
          <Banner title="About Me" />
        </ParallaxSection>

        {/* Main layout with content and sidebar */}
        <div className="lg:grid lg:grid-cols-12">
          {/* Main content area */}
          <div className="lg:col-span-10">
            {/* main content wrapper */}
            <div className="py-10 px-3 lg:py-12 lg:px-14">
              {SECTION_TITLE.map((title, index) => {
                // Dynamic component mapping
                const SectionComponent = SectionComponents[index];

                return (
                  <div key={index} className="mb-8 lg:mb-20 last:mb-0">
                    {/* title */}
                    <h5 className="text-h5 md:text-h4 mb-8 lg:mb-10">
                      {title}
                    </h5>
                    {/* content */}
                    <SectionComponent />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sidebar for headings - only visible on medium screens and up */}
          {/* Refactor the previous code to use the shared component with services page */}
          <div className="hidden lg:block lg:col-span-2 bg-white">
            <SideNavigation items={HEADINGS} />
          </div>
        </div>

        {/* Content banner */}
        <ContentBanner />
      </div>
    </>
  );
};

const MetaTag = () => {
  return (
    <MetaTags
      page="AboutUs"
      title="Richard Property Adviser | About Us"
      description="An introduction to Richard Le and the company. Learn about our values, our missions and Richard Le's professional journey."
      url={process.env.NEXT_PUBLIC_URL + "/about-us"}
    />
  );
};
export default AboutUsPage;
