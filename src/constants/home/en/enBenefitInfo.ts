import { BenefitInfoCardProps } from "@/interfaces/HomePage";
import { benefitIcons } from "../benefit-icons";

export const EN_BENEFIT_CONTAINER = {
  title: "Why you should trust us",
  summary:
    "A buyer\u0027s agents handles all the details, helping you make informed decisions and reducing stress",
  expertiseTitle: "What you\u0027re paying for",
  expertiseSummary:
    "Buyer\u0027s agents provide a comprehensive service that makes the property buying process more efficient, less stressful, and more likely to result in a successful purchase.",
  serviceLink: "OUR SERVICES",
  storyTitle: "Success stories",
  storySummary:
    "Our clients\u0027 success is our success. See how we\u0027ve helped individuals find their perfect spaces, overcoming challenges and delivering results that exceed expectations. Each story is a testament to our commitment and expertise.",
};

export const EN_BENEFIT_INFO: BenefitInfoCardProps[] = [
  {
    icon: benefitIcons.setting,
    iconName: "setting",
    text: "Find and shortlist properties meeting your criteria.",
    number: "01",
  },
  {
    icon: benefitIcons.dollar,
    iconName: "dollar",
    text: "Research to determine fair pricing.",
    number: "02",
  },
  {
    icon: benefitIcons.conversation,
    iconName: "conversation",
    text: "Negotiate prices on your behalf.",
    number: "03",
  },
  {
    icon: benefitIcons.auction,
    iconName: "auction",
    text: "Bid at auctions.",
    number: "04",
  },
  {
    icon: benefitIcons.smile,
    iconName: "smile",
    text: "Manage the sale process until finalised.",
    number: "05",
  },
  {
    icon: benefitIcons.objective,
    iconName: "objective",
    text: "Provide objective advice and support.",
    number: "06",
  },
  {
    icon: benefitIcons.home,
    iconName: "home",
    text: "Access exclusive databases and off-market properties.",
    number: "07",
  },
  {
    icon: benefitIcons.user,
    iconName: "user",
    text: "Serve as your single representative, eliminating the need to deal with multiple agents.",
    number: "08",
  },
  {
    icon: benefitIcons.search,
    iconName: "search",
    text: "Attend home inspections on your behalf.",
    number: "09",
  },
];
