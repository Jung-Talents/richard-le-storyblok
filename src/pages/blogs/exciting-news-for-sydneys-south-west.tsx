import MetaTags from "@/components/MetaTag";
import Layout from "./BlogLayout";

const BlogPage = () => {
  return (
    <>
      <MetaTag />

      <Layout>
        <h1 className="text-h3 text-center text-gray-800 font-bold mb-4">
          Exciting News for Sydney&rsquo;s South West!
        </h1>
        <div className="bg-gray-100 p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
          <h3 className="text-left text-xl font-bold text-gray-800 mb-4">
            We&rsquo;re thrilled to announce that{" "}
            <b>
              several suburbs in Sydney&rsquo;s South West have officially
              joined the million-dollar club!
            </b>
          </h3>
          <ul className="list-none text-gray-700 mb-6">
            <li className="mb-2">
              &#127969; <b>Bonnyrigg:</b> Median price now at $1,038,000&nbsp;
            </li>
            <li className="mb-2">
              &#127969; <b>Cabramatta West:</b> Median price now at
              $1,125,000&nbsp;
            </li>
            <li className="mb-2">
              &#127969; <b>Fairfield West:</b> Median price now at
              $1,115,000&nbsp;
            </li>
            <li className="mb-2">
              &#127969; <b>Liverpool:</b> Median price now at $1,020,000
            </li>
          </ul>
          <p className="text-gray-700 mb-4">
            This milestone reflects the growing demand and value in these
            vibrant communities. Whether you&rsquo;re looking to buy, sell, or
            invest, now is a fantastic time to explore the opportunities in
            these thriving suburbs.&nbsp;
          </p>
          <p className="text-gray-700 mb-4">
            As an experienced buyer agent, I understand the challenges that come
            with purchasing property. My goal is to ensure you receive the
            support you need throughout the entire process. Let me help you
            navigate the market and secure the best deal for your dream
            home.&nbsp;
          </p>
          <p className="text-gray-700 mb-4">
            Feel free to reach out if you have any questions or need assistance
            with your real estate journey.&nbsp;
          </p>
          <p className="text-gray-800 font-bold mb-4">
            Let&rsquo;s make your property dreams a reality!
          </p>
          <p className="text-gray-700 italic">
            <b>📞 0403 239 789</b> (WhatsApp/Zalo) /{" "}
            <a
              href="mailto:richard@richardle.com.au"
              className="text-blue-600 underline hover:text-blue-800"
            >
              richard@richardle.com.au
            </a>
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
      title="Richard Le's Blogs | Exciting News for Sydney&rsquo;s South West!"
      description="Learn about the latest developments and opportunities in Sydney's South West real estate market."
      url={`${process.env.NEXT_PUBLIC_URL}/blogs/exciting-news-for-sydneys-south-west`}
    />
  );
};
export default BlogPage;
