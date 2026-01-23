import MetaTags from "@/components/MetaTag";
import Layout from "./BlogLayout";
import Link from "next/link";

const HousePricesForecast = () => {
  return (
    <>
      <MetaTag />
      <Layout>
        <h1 className="text-h3 text-center text-gray-800 font-bold mb-4">
          Sydney and Melbourne house prices tipped to fall in 2025
        </h1>
        <div className="bg-gray-100 p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
          <p className="text-gray-700 mb-4">
            According to a new report by SQM Research, Sydney and Melbourne
            property prices are forecast to drop by as much as{" "}
            <b>5% next year</b> as high borrowing costs keep a lid on home
            values.
          </p>
          <p className="text-gray-700 mb-4">
            Meanwhile, housing shortages will increase{" "}
            <b>Perth prices by up to 19%</b>, while{" "}
            <b>Brisbane properties will increase in value by up to 14%</b>, and{" "}
            <b>Adelaide by as much as 13%</b>, according to the analysis.
          </p>
          <p className="text-gray-700 mb-4">
            SQM noted that the Melbourne market, which has not kept pace with
            Sydney in recent years, has recorded a surge in properties for sale
            by households under financial stress.
          </p>
          <p className="text-gray-700 mb-4">
            The Reserve Bank kept its cash rate at <b>4.35% earlier</b> this
            month, after underlying inflation remained above the central
            bank&rsquo;s target range, dashing hopes of a rate cut by mortgage
            holders.
          </p>
          <p className="text-gray-700 mb-4">
            Under SQM&rsquo;s base case scenario,{" "}
            <b>Darwin&rsquo;s property price would rise by up to 8%</b>. Hobart
            prices would stay flat, according to the projections, while{" "}
            <b>Canberra&rsquo;s market could fall by as much as 6%</b>.
          </p>
          <p className="text-gray-700 mb-4">
            See more information{" "}
            <Link
              href="https://www.theguardian.com/australia-news/2024/nov/26/sydney-and-melbourne-house-price-analysis-2025-fall-predicted-sqm"
              passHref
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800"
            >
              here
            </Link>
            &nbsp;
          </p>
          <p className="text-gray-700 mb-4">
            <i>
              <b>
                <Link
                  href="http://www.richardle.com.au"
                  passHref
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  www.richardle.com.au
                </Link>
              </b>
            </i>
          </p>
          <p className="text-gray-700 mb-4">
            <i>
              <b>Contact Your Trusted Buyer Agent for more information!</b>
            </i>
          </p>
          <p className="text-gray-700 mb-4">
            <i>
              <b>
                👉{" "}
                <Link
                  href={`${process.env.NEXT_PUBLIC_URL}/contact-us`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                  passHref
                >
                  {process.env.NEXT_PUBLIC_URL}/contact-us
                </Link>
              </b>
            </i>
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
      title="Richard Le's Blogs | Sydney and Melbourne house prices tipped to fall in 2025"
      description="Discover the latest forecast on house prices in Sydney and Melbourne for 2025 and how it impacts your buying decisions."
      url={`${process.env.NEXT_PUBLIC_URL}/blogs/sydney-and-melbourne-house-prices-tipped-to-fall-in-2025`}
    />
  );
};

export default HousePricesForecast;
