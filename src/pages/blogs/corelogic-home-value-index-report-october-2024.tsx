import Image from "next/image";
import Layout from "./BlogLayout";
import ValueImage from "public/images/blogs/home-value-index.jpg";
import MetaTags from "@/components/MetaTag";
const BlogPage = () => {
  return (
    <>
      <MetaTag />

      <Layout>
        <h1 className="text-h3 text-center text-gray-800 font-bold mb-4">
          CoreLogic Home Value Index Report October 2024
        </h1>
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          National Home Value Index
        </h1>
        <p className="text-gray-700 mb-2">
          <strong>Recorded:</strong> A 0.3% rise in October, marking the 21st
          month of growth since February last year.
        </p>
        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-4">
          City Performance
        </h2>
        <p className="text-gray-700 mb-2">
          <strong>Perth:</strong> Led with a 1.4% rise.
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Other Cities:</strong> Darwin, Canberra, Melbourne, and Sydney
          saw declines.
        </p>
        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-4">
          Annual Growth
        </h2>
        <p className="text-gray-700 mb-2">
          National home values grew by 6.0% over the past year, down from a peak
          of 9.7% in February.
        </p>
        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-4">
          Sydney
        </h2>
        <p className="text-gray-700 mb-2">
          Experienced a -0.1% fall in home values, the first monthly decline
          since January 2023.
        </p>
        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-4">
          Market Trends
        </h2>
        <p className="text-gray-700 mb-2">
          Stronger performance in more affordable market segments across capital
          cities.
        </p>
        <div className="mt-6 flex flex-col items-center">
          <Image
            src={ValueImage}
            alt="Home Value Index Chart"
            className="rounded-lg shadow-lg w-full"
          />
          <span className="text-sm text-gray-500 mt-2">
            Source: CoreLogic as at Nov 2024.
          </span>
        </div>
      </Layout>
    </>
  );
};

const MetaTag = () => {
  return (
    <MetaTags
      page="Blog"
      title="Richard Le's Blogs | CoreLogic Home Value Index Report October 2024"
      description="Stay updated with the latest insights from the CoreLogic Home Value Index Report for October 2024, featuring expert market analysis."
      url={`${process.env.NEXT_PUBLIC_URL}/blogs/corelogic-home-value-index-report-october-2024`}
    />
  );
};

export default BlogPage;
