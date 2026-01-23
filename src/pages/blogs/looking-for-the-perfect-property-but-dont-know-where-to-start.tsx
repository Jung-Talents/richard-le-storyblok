import Image from "next/image";
import Link from "next/link";
import FindYourPerfectHomeImage from "public/images/blogs/find-your-perfect-home-banner.jpg";
import Layout from "./BlogLayout";
import MetaTags from "@/components/MetaTag";
const BlogPage = () => {
  return (
    <>
      <MetaTag />

      <Layout>
        <h1 className="text-h3 text-center text-gray-800 font-bold mb-4">
          Looking for the perfect property but don&rsquo;t know where to start?
        </h1>
        <div className="bg-gray-100 p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
          <h3 className="text-left text-xl font-bold text-gray-800 mb-4">
            &#127969; Richard Property Adviser has got you covered!
          </h3>
          <div className="text-gray-700 mb-4">
            <p className="font-bold">WHO WE ARE??</p>
            <p>
              &#127969; Not Your Traditional Buyer Agents &ndash; We&apos;re
              Here to Make a Difference!
            </p>
          </div>
          <p className="text-gray-700 mb-4">
            When it comes to securing the perfect property, whether for your
            dream home or a smart investment, we take a better approach. At
            Richard Property Adviser, we&rsquo;re breaking the mold of
            traditional buyer agents by putting <b>YOU</b> at the center of
            everything we do.
          </p>
          <p className="text-gray-700 mb-4">
            <b>Expert Advocacy:</b> We don&rsquo;t just find you a property; we
            fight to secure the <b>RIGHT</b> one.
          </p>
          <p className="text-gray-700 mb-4">
            <b>Next-Level Expertise:</b> Our team is professionally trained by
            industry leaders from Century 21 &amp; Ray White, giving us the
            skills to negotiate the best price for your property and elevate
            your buying experience.
          </p>
          <p className="text-gray-700 mb-4">
            <b>Tailored Solutions:</b> From first-time buyers to seasoned
            investors, we&rsquo;re here to help you achieve your property goals
            with confidence and ease.
          </p>
          <p className="text-gray-700 mb-4">
            We&rsquo;re thrilled to announce our{" "}
            <b>
              <i>NEW online booking service</i>
            </b>{" "}
            for a 30-minute Complimentary Consultation with our expert Buyer
            Agent.
          </p>
          <p className="text-gray-700 font-bold mb-4">
            Your property goals are just one click away with Richard Property
            Adviser!
          </p>
          <div className="text-center mb-4">
            <Image
              src={FindYourPerfectHomeImage}
              alt="Richard Property Adviser"
              width={2480}
              height={1080}
              className="rounded-lg shadow-lg mx-auto"
            />
          </div>
          <div className="text-center">
            <p>
              <i>&#128279; Click below to book your spot &#128071;</i>
            </p>
            <Link
              href="https://www.richardle.com.au/contact-us"
              className="text-blue-600 underline hover:text-blue-800"
            >
              <i>https://www.richardle.com.au/contact-us</i>
            </Link>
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
      title="Richard Le's Blogs | Looking for the perfect property but don&rsquo;t know where to start?"
      description="Get expert tips and guidance from Richard Le to find your perfect property with ease and confidence."
      url={`${process.env.NEXT_PUBLIC_URL}/blogs/looking-for-the-perfect-property-but-dont-know-where-to-start`}
    />
  );
};

export default BlogPage;
