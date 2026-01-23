import BusinessGuideDownload from "@/components/BusinessGuideDownload";
import { useLanguage } from "@/context/LanguageContext";

// Hehe, I'm a comment!
const QuotesSection = () => {
  const { t } = useLanguage();
  return (
    <article className="grid gap-6 h-fit lg:col-span-5 col-span-6 lg:max-w-[434px] max-w-xl">
      {/* quote content*/}
      <article className="relative grid gap-4">
        <p className="text-h1 text-D9D9D9 absolute -top-10 left-0 lg:-top-5 lg:-left-9 select-none">
          &ldquo;
        </p>
        {t("aboutUsContent").OUR_STORY_CONTENT.quotes.map((quote, index) => (
          <h6 key={index} className="text-h6">
            {quote}
          </h6>
        ))}
        <p className="text-h1 text-D9D9D9 text-right absolute -right-1 -bottom-16 md:-bottom-[61px] select-none">
          &rdquo;
        </p>
      </article>

      {/* author */}
      <p className="text-body text-right text-595959 capitalize select-none">
        &#45;{t("aboutUsContent").OUR_STORY_CONTENT.author}&#45;
      </p>
      <BusinessGuideDownload />
    </article>
  );
};

export default QuotesSection;
