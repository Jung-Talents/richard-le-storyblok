import { AboutUsContent, MyJourneyCardProps } from "@/interfaces/AboutUsPage";
import century21Image from "public/images/my-journey/century21-image.png";
import cmwBankImage from "public/images/my-journey/cmw.png";
import instaPropertyImage from "public/images/my-journey/insta-property.png";
import rayWhiteImage from "public/images/my-journey/ray-white.png";
import thriveHomesImage from "public/images/my-journey/thrive-homes.png";
import anzImage from "public/images/my-journey/anz.png";
import checkerImage from "public/icon/logo-navbar.svg";
import ourStoryBannerImage from "public/images/our-story-image-example.jpeg";

const SECTION_TITLE = ["Our story", "My journey"];

// Added this code to use the shared component with services page
const HEADINGS = SECTION_TITLE.map(
  (heading) =>
    ({
      href: `#${heading.replace(/\s+/g, "-").toLowerCase()}`,
      label: heading,
    } as const)
);

const OUR_STORY_CONTENT = {
  bannerImage: ourStoryBannerImage,
  quotes: [
    `Anyone can be a Buyer\u2019s Agent, however, not every Buyer\u2019s Agent is from the Top Sales Agent.`,
    `The difference is in their Experience, Negotiation Skills, and their Ability to work along well with other Sales Agents to help clients achieve the best possible results.`,
  ],
  author: `Richard Le`,
  description: `Working as a sales agent for nearly a decade has been an emotional journey. My strong mindset has always been to help property owners market their homes and achieve top results. It\u2019s incredibly rewarding to see sellers succeed with the best agents by their side. However, it deeply saddens me to see buyers miss out on opportunities due to their inexperience and lack of guidance. I constantly wonder what happens to those inexperienced buyers. This concern is my main motivation and drive to become a Top Buyer Agent, ensuring they get the support they need every step of the way. This mission give my work purpose, fuels my passion and dedication every single day.`,
  valueContent: `At Richard Property Adviser, we value integrity, transparency, and unwavering commitment to our clients. We advocate fiercely for buyers, prioritizing their goals and protecting their interests at every step. With a focus on excellence and personalized service, we strive to simplify the property journey, empowering clients to make confident, informed decisions that lead to lasting success and satisfaction.`,
  missionContent: `Our company mission is to empower property buyers by providing expert guidance, unwavering support, and strategic insights every step of the way. We are driven by a passion to ensure that no buyer misses out on opportunities due to inexperience or uncertainty.`,
};

const MY_JOURNEY_CONTENT: MyJourneyCardProps[] = [
  {
    companyName: `Century 2 Network`,
    occupation: `Former Sales Representative`,
    companyLogo: century21Image,
  },
  {
    companyName: `Ray White Network`,
    occupation: `Former Licensed Real Estate Agent`,
    companyLogo: rayWhiteImage,
  },
  {
    companyName: `Thrive Home Builders`,
    occupation: `New Home Sales Consultant`,
    companyLogo: thriveHomesImage,
  },
  {
    companyName: `INSTA Property`,
    occupation: `Sales Agent`,
    companyLogo: instaPropertyImage,
  },
  {
    companyName: `Commonwealth Bank`,
    occupation: `Home Lending Specialist`,
    companyLogo: cmwBankImage,
  },
  {
    companyName: `ANZ Australia`,
    occupation: `Home & Investment Lending Manager`,
    companyLogo: anzImage,
  },
  {
    companyName: `Richard Property Adviser - RPA`,
    occupation: `Director`,
    companyLogo: checkerImage,
  },
];

const EN_ABOUT_US_TRANSLATIONS: AboutUsContent = {
  SECTION_TITLE,
  HEADINGS,
  OUR_STORY_CONTENT,
  MY_JOURNEY_CONTENT,
};

export default EN_ABOUT_US_TRANSLATIONS;
