import { StaticImageData } from "next/image";

export interface ProfileCardProps {
  title: string;
  content: string;
  textLink: string;
  image: string | StaticImageData;
  href: string;
  isSwapped?: boolean;
}

export interface HomePageBannerProps {
  largeText: string,
  shortText: string,
}

export interface BenefitInfoCardProps {
  icon: string | StaticImageData;
  iconName: string;
  text: string;
  number: string;
}

export interface AgentExpertiseCardProps {
  image: string | StaticImageData;
  title: string
  detail: string
}

export interface BenefitContainerProps {
  title: string;
  summary: string;
  expertiseTitle: string;
  expertiseSummary: string;
  serviceLink: string;
  storyTitle: string;
  storySummary: string;
}

export interface FooterItemsProps {
  heading: string;
  summary: string;
  subscribe: string;
  tradingHours: string;
  navigation: string;
  contact: string;
  follow: string;
  direction: string;
  loanCalculator: string;
  email: string;
}


