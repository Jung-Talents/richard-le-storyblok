import type { GetStaticProps, NextPage } from "next";
import { useStoryblok, StoryblokComponent } from "@storyblok/react";
import { getStoryblokApi } from "@/lib/storyblok";
import type { HomepageStory } from "@/types/storyblok";
import MetaTag from "@/components/MetaTag";
import Navbar from "@/components/Navbar";

interface HomeProps {
  story: HomepageStory | null;
  preview: boolean;
}

const Home: NextPage<HomeProps> = ({ story: initialStory, preview }) => {
  // Use the Storyblok Bridge to listen for real-time updates from the Visual Editor
  // Pass the slug to useStoryblok so it can fetch and listen for Bridge updates
  const story = useStoryblok(
    initialStory?.slug || "home",
    {
      version: "draft",
      resolve_relations: [],
    }
  );

  if (!story?.content) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Content not found</h1>
          <p className="text-gray-600">
            Please check your Storyblok configuration.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <MetaTag
        page="Homepage"
        title="Richard Le Property Adviser - Most Trusted Buyer's Agent"
        description="Professional buyer's agent services in Australia. Expert property advice and negotiation."
        url={`${process.env.NEXT_PUBLIC_URL || ""}/home`}
      />
      {preview && (
        <div className="bg-blue-500 text-white text-center py-2">
          <p>Preview Mode Active - Live changes from Visual Editor</p>
        </div>
      )}
      <Navbar />
      <StoryblokComponent blok={story.content} />
    </>
  );
};

export const getStaticProps: GetStaticProps<HomeProps> = async ({
  preview = false,
  locale = "en",
}) => {
  try {
    const storyblokApi = getStoryblokApi();

    // Determine story slug based on language
    const storySlug = locale === "vi" ? "home-vi" : "home";

    const { data } = await storyblokApi.get(`cdn/stories/${storySlug}`, {
      version: preview ? "draft" : "published",
      resolve_links: "url",
      resolve_relations: [],
      language: locale,
    });

    // DEBUG: Log the actual Storyblok data structure
    console.log("\n=== HOME PAGE STORYBLOK FETCH DEBUG ===");
    console.log("API Call Details:");
    console.log("  Preview mode:", preview);
    console.log("  Version requested:", preview ? "draft" : "published");
    console.log("  URL: /cdn/stories/" + storySlug);
    console.log("  Story exists:", !!data?.story);
    console.log("  Story ID:", data?.story?.id);
    console.log("  Story updated_at:", data?.story?.updated_at);
    
    if (data?.story?.content?.banner?.[0]) {
      const bannerData = data.story.content.banner[0];
      console.log("\nBanner Block Received:");
      console.log("  Component:", bannerData.component);
      console.log("  _uid:", bannerData._uid);
      console.log("  largeText:", bannerData.largeText);
      console.log("  shortText:", bannerData.shortText);
      console.log("  title:", bannerData.title);
      console.log("  backgroundImage URL:", bannerData.backgroundImage?.filename?.substring(0, 50) + "...");
      console.log("\nFull Banner Object:", JSON.stringify(bannerData, null, 2));
    } else {
      console.log("WARNING: Banner[0] not found!");
      console.log("Available fields:", Object.keys(data?.story?.content || {}));
    }
    console.log("====================================\n");

    return {
      props: {
        story: data?.story || null,
        preview,
      },
      revalidate: preview ? 1 : 3600, // ISR: revalidate every hour
    };
  } catch (error) {
    console.error(`❌ Storyblok API Error for locale ${locale}:`, error);
    if (error instanceof Error) {
      console.error("Error message:", error.message);
    }

    return {
      props: {
        story: null,
        preview,
      },
      revalidate: 60, // Try again after 1 minute
    };
  }
};

export default Home;