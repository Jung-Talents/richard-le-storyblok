import Head from "next/head";
import { FaqProps } from "@/interfaces/Resource&Faq";

interface MetaTagsProps {
  page:
    | "Homepage"
    | "ResourcesFAQ"
    | "Services"
    | "ContactUs"
    | "AboutUs"
    | "Blog";
  title: string;
  description: string;
  url: string;
  image?: string;
  faqs?: FaqProps[];
  locale?: string;
  pageType?: "Article" | "Webpage" | "FAQPage" | "Service" | "ContactPage";
  type?: string;
  publishedTime?: string;
  modifiedTime?: string;
  twitterUsername?: string;
}

const organizationName = "Richard Property Adviser";
const organizationLogo = `${process.env.NEXT_PUBLIC_URL}/icon/logo-navbar.svg`;
const siteName = "Richard Property Adviser";
const keywords =
  "Buyer\u2019s Agent Richard Le, Trusted Buyer\u2019s Agent, Home Buying Expert, Experienced Buyer\u2019s Agent, Home Buying Agent Services, Australia Buyer\u2019s Agent, Australia Home Buying Specialist, Trusted Buyer\u2019s Agent in Australia, Home Buyer\u2019s Agent in Australia, How to Buy a Home with a Buyer\u2019s Agent, Why Use a Buyer\u2019s Agent, First-Time Home Buyer\u2019s Agent, Affordable Home Buying with a Buyer\u2019s Agent, Personalized Home Buying Services, Stress-Free Home Buying Process, Find Your Dream Home with Richard Le, Buyer\u2019s Agent for First-Time Home Buyers, Reliable Buyer\u2019s Agent, Professional Home Buying Guidance, Expert Buyer\u2019s Agent Advice, Safe Home Buying with a Trusted Agent, Home Buyer Advocacy Services, Dedicated Buyer\u2019s Agent Assistance, Home Purchase with Buyer\u2019s Agent Support, Benefits of Hiring a Buyer\u2019s Agent, What Does a Buyer\u2019s Agent Do?, Buyer\u2019s Agent vs. Real Estate Agent, Step-by-Step Home Buying Guide, Tips for First-Time Home Buyers, flat fee real estate agent for buying, real estate agent buyer and seller agent fee, everything a real estate agent does for a buyer, real estate buyer agent, real estate buyer agent commission, real estate buyer agent contract, real estate buyer agent fees, real estate buyer agent near me, real estate buyer agent salary, real estate buyer agent vs seller agent, real estate buyer agent vs seller agent commission, real estate buyer agent vs seller agent fees";

{
  /*Function to dynamically generate schema based on which page is importing*/
}
const GenerateSchema = (
  page: string, //Name of the page to determine the appropriate schema
  title: string,
  description: string,
  url: string,
  faqs?: FaqProps[],
  image?: string,
  pageType?: string,
  publishedTime?: string,
  modifiedTime?: string
) => {
  if (page === "Homepage") {
    return {
      "@context": "https://schema.org",
      "@type": pageType === "Article" ? "Article" : "WebPage",
      name: title,
      description: description,
      url: url,
      image: image,
      author: {
        "@type": "Person",
        name: "Richard Le",
        email: "richard@richardle.com.au",
        jobTitle: "Buyer's agent",
        telephone: "+61403239789",
      },
      publisher: {
        "@type": "Organization",
        name: organizationName,
        logo: {
          "@type": "ImageObject",
          url: organizationLogo,
        },
        email: "richard@richardle.com.au",
        telephone: "+61403239789",
        address: {
          "@type": "PostalAddress",
          streetAddress: "78 Thorney Road",
          addressLocality: "Fairfield West",
          addressRegion: "New South Wales",
          postalCode: "2165",
          addressCountry: "Australia",
        },
        hoursAvailable: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Monday",
            opens: "9:00",
            closes: "17:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Tuesday",
            opens: "9:00",
            closes: "17:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Wednesday",
            opens: "9:00",
            closes: "17:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Thursday",
            opens: "9:00",
            closes: "17:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Friday",
            opens: "9:00",
            closes: "17:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "9:00",
            closes: "17:00",
          },
        ],
      },
      datePublished: publishedTime,
      dateModified: modifiedTime,
    };
  }

  if (page === "AboutUs") {
    return {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: title,
      description: description,
      url: url,
      publisher: {
        "@type": "Organization",
        name: organizationName,
        logo: {
          "@type": "ImageObject",
          url: organizationLogo,
        },
        email: "richard@richardle.com.au",
        telephone: "+61403239789",
        address: {
          "@type": "PostalAddress",
          streetAddress: "78 Thorney Road",
          addressLocality: "Fairfield West",
          addressRegion: "New South Wales",
          postalCode: "2165",
          addressCountry: "Australia",
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url,
      },
    };
  }

  if (page === "ResourcesFAQ" && faqs) {
    const FaqSchema = faqs.map((faq) => ({
      "@type": "Question",
      name: faq.title,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.children,
      },
    }));
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      name: title,
      description: description,
      url: url,
      mainEntity: FaqSchema,
    };
  }

  if (page === "ContactUs") {
    return {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      url: url,
      name: title,
      description: description,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+61403239789",
        contactType: "Customer Service",
        email: "richard@richardle.com.au",
        availableLanguage: "English, Vietnamese",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "78 Thorney Road",
        addressLocality: "Fairfield West",
        addressRegion: "New South Wales",
        postalCode: "2165",
        addressCountry: "Australia",
      },
      hoursAvailable: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Monday",
          opens: "9:00",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Tuesday",
          opens: "9:00",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Wednesday",
          opens: "9:00",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Thursday",
          opens: "9:00",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Friday",
          opens: "9:00",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "9:00",
          closes: "17:00",
        },
      ],
    };
  }

  if (page === "Services") {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      name: title,
      description: description,
      url: url,
      image: image,
      logo: {
        "@type": "ImageObject",
        url: organizationLogo,
      },
      serviceType: "Property buyer's agent",
      hoursAvailable: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Monday",
          opens: "9:00",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Tuesday",
          opens: "9:00",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Wednesday",
          opens: "9:00",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Thursday",
          opens: "9:00",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Friday",
          opens: "9:00",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "9:00",
          closes: "17:00",
        },
      ],
    };
  }

  if (page === "Blog") {
    return {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: title,
      description: description,
      url: url,
      image: image,
      author: {
        "@type": "Person",
        name: "Richard Le",
        email: "richard@richardle.com.au",
        jobTitle: "Buyer's agent",
        telephone: "+61403239789",
      },
      publisher: {
        "@type": "Organization",
        name: organizationName,
        logo: {
          "@type": "ImageObject",
          url: organizationLogo,
        },
      },
      datePublished: publishedTime,
      dateModified: modifiedTime,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url,
      },
      keywords: keywords.split(", ").join(","),
    };
  }
};

const MetaTags: React.FC<MetaTagsProps> = ({
  page,
  title,
  description,
  url,
  image = `${process.env.NEXT_PUBLIC_URL}/meta-image.png`,
  faqs,
  locale = "en_US",
  pageType,
  type = "website",
  publishedTime,
  modifiedTime,
}) => {
  const schemaMarkup = GenerateSchema(
    page,
    title,
    description,
    url,
    faqs,
    image,
    pageType,
    publishedTime,
    modifiedTime
  );
  return (
    <Head>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Richard Le" />
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:locale" content={locale} />
      <meta property="og:locale" content="vi_VN" />{" "}
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:secure_url" content={image} />
      <meta property="og:image:width" content="900" />
      <meta property="og:image:height" content="900" />
      <meta property="og:image:alt" content="Richard Property Adviser" />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:site_name" content={siteName} />
      {publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {/* Robots for Search Engine Control */}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      {/* Canonical URL */}
      <link rel="canonical" href={url} />
      {/* Favicon */}
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      {/* Language */}
      <meta httpEquiv="Content-Language" content="en" />
      {/* Additional Structured Data or JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      ></script>
    </Head>
  );
};

export default MetaTags;
