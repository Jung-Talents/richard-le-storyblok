import MetaTags from "@/components/MetaTag";
import Layout from "./BlogLayout";

const BlogPage = () => {
  return (
    <>
      <MetaTag />
      <Layout>
        <h1 className="text-h3 text-center text-gray-800 font-bold mb-4">
          A big congratulations to my Sydney Investor Client!
        </h1>
        <div className="bg-gray-100 p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
          <h3 className="text-gray-800 text-xl font-bold mb-4">
            His Brisbane investment property has increased its value by $50K
            within a period of 2 months!
          </h3>
          <ul className="list-disc list-inside text-gray-700 mb-4">
            <li>
              <b>Property:</b> Duplex, Ipswich region Brisbane, 4 bedrooms, 3
              bathrooms, 2 garages, land size 645m<sup>2</sup>.
            </li>
            <li>
              <b>Rental:</b> $800 a week
            </li>
            <li>
              <b>Settled:</b> Early March 2024 at $750,000.
            </li>
            <li>
              <b>Early May 2024:</b> Similar property sold on the same street,
              land size 604m<sup>2</sup>, SOLD $800,000.
            </li>
          </ul>
          <p className="text-gray-700 mb-4">
            <b>Within 2 months:</b> Value has increased by $50,000.
          </p>
          <p className="text-gray-700 mb-4 italic">
            The client got lucky again?? Or with the professional help from the
            Buyer Agent?
          </p>
          <p className="text-gray-700 mb-4">
            Your house is one of the most valuable assets you can ever buy in
            your lifetime. I have seen people buy the wrong property and it has
            cost them so much money! So you better get an expert to guide &amp;
            hold your hands every step of the way to buy it RIGHT!
          </p>
          <p className="text-gray-700 mb-4 font-bold">
            Ready to take the next step? Contact{" "}
            <span className="text-blue-600 underline">
              <a href="tel:0403239789">0403 239 789</a>
            </span>{" "}
            for details and secure your future investment today.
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
      title="Richard Le's Blogs | A big congratulations to my Sydney Investor Client"
      description={""}
      url={`${process.env.NEXT_PUBLIC_URL}/blogs/a-big-congratulations-to-my-sydney-investor-client`}
    />
  );
};

export default BlogPage;
