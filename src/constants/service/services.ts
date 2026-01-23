import { FrameCardProps, SwiperCardProps } from "@/interfaces/ServicesPage";
import ServicesPageFirstImage from "public/images/services_get_your_needs.png";
import ServicesPageSecondImage from "public/images/mobile_services_get_your_needs.png";
import ServicesClockIcon from "public/icon/Services/services-clock.svg";
import ServicesDollarIcon from "public/icon/Services/services-dollar.svg";
import ServicesSmileIcon from "public/icon/Services/services-smile.svg";
import settingIcon from "public/icon/Services/setting.svg";
import dollarIcon from "public/icon/Services/dollar.svg";
import conversationIcon from "public/icon/Services/conversation.svg";
import auctionIcon from "public/icon/Services/auction.png";
import smileIcon from "public/icon/Services/smile.svg";
import objectiveIcon from "public/icon/Services/objective.svg";
import homeIcon from "public/icon/Services/home.svg";
import userIcon from "public/icon/Services/user.svg";
import searchIcon from "public/icon/Services/search.svg";
import { BenefitInfoCardProps } from "@/interfaces/HomePage";

export const SwiperData: SwiperCardProps[] = [
  {
    title: "Initial Client Contact",
    content:
      "We collect your email, phone number, and location details, whether for living or investment purposes. Then, we send you an email with detailed service information.",
  },
  {
    title: "Consultation",
    content:
      "We arrange a face-to-face call to discuss your budget, property preferences, and investment objectives.",
  },
  {
    title: "Suburb & Property Search",
    content:
      "We identify the best performing suburbs, narrow it down and search for properties matching your criteria.",
  },
  {
    title: "Evaluation & Reports",
    content:
      "Receive thorough Suburb and Property Reports, along with essential area checks.",
  },
  {
    title: "Property Inspection & Negotiation",
    content:
      "We inspect properties that pass checks, assist with building inspections, and negotiate on your behalf.",
  },
];

export const SIDE_NAV_ITEMS = [
  { href: "#services-page-get-your-needs", label: "How we get your needs" },
  {
    href: "#services-page-get-your-needs",
    label: "Are buyer’s agents worth the money?",
  },
  { href: "#services-page-get-your-needs", label: "Benefits" },
];

export const SERVICES_PAGE_NEEDS = {
  title: "How we get your needs",
  desktopImage: ServicesPageFirstImage,
  mobileImage: ServicesPageSecondImage,
};

export const SERVICES_PAGE_WORTH = {
  title: "Are Buyer\u2019s Agents worth the money?",
};

export const Frame: FrameCardProps[] = [
  {
    title: "Saving Time",
    content:
      "Optimize your property search with a streamlined approach, cutting the buying process to under 60 days. Free up your personal time while benefiting from quick access to market insights.",
    icon: ServicesClockIcon,
  },
  {
    title: "Saving Money",
    content:
      "Avoid overspending with expert guidance, skilled negotiation, and property evaluations that maximize your investment potential.",
    icon: ServicesDollarIcon,
  },
  {
    title: "Saving Stress",
    content:
      "Enjoy a hassle-free experience, as we manage every interaction with agents, provide independent advice, and help you avoid auction-related stress. Access exclusive off-market properties effortlessly.",
    icon: ServicesSmileIcon,
  },
];

export const SERVICES_PAGE_SUBSCRIBE = {
  title: "Stay in the know!",
  content:
    "Join our community today and stay up-to-date with the latest industry news and trends.",
};

export const MobileServicesBenefits: BenefitInfoCardProps[] = [
  {
    icon: searchIcon,
    iconName: "search",
    text: "Find and shortlist properties meeting your criteria.",
    number: "01",
  },
  {
    icon: dollarIcon,
    iconName: "dollar",
    text: "Research to determine fair pricing.",
    number: "02",
  },
  {
    icon: conversationIcon,
    iconName: "conversation",
    text: "Negotiate prices on your behalf.",
    number: "03",
  },
  {
    icon: auctionIcon,
    iconName: "auction",
    text: "Bid at auctions.",
    number: "04",
  },
  {
    icon: smileIcon,
    iconName: "smile",
    text: "Manage the sale process until finalised.",
    number: "05",
  },
  {
    icon: objectiveIcon,
    iconName: "objective",
    text: "Provide objective advice and support.",
    number: "06",
  },
  {
    icon: homeIcon,
    iconName: "home",
    text: "Access exclusive databases and off-market properties.",
    number: "07",
  },
  {
    icon: userIcon,
    iconName: "user",
    text: "Serve as your single representative, eliminating the need to deal with multiple agents.",
    number: "08",
  },
];

export const DesktopServicesBenefits: BenefitInfoCardProps[] = [
  {
    icon: settingIcon,
    iconName: "setting",
    text: "Find and shortlist properties meeting your criteria.",
    number: "01",
  },
  {
    icon: dollarIcon,
    iconName: "dollar",
    text: "Research to determine fair pricing.",
    number: "02",
  },
  {
    icon: conversationIcon,
    iconName: "conversation",
    text: "Negotiate prices on your behalf.",
    number: "03",
  },
  {
    icon: auctionIcon,
    iconName: "auction",
    text: "Bid at auctions.",
    number: "04",
  },
  {
    icon: smileIcon,
    iconName: "smile",
    text: "Manage the sale process until finalised.",
    number: "05",
  },
  {
    icon: objectiveIcon,
    iconName: "objective",
    text: "Provide objective advice and support.",
    number: "06",
  },
  {
    icon: homeIcon,
    iconName: "home",
    text: "Access exclusive databases and off-market properties.",
    number: "07",
  },
  {
    icon: userIcon,
    iconName: "user",
    text: "Serve as your single representative, eliminating the need to deal with multiple agents.",
    number: "08",
  },
  {
    icon: searchIcon,
    iconName: "search",
    text: "Attend home inspections on your behalf.",
    number: "09",
  },
];
