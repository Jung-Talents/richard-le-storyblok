import type { NextPage, GetStaticProps } from "next";
import { useStoryblok, StoryblokComponent } from "@storyblok/react";
import type { ISbStoryData } from "@storyblok/react";
import { getStoryblokApi } from "@/lib/storyblok";
import type { HomepageStory } from "@/types/storyblok";
import MetaTags from "@/components/MetaTag";
import Navbar from "@/components/Navbar";
import { useLanguage } from "@/context/LanguageContext";
import { useEffect, useState } from "react";

interface HomeProps {
  story: HomepageStory | null;
  preview: boolean;
}

const Home: NextPage<HomeProps> = ({ story, preview }) => {
  const { language } = useLanguage();
  const [currentStory, setCurrentStory] = useState<ISbStoryData | null>(null);

  // Use the Storyblok Bridge to listen for real-time updates
  // All blocks now handle language internally via useLanguage hook
  const sbStory = useStoryblok(
    story?.slug || "home",
    {
      version: "draft",
      resolve_relations: [],
    }
  );

  // Update current story when sbStory changes (real-time updates from Bridge)
  useEffect(() => {
    setCurrentStory(sbStory);

    console.log(`[Homepage Language Switch] Rendering ${language} version`);
    console.log("  Selected story slug:", sbStory?.slug);
    console.log("  Selected content exists:", !!sbStory?.content);
  }, [language, sbStory]);

  if (!currentStory?.content) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Content not found</h1>
          <p className="text-gray-600">
            Please check your Storyblok configuration.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Debug: Language={language}, StorySlug={currentStory?.slug}
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <MetaTags
        page="Homepage"
        title="Richard Le Property Adviser - Most Trusted Buyer's Agent"
        description="Professional buyer's agent services in Australia. Expert property advice and negotiation."
        url={`${process.env.NEXT_PUBLIC_URL || ""}/`}
      />
      {preview && (
        <div className="bg-blue-500 text-white text-center py-2">
          <p>
            Preview Mode Active - Live changes from Visual Editor ({language})
          </p>
        </div>
      )}
      <Navbar />
      <StoryblokComponent blok={currentStory.content} />
    </>
  );
};

export const getStaticProps: GetStaticProps<HomeProps> = async ({
  preview = false,
}) => {
  try {
    const storyblokApi = getStoryblokApi();

    // Fetch single "home" story with bilingual fields
    const res = await storyblokApi.get("cdn/stories/home", {
      version: preview ? "draft" : "published",
      resolve_links: "url",
    });

    console.log("[Homepage Build]");
    console.log("  Story:", res.data?.story ? "✓" : "✗");

    return {
      props: {
        story: res.data?.story || null,
        preview,
      },
      revalidate: preview ? 1 : 3600,
    };
  } catch (error) {
    console.error("❌ Storyblok API Error:", error);

    return {
      props: {
        story: null,
        preview,
      },
      revalidate: 60,
    };
  }
};

export default Home;