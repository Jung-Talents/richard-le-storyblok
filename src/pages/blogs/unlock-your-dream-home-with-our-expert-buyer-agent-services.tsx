import Image from "next/image";
import Layout from "./BlogLayout";
import Review5Star from "public/images/blogs/client-5-star-review.jpg";
import RichardLeIntroduction from "public/images/blogs/richard-le-introduction.jpg";
import MetaTags from "@/components/MetaTag";

const BlogPage = () => {
  return (
    <>
      <MetaTag />
      <Layout>
        <h1 className="text-h3 text-center text-gray-800 font-bold mb-4">
          Unlock Your Dream Home with Our Expert Buyer Agent Services!
        </h1>
        <div className="bg-gray-100 p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
          <h3 className="text-left text-xl font-bold text-gray-800 mb-4">
            Are you feeling overwhelmed by the property market? Don&apos;t
            worry, we&apos;ve got your back! With over a decade of experience
            and a proven track record, our buyer agent services are here to make
            your home-buying journey smooth and stress-free.&nbsp;
          </h3>
          <p className="text-gray-700 mb-4">Here&apos;s how we can help you:</p>
          <ul className="list-disc list-inside text-gray-700 mb-4">
            <li>
              <b>Research:</b> We dive deep into the market to find properties
              that match your criteria perfectly.&nbsp;
            </li>
            <li>
              <b>Strategies:</b> Our expert team crafts a personalized strategy
              to give you the best chance of securing your dream home.&nbsp;
            </li>
            <li>
              <b>Inspect:</b> We conduct thorough inspections to ensure the
              property meets your standards and expectations.
            </li>
            <li>
              <b>Negotiate:</b> Leave the tough negotiations to us! We work
              tirelessly to get you the best deal possible.
            </li>
            <li>
              <b>Perform Due Diligence Checks:</b> We handle all the necessary
              checks to ensure no hidden surprises.&nbsp;
            </li>
          </ul>
          <div className="text-center mb-4">
            <Image
              src={Review5Star}
              alt="Client 5-star review"
              className="rounded-lg shadow-lg mx-auto"
            />
            <p className="text-gray-600 text-sm mt-2">
              Here is our client&apos;s 5-star Google review which clearly
              indicates the barriers to stopping buyers from purchasing
              properties interstate!
            </p>
          </div>
          <div className="text-gray-700 mb-4">
            <p>
              &#127941; With our award-winning service, you can rest assured
              that you&apos;re in good hands. Let us help you navigate the
              complexities of the property market and turn your dream into
              reality!&nbsp;
            </p>
            <p className="font-semibold italic">
              &#128222; Contact us today to get started!{" "}
              <span className="font-bold">0403 239 789</span> /{" "}
              <a
                href="mailto:richard@richardle.com.au"
                className="text-blue-600 underline hover:text-blue-800"
              >
                richard@richardle.com.au
              </a>
            </p>
          </div>
          <div className="text-center">
            <Image
              src={RichardLeIntroduction}
              alt="Award-winning service"
              className="rounded-lg shadow-lg mx-auto"
            />
          </div>
        </div>
      </Layout>
    </>
  );
};

const MetaTag = () => {
  return (
    <MetaTags
      page="Blog"
      title="Richard Le's Blogs | Unlock Your Dream Home with Our Expert Buyer Agent Services!"
      description="Learn how Richard Le&rsquo;s expert buyer agent services can help you unlock your dream home effortlessly."
      url={`${process.env.NEXT_PUBLIC_URL}/blogs/unlock-your-dream-home-with-our-expert-buyer-agent-services`}
    />
  );
};

export default BlogPage;
