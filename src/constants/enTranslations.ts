import EN_SERVICES_TRANSLATIONS from "./service/en/enServicesTranslation";
import EN_ABOUT_US_TRANSLATIONS from "@/constants/about-us/en/enAboutUsTranslations";
import EN_CONTACT_US_INFOMATION from "./contact-us/en/enContactUs";
import EN_CONTACT_FORM from "./contact-us/en/enContactForm";
import { EN_BLOGS, EN_FAQS } from "./resources-and-faqs/en/enResourcesFaq";
import { EN_TESTIMONIAL } from "./home/en/enTestimonial";
import { EN_BENEFIT_CONTAINER, EN_BENEFIT_INFO } from "./home/en/enBenefitInfo";
import { EN_INCLUDE_SERVICES } from "./home/en/enIncludeServices";
import { EN_HOME_PAGE_BANNER, EN_INTRODUCTION } from "./home/en/enIntroduction";

const EN_TRANSLATIONS = {
  homePageBanner: EN_HOME_PAGE_BANNER,
  homePageIntroduction: EN_INTRODUCTION,
  navItemsTitle: [{ title: "Navigation" }, { title: "Follow us" }],
  navItems: [
    { key: "home", href: "/", label: "Home" },
    { key: "services", href: "/services", label: "Services" },
    {
      key: "resources",
      href: "/resources-and-faqs",
      label: "Resources & FAQs",
    },
    { key: "about", href: "/about-us", label: "About us" },
    {
      key: "loanPropertySearch",
      href: "https://www.yourmortgage.com.au/first-home-buyer-loans/",
      label: "Loan property search",
    },
  ],
  extraNavItems: [
    {
      key: "check-directions",
      href: "https://g.co/kgs/bXnC6EJ",
      label: "Check directions",
    },
    {
      key: "whatsapp",
      href: "https://api.whatsapp.com/send/?phone=610403239789&text&type=phone_number&app_absent=0",
      label: "Whatsapp",
    },
  ],
  footerNavLinks: [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/resources-and-faqs", label: "Resources" },
    { href: "/about-us", label: "About us" },
    { href: "/contact-us", label: "Contact" },
  ],
  benefitInfo: EN_BENEFIT_INFO,
  inclusiveServices: EN_INCLUDE_SERVICES,
  benefitContainer: EN_BENEFIT_CONTAINER,
  footerItems: [
    {
      heading: "Update latest news about real estates",
      summary:
        "Join our community today and stay up-to-date with the latest industry news and trends.",
      subscribe: "Subscribe",
      tradingHours: "Open from Monday \u2013 Saturday: 9.00 \u2013 17.00",
      navigation: "Navigation",
      contact: "Contact",
      follow: "Follow",
      direction: "Check direction",
      loanCalculator: "Loan property calculator",
      email: "Enter email address",
    },
  ],
  testimonialItems: [
    {
      title: "What our customers say about us",
      googleReview: "Review Us On",
    },
  ],
  servicesContent: EN_SERVICES_TRANSLATIONS,
  aboutUsContent: EN_ABOUT_US_TRANSLATIONS,
  contactUsContent: EN_CONTACT_US_INFOMATION,
  contactFormContent: EN_CONTACT_FORM,
  blogListContent: EN_BLOGS,
  faqContent: EN_FAQS,
  testimonialContent: EN_TESTIMONIAL,
};

export default EN_TRANSLATIONS;
