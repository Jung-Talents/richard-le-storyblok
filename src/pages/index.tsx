import type { NextPage, GetStaticProps } from "next";
import { useStoryblok, StoryblokComponent } from "@storyblok/react";
import { getStoryblokApi } from "@/lib/storyblok";
import type { HomepageStory } from "@/types/storyblok";
import MetaTags from "@/components/MetaTag";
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
      <MetaTags
        page="Homepage"
        title="Richard Le Property Adviser - Most Trusted Buyer's Agent"
        description="Professional buyer's agent services in Australia. Expert property advice and negotiation."
        url={`${process.env.NEXT_PUBLIC_URL || ""}/`}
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
    console.log("=== STORYBLOK FETCH DEBUG ===");
    console.log("Story slug requested:", storySlug);
    console.log("Preview mode:", preview);
    console.log("Story exists:", !!data?.story);
    console.log("Story name:", data?.story?.name);
    console.log("Story slug:", data?.story?.slug);
    
    if (data?.story?.content) {
      console.log("Story component:", data.story.content.component);
      console.log("Available fields:", Object.keys(data.story.content));
      console.log("Banner:", data.story.content.banner ? `✓ exists (${Array.isArray(data.story.content.banner) ? data.story.content.banner.length + " items" : "not array"})` : "✗ missing");
      if (data.story.content.banner?.[0]) {
        console.log("  Banner[0] data:", JSON.stringify(data.story.content.banner[0], null, 2));
      }
      console.log("DiscountBanner:", data.story.content.discountBanner ? `✓ exists (${Array.isArray(data.story.content.discountBanner) ? data.story.content.discountBanner.length + " items" : "not array"})` : "✗ missing");
      console.log("Introduction:", data.story.content.introduction ? `✓ exists (${Array.isArray(data.story.content.introduction) ? data.story.content.introduction.length + " items" : "not array"})` : "✗ missing");
      console.log("OurStory:", data.story.content.ourStory ? `✓ exists (${Array.isArray(data.story.content.ourStory) ? data.story.content.ourStory.length + " items" : "not array"})` : "✗ missing");
      console.log("Benefits:", data.story.content.benefits ? `✓ exists (${Array.isArray(data.story.content.benefits) ? data.story.content.benefits.length + " items" : "not array"})` : "✗ missing");
      console.log("ContentBanner:", data.story.content.contentBanner ? `✓ exists (${Array.isArray(data.story.content.contentBanner) ? data.story.content.contentBanner.length + " items" : "not array"})` : "✗ missing");
      console.log("Testimonials:", data.story.content.testimonials ? `✓ exists (${Array.isArray(data.story.content.testimonials) ? data.story.content.testimonials.length + " items" : "not array"})` : "✗ missing");
    } else {
      console.log("⚠️ No story content returned - API might have returned null/empty");
      console.log("Full response:", JSON.stringify(data, null, 2));
    }
    console.log("================================");
    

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
      revalidate: 60,
    };
  }
};

export default Home;