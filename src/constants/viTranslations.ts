import viServicesTranslations from "./service/vi/viServicesTranslations";
import VI_ABOUT_US_TRANSLATIONS from "@/constants/about-us/vi/viAboutUsTranslations";
import VI_CONTACT_US_INFORMATION from "./contact-us/vi/viContactUs";
import VI_CONTACT_FORM from "./contact-us/vi/viContactForm";
import { VI_BLOGS, VI_FAQS } from "./resources-and-faqs/vi/viResourcesFaq";
import { VI_TESTIMONIAL } from "./home/vi/viTestimonial";
import { VI_BENEFIT_CONTAINER, VI_BENEFIT_INFO } from "./home/vi/viBenefitInfo";
import { VI_INCLUDE_SERVICES } from "./home/vi/viIncludeServices";
import { VI_HOME_PAGE_BANNER, VI_INTRODUCTION } from "./home/vi/viIntroduction";

const VI_TRANSLATIONS = {
  homePageBanner: VI_HOME_PAGE_BANNER,
  homePageIntroduction: VI_INTRODUCTION,
  navItemsTitle: [{ title: "Điều hướng" }, { title: "Theo dõi chúng tôi" }],
  navItems: [
    { key: "home", href: "/", label: "Trang chủ" },
    { key: "services", href: "/services", label: "Dịch vụ" },
    {
      key: "resources",
      href: "/resources-and-faqs",
      label: "Tài nguyên & FAQs",
    },
    { key: "about", href: "/about-us", label: "Về chúng tôi" },
    {
      key: "loanPropertySearch",
      href: "https://www.yourmortgage.com.au/first-home-buyer-loans/",
      label: "Tìm kiếm khoản vay",
    },
  ],
  extraNavItems: [
    {
      key: "check-directions",
      href: "https://g.co/kgs/bXnC6EJ",
      label: "Hướng dẫn đường đi",
    },
    {
      key: "whatsapp",
      href: "https://api.whatsapp.com/send/?phone=610403239789&text&type=phone_number&app_absent=0",
      label: "Whatsapp",
    },
  ],
  footerNavLinks: [
    { href: "/", label: "Trang chủ" },
    { href: "/services", label: "Dịch vụ" },
    { href: "/resources", label: "Tài nguyên" },
    { href: "/about-us", label: "Về chúng tôi" },
    { href: "/contact", label: "Liên hệ" },
  ],
  servicesContent: viServicesTranslations,
  aboutUsContent: VI_ABOUT_US_TRANSLATIONS,
  contactUsContent: VI_CONTACT_US_INFORMATION,
  contactFormContent: VI_CONTACT_FORM,
  blogListContent: VI_BLOGS,
  faqContent: VI_FAQS,
  testimonialContent: VI_TESTIMONIAL,
  benefitInfo: VI_BENEFIT_INFO,
  inclusiveServices: VI_INCLUDE_SERVICES,
  benefitContainer: VI_BENEFIT_CONTAINER,
  footerItems: [
    {
      heading: "Cập nhật tin tức mới nhất về bất động sản",
      summary:
        "Tham gia cộng đồng của chúng tôi ngay hôm nay và luôn cập nhật những tin tức và xu hướng mới nhất trong ngành.",
      subscribe: "Đăng ký",
      tradingHours: "Mở cửa từ Thứ Hai \u2013 Thứ Bảy: 9.00 \u2013 17.00",
      navigation: "Điều hướng",
      contact: "Liên hệ",
      follow: "Theo dõi",
      direction: "Xem địa chỉ",
      loanCalculator: "Máy tính khoản vay",
      email: "Nhập địa chỉ email",
    },
  ],
  testimonialItems: [
    {
      title: "Phản hồi từ khách hàng của chúng tôi",
      googleReview: "Đánh giá dịch vụ",
    },
  ],
};

export default VI_TRANSLATIONS;
