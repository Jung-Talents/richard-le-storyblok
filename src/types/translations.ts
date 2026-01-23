import { StaticImageData } from "next/image";
import { ServicesContent } from "./services-translations";
import { BlogCardProps, FaqProps } from "@/interfaces/Resource&Faq";
import { Review } from "@/interfaces/testimonial";
import { AboutUsContent } from "@/interfaces/AboutUsPage";
import { AgentExpertiseCardProps, BenefitContainerProps, BenefitInfoCardProps, FooterItemsProps, HomePageBannerProps } from "@/interfaces/HomePage";

export interface NavItem {
  key: string;
  href: string;
  label: string;
}

export interface FooterNavLink {
  href: string;
  label: string;
}

export interface HomePageIntroductionItem {
  title: string;
  content: string;
  textLink: string;
  image: StaticImageData;
  href: string;
  isSwapped?: boolean;
}

export interface ContactUsContent {
  title: string;
  shortDesPart1: string;
  shortDesPart2: string;
  titleForm: string;
  desForm: string;
}

export interface ContactFormContent {
  fullname: string;
  placeholderFullname: string;
  email: string;
  placeholderEmail: string;
  phone: string;
  placeholderPhone: string;
  date: string;
  placeholderDate: string;
  appointmentTime: string;
  placeholderAppointmentTime: string;
  submit: string;
  fillOutMore: string;
  captcha: string;
  titleDropDown: string;
  time: string;
  placeholderTime: string;
  purpose: string;
  placeholderPurpose: string;
  rightArrow: string;
  bottomArrow: string;
  calendarIcon: string;
}

export interface BlogListContent {
  title: string,
  content: BlogCardProps[]
}

export interface FaqContent {
  title: string,
  content: FaqProps[]
}

export interface TestimonialContent {
  title: string;
  btnText: string;
  reviews: Review[];
}

export interface  testimonialItems {
  title: string;
  googleReview: string
}

export interface TranslationContent {
  homePageIntroduction: HomePageIntroductionItem[];
  navItems: NavItem[];
  extraNavItems: NavItem[];
  footerNavLinks: FooterNavLink[];
  navItemsTitle: { title: string }[];
  servicesContent: ServicesContent;
  aboutUsContent: AboutUsContent;
  contactUsContent: ContactUsContent;
  contactFormContent: ContactFormContent;
  blogListContent: BlogListContent;
  faqContent: FaqContent;
  testimonialContent: TestimonialContent;
  benefitInfo: BenefitInfoCardProps[];
  inclusiveServices: AgentExpertiseCardProps[];
  benefitContainer: BenefitContainerProps;
  homePageBanner: HomePageBannerProps[];
  footerItems : FooterItemsProps[];
  testimonialItems: testimonialItems[];
}

// Now define the type for the whole translations object
export interface Translations {
  EN: TranslationContent;
  VI: TranslationContent;
}
