import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import QuotesSection from "./QuotesSection";

const OurStorySection = () => {
  const { t } = useLanguage();
  const { OUR_STORY_CONTENT } = t("aboutUsContent");

  return (
    <div id="our-story" className="grid gap-8 md:gap-10">
      {/* banner image */}
      <div>
        <Image
          src={OUR_STORY_CONTENT.bannerImage}
          width={650}
          height={800}
          alt="Professional buyer's agent dedicated to guiding clients to the best property deals."
          className="w-full h-auto max-h-[571px] object-cover"
          priority={true}
        />
      </div>

      {/* quotes & description & values & missions */}
      <div className="grid gap-8 lg:gap-14 lg:grid-cols-11">
        {/* quotes */}
        <QuotesSection />

        {/* description & values & missions */}
        <div className="text-595959 grid gap-10 col-span-6">
          <article className="hidden text-body md:block">
            <p className="">{OUR_STORY_CONTENT.description}</p>
          </article>

          {/* hr */}
          <hr className="w-full border border-D9D9D9"></hr>

          {/* values & missions */}
          <div className="grid gap-4 md:gap-10 md:grid-cols-2">
            {/* values */}
            <article className="grid gap-4 h-fit">
              <h6 className="text-h6 text-black">Our values</h6>
              <p className="text-body-light md:text-body">
                {OUR_STORY_CONTENT.valueContent}
              </p>
            </article>

            {/* missions */}
            <article className="grid gap-4 h-fit">
              <h6 className="text-h6 text-black">Our missions</h6>
              <p className="text-body-light md:text-body">
                {OUR_STORY_CONTENT.missionContent}
              </p>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurStorySection;
