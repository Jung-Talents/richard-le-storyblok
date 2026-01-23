import Link from "next/link";
import Layout from "./BlogLayout";
import MetaTags from "@/components/MetaTag";

const BlogPage = () => {
  return (
    <>
      <MetaTag />

      <Layout>
        <h1 className="text-h3 text-center text-gray-800 font-bold mb-4">
          Navigate the Property Market: Expert Buyer Agent Services
        </h1>
        <div className="bg-gray-100 p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
          <h3 className="text-left text-xl font-bold text-gray-800 mb-4">
            🏡 Navigate the Property Market with Confidence: Expert Buyer Agent
            Services for Your Peace of Mind
          </h3>
          <p className="text-gray-700 mb-4">
            Are you considering buying an apartment off the plan? From Sydney to
            Perth, and soon Melbourne &ndash; countless buyers are facing
            unexpected challenges, and often, there&rsquo;s no one truly
            protecting them.
          </p>
          <p className="text-gray-700 mb-4">
            When you&rsquo;re making one of the biggest decisions of your life,
            wouldn&rsquo;t you want someone experienced by your side? Buying a
            property isn&rsquo;t just a transaction &ndash; it&rsquo;s your
            future, your security, and your peace of mind.
          </p>
          <p className="text-gray-700 mb-4">
            We&rsquo;re here to help! With our experienced Buyer Agent Service,
            we ensure you have the support, guidance, and knowledge to make a
            sound choice. Whether you&rsquo;re looking for a new home or a smart
            investment, don&rsquo;t navigate this alone.
          </p>
          <p className="text-gray-700 mb-4">
            For more information{" "}
            <Link
              href="https://www.abc.net.au/news/2024-11-01/apartments-western-australia-government-crackdown/104529012"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800"
            >
              Click here!
            </Link>{" "}
            👈
          </p>
          <p className="text-gray-800 font-semibold italic">
            Let us stand by you! Contact us today for the expert support you
            need to secure the best property for you:{" "}
            <span className="font-bold">0403 239 789</span> /{" "}
            <a
              href="mailto:richard@richardle.com.au"
              className="text-blue-600 underline hover:text-blue-800"
            >
              richard@richardle.com.au
            </a>
            .
          </p>
        </div>
      </Layout>
    </>
  );
};

const MetaTag = () => {
  return (
    <MetaTags
      page="Blog"
      title="Richard Le's Blogs | Navigate the Property Market: Expert Buyer Agent Services"
      description="Explore how expert buyer agent services can help you navigate the property market successfully and stress-free."
      url={`${process.env.NEXT_PUBLIC_URL}/blogs/navigate-property-market-expert-buyer-agent-services`}
    />
  );
};

export default BlogPage;
