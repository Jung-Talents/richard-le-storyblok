import MetaTags from "@/components/MetaTag";
import Layout from "./BlogLayout";
import Link from "next/link";

const BlogPage = () => {
  return (
    <>
      <MetaTag />

      <Layout>
        <h1 className="text-h3 text-center text-gray-800 font-bold mb-4">
          Why some investors are now avoiding the Perth market?
        </h1>
        <div className="bg-gray-100 p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
          <p className="text-gray-700 mb-4">
            Property investors looking to cash in on Perth&rsquo;s booming
            housing market are being urged to be cautious amid signs home values
            might have already overshot in some suburbs.
          </p>
          <p className="text-gray-700 mb-4">
            Damian Collins, chairman of Perth buyer&rsquo;s agency Momentum
            Wealth, said the city&rsquo;s housing market as a whole had further
            to go, but some areas were starting to overheat.
          </p>
          <p className="text-gray-700 mb-4 italic">
            &ldquo;Like all markets, the cycle will peak eventually, but
            I&rsquo;m concerned about the suburbs in Perth&rsquo;s south-east,
            which are being targeted by investors from the east coast because
            they are looking overvalued,&rdquo; he said.
          </p>
          <p className="text-gray-700 mb-4 italic">
            &ldquo;They were very cheap some years ago, but prices have climbed
            so fast in the past couple of years because of strong investor
            demand, so there&rsquo;s certainly a reasonable prospect that they
            may have peaked.&rdquo;
          </p>
          <p className="text-gray-700 mb-4 italic">
            &ldquo;I&rsquo;d be cautious about buying in those suburbs at the
            current prices because they&rsquo;ve run ahead of the broader
            market. Once investor demand from the east coast slows down, these
            areas are going to weaken first.&rdquo;
          </p>
          <p className="text-gray-700 mb-4">
            <i>
              <b>
                <Link
                  href={`${process.env.NEXT_PUBLIC_URL}`}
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
                  passHref
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  https://www.richardle.com.au/contact-us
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
      title="Richard Le's Blogs | Why some investors are now avoiding the Perth market?"
      description="Understand the reasons why some investors are steering clear of the Perth market and what this means for property buyers."
      url={`${process.env.NEXT_PUBLIC_URL}/blogs/why-some-investors-are-now-avoiding-the-perth-market`}
    />
  );
};

export default BlogPage;
